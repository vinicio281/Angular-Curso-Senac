import { Component, OnInit, OnDestroy, ElementRef, Renderer2, ChangeDetectorRef } from '@angular/core';
import { RouterModule, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { CartService } from '../core/services/cart.service';

@Component({
  standalone: true,
  selector: 'app-header',
  imports: [RouterModule, CommonModule],
  templateUrl: './header.html',
  styleUrls: ['./header.css'],
})
export class Header implements OnInit, OnDestroy {
  mostrarDropdown: boolean = false;
  mostrarCatalogDropdown: boolean = false;
  cartCount: number = 0;
  private documentClickListener: (() => void) | null = null;

  get isAdmin(): boolean {
    try {
      const raw = localStorage.getItem('usuario');
      if (!raw) return false;
      const u = JSON.parse(raw);
      return u && u.email === 'admin@admin.com';
    } catch {
      return false;
    }
  }

  ngOnInit(): void {
    try {
      this.cartCount = this.cart.count();
    } catch {}
    this.cart.getItems().subscribe(items => {
      this.cartCount = items.reduce((s, i) => s + (i.quantidade || 0), 0);
    });

    // fechar dropdowns quando clicar fora do header
    this.documentClickListener = this.renderer.listen('document', 'click', (event: Event) => {
      const target = event.target as Node;
      if (!this.el.nativeElement.contains(target)) {
        this.mostrarDropdown = false;
        this.mostrarCatalogDropdown = false;
      }
    });
  }

  toggleDropdown(): void {
    this.mostrarDropdown = !this.mostrarDropdown;
    if (this.mostrarDropdown) {
      this.mostrarCatalogDropdown = false;
    }
  }

  toggleCatalogDropdown(): void {
    this.mostrarCatalogDropdown = !this.mostrarCatalogDropdown;
    if (this.mostrarCatalogDropdown) {
      this.mostrarDropdown = false;
    }
  }

  fecharDropdown(): void {
    this.mostrarDropdown = false;
  }
  
  fecharCatalogDropdown(): void {
    this.mostrarCatalogDropdown = false;
  }

  closeAllDropdowns(): void {
    this.mostrarDropdown = false;
    this.mostrarCatalogDropdown = false;
  }

  get isLoggedIn(): boolean {
    try {
      const raw = localStorage.getItem('usuario');
      return !!raw;
    } catch {
      return false;
    }
  }

  sair(): void {
    localStorage.removeItem('usuario');
    this.cdr.detectChanges();
    alert('Você saiu da sua conta');
    this.router.navigate(['/login']);
  }
  
  constructor(private cart: CartService, private el: ElementRef, private renderer: Renderer2, private router: Router, private cdr: ChangeDetectorRef) {}

  ngOnDestroy(): void {
    if (this.documentClickListener) {
      this.documentClickListener();
      this.documentClickListener = null;
    }
  }
}
