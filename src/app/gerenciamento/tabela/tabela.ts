import { Component, inject } from '@angular/core';
import { LivroService } from '../../livro-service';
import {livro} from '../../livro.model';
import {MatTableModule} from '@angular/material/table';

Component({
  selector: 'app-tabela',
  standalone: false,
  styleUrl: './tabela.scss',
  templateUrl: './tabela.html',
  imports: [MatTableModule]
})

export interface Coluna{
  nome : string;
  label : string;
  visible: boolean;
}





export class Tabela {
  
  livro? : livro;
  
  colunas : Coluna[] = [
    {nome: 'Nome', label: 'nome', visible: true}
  ]
  dados = [
    this.livro?.nome,
    this.livro?.autor,
    this.livro?.editora,
    this.livro?.categoria
  ]
}
