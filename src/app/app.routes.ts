import { Routes } from '@angular/router';
import { LandingComponent } from './feature/landing/landing.component';
import { UploadComponent } from './feature/upload/upload.component';

export const routes: Routes = [
    {path: '', redirectTo: 'home', pathMatch: 'full'},
    {path:'home',component:LandingComponent},
    {path: 'upload', component:UploadComponent},
];
