import { Routes } from '@angular/router';
import { AjoutProduitComponent } from './ajout-produit/ajout-produit.component';
import { GestionProduitsComponent } from './gestion-produits/gestion-produits.component';

export const routes: Routes = [
  { path: 'ajout-produit', component: AjoutProduitComponent },
  { path: 'gestion-produits', component: GestionProduitsComponent },
  { path: '', redirectTo: '/gestion-produits', pathMatch: 'full' }
];