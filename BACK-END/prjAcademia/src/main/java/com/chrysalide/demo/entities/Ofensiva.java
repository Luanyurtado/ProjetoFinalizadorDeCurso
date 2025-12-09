package com.chrysalide.demo.entities;

import jakarta.persistence.*;
import java.time.LocalDate;
import com.fasterxml.jackson.annotation.JsonIgnore;

@Entity
@Table(name = "ofensivas")
public class Ofensiva {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private LocalDate dataTreino;

    @JsonIgnore 
    @ManyToOne
    @JoinColumn(name = "usuario_id", nullable = false)
    private Usuario usuario;

    public Ofensiva() {}

    public Ofensiva(LocalDate dataTreino, Usuario usuario) {
        this.dataTreino = dataTreino;
        this.usuario = usuario;
    }

    // Getters e Setters
    public Long getId() { return id; }

    public LocalDate getDataTreino() { return dataTreino; }
    public void setDataTreino(LocalDate dataTreino) { this.dataTreino = dataTreino; }

    public Usuario getUsuario() { return usuario; }
    public void setUsuario(Usuario usuario) { this.usuario = usuario; }
}
