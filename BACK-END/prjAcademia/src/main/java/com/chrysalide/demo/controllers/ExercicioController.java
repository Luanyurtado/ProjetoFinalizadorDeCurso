package com.chrysalide.demo.controllers;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.chrysalide.demo.entities.Exercicio;
import com.chrysalide.demo.entities.Serie;
import com.chrysalide.demo.entities.Usuario;
import com.chrysalide.demo.entities.Role;
import com.chrysalide.demo.services.ExercicioService;
import com.chrysalide.demo.services.SerieService;
import com.chrysalide.demo.services.UsuarioService;

@RestController
@RequestMapping("/exercicios")
@CrossOrigin(origins = "http://localhost:5173")
public class ExercicioController {

    private final ExercicioService exercicioService;
    private final UsuarioService usuarioService;
    private final SerieService serieService;

    public ExercicioController(ExercicioService exercicioService,
                               UsuarioService usuarioService,
                               SerieService serieService) {
        this.exercicioService = exercicioService;
        this.usuarioService = usuarioService;
        this.serieService = serieService;
    }

    @PostMapping("/cadastrar")
    public ResponseEntity<?> cadastrarExercicio(
            @RequestHeader("email") String email,
            @RequestBody Exercicio exercicio) {

        // Busca o usuário pelo email
        var usuarioOpt = usuarioService.buscarPorEmail(email);
        if (usuarioOpt.isEmpty()) {
            return ResponseEntity.status(404)
                    .body("Usuário não encontrado. Verifique se o email está correto.");
        }

        Usuario usuario = usuarioOpt.get();

        // Verifica se o usuário é ADMIN
        if (usuario.getRole() != Role.ADMIN) {
            return ResponseEntity.status(403)
                    .body("Acesso negado. Somente ADMIN pode cadastrar exercícios.");
        }

        // Verifica se a série está definida
        if (exercicio.getSerie() == null || exercicio.getSerie().getId() == null) {
            return ResponseEntity.badRequest()
                    .body("Toda série precisa de um ID válido.");
        }

        // Salva o exercício
        Exercicio salvo = exercicioService.criar(exercicio);

        return ResponseEntity.ok(salvo);
    }

    @GetMapping
    public List<Exercicio> listarTodos() {
        return exercicioService.listarTodos();
    }

    @GetMapping("/{id}")
    public Exercicio buscarPorId(@PathVariable Long id) {
        return exercicioService.buscarPorId(id);
    }

    @GetMapping("/serie/{serieId}")
    public List<Exercicio> listarPorSerie(@PathVariable Long serieId) {
        return exercicioService.listarPorSerie(serieId);
    }
}
