import { Component, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Movimentacao, MovimentacaoService } from '../services/movimentacao';

@Component({
  selector: 'app-lista-movimentacoes',
  imports: [FormsModule], // FormsModule permite usar o [(ngModel)] no campo de filtro
  templateUrl: './lista-movimentacoes.html',
  styleUrl: './lista-movimentacoes.css'
})
export class ListaMovimentacoes implements OnInit {

  // Lista que aparece na tela (signal = a tela atualiza quando o valor muda)
  movimentacoes = signal<Movimentacao[]>([]);

  // Saldo total (receitas - despesas), vindo da API
  saldo = signal(0);

  // Texto digitado no campo de filtro
  categoriaFiltro = '';

  constructor(private service: MovimentacaoService) {}

  // ngOnInit roda sozinho quando o componente aparece na tela
  ngOnInit() {
    this.carregar();
  }

  // Busca a lista (já com o filtro, se houver) e o saldo na API
  carregar() {
    this.service.listar(this.categoriaFiltro.trim()).subscribe(lista => {
      this.movimentacoes.set(lista);
    });
    this.service.buscarSaldo().subscribe(valor => {
      this.saldo.set(valor);
    });
  }

  // Limpa o filtro e mostra tudo de novo
  limparFiltro() {
    this.categoriaFiltro = '';
    this.carregar();
  }

  // Exclui uma movimentação e recarrega a lista e o saldo
  excluir(id?: string) {
    if (!id) return;
    this.service.deletar(id).subscribe(() => this.carregar());
  }

  // Gera sempre a mesma cor para a mesma categoria (a partir das letras do nome)
  corCategoria(categoria: string): string {
    let hash = 0;
    for (const letra of categoria.toLowerCase()) {
      hash = letra.charCodeAt(0) + ((hash << 5) - hash);
    }
    return `hsl(${Math.abs(hash) % 360}, 60%, 45%)`;
  }

  // Mostra o valor em reais, ex.: R$ 3.000,00
  formatarValor(valor: number): string {
    return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  }

  // Troca 2026-12-22 por 22/12/2026
  formatarData(data: string): string {
    return data.split('-').reverse().join('/');
  }
}