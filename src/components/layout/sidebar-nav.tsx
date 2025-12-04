'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarFooter
} from '@/components/ui/sidebar';
import { getNavItemsForRole, type UserRole } from '@/lib/roles';
import { Logo } from '@/components/icons/logo';
import { Separator } from '../ui/separator';
import { useI18n } from '@/components/i18n/i18n-provider';

type SidebarNavProps = {
  role: UserRole | null;
};

export function SidebarNav({ role }: SidebarNavProps) {
  const pathname = usePathname();
  const navItems = getNavItemsForRole(role);
  const translations = useI18n();

  return (
    <>
      <SidebarHeader className="border-b border-sidebar-border">
        <div className="flex items-center gap-2 p-2">
            <Logo className="size-8 shrink-0 text-sidebar-primary" />
            <div className="flex flex-col">
                <p className="font-headline text-lg font-semibold text-sidebar-primary">Jala Suraksha</p>
                <p className="text-xs text-sidebar-foreground/70">{translations['app_subtitle']}</p>
            </div>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {navItems.map((item) => (
            <SidebarMenuItem key={item.path}>
              <SidebarMenuButton
                asChild
                isActive={pathname === item.path}
                tooltip={{
                  children: translations[item.translationKey] || item.title,
                }}
              >
                <Link href={item.path}>
                  <item.icon />
                  <span>{translations[item.translationKey] || item.title}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter className='mt-auto'>
        <Separator className="my-2 bg-sidebar-border" />
        <div className="p-4 text-xs text-center text-sidebar-foreground/50">
          <p>Jala Suraksha</p>
        </div>
      </SidebarFooter>
    </>
  );
}
