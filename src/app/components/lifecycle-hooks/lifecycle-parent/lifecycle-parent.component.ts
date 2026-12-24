import { Component } from '@angular/core';
import { LifecycleDemoComponent } from '../lifecycle-demo/lifecycle-demo.component';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-lifecycle-parent',
  standalone: true,
  imports: [CommonModule, LifecycleDemoComponent],
  templateUrl: './lifecycle-parent.component.html',
  styleUrl: './lifecycle-parent.component.scss'
})
export class LifecycleParentComponent {

  show = true;
  message = 'Hello Lifecycle';

  changeMessage() {
    this.message = 'Updated at ' + new Date().toLocaleTimeString();
  }

  toggle() {
    this.show = !this.show;
  }

}
