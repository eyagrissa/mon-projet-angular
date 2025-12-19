import { Produit } from './../shared/produit.model';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { ApiService } from '../shared/api.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-ajout-produit',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    CommonModule],
  templateUrl: './ajout-produit.component.html',
  styleUrl: './ajout-produit.component.css'
})
export class AjoutProduitComponent implements OnInit {
gameForm!: FormGroup; 
  produitModelObj :Produit=new Produit();
  employeeData!:any;

  constructor(private formBuilder: FormBuilder, private api: ApiService) { }

  ngOnInit(): void {
    this.gameForm = this.formBuilder.group({
      name: "",
      description: "",
      price: 0,
      currency: "",
      stock: 0,
      category: "",
      images: ""
    });
  }

  postGameDetails() {
  this.api.getAllProduits().subscribe(games => {
    let maxId = 0;
    if (games && games.length > 0) {
      maxId = Math.max(...games.map((g: any) => Number(g.id)));
    }

    this.produitModelObj.id = String(maxId + 1); 

    this.produitModelObj.name = this.gameForm.value.name;
    this.produitModelObj.description = this.gameForm.value.description;
    this.produitModelObj.price = Number(this.gameForm.value.price);
    this.produitModelObj.currency = this.gameForm.value.currency;
    this.produitModelObj.stock = Number(this.gameForm.value.stock);
    this.produitModelObj.category = this.gameForm.value.category;
    this.produitModelObj.images = this.gameForm.value.images ? [this.gameForm.value.images] : [];

    this.api.postProduit(this.produitModelObj).subscribe(res => {
      console.log(res);
      alert("Produit ajouté avec succès! 💄");
      this.gameForm.reset();
    }, err => {
      alert("Erreur lors de l'ajout");
    });
  });
}}