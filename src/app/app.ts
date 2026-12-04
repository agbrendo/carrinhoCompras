import { Component, signal } from '@angular/core';
import { Produtos } from './components/produtos/produtos';
import { Carrinho } from './components/carrinho/carrinho';
import { ICarrinhoProduto } from './app.model';

@Component({
  imports: [Produtos, Carrinho],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  protected readonly carrinho = signal<ICarrinhoProduto[]>([]);

  protected addProduto(produto: ICarrinhoProduto) {
    const produtoCarrinho = this.carrinho().find(
      (produtoCarrinho) => produtoCarrinho.id === produto.id,
    );
    this.carrinho.update((previus) => {
      if (!produtoCarrinho) return [...previus, produto];
      const produtoAtualizado = {
        ...produtoCarrinho,
        quantidade: produtoCarrinho.quantidade + 1,
        valorTotal: Math.round((produtoCarrinho.valorTotal + produtoCarrinho.preco) * 100) / 100,
      };
      return previus.map((produto) =>
        produto.id === produtoAtualizado.id ? produtoAtualizado : produto,
      );
    });
  }
}
