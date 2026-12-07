package utez.edu.mx.backend.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import utez.edu.mx.backend.kernel.ApiResponse;
import utez.edu.mx.backend.model.Growth;
import utez.edu.mx.backend.service.GrowthService;

@RestController
public class GrowthController {

    private final GrowthService growthService;

    public GrowthController(GrowthService growthService) {
        this.growthService = growthService;
    }

    @GetMapping(path = {"/api/v1/minors/{id}/growth", "/api/v1/tutor/minors/{id}/growth", "/api/v1/pediatra/minors/{id}/growth"})
    public ResponseEntity<ApiResponse> list(@PathVariable("id") Long id) {
        return growthService.list(id);
    }

    @PostMapping(path = {"/api/v1/minors/{id}/growth", "/api/v1/tutor/minors/{id}/growth", "/api/v1/pediatra/minors/{id}/growth"})
    public ResponseEntity<ApiResponse> create(@PathVariable("id") Long id, @RequestBody Growth payload) {
        return growthService.create(id, payload);
    }
}

