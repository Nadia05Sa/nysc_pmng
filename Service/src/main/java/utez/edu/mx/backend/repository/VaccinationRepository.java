package utez.edu.mx.backend.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import utez.edu.mx.backend.model.Vaccination;

public interface VaccinationRepository extends JpaRepository<Vaccination, Long> {
    List<Vaccination> findByMenorId(Long menorId);
}

