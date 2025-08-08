import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HttpClientModule } from '@angular/common/http';
import { SharedModule } from './shared/shared.module';
import { CreateUserComponent } from './core/components/create-user/create-user.component';
import { CreateContactComponent } from './core/components/create-contact/create-contact.component';
import { CreateSiteComponent } from './core/components/create-site/create-site.component';
import { CreateProductComponent } from './core/components/create-product/create-product.component';
import { HomeComponent } from './core/pages/home/home.component';
import { GrapComponent } from './core/pages/grap/grap.component';
import { AnalyticsComponent } from './core/pages/analytics/analytics.component';
import { PlanningComponent } from './core/pages/planning/planning.component';
import { ResourceComponent } from './core/pages/resource/resource.component';

@NgModule({
  declarations: [
    AppComponent,
    HomeComponent,
    GrapComponent,
    AnalyticsComponent,
    PlanningComponent,
    ResourceComponent,
    CreateUserComponent,
    CreateContactComponent,
    CreateSiteComponent,
    CreateProductComponent
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    AppRoutingModule,
    HttpClientModule,
    SharedModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
