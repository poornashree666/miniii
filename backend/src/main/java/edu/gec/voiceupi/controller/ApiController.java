package edu.gec.voiceupi.controller;

import edu.gec.voiceupi.model.DemoTransaction;
import edu.gec.voiceupi.repository.DemoTransactionRepository;
import jakarta.validation.Valid;
import jakarta.validation.constraints.*;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;
import java.util.List;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "http://localhost:5173")
public class ApiController {

    private final DemoTransactionRepository repository;

    public ApiController(DemoTransactionRepository repository) {
        this.repository = repository;
    }

    @GetMapping("/health")
    public Health health() {
        return new Health("UP", "Voice-First UPI Guide API is running");
    }

    @GetMapping("/transactions")
    public List<DemoTransaction> history() {
        return repository.findTop20ByOrderByCreatedAtDesc();
    }

    @PostMapping("/transactions/demo")
    @ResponseStatus(HttpStatus.CREATED)
    public DemoTransaction createDemo(@Valid @RequestBody CreateDemoRequest request) {
        String recipient = request.recipient().trim();

        if (recipient.isBlank()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Recipient is required");
        }

        return repository.save(
            new DemoTransaction(recipient, request.amount(), request.language())
        );
    }

    public record Health(String status, String message) {}

    public record CreateDemoRequest(
        @NotBlank @Size(max = 100) String recipient,
        @NotNull @DecimalMin("1.0") @DecimalMax("100000.0") Double amount,
        @NotBlank @Pattern(regexp = "en-IN|kn-IN") String language
    ) {}
}