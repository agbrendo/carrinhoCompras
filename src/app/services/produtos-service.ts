import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { IProduto } from './produtos.model';
import { Observable } from 'rxjs';

@Service()
export class ProdutosService {
  private readonly httpClient = inject(HttpClient);

  public getProdutos(): Observable<IProduto[]> {
    return this.httpClient.get<IProduto[]>('http://localhost:3000/products');
  }
}
