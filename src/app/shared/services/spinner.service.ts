import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class SpinnerService {
  constructor() {}

  private loading$ = new BehaviorSubject<boolean>(false);

  loaderobs$ = this.loading$.asObservable();

  timer: any;

  show() {
    clearTimeout(this.timer);
    this.loading$.next(true);
  }

  hide() {
    this.timer = setTimeout(() => {
      this.loading$.next(false);
    }, 300);
  }
}
