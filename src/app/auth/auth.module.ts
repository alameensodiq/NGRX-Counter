import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { LoginComponent } from './login/login.component';
import { CommonModule } from "@angular/common";
import { ReactiveFormsModule } from "@angular/forms";
import { AUTH_STATE_NAME } from "./state/auth.selector";
import { AuthReducer } from "./state/auth.reducer";
import { StoreModule } from "@ngrx/store";
import { EffectsModule } from "@ngrx/effects";
import { AuthEffect } from "./state/auth.effects";
import { SignupComponent } from './signup/signup.component';


const routes : Routes = [
    {path:'', children: [
        {path:'', redirectTo: 'login', pathMatch: 'full'},
        {path: 'login', component: LoginComponent },
        {path: 'signup', component: SignupComponent }
    ]}
]

@NgModule({
    declarations: [
    LoginComponent,
    SignupComponent
  ],
    imports: [
        CommonModule,
        EffectsModule.forFeature(),
        ReactiveFormsModule,
        RouterModule.forChild(routes),
        StoreModule.forFeature(AUTH_STATE_NAME, AuthReducer)
    ]

})


export class AuthModule {}