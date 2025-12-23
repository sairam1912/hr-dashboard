import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { AppRoutingModule } from './app-routing.module';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { SideNavComponent } from './components/global/side-nav/side-nav.component';
import { TopNavComponent } from './components/global/top-nav/top-nav.component';
import { FooterComponent } from './components/global/footer/footer.component';
import { SummaryStatsComponent } from './components/summary-stats/summary-stats.component';
import { RecentActivityComponent } from './components/recent-activity/recent-activity.component';

@NgModule({
  declarations: [
    AppComponent,
    DashboardComponent,
    SideNavComponent,
    TopNavComponent,
    FooterComponent,
    SummaryStatsComponent,
    RecentActivityComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
