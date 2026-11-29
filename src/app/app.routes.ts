import { Router, Routes } from '@angular/router';
import { Inicio } from './pages/inicio/inicio';
import { Login } from './pages/login/login';
import { Registro } from './pages/registro/registro';
import { Recuperar } from './pages/recuperar/recuperar';
import { Perfil } from './pages/perfil/perfil';
import { Categoria } from './pages/categoria/categoria';
import { Carrito } from './pages/carrito/carrito';
import { Historial } from './pages/historial/historial';
import { Bodega } from './pages/bodega/bodega';
import { Usuarios } from './pages/usuarios/usuarios';
import { Producto } from './pages/producto/producto';
import { inject } from '@angular/core';
import { Auth } from './services/auth';

/** Deja pasar solo con sesión iniciada sino manda a login */
export const logueado = () => !!inject(Auth).sesion() || inject(Router).parseUrl('/login');

/** Deja pasar solo al administrador sino manda al inicio */
export const isAdmin = () => inject(Auth).sesion()?.rol === 'admin' || inject(Router).parseUrl('/');

/**
 * Rutas de las paginas de la aplicacion
 */
export const routes: Routes = [
  { path: '', component: Inicio },
  { path: 'login', component: Login },
  { path: 'registro', component: Registro },
  { path: 'recuperar', component: Recuperar },
  { path: 'perfil', canActivate: [logueado], component: Perfil },
  { path: 'categoria/:id', component: Categoria },
  { path: 'producto/:id', component: Producto },
  { path: 'carrito', canActivate: [logueado], component: Carrito },
  { path: 'historial', canActivate: [logueado], component: Historial },
  { path: 'bodega', canActivate: [isAdmin], component: Bodega },
  { path: 'usuarios', canActivate: [isAdmin], component: Usuarios },
  { path: '**', redirectTo: '' },
];
