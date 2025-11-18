import { GifService } from './../../../services/gif.service';
import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

interface MenuOption {
  icon: string;
  label: string;
  sublabel: string;
  route: string;
}

@Component({
  selector: 'gifs-side-menu-options',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './gifs-side-menu-options.component.html',
})

export class GifsSideMenuOptionsComponent {
  GifService = inject(GifService);

  public menuOptions: MenuOption[] = [
    {
      icon: 'fa-solid fa-chart-simple',
      label: 'Trending',
      sublabel: 'Popular GIFs',
      route: '/dashboard/trending',
    },
    {
      icon: 'fa-solid fa-magnifying-glass',
      label: 'Search',
      sublabel: 'Find your favorite GIFs',
      route: '/dashboard/search',
    },
  ];
 }
