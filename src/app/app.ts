import { Component, Pipe, PipeTransform, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Product } from '../models/product';
import { CommonModule } from '@angular/common';
import { HeaderComponent } from "./components/header-component/header-component";
import { HeroComponent } from "./components/hero-component/hero-component";
import { ProductCardComponent } from "./components/product-card-component/product-card-component";
import { FormsModule } from '@angular/forms';
import { Footer } from "./components/footer/footer";


@Component({
  selector: 'app-root',
  imports: [RouterOutlet, CommonModule, HeaderComponent, HeroComponent, ProductCardComponent, FormsModule, Footer],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  products: Array<Product> = [
    { id: 0, name: 'Iphone 16 Pro Max', price: 1600.9, stock: 10, category: 'Smartphone', liked: false },
    { id: 1, name: 'Samsung Galaxy S22', price: 400.9, stock: 2, category: 'Smartphone', liked: true },
    { id: 2, name: 'MacBook Air 2020', price: 714.9, stock: 0, category: 'Ordinateur', liked: true },
    { id: 3, name: 'Apple Clavier', price: 200.9, stock: 10, category: 'Clavier', liked: true },
    { id: 4, name: 'Yesido TWSTB', price: 40.9, stock: 0, category: 'Ecouteurs', liked: true },
    { id: 5, name: 'AirPods Pro 2', price: 279.9, stock: 10, category: 'Ecouteurs', liked: false },
    { id: 6, name: 'Iphone SE', price: 350.9, stock: 10, category: 'Smartphone', liked: false },
    { id: 7, name: 'Acer Aspire 7', price: 1000.9, stock: 2, category: 'Ordinateur', liked: true },
  ];

  likes: number = this.products.filter(p => p.liked).length;
  categories = ['Smartphone', 'Ordinateur', 'Clavier', 'Ecouteurs'];
  selectedCategory: string = '';
  onlyAvailables:boolean = false;

  onLikeProduct(value: number) {
    this.products[value].liked = !this.products[value].liked;
    this.likes = this.products.filter(p => p.liked).length;
  }

  changeCategory(category: string) {
    this.selectedCategory = category;
  }

  getNumberOfProductsByCategory(category: string) {
    return this.products.filter(p => p.category === category).length;
  }

  toggleAvailables(){
    this.onlyAvailables = !this.onlyAvailables;
  }
}




