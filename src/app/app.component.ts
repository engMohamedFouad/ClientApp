
import { Component, Inject } from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { AuthService } from './auth/auth.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'Digital Asset Management System';
  isDarkMode = false;
  menuVisible = false;

  constructor(
    @Inject(DOCUMENT) private document: Document,
    public authService: AuthService
  ) { }

  toggleTheme() {
    this.isDarkMode = !this.isDarkMode;
    const themeLink = this.document.getElementById('app-theme') as HTMLLinkElement;
    const theme = this.isDarkMode ? 'lara-dark-blue' : 'lara-light-blue';
    if (themeLink) {
      themeLink.href = `assets/themes/${theme}/theme.css`;
    }
  }

  toggleMenu() {
    this.menuVisible = !this.menuVisible;
  }
}
