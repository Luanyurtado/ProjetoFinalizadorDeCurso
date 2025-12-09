package com.chrysalide.demo.repositories;

import com.chrysalide.demo.entities.Carrinho;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface CarrinhoRepository extends JpaRepository<Carrinho, Long> {

    List<Carrinho> findByUsuarioId(Long usuarioId);

    void deleteByUsuarioId(Long usuarioId);

    void deleteByUsuarioIdAndExercicioId(Long usuarioId, Long exercicioId);
}
