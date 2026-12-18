import { Component } from '@angular/core';

export interface SuggestedAccount {
  id: number;
  name: string;
  initial: string;
  subtitle: string;
  isFollowing: boolean;
}

@Component({
  selector: 'app-feed-aside',
  imports: [],
  templateUrl: './feed-aside.component.html',
  styleUrl: './feed-aside.component.css',
})
export class FeedAsideComponent {
  suggestedAccounts: SuggestedAccount[] = [
    {
      id: 10,
      name: 'Marta López',
      initial: 'M',
      subtitle: 'En tu grupo',
      isFollowing: true,
    },
  ];

  toggleFollow(account: SuggestedAccount): void {
    account.isFollowing = !account.isFollowing;
  }
}
