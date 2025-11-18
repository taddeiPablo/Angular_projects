import { HttpClient } from '@angular/common/http';
import { computed, effect, inject, Injectable, signal } from '@angular/core';
import { environment } from '@environments/environment';
import type { GiphyResponse } from '../interfaces/giphy.interface';
import { Gif } from '../interfaces/gif.interface';
import { GifMapper } from '../mapper/gif.mapper';
import { map, tap } from 'rxjs';

const GIF_SEARCH_HISTORY = 'searchHistory';

const loadFromLocalStorage = () => {
  const gifsFromLocalStorage = localStorage.getItem(GIF_SEARCH_HISTORY) ?? '{}';
  const gifs = JSON.parse(gifsFromLocalStorage);
  return gifs;
}


@Injectable({providedIn: 'root'})
export class GifService {
  private http = inject(HttpClient);
  trendingGifs = signal<Gif[]>([]);
  trendingGifsLoading = signal(true);

  searchHistory = signal<Record<string, Gif[]>>({});
  searchHistoryKeys = computed(() => Object.keys(this.searchHistory()));

  savegifsToLocalStorage = effect(() => {
    const historyString = JSON.stringify(this.searchHistory());
    localStorage.setItem(GIF_SEARCH_HISTORY, historyString);
  });

  constructor() {
    this.loadTrendingGifs();
  }

  loadTrendingGifs(){
    this.http.get<GiphyResponse>(`${environment.giphUrl}/gifs/trending`, {
      params: {
        api_key: environment.giphyapiKey,
        limit: '25'
      }
    })
    .subscribe((resp) => {
      const gifs = GifMapper.mapGiphyItemsGifArray(resp.data);
      this.trendingGifs.set(gifs);
      this.trendingGifsLoading.set(false);
    });
  }

  searchGifs(query: string){
    return this.http.get<GiphyResponse>(`${environment.giphUrl}/gifs/search`, {
      params: {
        api_key: environment.giphyapiKey,
        limit: '25',
        q: query,
      }
    })
    .pipe(
      map(({ data }) => data ),
      map((items) => GifMapper.mapGiphyItemsGifArray(items)),
      tap( (items) => {
        this.searchHistory.update( (history) => ({
          ...history, [query.toLocaleLowerCase()]: items,
        }))
      })
    );
  }

  getHistoryGifs(query: string): Gif[] {
    return this.searchHistory()[query] ?? [];
  }
}
