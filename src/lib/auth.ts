
'use server';

import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import type { UserRole } from '@/lib/roles';
import { getFirebaseAdmin } from './firebase-admin';
import { FieldValue } from 'firebase-admin/firestore';
import { getAuth } from 'firebase-admin/auth';
import { revalidatePath } from 'next/cache';

const COOKIE_NAME = 'jala_suraksha_user_role';

// This function now only sets the role cookie and redirects.
// The actual Firebase sign-in is handled on the client.
export async function setRoleAndRedirect(role: UserRole) {
  const cookieStore = await cookies();
  cookieStore.set(COOKIE_NAME, role, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    maxAge: 60 * 60 * 24 * 7, // One week
    path: '/',
  });

  if (role === 'public_user') {
    redirect('/home');
  } else {
    redirect('/dashboard');
  }
}

export async function logout() {
  const cookieStore = await cookies();
  cookieStore.delete(COOKIE_NAME);
  cookieStore.delete('session'); // Also clear the session cookie on logout
  redirect('/login');
}

export async function getUserRole(): Promise<UserRole | null> {
  const cookieStore = await cookies();
  const roleCookie = cookieStore.get(COOKIE_NAME);
  const role = roleCookie?.value;
  return role ? (role as UserRole) : null;
}

export async function signUpWithEmail(email: string, password: string, role: UserRole): Promise<{ error?: string }> {
  try {
    const { auth, db } = getFirebaseAdmin();
    
    // Check if user already exists
    try {
      await auth.getUserByEmail(email);
      return { error: 'This email is already in use.' };
    } catch (error: any) {
      if (error.code !== 'auth/user-not-found') {
        throw error; // Re-throw unexpected errors
      }
      // If user not found, continue to create user.
    }

    const displayName = email.split('@')[0];
    const userRecord = await auth.createUser({
      email,
      password,
      displayName: displayName,
    });

    await db.collection('users').doc(userRecord.uid).set({
      uid: userRecord.uid,
      email: userRecord.email,
      displayName: displayName,
      role: role,
      createdAt: FieldValue.serverTimestamp(),
    });

    // Create session cookie after successful sign up
    // Note: This token is created for the sign-up process but the user will
    // be redirected and client-side auth state will take over.
    const customToken = await auth.createCustomToken(userRecord.uid);
    // The redirect will handle the next steps, no need to set cookie here for now.

  } catch (error: any) {
    console.error('Error in signUpWithEmail:', error);
    // Avoid returning specific auth error codes to the client
    return { error: 'An unexpected error occurred during sign up.' };
  }

  // If sign up is successful, set the role cookie and redirect
  await setRoleAndRedirect(role);
  // This redirect will throw an error to end execution, which is expected.
  return {};
}

export async function updateUserProfile(uid: string, data: { displayName?: string, photoURL?: string}) {
  try {
    const { auth, db } = getFirebaseAdmin();
    
    await auth.updateUser(uid, {
      ...(data.displayName && { displayName: data.displayName }),
      ...(data.photoURL && { photoURL: data.photoURL }),
    });

    await db.collection('users').doc(uid).set({
      ...(data.displayName && { displayName: data.displayName }),
    }, { merge: true });

    revalidatePath('/(app)/profile', 'page');
    revalidatePath('/(app)/layout', 'layout');

    return { success: true };
  } catch (error: any) {
    console.error('Error updating user profile:', error);
    return { success: false, error: 'Failed to update profile.' };
  }
}
