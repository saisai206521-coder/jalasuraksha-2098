
import React from 'react';
import { redirect } from 'next/navigation';

import { Sidebar, SidebarProvider } from '@/components/ui/sidebar';
import { Header } from '@/components/layout/header';
import { SidebarNav } from '@/components/layout/sidebar-nav';
import { getUserRole } from '@/lib/auth';
import { getTranslations } from '@/lib/i18n';
import { UserNavProps } from '@/components/layout/user-nav';
import { I18nProvider } from '@/components/i18n/i18n-provider';
import { FirebaseClientProvider } from '@/firebase/client-provider';
import { getFirebaseAdmin } from '@/lib/firebase-admin';
import { cookies } from 'next/headers';
import type { User } from 'firebase/auth';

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


export default async function PublicLayout({ children }: { children: React.ReactNode }) {
  const userRole = await getUserRole();
  const t = await getTranslations();
  const user = await getAuthenticatedUser();

  if (!userRole) {
    redirect('/login');
  }

  const userNavProps: UserNavProps = {
    translations: {
      profile: t['profile_button'],
      logout: t['logout_button'],
      logging_out: t['logging_out_button'],
    },
    user: user,
  }

  return (
    <FirebaseClientProvider>
      <I18nProvider translations={t}>
        <SidebarProvider>
              <Sidebar>
                <SidebarNav role={userRole} />
              </Sidebar>
            <div className="flex flex-col flex-1">
              <Header userNavProps={userNavProps} />
              <main className="flex flex-1 justify-center items-center w-full p-4 box-border">
                <div className="w-full h-full">
                  {children}
                </div>
              </main>
            </div>
        </SidebarProvider>
      </I18nProvider>
    </FirebaseClientProvider>
  );
}
