import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { PostlistsComponent } from "./postlists/postlists.component";
import { AddPostComponent } from "./add-post/add-post.component";
import { EditPostComponent } from "./edit-post/edit-post.component";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { StoreModule } from "@ngrx/store";
import { postsReducer } from "./postlists/state/posts.reducer";
import { POST_STATE_NAME } from "./postlists/state/posts.selector";
import { EffectsModule } from "@ngrx/effects";
import { PostEffects } from "./postlists/state/posts.effects";
import { SinglePostComponent } from './single-post/single-post.component';



const routes: Routes = [
    {
        path:'', component: PostlistsComponent, children:[{path: 'add', component: AddPostComponent}, {
          path: 'edit/:id', component: EditPostComponent
        }]
      },

]



@NgModule({
    declarations:[
        PostlistsComponent,
        AddPostComponent,
        EditPostComponent,
        SinglePostComponent
    ],
    imports: [CommonModule,
      ReactiveFormsModule,
       RouterModule.forChild(routes),
       StoreModule.forFeature(POST_STATE_NAME, postsReducer),
       EffectsModule.forFeature([PostEffects])
      ]
})
export class PostsModule {

}