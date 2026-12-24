import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { MatSlideToggle } from '@angular/material/slide-toggle';
import { SharedService } from '../../../services/shared-service/shared.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink, MatSlideToggle, FormsModule],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss'
})
export class HeaderComponent implements OnInit {

  isLogedin = false;
  isChecked = false;
  @Output() isDark = new EventEmitter<boolean>();

  user!: any;

  async toggel() {
    this.isDark.emit(this.isChecked);
  }

  constructor(private route: Router, private shared: SharedService) { }

  ngOnInit(): void {
    this.isLogedin = !!localStorage.getItem('user');
    this.shared.changeState(this.isLogedin);
    this.shared.$isLogedin.subscribe(value => this.isLogedin = value);

    // toggle dark mode based on local storage value
    const saved = localStorage.getItem('theme') === 'dark';
    this.isChecked = saved;

  }

  onLogin() {
    if (this.isLogedin) {
      this.isLogedin = false;
      localStorage.removeItem('user');
      this.shared.changeState(this.isLogedin);
      this.route.navigate(['/login']);
    } else {
      this.route.navigate(['/login']);
      return;
    }
  }

}
