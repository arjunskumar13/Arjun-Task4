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
        return this.http.get("https://69c4c6dd8a5b6e2dec2b24ea.mockapi.io/watch/watch")
    }
        getproductsdetails(id:number){
      return this.http.get(`https://69c4c6dd8a5b6e2dec2b24ea.mockapi.io/watch/watch${id}`)
  
}
}