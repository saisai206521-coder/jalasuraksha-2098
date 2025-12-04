'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Logo } from '@/components/icons/logo';
import { Card, CardContent } from '@/components/ui/card';
import { roles, UserRole } from '@/lib/roles';
import { Users, Home, HardHat, Globe } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { setLanguage, getTranslations, Language } from '@/lib/i18n-client';

const roleIcons: Record<UserRole, React.ElementType> = {
  vwsc: Users,
  gp_head: Home,
  engineer: HardHat,
  public_user: Globe,
};

export default function LoginPage() {
  const [language, setLanguageState] = useState<Language>('en');
  const [isPending, startTransition] = React.useTransition();
  const router = useRouter();

  const handleLanguageChange = (value: Language) => {
    setLanguageState(value);
    startTransition(async () => {
      await setLanguage(value);
    });
  }

  const handleRoleSelect = (role: UserRole) => {
    router.push(`/login/${role}`);
  };

  const t = getTranslations(language);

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
