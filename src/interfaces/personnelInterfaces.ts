import { Absence, Conge, Retard } from "./eventInterfaces"

export interface Worker{
    id:string
    matricule:string
    fullName:string
    post: string
    contact:string
    salaire:number
    CIN:Number
    CatID:string
    documents?:File[]
    conge?:Conge[]
    retard?:Retard[]
    absence?:Absence[]
}

export interface Categorie{
    id:string
    cat:string
    Workers:Worker[]
}