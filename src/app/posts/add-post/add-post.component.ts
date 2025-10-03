import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Store } from '@ngrx/store';
import { Post } from 'src/app/models/posts.model';
import { AppState } from 'src/app/store/app.state';
import { addPost } from '../postlists/state/posts.action';

@Component({
  selector: 'app-add-post',
  templateUrl: './add-post.component.html',
  styleUrls: ['./add-post.component.css']
})
export class AddPostComponent  implements OnInit{
  postForm!: FormGroup

  constructor(private store: Store<AppState>) {

  }

  ngOnInit(): void {
    this.postForm = new FormGroup({
      title: new FormControl(null, [Validators.required, Validators.minLength(6)]),
      description: new FormControl(null, [Validators.required, Validators.minLength(10)])
    })
    
  }

  showDescriptionErrors() {
    const descriptionForm = this.postForm.get('description')
    if(descriptionForm?.touched && !descriptionForm?.valid){
      if(descriptionForm.hasError('required')) {
        return 'Description is required'
      }
      if(descriptionForm.hasError('minlength')) {
        return 'Description should be of minimum 10 characters length'
      }

    }
    return ;
  }

  onAddPost() {
    console.log(this.postForm)
    if(!this.postForm.valid){
      return;
    }
  //(state.posts.length + 1).toString()
    const post: Post = {
      id: '',
      title: this.postForm.value.title,
      description: this.postForm.value.description
    }

    this.store.dispatch(addPost({post}))
  }

}
