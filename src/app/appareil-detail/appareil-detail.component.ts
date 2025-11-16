import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { AppareilService } from '../services/appareil.service';

@Component({
  selector: 'app-appareil-detail',
  templateUrl: './appareil-detail.component.html',
  styleUrl: './appareil-detail.component.css'
})
export class AppareilDetailComponent implements OnInit {
  appareil: any;

  constructor(
    private route: ActivatedRoute,
    private appareilService: AppareilService
  ) { }

  ngOnInit() {
    const id = +this.route.snapshot.params['id'];
    this.appareil = this.appareilService.getAppareilById(id);
  }
}
