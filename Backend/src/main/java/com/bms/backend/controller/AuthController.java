package com.bms.backend.controller;

import com.bms.backend.entity.Account;
import com.bms.backend.entity.User;
import com.bms.backend.entity.Transaction;
import com.bms.backend.entity.Card;
import com.bms.backend.repository.AccountRepository;
import com.bms.backend.repository.UserRepository;
import com.bms.backend.repository.TransactionRepository;
import com.bms.backend.repository.CardRepository;
import com.bms.backend.security.JwtService;
import lombok.Data;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.Date;

@RestController
@RequestMapping("/auth")
@RequiredArgsConstructor
public class AuthController {

    private final AuthenticationManager authenticationManager;
    private final UserRepository userRepository;
    private final AccountRepository accountRepository; // To create dummy data
    private final TransactionRepository transactionRepository; // To create dummy data
    private final CardRepository cardRepository; // To create dummy data
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;

    @PostMapping("/signup")
    public ResponseEntity<String> signup(@RequestBody User user) {
        if (userRepository.findByUsername(user.getUsername()).isPresent()) {
            return ResponseEntity.badRequest().body("Username already exists");
        }
        user.setPassword(passwordEncoder.encode(user.getPassword()));
        user.setRole("USER"); // Default role
        User savedUser = userRepository.save(user);
        
        // Initialize dummy data for the new user
        createDummyData(savedUser);
        
        return ResponseEntity.ok("User registered successfully");
    }

    @PostMapping("/login")
    public ResponseEntity<AuthResponse> login(@RequestBody AuthRequest request) {
        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(request.getUsername(), request.getPassword())
        );
        var user = userRepository.findByUsername(request.getUsername()).orElseThrow();
        var token = jwtService.generateToken(org.springframework.security.core.userdetails.User.builder()
                .username(user.getUsername())
                .password(user.getPassword())
                .roles(user.getRole())
                .build());
        return ResponseEntity.ok(new AuthResponse(token, user.getRole(), user.getUsername()));
    }

    private void createDummyData(User user) {
        // Create Account
        Account acc = new Account();
        acc.setAccountNumber("1234567890" + user.getId());
        acc.setAccountType("Savings");
        acc.setBalance(50000.0);
        acc.setBranchAddress("123 Main St, New York");
        acc.setIfscCode("HDFC0001234");
        acc.setUser(user);
        accountRepository.save(acc);

        // Create Transactions
        Transaction t1 = new Transaction();
        t1.setTransactionDate(new Date());
        t1.setSummary("Opening Balance");
        t1.setCredit(50000.0);
        t1.setDebit(0.0);
        t1.setClosingBalance(50000.0);
        t1.setAccount(acc);
        transactionRepository.save(t1);

        Transaction t2 = new Transaction();
        t2.setTransactionDate(new Date());
        t2.setSummary("ATM Withdrawal");
        t2.setCredit(0.0);
        t2.setDebit(2000.0);
        t2.setClosingBalance(48000.0);
        t2.setAccount(acc);
        transactionRepository.save(t2);
        
        // Update Account Balance
        acc.setBalance(48000.0);
        accountRepository.save(acc);

        // Create Cards
        Card c1 = new Card();
        c1.setCardName("Platinum Credit");
        c1.setCardNumber("4000-1234-5678-" + user.getId());
        c1.setCardType("Credit");
        c1.setTotalLimit(100000.0);
        c1.setAmountUsed(15000.0);
        c1.setAvailableAmount(85000.0);
        c1.setTotalDueAmount(15000.0);
        c1.setUser(user);
        cardRepository.save(c1);
    }
}

@Data
class AuthRequest {
    private String username;
    private String password;
}

@Data
@RequiredArgsConstructor
class AuthResponse {
    private final String token;
    private final String role;
    private final String username;
}
