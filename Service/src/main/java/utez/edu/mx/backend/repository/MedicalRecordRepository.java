package utez.edu.mx.backend.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import utez.edu.mx.backend.model.MedicalRecord;

public interface MedicalRecordRepository extends JpaRepository<MedicalRecord, Long> {
    List<MedicalRecord> findByMenorId(Long menorId);
}

