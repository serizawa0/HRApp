import { Component, EventEmitter, Input, OnChanges, Output, output, SimpleChanges } from '@angular/core';
import { Worker } from '../../../../../../interfaces/personnelInterfaces';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { LiaisonBack } from '../../../../../services/liaisonBack/liaison-back';

@Component({
  selector: 'app-worker-detail',
  imports: [
    ReactiveFormsModule
  ],
  templateUrl: './worker-detail.html',
  styleUrl: './worker-detail.scss'
})
export class WorkerDetail implements OnChanges{
  editState = false
  editWorkerForm:FormGroup
  @Input() worker!:Worker
  @Output() changement = new EventEmitter<string>()
  constructor(
    private fB:FormBuilder,
    private liaison:LiaisonBack
  ){
    this.editWorkerForm = this.fB.group({
      matricule:'',
      fullName:'',
    })
  }
  ngOnChanges(changes: SimpleChanges): void {
    if (changes['worker']) {
      this.editWorkerForm = this.fB.group({
        matricule:this.worker.matricule,
        fullName:this.worker.fullName,
        contact:this.worker.contact,
        post:this.worker.post,
        salaire:this.worker.salaire
      })
      this.editState= false
    }
  }
  toggleEdit(){
    this.editState = !this.editState
  }
  validateEdit(){
    const matricule = this.editWorkerForm.get('matricule')?.value
    const fullName = this.editWorkerForm.get('fullName')?.value
    const post = this.editWorkerForm.get('post')?.value
    const salaire = this.editWorkerForm.get('salaire')?.value
    const contact = this.editWorkerForm.get('contact')?.value
    if (matricule&&fullName&&post&&salaire&&contact) {
      this.liaison.editWorker(this.worker.id, matricule, fullName, post, contact, salaire).then( data => data.subscribe(
        element => {
          this.changement.emit('changes')
        }
      ) )
    }
  }
}
