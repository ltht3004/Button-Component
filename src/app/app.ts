import { Component } from '@angular/core';
import { ButtonComponent } from './button/button';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ButtonComponent, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  // Playground properties
  playgroundText = 'Interactive Button';
  playgroundVariant: 'contained' | 'outlined' | 'text' = 'contained';
  playgroundColor: 'primary' | 'success' | 'error' | 'secondary' = 'primary';
  playgroundSize: 'small' | 'medium' | 'large' = 'medium';
  playgroundDisabled = false;
  playgroundStartIcon = '🚀';
  playgroundEndIcon = '';
  onButtonClick() {
    alert('Button clicked!');
  }
}
