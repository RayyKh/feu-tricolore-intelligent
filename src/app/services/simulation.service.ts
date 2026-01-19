import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { interval, switchMap } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class SimulationService {
  apiUrl = 'http://127.0.0.1:8000';

  constructor(private http: HttpClient) {}

  start() {
    return this.http.post(`${this.apiUrl}/start`, {});
  }

  stop() {
    return this.http.post(`${this.apiUrl}/stop`, {});
  }

  getEtat() {
    return this.http.get<any>(`${this.apiUrl}/etat`);
  }

  autoRefresh() {
    return interval(1000).pipe(
      switchMap(() => this.getEtat())
    );
  }

  loadScenario(scenario: string) {
    return this.http.post(`${this.apiUrl}/scenario`, { scenario });
  }
}