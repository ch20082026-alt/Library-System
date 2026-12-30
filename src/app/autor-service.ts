import { HttpClient, provideHttpClient } from '@angular/common/http';
import { inject, Injectable, Service } from '@angular/core';
import { Observable } from 'rxjs';
import { Autor } from './autor';

@Injectable({
    providedIn: 'root'
})
export class AutorService {

    private http : HttpClient = inject(HttpClient);

    adicionarAutor(autor : Autor) : Observable<Autor>{
        return this.http.post<Autor>('http://localhost:3000/autor', autor);
    }
}
