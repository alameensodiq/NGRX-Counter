import { createReducer, on } from "@ngrx/store"
import { initialState, postsAdapter } from "./posts.state"
import { addPost, addPostSuccess, deletePost, deletePostSuccess, loadPostsSuccess, updatePost, updatePostSuccess } from "./posts.action"
import { Post } from "src/app/models/posts.model"


const _postsReducer = createReducer(initialState,
     on(addPostSuccess, (state, action) => {
        return postsAdapter.addOne(action.post, {...state, count: state.count + 1})

    // let post = {...action.post}

    // console.log(action.post)

    // post.id = (state.posts.length + 1).toString()
    // return {
    //     ...state,
    //     posts: [...state.posts, post]
    // } 
}), on(updatePostSuccess, (state: any, action: any) => {
    // const updatePosts = state.posts.map( (post: Post) => {
    //     return action.post.id === post.id ? action.post : post;
    // })
    // return {
    //     ...state,
    //     posts: updatePosts,

    // }
    return postsAdapter.updateOne(action.post, state)

}), on(deletePostSuccess, (state: any, {id}) => {
    return postsAdapter.removeOne(id, state)

    // const updatePosts = state.posts.filter((post: Post) => {
    //      return post.id !== id;
    // })
    // return {
    //     ...state,
    //     posts: updatePosts

    // }

}), on(loadPostsSuccess, (state, action) => {

    return postsAdapter.setAll(action.posts, {...state, count: state.count + 1})
    // return {
    //     ...state,
    //     posts: action.posts
    // }
})
// , on(addPostSuccess, (state, action) => {
//     let post = {...action.post};
//     return {
//         ...state,
//         post: [...state.posts, post]
//     }
// }), 
)

export function postsReducer(state: any, action: any) {
    return _postsReducer(state, action)
}