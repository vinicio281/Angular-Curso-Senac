import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Curso } from '../../core/types/types';
import { CursoService } from '../../core/services/curso.service';

@Component({
  selector: 'app-consultar',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './consultar.html',
  styleUrl: './consultar.css',
})

export class Consultar {
  idBusca: number | null = null;  // ID digitado no input
  cursoEncontrado: Curso | null = null; // Cliente encontrado
  erroBusca: string = ''; // Mensagem de erro

  constructor(private cursoService: CursoService) { }

  buscarCurso(): void {
    this.erroBusca = '';
    this.cursoEncontrado = null;



    if (this.idBusca !== null) {
      this.cursoService.buscarPorId(this.idBusca).subscribe({
        next: (curso) => {
          if (curso) {
            this.cursoEncontrado = curso;
          } else {
            this.erroBusca = 'Curso não encontrado.';
          }
        },
        error: () => {
          this.erroBusca = 'Erro ao buscar o curso: ';
        }
      });

    }

  }

}
