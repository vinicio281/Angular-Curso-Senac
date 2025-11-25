import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { CartService, CartItem } from '../../core/services/cart.service';

@Component({
  selector: 'app-carrinho',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './carrinho.html',
  styleUrl: './carrinho.css',
})
export class Carrinho {
  itens: CartItem[] = [];
  mostrarConfirmacao: boolean = false;

  constructor(private router: Router, private cart: CartService) {}

  ngOnInit(): void {
    this.cart.getItems().subscribe(items => this.itens = items || []);
  }

  aumentar(item: CartItem): void {
    this.cart.increase(item.id);
  }

  diminuir(item: CartItem): void {
    this.cart.decrease(item.id);
  }

  remover(item: CartItem): void {
    this.cart.remove(item.id);
  }

  limpar(): void {
    if (confirm('Deseja limpar todo o carrinho?')) {
      this.cart.clear();
    }
  }

  total(): number {
    return this.itens.reduce((s, i) => s + (i.preco * (i.quantidade || 1)), 0);
  }

  finalizar(): void {
    if (this.itens.length === 0) { alert('Carrinho vazio.'); return; }
    // Mostrar mini-checkout/rodapé de confirmação
    this.mostrarConfirmacao = true;
  }

  confirmarCompra(): void {
    // Aqui seria a integração real com backend/pagamento
    alert('Compra confirmada. Obrigado!');
    this.cart.clear();
    this.mostrarConfirmacao = false;
    this.router.navigate(['/catalogo']);
  }

  cancelarConfirmacao(): void {
    this.mostrarConfirmacao = false;
  }
}
