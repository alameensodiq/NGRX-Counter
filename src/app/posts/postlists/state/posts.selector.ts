import { createFeatureSelector, createSelector } from '@ngrx/store';
import { postsAdapter, PostsState } from './posts.state';
import { Post } from 'src/app/models/posts.model';
import { RouterStateUrl } from 'src/app/store/router/custom-serializer';
import { getCurrentRoute } from 'src/app/store/router/router.selector';
export const POST_STATE_NAME = 'posts';

const getPostsState = createFeatureSelector<PostsState>(POST_STATE_NAME);
export const postsSelectors = postsAdapter.getSelectors();

export const getPosts = createSelector(
  getPostsState,
  postsSelectors.selectAll
  //   (state) => {
  //   return state.post;
  // }
);

export const getPostsEntities = createSelector(
  getPostsState,
  postsSelectors.selectEntities
);

export const getPostById = createSelector(
  // getPostsState,
  getPostsEntities,
  getCurrentRoute,
  (posts: any, route: RouterStateUrl) => {
    // return state.posts[props.id] ? state.posts[props.id] : null ;
    // return posts ? posts.find((post: Post) => post.id === route.params['id']) : null;
    return posts ? posts[route.params['id']] : null;
  }
  //   (state: any, props: any) => {
  //     console.log(props);
  //     // return state.posts[props.id] ? state.posts[props.id] : null ;
  //     return state.posts.find((post: Post) => post.id === props.id);
  //   }
);

export const getCount = createSelector(getPostsState, (state) => state.count);

// let posts = [{id: 1, post1}, {id: 2, post2}, {id: 3, post3}];

//ngEntity
// posts =  {
//   id: [1, 2, 3],
//   entities: {1: post1, 2: post2, 3: post3}
// }

// posts['entities'][2]
