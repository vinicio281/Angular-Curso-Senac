import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CursoService } from '../../core/services/curso.service';
import { Cliente } from '../../core/types/types';

@Component({
  selector: 'app-registro',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './registro.html',
  styleUrl: './registro.css',
})
export class Registro {
  nome: string = '';
  email: string = '';
  senha: string = '';
  mensagem: string = '';

  constructor(private service: CursoService, private router: Router) {}

  submeter(): void {
    this.mensagem = '';
    const novo: Cliente = {
      nome: this.nome,
      email: this.email,
      senha: this.senha,
      ativo: true,
      criado_em: new Date().toISOString(),
    };

    this.service.adicionarCliente(novo).subscribe({
      next: () => {
        this.mensagem = 'Cadastro realizado com sucesso! Redirecionando para login...';
        // após criar, navega para login
        setTimeout(() => {
          this.nome = '';
          this.senha = '';
          this.router.navigate(['/login']);
        }, 800);
      },
      error: () => {
        this.mensagem = 'Erro ao cadastrar. Tente novamente.';
      },
    });
  }
}
