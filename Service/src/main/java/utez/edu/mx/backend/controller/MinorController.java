package utez.edu.mx.backend.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import jakarta.validation.Valid;
import utez.edu.mx.backend.dto.request.MinorRequest;
import utez.edu.mx.backend.kernel.ApiResponse;
import utez.edu.mx.backend.model.Usuario;
import utez.edu.mx.backend.repository.UsuarioRepository;
import utez.edu.mx.backend.service.MinorService;

@RestController
@RequestMapping("/api/v1/tutor/minors")
public class MinorController {

    private final MinorService minorService;
    private final UsuarioRepository usuarioRepository;

    public MinorController(MinorService minorService, UsuarioRepository usuarioRepository) {
        this.minorService = minorService;
        this.usuarioRepository = usuarioRepository;
    }

    private Long currentUserId(UserDetails userDetails) {
        Usuario usuario = usuarioRepository.findByCorreo(userDetails.getUsername())
                .orElseThrow(() -> new RuntimeException("Usuario no encontrado"));
        return usuario.getId();
    }

    @GetMapping
    public ResponseEntity<ApiResponse> listByTutor(@AuthenticationPrincipal UserDetails userDetails) {
        return minorService.listByTutor(currentUserId(userDetails));
    }

    @PostMapping
    public ResponseEntity<ApiResponse> create(@AuthenticationPrincipal UserDetails userDetails,
                                              @Valid @RequestBody MinorRequest request) {
        return minorService.create(currentUserId(userDetails), request);
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse> getById(@AuthenticationPrincipal UserDetails userDetails,
                                               @PathVariable Long id) {
        return minorService.getById(id, currentUserId(userDetails));
    }
}
