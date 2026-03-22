import { ChangeDetectorRef, Component } from '@angular/core';
import { Cards } from '../cards/cards';
import { Api } from '../api';

@Component({
  selector: 'app-product',
  standalone: true,
  imports: [Cards],
  templateUrl: './product.html',
  styleUrl: './product.css',
})
export class Product {

  items:any[]=[];

  constructor(public api: Api, public cdr:ChangeDetectorRef){}

  ngOnInit(){
    this.api.getproducts().subscribe((data:any)=>{
      this.items=data;
      this.cdr.detectChanges();
    })
  }

}