package com.chrysalide.demo.entities;

import jakarta.persistence.*;
import com.fasterxml.jackson.annotation.JsonIgnore;

@Entity
@Table(name = "treino_exercicios")
public class TreinoExercicio {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @JsonIgnore
    @ManyToOne
    @JoinColumn(name = "treino_realizado_id")
    private TreinoRealizado treinoRealizado;

    @ManyToOne
    @JoinColumn(name = "exercicio_id")
    private Exercicio exercicio;

    private int series;
    private int repeticoes;

    public TreinoExercicio() {}

    public TreinoExercicio(TreinoRealizado treinoRealizado, Exercicio exercicio, int series, int repeticoes) {
        this.treinoRealizado = treinoRealizado;
        this.exercicio = exercicio;
        this.series = series;
        this.repeticoes = repeticoes;
    }

    public Long getId() { return id; }

    public TreinoRealizado getTreinoRealizado() { return treinoRealizado; }
    public void setTreinoRealizado(TreinoRealizado treinoRealizado) { this.treinoRealizado = treinoRealizado; }

    public Exercicio getExercicio() { return exercicio; }
    public void setExercicio(Exercicio exercicio) { this.exercicio = exercicio; }

    public int getSeries() { return series; }
    public void setSeries(int series) { this.series = series; }

    public int getRepeticoes() { return repeticoes; }
    public void setRepeticoes(int repeticoes) { this.repeticoes = repeticoes; }
}
