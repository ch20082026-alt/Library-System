
import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { livro } from './livro.model';

@Injectable({
  providedIn: 'root'
})
export class LivroService {

  private http = inject(HttpClient);

  urlApi = 'http://localhost:3000/livro';

  adicionarLivro(livro: livro): Observable<livro> {
    return this.http.post<livro>(this.urlApi, livro);
  }
  pesquisaLivro() : Observable<livro[]>{
    return this.http.get<livro[]>(this.urlApi)
  }
}
