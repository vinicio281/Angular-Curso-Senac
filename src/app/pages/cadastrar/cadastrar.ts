import { Component } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Curso } from '../../core/types/types';
import { CursoService } from '../../core/services/curso.service';
import { ActivatedRoute, Router } from '@angular/router';


@Component({
  selector: 'app-cadastrar',
  imports: [FormsModule, ReactiveFormsModule],
  templateUrl: './cadastrar.html',
  styleUrl: './cadastrar.css',
})
export class Cadastrar {
  titulo = 'Cadastro de Curso';
  curso: Curso = {} as Curso;

  constructor(
    private service: CursoService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  submeter() {
    this.service.incluir(this.curso).subscribe(() => {
      this.router.navigate(['/listagem']);
    });
  }
}
