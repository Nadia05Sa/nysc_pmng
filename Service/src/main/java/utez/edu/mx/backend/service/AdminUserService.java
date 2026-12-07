package utez.edu.mx.backend.service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import utez.edu.mx.backend.dto.request.AdminUserRequest;
import utez.edu.mx.backend.dto.response.UserResponse;
import utez.edu.mx.backend.exception.BadRequestException;
import utez.edu.mx.backend.exception.ResourceNotFoundException;
import utez.edu.mx.backend.kernel.ApiResponse;
import utez.edu.mx.backend.model.Usuario;
import utez.edu.mx.backend.repository.UsuarioRepository;

@Service
public class AdminUserService {

    private final UsuarioRepository usuarioRepository;
    private final PasswordEncoder passwordEncoder;

    public AdminUserService(UsuarioRepository usuarioRepository, PasswordEncoder passwordEncoder) {
        this.usuarioRepository = usuarioRepository;
        this.passwordEncoder = passwordEncoder;
    }

    public ResponseEntity<ApiResponse> listUsers() {
        List<UserResponse> response = usuarioRepository.findAll().stream()
                .map(this::toUserResponse)
                .collect(Collectors.toList());
        return ResponseEntity.ok(new ApiResponse(response, "Usuarios recuperados", false, HttpStatus.OK));
    }

    public ResponseEntity<ApiResponse> listPediatras() {
        List<UserResponse> response = usuarioRepository.findAll().stream()
                .filter(u -> u.getRol() == Usuario.Rol.PEDIATRA)
                .map(this::toUserResponse)
                .collect(Collectors.toList());
        return ResponseEntity.ok(new ApiResponse(response, "Pediatras recuperados", false, HttpStatus.OK));
    }

    @Transactional
    public ResponseEntity<ApiResponse> create(AdminUserRequest request) {
        if (usuarioRepository.existsByCorreo(request.getCorreo())) {
            throw new BadRequestException("El correo ya está registrado");
        }
        if (request.getPassword() == null || request.getPassword().isBlank()) {
            throw new BadRequestException("La contraseña es obligatoria al crear un usuario");
        }

        Usuario usuario = new Usuario();
        usuario.setNombre(request.getNombre().trim());
        usuario.setCorreo(request.getCorreo().trim().toLowerCase());
        usuario.setPassword(passwordEncoder.encode(request.getPassword()));
        usuario.setRol(Usuario.Rol.valueOf(request.getRol()));
        usuario.setEstado(request.getEstado() != null
                ? Usuario.Estado.valueOf(request.getEstado())
                : Usuario.Estado.ACTIVA);
        usuario.setCreatedAt(LocalDateTime.now());
        usuario.setUpdatedAt(LocalDateTime.now());

        Usuario saved = usuarioRepository.save(usuario);
        return new ResponseEntity<>(
                new ApiResponse(toUserResponse(saved), "Usuario creado", false, HttpStatus.CREATED),
                HttpStatus.CREATED);
    }

    @Transactional
    public ResponseEntity<ApiResponse> update(Long id, AdminUserRequest request) {
        Usuario usuario = usuarioRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Usuario no encontrado"));

        if (!usuario.getCorreo().equalsIgnoreCase(request.getCorreo())
                && usuarioRepository.existsByCorreo(request.getCorreo())) {
            throw new BadRequestException("El correo ya está registrado");
        }

        usuario.setNombre(request.getNombre().trim());
        usuario.setCorreo(request.getCorreo().trim().toLowerCase());
        usuario.setRol(Usuario.Rol.valueOf(request.getRol()));
        if (request.getEstado() != null) {
            usuario.setEstado(Usuario.Estado.valueOf(request.getEstado()));
        }
        if (request.getPassword() != null && !request.getPassword().isBlank()) {
            usuario.setPassword(passwordEncoder.encode(request.getPassword()));
        }
        usuario.setUpdatedAt(LocalDateTime.now());

        Usuario saved = usuarioRepository.save(usuario);
        return ResponseEntity.ok(new ApiResponse(toUserResponse(saved), "Usuario actualizado", false, HttpStatus.OK));
    }

    @Transactional
    public ResponseEntity<ApiResponse> delete(Long id) {
        Usuario usuario = usuarioRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Usuario no encontrado"));
        usuario.setEstado(Usuario.Estado.DESACTIVADA);
        usuario.setUpdatedAt(LocalDateTime.now());
        usuarioRepository.save(usuario);
        return ResponseEntity.ok(new ApiResponse(toUserResponse(usuario), "Usuario desactivado", false, HttpStatus.OK));
    }

    private UserResponse toUserResponse(Usuario usuario) {
        return new UserResponse(
                usuario.getId(),
                usuario.getNombre(),
                usuario.getCorreo(),
                usuario.getRol().name(),
                usuario.getEstado().name());
    }
}
