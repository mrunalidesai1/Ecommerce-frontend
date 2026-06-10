import { Product } from './product';

export interface Order {

  id: number;

  items: Product[];

  total: number;

  status: string;

  date: string;

}