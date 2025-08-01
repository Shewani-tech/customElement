import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'custom-element',
  standalone: true,
  imports: [RouterOutlet,BrowserModule],
  template: `Hello How are you!!!`,
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'demo1';
}
