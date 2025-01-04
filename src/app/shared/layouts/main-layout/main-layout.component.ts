import { NgOptimizedImage } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  HostListener,
  inject,
  signal
} from '@angular/core';
import { Router } from '@angular/router';
import { MenuInterface } from '@core/interfaces';
import { DialogService } from '@core/services';
import { TranslateModule } from '@ngx-translate/core';
import { FooterComponent, IconComponent, LabelComponent } from '@shared/components';
import { BeforePricelistFormComponent } from '@shared/components/before-pricelist-form/before-pricelist-form.component';

@Component({
  selector: 'app-main-layout',
  standalone: true,
  imports: [TranslateModule, IconComponent, FooterComponent, NgOptimizedImage, LabelComponent],
  templateUrl: './main-layout.component.html',
  styleUrl: './main-layout.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class MainLayoutComponent {
  private router = inject(Router);
  private dialogService = inject(DialogService);

  public isButtonHide = signal<boolean>(false);

  public menus: MenuInterface[] = [
    {
      label: 'text.menu.special-offer',
      url: '/special-offer'
    },
    {
      label: 'text.menu.home',
      url: '/home'
    },
    {
      label: 'text.menu.gallery',
      url: '/gallery'
    },
    {
      label: 'text.menu.price-list',
      url: '/price-list'
    },
    {
      label: 'text.menu.faq',
      url: '/faq'
    },
    {
      label: 'text.menu.about-us',
      url: '/about-us'
    }
  ];

  public showNavbar = signal<boolean>(true);
  private prevScrollPos = window.scrollY;
  private hideThreshold = 70;

  @HostListener('window:scroll', [])
  onScroll() {
    const currentScrollPos = window.scrollY;

    if (currentScrollPos <= this.hideThreshold) {
      this.showNavbar.set(true);
    } else {
      if (this.prevScrollPos > currentScrollPos) {
        this.showNavbar.set(true);
      } else {
        this.showNavbar.set(false);
      }
    }
    this.prevScrollPos = currentScrollPos;
  }

  public isMenuOpen = signal<boolean>(false);

  public toggleMenu() {
    this.isMenuOpen.set(!this.isMenuOpen());
  }

  public isChoosedPage(): string {
    const path = this.router.url;
    const lastSegment = '/' + path.split('/').pop();
    return lastSegment;
  }

  public getPricelist(){
    this.dialogService
      .open(BeforePricelistFormComponent, undefined,false, true)
      .subscribe((confirmed) => {
        if (confirmed) {
        }
      });
  }

  public closeGetPriceList(){
    this.isButtonHide.set(!this.isButtonHide())
  }
}
