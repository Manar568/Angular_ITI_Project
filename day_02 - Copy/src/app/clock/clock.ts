import { CommonModule } from '@angular/common';
import { Component ,OnInit,OnDestroy} from '@angular/core';

@Component({
  selector: 'app-clock',
  imports: [CommonModule],
  templateUrl: './clock.html',
  styleUrl: './clock.css',
})

export class Clock implements  OnInit, OnDestroy{

  currentTime: Date = new Date();
  interval:any;


  
ngOnInit(){
    this.interval = setInterval(() => {
      this.currentTime = new Date();
    }, 1000);
    this.interval = setInterval(() => {
      console.log("Hello");
    }, 1000);
    // console.log(`${this.currentTime} .`);
    

}

ngOnDestroy(){
  clearInterval(this.interval); 
  console.log('Clock Stopped');
}
}