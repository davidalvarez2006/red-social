import { Component } from '@angular/core';
import { SidebarComponent } from '../../components/sidebar/sidebar.component';
import { FeedPostsComponent } from '../../components/feed-posts/feed-posts.component';
import { FeedAsideComponent } from '../../components/feed-aside/feed-aside.component';

@Component({
  selector: 'app-feed',
  imports: [SidebarComponent, FeedPostsComponent, FeedAsideComponent],
  templateUrl: './feed.component.html',
  styleUrl: './feed.component.css',
})
export class FeedComponent {}
