import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ApiService } from '../shared/api.service';
import { Produit } from '../shared/produit.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-gestion-produits',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule, FormsModule],
  templateUrl: './gestion-produits.component.html',
  styleUrl: './gestion-produits.component.css'
})
export class GestionProduitsComponent implements OnInit {
  formValue !: FormGroup;
  produitModelObj: Produit = new Produit();
  produitData !: any;
  currentMaxId: number = 0;
  filteredProduitData: any[] = [];
  searchTerm: string = '';
  showAddButton: boolean = true;

  constructor(private formbuilder: FormBuilder, private api: ApiService) { }

  ngOnInit(): void {
    this.formValue = this.formbuilder.group({
      name: [''],
      description: [''],
      price: [''],
      currency: ['TND'],
      stock: [''],
      category: [''],
      images: [''],
      brand: [''],
      rating: ['']
    })
    this.getAllProduits();
  }

  postProduitDetails() {
    this.produitModelObj.name = this.formValue.value.name;
    this.produitModelObj.description = this.formValue.value.description;
    this.produitModelObj.price = this.formValue.value.price;
    this.produitModelObj.currency = this.formValue.value.currency;
    this.produitModelObj.stock = this.formValue.value.stock;
    this.produitModelObj.category = this.formValue.value.category;
    this.produitModelObj.images = [this.formValue.value.images];
    this.produitModelObj.brand = this.formValue.value.brand;
    this.produitModelObj.rating = this.formValue.value.rating;
    
    this.produitModelObj.id = (++this.currentMaxId).toString();
    
    this.api.postProduit(this.produitModelObj).subscribe(res => {
      console.log(res);
      alert("Produit ajouté avec succès! 💄")
      this.formValue.reset();
      this.getAllProduits();
      this.showAddButton = true;
    }, err => {
      alert("Erreur lors de l'ajout");
    })
  }

  getAllProduits() {
    this.api.getAllProduits().subscribe(res => { 
      this.produitData = res.reverse();
      this.filteredProduitData = [...this.produitData];
      if(this.produitData.length > 0) {
        this.currentMaxId = Math.max(...this.produitData.map((p: any) => parseInt(p.id)));
      }
    })
  }

  deleteProduit(row: any) {
    if(confirm('Êtes-vous sûr de vouloir supprimer ce produit? 🗑️')) {
      this.api.deleteProduit(row.id)
        .subscribe(res => {
          alert("Produit supprimé ✓");
          this.getAllProduits();
        })
    }
  }

  onEdit(row: any) {
    this.showAddButton = false;
    this.produitModelObj.id = row.id;
    this.formValue.controls['name'].setValue(row.name);
    this.formValue.controls['description'].setValue(row.description);
    this.formValue.controls['price'].setValue(row.price);
    this.formValue.controls['currency'].setValue(row.currency);
    this.formValue.controls['stock'].setValue(row.stock);
    this.formValue.controls['category'].setValue(row.category);
    this.formValue.controls['images'].setValue(row.images && row.images.length > 0 ? row.images[0] : '');
    this.formValue.controls['brand'].setValue(row.brand);
    this.formValue.controls['rating'].setValue(row.rating);
  }

  updateProduitDetails() {
    this.produitModelObj.name = this.formValue.value.name;
    this.produitModelObj.description = this.formValue.value.description;
    this.produitModelObj.price = this.formValue.value.price;
    this.produitModelObj.currency = this.formValue.value.currency;
    this.produitModelObj.stock = this.formValue.value.stock;
    this.produitModelObj.category = this.formValue.value.category;
    this.produitModelObj.images = [this.formValue.value.images];
    this.produitModelObj.brand = this.formValue.value.brand;
    this.produitModelObj.rating = this.formValue.value.rating;
    
    this.api.updateProduit(this.produitModelObj, this.produitModelObj.id)
      .subscribe(res => {
        alert("Produit modifié avec succès! ✨");
        this.getAllProduits();
        this.showAddButton = true;
        this.formValue.reset();
      })
  }

  filterProduits() {
    const term = this.searchTerm.toLowerCase();
    this.filteredProduitData = this.produitData.filter((produit: any) => {
      return (
        (produit.name && produit.name.toLowerCase().includes(term)) ||
        (produit.category && produit.category.toLowerCase().includes(term)) ||
        (produit.brand && produit.brand.toLowerCase().includes(term))
      );
    });
  }

  clickAddProduit() {
    this.formValue.reset();
    this.showAddButton = true;
  }
}