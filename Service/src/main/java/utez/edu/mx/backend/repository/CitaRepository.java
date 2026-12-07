package utez.edu.mx.backend.repository;

import java.time.LocalDateTime;
import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import utez.edu.mx.backend.model.Cita;

public interface CitaRepository extends JpaRepository<Cita, Long> {

    List<Cita> findByMenorId(Long menorId);

    List<Cita> findByPediatraId(Long pediatraId);

    List<Cita> findByEstado(Cita.Estado estado);

    @Query("SELECT c FROM Cita c WHERE c.pediatra.id = ?1 AND c.estado = 'CONFIRMADA'")
    List<Cita> findConfirmedByPediatra(Long pediatraId);
}
