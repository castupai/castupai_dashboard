"use client";

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname, useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/contexts/AuthContext';
import {
  Shield,
  Zap,
  Target,
  CheckSquare,
  MessageSquare,
  Link2,
  Menu,
  X,
  LogOut,
  User,
  Sparkles,
  ChevronRight,
  LayoutDashboard,
  Settings
} from 'lucide-react';

interface DashboardLayoutProps {
  children: React.ReactNode;
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const { user, logout } = useAuth();

  const navigation = [
    {
      name: 'Overview',
      href: '/',
      icon: LayoutDashboard,
      description: 'Dashboard overview'
    },
    {
      name: 'AI Compliance Engine',
      href: '/ai-compliance',
      icon: Zap,
      description: 'Automated monitoring and reporting'
    },
    {
      name: 'Risk Assessment',
      href: '/risk-assessment',
      icon: Target,
      description: 'Predictive risk analysis and alerts'
    },
    {
      name: 'Audit Readiness',
      href: '/audit-readiness',
      icon: CheckSquare,
      description: 'Continuous tracking for audits'
    },
    {
      name: 'Collaboration Tools',
      href: '/collaboration',
      icon: MessageSquare,
      description: 'Multi-user workflow and reporting'
    },
    {
      name: 'System Integrations',
      href: '/integrations',
      icon: Link2,
      description: 'Connect with ERP, HR, Finance'
    }
  ];

