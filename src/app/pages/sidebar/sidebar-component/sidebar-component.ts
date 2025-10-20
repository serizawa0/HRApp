import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Output } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-sidebar-component',
  imports: [
    CommonModule
  ],
  templateUrl: './sidebar-component.html',
  styleUrl: './sidebar-component.scss'
})
export class SidebarComponent {
  currentURL = ''
  @Output() navigation = new EventEmitter<string>()
  constructor(
    private router:Router
  ){
    this.router.events.subscribe(() => {
      this.currentURL = this.router.url
    })
  }
  navigate(dest:string){
    this.navigation.emit(dest)
  }
  testActive(dest:string){
    (this.currentURL===dest)?true:false
  }
}
