import { Component, signal } from '@angular/core';
import { CadastrarMovimentacao } from './cadastrar-movimentacao/cadastrar-movimentacao';
import { ListaMovimentacoes } from './lista-movimentacoes/lista-movimentacoes';


@Component({
  imports: [CadastrarMovimentacao, ListaMovimentacoes],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('gestor-financeiro-frontend');
}
