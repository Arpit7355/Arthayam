package com.bms.backend.entity;

import jakarta.persistence.*;
import lombok.Data;
import java.util.Date;

@Entity
@Data
public class Transaction {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    private Date transactionDate;
    private String summary;
    private Double credit;
    private Double debit;
    private Double closingBalance;
    
    @ManyToOne
    private Account account;
}
