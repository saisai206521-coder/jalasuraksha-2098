import type { LucideIcon } from 'lucide-react';
import {
  LayoutDashboard,
  Power,
  Waves,
  Droplets,
  ShieldAlert,
  Wrench,
  BarChart3,
  Users,
  Building,
  Siren,
  FileText,
  MessageSquare,
  Bot,
  Home,
  Map,
  Camera,
  User,
  Settings,
  ClipboardList,
  CheckSquare,
  AlertTriangle,
  Megaphone,
  LifeBuoy,
  BookOpen,
  CalendarClock,
  Package,
} from 'lucide-react';

export type NavItem = {
  path: string;
  title: string;
  icon: LucideIcon;
  translationKey: string;
};

export type UserRole = 'vwsc' | 'gp_head' | 'engineer' | 'public_user';

export const roles: Record<
  UserRole,
  { name: string; permissions: string[] }
> = {
  vwsc: {
    name: 'VWSC Member / Operator',
    permissions: [
      '/dashboard',
      '/operator-profile',
      '/pump-status',
      '/water-level',
      '/water-quality-inspection',
      '/leakage-reporting', // This is now 'My Tasks'
      '/maintenance',
      '/atlas',
      '/map',
      '/photo-locator',
      '/profile',
      '/assessment-analysis',
    ],
  },
  gp_head: {
    name: 'Gram Panchayat Head',
    permissions: [
      '/dashboard',
      '/asset-directory',
      '/asset-directory/edit/[id]',
      '/gp-logbook',
      '/supply-management',
      '/all-village-pumps',
      '/all-village-water-levels',
      '/water-quality-inspection',
      '/leakage-approvals', // This is now 'Work Verification'
      '/leakage-approvals/[id]',
      '/atlas',
      '/map',
      '/analysis',
      '/photo-locator',
      '/profile',
      '/maintenance',
    ],
  },
  engineer: {
    name: 'Block/District Engineer',
    permissions: ['/dashboard', '/atlas', '/map', '/alerts', '/analysis', '/photo-locator', '/profile', '/leakage-approvals', '/leakage-approvals/[id]', '/reports', '/maintenance'],
  },
  public_user: {
    name: 'Public User',
    permissions: ['/home', '/updates', '/issues', '/issues/new', '/assistant', '/support', '/support/contact', '/support/faq', '/support/how-to-use', '/support/issue-process', '/profile', '/education', '/water-quality', '/water-quality/report'],
  }
};

export const allNavItems: NavItem[] = [
  { path: '/dashboard', title: 'Dashboard', icon: LayoutDashboard, translationKey: 'nav_dashboard' },
  { path: '/asset-directory', title: 'Asset Directory', icon: Package, translationKey: 'nav_asset_directory' },
  { path: '/gp-logbook', title: 'GP Logbook', icon: ClipboardList, translationKey: 'nav_gp_logbook' },
  { path: '/supply-management', title: 'Supply Management', icon: CalendarClock, translationKey: 'nav_supply_management' },
  { path: '/operator-profile', title: 'Operator Profile', icon: Settings, translationKey: 'nav_operator_profile' },
  { path: '/pump-status', title: 'Pump Status', icon: Power, translationKey: 'nav_pump_status' },
  { path: '/water-level', title: 'Water Level', icon: Waves, translationKey: 'nav_water_level' },
  { path: '/all-village-pumps', title: 'All Village Pumps', icon: Power, translationKey: 'nav_all_village_pumps'},
  { path: '/all-village-water-levels', title: 'All Village Water Levels', icon: Waves, translationKey: 'nav_all_village_water_levels'},
  { path: '/water-quality-inspection', title: 'Water Quality Inspection', icon: Droplets, translationKey: 'nav_water_quality_inspection' },
  { path: '/assessment-analysis', title: 'Assessment Analysis', icon: BarChart3, translationKey: 'nav_assessment_analysis' },
  { path: '/leakage-reporting', title: 'My Tasks', icon: Wrench, translationKey: 'nav_my_tasks' },
  { path: '/leakage-approvals', title: 'Work Verification', icon: CheckSquare, translationKey: 'nav_work_verification' },
  { path: '/analysis', title: 'Weekly Analysis', icon: BarChart3, translationKey: 'nav_analysis' },
  { path: '/reports', title: 'Reports & Documents', icon: FileText, translationKey: 'nav_reports'},
  { path: '/atlas', title: 'Atlas (GIS)', icon: Map, translationKey: 'nav_atlas' },
  { path: '/map', title: 'Fullscreen Map', icon: Map, translationKey: 'nav_map' },
  { path: '/alerts', title: 'Alerts', icon: AlertTriangle, translationKey: 'nav_alerts'},
  { path: '/photo-locator', title: 'Photo Locator', icon: Camera, translationKey: 'nav_photo_locator'},
  { path: '/profile', title: 'Profile', icon: User, translationKey: 'nav_profile' },
  // Public user specific
  { path: '/home', title: 'Home', icon: Home, translationKey: 'nav_public_home' },
  { path: '/updates', title: 'Community Updates', icon: Megaphone, translationKey: 'nav_updates' },
  { path: '/issues', title: 'Issues', icon: MessageSquare, translationKey: 'nav_issues' },
  { path: '/water-quality', title: 'Water Quality', icon: Droplets, translationKey: 'nav_public_water_quality' },
  { path: '/assistant', title: 'Assistant', icon: Bot, translationKey: 'nav_public_assistant' },
  { path: '/support', title: 'Support & Help', icon: LifeBuoy, translationKey: 'nav_support' },
  { path: '/education', title: 'Education', icon: BookOpen, translationKey: 'nav_education' },
  { path: '/maintenance', title: 'Daily Logbook & Tasks', icon: ClipboardList, translationKey: 'nav_daily_logbook' },
];

export const getNavItemsForRole = (role: UserRole | null): NavItem[] => {
  if (!role) return [];

  const allowedPaths = roles[role].permissions;
  const navItems = allNavItems.filter((item) => {
      if (item.path === '/map') return false;
      if (item.path === '/profile') return false;
      if (item.path.endsWith('/new') || item.path.endsWith('/report') || item.path.includes('/edit/') || item.path.includes('[id]')) return false;
      if (item.path.startsWith('/support/')) return false;

      if (item.path === '/atlas' && ['vwsc', 'gp_head', 'engineer'].includes(role)) {
          return true;
      }
      
      if (item.path === '/water-quality') {
        return role === 'public_user';
      }
      
      if (item.path === '/alerts' && role !== 'engineer') {
        return false;
      }

      return allowedPaths.includes(item.path);
  });

  const sortOrder: { [key in UserRole]?: string[] } = {
    gp_head: ['/dashboard', '/supply-management', '/asset-directory', '/gp-logbook', '/maintenance', '/all-village-pumps', '/all-village-water-levels', '/water-quality-inspection', '/leakage-approvals', '/atlas', '/analysis', '/photo-locator'],
    engineer: ['/dashboard', '/atlas', '/alerts', '/analysis', '/leakage-approvals', '/reports', '/maintenance', '/photo-locator'],
    vwsc: ['/dashboard', '/operator-profile', '/pump-status', '/water-level', '/leakage-reporting', '/water-quality-inspection', '/maintenance', '/atlas', '/photo-locator', '/assessment-analysis'],
    public_user: ['/home', '/updates', '/issues', '/water-quality', '/assistant', '/support', '/education']
  };

  const order = sortOrder[role];
  if (order) {
    navItems.sort((a, b) => order.indexOf(a.path) - order.indexOf(b.path));
  }

  return navItems;
};
