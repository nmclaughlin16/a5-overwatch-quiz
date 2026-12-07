import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, from, of } from 'rxjs';
import { map, mergeMap, switchMap, tap, toArray, shareReplay } from 'rxjs/operators';

//For details which return multiple pieces of data
export interface NamedItem {
    name: string;
    icon: string;
}

export interface HeroDetail { 
    key: string;
    name: string;
    portrait: string;
    role: string;
    location: string;
    age: number;
    hitpoints: {health: number; shield: number; armor: number; total: number};
    abilities: NamedItem[];
    perks: { major: NamedItem[]; minor: NamedItem[] };
}

const CACHE_KEY = 'overwatch-quiz-heroes-v1';

@Injectable({ providedIn: 'root' })
export class Hero{
    private http = inject(HttpClient);
    private baseUrl = 'https://overfast-api.tekrop.fr';
    private allHeroes$?: Observable<HeroDetail[]>

    getHeroes(): Observable<any[]> { 
        return this.http.get<any[]>(`${this.baseUrl}/heroes`)
    }

    loadAllDetails(): Observable<HeroDetail[]> { 
        if(!this.allHeroes$) { 
            const cached = this.readCache();
            this.allHeroes$ = cached
                ? of(cached)
                : this.fetchAll().pipe(tap((heroes) => this.writeCache(heroes)));
            this.allHeroes$ = this.allHeroes$.pipe(shareReplay(1));
        }
        return this.allHeroes$;
    }

    private fetchAll(): Observable<HeroDetail[]> {
    return this.getHeroes().pipe(
      switchMap((list) =>
        from(list).pipe(
          mergeMap(
            (h) =>
              this.http
                .get<any>(`${this.baseUrl}/heroes/${h.key}`)
                .pipe(map((d) => this.slim(h.key, d))),
            4 //limit is 40 per second  
          ),
          toArray()
        )
      )
    );
  }

  //Keep only neccessary fields
  private slim(key: string, d: any): HeroDetail { 
    const pick = (arr: any[] | undefined): NamedItem[] =>
    (arr ?? []).map((x) => ({ name: x.name, icon: x.icon }));
    return { 
        key,
        name: d.name,
        portrait: d.portrait,
        role: d.role,
        location: d.location,
        age: typeof d.age === 'number' ? d.age: null,
        hitpoints: d.hitpoints,
        abilities: pick(d.abilities),
        perks: { major: pick(d.perks?.major), minor: pick(d.perks?.minor)},
    };
  }

  private readCache(): HeroDetail[] | null {
    try {
      const raw = localStorage.getItem(CACHE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  }

  private writeCache(heroes: HeroDetail[]): void {
    try {
      localStorage.setItem(CACHE_KEY, JSON.stringify(heroes));
    } catch {
    }
  }
}
