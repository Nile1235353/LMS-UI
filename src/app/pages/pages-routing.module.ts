import { RouterModule, Routes } from "@angular/router";
import { NgModule } from "@angular/core";
import { HomeComponent } from "./home/home.component";
import { UserComponent } from "./user/user.component";
import { AddcoursesComponent } from "./courses/addcourses/addcourses.component";
import { ViewcoursesComponent } from "./courses/viewcourses/viewcourses.component";
import { ProfileComponent } from "./profile/profile.component";
import { ViewcoursedetailsComponent } from "./courses/viewcoursedetails/viewcoursedetails.component";
import { QuestionComponent } from "./assignment/question/question.component";
import { AnswerComponent } from "./assignment/answer/answer.component";
import { ExamComponent } from "./assignment/exam/exam.component";
import { AuthGuard } from "../guards/auth.guard";

const routes: Routes = [
  { path: '', component: HomeComponent,canActivate: [AuthGuard], data: { breadcrumb: 'Home' }  },
  { path: 'home', component: HomeComponent,canActivate: [AuthGuard], data: { breadcrumb: 'Home' } },

  // User
  { path: 'user', component: UserComponent,canActivate: [AuthGuard]},

   // Course
   //{ path: 'courses', component: CourseComponent},

   //Courses
   {path:'addcourses', component:AddcoursesComponent,canActivate: [AuthGuard]},
   {path:'viewcourses/:id', component:ViewcoursesComponent,canActivate: [AuthGuard]},

   //Profile
   {path:'profile', component:ProfileComponent,canActivate: [AuthGuard]},
   {path:'viewcoursedetail',component:ViewcoursedetailsComponent,canActivate: [AuthGuard]},

   //Assignment
   {path:'question',component:QuestionComponent,canActivate: [AuthGuard]},
   {path:'answer',component:AnswerComponent,canActivate: [AuthGuard]},
   {path:'exam',component:ExamComponent,canActivate: [AuthGuard]}

 ];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class PagesRoutingModule { }


