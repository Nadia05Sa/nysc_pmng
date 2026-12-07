package utez.edu.mx.backend.service;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import utez.edu.mx.backend.kernel.ApiResponse;
import utez.edu.mx.backend.model.Consultation;
import utez.edu.mx.backend.model.Menor;
import utez.edu.mx.backend.repository.ConsultationRepository;
import utez.edu.mx.backend.repository.MenorRepository;

@Service
public class ConsultationService {

    private final ConsultationRepository consultationRepository;
    private final MenorRepository menorRepository;

    public ConsultationService(ConsultationRepository consultationRepository, MenorRepository menorRepository) {
        this.consultationRepository = consultationRepository;
        this.menorRepository = menorRepository;
    }

    @Transactional
    public ResponseEntity<ApiResponse> create(Long minorId, Consultation payload) {
        Menor menor = menorRepository.findById(minorId)
                .orElseThrow(() -> new RuntimeException("Menor no encontrado"));
        payload.setMenor(menor);
        Consultation saved = consultationRepository.save(payload);
        ApiResponse response = new ApiResponse(saved, "Consulta registrada", false, HttpStatus.CREATED);
        return new ResponseEntity<>(response, HttpStatus.CREATED);
    }
}

