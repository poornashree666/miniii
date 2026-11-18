package edu.gec.voiceupi.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "transactions")
public class DemoTransaction {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @Column(nullable = false, length = 100)
    private String recipient;
    @Column(nullable = false)
    private double amount;
    @Column(nullable = false, length = 10)
    private String language;
    @Column(nullable = false, length = 30)
    private String status = "SIMULATED";
    @Column(nullable = false)
    private LocalDateTime createdAt = LocalDateTime.now();

    public DemoTransaction() {}
    public DemoTransaction(String recipient, double amount, String language) {
        this.recipient = recipient;
        this.amount = amount;
        this.language = language;
        this.status = "SIMULATED";
        this.createdAt = LocalDateTime.now();
    }
    public Long getId() { return id; }
    public String getRecipient() { return recipient; }
    public double getAmount() { return amount; }
    public String getLanguage() { return language; }
    public String getStatus() { return status; }
    public LocalDateTime getCreatedAt() { return createdAt; }
}
