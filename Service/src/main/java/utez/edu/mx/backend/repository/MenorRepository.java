package utez.edu.mx.backend.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import utez.edu.mx.backend.model.Menor;

public interface MenorRepository extends JpaRepository<Menor, Long> {

    List<Menor> findByTutorId(Long tutorId);

    List<Menor> findByTutorIdAndEstado(Long tutorId, Menor.Estado estado);
}
