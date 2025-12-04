
import React from 'react';
import { redirect } from 'next/navigation';
import { Sidebar, SidebarProvider } from '@/components/ui/sidebar';
import { Header } from '@/components/layout/header';
import { SidebarNav } from '@/components/layout/sidebar-nav';
import { getUserRole } from '@/lib/auth';
import { getTranslations } from '@/lib/i18n';
import { UserNavProps } from '@/components/layout/user-nav';
import { FirebaseClientProvider } from '@/firebase/client-provider';
import { getFirebaseAdmin } from '@/lib/firebase-admin';
import { cookies } from 'next/headers';
import type { User } from 'firebase/auth';
import { I18nProvider } from '@/components/i18n/i18n-provider';

async function getAuthenticatedUser(): Promise<User | null> {
    try {
        const { auth } = getFirebaseAdmin();
        const cookieStore = cookies();
        const sessionCookie = cookieStore.get('session');
        if (!sessionCookie?.value) return null;

        const decodedToken = await auth.verifySessionCookie(sessionCookie.value, true);
        const user = await auth.getUser(decodedToken.uid);
        
        return {
            uid: user.uid,
            email: user.email,
            displayName: user.displayName,
            photoURL: user.photoURL,
        } as User;

    } catch (error) {
        return null;
    }
}


export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const userRole = await getUserRole();

  if (!userRole || userRole === 'public_user') {
    redirect('/login');
  }

  const t = await getTranslations();
  const user = await getAuthenticatedUser();

  const userNavProps: UserNavProps = {
    user: user,
    translations: {
      profile: t['profile_button'],
      logout: t['logout_button'],
      logging_out: t['logging_out_button'],
    }
  }

  return (
    <FirebaseClientProvider>
      <I18nProvider translations={t}>
        <SidebarProvider>
          <div className="flex min-h-screen bg-background">
            <Sidebar>
              <SidebarNav role={userRole} />
            </Sidebar>
            <div className="flex flex-col flex-1">
              <Header userNavProps={userNavProps} />
              <main className="flex-1 p-4 md:p-6 w-full box-border">
                <div className="w-full h-full">
                  {children}
                </div>
              </main>
            </div>
          </div>
        </SidebarProvider>
      </I18nProvider>
    </FirebaseClientProvider>
  );
}
