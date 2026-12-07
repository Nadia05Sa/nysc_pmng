package utez.edu.mx.backend.controller;

import java.util.Map;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import utez.edu.mx.backend.model.Consultation;
import utez.edu.mx.backend.service.ConsultationService;

import utez.edu.mx.backend.kernel.ApiResponse;

@RestController
@RequestMapping("/api/v1/consultations")
public class ConsultationController {
    private final ConsultationService consultationService;

    public ConsultationController(ConsultationService consultationService) {
        this.consultationService = consultationService;
    }

    @PostMapping
    public ResponseEntity<ApiResponse> create(@RequestBody java.util.Map<String, Object> body) {
        // Accept either { menorId: X, ... } or { menor: { id: X }, ... }
        Long minorId = null;
        if (body.containsKey("menorId")) {
            Object v = body.get("menorId");
            if (v instanceof Number) minorId = ((Number) v).longValue();
            else minorId = Long.valueOf(v.toString());
        } else if (body.containsKey("menor")) {
            Object menorObj = body.get("menor");
            if (menorObj instanceof java.util.Map) {
                Object idv = ((java.util.Map) menorObj).get("id");
                if (idv instanceof Number) minorId = ((Number) idv).longValue();
                else if (idv != null) minorId = Long.valueOf(idv.toString());
            }
        }

        if (minorId == null) {
            ApiResponse response = new ApiResponse(null, "MenorId requerido", true, HttpStatus.BAD_REQUEST);
            return new ResponseEntity<>(response, HttpStatus.BAD_REQUEST);
        }

        Consultation consultation = new Consultation();
        consultation.setMotivo(body.getOrDefault("motivo", body.getOrDefault("diagnostico", "")).toString());
        consultation.setDiagnostico(body.getOrDefault("diagnostico", "").toString());
        consultation.setTratamiento(body.getOrDefault("tratamiento", "").toString());
        consultation.setNotas(body.getOrDefault("observaciones", body.getOrDefault("notas", "")).toString());

        return consultationService.create(minorId, consultation);
    }
}

