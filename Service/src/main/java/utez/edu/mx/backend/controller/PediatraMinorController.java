package utez.edu.mx.backend.controller;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import utez.edu.mx.backend.dto.response.MinorResponse;
import utez.edu.mx.backend.kernel.ApiResponse;
import utez.edu.mx.backend.model.Menor;
import utez.edu.mx.backend.repository.MenorRepository;

@RestController
@RequestMapping("/api/v1/pediatra/minors")
public class PediatraMinorController {

    private final MenorRepository menorRepository;

    public PediatraMinorController(MenorRepository menorRepository) {
        this.menorRepository = menorRepository;
    }

    @GetMapping
    public ResponseEntity<ApiResponse> list() {
        List<MinorResponse> response = menorRepository.findAll().stream()
                .filter(m -> m.getEstado() == Menor.Estado.ACTIVO)
                .map(m -> new MinorResponse(
                        m.getId(), m.getNombre(), m.getFechaNacimiento(),
                        m.getGenero(), m.getEstado().name(),
                        m.getTutor() != null ? m.getTutor().getId() : null))
                .collect(Collectors.toList());
        ApiResponse apiResponse = new ApiResponse(response, "Pacientes recuperados", false, HttpStatus.OK);
        return new ResponseEntity<>(apiResponse, HttpStatus.OK);
    }
}
