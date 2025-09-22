export interface MenuItem {
  id?: number;
  label: string;
  icon?: string;
  link?: string;
  subItems?: MenuItem[];
  isTitle?: boolean;
  badge?: { variant: string; text: string } | null;
  parentId?: number;
  isLayout?: boolean;
  isCollapsed: boolean;   // <— era opcional; ahora boolean
  collapseid?: string;
}
