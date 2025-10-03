import { Component, Input, OnDestroy, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable, Subscription } from 'rxjs';
import { getCounter } from 'src/app/state/counter.selectors';
import { CounterState } from 'src/app/state/counter.state';
import { AppState } from 'src/app/store/app.state';

@Component({
  selector: 'app-counter-output',
  templateUrl: './counter-output.component.html',
  styleUrls: ['./counter-output.component.css']
})
export class CounterOutputComponent implements OnInit{

  // counter:number = 0;

  counter$!: Observable<number>

  counterSubscription: Subscription = new Subscription

  constructor(private store: Store<AppState>){

  }

  ngOnInit(): void {
    
    // this.store.select(getCounter).subscribe((counter) => {
    //   console.log('counter observable is called')
    //   this.counter = counter

    // })

    this.counter$ = this.store.select(getCounter)

    // this.counter$ = this.store.select('counter');
    
  }

  // ngOnDestroy(): void {
  //   if(this.counterSubscription) {
  //     this.counterSubscription.unsubscribe()
  //   }
  // }

  


}
