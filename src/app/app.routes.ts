import { Routes } from '@angular/router';
import { Cadastrar } from './pages/cadastrar/cadastrar';
import { Consultar } from './pages/consultar/consultar';
import { Alterar } from './pages/alterar/alterar';
import { Excluir } from './pages/excluir/excluir';
import { Listagem } from './pages/listagem/listagem';
import { Catalogo } from './pages/catalogo/catalogo';
import { Registro } from './pages/registro/registro';
import { Clientes } from './pages/clientes/clientes';
import { Login } from './pages/login/login';
import { Carrinho } from './pages/carrinho/carrinho';

export const routes: Routes = [

    { path: '', component: Catalogo },
    { path: 'cadastrar', component: Cadastrar, title: 'Cadastrar' },
    { path: 'consultar', component: Consultar },
    { path: 'registro', component: Registro },
    { path: 'clientes', component: Clientes },
    { path: 'login', component: Login },
    { path: 'alterar/:id', component: Alterar },
    { path: 'excluir', component: Excluir },
    { path: 'listagem', component: Listagem },
    { path: 'catalogo', component: Catalogo },
    { path: 'carrinho', component: Carrinho },
    { path: '**', redirectTo: 'consultar' }


];
