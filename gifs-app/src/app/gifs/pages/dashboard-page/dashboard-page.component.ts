import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { GifsSideMenuMainComponent } from "../../components/gifs-side-menu-main/gifs-side-menu-main.component";

@Component({
  selector: 'app-dashboard-page',
  standalone: true,
  imports: [RouterOutlet, GifsSideMenuMainComponent],
  templateUrl: './dashboard-page.component.html'
})
export default class DashboardPageComponent { }
