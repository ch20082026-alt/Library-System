
import { Component, inject } from '@angular/core';
import {
  FormGroup,
  FormControl,
  Validators,
  ReactiveFormsModule
} from '@angular/forms';

import { LivroService } from '../../livro-service';
import { livro } from '../../livro.model';

@Component({
  selector: 'app-adicionar-livro',
  standalone: false,
  styleUrl: './adicionar-livro.scss',
  templateUrl: './adicionar-livro.html',
})
export class AdicionarLivro {

  private service = inject(LivroService);

  livroForm = new FormGroup({
    nome: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required]
    }),

    autor: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required]
    }),

    editora: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required]
    }),

    categoria: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required]
    })
  });

  adicionarLivro(): void {

    if (this.livroForm.invalid) {
      this.livroForm.markAllAsTouched();
      return;
    }

    const novoLivro: livro = this.livroForm.getRawValue();

    this.service.adicionarLivro(novoLivro).subscribe({

      next: (dados) => {
        console.log('Livro cadastrado:', dados);

        this.livroForm.reset();
      },

      error: (err) => {
        console.error('Erro ao cadastrar livro:', err);
      }

    });

  }
}
