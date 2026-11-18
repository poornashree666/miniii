package edu.gec.voiceupi.repository;

import edu.gec.voiceupi.model.DemoTransaction;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface DemoTransactionRepository extends JpaRepository<DemoTransaction, Long> {
    List<DemoTransaction> findTop20ByOrderByCreatedAtDesc();
}
