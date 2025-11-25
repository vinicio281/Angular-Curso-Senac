import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { CursoService } from '../../core/services/curso.service';
import { CommonModule } from '@angular/common';
import { Curso } from '../../core/types/types';

@Component({
  selector: 'app-alterar',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './alterar.html',
  styleUrl: './alterar.css',
})
export class Alterar {
  form!: FormGroup;
  cursoId!: number;
  titulo: string = 'Editar Curso';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private fb: FormBuilder,
    private cursoService: CursoService
  ) { }

  ngOnInit(): void {
    this.cursoId = Number(this.route.snapshot.paramMap.get('id'));

    // Cria um formulário com os campos do curso
    this.form = this.fb.group({
      titulo: [''],
      instrutor: [''],
      preco: [''],
      duracao_horas: [''],
      categoria: [''],
      descricao_curta: [''],
      avaliacao_media: [''],
      total_alunos: ['']
    });

    // Busca o curso pelo ID na API
    this.cursoService.buscarPorId(this.cursoId).subscribe(curso => {
      if (curso) {
        this.form.patchValue(curso);
      }
    });
  }

  onSubmit() {
    if (this.form.valid) {
      const cursoAtualizado: Curso = {
        id: this.cursoId,
        ...this.form.value
      };

      this.cursoService.editar(cursoAtualizado).subscribe(() => {
        this.router.navigate(['/listagem']);
      });
    }
  }
}
