package com.bms.backend.entity;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Data
public class Card {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String cardNumber;
    private String cardName;
    private String cardType;
    private Double totalLimit;
    private Double amountUsed;
    private Double availableAmount;
    private Double totalDueAmount;

    private String cardNetwork; // Visa, Mastercard, Rupay
    private String cvv;
    private String expiryDate;

    @ManyToOne
    private User user;
}
