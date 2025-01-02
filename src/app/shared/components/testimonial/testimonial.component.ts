import { NgOptimizedImage } from '@angular/common';
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';

interface TestimonialInterface {
  imageSource: string;
  name: string;
  title: string;
  message: string;
}
@Component({
  selector: 'app-testimonial',
  standalone: true,
  imports: [TranslateModule, NgOptimizedImage],
  templateUrl: './testimonial.component.html',
  styleUrl: './testimonial.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class TestimonialComponent {
  public testimonials: TestimonialInterface[] = [
    {
      imageSource: 'assets/images/people/alea.jpg',
      name: 'alea patronus',
      title: 'Mahasiswa UPI',
      message:
        'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Molestias aspernatur similique et?'
    },
    {
      imageSource: 'assets/images/people/jamal.jpg',
      name: 'jamal alkhaf',
      title: 'Family',
      message: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Sunt pariatur, tempore nesciunt quis voluptatibus suscipit voluptate unde fugiat ad dolores!'
    },
    {
      imageSource: 'assets/images/people/eva.jpg',
      name: 'eva liana',
      title: 'Personal',
      message: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Quas obcaecati, nisi aliquid veniam voluptas assumenda.'
    }
  ];
}
