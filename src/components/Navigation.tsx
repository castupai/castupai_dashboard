"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/contexts/AuthContext';
import { Menu, X, Shield, Sparkles } from 'lucide-react';
import { useState } from 'react';

export default function Navigation() {
  const pathname = usePathname();
  const { isAuthenticated, logout, user } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b-2 border-[#FFE4B8] shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2 group">
            <div className="bg-gradient-to-br from-[#7B542F] to-[#B6771D] p-2 rounded-lg group-hover:scale-110 transition-transform duration-300 shadow-lg">
              <Shield className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-[#7B542F] to-[#FF9D00] bg-clip-text text-transparent">CastUpAi</span>
          </Link>

          {/* Auth Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            {isAuthenticated ? (
              <>
                <Link href="/">
                  <Button variant="ghost" className="text-[#7B542F] hover:text-[#FF9D00] hover:bg-[#FFF4E0] transition-all duration-300">
                    <Sparkles className="w-4 h-4 mr-2 text-[#FF9D00]" />
                    Dashboard
                  </Button>
                </Link>
                <Button
                  onClick={logout}
                  variant="outline"
                  className="border-2 border-[#B6771D] text-[#7B542F] hover:bg-[#B6771D] hover:text-white transition-all duration-300 shadow-md"
                >
                  Logout
                </Button>
              </>
            ) : (
              <>
                <Link href="/login">
                  <Button variant="ghost" className="text-[#7B542F] hover:text-[#FF9D00] hover:bg-[#FFF4E0] transition-all duration-300">
                    Login
                  </Button>
                </Link>
                <Link href="/signup">
                  <Button className="bg-gradient-to-r from-[#FF9D00] to-[#FFCF71] text-white hover:from-[#B6771D] hover:to-[#FF9D00] shadow-lg transform hover:scale-105 transition-all duration-300">
                    Get Started
                  </Button>
                </Link>
              </>
            )}
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2 hover:bg-[#FFF4E0] rounded-lg transition-colors duration-300"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6 text-[#7B542F]" />
            ) : (
              <Menu className="w-6 h-6 text-[#7B542F]" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t-2 border-[#FFE4B8] shadow-xl animate-in slide-in-from-top duration-300">
          <div className="px-4 py-4 space-y-3">
            <div className="pt-4 space-y-2">
              {isAuthenticated ? (
                <>
                  <Link href="/" onClick={() => setMobileMenuOpen(false)}>
                    <Button className="w-full bg-gradient-to-r from-[#7B542F] to-[#B6771D] text-white shadow-md">
                      <Sparkles className="w-4 h-4 mr-2" />
                      Dashboard
                    </Button>
                  </Link>
                  <Button
                    onClick={() => {
                      logout();
                      setMobileMenuOpen(false);
                    }}
                    variant="outline"
                    className="w-full border-2 border-[#B6771D] text-[#7B542F]"
                  >
                    Logout
                  </Button>
                </>
              ) : (
                <>
                  <Link href="/login" onClick={() => setMobileMenuOpen(false)}>
                    <Button variant="outline" className="w-full border-2 border-[#B6771D] text-[#7B542F]">
                      Login
                    </Button>
                  </Link>
                  <Link href="/signup" onClick={() => setMobileMenuOpen(false)}>
                    <Button className="w-full bg-gradient-to-r from-[#FF9D00] to-[#FFCF71] text-white shadow-md">
                      Get Started
                    </Button>
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}