import { Component } from '@angular/core';

export interface FeedPost {
  id: number;
  userName: string;
  userInitial: string;
  location: string;
  photoPath?: string;
  photoAlt?: string;
  description: string;
  likesCount: number;
  commentsCount: number;
  isLiked: boolean;
  publicationDate: string;
}

@Component({
  selector: 'app-feed-posts',
  imports: [],
  templateUrl: './feed-posts.component.html',
  styleUrl: './feed-posts.component.css',
})
export class FeedPostsComponent {
  posts: FeedPost[] = [
    {
      id: 1,
      userName: 'Ana García',
      userInitial: 'A',
      location: 'Asturias · Hace 2 horas',
      photoPath:
        'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1000&q=80',
      photoAlt: 'Camino junto a los acantilados de la costa al atardecer',
      description:
        'Atardecer increíble hoy por la ruta de la costa. ¿Alguien se apunta a la próxima salida?',
      likesCount: 124,
      commentsCount: 12,
      isLiked: false,
      publicationDate: '17 dic 2026',
    },
    {
      id: 2,
      userName: 'Luis Pérez',
      userInitial: 'L',
      location: 'Bilbao · Hace 5 horas',
      description:
        'Casi en línea con la lectura: acabo de terminar el capítulo 5 y me tiene enganchado.',
      likesCount: 18,
      commentsCount: 3,
      isLiked: false,
      publicationDate: '17 dic 2026',
    },
  ];

  toggleLike(post: FeedPost): void {
    post.isLiked = !post.isLiked;
    post.likesCount += post.isLiked ? 1 : -1;
  }
}
