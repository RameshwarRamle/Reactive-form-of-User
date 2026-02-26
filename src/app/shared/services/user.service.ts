import { Injectable } from '@angular/core';
import { usersarr } from '../const/users';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  usersarr: any[] = usersarr;

  constructor() {}

  fetchallusers(): Observable<any> {
    return of(this.usersarr);
  }

  newUser(val: any): Observable<any> {
    this.usersarr.push(val);
    return of(val);
  }

  fetchsingleuser(id: any): Observable<any> {
    let getindex = this.usersarr.find((u) => u.userId === id);
    return of(getindex);
  }

  removeuser(id:string):Observable<any>{
    let getindex = this.usersarr.findIndex(u => u.userId === id);
    let removeobj = this.usersarr.splice(getindex, 1)
    return of(removeobj)
  }

  updateuser(user:any):Observable<any>{
    let getindex = this.usersarr.findIndex(u => u.userId === user.userId);

    this.usersarr[getindex] = user
    return of(user)
  }
}
