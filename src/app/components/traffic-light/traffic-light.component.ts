import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-traffic-light',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="traffic-box" [style.transform]="'rotate(' + rotation + 'deg)'">
      <div class="light red"   [class.active]="color === 'Rouge'"></div>
      <div class="light orange"[class.active]="color === 'Orange'"></div>
      <div class="light green" [class.active]="color === 'Vert'"></div>
    </div>
  `,
  styleUrls: ['./traffic-light.component.css']
})
export class TrafficLightComponent {
  @Input() color!: string;
  @Input() rotation: number = 0;
}