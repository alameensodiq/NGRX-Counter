import { Component, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { changeChannelName, customIncrement } from 'src/app/state/counter.actions';
import { getChannelName } from 'src/app/state/counter.selectors';
import { CounterState } from 'src/app/state/counter.state';
import { AppState } from 'src/app/store/app.state';

@Component({
  selector: 'app-custom-counter-input',
  templateUrl: './custom-counter-input.component.html',
  styleUrls: ['./custom-counter-input.component.css']
})
export class CustomCounterInputComponent implements OnInit {

  value!: number
  // channelName!: string;
  channelName$!: Observable<string>;

  constructor(private store: Store<AppState>){

  }

  ngOnInit(): void {
    // this.store.select('counter').subscribe((data) => {
    //   console.log('ChannelName observable called')
    //   this.channelName = data.channelName;
    // })
    // this.store.select(getChannelName).subscribe((channelName) => {
    //   console.log('ChannelName observable called')
    //   this.channelName = channelName
    // })
    this.channelName$ = this.store.select(getChannelName)
    
  }


  onAdd(){
    this.store.dispatch(customIncrement({value: +this.value}))
    // console.log(this.value)
  }

  onChangeChannelName(){
    this.store.dispatch(changeChannelName());

  }

}
