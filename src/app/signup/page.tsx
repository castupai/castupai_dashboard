"use client";

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card } from '@/components/ui/card';
import { Shield, Loader2, Sparkles, Rocket } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';

export default function SignupPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { signup } = useAuth();
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      if (!name || !email || !password || !confirmPassword) {
        setError('Please fill in all fields');
        setIsLoading(false);
        return;
      }

      if (password !== confirmPassword) {
        setError('Passwords do not match');
        setIsLoading(false);
        return;
      }

      if (password.length < 8) {
        setError('Password must be at least 8 characters');
        setIsLoading(false);
        return;
      }

      await signup(name, email, password);
      router.push('/');
    } catch (err) {
      setError('Failed to create account. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen h-screen relative overflow-hidden bg-gradient-to-br from-[#7B542F] via-[#B6771D] to-[#FF9D00] animate-gradient flex items-center justify-center p-4">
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
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-10 right-20 w-80 h-80 bg-[#FFCF71] opacity-20 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-10 left-20 w-[500px] h-[500px] bg-[#7B542F] opacity-20 rounded-full blur-3xl animate-float-delayed"></div>
        <div className="absolute top-1/3 right-1/3 w-64 h-64 bg-[#FF9D00] opacity-15 blob"></div>
      </div>

      {/* Floating Particles */}
      <div className="absolute inset-0">
        {[...Array(25)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-[#FFCF71] rounded-full opacity-30 animate-pulse-slow"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 4}s`,
            }}
          />
        ))}
      </div>

      {/* Animated Text Elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-20 right-10 text-[#FFCF71] opacity-10 text-5xl font-bold animate-float">
          Secure
        </div>
        <div className="absolute bottom-32 left-10 text-[#FF9D00] opacity-10 text-6xl font-bold animate-float-delayed">
          AI
        </div>
        <div className="absolute top-1/2 left-10 text-[#7B542F] opacity-10 text-4xl font-bold animate-pulse-slow">
          Smart
        </div>
        <div className="absolute bottom-20 right-20 text-[#B6771D] opacity-10 text-5xl font-bold animate-float">
          Fast
        </div>
      </div>

      <Card className="w-full max-w-md p-6 relative z-10 backdrop-blur-sm bg-white/95 shadow-2xl border-2 border-[#FFCF71]/30">
        <div className="text-center mb-4">
          <Link href="/" className="inline-flex items-center justify-center mb-2 group w-full">
            <div className="relative w-16 h-16 transform group-hover:scale-110 group-hover:rotate-12 transition-all duration-300">
              <Image
                src="/logo.webp"
                alt="CastUpAi Logo"
                fill
                className="object-contain"
              />
            </div>
          </Link>
          <div className="flex items-center justify-center mb-1">
            <h1 className="text-2xl font-bold text-[#7B542F]">Get Started</h1>
          </div>
          <p className="text-sm text-[#8B6840]">Create your AI-powered compliance account</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3">
          {error && (
            <div className="bg-red-50 text-red-600 p-2 rounded-lg text-xs border border-red-200 animate-shake">
              {error}
            </div>
          )}

          <div className="space-y-1">
            <Label htmlFor="name" className="text-[#7B542F] font-medium text-xs">Full Name</Label>
            <Input
              id="name"
              type="text"
              placeholder="John Doe"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="h-10 border-2 border-[#FFE4B8] focus:border-[#FF9D00] focus:ring-[#FF9D00] transition-all duration-300 text-sm"
            />
          </div>

          <div className="space-y-1">
            <Label htmlFor="email" className="text-[#7B542F] font-medium text-xs">Email Address</Label>
            <Input
              id="email"
              type="email"
              placeholder="you@company.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="h-10 border-2 border-[#FFE4B8] focus:border-[#FF9D00] focus:ring-[#FF9D00] transition-all duration-300 text-sm"
            />
          </div>

          <div className="space-y-1">
            <Label htmlFor="password" className="text-[#7B542F] font-medium text-xs">Password</Label>
            <Input
              id="password"
              type="password"
              placeholder="At least 8 characters"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="h-10 border-2 border-[#FFE4B8] focus:border-[#FF9D00] focus:ring-[#FF9D00] transition-all duration-300 text-sm"
            />
          </div>

          <div className="space-y-1">
            <Label htmlFor="confirmPassword" className="text-[#7B542F] font-medium text-xs">Confirm Password</Label>
            <Input
              id="confirmPassword"
              type="password"
              placeholder="Re-enter your password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
              className="h-10 border-2 border-[#FFE4B8] focus:border-[#FF9D00] focus:ring-[#FF9D00] transition-all duration-300 text-sm"
            />
          </div>

          <Button
            type="submit"
            disabled={isLoading}
            className="w-full bg-gradient-to-r from-[#7B542F] to-[#B6771D] hover:from-[#B6771D] hover:to-[#FF9D00] text-white h-10 font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 text-sm"
          >
            {isLoading ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Creating account...
              </>
            ) : (
              <>
                <Rocket className="w-4 h-4 mr-2" />
                Create Account
              </>
            )}
          </Button>
        </form>

        <div className="mt-4 text-center">
          <p className="text-xs text-[#8B6840]">
            Already have an account?{' '}
            <Link href="/login" className="text-[#FF9D00] font-semibold hover:text-[#B6771D] transition-colors hover:underline">
              Sign in
            </Link>
          </p>
        </div>

        {/* Decorative Elements */}
        <div className="absolute -top-2 -right-2 w-20 h-20 bg-gradient-to-br from-[#FF9D00] to-[#FFCF71] rounded-full blur-2xl opacity-40"></div>
        <div className="absolute -bottom-2 -left-2 w-20 h-20 bg-gradient-to-br from-[#7B542F] to-[#B6771D] rounded-full blur-2xl opacity-40"></div>
      </Card>
    </div>
  );
}