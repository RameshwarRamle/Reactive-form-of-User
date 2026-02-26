import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import{HTTP_INTERCEPTORS, HttpClientModule} from '@angular/common/http';
import{MatButtonModule} from '@angular/material/button';
import{MatSnackBarModule} from '@angular/material/snack-bar';
import{MatDialogModule} from '@angular/material/dialog';
import { UserDashboardComponent } from './shared/components/user-dashboard/user-dashboard.component';
import { UserFormComponent } from './shared/components/user-form/user-form.component';
import { SingleUserComponent } from './shared/components/single-user/single-user.component';
import { GetconfirmComponent } from './shared/components/getconfirm/getconfirm.component';
import { NavbarComponent } from './shared/components/navbar/navbar.component';
import{MatIconModule} from '@angular/material/icon';
import{MatCardModule} from '@angular/material/card';
import{MatChipsModule} from '@angular/material/chips';
import { SpinnerService } from './shared/services/spinner.service';

@NgModule({
  declarations: [
    AppComponent,
    UserDashboardComponent,
    UserFormComponent,
    SingleUserComponent,
    GetconfirmComponent,
    NavbarComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    BrowserAnimationsModule,
    FormsModule,
    ReactiveFormsModule,
    HttpClientModule,
    MatButtonModule,
    MatIconModule,
    MatSnackBarModule,
    MatDialogModule,
    RouterModule,
    MatCardModule,
    MatChipsModule

  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
