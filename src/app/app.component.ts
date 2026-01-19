import { Component, OnInit } from '@angular/core';
import { SimulationService } from './services/simulation.service';
import { TrafficLightComponent } from './components/traffic-light/traffic-light.component';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    TrafficLightComponent,
    MatButtonModule,
    MatCardModule
  ],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
  etat: any;

  carEmojis: string[] = ['🚗', '🚙', '🛻'];
  pedEmojis: string[] = ['🚶‍♂️', '🚶‍♀️', '🧑‍🦯', '👩‍🦯'];

  // Piétons qui marchent sur les trottoirs (pas de traversée de rue)
  pedestriansSidewalkNorth: number[] = [];   // sur trottoir nord (marche horizontal)
  pedestriansSidewalkEast: number[] = [];    // sur trottoir est (marche vertical)

  soundEnabled = false;
  private audio = new Audio('https://freesound.org/data/previews/276/276663_5123853-lq.mp3');

  constructor(private sim: SimulationService) {}

  ngOnInit() {
    this.sim.autoRefresh().subscribe(data => {
      if (this.soundEnabled && this.etat && data.feux?.['Nord-Sud']?.couleur !== this.etat.feux?.['Nord-Sud']?.couleur) {
        this.audio.play().catch(() => {});
      }
      this.etat = data;

      // Réinitialisation
      this.pedestriansSidewalkNorth = [];
      this.pedestriansSidewalkEast = [];

      // Piétons sur trottoir nord (quand Nord-Sud rouge → plus de voitures NS)
      if (this.etat?.feux?.['Nord-Sud']?.couleur === 'Rouge' && Math.random() < 0.45) {
        const count = Math.floor(Math.random() * 4); // 0 à 3 piétons
        if (count > 0) {
          this.pedestriansSidewalkNorth = Array(count).fill(0);
        }
      }

      // Piétons sur trottoir est (quand Est-Ouest rouge → plus de voitures EO)
      if (this.etat?.feux?.['Est-Ouest']?.couleur === 'Rouge' && Math.random() < 0.45) {
        const count = Math.floor(Math.random() * 4);
        if (count > 0) {
          this.pedestriansSidewalkEast = Array(count).fill(0);
        }
      }
    });
  }

  start() { this.sim.start().subscribe(); }
  stop() { this.sim.stop().subscribe(); }
  loadScenario(scenario: string) { this.sim.loadScenario(scenario).subscribe(); }
  toggleSound() { this.soundEnabled = !this.soundEnabled; }

  arrayFromNumber(n: number): number[] {
    return Array.from({ length: n }, (_, i) => i);
  }
}