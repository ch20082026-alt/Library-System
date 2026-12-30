import { Component, inject } from '@angular/core';
import { AutorService } from '../../autor-service';
import { FormControl, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-adicionar-autor',
  standalone: false,
  styleUrl: './adicionar-autor.scss',
  templateUrl: './adicionar-autor.html',
  providers: [
    
  ]
})
export class AdicionarAutor {
  private service : AutorService = inject(AutorService);

  autor = new FormGroup({
    nome : new FormControl('',{
      nonNullable: true,
      validators: [Validators.required]
    }),
    obra : new FormControl('', {
      validators: [Validators.required],
      nonNullable: true
    }),
    editora : new FormControl('', {
      validators: [Validators.required],
      nonNullable: true
    })
  })


  adicionarAutor() : void{
    if(this.autor.invalid){
      this.autor.markAllAsTouched()
    }

    const novoAutor = this.autor.getRawValue();

    this.service.adicionarAutor(novoAutor).subscribe(
      {
        next(dados) {
          console.log("DADOS: ", dados)
        },
        error(err) {
          console.log("ERRO", err)
        },
      }
    )
  }
}