  const handleLogout = () => {
    logout();
    router.push('/login');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FFF9F0] via-[#FFF4E0] to-[#FFE4B8] relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#FFCF71] opacity-10 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-[#FF9D00] opacity-10 rounded-full blur-3xl animate-float-delayed"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-[#B6771D] opacity-5 blob"></div>
      </div>

      {/* Desktop Sidebar */}
      <aside
        className={`fixed top-0 left-0 z-40 h-screen transition-all duration-300 ${sidebarOpen ? 'w-72' : 'w-20'
          } hidden lg:block`}
      >
        <div className="h-full bg-white/95 backdrop-blur-sm border-r-2 border-[#FFE4B8] shadow-xl">
          {/* Logo & Toggle - CENTERED & ENLARGED */}
          <div className="flex items-center justify-between p-4 border-b-2 border-[#FFE4B8] relative h-24">
            {sidebarOpen && (
              <Link href="/" className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 flex items-center justify-center group">
                <div className="relative w-20 h-20 group-hover:scale-110 transition-transform duration-300">
                  <Image
                    src="/logo.webp"
                    alt="CastUpAi Logo"
                    fill
                    className="object-contain"
                  />
                </div>
              </Link>
            )}
            <div className="ml-auto absolute right-4 top-1/2 transform -translate-y-1/2">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="text-[#7B542F] hover:bg-[#FFF4E0]"
              >
                {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </Button>
            </div>
          </div>

          {/* Navigation */}
          <nav className="p-4 space-y-2 overflow-y-auto h-[calc(100vh-240px)]">
            {navigation.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              return (
                <Link key={item.name} href={item.href}>
                  <div
                    className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-300 group ${isActive
                      ? 'bg-gradient-to-r from-[#7B542F] to-[#B6771D] text-white shadow-lg'
                      : 'text-[#7B542F] hover:bg-[#FFF4E0]'
                      }`}
                  >
                    <Icon className={`w-5 h-5 flex-shrink-0 ${isActive ? 'text-white' : 'text-[#FF9D00]'}`} />
                    {sidebarOpen && (
                      <div className="flex-1 min-w-0">
                        <p className={`text-sm font-medium truncate ${isActive ? 'text-white' : 'text-[#7B542F]'}`}>
                          {item.name}
                        </p>
                        <p className={`text-xs truncate ${isActive ? 'text-white/80' : 'text-[#8B6840]'}`}>
                          {item.description}
                        </p>
                      </div>
                    )}
                    {sidebarOpen && (
                      <ChevronRight className={`w-4 h-4 flex-shrink-0 ${isActive ? 'text-white' : 'text-[#8B6840] group-hover:text-[#FF9D00]'}`} />
                    )}
                  </div>
                </Link>
              );
            })}

            {/* Settings Link */}
            <Link href="/settings">
              <div
                className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-300 group ${pathname === '/settings'
                  ? 'bg-gradient-to-r from-[#7B542F] to-[#B6771D] text-white shadow-lg'
                  : 'text-[#7B542F] hover:bg-[#FFF4E0]'
                  }`}
              >
                <Settings className={`w-5 h-5 flex-shrink-0 ${pathname === '/settings' ? 'text-white' : 'text-[#FF9D00]'}`} />
                {sidebarOpen && (
                  <div className="flex-1 min-w-0">
                    <p className={`text-sm font-medium truncate ${pathname === '/settings' ? 'text-white' : 'text-[#7B542F]'}`}>
                      Settings
                    </p>
                    <p className={`text-xs truncate ${pathname === '/settings' ? 'text-white/80' : 'text-[#8B6840]'}`}>
                      Account & preferences
                    </p>
                  </div>
                )}
                {sidebarOpen && (
                  <ChevronRight className={`w-4 h-4 flex-shrink-0 ${pathname === '/settings' ? 'text-white' : 'text-[#8B6840] group-hover:text-[#FF9D00]'}`} />
                )}
              </div>
            </Link>
          </nav>

          {/* User Profile */}
          <div className="absolute bottom-0 left-0 right-0 p-4 border-t-2 border-[#FFE4B8] bg-white/95">
            {sidebarOpen ? (
              <div className="space-y-2">
                <Link href="/profile">
                  <div className="flex items-center space-x-3 p-3 bg-gradient-to-r from-[#FFF4E0] to-[#FFE4B8] rounded-lg hover:shadow-lg transition-all cursor-pointer">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#7B542F] to-[#FF9D00] text-white flex items-center justify-center font-bold shadow-lg">
                      {user?.name?.charAt(0).toUpperCase() || 'U'}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-[#7B542F] truncate">{user?.name || 'User'}</p>
                      <p className="text-xs text-[#8B6840] truncate">{user?.email || 'user@example.com'}</p>
                    </div>
                  </div>
                </Link>
                <Button
                  onClick={handleLogout}
                  variant="outline"
                  className="w-full border-2 border-[#FF9D00] text-[#7B542F] hover:bg-[#FF9D00] hover:text-white transition-all duration-300"
                >
                  <LogOut className="w-4 h-4 mr-2" />
                  Logout
                </Button>
              </div>
            ) : (
              <Button
                onClick={handleLogout}
                variant="ghost"
                size="icon"
                className="w-full text-[#7B542F] hover:bg-[#FFF4E0]"
              >
                <LogOut className="w-5 h-5" />
              </Button>
            )}
          </div>
        </div>
      </aside>

      {/* Mobile Header - CENTERED & ENLARGED */}
      <div className="lg:hidden fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b-2 border-[#FFE4B8] shadow-lg">
        <div className="flex items-center justify-between p-4 relative h-20">
          <div className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2">
            <Link href="/" className="flex items-center justify-center">
              <div className="relative w-14 h-14">
                <Image
                  src="/logo.webp"
                  alt="CastUpAi Logo"
                  fill
                  className="object-contain"
                />
              </div>
            </Link>
          </div>
          <div className="ml-auto">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-[#7B542F]"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-40 bg-white/95 backdrop-blur-sm pt-20 flex flex-col">
          <nav className="p-4 space-y-2 flex-1 overflow-y-auto">
            {navigation.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <div
                    className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-300 ${isActive
                      ? 'bg-gradient-to-r from-[#7B542F] to-[#B6771D] text-white shadow-lg'
                      : 'text-[#7B542F] hover:bg-[#FFF4E0]'
                      }`}
                  >
                    <Icon className={`w-5 h-5 ${isActive ? 'text-white' : 'text-[#FF9D00]'}`} />
                    <div className="flex-1">
                      <p className={`text-sm font-medium ${isActive ? 'text-white' : 'text-[#7B542F]'}`}>
                        {item.name}
                      </p>
                      <p className={`text-xs ${isActive ? 'text-white/80' : 'text-[#8B6840]'}`}>
                        {item.description}
                      </p>
                    </div>
                  </div>
                </Link>
              );
            })}

            <Link href="/settings" onClick={() => setMobileMenuOpen(false)}>
              <div
                className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-300 ${pathname === '/settings'
                  ? 'bg-gradient-to-r from-[#7B542F] to-[#B6771D] text-white shadow-lg'
                  : 'text-[#7B542F] hover:bg-[#FFF4E0]'
                  }`}
              >
                <Settings className={`w-5 h-5 ${pathname === '/settings' ? 'text-white' : 'text-[#FF9D00]'}`} />
                <div className="flex-1">
                  <p className={`text-sm font-medium ${pathname === '/settings' ? 'text-white' : 'text-[#7B542F]'}`}>
                    Settings
                  </p>
                  <p className={`text-xs ${pathname === '/settings' ? 'text-white/80' : 'text-[#8B6840]'}`}>
                    Account & preferences
                  </p>
                </div>
              </div>
            </Link>
          </nav>
          <div className="p-4 border-t-2 border-[#FFE4B8] shrink-0">
            <Link href="/profile" onClick={() => setMobileMenuOpen(false)}>
              <div className="flex items-center space-x-3 p-3 bg-gradient-to-r from-[#FFF4E0] to-[#FFE4B8] rounded-lg mb-3 hover:shadow-lg transition-all">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#7B542F] to-[#FF9D00] text-white flex items-center justify-center font-bold shadow-lg">
                  {user?.name?.charAt(0).toUpperCase() || 'U'}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-[#7B542F]">{user?.name || 'User'}</p>
                  <p className="text-xs text-[#8B6840]">{user?.email || 'user@example.com'}</p>
                </div>
              </div>
            </Link>
            <Button
              onClick={() => {
                handleLogout();
                setMobileMenuOpen(false);
              }}
              variant="outline"
              className="w-full border-2 border-[#FF9D00] text-[#7B542F] hover:bg-[#FF9D00] hover:text-white"
            >
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main
        className={`transition-all duration-300 ${sidebarOpen ? 'lg:ml-72' : 'lg:ml-20'
          } pt-20 lg:pt-6 relative z-10`}
      >
        {children}
      </main>
    </div>
  );
}