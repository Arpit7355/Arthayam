package com.bms.backend.controller;

import com.bms.backend.entity.Account;
import com.bms.backend.entity.Card;
import com.bms.backend.entity.Transaction;
import com.bms.backend.entity.User;
import com.bms.backend.repository.AccountRepository;
import com.bms.backend.repository.CardRepository;
import com.bms.backend.repository.TransactionRepository;
import com.bms.backend.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/dashboard")
@RequiredArgsConstructor
public class DashboardController {

    private final UserRepository userRepository;
    private final AccountRepository accountRepository;
    private final TransactionRepository transactionRepository;
    private final CardRepository cardRepository;

    private User getCurrentUser() {
        String username = SecurityContextHolder.getContext().getAuthentication().getName();
        return userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));
    }

    @GetMapping("/account")
    public ResponseEntity<Account> getAccountDetails() {
        User user = getCurrentUser();
        Account account = accountRepository.findByUserId(user.getId());
        return ResponseEntity.ok(account);
    }

    @GetMapping("/transactions")
    public ResponseEntity<List<Transaction>> getTransactions() {
        User user = getCurrentUser();
        Account account = accountRepository.findByUserId(user.getId());
        List<Transaction> transactions = transactionRepository.findByAccountId(account.getId());
        return ResponseEntity.ok(transactions);
    }

    @GetMapping("/cards")
    public ResponseEntity<List<Card>> getCards() {
        User user = getCurrentUser();
        List<Card> cards = cardRepository.findByUserId(user.getId());

        // Lazy migration: Populate missing fields for existing cards
        boolean updated = false;
        for (Card card : cards) {
            boolean changed = false;
            if (card.getCvv() == null || card.getCvv().isEmpty()) {
                card.setCvv(generateUniqueCvv(user.getId()));
                changed = true;
            }
            if (card.getExpiryDate() == null || card.getExpiryDate().isEmpty()) {
                card.setExpiryDate(generateExpiryDate());
                changed = true;
            }
            if (card.getCardNetwork() == null || card.getCardNetwork().isEmpty()) {
                // Default to Visa if unknown
                card.setCardNetwork("Visa");
                changed = true;
            }
            if (changed)
                updated = true;
        }

        if (updated) {
            cardRepository.saveAll(cards);
        }

        return ResponseEntity.ok(cards);
    }

    @org.springframework.web.bind.annotation.PostMapping("/cards")
    public ResponseEntity<Card> addCard(@org.springframework.web.bind.annotation.RequestBody AddCardRequest request) {
        User user = getCurrentUser();
        Card card = new Card();
        card.setUser(user);
        card.setCardName(request.cardName());
        card.setCardType(request.cardType()); // Credit or Debit
        card.setCardNetwork(request.cardNetwork()); // Visa, Mastercard, Rupay

        // Generate mock details
        card.setCardNumber(generateCardNumber(request.cardNetwork()));
        card.setCvv(generateUniqueCvv(user.getId())); // Ensure unique CVV

        card.setExpiryDate(generateExpiryDate());

        // Set limits based on type
        if ("Credit".equalsIgnoreCase(request.cardType())) {
            card.setTotalLimit(100000.0);
            card.setAvailableAmount(100000.0);
        } else {
            // For Debit, link to account balance ideally, but for now mock limit
            card.setTotalLimit(50000.0);
            card.setAvailableAmount(50000.0);
        }
        card.setAmountUsed(0.0);
        card.setTotalDueAmount(0.0);

        return ResponseEntity.ok(cardRepository.save(card));
    }

    @org.springframework.web.bind.annotation.PostMapping("/cards/pay")
    public ResponseEntity<?> payWithCard(
            @org.springframework.web.bind.annotation.RequestBody CardPaymentRequest request) {
        User user = getCurrentUser();
        Card card = cardRepository.findById(request.cardId())
                .orElseThrow(() -> new RuntimeException("Card not found"));

        System.out.println("Processing Payment: " + request);

        if (!card.getUser().getId().equals(user.getId())) {
            return ResponseEntity.status(403).body("Unauthorized");
        }

        String storedCvv = card.getCvv() != null ? card.getCvv().trim() : "";
        String inputCvv = request.cvv() != null ? request.cvv().trim() : "";

        if (!storedCvv.equals(inputCvv)) {
            System.out.println("CVV Mismatch. Expected: " + storedCvv + ", Got: " + inputCvv);
            return ResponseEntity.badRequest().body("Invalid CVV");
        }

        if (card.getAvailableAmount() < request.amount()) {
            System.out.println(
                    "Insufficient Limit. Available: " + card.getAvailableAmount() + ", Request: " + request.amount());
            return ResponseEntity.badRequest().body("Insufficient limit");
        }

        // Process Payment
        card.setAvailableAmount(card.getAvailableAmount() - request.amount());
        card.setAmountUsed(card.getAmountUsed() + request.amount());
        card.setTotalDueAmount(card.getTotalDueAmount() + request.amount());
        cardRepository.save(card);

        // Record Transaction
        Account account = accountRepository.findByUserId(user.getId());
        Transaction tx = new Transaction();
        tx.setAccount(account);
        tx.setTransactionDate(new java.util.Date());
        tx.setSummary("Card Payment: " + request.description());
        tx.setDebit(request.amount());
        tx.setCredit(0.0);

        if ("Debit".equalsIgnoreCase(card.getCardType())) {
            account.setBalance(account.getBalance() - request.amount());
            accountRepository.save(account);
        }
        tx.setClosingBalance(account.getBalance());
        transactionRepository.save(tx);

        return ResponseEntity.ok("Payment successful");
    }

    private String generateUniqueCvv(Long userId) {
        java.util.Random random = new java.util.Random();
        String cvv;
        int maxAttempts = 100; // Avoid infinite loop
        int attempts = 0;

        // Get existing CVVs for this user to check against
        List<Card> existingCards = cardRepository.findByUserId(userId);
        java.util.Set<String> existingCvvs = new java.util.HashSet<>();
        for (Card c : existingCards) {
            if (c.getCvv() != null)
                existingCvvs.add(c.getCvv());
        }

        do {
            cvv = String.format("%03d", random.nextInt(900) + 100); // 100-999
            attempts++;
        } while (existingCvvs.contains(cvv) && attempts < maxAttempts);

        return cvv;
    }

    private String generateExpiryDate() {
        java.util.Calendar cal = java.util.Calendar.getInstance();
        cal.add(java.util.Calendar.YEAR, new java.util.Random().nextInt(5) + 1);
        cal.set(java.util.Calendar.MONTH, new java.util.Random().nextInt(12));
        java.text.SimpleDateFormat sdf = new java.text.SimpleDateFormat("MM/yy");
        return sdf.format(cal.getTime());
    }

    private String generateCardNumber(String network) {
        String prefix = "4"; // Visa default
        if ("Mastercard".equalsIgnoreCase(network))
            prefix = "5";
        if ("Rupay".equalsIgnoreCase(network))
            prefix = "6";

        StringBuilder sb = new StringBuilder(prefix);
        java.util.Random random = new java.util.Random();
        for (int i = 0; i < 15; i++) {
            sb.append(random.nextInt(10));
        }
        // Ideally calculate Luhn checksum, but mocking for now
        return sb.toString().replaceAll("(.{4})", "$1 ").trim();
    }

    public record AddCardRequest(String cardType, String cardNetwork, String cardName) {
    }

    public record CardPaymentRequest(Long cardId, Double amount, String cvv, String description) {
    }
}
