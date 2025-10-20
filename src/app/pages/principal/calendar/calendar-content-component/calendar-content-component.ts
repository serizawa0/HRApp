import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-calendar-content-component',
  imports: [],
  templateUrl: './calendar-content-component.html',
  styleUrl: './calendar-content-component.scss'
})
export class CalendarContentComponent implements OnInit{
  @Input() day:Date = new Date()
  ngOnInit(): void {
    
  }
}
