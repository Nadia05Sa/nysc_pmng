package utez.edu.mx.backend.dto.response;

import java.time.LocalDateTime;

public class AppointmentResponse {

    private Long id;
    private Long menorId;
    private String menorNombre;
    private Long pediatraId;
    private String pediatraNombre;
    private LocalDateTime inicio;
    private LocalDateTime fin;
    private String motivo;
    private String estado;

    public AppointmentResponse() {
    }

    public AppointmentResponse(Long id, Long menorId, String menorNombre, Long pediatraId,
                               String pediatraNombre, LocalDateTime inicio, LocalDateTime fin,
                               String motivo, String estado) {
        this.id = id;
        this.menorId = menorId;
        this.menorNombre = menorNombre;
        this.pediatraId = pediatraId;
        this.pediatraNombre = pediatraNombre;
        this.inicio = inicio;
        this.fin = fin;
        this.motivo = motivo;
        this.estado = estado;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Long getMenorId() {
        return menorId;
    }

    public void setMenorId(Long menorId) {
        this.menorId = menorId;
    }

    public String getMenorNombre() {
        return menorNombre;
    }

    public void setMenorNombre(String menorNombre) {
        this.menorNombre = menorNombre;
    }

    public Long getPediatraId() {
        return pediatraId;
    }

    public void setPediatraId(Long pediatraId) {
        this.pediatraId = pediatraId;
    }

    public String getPediatraNombre() {
        return pediatraNombre;
    }

    public void setPediatraNombre(String pediatraNombre) {
        this.pediatraNombre = pediatraNombre;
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

    public String getEstado() {
        return estado;
    }

    public void setEstado(String estado) {
        this.estado = estado;
    }
}
