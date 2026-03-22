import { Routes } from '@angular/router';
import { Home } from './home/home';

import { Product } from './product/product';
import { Contact } from './contact/contact';
import { Productdetails } from './productdetails/productdetails';

export const routes: Routes = [
    {path:'',component:Home},
    {path:'product',component:Product},
    {path:'product/:id',component:Productdetails},
    {path:'contact',component:Contact}

];
