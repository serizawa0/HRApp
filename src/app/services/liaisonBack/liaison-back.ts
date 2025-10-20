import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Adresses } from '../adresses/adresses';
import { Categorie, Worker } from '../../../interfaces/personnelInterfaces';

@Injectable({
  providedIn: 'root'
})
export class LiaisonBack {
  URL:string
  constructor(
    private http:HttpClient,
    private addresses:Adresses,
  ){
    this.URL = this.addresses.URL
  }

  getWorkers(){
    return this.http.get<Worker[]>(this.URL+'workers')
  }
  getCatWithChildren(){
    return this.http.get<Categorie[]>(this.URL+'catWIthWorkers')
  }

  async subWorker(matricule:string, fullName:string, post:string, contact:string, salaire:number, CIN:number, catId:string){
    const data = {
      matricule:matricule,
      fullName:fullName,
      post:post,
      contact:contact,
      salaire:salaire,
      CIN:CIN,
      catId:catId
    }
    return this.http.post(this.URL+'subWorker', data)
  }

  async editWorker(id:string, matricule:string, fullName:string, post:string, contact:string, salaire:number){
    const data = {
      id:id,
      matricule:matricule,
      fullName:fullName,
      post:post,
      contact:contact,
      salaire:salaire
    }
    return this.http.post<Worker>(this.URL+'editWorker', data)
  }

  getCat(){
    return this.http.get<Categorie[]>(this.URL+'workerCat')
  }
}
