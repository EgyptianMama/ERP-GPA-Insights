'use client';
import {
  Auth, // Import Auth type for type hinting
  User, // Import User type
  signInAnonymously,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  sendPasswordResetEmail,
  FirebaseError,
} from 'firebase/auth';
import { toast } from '@/hooks/use-toast';

/** Initiate anonymous sign-in (non-blocking). */
export function initiateAnonymousSignIn(authInstance: Auth): void {
  signInAnonymously(authInstance)
    .catch((error: FirebaseError) => {
      console.error("Anonymous sign-in error:", error);
      toast({
        variant: "destructive",
        title: "Anonymous Sign-In Failed",
        description: error.message,
      });
    });
}

/** Initiate email/password sign-up (non-blocking). */
export function initiateEmailSignUp(authInstance: Auth, email: string, password: string, onSuccess?: (user: User) => void): void {
  createUserWithEmailAndPassword(authInstance, email, password)
    .then((userCredential) => {
        toast({
            title: "Account Created",
            description: "You have successfully signed up.",
        });
        if (onSuccess) {
          onSuccess(userCredential.user);
        }
    })
    .catch((error: FirebaseError) => {
      console.error("Sign-up error:", error);
      let description = "An unexpected error occurred during sign-up.";
      if (error.code === 'auth/email-already-in-use') {
        description = "This email is already in use. Please try logging in.";
      } else if (error.code === 'auth/weak-password') {
        description = "The password is too weak. Please use a stronger password.";
      }
      toast({
        variant: "destructive",
        title: "Sign-Up Failed",
        description: description,
      });
    });
}

/** Initiate email/password sign-in (non-blocking). */
export function initiateEmailSignIn(authInstance: Auth, email: string, password: string): void {
  signInWithEmailAndPassword(authInstance, email, password)
    .catch((error: FirebaseError) => {
      console.error("Sign-in error:", error);
      let description = "An unexpected error occurred during sign-in.";
      if (error.code === 'auth/invalid-credential' || error.code === 'auth/user-not-found' || error.code === 'auth/wrong-password') {
        description = "Invalid credentials. Please check the email and password. Note: Users from mock-data must be manually added to the Firebase Authentication console.";
      }
      toast({
        variant: "destructive",
        title: "Sign-In Failed",
        description: description,
      });
    });
}

/** Initiate password reset email (non-blocking). */
export function initiatePasswordReset(authInstance: Auth, email: string): void {
  if (!email) {
    toast({
      variant: "destructive",
      title: "Password Reset Failed",
      description: "Please enter your email address first.",
    });
    return;
  }
  sendPasswordResetEmail(authInstance, email)
    .then(() => {
      toast({
        title: "Password Reset Email Sent",
        description: `If an account exists for ${email}, a password reset link has been sent.`,
      });
    })
    .catch((error: FirebaseError) => {
      console.error("Password reset error:", error);
      // We typically don't want to reveal if an email exists or not for security reasons.
      // So we show a generic success message even on most errors.
       toast({
        title: "Password Reset Email Sent",
        description: `If an account exists for ${email}, a password reset link has been sent.`,
      });
    });
}
