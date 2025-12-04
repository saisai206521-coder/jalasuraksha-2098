'use client';

import React from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowLeft, HardHat, Home, Users, Globe, ShieldCheck } from 'lucide-react';
import { roles, UserRole } from '@/lib/roles';
import { LoginForm } from '@/components/auth/login-form';
import { getTranslations } from '@/lib/i18n-client';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { SignUpForm } from '@/components/auth/signup-form';

const roleIcons: Record<UserRole, React.ElementType> = {
  vwsc: Users,
  gp_head: ShieldCheck,
  engineer: HardHat,
  public_user: Globe,
};

export default function RoleLoginPage() {
    const router = useRouter();
    const params = useParams();
    const role = params.role as UserRole;
    
    // Fallback for invalid roles
    if (!roles[role]) {
        router.replace('/login');
        return null;
    }

    const Icon = roleIcons[role];
    // This is a client component, so we can't use the async server version
    const t = getTranslations('en'); // Assuming English for now, will be replaced by i18n provider
    
    const roleName = t[`${role}_name`];

    const translations = {
        sign_in_button: t['sign_in_button'],
        signing_in_button: t['signing_in_button'],
        password_label: t['password_label'],
        password_placeholder: t['password_placeholder'],
        login_success_title: t['login_success_title'],
        login_success_desc: t['login_success_desc'],
    };

    return (
        <main className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-b from-blue-100 to-background p-4">
            <Card className="w-full max-w-md shadow-2xl rounded-xl">
                <CardHeader className="text-center bg-muted/50 rounded-t-xl pb-4">
                    <div className="flex items-center justify-between">
                         <Button variant="ghost" size="icon" onClick={() => router.push('/login')}>
                            <ArrowLeft />
                        </Button>
                        <div className="flex-1 text-center">
                            <div className="mx-auto bg-primary/10 p-3 rounded-full border border-primary/20 w-fit mb-2">
                                <Icon className="h-8 w-8 text-primary" />
                            </div>
                            <CardTitle>Jala Suraksha</CardTitle>
                            <CardDescription>Sign in as {roleName}</CardDescription>
                        </div>
                        <div className="w-10"></div>
                    </div>
                </CardHeader>
                <CardContent className="p-6">
                    <Tabs defaultValue="signin">
                        <TabsList className="grid w-full grid-cols-2">
                            <TabsTrigger value="signin">Sign In</TabsTrigger>
                            <TabsTrigger value="signup">Sign Up</TabsTrigger>
                        </TabsList>
                        <TabsContent value="signin" className="pt-4">
                             <LoginForm role={role} translations={translations} />
                        </TabsContent>
                        <TabsContent value="signup" className="pt-4">
                            <SignUpForm role={role} translations={translations} />
                        </TabsContent>
                    </Tabs>
                </CardContent>
            </Card>
        </main>
    );
}
