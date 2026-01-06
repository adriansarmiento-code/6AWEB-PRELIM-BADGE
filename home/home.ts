import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Conference {
  location: string;
  description: string;
  field: string;
  image: string;
}

@Component({
  selector: 'app-home',
  imports: [CommonModule],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {
  conferences: Conference[] = [
    {
      location: 'France',
      description: 'The largest country in Western Europe, has long been a gateway between the noperen southernt-regions.',
      field: 'Architecture and Fine Arts',
      image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=500'
    },
    {
      location: 'Seoul',
      description: 'Korean Soul (formally Soul-t\'ukpyste\',\'Special City of Sour\'). city and capital of South (Korea (the Republic of Korea).',
      field: 'Humanities and Arts',
      image: 'https://images.unsplash.com/photo-1517154421773-0529f29ea451?w=500'
    },
    {
      location: 'San Francisco',
      description: 'It is a cultural and finanecial centre of the western United States and one of the country\'s most cosmopolitan cities.',
      field: 'Science and Technology',
      image: 'https://images.unsplash.com/photo-1501594907352-04cda38ebc29?w=500'
    },
    {
      location: 'Boston',
      description: 'Best known for its famous boked beans, Femaby Park, The Bostorin Marathon, and of course for the bar from Cheers.',
      field: 'Engineering and Tech',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTr86ymgtKAJQsz_6yJdxR-pW_djEaCPPcK5Q&s'
    }
  ];
}
