package com.chrysalide.demo.entities;

import java.util.List;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.OneToMany;
import jakarta.persistence.Table;

@Entity
@Table(name = "exercicios")
public class Exercicio {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String nome;
    private String descricao;
    private String tipo;
    private Integer duracao;
    private Integer series;
    private Integer repeticoes;
    
    @Column(length = 5000)
    private String imagem;

    @ManyToOne(optional = false) // ✅ obrigatório ter série
    @JoinColumn(name = "serie_id", nullable = false) // ✅ usa exatamente a coluna do banco
    private Serie serie;

    @OneToMany(mappedBy = "exercicio", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<Carrinho> carrinhos;

    public Exercicio() {
    }

    public Exercicio(Long id, String nome, String descricao, String tipo,
                     Integer duracao, Integer series, Integer repeticoes,
                     String imagem, Serie serie) {

        this.id = id;
        this.nome = nome;
        this.descricao = descricao;
        this.tipo = tipo;
        this.duracao = duracao;
        this.series = series;
        this.repeticoes = repeticoes;
        this.imagem = imagem;
        this.serie = serie;
    }

    // Getters e Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getNome() { return nome; }
    public void setNome(String nome) { this.nome = nome; }

    public String getDescricao() { return descricao; }
    public void setDescricao(String descricao) { this.descricao = descricao; }

    public String getTipo() { return tipo; }
    public void setTipo(String tipo) { this.tipo = tipo; }

    public Integer getDuracao() { return duracao; }
    public void setDuracao(Integer duracao) { this.duracao = duracao; }

    public Integer getSeries() { return series; }
    public void setSeries(Integer series) { this.series = series; }

    public Integer getRepeticoes() { return repeticoes; }
    public void setRepeticoes(Integer repeticoes) { this.repeticoes = repeticoes; }

    public String getImagem() { return imagem; }
    public void setImagem(String imagem) { this.imagem = imagem; }

    public Serie getSerie() { return serie; }
    public void setSerie(Serie serie) { this.serie = serie; }

    public List<Carrinho> getCarrinhos() { return carrinhos; }
    public void setCarrinhos(List<Carrinho> carrinhos) { this.carrinhos = carrinhos; }
}
