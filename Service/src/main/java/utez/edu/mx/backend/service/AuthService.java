package utez.edu.mx.backend.service;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import utez.edu.mx.backend.dto.request.LoginRequest;
import utez.edu.mx.backend.dto.request.RegisterRequest;
import utez.edu.mx.backend.dto.response.AuthResponse;
import utez.edu.mx.backend.dto.response.UserResponse;
import utez.edu.mx.backend.kernel.ApiResponse;
import utez.edu.mx.backend.model.Usuario;
import utez.edu.mx.backend.repository.UsuarioRepository;
import utez.edu.mx.backend.security.JwtUtil;

@Service
public class AuthService {

    private final UsuarioRepository usuarioRepository;
    private final PasswordEncoder passwordEncoder;
    private final AuthenticationManager authenticationManager;
    private final JwtUtil jwtUtil;

    public AuthService(UsuarioRepository usuarioRepository,
                       PasswordEncoder passwordEncoder,
                       AuthenticationManager authenticationManager,
                       JwtUtil jwtUtil) {
        this.usuarioRepository = usuarioRepository;
        this.passwordEncoder = passwordEncoder;
        this.authenticationManager = authenticationManager;
        this.jwtUtil = jwtUtil;
    }

    @Transactional
    public ResponseEntity<ApiResponse> register(RegisterRequest request) {
        if (usuarioRepository.existsByCorreo(request.getCorreo())) {
            ApiResponse response = new ApiResponse(
                    null, "El correo ya está registrado", true, HttpStatus.CONFLICT);
            return new ResponseEntity<>(response, HttpStatus.CONFLICT);
        }

        Usuario usuario = new Usuario();
        usuario.setNombre(request.getNombre());
        usuario.setCorreo(request.getCorreo());
        usuario.setPassword(passwordEncoder.encode(request.getPassword()));
        usuario.setRol(Usuario.Rol.valueOf(request.getRol()));
        usuario.setEstado(Usuario.Estado.ACTIVA);

        Usuario saved = usuarioRepository.save(usuario);
        UserResponse userResponse = toUserResponse(saved);

        AuthResponse authResponse = new AuthResponse(
                jwtUtil.generateToken(new org.springframework.security.core.userdetails.User(
                        saved.getCorreo(), saved.getPassword(),
                        java.util.Collections.singletonList(
                                new org.springframework.security.core.authority.SimpleGrantedAuthority(
                                        "ROLE_" + saved.getRol().name())))),
                "Bearer", saved.getId(), saved.getNombre(),
                saved.getCorreo(), saved.getRol().name());

        ApiResponse response = new ApiResponse(
                authResponse, "Usuario registrado", false, HttpStatus.CREATED);
        return new ResponseEntity<>(response, HttpStatus.CREATED);
    }

    public ResponseEntity<ApiResponse> login(LoginRequest request) {
        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(request.getCorreo(), request.getPassword()));

        Usuario usuario = usuarioRepository.findByCorreo(request.getCorreo())
                .orElseThrow(() -> new RuntimeException("Usuario no encontrado"));

        if (usuario.getEstado() != Usuario.Estado.ACTIVA) {
            ApiResponse response = new ApiResponse(
                    null, "La cuenta no está activa", true, HttpStatus.FORBIDDEN);
            return new ResponseEntity<>(response, HttpStatus.FORBIDDEN);
        }

        UserDetails userDetails = new org.springframework.security.core.userdetails.User(
                usuario.getCorreo(), usuario.getPassword(),
                java.util.Collections.singletonList(
                        new org.springframework.security.core.authority.SimpleGrantedAuthority(
                                "ROLE_" + usuario.getRol().name())));

        String token = jwtUtil.generateToken(userDetails);
        AuthResponse authResponse = new AuthResponse(
                token, "Bearer", usuario.getId(), usuario.getNombre(),
                usuario.getCorreo(), usuario.getRol().name());

        ApiResponse response = new ApiResponse(
                authResponse, "Inicio de sesión exitoso", false, HttpStatus.OK);
        return new ResponseEntity<>(response, HttpStatus.OK);
    }

    public ResponseEntity<ApiResponse> refresh(String token) {
        if (token == null || token.isEmpty()) {
            ApiResponse response = new ApiResponse(null, "Token inválido", true, HttpStatus.BAD_REQUEST);
            return new ResponseEntity<>(response, HttpStatus.BAD_REQUEST);
        }
        try {
            String username = jwtUtil.extractUsername(token);
            Usuario usuario = usuarioRepository.findByCorreo(username)
                    .orElseThrow(() -> new RuntimeException("Usuario no encontrado"));

            UserDetails userDetails = new org.springframework.security.core.userdetails.User(
                    usuario.getCorreo(), usuario.getPassword(),
                    java.util.Collections.singletonList(
                            new org.springframework.security.core.authority.SimpleGrantedAuthority(
                                    "ROLE_" + usuario.getRol().name())));

            if (!jwtUtil.isTokenValid(token, userDetails)) {
                ApiResponse response = new ApiResponse(null, "Token inválido o expirado", true, HttpStatus.UNAUTHORIZED);
                return new ResponseEntity<>(response, HttpStatus.UNAUTHORIZED);
            }

            String newToken = jwtUtil.generateToken(userDetails);
            AuthResponse authResponse = new AuthResponse(
                    newToken, "Bearer", usuario.getId(), usuario.getNombre(),
                    usuario.getCorreo(), usuario.getRol().name());
            ApiResponse response = new ApiResponse(authResponse, "Token renovado", false, HttpStatus.OK);
            return new ResponseEntity<>(response, HttpStatus.OK);
        } catch (Exception e) {
            ApiResponse response = new ApiResponse(null, "No se pudo renovar token", true, HttpStatus.INTERNAL_SERVER_ERROR);
            return new ResponseEntity<>(response, HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }

    private UserResponse toUserResponse(Usuario usuario) {
        return new UserResponse(
                usuario.getId(), usuario.getNombre(), usuario.getCorreo(),
                usuario.getRol().name(), usuario.getEstado().name());
    }
}
