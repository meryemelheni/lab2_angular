import { Component, Input } from '@angular/core';
import { AppareilService } from '../services/appareil.service';

@Component({
  selector: 'app-appareil',
  templateUrl: './appareil.component.html',
  styleUrl: './appareil.component.css'
})
export class AppareilComponent {
  @Input() appareilName!: string;
  @Input() appareilStatus!: string;
  @Input() index!: number;
  @Input() id!: number;

  constructor(private appareilService: AppareilService) { }

  getStatus() {
    return this.appareilStatus;
  }

  getColor() {
    if (this.appareilStatus === 'Allumé') {
      return 'green';
    } else {
      return 'red';
    }
  }

  onSwitch() {
    if (this.appareilStatus === 'Allumé') {
      this.appareilService.switchOffOne(this.index);
    } else {
      this.appareilService.switchOnOne(this.index);
    }
  }
}
