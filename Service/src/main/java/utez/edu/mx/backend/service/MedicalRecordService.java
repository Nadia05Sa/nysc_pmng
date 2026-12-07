package utez.edu.mx.backend.service;

import java.time.LocalDateTime;
import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import utez.edu.mx.backend.kernel.ApiResponse;
import utez.edu.mx.backend.model.MedicalRecord;
import utez.edu.mx.backend.model.Menor;
import utez.edu.mx.backend.repository.MedicalRecordRepository;
import utez.edu.mx.backend.repository.MenorRepository;

@Service
public class MedicalRecordService {

    private final MedicalRecordRepository medicalRecordRepository;
    private final MenorRepository menorRepository;

    public MedicalRecordService(MedicalRecordRepository medicalRecordRepository, MenorRepository menorRepository) {
        this.medicalRecordRepository = medicalRecordRepository;
        this.menorRepository = menorRepository;
    }

    @Transactional(readOnly = true)
    public ResponseEntity<ApiResponse> list(Long minorId) {
        Menor menor = menorRepository.findById(minorId)
                .orElseThrow(() -> new RuntimeException("Menor no encontrado"));
        List<MedicalRecord> items = medicalRecordRepository.findByMenorId(minorId);
        ApiResponse response = new ApiResponse(items, "Registros médicos", false, HttpStatus.OK);
        return new ResponseEntity<>(response, HttpStatus.OK);
    }

    @Transactional
    public ResponseEntity<ApiResponse> create(Long minorId, MedicalRecord payload) {
        Menor menor = menorRepository.findById(minorId)
                .orElseThrow(() -> new RuntimeException("Menor no encontrado"));
        payload.setMenor(menor);
        payload.setCreatedAt(LocalDateTime.now());
        MedicalRecord saved = medicalRecordRepository.save(payload);
        ApiResponse response = new ApiResponse(saved, "Registro médico creado", false, HttpStatus.CREATED);
        return new ResponseEntity<>(response, HttpStatus.CREATED);
    }
}

