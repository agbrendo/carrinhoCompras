import { Component, input } from '@angular/core';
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
}
