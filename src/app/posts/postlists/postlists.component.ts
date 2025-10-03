import { Component, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { Post } from 'src/app/models/posts.model';
import { AppState } from 'src/app/store/app.state';
import { getCount, getPosts } from './state/posts.selector';
import { deletePost, loadPosts } from './state/posts.action';

@Component({
  selector: 'app-postlists',
  templateUrl: './postlists.component.html',
  styleUrls: ['./postlists.component.css']
})
export class PostlistsComponent implements OnInit {

  posts!: Observable<Post[]>
  count!: Observable<number>;

  constructor(private store: Store<AppState>) {

  }

  ngOnInit(): void {
    this.posts = this.store.select(getPosts)
    this.count = this.store.select(getCount);
    console.log(this.posts)
    this.store.dispatch(loadPosts());
    
  }

  onDeletePost(id: string) {
    if(confirm('Are you sure you want to delete')) {
      console.log('delete post')
      this.store.dispatch(deletePost({id}))
    }

  }

}
