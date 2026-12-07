package utez.edu.mx.backend.service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import utez.edu.mx.backend.dto.request.AppointmentRequest;
import utez.edu.mx.backend.dto.response.AppointmentResponse;
import utez.edu.mx.backend.kernel.ApiResponse;
import utez.edu.mx.backend.model.Cita;
import utez.edu.mx.backend.model.Menor;
import utez.edu.mx.backend.model.Usuario;
import utez.edu.mx.backend.repository.CitaRepository;
import utez.edu.mx.backend.repository.MenorRepository;
import utez.edu.mx.backend.repository.UsuarioRepository;

@Service
public class AppointmentService {

    private final CitaRepository citaRepository;
    private final MenorRepository menorRepository;
    private final UsuarioRepository usuarioRepository;

    public AppointmentService(CitaRepository citaRepository,
                              MenorRepository menorRepository,
                              UsuarioRepository usuarioRepository) {
        this.citaRepository = citaRepository;
        this.menorRepository = menorRepository;
        this.usuarioRepository = usuarioRepository;
    }

    @Transactional(readOnly = true)
    public ResponseEntity<ApiResponse> listByUser(Long currentUserId) {
        Usuario currentUser = usuarioRepository.findById(currentUserId)
                .orElseThrow(() -> new RuntimeException("Usuario no encontrado"));

        List<Cita> citas;
        if (currentUser.getRol() == Usuario.Rol.TUTOR) {
            citas = citaRepository.findAll().stream()
                    .filter(c -> c.getMenor() != null
                            && c.getMenor().getTutor() != null
                            && c.getMenor().getTutor().getId().equals(currentUserId))
                    .collect(Collectors.toList());
        } else if (currentUser.getRol() == Usuario.Rol.PEDIATRA) {
            citas = citaRepository.findByPediatraId(currentUserId);
        } else {
            citas = citaRepository.findAll();
        }

        List<AppointmentResponse> response = citas.stream()
                .map(this::toAppointmentResponse)
                .collect(Collectors.toList());

        ApiResponse apiResponse = new ApiResponse(
                response, "Citas recuperadas", false, HttpStatus.OK);
        return new ResponseEntity<>(apiResponse, HttpStatus.OK);
    }

    @Transactional
    public ResponseEntity<ApiResponse> create(Long tutorId, AppointmentRequest request) {
        Menor menor = menorRepository.findById(request.getMenorId())
                .orElseThrow(() -> new RuntimeException("Menor no encontrado"));

        if (!menor.getTutor().getId().equals(tutorId)) {
            ApiResponse response = new ApiResponse(
                    null, "El menor no pertenece al tutor autenticado", true, HttpStatus.FORBIDDEN);
            return new ResponseEntity<>(response, HttpStatus.FORBIDDEN);
        }

        Usuario pediatra = usuarioRepository.findById(request.getPediatraId())
                .orElseThrow(() -> new RuntimeException("Pediatra no encontrado"));

        if (pediatra.getRol() != Usuario.Rol.PEDIATRA) {
            ApiResponse response = new ApiResponse(
                    null, "El usuario seleccionado no es pediatra", true, HttpStatus.BAD_REQUEST);
            return new ResponseEntity<>(response, HttpStatus.BAD_REQUEST);
        }

        if (request.getInicio().isAfter(request.getFin())
                || request.getInicio().isEqual(request.getFin())) {
            ApiResponse response = new ApiResponse(
                    null, "La fecha de inicio debe ser anterior a la de fin",
                    true, HttpStatus.BAD_REQUEST);
            return new ResponseEntity<>(response, HttpStatus.BAD_REQUEST);
        }

        boolean slotBusy = citaRepository.findConfirmedByPediatra(pediatra.getId()).stream()
                .anyMatch(existing -> !existing.getFin().isBefore(request.getInicio())
                        && !existing.getInicio().isAfter(request.getFin()));
        if (slotBusy) {
            ApiResponse response = new ApiResponse(
                    null, "El horario ya no está disponible", true, HttpStatus.CONFLICT);
            return new ResponseEntity<>(response, HttpStatus.CONFLICT);
        }

        Cita cita = new Cita();
        cita.setMenor(menor);
        cita.setPediatra(pediatra);
        cita.setInicio(request.getInicio());
        cita.setFin(request.getFin());
        cita.setMotivo(request.getMotivo());
        cita.setEstado(Cita.Estado.CONFIRMADA);
        cita.setCreatedAt(LocalDateTime.now());

        Cita saved = citaRepository.save(cita);
        AppointmentResponse appointmentResponse = toAppointmentResponse(saved);

        ApiResponse response = new ApiResponse(
                appointmentResponse, "Cita confirmada", false, HttpStatus.CREATED);
        return new ResponseEntity<>(response, HttpStatus.CREATED);
    }

