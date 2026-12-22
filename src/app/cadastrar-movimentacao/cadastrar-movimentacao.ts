import { Component, signal } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { Movimentacao, MovimentacaoService } from '../services/movimentacao';

@Component({
  selector: 'app-cadastrar-movimentacao',
  imports: [FormsModule], // FormsModule habilita o formulário (ngModel e ngForm)
  templateUrl: './cadastrar-movimentacao.html',
  styleUrl: './cadastrar-movimentacao.css'
})
export class CadastrarMovimentacao {

  // Mensagem de sucesso ou erro mostrada na tela
  mensagem = signal('');

  // O Angular entrega o serviço pronto (injeção de dependência)
  constructor(private service: MovimentacaoService) {}

  // Chamado quando o usuário clica em "Salvar"
  salvar(form: NgForm) {
    // form.value traz os campos preenchidos (descricao, valor, tipo...)
    const nova: Movimentacao = form.value;

    // O serviço envia o POST para a API; o subscribe recebe a resposta
    this.service.criar(nova).subscribe({
      next: () => {
        this.mensagem.set('Movimentação cadastrada com sucesso!');
        form.resetForm({ tipo: 'RECEITA' }); // limpa o formulário
      },
      error: () => {
        this.mensagem.set('Erro ao cadastrar. Verifique se a API está rodando.');
      }
    });
  }
}