package utez.edu.mx.backend.model;

import java.time.LocalDateTime;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;

@Entity
@Table(name = "consultations")
public class Consultation {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "menor_id", nullable = false)
    private Menor menor;

    @ManyToOne
    @JoinColumn(name = "pediatra_id")
    private Usuario pediatra;

    private LocalDateTime fecha;
    private String motivo;
    private String diagnostico;
    private String tratamiento;
    private String notas;

    public Consultation() {}

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public Menor getMenor() { return menor; }
    public void setMenor(Menor menor) { this.menor = menor; }
    public Usuario getPediatra() { return pediatra; }
    public void setPediatra(Usuario pediatra) { this.pediatra = pediatra; }
    public LocalDateTime getFecha() { return fecha; }
    public void setFecha(LocalDateTime fecha) { this.fecha = fecha; }
    public String getMotivo() { return motivo; }
    public void setMotivo(String motivo) { this.motivo = motivo; }
    public String getDiagnostico() { return diagnostico; }
    public void setDiagnostico(String diagnostico) { this.diagnostico = diagnostico; }
    public String getTratamiento() { return tratamiento; }
    public void setTratamiento(String tratamiento) { this.tratamiento = tratamiento; }
    public String getNotas() { return notas; }
    public void setNotas(String notas) { this.notas = notas; }
}

