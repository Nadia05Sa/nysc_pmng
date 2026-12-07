package utez.edu.mx.backend.service;

import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import utez.edu.mx.backend.dto.request.CatalogoRequest;
import utez.edu.mx.backend.exception.ResourceNotFoundException;
import utez.edu.mx.backend.kernel.ApiResponse;
import utez.edu.mx.backend.model.Catalogo;
import utez.edu.mx.backend.repository.CatalogoRepository;

@Service
public class CatalogoService {

    private final CatalogoRepository catalogoRepository;

    public CatalogoService(CatalogoRepository catalogoRepository) {
        this.catalogoRepository = catalogoRepository;
    }

    public ResponseEntity<ApiResponse> list() {
        List<Map<String, Object>> data = catalogoRepository.findAll().stream()
                .map(this::toMap)
                .collect(Collectors.toList());
        return ResponseEntity.ok(new ApiResponse(data, "Catálogos recuperados", false, HttpStatus.OK));
    }

    @Transactional
    public ResponseEntity<ApiResponse> create(CatalogoRequest request) {
        Catalogo catalogo = new Catalogo();
        catalogo.setNombre(request.getNombre().trim());
        catalogo.setValor(request.getValor().trim());
        catalogo.setActivo(request.getActivo() == null || request.getActivo());
        catalogo.setCreatedAt(LocalDateTime.now());
        catalogo.setUpdatedAt(LocalDateTime.now());
        Catalogo saved = catalogoRepository.save(catalogo);
        return new ResponseEntity<>(
                new ApiResponse(toMap(saved), "Catálogo creado", false, HttpStatus.CREATED),
                HttpStatus.CREATED);
    }

    @Transactional
    public ResponseEntity<ApiResponse> update(Long id, CatalogoRequest request) {
        Catalogo catalogo = catalogoRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Catálogo no encontrado"));
        catalogo.setNombre(request.getNombre().trim());
        catalogo.setValor(request.getValor().trim());
        if (request.getActivo() != null) {
            catalogo.setActivo(request.getActivo());
        }
        catalogo.setUpdatedAt(LocalDateTime.now());
        Catalogo saved = catalogoRepository.save(catalogo);
        return ResponseEntity.ok(new ApiResponse(toMap(saved), "Catálogo actualizado", false, HttpStatus.OK));
    }

    @Transactional
    public ResponseEntity<ApiResponse> delete(Long id) {
        Catalogo catalogo = catalogoRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Catálogo no encontrado"));
        catalogoRepository.delete(catalogo);
        return ResponseEntity.ok(new ApiResponse(null, "Catálogo eliminado", false, HttpStatus.OK));
    }

    private Map<String, Object> toMap(Catalogo catalogo) {
        Map<String, Object> map = new HashMap<>();
        map.put("id", catalogo.getId());
        map.put("nombre", catalogo.getNombre());
        map.put("valor", catalogo.getValor());
        map.put("activo", catalogo.isActivo());
        return map;
    }
}
