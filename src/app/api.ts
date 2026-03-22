import { HttpClient } from '@angular/common/http';

import { Injectable } from '@angular/core';


@Injectable({
  providedIn: 'root',
})
export class Api {




   constructor(private http:HttpClient)
  {}
    public getproducts()
    {
        return this.http.get("https://fakestoreapi.com/products")
    }
        getproductsdetails(id:number){
      return this.http.get(`https://fakestoreapi.com/products/${id}`)
  
}
}