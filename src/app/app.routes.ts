import { Routes } from '@angular/router';
import { MainLayoutComponent } from './layout/main-layout/main-layout';
import { DashboardComponent } from './features/dashboard/dashboard';
import { InventarioComponent } from './features/inventario/inventario';
// 1. Agrega esta importación para Finanzas:
import { FinanzasComponent } from './features/finanzas/finanzas';

export const routes: Routes = [
  {
    path: '',
    component: MainLayoutComponent,
    children: [
      { path: 'dashboard', component: DashboardComponent },
      { path: 'inventario', component: InventarioComponent },
      // 2. Registra la ruta de finanzas aquí:
      { path: 'finanzas', component: FinanzasComponent },

      { path: '', redirectTo: 'dashboard', pathMatch: 'full' }
    ]
  },
  { path: '**', redirectTo: '' }
];
