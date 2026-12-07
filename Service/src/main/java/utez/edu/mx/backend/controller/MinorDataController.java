package utez.edu.mx.backend.controller;

import java.util.Collections;
import java.util.Map;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import jakarta.validation.Valid;
import utez.edu.mx.backend.kernel.ApiResponse;
import utez.edu.mx.backend.model.Usuario;
import utez.edu.mx.backend.repository.UsuarioRepository;
import utez.edu.mx.backend.service.MinorService;
import utez.edu.mx.backend.service.MedicalRecordService;

@RestController
@RequestMapping("/api/v1/minors")
public class MinorDataController {

    private final MinorService minorService;
    private final UsuarioRepository usuarioRepository;
    private final MedicalRecordService medicalRecordService;

    public MinorDataController(MinorService minorService, UsuarioRepository usuarioRepository,
                               MedicalRecordService medicalRecordService) {
        this.minorService = minorService;
        this.usuarioRepository = usuarioRepository;
        this.medicalRecordService = medicalRecordService;
    }

    private Long currentUserId(UserDetails userDetails) {
        Usuario usuario = usuarioRepository.findByCorreo(userDetails.getUsername())
                .orElseThrow(() -> new RuntimeException("Usuario no encontrado"));
        return usuario.getId();
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse> getById(@AuthenticationPrincipal UserDetails userDetails,
                                               @PathVariable Long id) {
        return minorService.getById(id, currentUserId(userDetails));
    }

    @GetMapping("/{id}/record")
    public ResponseEntity<ApiResponse> getRecord(@PathVariable Long id) {
        return medicalRecordService.list(id);
    }

    @PostMapping("/{id}/record")
    public ResponseEntity<ApiResponse> createRecord(@PathVariable Long id, @RequestBody utez.edu.mx.backend.model.MedicalRecord body) {
        return medicalRecordService.create(id, body);
    }

    @PatchMapping("/{id}")
    public ResponseEntity<ApiResponse> update(@AuthenticationPrincipal UserDetails userDetails,
                                              @PathVariable Long id,
                                              @Valid @RequestBody utez.edu.mx.backend.dto.request.MinorRequest request) {
        return minorService.update(id, request, currentUserId(userDetails));
    }
}

