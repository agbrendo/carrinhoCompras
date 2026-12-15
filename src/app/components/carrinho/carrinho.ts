import { Component, computed, input, output } from '@angular/core';
import { ICarrinhoProduto } from '../../app.model';
import { CurrencyPipe } from '@angular/common';

@Component({
  imports: [CurrencyPipe],
  selector: 'app-carrinho',
  styleUrl: './carrinho.scss',
  templateUrl: './carrinho.html',
})
export class Carrinho {
  public readonly produtos = input.required<ICarrinhoProduto[]>();
  public readonly adicionarProduto = output<ICarrinhoProduto>();
  public readonly removeProduto = output<ICarrinhoProduto>();
  public readonly excluir = output<ICarrinhoProduto>();

  public readonly valorTotal = computed<number>(() =>
    this.produtos().reduce(
      (previus, currentValue) => Math.round((previus + currentValue.valorTotal) * 100) / 100,
      0,
    ),
  );

  protected addProduto(produto: ICarrinhoProduto) {
    this.adicionarProduto.emit(produto);
  }

  protected removerProduto(produto: ICarrinhoProduto) {
    this.removeProduto.emit(produto);
  }

  protected excluirProduto(produto: ICarrinhoProduto) {
    this.excluir.emit(produto);
  }
}
