import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { LiaisonBack } from '../../../../services/liaisonBack/liaison-back';
import { Categorie } from '../../../../../interfaces/personnelInterfaces';
import { ConstantPool } from '@angular/compiler';

@Component({
  selector: 'app-add-worker',
  imports: [
    ReactiveFormsModule
  ],
  templateUrl: './add-worker.html',
  styleUrl: './add-worker.scss'
})
export class AddWorker implements OnInit{
  cat:Categorie[] = []
  @Output() event = new EventEmitter<string>()
  workerForm:FormGroup
  constructor(
    private fB:FormBuilder,
    private lB:LiaisonBack
  ){
    this.workerForm = this.fB.group({
      matricule:'',
      fullName:'',
      post:'',
      contact:'',
      salaire:'',
      CIN:'',
      catId:''
    })
    // this.lB.getCat().subscribe(
    //   data => {
    //     this.cat = data
    //   }
    // )
    this.lB.getCat().subscribe(
      element => {
        this.cat = element
      }
    )
  }

  ngOnInit(): void {
    
  }

  validateForm(){
    const matricule = this.workerForm.get('matricule')?.value
    const fullName = this.workerForm.get('fullName')?.value
    const post = this.workerForm.get('post')?.value
    const contact = this.workerForm.get('contact')?.value
    const salaire = this.workerForm.get('salaire')?.value
    const CIN = this.workerForm.get('CIN')?.value
    const catId = this.workerForm.get('catId')?.value
    if (matricule&&fullName&&post&&contact&&salaire&&CIN&&catId) {

      this.lB.subWorker(matricule,fullName,post,contact,salaire,CIN,catId).then(data => data.subscribe(
        element => this.event.emit('new')
      ))
      // console.log(this.workerForm.value)
    }
  }
}
