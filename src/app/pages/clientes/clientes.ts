import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CursoService } from '../../core/services/curso.service';
import { Cliente } from '../../core/types/types';

@Component({
  selector: 'app-clientes',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './clientes.html',
  styleUrl: './clientes.css',
})
export class Clientes {
  listaClientes: Cliente[] = [];

  constructor(private service: CursoService) {}

  ngOnInit(): void {
    this.carregarDados();
  }

  carregarDados(): void {
    this.service.listarClientes().subscribe({
      next: (clientes) => (this.listaClientes = clientes),
      error: () => (this.listaClientes = []),
    });
  }

  toggleAtivo(cliente: Cliente): void {
    if (!cliente.id) return;
    const novo = !cliente.ativo;
    this.service.ativarDesativarCliente(cliente.id, novo).subscribe({
      next: () => this.carregarDados(),
      error: () => console.error('Erro ao atualizar cliente')
    });
  }

  deletar(cliente: Cliente): void {
    if (!cliente.id) return;
    if (confirm(`Tem certeza que deseja excluir o cliente "${cliente.nome}"?`)) {
      this.service.deletarCliente(cliente.id).subscribe({
        next: () => this.carregarDados(),
        error: () => console.error('Erro ao excluir cliente')
      });
    }
  }
}