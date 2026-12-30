import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AdicionarLivro } from './adicionar-livro/adicionar-livro';
import { AdicionarAutor } from './adicionar-autor/adicionar-autor';
import { Pesquisar } from './pesquisar/pesquisar';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import {MatTableModule} from '@angular/material/table';

@NgModule({
  declarations: [AdicionarLivro, AdicionarAutor, Pesquisar],
  imports: [CommonModule, FormsModule, ReactiveFormsModule, MatTableModule],
  
})
export class GerenciamentoModule {}
