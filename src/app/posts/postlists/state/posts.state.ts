import { postsSelectors } from './posts.selector';
import { createEntityAdapter, EntityState } from '@ngrx/entity';
import { Post } from 'src/app/models/posts.model';

export interface PostsState extends EntityState<Post> {
  // posts: Post[];
  count: number;
}

export const postsAdapter = createEntityAdapter<Post>({
  // selectId: (post: Post) => post.id,
  sortComparer: sortByName
});

export const initialState: PostsState = postsAdapter.getInitialState({
  count: 0,
});
 

export function sortByName(a: Post, b: Post): number {
  // return a.title.localeCompare(b.title)
  const compare = a.title.localeCompare(b.title);
  if(compare > 0) {
    return -1
  }
  if(compare < 0) {
    return 1;
  }
  return compare
}
// export const initialState: PostState = {
//   posts: null,
// };

