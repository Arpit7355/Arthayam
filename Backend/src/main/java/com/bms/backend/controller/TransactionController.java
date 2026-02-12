package com.bms.backend.controller;

import com.bms.backend.entity.Account;
import com.bms.backend.entity.Transaction;
import com.bms.backend.entity.User;
import com.bms.backend.repository.AccountRepository;
import com.bms.backend.repository.TransactionRepository;
import com.bms.backend.repository.UserRepository;
import lombok.Data;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.Date;

@RestController
@RequestMapping("/api/transactions")
@RequiredArgsConstructor
public class TransactionController {

    private final UserRepository userRepository;
    private final AccountRepository accountRepository;
    private final TransactionRepository transactionRepository;
    private final SimpMessagingTemplate messagingTemplate;

    private User getCurrentUser() {
        String username = SecurityContextHolder.getContext().getAuthentication().getName();
        return userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));
    }

    @PostMapping("/transfer")
    public ResponseEntity<Transaction> createTransaction(@RequestBody TransferRequest request) {
        User user = getCurrentUser();
        Account account = accountRepository.findByUserId(user.getId());

        if (account == null) {
            return ResponseEntity.badRequest().build();
        }

        Double newBalance = account.getBalance();
        Double credit = 0.0;
        Double debit = 0.0;

        if ("CREDIT".equalsIgnoreCase(request.getType())) {
            credit = request.getAmount();
            newBalance += request.getAmount();
        } else {
            debit = request.getAmount();
            if (newBalance < request.getAmount()) {
                return ResponseEntity.badRequest().build();
            }
            newBalance -= request.getAmount();
        }

        // Update account balance
        account.setBalance(newBalance);
        accountRepository.save(account);

        // Create transaction
        Transaction transaction = new Transaction();
        transaction.setTransactionDate(new Date());
        transaction.setSummary(request.getSummary());
        transaction.setCredit(credit);
        transaction.setDebit(debit);
        transaction.setClosingBalance(newBalance);
        transaction.setAccount(account);
        transactionRepository.save(transaction);

        // Broadcast to all subscribers of this account
        messagingTemplate.convertAndSend(
                "/topic/transactions/" + account.getId(),
                transaction);

        return ResponseEntity.ok(transaction);
    }
}

@Data
class TransferRequest {
    private String summary;
    private Double amount;
    private String type; // "CREDIT" or "DEBIT"
}
