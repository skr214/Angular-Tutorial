import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { retry, retryWhen } from 'rxjs';

@Component({
  selector: 'app-retry',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './retry.component.html',
  styleUrl: './retry.component.scss'
})
export class RetryComponent implements OnInit {

  userData: any;
  isFetching: boolean = false;
  statusMessage: string = 'No data fetched yet';

  constructor(private http: HttpClient) { }

  ngOnInit(): void { }

  getData() {
    this.statusMessage = 'Fetching user data...';
    this.isFetching = true;
    this.http.get('https://jsonplaceholder.typicode.com/users').pipe(

      // Example: Retry the request up to 3 times in case of failure
      //retry(3)

      // Example: Retry with a custom strategy
      retry({ count: 3, delay: 5000 }),

    ).subscribe({
      next: (data) => {
        this.userData = data;
        this.isFetching = false;
        this.statusMessage = 'User data fetched successfully';
        console.log('User Data:', this.userData);
      },
      error: (error) => {
        this.userData = null;
        this.isFetching = false;
        this.statusMessage = 'Failed to fetch user data';
        console.error('Error fetching user data:', error);
      }
    });
  }

  getStatusClass() {
    return {
      'text-success': this.statusMessage.includes('successfully'),
      'text-danger': this.statusMessage.includes('Failed'),
      'text-info': this.statusMessage.includes('Fetching')
    };
  }

}
