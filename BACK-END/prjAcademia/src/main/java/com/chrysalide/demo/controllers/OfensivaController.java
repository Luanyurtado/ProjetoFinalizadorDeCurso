package com.chrysalide.demo.controllers;

import org.springframework.web.bind.annotation.*;
import com.chrysalide.demo.entities.Ofensiva;
import com.chrysalide.demo.services.OfensivaService;
import com.chrysalide.demo.repositories.OfensivaRepository;

import java.util.List;

@RestController
@RequestMapping("/ofensiva")
@CrossOrigin
public class OfensivaController {

    private final OfensivaService ofensivaService;
    private final OfensivaRepository ofensivaRepository;

    public OfensivaController(OfensivaService ofensivaService, OfensivaRepository ofensivaRepository) {
        this.ofensivaService = ofensivaService;
        this.ofensivaRepository = ofensivaRepository;
    }

    // ✅ 1. Registrar ofensiva
    @PostMapping("/registrar/{usuarioId}")
    public String registrarOfensiva(@PathVariable Long usuarioId) {
        ofensivaService.registrarOfensiva(usuarioId);
        return "Ofensiva registrada com sucesso!";
    }

    // ✅ 2. Consultar streak atual
    @GetMapping("/streak/{usuarioId}")
    public int getStreak(@PathVariable Long usuarioId) {
        return ofensivaRepository.findStreakByUsuarioId(usuarioId);
    }

    // ✅ 3. Histórico completo de treinos
    @GetMapping("/historico/{usuarioId}")
    public List<Ofensiva> getHistorico(@PathVariable Long usuarioId) {
        return ofensivaRepository.findAllByUsuarioId(usuarioId);
    }
}
