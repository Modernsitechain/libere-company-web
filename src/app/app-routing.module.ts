import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DetailComponent } from '@feature/detail/detail.component';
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
    path: 'detail/:id',
    loadComponent: () => DetailComponent
  },
  {
    path: 'price-list',
    loadComponent: () => PriceListComponent
  },
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'home',
  },
  {
    path: '**',
    redirectTo: 'home',
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
