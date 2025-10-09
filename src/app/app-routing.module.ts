import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ComingSoonComponent } from '@feature/coming-soon/coming-soon.component';
import { DetailComponent } from '@feature/detail/detail.component';
import { GalleryComponent } from '@feature/gallery/gallery.component';
import { HomeComponent } from '@feature/home/home.component';
import { PriceListComponent } from '@feature/price-list/price-list.component';

const routes: Routes = [
  {
    path: 'coming-soon',
    component: ComingSoonComponent,
  },
  // {
  //   path: 'home',
  //   component: HomeComponent,
  // },
  // {
  //   path: 'gallery',
  //   loadComponent: () => GalleryComponent
  // },
  // {
  //   path: 'detail/:id',
  //   loadComponent: () => DetailComponent
  // },
  // {
  //   path: 'price-list',
  //   loadComponent: () => PriceListComponent
  // },
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'coming-soon',
  },
  {
    path: '**',
    redirectTo: 'coming-soon',
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
