import { NgClass } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-button',
  standalone: true,
  imports: [NgClass],
  templateUrl: './button.html',
  styleUrl: './button.css',
})
export class ButtonComponent {
  @Input() text = 'BUTTON';

  @Input() variant: 'contained' | 'outlined' | 'text' = 'contained';

  @Input() color: 'primary' | 'success' | 'error' | 'secondary' = 'primary';

  @Input() size: 'small' | 'medium' | 'large' = 'medium';

  @Input() disabled = false;

  @Input() startIcon = '';

  @Input() endIcon = '';

  @Input() type: 'button' | 'submit' | 'reset' = 'button';

  @Output() buttonClick = new EventEmitter<void>();

  isMaterialIcon(icon: string): boolean {
    return /^[a-z0-9_]{2,}$/.test(icon);
  }
}
