import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { CursoService } from '../../core/services/curso.service';
import { Cliente } from '../../core/types/types';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, RouterModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  email: string = '';
  senha: string = '';
  mensagem: string = '';

  constructor(private service: CursoService, private router: Router) {}

  entrar(): void {
    this.mensagem = '';
    if (!this.email || !this.senha) {
      this.mensagem = 'Preencha email e senha.';
      return;
    }

    this.service.buscarClientePorEmail(this.email).subscribe({
      next: (res) => {
        if (!res || res.length === 0) {
          this.mensagem = 'Conta não encontrada.';
          return;
        }
        const cliente: Cliente = res[0];
        if (cliente.senha !== this.senha) {
          this.mensagem = 'Senha incorreta.';
          return;
        }
        if (!cliente.ativo) {
          this.mensagem = 'Conta inativa. Contate o administrador.';
          return;
        }
        localStorage.setItem('usuario', JSON.stringify(cliente));
        this.mensagem = 'Login efetuado! Redirecionando...';
        setTimeout(() => {
          if (cliente.email === 'admin@admin.com') {
            this.router.navigate(['/clientes']);
          } else {
            this.router.navigate(['/catalogo']);
          }
        }, 800);
      },
      error: () => (this.mensagem = 'Erro ao procurar conta.'),
    });
  }
}
