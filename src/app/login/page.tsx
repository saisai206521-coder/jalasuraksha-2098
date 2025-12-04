
'use client';

import React, { useState } from 'react';
import { Logo } from '@/components/icons/logo';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { roles, UserRole } from '@/lib/roles';
import { ArrowLeft, Users, Home, HardHat, Globe } from 'lucide-react';
import { LoginForm } from '@/components/auth/login-form';
import { SignUpForm } from '@/components/auth/signup-form';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { setLanguage, getTranslations, Language } from '@/lib/i18n-client';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { setRoleAndRedirect } from '@/lib/auth';
import { useToast } from '@/hooks/use-toast';
import { Separator } from '@/components/ui/separator';
import { useFirebase } from '@/firebase';
import { GoogleAuthProvider, signInWithPopup, UserCredential } from 'firebase/auth';
import { doc, setDoc, serverTimestamp, getDoc } from 'firebase/firestore';

const roleIcons: Record<UserRole, React.ElementType> = {
  vwsc: Users,
  gp_head: Home,
  engineer: HardHat,
  public_user: Globe,
};

async function handleGoogleSignIn(auth: any, firestore: any, role: UserRole, toast: any, t: any) {
    const provider = new GoogleAuthProvider();
    try {
        const result: UserCredential = await signInWithPopup(auth, provider);
        const user = result.user;

        // Check if user document already exists
        const userRef = doc(firestore, 'users', user.uid);
        const userDoc = await getDoc(userRef);

        if (!userDoc.exists()) {
            // Create user document in Firestore if it doesn't exist
            await setDoc(userRef, {
                uid: user.uid,
                email: user.email,
                displayName: user.displayName,
                role: role,
                createdAt: serverTimestamp(),
            });
        }

        await setRoleAndRedirect(role);
        toast({
            title: t['login_success_title'],
            description: `${t['login_success_desc']} ${role}.`,
        });

    } catch (error: any) {
        console.error("Google Sign-In Error:", error);
        toast({
            variant: 'destructive',
            title: 'Google Sign-In Failed',
            description: error.message || 'An unexpected error occurred.',
        });
    }
}


