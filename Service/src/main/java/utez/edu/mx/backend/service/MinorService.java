package utez.edu.mx.backend.service;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import utez.edu.mx.backend.dto.request.MinorRequest;
import utez.edu.mx.backend.dto.response.MinorResponse;
import utez.edu.mx.backend.kernel.ApiResponse;
import utez.edu.mx.backend.model.Menor;
import utez.edu.mx.backend.model.Usuario;
import utez.edu.mx.backend.repository.MenorRepository;
import utez.edu.mx.backend.repository.UsuarioRepository;

@Service
public class MinorService {

    private final MenorRepository menorRepository;
    private final UsuarioRepository usuarioRepository;

    public MinorService(MenorRepository menorRepository, UsuarioRepository usuarioRepository) {
        this.menorRepository = menorRepository;
        this.usuarioRepository = usuarioRepository;
    }

    @Transactional(readOnly = true)
    public ResponseEntity<ApiResponse> listByTutor(Long tutorId) {
        List<Menor> menores = menorRepository.findByTutorIdAndEstado(
                tutorId, Menor.Estado.ACTIVO);
        List<MinorResponse> response = menores.stream()
                .map(this::toMinorResponse)
                .collect(Collectors.toList());
        ApiResponse apiResponse = new ApiResponse(
                response, "Menores recuperados", false, HttpStatus.OK);
        return new ResponseEntity<>(apiResponse, HttpStatus.OK);
    }

    @Transactional
    public ResponseEntity<ApiResponse> create(Long tutorId, MinorRequest request) {
        Usuario tutor = usuarioRepository.findById(tutorId)
                .orElseThrow(() -> new RuntimeException("Tutor no encontrado"));

        if (tutor.getRol() != Usuario.Rol.TUTOR) {
            ApiResponse response = new ApiResponse(
                    null, "Solo un tutor puede registrar menores", true, HttpStatus.FORBIDDEN);
            return new ResponseEntity<>(response, HttpStatus.FORBIDDEN);
        }

        Menor menor = new Menor();
        menor.setNombre(request.getNombre());
        menor.setFechaNacimiento(request.getFechaNacimiento());
        menor.setGenero(request.getGenero());
        menor.setEstado(Menor.Estado.ACTIVO);
        menor.setTutor(tutor);

        Menor saved = menorRepository.save(menor);
        MinorResponse minorResponse = toMinorResponse(saved);

        ApiResponse response = new ApiResponse(
                minorResponse, "Menor registrado", false, HttpStatus.CREATED);
        return new ResponseEntity<>(response, HttpStatus.CREATED);
    }

    @Transactional(readOnly = true)
    public ResponseEntity<ApiResponse> getById(Long id, Long currentUserId) {
        Menor menor = menorRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Menor no encontrado"));

        Usuario currentUser = usuarioRepository.findById(currentUserId)
                .orElseThrow(() -> new RuntimeException("Usuario no encontrado"));

        boolean isTutorOwner = currentUser.getRol() == Usuario.Rol.TUTOR
                && menor.getTutor().getId().equals(currentUserId);
        boolean isPediatra = currentUser.getRol() == Usuario.Rol.PEDIATRA;

        if (!isTutorOwner && !isPediatra) {
            ApiResponse response = new ApiResponse(
                    null, "Acceso denegado a este menor", true, HttpStatus.FORBIDDEN);
            return new ResponseEntity<>(response, HttpStatus.FORBIDDEN);
        }

        MinorResponse minorResponse = toMinorResponse(menor);
        ApiResponse response = new ApiResponse(
                minorResponse, "Menor recuperado", false, HttpStatus.OK);
        return new ResponseEntity<>(response, HttpStatus.OK);
    }

    @Transactional
    public ResponseEntity<ApiResponse> update(Long id, MinorRequest request, Long currentUserId) {
        Menor menor = menorRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Menor no encontrado"));

        Usuario currentUser = usuarioRepository.findById(currentUserId)
                .orElseThrow(() -> new RuntimeException("Usuario no encontrado"));

        boolean isTutorOwner = currentUser.getRol() == Usuario.Rol.TUTOR
                && menor.getTutor().getId().equals(currentUserId);
        boolean isPediatra = currentUser.getRol() == Usuario.Rol.PEDIATRA;

        if (!isTutorOwner && !isPediatra) {
            ApiResponse response = new ApiResponse(
                    null, "Acceso denegado para actualizar este menor", true, HttpStatus.FORBIDDEN);
            return new ResponseEntity<>(response, HttpStatus.FORBIDDEN);
        }

        if (request.getNombre() != null) menor.setNombre(request.getNombre());
        if (request.getFechaNacimiento() != null) menor.setFechaNacimiento(request.getFechaNacimiento());
        if (request.getGenero() != null) menor.setGenero(request.getGenero());

        Menor saved = menorRepository.save(menor);
        MinorResponse minorResponse = toMinorResponse(saved);
        ApiResponse response = new ApiResponse(minorResponse, "Menor actualizado", false, HttpStatus.OK);
        return new ResponseEntity<>(response, HttpStatus.OK);
    }

    private MinorResponse toMinorResponse(Menor menor) {
        return new MinorResponse(
                menor.getId(), menor.getNombre(), menor.getFechaNacimiento(),
                menor.getGenero(), menor.getEstado().name(),
                menor.getTutor() != null ? menor.getTutor().getId() : null);
    }
}
