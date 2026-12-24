import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from "./components/layout/header/header.component";
import { FooterComponent } from "./components/layout/footer/footer.component";
import { ThemeService } from './services/theme-service/theme.service';
import { NgClass } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, HeaderComponent, FooterComponent, NgClass],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'AngularTutorial';

  isDark = false;

  constructor(public theme: ThemeService) { }

  ngOnInit() {
    this.theme.initTheme();
    this.theme.isDark$.subscribe(v => this.isDark = v);
  }

  isDarkMode(isDark: boolean) {
    this.isDark = isDark;
    this.theme.toggle();
  }

}