export default function LoginPage() {
  const [selectedRole, setSelectedRole] = useState<UserRole | null>(null);
  const [language, setLanguageState] = useState<Language>('en');
  const [isPending, startTransition] = React.useTransition();
  const { toast } = useToast();
  const { auth, firestore } = useFirebase();

  const handleLanguageChange = (value: Language) => {
    setLanguageState(value);
    startTransition(async () => {
      await setLanguage(value);
    });
  }

  const handleRoleSelect = (role: UserRole) => {
    if (role === 'public_user') {
      startTransition(async () => {
        await setRoleAndRedirect('public_user');
        toast({
          title: t['login_success_title'],
          description: `${t['login_success_desc']} ${t['public_user_name']}.`,
        });
      });
    } else {
      setSelectedRole(role);
    }
  };

  const t = getTranslations(language);
  
  const onGoogleSignInClick = () => {
      if (!selectedRole) return;
      startTransition(async () => {
          await handleGoogleSignIn(auth, firestore, selectedRole, toast, t);
      })
  }

  if (selectedRole) {
    const Icon = roleIcons[selectedRole];
    return (
      <main className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-b from-blue-100 to-background p-4">
         <Card className="w-full max-w-sm bg-white/80 backdrop-blur-sm shadow-lg">
            <CardHeader className="relative items-center text-center">
                <Button variant="ghost" size="icon" className="absolute left-4 top-4" onClick={() => setSelectedRole(null)}>
                    <ArrowLeft />
                    <span className="sr-only">{t['back_button']}</span>
                </Button>
                <div className="p-3 bg-primary/10 rounded-full mb-2 border border-primary/20">
                    <Icon className="h-8 w-8 text-primary" />
                </div>
                <CardTitle className="text-2xl font-headline">{t[`${selectedRole}_name`]}</CardTitle>
                <CardDescription>{t['sign_in_as']} {t[`${selectedRole}_name`]}</CardDescription>
            </CardHeader>
            <CardContent>
              <Button variant="outline" className="w-full" onClick={onGoogleSignInClick} disabled={isPending}>
                <svg className="mr-2 h-4 w-4" aria-hidden="true" focusable="false" data-prefix="fab" data-icon="google" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 488 512"><path fill="currentColor" d="M488 261.8C488 403.3 381.5 512 244 512 111.8 512 0 400.2 0 261.8S111.8 11.6 244 11.6C308.3 11.6 358.8 34.7 395.2 68.4l-48.5 45.1C316.4 82.2 282.8 68.4 244 68.4c-97.1 0-176.4 78.3-176.4 175.4S146.9 419.2 244 419.2c102.3 0 148.2-73.4 153.3-112.5H244V261.8h244z"></path></svg>
                Sign in with Google
              </Button>
              <div className="my-4 flex items-center">
                <Separator className="flex-1" />
                <span className="mx-4 text-xs uppercase text-muted-foreground">OR</span>
                <Separator className="flex-1" />
              </div>
              <Tabs defaultValue="signin" className="w-full">
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="signin">Sign In</TabsTrigger>
                  <TabsTrigger value="signup">Sign Up</TabsTrigger>
                </TabsList>
                <TabsContent value="signin" className="pt-4">
                  <LoginForm role={selectedRole} translations={t} />
                </TabsContent>
                <TabsContent value="signup" className="pt-4">
                  <SignUpForm role={selectedRole} translations={t} />
                </TabsContent>
              </Tabs>
            </CardContent>
        </Card>
      </main>
    );
  }

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-b from-blue-100 to-background p-4">
      <div className="text-center mb-4">
        <Logo className="mb-4 h-16 w-16 md:h-20 md:w-20 text-primary inline-block" />
        <h1 className="text-3xl md:text-4xl font-bold font-headline text-blue-800">Welcome to Jala Suraksha</h1>
        <p className="text-muted-foreground mt-1 text-base">"Safe Water, Every Drop Matters"</p>
      </div>
      
       <Card className="w-full max-w-sm p-4 mb-6 shadow-md rounded-xl border border-gray-300 bg-white/50 backdrop-blur-sm">
        <div className="flex flex-col items-center w-full">
            <p className="text-sm text-center text-muted-foreground mb-2">Select Language</p>
            <Select value={language} onValueChange={(value) => handleLanguageChange(value as Language)} disabled={isPending}>
              <SelectTrigger className="w-full max-w-[200px] bg-white h-9">
                <SelectValue placeholder="Select Language" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="en">English</SelectItem>
                <SelectItem value="hi">हिंदी (Hindi)</SelectItem>
                <SelectItem value="ta">தமிழ் (Tamil)</SelectItem>
                <SelectItem value="te">తెలుగు (Telugu)</SelectItem>
                <SelectItem value="ml">മലയാളം (Malayalam)</SelectItem>
                <SelectItem value="mr">मराठी (Marathi)</SelectItem>
                <SelectItem value="kn">ಕನ್ನಡ (Kannada)</SelectItem>
              </SelectContent>
            </Select>
        </div>
      </Card>
      
      <div className="w-full max-w-4xl text-center mb-4">
        <h2 className="text-xl font-semibold text-blue-800">{t['select_role_prompt']}</h2>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 w-full max-w-4xl">
        {(Object.keys(roles) as UserRole[]).map((role) => {
            const Icon = roleIcons[role];
            return (
              <Card 
                key={role}
                className="cursor-pointer hover:border-primary hover:scale-105 transition-all rounded-lg shadow-lg bg-white/80 backdrop-blur-sm group"
                onClick={() => handleRoleSelect(role)}
              >
                <CardContent className="flex flex-col items-center text-center p-6">
                    <div className="p-4 bg-primary/10 rounded-full mb-4 border border-primary/20 group-hover:bg-primary/20 transition-colors">
                        <Icon className="h-10 w-10 text-primary transition-transform" />
                    </div>
                    <p className="font-semibold text-lg text-primary">{t[`${role}_name`]}</p>
                    <p className="text-xs text-muted-foreground mt-1">{t[`${role}_desc`]}</p>
                </CardContent>
              </Card>
            )
        })}
      </div>
    </main>
  );
}
