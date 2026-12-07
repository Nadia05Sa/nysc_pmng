package utez.edu.mx.backend.dto.request;

import java.time.LocalDateTime;

import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

public class AppointmentRequest {

    @NotNull(message = "El menor es obligatorio")
    private Long menorId;

    @NotNull(message = "El pediatra es obligatorio")
    private Long pediatraId;

    @NotNull(message = "La fecha/hora de inicio es obligatoria")
    private LocalDateTime inicio;

    private LocalDateTime fin;

    @Size(max = 255, message = "El motivo no debe exceder 255 caracteres")
    private String motivo;

    public AppointmentRequest() {
    }

    public AppointmentRequest(Long menorId, Long pediatraId, LocalDateTime inicio,
                              LocalDateTime fin, String motivo) {
        this.menorId = menorId;
        this.pediatraId = pediatraId;
        this.inicio = inicio;
        this.fin = fin;
        this.motivo = motivo;
    }

    public Long getMenorId() {
        return menorId;
    }

    public void setMenorId(Long menorId) {
        this.menorId = menorId;
    }

    public Long getPediatraId() {
        return pediatraId;
    }

    public void setPediatraId(Long pediatraId) {
        this.pediatraId = pediatraId;
    }

    public LocalDateTime getInicio() {
        return inicio;
    }

    public void setInicio(LocalDateTime inicio) {
        this.inicio = inicio;
    }

    public LocalDateTime getFin() {
        return fin;
    }

    public void setFin(LocalDateTime fin) {
        this.fin = fin;
    }

    public String getMotivo() {
        return motivo;
    }

    public void setMotivo(String motivo) {
        this.motivo = motivo;
    }
}
