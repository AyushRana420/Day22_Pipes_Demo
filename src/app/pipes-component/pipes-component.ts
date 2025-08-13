import { Component } from '@angular/core';
import { DatePipe,CurrencyPipe,UpperCasePipe,LowerCasePipe,DecimalPipe,PercentPipe,SlicePipe } from '@angular/common';

@Component({
  selector: 'app-pipes-component',
  imports: [DatePipe,CurrencyPipe,UpperCasePipe,LowerCasePipe,DecimalPipe,PercentPipe,SlicePipe],
  templateUrl: './pipes-component.html',
  styleUrl: './pipes-component.css'
})
export class PipesComponent {

  //Declaring variables where values needs basic transformation
  todayDate: Date = new Date();
  productPrice: number = 1250.5;
  welcomeMessage: string = "Hello Angular learners"
  productRatings: number = 4.5678;
  discount: number = 0.25;
  productName: string = "Angular E Book"

}
