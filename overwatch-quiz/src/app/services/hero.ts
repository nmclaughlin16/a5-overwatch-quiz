import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';


//Gets the list of heroes
@Injectable({ providedIn: 'root' })
export class Hero{
    private http = inject(HttpClient);
    private baseUrl = 'https://overfast-api.tekrop.fr';

    getHeroes(): Observable<any[]> { 
        return this.http.get<any[]>(`${this.baseUrl}/heroes`)
    }
    getAna(): Observable<any[]> {
        return this.http.get<any[]>(`${this.baseUrl}/heroes/ana`)
    }
}
