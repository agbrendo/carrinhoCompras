import { Component, DestroyRef, inject, OnInit, output, signal } from '@angular/core';
import { ProdutosService } from '../../services/produtos-service';
import { IProduto } from '../../services/produtos.model';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { CurrencyPipe } from '@angular/common';
import { ICarrinhoProduto } from '../../app.model';

@Component({
  imports: [CurrencyPipe],
  selector: 'app-produtos',
  styleUrl: './produtos.scss',
  templateUrl: './produtos.html',
})
export class Produtos implements OnInit {
  public readonly enviarProduto = output<ICarrinhoProduto>();

  private readonly produtosService = inject(ProdutosService);
  private readonly destroyRef = inject(DestroyRef);

  protected readonly produtos = signal<IProduto[]>([]);

  ngOnInit(): void {
    this.produtosService
      .getProdutos()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((valor) => this.produtos.set(valor));
  }

  protected addCarrinho(id: number) {
    const produtoId = this.produtos().find((produto) => produto.id === id);
    if (!produtoId) return;

    const produto: ICarrinhoProduto = { ...produtoId, quantidade: 1, valorTotal: produtoId.preco };

    this.enviarProduto.emit(produto);
  }
}


