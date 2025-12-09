package com.chrysalide.demo.controllers;

import java.util.List;
import java.util.Map;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.chrysalide.demo.entities.TreinoRealizado;
import com.chrysalide.demo.entities.Usuario;
import com.chrysalide.demo.repositories.UsuarioRepository;
import com.chrysalide.demo.services.TreinoService;

@RestController
@RequestMapping("/treinos")
public class TreinoController {

    private final TreinoService treinoService;
    private final UsuarioRepository usuarioRepository;

    public TreinoController(TreinoService treinoService, UsuarioRepository usuarioRepository) {
        this.treinoService = treinoService;
        this.usuarioRepository = usuarioRepository;
    }

    @PostMapping("/salvar")
    public ResponseEntity<String> salvarTreinoUsuario(@RequestBody Map<String, Object> treinoRequest) {
        try {
            System.out.println("=== 📥 DADOS RECEBIDOS NO BACK-END ===");
            System.out.println("Nome treino: " + treinoRequest.get("nomeTreino"));
            System.out.println("Data: " + treinoRequest.get("dataRealizado"));
            
            // ✅ VERIFICAR SE O USUÁRIO FOI ENVIADO
            if (treinoRequest.get("usuario") == null) {
                System.out.println("❌ ERRO: Usuário não foi enviado no request");
                return ResponseEntity.badRequest().body("Erro: Usuário não informado!");
            }
            
            // ✅ EXTRAIR O ID DO USUÁRIO DO MAP
            Map<String, Object> usuarioMap = (Map<String, Object>) treinoRequest.get("usuario");
            if (usuarioMap.get("id") == null) {
                System.out.println("❌ ERRO: ID do usuário não foi enviado");
                return ResponseEntity.badRequest().body("Erro: ID do usuário não informado!");
            }
            
            Long usuarioId = Long.valueOf(usuarioMap.get("id").toString());
            System.out.println("✅ ID do usuário recebido: " + usuarioId);
            
            // ✅ BUSCAR USUÁRIO PELO ID
            Usuario usuario = usuarioRepository.findById(usuarioId)
                .orElseThrow(() -> {
                    String erro = "Usuário não encontrado com ID: " + usuarioId;
                    System.out.println("❌ " + erro);
                    return new RuntimeException(erro);
                });
            
            System.out.println("✅ Usuário encontrado: " + usuario.getNome() + " (ID: " + usuario.getId() + ")");
            
            // ✅ CRIAR O TREINO COM O USUÁRIO DO BANCO
            TreinoRealizado treino = new TreinoRealizado();
            treino.setNomeTreino((String) treinoRequest.get("nomeTreino"));
            treino.setDataRealizado(java.time.LocalDate.parse((String) treinoRequest.get("dataRealizado")));
            treino.setUsuario(usuario);
            
            // ✅ PROCESSAR EXERCÍCIOS SE EXISTIREM
            if (treinoRequest.get("exercicios") != null) {
                List<Map<String, Object>> exerciciosMap = (List<Map<String, Object>>) treinoRequest.get("exercicios");
                System.out.println("Qtd exercícios: " + exerciciosMap.size());
                
                // Aqui você precisaria processar os exercícios também
                // Por enquanto vamos deixar vazio para focar no usuário
                treino.setExercicios(new java.util.ArrayList<>());
            } else {
                System.out.println("📝 Exercícios: null (lista vazia criada)");
                treino.setExercicios(new java.util.ArrayList<>());
            }

            System.out.println("💾 Salvando treino para: " + usuario.getNome() + " (ID: " + usuario.getId() + ")");
            TreinoRealizado treinoSalvo = treinoService.finalizarTreino(treino);
            System.out.println("✅ Treino salvo com sucesso! ID: " + treinoSalvo.getId());
            
            return ResponseEntity.ok("Treino '" + treino.getNomeTreino() + "' salvo com sucesso para " + usuario.getNome() + "! ID: " + treinoSalvo.getId());
            
        } catch (Exception e) {
            System.out.println("❌ ERRO DETALHADO: " + e.getMessage());
            e.printStackTrace();
            return ResponseEntity.badRequest().body("Erro ao salvar treino: " + e.getMessage());
        }
    }

    @PostMapping("/finalizar")
    public String finalizarTreino(@RequestBody TreinoRealizado treino) {
        treinoService.finalizarTreino(treino);
        return "Treino finalizado com sucesso!";
    }

    @GetMapping("/realizados/{usuarioId}")
    public List<TreinoRealizado> listarTreinos(@PathVariable Long usuarioId) {
        return treinoService.listarTreinos(usuarioId);
    }

    @GetMapping("/health")
    public String healthCheck() {
        return "Treino Controller working!";
    }

    @GetMapping("/usuarios")
    public List<Usuario> listarUsuarios() {
        return usuarioRepository.findAll();
    }
}