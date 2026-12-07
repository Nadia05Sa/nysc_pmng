package utez.edu.mx.backend.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import utez.edu.mx.backend.model.Catalogo;

public interface CatalogoRepository extends JpaRepository<Catalogo, Long> {
}
