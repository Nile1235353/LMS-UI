import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { LayoutComponent } from './layout/layout.component';
import { AuthGuard } from './guards/auth.guard';


export const routes: Routes = [
    //{ path: '', component:LoginComponent},
    //{path: '', loadChildren: () =>
     //import('./pages/pages.module').then((m) => m.PagesModule)},


  // 🔹 Default route -> login page
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },
     // 🔹 Login route (No layout)
 {
  path: 'login',
  component: LoginComponent
},
     {
    path: 'layout',
    component: LayoutComponent,
    canActivate: [AuthGuard], // ✅ protect with guard
    loadChildren: () =>
      import('./pages/pages.module').then((m) => m.PagesModule),
  },

  // 🔹 Redirect unknown paths
  { path: '**', redirectTo: 'login' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes, { scrollPositionRestoration: 'top' })],
  exports: [RouterModule]
})

export class AppRoutingModule { }
