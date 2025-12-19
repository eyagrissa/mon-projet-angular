import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, map } from 'rxjs';
import { Produit } from './produit.model';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  
  constructor(private http: HttpClient) { }

  postProduit(data: Produit): Observable<Produit> {
    return this.http.post<Produit>("http://localhost:3000/produits", data).pipe(
      map((res: Produit) => res)
    );
  }

  getAllProduits(): Observable<Produit[]> {
    return this.http.get<Produit[]>("http://localhost:3000/produits").pipe(
      map(res => res as Produit[])
    );
  }

  deleteProduit(id: string): Observable<any> {
    return this.http.delete<any>("http://localhost:3000/produits/" + id).pipe(
      map((res: any) => res)
    );
  }

  updateProduit(data: Produit, id: string): Observable<Produit> {
    return this.http.put<Produit>("http://localhost:3000/produits/" + id, data).pipe(
      map((res: Produit) => res)
    );
  }
}