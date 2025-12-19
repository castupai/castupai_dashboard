"use client";

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import DashboardLayout from '@/components/DashboardLayout';
import { useAuth } from '@/contexts/AuthContext';
import {
  Settings,
  User,
  Bell,
  Shield,
  Database,
  Mail,
  Lock,
  Palette,
  Globe,
  Save,
  RefreshCw,
  CheckCircle,
  AlertCircle
} from 'lucide-react';
import { toast } from 'sonner';

export default function SettingsPage() {
  const { isAuthenticated, isLoading, user } = useAuth();
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('profile');
  const [isSaving, setIsSaving] = useState(false);

  // Profile settings
  const [profileData, setProfileData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    company: 'CastUpAi Corp',
    role: 'Compliance Manager',
    phone: '+1 (555) 123-4567',
    timezone: 'America/New_York'
  });

  // Notification settings
  const [notifications, setNotifications] = useState({
    emailAlerts: true,
    complianceUpdates: true,
    riskAlerts: true,
    auditReminders: true,
    weeklyReports: false,
    securityNotifications: true
  });

  // Security settings
  const [security, setSecurity] = useState({
    twoFactorAuth: false,
    sessionTimeout: '30',
    passwordExpiry: '90'
  });

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push('/login');
    }
  }, [isAuthenticated, isLoading, router]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-4 border-[#FF9D00] border-t-transparent mx-auto mb-4"></div>
          <p className="text-[#7B542F] font-medium">Loading...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) return null;

  const handleSaveProfile = async () => {
    setIsSaving(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    toast.success('Profile settings saved successfully!', {
      description: 'Your changes have been applied.',
      icon: <CheckCircle className="w-4 h-4" />
    });
    setIsSaving(false);
  };

  const handleSaveNotifications = async () => {
    setIsSaving(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    toast.success('Notification preferences updated!', {
      icon: <CheckCircle className="w-4 h-4" />
    });
    setIsSaving(false);
  };

  const handleSaveSecurity = async () => {
    setIsSaving(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    toast.success('Security settings updated successfully!', {
      icon: <CheckCircle className="w-4 h-4" />
    });
    setIsSaving(false);
  };

  const tabs = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'security', label: 'Security', icon: Shield },
    { id: 'integrations', label: 'Integrations', icon: Database },
    { id: 'appearance', label: 'Appearance', icon: Palette }
  ];

  return (
    <DashboardLayout>
      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="flex items-center space-x-3 mb-6">
          <Settings className="w-8 h-8 text-[#FF9D00]" />
          <div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-[#7B542F] via-[#B6771D] to-[#FF9D00] bg-clip-text text-transparent">
              Settings
            </h1>
            <p className="text-[#8B6840]">Manage your account and preferences</p>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex space-x-2 border-b-2 border-[#FFE4B8] overflow-x-auto pb-2">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-t-lg transition-all duration-300 ${activeTab === tab.id
                    ? 'bg-gradient-to-r from-[#7B542F] to-[#B6771D] text-white shadow-lg'
                    : 'text-[#7B542F] hover:bg-[#FFF4E0]'
                  }`}
              >
                <Icon className="w-4 h-4" />
                <span className="text-sm font-medium whitespace-nowrap">{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Profile Tab */}
        {activeTab === 'profile' && (
          <Card className="p-6 border-2 border-[#FFE4B8] bg-white/80 backdrop-blur-sm">
            <div className="flex items-center space-x-3 mb-6">
              <User className="w-6 h-6 text-[#FF9D00]" />
              <h2 className="text-xl font-bold text-[#7B542F]">Profile Information</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label className="text-[#7B542F] font-medium">Full Name</Label>
                <Input
                  value={profileData.name}
                  onChange={(e) => setProfileData({ ...profileData, name: e.target.value })}
                  className="border-2 border-[#FFE4B8] focus:border-[#FF9D00]"
                />
              </div>

              <div className="space-y-2">
                <Label className="text-[#7B542F] font-medium">Email Address</Label>
                <Input
                  type="email"
                  value={profileData.email}
                  onChange={(e) => setProfileData({ ...profileData, email: e.target.value })}
                  className="border-2 border-[#FFE4B8] focus:border-[#FF9D00]"
                />
              </div>

              <div className="space-y-2">
                <Label className="text-[#7B542F] font-medium">Company</Label>
                <Input
                  value={profileData.company}
                  onChange={(e) => setProfileData({ ...profileData, company: e.target.value })}
                  className="border-2 border-[#FFE4B8] focus:border-[#FF9D00]"
                />
              </div>

              <div className="space-y-2">
                <Label className="text-[#7B542F] font-medium">Role</Label>
                <Input
                  value={profileData.role}
                  onChange={(e) => setProfileData({ ...profileData, role: e.target.value })}
                  className="border-2 border-[#FFE4B8] focus:border-[#FF9D00]"
                />
              </div>

              <div className="space-y-2">
                <Label className="text-[#7B542F] font-medium">Phone Number</Label>
                <Input
                  value={profileData.phone}
                  onChange={(e) => setProfileData({ ...profileData, phone: e.target.value })}
                  className="border-2 border-[#FFE4B8] focus:border-[#FF9D00]"
                />
              </div>

              <div className="space-y-2">
                <Label className="text-[#7B542F] font-medium">Timezone</Label>
                <select
                  value={profileData.timezone}
                  onChange={(e) => setProfileData({ ...profileData, timezone: e.target.value })}
                  className="w-full px-3 py-2 border-2 border-[#FFE4B8] rounded-md focus:border-[#FF9D00] focus:outline-none text-[#7B542F]"
                >
                  <option value="America/New_York">Eastern Time (ET)</option>
                  <option value="America/Chicago">Central Time (CT)</option>
                  <option value="America/Denver">Mountain Time (MT)</option>
                  <option value="America/Los_Angeles">Pacific Time (PT)</option>
                </select>
              </div>
            </div>

            <div className="mt-6 flex space-x-3">
              <Button
                onClick={handleSaveProfile}
                disabled={isSaving}
                className="bg-gradient-to-r from-[#7B542F] to-[#B6771D] hover:from-[#B6771D] hover:to-[#FF9D00] text-white"
              >
                {isSaving ? (
                  <>
                    <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                    Saving...
                  </>
                ) : (
                  <>
                    <Save className="w-4 h-4 mr-2" />
                    Save Changes
                  </>
                )}
              </Button>
              <Button
                variant="outline"
                className="border-2 border-[#FFE4B8] text-[#7B542F] hover:bg-[#FFF4E0]"
              >
                Cancel
              </Button>
            </div>
          </Card>
        )}

        {/* Notifications Tab */}
        {activeTab === 'notifications' && (
          <Card className="p-6 border-2 border-[#FFE4B8] bg-white/80 backdrop-blur-sm">
            <div className="flex items-center space-x-3 mb-6">
              <Bell className="w-6 h-6 text-[#FF9D00]" />
              <h2 className="text-xl font-bold text-[#7B542F]">Notification Preferences</h2>
            </div>

            <div className="space-y-4">
              {Object.entries(notifications).map(([key, value]) => (
                <div key={key} className="flex items-center justify-between p-4 border-2 border-[#FFE4B8] rounded-lg hover:bg-[#FFF9F0] transition-all">
                  <div className="flex items-center space-x-3">
                    <Mail className="w-5 h-5 text-[#FF9D00]" />
                    <div>
                      <p className="font-medium text-[#7B542F]">
                        {key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
                      </p>
                      <p className="text-xs text-[#8B6840]">
                        Receive notifications via email
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => setNotifications({ ...notifications, [key]: !value })}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${value ? 'bg-gradient-to-r from-[#7B542F] to-[#B6771D]' : 'bg-gray-300'
                      }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${value ? 'translate-x-6' : 'translate-x-1'
                        }`}
                    />
                  </button>
                </div>
              ))}
            </div>

            <div className="mt-6">
              <Button
                onClick={handleSaveNotifications}
                disabled={isSaving}
                className="bg-gradient-to-r from-[#7B542F] to-[#B6771D] hover:from-[#B6771D] hover:to-[#FF9D00] text-white"
              >
                {isSaving ? (
                  <>
                    <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                    Saving...
                  </>
                ) : (
                  <>
                    <Save className="w-4 h-4 mr-2" />
                    Save Preferences
                  </>
                )}
              </Button>
            </div>
          </Card>
        )}

        {/* Security Tab */}
        {activeTab === 'security' && (
          <Card className="p-6 border-2 border-[#FFE4B8] bg-white/80 backdrop-blur-sm">
            <div className="flex items-center space-x-3 mb-6">
              <Shield className="w-6 h-6 text-[#FF9D00]" />
              <h2 className="text-xl font-bold text-[#7B542F]">Security Settings</h2>
            </div>

            <div className="space-y-6">
              {/* Two Factor Auth */}
              <div className="flex items-center justify-between p-4 border-2 border-[#FFE4B8] rounded-lg">
                <div className="flex items-center space-x-3">
                  <Lock className="w-5 h-5 text-[#FF9D00]" />
                  <div>
                    <p className="font-medium text-[#7B542F]">Two-Factor Authentication</p>
                    <p className="text-xs text-[#8B6840]">Add an extra layer of security</p>
                  </div>
                </div>
                <button
                  onClick={() => {
                    setSecurity({ ...security, twoFactorAuth: !security.twoFactorAuth });
                    toast.success(
                      !security.twoFactorAuth ? '2FA enabled successfully!' : '2FA disabled',
                      { icon: <Shield className="w-4 h-4" /> }
                    );
                  }}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${security.twoFactorAuth ? 'bg-gradient-to-r from-[#7B542F] to-[#B6771D]' : 'bg-gray-300'
                    }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${security.twoFactorAuth ? 'translate-x-6' : 'translate-x-1'
                      }`}
                  />
                </button>
              </div>

              {/* Session Timeout */}
              <div className="space-y-2">
                <Label className="text-[#7B542F] font-medium">Session Timeout (minutes)</Label>
                <Input
                  type="number"
                  value={security.sessionTimeout}
                  onChange={(e) => setSecurity({ ...security, sessionTimeout: e.target.value })}
                  className="border-2 border-[#FFE4B8] focus:border-[#FF9D00]"
                />
                <p className="text-xs text-[#8B6840]">Auto logout after this period of inactivity</p>
              </div>

              {/* Password Expiry */}
              <div className="space-y-2">
                <Label className="text-[#7B542F] font-medium">Password Expiry (days)</Label>
                <Input
                  type="number"
                  value={security.passwordExpiry}
                  onChange={(e) => setSecurity({ ...security, passwordExpiry: e.target.value })}
                  className="border-2 border-[#FFE4B8] focus:border-[#FF9D00]"
                />
                <p className="text-xs text-[#8B6840]">Require password change after this period</p>
              </div>

              {/* Change Password */}
              <div className="p-4 border-2 border-[#FFE4B8] rounded-lg bg-[#FFF9F0]">
                <h3 className="font-medium text-[#7B542F] mb-4">Change Password</h3>
                <div className="space-y-3">
                  <Input
                    type="password"
                    placeholder="Current Password"
                    className="border-2 border-[#FFE4B8] focus:border-[#FF9D00]"
                  />
                  <Input
                    type="password"
                    placeholder="New Password"
                    className="border-2 border-[#FFE4B8] focus:border-[#FF9D00]"
                  />
                  <Input
                    type="password"
                    placeholder="Confirm New Password"
                    className="border-2 border-[#FFE4B8] focus:border-[#FF9D00]"
                  />
                  <Button
                    onClick={() => toast.success('Password updated successfully!', {
                      icon: <CheckCircle className="w-4 h-4" />
                    })}
                    className="bg-gradient-to-r from-[#7B542F] to-[#B6771D] hover:from-[#B6771D] hover:to-[#FF9D00] text-white"
                  >
                    <Lock className="w-4 h-4 mr-2" />
                    Update Password
                  </Button>
                </div>
              </div>
            </div>

            <div className="mt-6">
              <Button
                onClick={handleSaveSecurity}
                disabled={isSaving}
                className="bg-gradient-to-r from-[#7B542F] to-[#B6771D] hover:from-[#B6771D] hover:to-[#FF9D00] text-white"
              >
                {isSaving ? (
                  <>
                    <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                    Saving...
                  </>
                ) : (
                  <>
                    <Save className="w-4 h-4 mr-2" />
                    Save Security Settings
                  </>
                )}
              </Button>
            </div>
          </Card>
        )}

        {/* Integrations Tab */}
        {activeTab === 'integrations' && (
          <Card className="p-6 border-2 border-[#FFE4B8] bg-white/80 backdrop-blur-sm">
            <div className="flex items-center space-x-3 mb-6">
              <Database className="w-6 h-6 text-[#FF9D00]" />
              <h2 className="text-xl font-bold text-[#7B542F]">Integration Management</h2>
            </div>

            <div className="text-center py-8">
              <Database className="w-16 h-16 text-[#FF9D00] mx-auto mb-4" />
              <p className="text-[#8B6840] mb-4">Configure your integrations</p>
              <Button
                onClick={() => router.push('/integrations')}
                className="bg-gradient-to-r from-[#7B542F] to-[#B6771D] hover:from-[#B6771D] hover:to-[#FF9D00] text-white"
              >
                Go to Integrations
              </Button>
            </div>
          </Card>
        )}

        {/* Appearance Tab */}
        {activeTab === 'appearance' && (
          <Card className="p-6 border-2 border-[#FFE4B8] bg-white/80 backdrop-blur-sm">
            <div className="flex items-center space-x-3 mb-6">
              <Palette className="w-6 h-6 text-[#FF9D00]" />
              <h2 className="text-xl font-bold text-[#7B542F]">Appearance</h2>
            </div>

            <div className="space-y-6">
              <div className="space-y-2">
                <Label className="text-[#7B542F] font-medium">Theme</Label>
                <div className="grid grid-cols-1 gap-4">
                  <button className="p-4 border-2 border-[#FF9D00] rounded-lg bg-white hover:shadow-lg transition-all">
                    <div className="w-full h-20 bg-gradient-to-br from-[#FFF9F0] to-[#FFE4B8] rounded mb-2"></div>
                    <p className="text-sm font-medium text-[#7B542F]">Light Mode</p>
                  </button>
                </div>
              </div>

              <div className="space-y-2">
                <Label className="text-[#7B542F] font-medium">Language</Label>
                <select className="w-full px-3 py-2 border-2 border-[#FFE4B8] rounded-md focus:border-[#FF9D00] focus:outline-none text-[#7B542F]">
                  <option value="en">English</option>
                  <option value="es">Spanish</option>
                  <option value="fr">French</option>
                  <option value="de">German</option>
                </select>
              </div>
            </div>
          </Card>
        )}
      </div>
    </DashboardLayout>
  );
}
