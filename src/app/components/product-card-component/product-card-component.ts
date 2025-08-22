import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Product } from '../../../models/product';
import { CommonModule } from '@angular/common';
import { StockpipePipe } from '../../pipe/stockpipe-pipe';
import { StockcolorPipe } from '../../pipe/stockcolor-pipe';
import { TruncatePipe } from '../../pipe/truncate-pipe';

@Component({
  selector: 'app-product-card-component',
  imports: [CommonModule,StockpipePipe,StockcolorPipe,TruncatePipe],
  templateUrl: './product-card-component.html',
  styleUrl: './product-card-component.css'
})
export class ProductCardComponent {
  @Input() product!:Product;

  @Output() likedProduct = new EventEmitter<void>();

  onLike(){
    this.likedProduct.emit();
    // this.product.liked = !this.product.liked
  }
}
