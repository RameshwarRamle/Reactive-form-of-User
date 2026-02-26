import { Injectable } from '@angular/core';
import { MatSnackBar, MatSnackBarHorizontalPosition, MatSnackBarVerticalPosition } from '@angular/material/snack-bar';

@Injectable({
  providedIn: 'root'
})
export class SnackbarService {


  horizontalPosition:MatSnackBarHorizontalPosition = 'left';
  verticalPosition:MatSnackBarVerticalPosition = 'top';
  constructor(private snackbar:MatSnackBar) { }

  success(message:string, duration:number = 3000){

    const config = {
      duration:duration,
      horizontalPosition:this.horizontalPosition,
      verticalPosition:this.verticalPosition,
    }
    this.snackbar.open(message, 'Close', config)
  }

  Error(message:string, duration:number = 3000){

    const config = {
      duration:duration,
      horizontalPosition:this.horizontalPosition,
      verticalPosition:this.verticalPosition,
    }
    this.snackbar.open(message, 'Close', config)
  }


}
