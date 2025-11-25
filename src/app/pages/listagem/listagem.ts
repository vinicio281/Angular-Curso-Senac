import { Component } from '@angular/core';
import { Curso } from '../../core/types/types';
import { CursoService } from '../../core/services/curso.service';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-listagem',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './listagem.html',
  styleUrl: './listagem.css',
})
export class Listagem {
  listaCurso: Curso[] = [];

  constructor(
    private service: CursoService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.carregarCurso();
  }

  carregarCurso(): void {
    this.service.listar().subscribe((curso) => {
      this.listaCurso = curso;
    });
  }



  excluir(id: number): void {
    if (id) {
      const curso = this.listaCurso.find(c => c.id === id);
      const nomeCurso = curso?.titulo || 'desconhecido';
      if (confirm(`Tem certeza que deseja excluir o curso "${nomeCurso}"?`)) {
        this.service.excluir(id).subscribe({
          next: () => {
            this.listaCurso = this.listaCurso.filter(curso => curso.id !== id);
          },
          error: () => console.error('Erro ao excluir curso')
        });
      }
    }
  }

}



