"use client";

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card } from '@/components/ui/card';
import { Shield, Loader2, Sparkles } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { auth } from '@/lib/firebase';
import { signInWithPopup, GoogleAuthProvider, sendPasswordResetEmail } from 'firebase/auth';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);
  const [forgotPasswordOpen, setForgotPasswordOpen] = useState(false);
  const [resetEmail, setResetEmail] = useState('');
  const [resetMessage, setResetMessage] = useState('');
  const { login, loginWithGoogle } = useAuth();
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      if (!email || !password) {
        setError('Please fill in all fields');
        setIsLoading(false);
        return;
      }

      await login(email, password);
      router.push('/');
    } catch (err) {
      setError('Invalid email or password');
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setError('');
    setIsGoogleLoading(true);

    try {
      const provider = new GoogleAuthProvider();
      const result = await signInWithPopup(auth, provider);

      // User signed in successfully
      const user = result.user;
      console.log('Google Sign-In successful:', user.email);

      // Login to auth context
      loginWithGoogle(
        user.email || '',
        user.displayName || user.email?.split('@')[0] || 'User',
        user.uid
      );

      // Redirect to dashboard
      router.push('/');
    } catch (err: any) {
      console.error('Google Sign-In error:', err);
      if (err.code === 'auth/popup-closed-by-user') {
        setError('Sign-in cancelled');
      } else if (err.code === 'auth/popup-blocked') {
        setError('Popup blocked. Please allow popups for this site.');
      } else {
        setError('Failed to sign in with Google. Please try again.');
      }
    } finally {
      setIsGoogleLoading(false);
    }
  };

  const handleForgotPassword = async () => {
    if (!resetEmail) {
      setResetMessage('Please enter your email address');
      return;
    }

    try {
      await sendPasswordResetEmail(auth, resetEmail);
      setResetMessage('Password reset email sent! Check your inbox.');
      setTimeout(() => {
        setForgotPasswordOpen(false);
        setResetEmail('');
        setResetMessage('');
      }, 3000);
    } catch (err: any) {
      if (err.code === 'auth/user-not-found') {
        setResetMessage('No account found with this email');
      } else if (err.code === 'auth/invalid-email') {
        setResetMessage('Invalid email address');
      } else {
        setResetMessage('Failed to send reset email. Please try again.');
      }
    }
  };

  return (
    <div className="min-h-screen h-screen overflow-hidden relative bg-gradient-to-br from-[#7B542F] via-[#B6771D] to-[#FF9D00] animate-gradient flex items-center justify-center p-4">
      {/* AI Generated Background Images with Animation */}
      <div className="absolute inset-0 overflow-hidden opacity-20">
        <div
          className="absolute inset-0 bg-cover bg-center animate-float"
          style={{
            backgroundImage: 'url(https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/project-uploads/b5f84b3c-0f2e-426a-87ed-2de33ac28ff6/generated_images/abstract-ai-neural-network-visualization-66510100-20251209044513.jpg)',
            backgroundBlendMode: 'overlay'
          }}
        />
        <div
          className="absolute inset-0 bg-cover bg-center animate-float-delayed"
          style={{
            backgroundImage: 'url(https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/project-uploads/b5f84b3c-0f2e-426a-87ed-2de33ac28ff6/generated_images/futuristic-ai-circuit-board-pattern-with-ff7fac98-20251209044514.jpg)',
            backgroundBlendMode: 'soft-light'
          }}
        />
      </div>

      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-[#FFCF71] opacity-20 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#FF9D00] opacity-20 rounded-full blur-3xl animate-float-delayed"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#B6771D] opacity-10 blob"></div>
      </div>

      {/* Floating Particles */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-[#FFCF71] rounded-full opacity-30 animate-pulse-slow"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
            }}
          />
        ))}
      </div>

      {/* Animated Text Elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-10 left-10 text-[#FFCF71] opacity-10 text-6xl font-bold animate-float">
          AI
        </div>
        <div className="absolute bottom-20 right-20 text-[#FF9D00] opacity-10 text-5xl font-bold animate-float-delayed">
          Compliance
        </div>
        <div className="absolute top-1/3 right-10 text-[#7B542F] opacity-10 text-4xl font-bold animate-pulse-slow">
          Secure
        </div>
        <div className="absolute bottom-1/3 left-20 text-[#B6771D] opacity-10 text-4xl font-bold animate-float">
          Monitor
        </div>
      </div>

      <Card className="w-full max-w-md relative z-10 backdrop-blur-sm bg-white/95 shadow-2xl border-2 border-[#FFCF71]/30 my-8">
        <div className="p-6">
          <div className="text-center mb-4">
            <Link href="/" className="inline-flex items-center justify-center mb-4 group w-full">
              <div className="relative w-16 h-16 transform group-hover:scale-110 transition-transform duration-300">
                <Image
                  src="/logo.webp"
                  alt="CastUpAi Logo"
                  fill
                  className="object-contain"
                />
              </div>
            </Link>
            <div className="flex items-center justify-center mb-2">
              <h1 className="text-3xl font-bold text-[#7B542F]">Welcome Back</h1>
            </div>
            <p className="text-[#8B6840]">Sign in to your AI compliance dashboard</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div className="bg-red-50 text-red-600 p-3 rounded-lg text-sm border border-red-200 animate-shake">
                {error}
              </div>
            )}

            <div className="space-y-2">
              <Label htmlFor="email" className="text-[#7B542F] font-medium">Email Address</Label>
              <Input
                id="email"
                type="email"
                placeholder="you@company.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="h-12 border-2 border-[#FFE4B8] focus:border-[#FF9D00] focus:ring-[#FF9D00] transition-all duration-300"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password" className="text-[#7B542F] font-medium">Password</Label>
              <Input
                id="password"
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="h-12 border-2 border-[#FFE4B8] focus:border-[#FF9D00] focus:ring-[#FF9D00] transition-all duration-300"
              />
            </div>

            <div className="flex items-center justify-between">
              <label className="flex items-center space-x-2">
                <input type="checkbox" className="rounded border-[#B6771D] text-[#FF9D00] focus:ring-[#FF9D00]" />
                <span className="text-sm text-[#8B6840]">Remember me</span>
              </label>
              <button
                type="button"
                onClick={() => setForgotPasswordOpen(true)}
                className="text-sm text-[#FF9D00] hover:text-[#B6771D] transition-colors font-medium"
              >
                Forgot password?
              </button>
            </div>

            <Button
              type="submit"
              disabled={isLoading}
              className="w-full bg-gradient-to-r from-[#7B542F] to-[#B6771D] hover:from-[#B6771D] hover:to-[#FF9D00] text-white h-12 font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Signing in...
                </>
              ) : (
                <>
                  <Shield className="w-4 h-4 mr-2" />
                  Sign In
                </>
              )}
            </Button>

            {/* Divider */}
            <div className="relative my-4">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t-2 border-[#FFE4B8]"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-4 bg-white text-[#8B6840] font-medium">Or continue with</span>
              </div>
            </div>

            {/* Google Sign-In Button */}
            <Button
              type="button"
              onClick={handleGoogleSignIn}
              disabled={isGoogleLoading || isLoading}
              variant="outline"
              className="w-full h-12 border-2 border-[#FFE4B8] hover:border-[#FF9D00] hover:bg-[#FFF9F0] transition-all duration-300 font-semibold"
            >
              {isGoogleLoading ? (
                <>
                  <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                  Signing in with Google...
                </>
              ) : (
                <>
                  <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24">
                    <path
                      fill="#4285F4"
                      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                    />
                    <path
                      fill="#34A853"
                      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                    />
                    <path
                      fill="#FBBC05"
                      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                    />
                    <path
                      fill="#EA4335"
                      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                    />
                  </svg>
                  Sign in with Google
                </>
              )}
            </Button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-sm text-[#8B6840]">
              Don't have an account?{' '}
              <Link href="/signup" className="text-[#FF9D00] font-semibold hover:text-[#B6771D] transition-colors hover:underline">
                Sign up for free
              </Link>
            </p>
          </div>

          {/* Decorative Elements */}
          <div className="absolute -top-2 -right-2 w-20 h-20 bg-gradient-to-br from-[#FF9D00] to-[#FFCF71] rounded-full blur-2xl opacity-40"></div>
          <div className="absolute -bottom-2 -left-2 w-20 h-20 bg-gradient-to-br from-[#7B542F] to-[#B6771D] rounded-full blur-2xl opacity-40"></div>
        </div>
      </Card>

      {/* Forgot Password Modal */}
      <Dialog open={forgotPasswordOpen} onOpenChange={setForgotPasswordOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold text-[#7B542F] flex items-center">
              <Shield className="w-5 h-5 mr-2 text-[#FF9D00]" />
              Reset Password
            </DialogTitle>
            <DialogDescription className="text-[#8B6840]">
              Enter your email address and we'll send you a password reset link
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 mt-4">
            {resetMessage && (
              <div className={`p-3 rounded-lg text-sm ${resetMessage.includes('sent')
                ? 'bg-green-50 text-green-600 border border-green-200'
                : 'bg-red-50 text-red-600 border border-red-200'
                }`}>
                {resetMessage}
              </div>
            )}

            <div>
              <Label htmlFor="reset-email" className="text-[#7B542F] font-medium">Email Address</Label>
              <Input
                id="reset-email"
                type="email"
                placeholder="you@company.com"
                value={resetEmail}
                onChange={(e) => setResetEmail(e.target.value)}
                className="mt-2 h-12 border-2 border-[#FFE4B8] focus:border-[#FF9D00] focus:ring-[#FF9D00]"
              />
            </div>

            <div className="flex items-center space-x-3 pt-2">
              <Button
                type="button"
                onClick={() => {
                  setForgotPasswordOpen(false);
                  setResetEmail('');
                  setResetMessage('');
                }}
                variant="outline"
                className="flex-1 border-2 border-[#FFE4B8] text-[#7B542F] hover:bg-[#FFF4E0]"
              >
                Cancel
              </Button>
              <Button
                type="button"
                onClick={handleForgotPassword}
                className="flex-1 bg-gradient-to-r from-[#7B542F] to-[#B6771D] hover:from-[#B6771D] hover:to-[#FF9D00] text-white"
              >
                Send Reset Link
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}