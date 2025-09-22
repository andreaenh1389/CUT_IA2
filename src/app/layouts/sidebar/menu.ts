import { MenuItem } from './menu.model';

export const MENU: MenuItem[] = [
  {
    id: 1,
    label: 'MENUITEMS.DASHBOARD.LIST.ANALYTICS',
    icon: 'ri-line-chart-line',
    link: '/analytics',
    collapseid: 'analytics',
    isCollapsed: true          // <— inicializado
  }
];
