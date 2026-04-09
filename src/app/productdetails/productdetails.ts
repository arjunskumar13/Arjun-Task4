import { ChangeDetectorRef, Component } from '@angular/core';
import { Api } from '../api';
import { ActivatedRoute } from '@angular/router';
import { Product } from '../product/product';

@Component({
  selector: 'app-productdetails',
  imports: [],
  templateUrl: './productdetails.html',
  styleUrl: './productdetails.css',
})
export class Productdetails {
  product: any;
  id: number = 0;

  constructor(private api:Api,private cdr:ChangeDetectorRef,private route: ActivatedRoute){}
  
    ngOnInit(){
      this.id = this.route.snapshot.params['id'];
      this.api.getproducts().subscribe((data: any)=>{
      this.product = data;
      this.product = this.product.find((c: any) => c.id == this.id);
      console.log(this.product);
      this.cdr.detectChanges();
      })

    }
  }

