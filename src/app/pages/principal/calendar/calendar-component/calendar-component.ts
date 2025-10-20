import { Component, OnChanges, SimpleChanges } from '@angular/core';
import { CalendarContentComponent } from "../calendar-content-component/calendar-content-component";
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-calendar-component',
  imports: [
    CalendarContentComponent, CommonModule
  ],
  templateUrl: './calendar-component.html',
  styleUrl: './calendar-component.scss'
})
export class CalendarComponent implements OnChanges{
  week_days = ['Dim','Lun','Mar','Mer','Jeu','Ven','Sam']
  months = ['Janvier','Février','Mars','Avril','Mai','Juin','Juillet','Août','Septembre','Octobre','Novembre','Décembre']
  selectedDate = new Date()
  days:Date[] = []
  currentYear = 0
  currentMonth = 0
  today = new Date()
  constructor(){
    this.currentYear = this.today.getFullYear()
    this.currentMonth = this.today.getMonth()
    this.setMonth()
  }
  ngOnChanges(changes: SimpleChanges): void {
    
  }
  getDaysInMonth(year:number, month:number){
    const days:Date[] = []

    const date = new Date(year, month, 1)

    while(date.getMonth() === month){
      days.push(new Date(date))
      date.setDate(date.getDate() + 1)
    }
    const firstDayOfMonth = new Date(year, month, 1);
    const dayOfWeek = firstDayOfMonth.getDay(); 
    // 0 = dimanche, 1 = lundi, etc.

    // --- 3. Ajouter les jours manquants avant pour commencer par dimanche
    if (dayOfWeek !== 0) {
      for (let i = 1; i <= dayOfWeek; i++) {
        const d = new Date(firstDayOfMonth);
        d.setDate(firstDayOfMonth.getDate() - i);
        days.unshift(d); // ajouter au début
      }
    }

    const lastDayOfMonth = new Date(days[days.length - 1])
    const lastDayOfWeek = lastDayOfMonth.getDay()
    const diff = 6 - lastDayOfWeek
    console.log(lastDayOfMonth)
    if (lastDayOfWeek !==6) {
      for(let i = 1; i<=diff; i++){
        const d = new Date(lastDayOfMonth)
        d.setDate(lastDayOfMonth.getDate() + i)
        days.push(d)
      }
    }

    return days;
  }
  setMonth(){
    this.days = this.getDaysInMonth(this.currentYear, this.currentMonth)
  }
  navigateInMonth(offset:number){
    const nexD = new Date(this.currentYear, this.currentMonth + offset)
    this.currentYear = nexD.getFullYear()
    this.currentMonth = nexD.getMonth()
    this.setMonth()
    console.log(this.currentYear+' '+this.currentMonth)
    // console.log(nexD)
  }
  selectDate(date:Date){
    this.selectedDate = date
  }
  
  checkToday(date: Date): boolean {
    return (
      this.today.getFullYear() === date.getFullYear() &&
      this.today.getMonth() === date.getMonth() &&
      this.today.getDate() === date.getDate()
    );
  }
  isSelected(date:Date){
    return (
      this.selectedDate.getFullYear() === date.getFullYear() &&
      this.selectedDate.getMonth() === date.getMonth() &&
      this.selectedDate.getDate() === date.getDate()
    )
  }
}
