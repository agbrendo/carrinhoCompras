import { Component, DestroyRef, inject, OnInit, signal } from '@angular/core';
import { ProdutosService } from '../../services/produtos-service';
import { IProduto } from '../../services/produtos.model';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { JsonPipe } from '@angular/common';

@Component({
  imports: [JsonPipe],
  selector: 'app-produtos',
  styleUrl: './produtos.scss',
  templateUrl: './produtos.html',
})
export class Produtos implements OnInit {
  private readonly produtosService = inject(ProdutosService);
  private readonly destroyRef = inject(DestroyRef);

  protected readonly produtos = signal<IProduto[]>([]);

  ngOnInit(): void {
    this.produtosService
      .getProdutos()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((valor) => this.produtos.set(valor));
  }
}
