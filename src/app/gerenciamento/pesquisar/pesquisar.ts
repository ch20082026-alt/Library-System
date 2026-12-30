import { Component, inject } from '@angular/core';
import { LivroService } from '../../livro-service';
import { livro } from '../../livro.model';
import { FormControl, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-pesquisar',
  standalone: false,
  styleUrl: './pesquisar.scss',
  templateUrl: './pesquisar.html',
})
export class Pesquisar {
  private service : LivroService = inject(LivroService);

  livroForm = new FormGroup({
    nome : new FormControl('', {
      nonNullable: true,
      validators: [Validators.required]
    }),
    autor : new FormControl('', {
      nonNullable: true,
      validators: [Validators.required]
    }),
    editora : new FormControl('', {
      nonNullable: true,
      validators: [Validators.required]
    }),
    categoria : new FormControl('', {
      nonNullable: true,
      validators: [Validators.required]
    }),
  })
  pesquisarLivro() : void{
    if(this.livroForm.invalid){
      this.livroForm.markAllAsTouched();
    }

    const novoLivro : livro = this.livroForm.getRawValue();

    this.service.pesquisaLivro().subscribe({
      next(dados) {
        console.log("DADOS", dados)
      },
      error(err) {
        console.log("ERROR", err)
      },
    })
  }
  
}
