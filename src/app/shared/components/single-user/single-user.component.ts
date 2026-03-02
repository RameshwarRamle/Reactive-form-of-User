import { Component, OnInit } from '@angular/core';
import { UserService } from '../../services/user.service';
import { ActivatedRoute, Router } from '@angular/router';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { GetconfirmComponent } from '../getconfirm/getconfirm.component';
import { SpinnerService } from '../../services/spinner.service';
import { SnackbarService } from '../../services/snackbar.service';

@Component({
  selector: 'app-single-user',
  templateUrl: './single-user.component.html',
  styleUrls: ['./single-user.component.scss'],
})
export class SingleUserComponent implements OnInit {
  userobj: any;
  userId!: string;
  constructor(
    private routes: ActivatedRoute,
    private userservice: UserService,
    private dialog: MatDialog,
    private router: Router,
    private spinner: SpinnerService,
    private snackbar: SnackbarService,
  ) {}

  ngOnInit(): void {
    this.singleuser();
  }

  singleuser() {
    this.routes.params.subscribe((res) => {
      console.log(res);
      this.userId = res['id'];

      if (this.userId) {
        this.userservice.fetchsingleuser(this.userId).subscribe((res) => {
          this.userobj = res;
          console.log(res);
        });
      }
    });
  }

  onRemove() {
    this.spinner.show()
    let matconfig = new MatDialogConfig();
    matconfig.data = 'Are you Sure You want to remove this User';
    matconfig.width = '400px';

    this.dialog
      .open(GetconfirmComponent, matconfig)
      .afterClosed()
      .subscribe({
        next: (res) => {
          if (res) {
            this.spinner.hide();
            this.userservice.removeuser(this.userId).subscribe((res) => {
              console.log(res);
              this.router.navigate(['/users']);
              this.snackbar.success(
                `User with Id ${this.userId} deleted successfully`,
              );
            });
          }
        },

        error: (err) => {
          console.log(err);
          this.spinner.hide();
        },
      });
  }
}
