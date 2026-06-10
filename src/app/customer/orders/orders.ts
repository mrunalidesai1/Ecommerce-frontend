import { Component,OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

import { Order } from '../../models/order';
import { OrderService } from '../../services/order';

@Component({

selector:'app-orders',

standalone:true,

imports:[CommonModule],

templateUrl:'./orders.html',

styleUrl:'./orders.css'

})

export class OrdersComponent implements OnInit{

orders:Order[]=[];

constructor(

private orderService:OrderService

){}

ngOnInit(){

this.orders=

this.orderService.getOrders();

}

}