package com.chrysalide.demo.repositories;

import com.chrysalide.demo.entities.Exercicio;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ExercicioRepository extends JpaRepository<Exercicio, Long> {
	List<Exercicio> findBySerieId(Long serieId);
}
