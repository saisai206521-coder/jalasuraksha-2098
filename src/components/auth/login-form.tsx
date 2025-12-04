
'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { setRoleAndRedirect } from '@/lib/auth';
import type { UserRole } from '@/lib/roles';
import React, { useState } from 'react';
import { Input } from '../ui/input';
import { useToast } from '@/hooks/use-toast';
import { Eye, EyeOff, Loader2 } from 'lucide-react';
import { useFirebase } from '@/firebase';
import { sendPasswordResetEmail } from 'firebase/auth';

const formSchema = z.object({
  username: z.string().email({ message: 'Please enter a valid email address.' }),
  password: z.string().min(1, { message: 'Password is required' }),
});

export function LoginForm({ role, translations }: { role: UserRole, translations: any }) {
  const [isPending, startTransition] = React.useTransition();
  const { toast } = useToast();
  const [showPassword, setShowPassword] = useState(false);
  const { auth } = useFirebase();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      username: '',
      password: '',
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    startTransition(async () => {
      // The redirect() in setRoleAndRedirect throws an error that was being
      // caught here, causing a false "Login Failed" message.
      // There's no real "failure" case here since auth is anonymous
      // and we're just setting a cookie.
      await setRoleAndRedirect(role);
      
      toast({
        title: translations['login_success_title'],
        description: `${translations['login_success_desc']} ${role}.`,
      });
    });
  }

  const handlePasswordReset = async () => {
    const email = form.getValues('username');
    if (!email) {
        form.trigger('username');
        toast({
            variant: 'destructive',
            title: 'Email is required',
            description: 'Please enter your email address to reset your password.',
        });
        return;
    }

    startTransition(async () => {
        try {
            await sendPasswordResetEmail(auth, email);
            toast({
                title: 'Password Reset Email Sent',
                description: `An email has been sent to ${email} with instructions to reset your password.`,
            });
        } catch (error: any) {
            console.error("Password Reset Error:", error);
            toast({
                variant: 'destructive',
                title: 'Error Sending Email',
                description: 'Could not send password reset email. Please check the email address and try again.',
            });
        }
    });
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <FormField
          control={form.control}
          name="username"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Email</FormLabel>
              <FormControl>
                <Input placeholder="your.email@example.com" {...field} disabled={isPending} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{translations['password_label']}</FormLabel>
              <FormControl>
                <div className="relative">
                  <Input type={showPassword ? "text" : "password"} placeholder={translations['password_placeholder']} {...field} disabled={isPending} />
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="absolute right-1 top-1/2 -translate-y-1/2 h-7 w-7 text-muted-foreground"
                    onClick={() => setShowPassword(prev => !prev)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? <EyeOff /> : <Eye />}
                  </Button>
                </div>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <div className="space-y-2">
            <Button type="submit" className="w-full" disabled={isPending}>
              {isPending ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> {translations['signing_in_button']}</> : translations['sign_in_button']}
            </Button>
            <Button type="button" variant="link" className="w-full text-xs" onClick={handlePasswordReset} disabled={isPending}>
                Forgot Password?
            </Button>
        </div>
      </form>
    </Form>
  );
}
