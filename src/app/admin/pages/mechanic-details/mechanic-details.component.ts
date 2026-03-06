import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-mechanic-details',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './mechanic-details.component.html'
})

export class MechanicDetailsComponent implements OnInit {

  mechanics: any[] = [];

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.loadMechanics();
  }

  loadMechanics() {
    this.http.get<any>('http://localhost:5000/api/mechanics')
      .subscribe({
        next: (data) => {
          this.mechanics = data;
        },
        error: (err) => {
          console.log(err);
        }
      });
  }

  deleteMechanic(id: string) {

  if(confirm("Are you sure to delete this mechanic?")){

    this.http.delete(`http://localhost:5000/api/mechanics/${id}`)
    .subscribe({
      next: () => {
        alert("Mechanic Deleted Successfully");
        this.loadMechanics();
      },
      error: (err) => {
        console.log(err);
      }
    });

  }

}

    }
