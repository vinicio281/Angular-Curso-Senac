import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Curso } from '../types/types';

export interface CartItem {
  id: number | string;
  titulo: string;
  preco: number;
  quantidade: number;
}

@Injectable({ providedIn: 'root' })
export class CartService {
  private readonly STORAGE_KEY = 'carrinho';
  private items$ = new BehaviorSubject<CartItem[]>([]);

  constructor() {
    this.loadFromStorage();
  }

  private loadFromStorage(): void {
    try {
      const raw = localStorage.getItem(this.STORAGE_KEY);
      const items = raw ? JSON.parse(raw) as CartItem[] : [];
      this.items$.next(items);
    } catch (e) {
      console.error('CartService: erro ao carregar do localStorage', e);
      this.items$.next([]);
    }
  }

  private saveToStorage(items: CartItem[]): void {
    try {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(items));
    } catch (e) {
      console.error('CartService: erro ao salvar no localStorage', e);
    }
  }

  getItems() {
    return this.items$.asObservable();
  }

  getSnapshot(): CartItem[] {
    return this.items$.getValue();
  }

  add(curso: Curso | { id: number | string; titulo: string; preco: number }, quantidade = 1) {
    const items = [...this.items$.getValue()];
    const id = (curso as any).id;
    const existente = items.find(i => i.id === id);
    if (existente) {
      existente.quantidade = (existente.quantidade || 0) + quantidade;
    } else {
      items.push({ id, titulo: (curso as any).titulo, preco: (curso as any).preco, quantidade });
    }
    this.items$.next(items);
    this.saveToStorage(items);
  }

  increase(id: number | string) {
    const items = [...this.items$.getValue()];
    const item = items.find(i => i.id === id);
    if (item) {
      item.quantidade = (item.quantidade || 0) + 1;
      this.items$.next(items);
      this.saveToStorage(items);
    }
  }

  decrease(id: number | string) {
    const items = [...this.items$.getValue()];
    const item = items.find(i => i.id === id);
    if (!item) return;
    item.quantidade = (item.quantidade || 0) - 1;
    if (item.quantidade <= 0) {
      this.remove(id);
    } else {
      this.items$.next(items);
      this.saveToStorage(items);
    }
  }

  remove(id: number | string) {
    const items = this.items$.getValue().filter(i => i.id !== id);
    this.items$.next(items);
    this.saveToStorage(items);
  }

  clear() {
    this.items$.next([]);
    this.saveToStorage([]);
  }

  count(): number {
    return this.items$.getValue().reduce((s, i) => s + (i.quantidade || 0), 0);
  }
}
