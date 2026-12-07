package utez.edu.mx.backend.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import java.util.Collections;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import jakarta.validation.Valid;
import utez.edu.mx.backend.dto.request.AppointmentRequest;
import utez.edu.mx.backend.kernel.ApiResponse;
import utez.edu.mx.backend.model.Usuario;
import utez.edu.mx.backend.repository.UsuarioRepository;
import utez.edu.mx.backend.service.AppointmentService;

@RestController
@RequestMapping("/api/v1/appointments")
public class AppointmentController {

    private final AppointmentService appointmentService;
    private final UsuarioRepository usuarioRepository;

    public AppointmentController(AppointmentService appointmentService,
                                 UsuarioRepository usuarioRepository) {
        this.appointmentService = appointmentService;
        this.usuarioRepository = usuarioRepository;
    }

    private Long currentUserId(UserDetails userDetails) {
        Usuario usuario = usuarioRepository.findByCorreo(userDetails.getUsername())
                .orElseThrow(() -> new RuntimeException("Usuario no encontrado"));
        return usuario.getId();
    }

    @GetMapping
    public ResponseEntity<ApiResponse> list(@AuthenticationPrincipal UserDetails userDetails) {
        return appointmentService.listByUser(currentUserId(userDetails));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse> get(@AuthenticationPrincipal UserDetails userDetails,
                                           @PathVariable Long id) {
        return appointmentService.getById(id, currentUserId(userDetails));
    }

    @PostMapping
    public ResponseEntity<ApiResponse> create(@AuthenticationPrincipal UserDetails userDetails,
                                              @Valid @RequestBody AppointmentRequest request) {
        return appointmentService.create(currentUserId(userDetails), request);
    }
    
    @GetMapping("/availability")
    public ResponseEntity<ApiResponse> availability(@RequestParam(required = false) Long pediatraId) {
        // If pediatraId provided, return confirmed appointments for that pediatra; else return empty list
        if (pediatraId == null) {
            ApiResponse response = new ApiResponse(Collections.emptyList(), "No pediatra especificado", false, HttpStatus.OK);
            return new ResponseEntity<>(response, HttpStatus.OK);
        }
        return appointmentService.availability(pediatraId);
    }
    
    @PatchMapping("/{id}/cancel")
    public ResponseEntity<ApiResponse> cancel(@AuthenticationPrincipal UserDetails userDetails,
                                              @PathVariable Long id) {
        return appointmentService.cancel(id, currentUserId(userDetails));
    }

    @PatchMapping("/{id}/reschedule")
    public ResponseEntity<ApiResponse> reschedule(@AuthenticationPrincipal UserDetails userDetails,
                                                  @PathVariable Long id,
                                                  @Valid @RequestBody AppointmentRequest request) {
        return appointmentService.reschedule(id, currentUserId(userDetails), request);
    }
}
