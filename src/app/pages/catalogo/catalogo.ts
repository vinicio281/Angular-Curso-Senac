import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { CursoService } from '../../core/services/curso.service';
import { Curso } from '../../core/types/types';
import { CartService } from '../../core/services/cart.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-catalogo',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './catalogo.html',
  styleUrl: './catalogo.css',
})
export class Catalogo {
  listaCurso: Curso[] = [];

  constructor(private service: CursoService, private cart: CartService, private router: Router) {}

  ngOnInit(): void {
    this.service.getCursosStream().subscribe({
      next: (c) => (this.listaCurso = c),
      error: () => (this.listaCurso = []),
    });
  }

  adicionarAoCarrinho(curso: Curso): void {
    this.cart.add(curso, 1);
    alert(`Curso "${curso.titulo}" adicionado ao carrinho.`);
  }

  comprar(curso: Curso): void {
    // Navega para a página de carrinho (o usuário pode finalizar a compra lá)
    // também adiciona o curso ao carrinho antes
    this.cart.add(curso, 1);
    this.router.navigate(['/carrinho']);
  }
}
