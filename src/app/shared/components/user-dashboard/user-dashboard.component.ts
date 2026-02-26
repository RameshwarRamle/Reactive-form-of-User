import { Component, OnInit } from '@angular/core';
import { UserService } from '../../services/user.service';
import { SpinnerService } from '../../services/spinner.service';
import { SnackbarService } from '../../services/snackbar.service';

@Component({
  selector: 'app-user-dashboard',
  templateUrl: './user-dashboard.component.html',
  styleUrls: ['./user-dashboard.component.scss'],
})
export class UserDashboardComponent implements OnInit {
  usersarr!: any[];

  constructor(
    private userservice: UserService,
    private spinnerservice: SpinnerService,
  ) {}

  ngOnInit(): void {
    this.fetchallusers1();
  }

  fetchallusers1() {
    this.spinnerservice.show();

    this.userservice.fetchallusers().subscribe({
      next: (res) => {
        this.usersarr = res;
        this.spinnerservice.hide()
      },
      error: (err) => {
        console.error(err);
        this.spinnerservice.hide();
      },
    });
  }
}
