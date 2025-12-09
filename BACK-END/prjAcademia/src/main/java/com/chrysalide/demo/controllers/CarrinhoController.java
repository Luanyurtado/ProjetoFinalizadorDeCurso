package com.chrysalide.demo.controllers;

import java.util.List;

import org.springframework.web.bind.annotation.*;

import com.chrysalide.demo.entities.Carrinho;
import com.chrysalide.demo.services.CarrinhoService;

@RestController
@RequestMapping("/carrinho")
// REMOVA completamente esta linha ↓
// @CrossOrigin(origins = "http://localhost:5173")
public class CarrinhoController {

    private final CarrinhoService carrinhoService;

    public CarrinhoController(CarrinhoService carrinhoService) {
        this.carrinhoService = carrinhoService;
    }

    @PostMapping("/adicionar")
    public Carrinho adicionar(@RequestBody Carrinho carrinho) {
        return carrinhoService.adicionar(carrinho);
    }

    @GetMapping("/{usuarioId}")
    public List<Carrinho> listarPorUsuario(@PathVariable Long usuarioId) {
        return carrinhoService.listarPorUsuario(usuarioId);
    }

    @DeleteMapping("/remover/{usuarioId}/{exercicioId}")
    public void remover(@PathVariable Long usuarioId, @PathVariable Long exercicioId) {
        carrinhoService.remover(usuarioId, exercicioId);
    }

    @DeleteMapping("/limpar/{usuarioId}")
    public void limparCarrinho(@PathVariable Long usuarioId) {
        carrinhoService.limparCarrinho(usuarioId);
    }
}