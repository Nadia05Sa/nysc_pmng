package utez.edu.mx.backend.service;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import utez.edu.mx.backend.dto.response.MinorResponse;
import utez.edu.mx.backend.kernel.ApiResponse;
import utez.edu.mx.backend.model.Growth;
import utez.edu.mx.backend.model.Menor;
import utez.edu.mx.backend.repository.GrowthRepository;
import utez.edu.mx.backend.repository.MenorRepository;

@Service
public class GrowthService {

    private final GrowthRepository growthRepository;
    private final MenorRepository menorRepository;

    public GrowthService(GrowthRepository growthRepository, MenorRepository menorRepository) {
        this.growthRepository = growthRepository;
        this.menorRepository = menorRepository;
    }

    @Transactional(readOnly = true)
    public ResponseEntity<ApiResponse> list(Long minorId) {
        Menor menor = menorRepository.findById(minorId)
                .orElseThrow(() -> new RuntimeException("Menor no encontrado"));
        List<Growth> items = growthRepository.findByMenorId(minorId);
        ApiResponse response = new ApiResponse(items, "Registros de crecimiento", false, HttpStatus.OK);
        return new ResponseEntity<>(response, HttpStatus.OK);
    }

    @Transactional
    public ResponseEntity<ApiResponse> create(Long minorId, Growth payload) {
        Menor menor = menorRepository.findById(minorId)
                .orElseThrow(() -> new RuntimeException("Menor no encontrado"));
        payload.setMenor(menor);
        Growth saved = growthRepository.save(payload);
        ApiResponse response = new ApiResponse(saved, "Registro creado", false, HttpStatus.CREATED);
        return new ResponseEntity<>(response, HttpStatus.CREATED);
    }
}

