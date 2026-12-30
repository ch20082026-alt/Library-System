import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AdicionarLivro } from './gerenciamento/adicionar-livro/adicionar-livro';
import { AdicionarAutor } from './gerenciamento/adicionar-autor/adicionar-autor';
import { Pesquisar } from './gerenciamento/pesquisar/pesquisar';



const routes: Routes = [
  { path: 'adicionar-livro', component: AdicionarLivro},
  {path: 'adicionar-autor', component: AdicionarAutor},
  {path: 'pesquisar-livro', component: Pesquisar},
  
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
