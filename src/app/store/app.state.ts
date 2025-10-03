import { RouterReducerState, routerReducer } from "@ngrx/router-store";
import { AuthReducer } from "../auth/state/auth.reducer";
import { AUTH_STATE_NAME } from "../auth/state/auth.selector";
import { AuthState } from "../auth/state/auth.state";
import { postsReducer } from "../posts/postlists/state/posts.reducer";
import { PostsState} from "../posts/postlists/state/posts.state";
import { counterReducer } from "../state/counter.reducer";
import { CounterState } from "../state/counter.state";
import { SharedReducer } from "./shared/shared.reducer";
import { SHARED_STATE_NAME } from "./shared/shared.selector";
import { SharedState } from "./shared/shared.state";
import { POST_STATE_NAME } from "../posts/postlists/state/posts.selector";


export interface AppState {
    // counter: CounterState;
    // posts: PostState
    [SHARED_STATE_NAME] : SharedState;
    [AUTH_STATE_NAME] : AuthState;
    router: RouterReducerState;
    [POST_STATE_NAME] : PostsState;
}


export const appReducer = {
    // counter: counterReducer,
    // posts: postsReducer
    [SHARED_STATE_NAME]: SharedReducer,
    [AUTH_STATE_NAME] : AuthReducer,
    router: routerReducer,
    [POST_STATE_NAME]: postsReducer

} 