import { Injectable } from '@angular/core';
import { Curso, Cliente } from '../types/types'; // atualizado
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject, tap } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class CursoService {
  private readonly API = 'http://localhost:3000/curso';
  private readonly API_CLIENTES = 'http://localhost:3000/clientes';
  private cursos$ = new BehaviorSubject<Curso[]>([]);
  
  constructor(private http: HttpClient) { }

  // Inicializa cache de cursos
  refresh(): void {
    this.http.get<Curso[]>(this.API).subscribe({
      next: (c) => this.cursos$.next(c),
      error: () => this.cursos$.next([])
    });
  }

  getCursosStream(): Observable<Curso[]> {
    // se ainda não carregado, faça refresh
    if (!this.cursos$.getValue() || this.cursos$.getValue().length === 0) {
      this.refresh();
    }
    return this.cursos$.asObservable();
  }

  // ========== MÉTODOS DE CURSOS ==========
  listar(): Observable<Curso[]> {
    return this.http.get<Curso[]>(this.API).pipe(tap((c) => this.cursos$.next(c)));
  }

  incluir(curso: Curso): Observable<Curso> {
    return this.http.post<Curso>(this.API, curso).pipe(tap(() => this.refresh()));
  }

  excluir(id: number): Observable<Curso> { // atualizado
    return this.http.delete<Curso>(this.API + `/${id}`).pipe(tap(() => this.refresh()));
  }

  editar(curso: Curso): Observable<Curso> {
    const url = `${this.API}/${curso.id}`
    return this.http.put<Curso>(url, curso).pipe(tap(() => this.refresh()));
  }

  buscarPorId(id: number): Observable<Curso | undefined> {
    return this.http.get<Curso>(this.API + `/${id}`);
  }


  
  
  // ========== MÉTODOS DE CLIENTES ==========
  listarClientes(): Observable<Cliente[]> {
    return this.http.get<Cliente[]>(this.API_CLIENTES);
  }

  buscarClientePorId(id: number): Observable<Cliente> {
    return this.http.get<Cliente>(this.API_CLIENTES + `/${id}`);
  }

  buscarClientePorEmail(email: string): Observable<Cliente[]> {
    return this.http.get<Cliente[]>(this.API_CLIENTES + `?email=${encodeURIComponent(email)}`);
  }

  adicionarCliente(cliente: Cliente): Observable<Cliente> {
    return this.http.post<Cliente>(this.API_CLIENTES, cliente);
  }

  atualizarCliente(cliente: Cliente): Observable<Cliente> {
    const url = `${this.API_CLIENTES}/${cliente.id}`;
    return this.http.put<Cliente>(url, cliente);
  }

  ativarDesativarCliente(id: number, ativo: boolean): Observable<Cliente> {
    const url = `${this.API_CLIENTES}/${id}`;
    return this.http.patch<Cliente>(url, { ativo });
  }

  deletarCliente(id: number): Observable<Cliente> {
    const url = `${this.API_CLIENTES}/${id}`;
    return this.http.delete<Cliente>(url);
  }
}
