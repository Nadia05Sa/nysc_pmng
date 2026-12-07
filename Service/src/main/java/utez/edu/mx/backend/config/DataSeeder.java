package utez.edu.mx.backend.config;

import java.time.LocalDateTime;

import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import utez.edu.mx.backend.model.Catalogo;
import utez.edu.mx.backend.model.Usuario;
import utez.edu.mx.backend.repository.CatalogoRepository;
import utez.edu.mx.backend.repository.UsuarioRepository;

@Component
public class DataSeeder implements CommandLineRunner {

    private final UsuarioRepository usuarioRepository;
    private final CatalogoRepository catalogoRepository;
    private final PasswordEncoder passwordEncoder;

    public DataSeeder(UsuarioRepository usuarioRepository,
                      CatalogoRepository catalogoRepository,
                      PasswordEncoder passwordEncoder) {
        this.usuarioRepository = usuarioRepository;
        this.catalogoRepository = catalogoRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public void run(String... args) {
        seedUser("Tutor Demo", "tutor@clinica.com", "Tutor123!", Usuario.Rol.TUTOR);
        seedUser("Pediatra Demo", "pediatra@clinica.com", "Pediatra123!", Usuario.Rol.PEDIATRA);
        seedUser("Admin Demo", "admin@clinica.com", "Admin123!", Usuario.Rol.ADMINISTRADOR);
        seedCatalogos();
    }

    private void seedUser(String nombre, String correo, String password, Usuario.Rol rol) {
        if (usuarioRepository.existsByCorreo(correo)) {
            return;
        }

        Usuario usuario = new Usuario();
        usuario.setNombre(nombre);
        usuario.setCorreo(correo);
        usuario.setPassword(passwordEncoder.encode(password));
        usuario.setRol(rol);
        usuario.setEstado(Usuario.Estado.ACTIVA);
        usuario.setCreatedAt(LocalDateTime.now());
        usuario.setUpdatedAt(LocalDateTime.now());
        usuarioRepository.save(usuario);
    }

    private void seedCatalogos() {
        if (catalogoRepository.count() > 0) {
            return;
        }
        seedCatalogo("Tipo de cita", "Control");
        seedCatalogo("Tipo de cita", "Vacunación");
        seedCatalogo("Tipo de cita", "Urgencia");
        seedCatalogo("Consultorio", "Consultorio 1");
        seedCatalogo("Consultorio", "Consultorio 2");
    }

    private void seedCatalogo(String nombre, String valor) {
        Catalogo catalogo = new Catalogo();
        catalogo.setNombre(nombre);
        catalogo.setValor(valor);
        catalogo.setActivo(true);
        catalogo.setCreatedAt(LocalDateTime.now());
        catalogo.setUpdatedAt(LocalDateTime.now());
        catalogoRepository.save(catalogo);
    }
}