    @Transactional(readOnly = true)
    public ResponseEntity<ApiResponse> getById(Long id, Long currentUserId) {
        Cita cita = citaRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Cita no encontrada"));

        Usuario currentUser = usuarioRepository.findById(currentUserId)
                .orElseThrow(() -> new RuntimeException("Usuario no encontrado"));

        boolean isOwner = currentUser.getRol() == Usuario.Rol.TUTOR
                && cita.getMenor().getTutor().getId().equals(currentUserId);
        boolean isPediatra = currentUser.getRol() == Usuario.Rol.PEDIATRA
                && cita.getPediatra().getId().equals(currentUserId);
        boolean isAdmin = currentUser.getRol() == Usuario.Rol.ADMINISTRADOR;

        if (!isOwner && !isPediatra && !isAdmin) {
            ApiResponse response = new ApiResponse(
                    null, "Acceso denegado a esta cita", true, HttpStatus.FORBIDDEN);
            return new ResponseEntity<>(response, HttpStatus.FORBIDDEN);
        }

        AppointmentResponse appointmentResponse = toAppointmentResponse(cita);
        ApiResponse response = new ApiResponse(
                appointmentResponse, "Cita recuperada", false, HttpStatus.OK);
        return new ResponseEntity<>(response, HttpStatus.OK);
    }

    @Transactional(readOnly = true)
    public ResponseEntity<ApiResponse> availability(Long pediatraId) {
        List<Cita> citas = citaRepository.findConfirmedByPediatra(pediatraId);
        List<AppointmentResponse> responseList = citas.stream()
                .map(this::toAppointmentResponse)
                .collect(Collectors.toList());
        ApiResponse apiResponse = new ApiResponse(responseList, "Disponibilidad del pediatra", false, HttpStatus.OK);
        return new ResponseEntity<>(apiResponse, HttpStatus.OK);
    }

    @Transactional
    public ResponseEntity<ApiResponse> cancel(Long id, Long currentUserId) {
        Cita cita = citaRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Cita no encontrada"));

        Usuario currentUser = usuarioRepository.findById(currentUserId)
                .orElseThrow(() -> new RuntimeException("Usuario no encontrado"));

        boolean isOwner = currentUser.getRol() == Usuario.Rol.TUTOR
                && cita.getMenor().getTutor().getId().equals(currentUserId);
        boolean isPediatra = currentUser.getRol() == Usuario.Rol.PEDIATRA
                && cita.getPediatra().getId().equals(currentUserId);
        boolean isAdmin = currentUser.getRol() == Usuario.Rol.ADMINISTRADOR;

        if (!isOwner && !isPediatra && !isAdmin) {
            ApiResponse response = new ApiResponse(
                    null, "Acceso denegado para cancelar esta cita", true, HttpStatus.FORBIDDEN);
            return new ResponseEntity<>(response, HttpStatus.FORBIDDEN);
        }

        cita.setEstado(Cita.Estado.CANCELADA);
        Cita saved = citaRepository.save(cita);
        AppointmentResponse appointmentResponse = toAppointmentResponse(saved);
        ApiResponse response = new ApiResponse(appointmentResponse, "Cita cancelada", false, HttpStatus.OK);
        return new ResponseEntity<>(response, HttpStatus.OK);
    }

    @Transactional
    public ResponseEntity<ApiResponse> reschedule(Long id, Long currentUserId, AppointmentRequest request) {
        Cita cita = citaRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Cita no encontrada"));

        Usuario currentUser = usuarioRepository.findById(currentUserId)
                .orElseThrow(() -> new RuntimeException("Usuario no encontrado"));

        boolean isOwner = currentUser.getRol() == Usuario.Rol.TUTOR
                && cita.getMenor().getTutor().getId().equals(currentUserId);
        boolean isPediatra = currentUser.getRol() == Usuario.Rol.PEDIATRA
                && cita.getPediatra().getId().equals(currentUserId);
        boolean isAdmin = currentUser.getRol() == Usuario.Rol.ADMINISTRADOR;

        if (!isOwner && !isPediatra && !isAdmin) {
            ApiResponse response = new ApiResponse(
                    null, "Acceso denegado para reagendar esta cita", true, HttpStatus.FORBIDDEN);
            return new ResponseEntity<>(response, HttpStatus.FORBIDDEN);
        }

        if (request.getInicio().isAfter(request.getFin())
                || request.getInicio().isEqual(request.getFin())) {
            ApiResponse response = new ApiResponse(
                    null, "La fecha de inicio debe ser anterior a la de fin",
                    true, HttpStatus.BAD_REQUEST);
            return new ResponseEntity<>(response, HttpStatus.BAD_REQUEST);
        }

        boolean slotBusy = citaRepository.findConfirmedByPediatra(cita.getPediatra().getId()).stream()
                .anyMatch(existing -> !existing.getFin().isBefore(request.getInicio())
                        && !existing.getInicio().isAfter(request.getFin())
                        && !existing.getId().equals(cita.getId()));
        if (slotBusy) {
            ApiResponse response = new ApiResponse(
                    null, "El horario ya no está disponible", true, HttpStatus.CONFLICT);
            return new ResponseEntity<>(response, HttpStatus.CONFLICT);
        }

        cita.setInicio(request.getInicio());
        cita.setFin(request.getFin());
        Cita saved = citaRepository.save(cita);
        AppointmentResponse appointmentResponse = toAppointmentResponse(saved);
        ApiResponse response = new ApiResponse(appointmentResponse, "Cita reagendada", false, HttpStatus.OK);
        return new ResponseEntity<>(response, HttpStatus.OK);
    }

    private AppointmentResponse toAppointmentResponse(Cita cita) {
        return new AppointmentResponse(
                cita.getId(),
                cita.getMenor().getId(), cita.getMenor().getNombre(),
                cita.getPediatra().getId(), cita.getPediatra().getNombre(),
                cita.getInicio(), cita.getFin(), cita.getMotivo(),
                cita.getEstado().name());
    }
}
