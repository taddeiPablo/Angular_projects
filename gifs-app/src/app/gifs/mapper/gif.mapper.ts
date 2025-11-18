import { Gif } from "../interfaces/gif.interface";
import { GiphyItem } from "../interfaces/giphy.interface";


export class GifMapper {
  static mapGphyItemToGif(item: GiphyItem): Gif {
    return {
      id: item.id,
      title: item.title,
      url: item.images.original.url
    };
  }
  static mapGiphyItemsGifArray(items: GiphyItem[]): Gif[] {
    return items.map(GifMapper.mapGphyItemToGif);
  }
}
