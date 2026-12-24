import {
  Component,
  Input,
  OnChanges,
  OnInit,
  DoCheck,
  AfterContentInit,
  AfterContentChecked,
  AfterViewInit,
  AfterViewChecked,
  OnDestroy,
  SimpleChanges,
  ContentChild,
  ElementRef,
  ViewChild
} from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-lifecycle-demo',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './lifecycle-demo.component.html',
})
export class LifecycleDemoComponent implements
  OnChanges,
  OnInit,
  DoCheck,
  AfterContentInit,
  AfterContentChecked,
  AfterViewInit,
  AfterViewChecked,
  OnDestroy {

  @Input() message: string = '';

  logs: string[] = [];

  @ContentChild('projectedContent') contentRef!: ElementRef;
  @ViewChild('viewBox') viewRef!: ElementRef;

  private log(msg: string) {
    console.log(msg);
    this.logs.push(msg);
  }

  constructor() {
    this.log('1. Constructor');
  }

  ngOnChanges(changes: SimpleChanges) {
    this.log('2. ngOnChanges');
  }

  ngOnInit() {
    this.log('3. ngOnInit');
  }

  ngDoCheck() {
    this.log('4. ngDoCheck');
  }

  ngAfterContentInit() {
    this.log('5. ngAfterContentInit');

    if (this.contentRef) {
      this.log('→ ContentChild: ' + this.contentRef.nativeElement.textContent);
    }
  }

  ngAfterContentChecked() {
    this.log('6. ngAfterContentChecked');
  }

  ngAfterViewInit() {
    this.log('7. ngAfterViewInit');

    if (this.viewRef) {
      this.viewRef.nativeElement.style.background = 'lightblue';
      this.log('→ ViewChild DOM updated');
    }
  }

  ngAfterViewChecked() {
    this.log('8. ngAfterViewChecked');
  }

  ngOnDestroy() {
    this.log('9. ngOnDestroy');
  }
}