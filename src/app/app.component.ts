import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderPageComponent } from './Components/header-page/header-page.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, HeaderPageComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'register-login';
}
