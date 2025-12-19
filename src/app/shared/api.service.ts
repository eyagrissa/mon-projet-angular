import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map } from 'rxjs';
import { Produit } from './produit.model';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  
  constructor(private http: HttpClient) { }

  postProduit(data: Produit) {
    return this.http.post<any>("http://localhost:3000/produits", data).pipe(map((res: any) => {
      return res;
    }))
  }

  getAllProduits() {
    return this.http.get<any>("http://localhost:3000/produits").pipe(map(res => <any>res));
  }

  deleteProduit(id: string) {
    return this.http.delete<any>("http://localhost:3000/produits/" + id)
      .pipe(map((res: any) => {
        return res;
      }))
  }

  updateProduit(data: Produit, id: string) {
    return this.http.put<any>("http://localhost:3000/produits/" + id, data)
      .pipe(map((res: any) => {
        return res;
      }))
  }
}