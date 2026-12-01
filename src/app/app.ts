import { Component, signal } from '@angular/core';
import { Produtos } from './components/produtos/produtos';
import { Carrinho } from './components/carrinho/carrinho';

@Component({
  imports: [Produtos, Carrinho],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('carrinhoCompras');
}
