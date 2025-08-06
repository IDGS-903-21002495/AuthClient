import { Routes } from '@angular/router';
import { Login } from './pages/login/login';
import { Home } from './pages/home/home';
import { Register } from './pages/register/register';
import { Account } from './pages/account/account';
import { authGuard } from './guards/auth-guard';
import { Users } from './pages/users/users';
import { roleGuard } from './guards/role-guard';
import { Role } from './pages/role/role';
import { ForgetPassword } from './pages/forget-password/forget-password';
import { ResetPassword } from './pages/reset-password/reset-password';
import { ChangePassword } from './pages/change-password/change-password';

export const routes: Routes = [
    {
        path: 'login',
        component: Login,
    },
    {
        path: '',
        component: Home
    },
    {
        path:'register',
        component: Register
    },
    {
        path:'account/:id',
        component: Account,
        canActivate:[authGuard],
    },
    {
        path:'forgot-password',
        component: ForgetPassword
    },
    {
        path:'reset-password',
        component: ResetPassword,
    },
    {
        path:'change-password',
        component: ChangePassword,
        canActivate: [authGuard]
    },
    {
        path:'users',
        component:Users,
        data:{
            roles: ['Admin'],
        }, 
        canActivate:[roleGuard]
    },
    {
        path:'roles',
        component:Role,
        canActivate:[roleGuard],
        data:{
            roles:['Admin'],
        },

    }
];
