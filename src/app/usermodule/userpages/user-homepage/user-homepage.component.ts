import { Component, OnInit } from '@angular/core';
import { RouterModule } from '@angular/router';
@Component({
  selector: 'app-user-homepage',
  standalone: true,
  imports: [RouterModule],
  templateUrl: './user-homepage.component.html',
  styleUrl: './user-homepage.component.css'
})
export class UserHomepageComponent implements OnInit {

  userName = 'User';

  ngOnInit(): void {
    this.userName = localStorage.getItem('userName') || 'User';
  }
}