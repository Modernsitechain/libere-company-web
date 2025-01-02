import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { GalleryComponent } from '@feature/gallery/gallery.component';
import { HomeComponent } from '@feature/home/home.component';
import { PriceListComponent } from '@feature/price-list/price-list.component';

const routes: Routes = [
  {
    path: 'home',
    component: HomeComponent,
  },
  {
    path: 'gallery',
    loadComponent: () => GalleryComponent
  },
  {
    path: 'price-list',
    loadComponent: () => PriceListComponent
  },
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'gallery',
  },
  {
    path: '**',
    redirectTo: 'gallery',
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
