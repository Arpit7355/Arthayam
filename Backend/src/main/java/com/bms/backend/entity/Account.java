package com.bms.backend.entity;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Data
public class Account {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    private String accountNumber;
    private String accountType;
    private Double balance;
    private String branchAddress;
    private String ifscCode;
    
    @OneToOne
    private User user;
}
