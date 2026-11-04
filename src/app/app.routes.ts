import { Routes } from '@angular/router';
import { Header } from './my-component/header';
import { Formulaire } from './formulaire/formulaire';


export const routes: Routes = [
    { path: 'header', component: Header, title: 'header' },
    { path: 'formulaire', component: Formulaire, title: 'Formulaire' },
];
