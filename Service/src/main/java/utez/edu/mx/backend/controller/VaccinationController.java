package utez.edu.mx.backend.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import utez.edu.mx.backend.kernel.ApiResponse;
import utez.edu.mx.backend.model.Vaccination;
import utez.edu.mx.backend.service.VaccinationService;

@RestController
public class VaccinationController {

    private final VaccinationService vaccinationService;

    public VaccinationController(VaccinationService vaccinationService) {
        this.vaccinationService = vaccinationService;
    }

    @GetMapping(path = {"/api/v1/minors/{id}/vaccinations", "/api/v1/tutor/minors/{id}/vaccinations", "/api/v1/pediatra/minors/{id}/vaccinations"})
    public ResponseEntity<ApiResponse> list(@PathVariable("id") Long id) {
        return vaccinationService.list(id);
    }

    @PostMapping(path = {"/api/v1/minors/{id}/vaccinations", "/api/v1/tutor/minors/{id}/vaccinations", "/api/v1/pediatra/minors/{id}/vaccinations"})
    public ResponseEntity<ApiResponse> create(@PathVariable("id") Long id, @RequestBody Vaccination payload) {
        return vaccinationService.create(id, payload);
    }
}

