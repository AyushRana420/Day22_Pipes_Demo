import { Component, signal } from '@angular/core';
import { PipesComponent } from "./pipes-component/pipes-component";

@Component({
  selector: 'app-root',
  imports: [PipesComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Pipes_Demo');
}
