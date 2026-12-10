import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, first } from 'rxjs';
import { Peca } from '../models/peca';

@Injectable({
  providedIn: 'root'
})
export class PecasService {

  // URL da API simulada no json-server
  private readonly API_URL = 'http://localhost:3000/pecas';

  constructor(private httpClient: HttpClient) { }

  /**
   * Listar todas as peças (GET /pecas)
   */
  list(): Observable<Peca[]> {
    return this.httpClient.get<Peca[]>(this.API_URL).pipe(
      first()
    );
  }

  /**
   * Buscar peça por ID (GET /pecas/:id)
   */
  getById(id: number): Observable<Peca> {
    return this.httpClient.get<Peca>(`${this.API_URL}/${id}`).pipe(
      first()
    );
  }

  /**
   * Cadastrar nova peça (POST /pecas)
   */
  create(peca: Partial<Peca>): Observable<Peca> {
    return this.httpClient.post<Peca>(this.API_URL, peca).pipe(
      first()
    );
  }

  /**
   * Atualizar peça (PUT /pecas/:id)
   */
  update(id: number, peca: Partial<Peca>): Observable<Peca> {
    return this.httpClient.put<Peca>(`${this.API_URL}/${id}`, peca).pipe(
      first()
    );
  }

  /**
   * Excluir peça por ID (DELETE /pecas/:id)
   */
  delete(id: number): Observable<void> {
    return this.httpClient.delete<void>(`${this.API_URL}/${id}`).pipe(
      first()
    );
  }
}