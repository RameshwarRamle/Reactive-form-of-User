import { Component, OnInit } from '@angular/core';
import { UserService } from '../../services/user.service';


@Component({
  selector: 'app-user-dashboard',
  templateUrl: './user-dashboard.component.html',
  styleUrls: ['./user-dashboard.component.scss'],
})
export class UserDashboardComponent implements OnInit {
  usersarr!: any[];

  constructor(
    private userservice: UserService,
  ) {}

  ngOnInit(): void {
    this.fetchallusers1();
  }

  fetchallusers1(){
    this.userservice.fetchallusers().subscribe({
      next : (res =>{
        this.usersarr = res
      }),

      error:(err =>{
        console.log(err)
      })
    })
  }
}
