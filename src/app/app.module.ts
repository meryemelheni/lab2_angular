import { NgModule } from '@angular/core';
import { BrowserModule, provideClientHydration } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { provideHttpClient } from '@angular/common/http';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { PremierComponent } from './premier/premier.component';
import { AppareilComponent } from './appareil/appareil.component';
import { WelcomeComponent } from './welcome/welcome.component';
import { AuthentifComponent } from './authentif/authentif.component';
import { ContactComponent } from './contact/contact.component';
import { AppareilDashboardComponent } from './appareil-dashboard/appareil-dashboard.component';
import { AppareilDetailComponent } from './appareil-detail/appareil-detail.component';
import { AppareilService } from './services/appareil.service';

@NgModule({
  declarations: [
    AppComponent,
    PremierComponent,
    AppareilComponent,
    WelcomeComponent,
    AuthentifComponent,
    ContactComponent,
    AppareilDashboardComponent,
    AppareilDetailComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule
  ],
  providers: [
    provideClientHydration(),
    provideHttpClient(),
    AppareilService
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
