package utez.edu.mx.backend.dto.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public class CatalogoRequest {

    @NotBlank(message = "El nombre del catálogo es obligatorio")
    @Size(max = 80, message = "El nombre no debe exceder 80 caracteres")
    private String nombre;

    @NotBlank(message = "El valor es obligatorio")
    @Size(max = 120, message = "El valor no debe exceder 120 caracteres")
    private String valor;

    private Boolean activo = true;

    public CatalogoRequest() {
    }

    public String getNombre() {
        return nombre;
    }

    public void setNombre(String nombre) {
        this.nombre = nombre;
    }

    public String getValor() {
        return valor;
    }

    public void setValor(String valor) {
        this.valor = valor;
    }

    public Boolean getActivo() {
        return activo;
    }

    public void setActivo(Boolean activo) {
        this.activo = activo;
    }
}
