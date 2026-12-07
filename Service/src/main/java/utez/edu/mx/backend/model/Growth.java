package utez.edu.mx.backend.model;

import java.math.BigDecimal;
import java.time.LocalDate;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;

@Entity
@Table(name = "growth_records")
public class Growth {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "menor_id", nullable = false)
    private Menor menor;

    private LocalDate fecha;
    private BigDecimal pesoKg;
    private BigDecimal tallaCm;
    private BigDecimal perimetroCefalicoCm;
    private String notas;

    public Growth() {}

    public Growth(Long id, Menor menor, LocalDate fecha, BigDecimal pesoKg, BigDecimal tallaCm, BigDecimal perimetroCefalicoCm, String notas) {
        this.id = id;
        this.menor = menor;
        this.fecha = fecha;
        this.pesoKg = pesoKg;
        this.tallaCm = tallaCm;
        this.perimetroCefalicoCm = perimetroCefalicoCm;
        this.notas = notas;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public Menor getMenor() { return menor; }
    public void setMenor(Menor menor) { this.menor = menor; }
    public LocalDate getFecha() { return fecha; }
    public void setFecha(LocalDate fecha) { this.fecha = fecha; }
    public BigDecimal getPesoKg() { return pesoKg; }
    public void setPesoKg(BigDecimal pesoKg) { this.pesoKg = pesoKg; }
    public BigDecimal getTallaCm() { return tallaCm; }
    public void setTallaCm(BigDecimal tallaCm) { this.tallaCm = tallaCm; }
    public BigDecimal getPerimetroCefalicoCm() { return perimetroCefalicoCm; }
    public void setPerimetroCefalicoCm(BigDecimal perimetroCefalicoCm) { this.perimetroCefalicoCm = perimetroCefalicoCm; }
    public String getNotas() { return notas; }
    public void setNotas(String notas) { this.notas = notas; }
}

