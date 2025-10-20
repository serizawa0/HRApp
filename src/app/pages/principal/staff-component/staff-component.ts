import { ChangeDetectorRef, Component, OnChanges, OnInit, SimpleChanges } from '@angular/core';
import { LiaisonBack } from '../../../services/liaisonBack/liaison-back';
import { Categorie, Worker } from '../../../../interfaces/personnelInterfaces';
import { Overlay, OverlayRef } from '@angular/cdk/overlay';
import { ComponentPortal } from '@angular/cdk/portal';
import { AddWorker } from '../../../popups/forms/addWorker/add-worker/add-worker';
import { N } from '@angular/cdk/keycodes';
import { WorkerDetail } from "./workerDetail/worker-detail/worker-detail";
import { log } from 'node:console';

@Component({
  selector: 'app-staff-component',
  imports: [WorkerDetail],
  templateUrl: './staff-component.html',
  styleUrl: './staff-component.scss'
})
export class StaffComponent implements OnInit{
  fullList:Categorie[]
  detailWorker:Worker|null = null
  private overlayRef:OverlayRef|null = null
  workers:Worker[]
  constructor(
    private liaison:LiaisonBack,
    private overlay:Overlay,
    private cdr:ChangeDetectorRef
  ){
    this.fullList = []
    this.workers = []
    this.getWorkers()
    this.getFullList()
  }
  ngOnInit(): void {
  }
  getWorkers(){
    this.liaison.getWorkers().subscribe(
      data => {
        console.log('GET terminée')
        this.workers = data
        this.detailWorker = null
      }
    )
  }
  getFullList(){
    this.liaison.getCatWithChildren().subscribe(
      data => {
        this.fullList = data
      }
    )
  }
  openAddWorker(){
    if (!this.overlayRef) {
      this.overlayRef = this.overlay.create({
        hasBackdrop:true,
        backdropClass:'dark-backdrop',
        positionStrategy:this.overlay.position()
          .global()
          .centerHorizontally()
          .centerVertically()
      })

      this.overlayRef.backdropClick().subscribe(() => this.closeAddWorker())

      const portal = new ComponentPortal(AddWorker)
      const componentRef = this.overlayRef.attach(portal)
      componentRef.instance.event.subscribe(
        data => {
          this.getWorkers()
          this.getFullList()
          this.closeAddWorker()
        }
      )
    }
  }
  closeAddWorker(){
    this.overlayRef?.dispose()
    this.overlayRef = null
  }
  openDetails(worker:Worker){
    this.detailWorker = worker
  }
} 
