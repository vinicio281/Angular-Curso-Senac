import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { CursoService } from '../../core/services/curso.service';

@Component({
  selector: 'app-excluir',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './excluir.html',
  styleUrl: './excluir.css',
})
export class Excluir {
  idExcluir: number | null = null;
  mensagemSucesso: string = '';
  erroMensagem: string = '';
  constructor(private cursoService: CursoService,
              private router: Router
  ) { }

  excluirCurso(): void {
    this.mensagemSucesso = '';
    this.erroMensagem = '';


    if (this.idExcluir != null) {
      this.cursoService.excluir(this.idExcluir).subscribe({
        next: () => {
          this.router.navigate(['/listagem']);
        },
        error: () => {
          this.erroMensagem = `Erro ao excluir o curso.`;
        }
      });
    }


  }

}
