import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', loadComponent: () => import('./pages/home').then((m) => m.HomePage) },
  { path: 'proveedores', loadComponent: () => import('./pages/suppliers').then((m) => m.SuppliersPage) },
  { path: 'servicios', loadComponent: () => import('./pages/services').then((m) => m.ServicesPage) },
  { path: 'canales', loadComponent: () => import('./pages/channels').then((m) => m.ChannelsPage) },
  { path: 'marcas', loadComponent: () => import('./pages/brands').then((m) => m.BrandsPage) },
  { path: 'marcas/:slug', loadComponent: () => import('./pages/brands').then((m) => m.BrandDetailPage) },
  { path: 'clientes', loadComponent: () => import('./pages/clients').then((m) => m.ClientsPage) },
  { path: 'nosotros', loadComponent: () => import('./pages/about').then((m) => m.AboutPage) },
  { path: 'contacto', loadComponent: () => import('./pages/contact').then((m) => m.ContactPage) },
  { path: '**', loadComponent: () => import('./pages/not-found').then((m) => m.NotFoundPage) },
];
