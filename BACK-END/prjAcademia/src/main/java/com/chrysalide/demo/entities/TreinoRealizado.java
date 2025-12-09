package com.chrysalide.demo.entities;

import jakarta.persistence.*;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;
import com.fasterxml.jackson.annotation.JsonIgnore;

@Entity
@Table(name = "treinos_realizados")
public class TreinoRealizado {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String nomeTreino;
    private LocalDate dataRealizado;

    @JsonIgnore
    @ManyToOne
    @JoinColumn(name = "usuario_id")
    private Usuario usuario;

    @OneToMany(mappedBy = "treinoRealizado", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<TreinoExercicio> exercicios = new ArrayList<>();

    public TreinoRealizado() {}

    public TreinoRealizado(String nomeTreino, LocalDate dataRealizado, Usuario usuario) {
        this.nomeTreino = nomeTreino;
        this.dataRealizado = dataRealizado;
        this.usuario = usuario;
    }

    public Long getId() { return id; }

    public String getNomeTreino() { return nomeTreino; }
    public void setNomeTreino(String nomeTreino) { this.nomeTreino = nomeTreino; }

    public LocalDate getDataRealizado() { return dataRealizado; }
    public void setDataRealizado(LocalDate dataRealizado) { this.dataRealizado = dataRealizado; }

    public Usuario getUsuario() { return usuario; }
    public void setUsuario(Usuario usuario) { this.usuario = usuario; }

    public List<TreinoExercicio> getExercicios() { return exercicios; }
    public void setExercicios(List<TreinoExercicio> exercicios) { this.exercicios = exercicios; }
}
