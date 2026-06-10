import { Routes } from '@angular/router';


 




import { Home } from './customer/home/home';
import { Login } from './auth/login/login';
import { Register } from './auth/register/register';
import { ProductList } from './customer/product-list/product-list';
import { ProductDetails }
from './customer/product-details/product-details';
import { CartComponent }
from './customer/cart/cart';
import { PaymentComponent } from './customer/payment/payment';
import { OrdersComponent } from './customer/orders/orders';
import { AdminProductsComponent } from './admin/admin-products/admin-products';


export const routes: Routes = [


  {
  path:'',
  redirectTo:'login',
  pathMatch:'full'
},

{
  path:'login',
  component:Login
},

{
  path:'register',
  component:Register
},

{
  path:'home',
  component:Home
},


   // { path: 'login', component:Login},


 // { path: '', component: Home },

  


  //{ path: 'register', component:Register },
  {
path:'products',
component:ProductList
},
{
path:'product/:id',
component:ProductDetails
},
{
path:'cart',
component:CartComponent
},
{
path:'payment',
component:PaymentComponent
},
{
  path:'orders',
  component:OrdersComponent
},
{
  path:'admin',
  component:AdminProductsComponent
}


 
];

