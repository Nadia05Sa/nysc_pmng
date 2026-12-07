package utez.edu.mx.backend.service;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import utez.edu.mx.backend.kernel.ApiResponse;
import utez.edu.mx.backend.model.Menor;
import utez.edu.mx.backend.model.Vaccination;
import utez.edu.mx.backend.repository.MenorRepository;
import utez.edu.mx.backend.repository.VaccinationRepository;

@Service
public class VaccinationService {

    private final VaccinationRepository vaccinationRepository;
    private final MenorRepository menorRepository;

    public VaccinationService(VaccinationRepository vaccinationRepository, MenorRepository menorRepository) {
        this.vaccinationRepository = vaccinationRepository;
        this.menorRepository = menorRepository;
    }

    @Transactional(readOnly = true)
    public ResponseEntity<ApiResponse> list(Long minorId) {
        Menor menor = menorRepository.findById(minorId)
                .orElseThrow(() -> new RuntimeException("Menor no encontrado"));
        List<Vaccination> items = vaccinationRepository.findByMenorId(minorId);
        ApiResponse response = new ApiResponse(items, "Historial de vacunación", false, HttpStatus.OK);
        return new ResponseEntity<>(response, HttpStatus.OK);
    }

    @Transactional
    public ResponseEntity<ApiResponse> create(Long minorId, Vaccination payload) {
        Menor menor = menorRepository.findById(minorId)
                .orElseThrow(() -> new RuntimeException("Menor no encontrado"));
        payload.setMenor(menor);
        Vaccination saved = vaccinationRepository.save(payload);
        ApiResponse response = new ApiResponse(saved, "Vacunación registrada", false, HttpStatus.CREATED);
        return new ResponseEntity<>(response, HttpStatus.CREATED);
    }
}

