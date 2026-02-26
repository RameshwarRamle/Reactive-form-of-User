import { Component, OnInit } from '@angular/core';
import { FormArray, FormControl, FormGroup, Validators } from '@angular/forms';
import { UserService } from '../../services/user.service';
import { ActivatedRoute, Router } from '@angular/router';
import { SpinnerService } from '../../services/spinner.service';
import { SnackbarService } from '../../services/snackbar.service';

@Component({
  selector: 'app-user-form',
  templateUrl: './user-form.component.html',
  styleUrls: ['./user-form.component.scss'],
})
export class UserFormComponent implements OnInit {
  constructor(
    private userservice: UserService,
    private router: Router,
    private routes: ActivatedRoute,
    private spinnerservice: SpinnerService,
    private snackbar: SnackbarService,
  ) {}

  isineditmode: boolean = false;

  userId!: string;

  usersform: FormGroup = new FormGroup({});

  ngOnInit(): void {
    this.userform();
    this.handlesameaddress();
    this.onedituser();
  }

  userform() {
    this.usersform = new FormGroup({
      userName: new FormControl(null, [Validators.required]),
      userRole: new FormControl(null, []),
      profileDescription: new FormControl(null, []),
      profileImage: new FormControl(null, []),
      skills: new FormArray([new FormControl('Angular')]),
      experienceYears: new FormControl(null, []),
      isActive: new FormControl(false),
      address: new FormGroup({
        current: new FormGroup({
          city: new FormControl(null, []),
          state: new FormControl(null, []),
          country: new FormControl(null, []),
          zipcode: new FormControl(null, []),
          issame: new FormControl(false),
        }),

        permanent: new FormGroup({
          city: new FormControl(null, []),
          state: new FormControl(null, []),
          country: new FormControl(null, []),
          zipcode: new FormControl(null, []),
        }),
      }),
    });
  }

  get allskills() {
    return this.usersform.get('skills') as FormArray;
  }

  get current() {
    return this.usersform.get('address.current') as FormGroup;
  }

  get permanent() {
    return this.usersform.get('address.permanent') as FormGroup;
  }

  onRemoveskill(i: number) {
    this.allskills.removeAt(i);
  }

  addskill() {
    if (this.allskills.length < 4) {
      this.allskills.push(new FormControl(''));
    }
  }
  

  handlesameaddress() {
    this.current.get('issame')?.valueChanges.subscribe((res) => {
      if (res) {
        this.permanent.patchValue({
          city: this.current.get('city')?.value,
          country: this.current.get('country')?.value,
          state: this.current.get('state')?.value,
          zipcode: this.current.get('zipcode')?.value,
        });
        this.permanent.disable({ emitEvent: false });
      } else {
        if(!this.isineditmode){
          this.permanent.reset();
        }
        this.permanent.enable({ emitEvent: false });
        
      }
    });
  }


  setSkills(skillsArr: string[]) {
    this.allskills.clear();

    skillsArr?.forEach((skill) => {
      this.allskills.push(new FormControl(skill));
    });
  }



  onSubmit() {
    this.spinnerservice.show();
    if (this.usersform.valid) {
      let val = {
        ...this.usersform.getRawValue(),
        userId: Date.now().toString(),
      };

      this.userservice.newUser(val).subscribe({
        next: (res) => {
          console.log(res);
          this.router.navigate(['users']);
          this.snackbar.success(
            `User with Id ${val.userId} added successfully`,
          );
        },

        error: (err) => {
          console.log(err);
          this.spinnerservice.hide();
          this.snackbar.success(err);
        },

      });
    }
  }



  onedituser() {
    this.userId = this.routes.snapshot.params['id'];

    if (this.userId) {
      this.isineditmode = true;
      this.userservice.fetchsingleuser(this.userId).subscribe((res) => {
        console.log(res);
        this.setSkills(res.skills);
        this.usersform.patchValue({ ...res, skills: [] });

        const curr = res.address.current;
        const perm = res.address.permanent;

        const issame =
          curr.city === perm.city &&
          curr.state === perm.state &&
          curr.country === perm.country &&
          curr.zipcode === perm.zipcode;
        this.current.get('issame')?.setValue(issame, {emitEvent:true});
      });
    } else {
      this.isineditmode = false;
    }
  }

  onUpdate() {
    this.spinnerservice.show();
    if (this.usersform.valid) {
      let val = { ...this.usersform.value, userId: this.userId };

      this.userservice.updateuser(val).subscribe({
        next: (res) => {
          console.log(res);
          this.router.navigate(['users']);
          this.snackbar.success(
            `User with Id ${res.userId} Updated successfully`,
          );
        },

        error: (err) => {
          console.log(err);
          this.spinnerservice.hide();
          this.snackbar.success(err);
        },
      });
    }
  }
}
