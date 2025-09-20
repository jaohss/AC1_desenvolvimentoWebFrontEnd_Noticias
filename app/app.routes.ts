import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Home } from './home/home';

import { Noticia1 } from './noticia1/noticia1';
import { Noticia2 } from './noticia2/noticia2';
import { Noticia3 } from './noticia3/noticia3';

export const routes: Routes = [
    {path: 'home', component: Home },
    {path: 'noticia1', component: Noticia1 },
    {path: 'noticia2', component: Noticia2 },
    {path: 'noticia3', component: Noticia3 }
    
];
