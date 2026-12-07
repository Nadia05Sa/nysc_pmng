package utez.edu.mx.backend.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import utez.edu.mx.backend.model.Growth;

public interface GrowthRepository extends JpaRepository<Growth, Long> {
    List<Growth> findByMenorId(Long menorId);
}

