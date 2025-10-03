import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { CounterComponent } from './counter/counter/counter.component';
import { PostlistsComponent } from './posts/postlists/postlists.component';
import { AddPostComponent } from './posts/add-post/add-post.component';
import { EditPostComponent } from './posts/edit-post/edit-post.component';
import { AuthGuard } from './services/auth.guard';
import { SinglePostComponent } from './posts/single-post/single-post.component';

const routes: Routes = [{
  path: '', component:HomeComponent  
},
{
  path: 'counter', loadChildren:() => import('./counter/counter.module').then((m) => m.CounterModule)
},
{
  path:'posts', loadChildren: () => import('./posts/post.module').then((m) => m.PostsModule),
  canActivate: [AuthGuard]
},
{
  path: 'posts/details/id', component: SinglePostComponent
},
{
  path: 'auth', loadChildren: () => import('./auth/auth.module').then((m) => m.AuthModule)
}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
