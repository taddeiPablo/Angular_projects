import { GifService } from './../../services/gif.service';
import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { map } from 'rxjs';
import { GifsListComponent } from "../../components/gifs-trending/gifs-list/gifs-list.component";

@Component({
  selector: 'app-gif-history-page.component',
  imports: [GifsListComponent],
  templateUrl: './gif-history-page.component.html'
})
export default class GifHistoryPageComponent {
  GifService = inject(GifService);

  query = toSignal(
    inject(ActivatedRoute).params.pipe(
      map((params) => params["query"] ?? 'no query')
    )
  );

  gifsByKey = computed(() => this.GifService.getHistoryGifs(this.query()));
}

