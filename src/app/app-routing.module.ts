import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './core/pages/home/home.component';
import { ResourceComponent } from './core/pages/resource/resource.component';
import { PlanningComponent } from './core/pages/planning/planning.component';
import { GrapComponent } from './core/pages/grap/grap.component';
import { AnalyticsComponent } from './core/pages/analytics/analytics.component';

const routes: Routes = [
  {path:'',redirectTo:'home',pathMatch:'full'},
  { path: 'home', component: HomeComponent },
  { path: 'Resource', component: ResourceComponent},
  { path: 'planning', component: PlanningComponent},
  { path: 'grap', component: GrapComponent},
  { path: 'Analytics', component: AnalyticsComponent},
];
@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
