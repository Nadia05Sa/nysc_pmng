package utez.edu.mx.backend.model;

import java.time.LocalDate;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;

@Entity
@Table(name = "vaccinations")
public class Vaccination {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "menor_id", nullable = false)
    private Menor menor;

    private String vacuna;
    private String dosis;
    private LocalDate fecha;
    private LocalDate proximaDosis;
    private String lote;
    private String notas;

    public Vaccination() {}

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public Menor getMenor() { return menor; }
    public void setMenor(Menor menor) { this.menor = menor; }
    public String getVacuna() { return vacuna; }
    public void setVacuna(String vacuna) { this.vacuna = vacuna; }
    public String getDosis() { return dosis; }
    public void setDosis(String dosis) { this.dosis = dosis; }
    public LocalDate getFecha() { return fecha; }
    public void setFecha(LocalDate fecha) { this.fecha = fecha; }
    public LocalDate getProximaDosis() { return proximaDosis; }
    public void setProximaDosis(LocalDate proximaDosis) { this.proximaDosis = proximaDosis; }
    public String getLote() { return lote; }
    public void setLote(String lote) { this.lote = lote; }
    public String getNotas() { return notas; }
    public void setNotas(String notas) { this.notas = notas; }
}

