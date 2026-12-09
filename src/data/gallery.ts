export interface GalleryItem {
  id: string;
  title: string;
  src: string;
  caption: string;
  tags: string[];
  gear?: string;
  settings?: string;
  date?: string;
}
