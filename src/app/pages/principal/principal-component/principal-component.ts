import { Component } from '@angular/core';
import { SidebarComponent } from '../../sidebar/sidebar-component/sidebar-component';
import { Router, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-principal-component',
  imports: [
    SidebarComponent, RouterOutlet
  ],
  templateUrl: './principal-component.html',
  styleUrl: './principal-component.scss'
})
export class PrincipalComponent {
  constructor(
    private router:Router
  ){}
  navigate(dest:string){
    this.router.navigate([dest])
  }
}
