package utez.edu.mx.backend.service;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import utez.edu.mx.backend.dto.response.UserResponse;
import utez.edu.mx.backend.kernel.ApiResponse;
import utez.edu.mx.backend.model.Usuario;
import utez.edu.mx.backend.repository.UsuarioRepository;

@Service
public class UserService {

    private final UsuarioRepository usuarioRepository;

    public UserService(UsuarioRepository usuarioRepository) {
        this.usuarioRepository = usuarioRepository;
    }

    @Transactional(readOnly = true)
    public ResponseEntity<ApiResponse> getProfile(String email) {
        Usuario usuario = usuarioRepository.findByCorreo(email)
                .orElseThrow(() -> new RuntimeException("Usuario no encontrado"));
        UserResponse response = new UserResponse(
                usuario.getId(), usuario.getNombre(), usuario.getCorreo(),
                usuario.getRol().name(), usuario.getEstado().name());
        ApiResponse apiResponse = new ApiResponse(
                response, "Perfil recuperado", false, HttpStatus.OK);
        return new ResponseEntity<>(apiResponse, HttpStatus.OK);
    }

    @Transactional
    public ResponseEntity<ApiResponse> updateProfile(String email) {
        Usuario usuario = usuarioRepository.findByCorreo(email)
                .orElseThrow(() -> new RuntimeException("Usuario no encontrado"));
        UserResponse response = new UserResponse(
                usuario.getId(), usuario.getNombre(), usuario.getCorreo(),
                usuario.getRol().name(), usuario.getEstado().name());
        ApiResponse apiResponse = new ApiResponse(
                response, "Perfil actualizado", false, HttpStatus.OK);
        return new ResponseEntity<>(apiResponse, HttpStatus.OK);
    }

    @Transactional(readOnly = true)
    public ResponseEntity<ApiResponse> listPediatras() {
        List<UserResponse> response = usuarioRepository.findAll().stream()
                .filter(u -> u.getRol() == Usuario.Rol.PEDIATRA)
                .filter(u -> u.getEstado() == Usuario.Estado.ACTIVA)
                .map(u -> new UserResponse(u.getId(), u.getNombre(), u.getCorreo(),
                        u.getRol().name(), u.getEstado().name()))
                .collect(Collectors.toList());
        ApiResponse apiResponse = new ApiResponse(response, "Pediatras recuperados", false, HttpStatus.OK);
        return new ResponseEntity<>(apiResponse, HttpStatus.OK);
    }
}
