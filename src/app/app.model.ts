import { IProduto } from './services/produtos.model';

export interface ICarrinhoProduto extends IProduto {
  quantidade: number;
  valorTotal: number;
}
