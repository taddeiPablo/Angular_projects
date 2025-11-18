import { Component, inject, signal } from '@angular/core';
import { GifService } from '../../services/gif.service';
import { GifsListComponent } from "../../components/gifs-trending/gifs-list/gifs-list.component";
import { Gif } from '../../interfaces/gif.interface';

@Component({
  selector: 'app-search-page.component',
  imports: [GifsListComponent],
  templateUrl: './search-page.component.html',
})
export default class SearchPageComponent {
  public gifService = inject(GifService);
  gifs = signal<Gif[]>([]);

  OnSearch(query: string){
    this.gifService.searchGifs(query).subscribe((resp) => {
      this.gifs.set(resp);
    });
  }
}
