package com.chrysalide.demo.controllers;

import java.util.Optional;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.chrysalide.demo.entities.Usuario;
import com.chrysalide.demo.repositories.UsuarioRepository;
import com.chrysalide.demo.services.UsuarioService;

@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/usuarios")
public class UsuarioController {

    private final UsuarioService usuarioService;
    private final UsuarioRepository usuarioRepository;

    public UsuarioController(UsuarioService usuarioService, UsuarioRepository usuarioRepository) {
        this.usuarioService = usuarioService;
        this.usuarioRepository = usuarioRepository;
    }

    // ✅ CADASTRAR
    @PostMapping("/cadastro")
    public ResponseEntity<Usuario> cadastrarUsuario(@RequestBody Usuario usuario) {
        Usuario novoUsuario = usuarioService.salvarUsuario(usuario);
        return ResponseEntity.ok(novoUsuario);
    }

    // ✅ LOGIN - RETORNA O USUÁRIO COMPLETO
    @PostMapping("/login")
    public ResponseEntity<?> loginUsuario(@RequestBody Usuario credenciais) {

        Optional<Usuario> usuarioOpt =
                usuarioService.login(credenciais.getEmail(), credenciais.getSenha());

        if (usuarioOpt.isPresent()) {
            return ResponseEntity.ok(usuarioOpt.get());
        }

        return ResponseEntity.status(401).body("Email ou senha inválidos.");
    }

    // ✅ PERFIL
    @GetMapping("/perfil/{email}")
    public ResponseEntity<Usuario> getPerfil(@PathVariable String email) {
        return usuarioRepository.findByEmail(email)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // ✅ ATUALIZAR PERFIL
    @PutMapping("/perfil/{email}")
    public ResponseEntity<Usuario> atualizarPerfil(
            @PathVariable String email,
            @RequestBody Usuario dados
    ) {
        Usuario usuario = usuarioRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Usuário não encontrado"));

        usuario.setNome(dados.getNome());
        usuario.setUsername(dados.getUsername());
        usuario.setGenero(dados.getGenero());
        usuario.setTelefone(dados.getTelefone());
        usuario.setEmail(dados.getEmail());

        if (dados.getSenha() != null && !dados.getSenha().isBlank()) {
            usuario.setSenha(usuarioService.criptografarSenha(dados.getSenha()));
        }

        usuarioRepository.save(usuario);
        return ResponseEntity.ok(usuario);
    }
}
