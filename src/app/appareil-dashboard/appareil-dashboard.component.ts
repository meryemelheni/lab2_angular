import { Component, OnInit } from '@angular/core';
import { AppareilService } from '../services/appareil.service';
import { Appareil } from '../models/appareil.model';

@Component({
  selector: 'app-appareil-dashboard',
  templateUrl: './appareil-dashboard.component.html',
  styleUrl: './appareil-dashboard.component.css'
})
export class AppareilDashboardComponent implements OnInit {
  appareils: any[] = [];
  isAllBtnDisabled = true;

  constructor(private appareilService: AppareilService) { }

  ngOnInit() {
    // Option 1: Get data from local service
    this.appareils = this.appareilService.getAppareilList();

    // Option 2: Get data from backend (uncomment when backend is ready)
    // this.appareilService.getAppareils().subscribe((listAppareils) => {
    //   this.appareils = listAppareils;
    // });

    setTimeout(() => {
      this.isAllBtnDisabled = false;
    }, 4000);
  }

  onAllumer() {
    console.log('Allumer tous les appareils');
    this.appareilService.switchOnAll();
  }

  onEteindre() {
    if (confirm('Etes-vous sûr de vouloir éteindre tous vos appareils ?')) {
      this.appareilService.switchOffAll();
    }
  }
}
