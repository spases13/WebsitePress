import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Services } from './pages/services/services';
import { About } from './pages/about/about';
import { Contact } from './pages/contact/contact';
import { Error } from './pages/error/error';

export const routes: Routes = [
    {
        path: '',
        component: Home,
    },
    {
        path: 'home',
        redirectTo: '',
    },
    {
        path: 'about',
        component: About,
    },
     {
        path: 'services',
        component: Services,
    },
    {
        path: 'contact',
        component: Contact,
    },{
        path: '**',
        component: Error,
    }
];
