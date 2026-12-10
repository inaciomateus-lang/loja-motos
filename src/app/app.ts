import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  templateUrl: './app.html', // ou ./app.component.html dependendo do nome do seu HTML
  styleUrl: './app.css'      // ou ./app.component.css
})
export class AppComponent {
  title = 'loja-motos-front';
}