package com.chrysalide.demo.entities;

import java.time.LocalDate;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "usuarios")
public class Usuario { 

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String nome;

    @Column(nullable = false, unique = true)
    private String email;

    private String senha;

    private String username;
    private String genero;
    private String telefone;

    private LocalDate ultimoTreino;
    private int ofensivaAtual;

    @Enumerated(EnumType.STRING)
    private Role role = Role.USER; // ✅ padrão

    // Getters / Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getNome() { return nome; }
    public void setNome(String nome) { this.nome = nome; }

    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }

    public String getSenha() { return senha; }
    public void setSenha(String senha) { this.senha = senha; }

    public String getUsername() { return username; }
    public void setUsername(String username) { this.username = username; }

    public String getGenero() { return genero; }
    public void setGenero(String genero) { this.genero = genero; }

    public String getTelefone() { return telefone; }
    public void setTelefone(String telefone) { this.telefone = telefone; }

    public LocalDate getUltimoTreino() { return ultimoTreino; }
    public void setUltimoTreino(LocalDate ultimoTreino) { this.ultimoTreino = ultimoTreino; }

    public int getOfensivaAtual() { return ofensivaAtual; }
    public void setOfensivaAtual(int ofensivaAtual) { this.ofensivaAtual = ofensivaAtual; }

    public Role getRole() { return role; }
    public void setRole(Role role) { this.role = role; }
}
