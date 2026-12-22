import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

// Interface = "molde" dos dados, igual à classe Movimentacao do Java
export interface Movimentacao {
  id?: string;                    // o MongoDB gera o id, por isso é opcional
  descricao: string;
  valor: number;
  tipo: 'RECEITA' | 'DESPESA';    // só aceita esses dois valores (como o enum)
  categoria: string;
  data: string;                   // formato "2026-12-18"
}

// providedIn: 'root' -> um único serviço disponível para todo o projeto
@Injectable({ providedIn: 'root' })
export class MovimentacaoService {

  // Endereço da API Spring Boot
  private apiUrl = 'http://localhost:8080/movimentacoes';

  // O Angular entrega o HttpClient pronto (injeção de dependência)
  constructor(private http: HttpClient) {}

  // GET /movimentacoes (ou ?categoria=...) -> lista, com filtro opcional
  listar(categoria?: string): Observable<Movimentacao[]> {
    if (categoria) {
      return this.http.get<Movimentacao[]>(`${this.apiUrl}?categoria=${encodeURIComponent(categoria)}`);
    }
    return this.http.get<Movimentacao[]>(this.apiUrl);
  }

  // POST /movimentacoes -> cria uma nova movimentação
  criar(movimentacao: Movimentacao): Observable<Movimentacao> {
    return this.http.post<Movimentacao>(this.apiUrl, movimentacao);
  }

  // PUT /movimentacoes/{id} -> atualiza uma movimentação
  atualizar(id: string, movimentacao: Movimentacao): Observable<Movimentacao> {
    return this.http.put<Movimentacao>(`${this.apiUrl}/${id}`, movimentacao);
  }

  // DELETE /movimentacoes/{id} -> exclui uma movimentação
  deletar(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  // GET /movimentacoes/saldo -> devolve o saldo (receitas - despesas)
  buscarSaldo(): Observable<number> {
    return this.http.get<number>(`${this.apiUrl}/saldo`);
  }
}