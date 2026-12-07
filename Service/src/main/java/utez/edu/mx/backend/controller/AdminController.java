package utez.edu.mx.backend.controller;

import java.util.Collections;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import jakarta.validation.Valid;
import utez.edu.mx.backend.dto.request.AdminUserRequest;
import utez.edu.mx.backend.dto.request.CatalogoRequest;
import utez.edu.mx.backend.kernel.ApiResponse;
import utez.edu.mx.backend.service.AdminUserService;
import utez.edu.mx.backend.service.CatalogoService;

@RestController
@RequestMapping("/api/v1/admin")
public class AdminController {

    private final AdminUserService adminUserService;
    private final CatalogoService catalogoService;

    public AdminController(AdminUserService adminUserService, CatalogoService catalogoService) {
        this.adminUserService = adminUserService;
        this.catalogoService = catalogoService;
    }

    @GetMapping("/users")
    public ResponseEntity<ApiResponse> listUsers() {
        return adminUserService.listUsers();
    }

    @PostMapping("/users")
    public ResponseEntity<ApiResponse> createUser(@Valid @RequestBody AdminUserRequest request) {
        return adminUserService.create(request);
    }

    @PutMapping("/users/{id}")
    public ResponseEntity<ApiResponse> updateUser(@PathVariable Long id,
                                                  @Valid @RequestBody AdminUserRequest request) {
        return adminUserService.update(id, request);
    }

    @DeleteMapping("/users/{id}")
    public ResponseEntity<ApiResponse> deleteUser(@PathVariable Long id) {
        return adminUserService.delete(id);
    }

    @GetMapping("/schedules")
    public ResponseEntity<ApiResponse> listSchedules() {
        ApiResponse apiResponse = new ApiResponse(Collections.emptyList(), "No hay horarios", false, HttpStatus.OK);
        return new ResponseEntity<>(apiResponse, HttpStatus.OK);
    }

    @GetMapping("/pediatras")
    public ResponseEntity<ApiResponse> listPediatras() {
        return adminUserService.listPediatras();
    }

    @GetMapping("/catalogos")
    public ResponseEntity<ApiResponse> listCatalogos() {
        return catalogoService.list();
    }

    @PostMapping("/catalogos")
    public ResponseEntity<ApiResponse> createCatalogo(@Valid @RequestBody CatalogoRequest request) {
        return catalogoService.create(request);
    }

    @PutMapping("/catalogos/{id}")
    public ResponseEntity<ApiResponse> updateCatalogo(@PathVariable Long id,
                                                      @Valid @RequestBody CatalogoRequest request) {
        return catalogoService.update(id, request);
    }

    @DeleteMapping("/catalogos/{id}")
    public ResponseEntity<ApiResponse> deleteCatalogo(@PathVariable Long id) {
        return catalogoService.delete(id);
    }

    @GetMapping("/auditoria")
    public ResponseEntity<ApiResponse> listAuditoria() {
        ApiResponse apiResponse = new ApiResponse(Collections.emptyList(), "Sin eventos de auditoría", false, HttpStatus.OK);
        return new ResponseEntity<>(apiResponse, HttpStatus.OK);
    }
}
