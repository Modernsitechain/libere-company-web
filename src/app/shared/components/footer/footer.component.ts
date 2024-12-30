import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MenuInterface } from '@core/interfaces';
import { TranslateModule } from '@ngx-translate/core';
import { IconComponent } from '../icon/icon.component';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [TranslateModule, IconComponent],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class FooterComponent {
  public menus: MenuInterface[] = [
    {
      label: 'text.menu.home',
      url: '/home',
      subMenu: [
        {
          label: 'text.menu.gallery',
          url: '/gallery'
        },
        {
          label: 'text.menu.price-list',
          url: '/price-list'
        },
        {
          label: 'text.menu.special-offer',
          url: '/special-offer'
        },
        {
          label: 'text.menu.faq',
          url: '/faq'
        },
        {
          label: 'text.menu.about-us',
          url: '/about-us'
        }
      ]
    },
    {
      label: 'text.menu.services',
      url: '',
      subMenu: [
        {
          label: 'text.wedding',
          url: '/gallery/wedding'
        },
        {
          label: 'text.birthday',
          url: '/gallery/birthday'
        },
        {
          label: 'text.graduation',
          url: '/gallery/graduation'
        },
        {
          label: 'text.family',
          url: '/gallery/family'
        },
      ]
    },
    {
      label: 'text.menu.social-media',
      url: '',
      subMenu: [
        {
          label: 'Instagram',
          url: '#'
        },
        {
          label: 'Whatsapp',
          url: '#'
        },
        {
          label: 'Telegram',
          url: '#'
        }
      ]
    }
  ];
}
