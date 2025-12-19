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
  User,
  Mail,
  Phone,
  Building,
  Briefcase,
  MapPin,
  Calendar,
  Shield,
  Award,
  Activity,
  CheckCircle,
  Camera,
  Save,
  RefreshCw,
  Clock,
  TrendingUp
} from 'lucide-react';
import { toast } from 'sonner';

export default function ProfilePage() {
  const { isAuthenticated, isLoading, user } = useAuth();
  const router = useRouter();
  const [isSaving, setIsSaving] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  
  const [profileData, setProfileData] = useState({
    name: user?.name || 'Demo User',
    email: user?.email || 'demo@castupai.com',
    phone: '+1 (555) 123-4567',
    company: 'CastUpAi Corporation',
    role: 'Compliance Manager',
    department: 'Risk & Compliance',
    location: 'New York, NY',
    joinDate: 'January 2024',
    bio: 'Experienced compliance professional with 10+ years in regulatory frameworks and risk management.'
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

  const handleSave = async () => {
    setIsSaving(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    toast.success('Profile updated successfully!', {
      description: 'Your changes have been saved.',
      icon: <CheckCircle className="w-4 h-4" />
    });
    setIsSaving(false);
    setIsEditing(false);
  };

  const stats = [
    { label: 'Assessments Completed', value: '47', icon: CheckCircle, color: 'text-green-600' },
    { label: 'Active Projects', value: '12', icon: Activity, color: 'text-[#FF9D00]' },
    { label: 'Compliance Score', value: '94%', icon: TrendingUp, color: 'text-[#B6771D]' },
    { label: 'Certifications', value: '8', icon: Award, color: 'text-[#7B542F]' }
  ];

  const recentActivity = [
    { action: 'Completed GDPR assessment', time: '2 hours ago', icon: CheckCircle },
    { action: 'Updated risk matrix', time: '5 hours ago', icon: Activity },
    { action: 'Generated compliance report', time: '1 day ago', icon: Shield },
    { action: 'Reviewed audit findings', time: '2 days ago', icon: Award }
  ];

  const certifications = [
    { name: 'CIPP/E - Certified Information Privacy Professional', issuer: 'IAPP', year: '2022' },
    { name: 'CISSP - Certified Information Systems Security Professional', issuer: 'ISC2', year: '2021' },
    { name: 'CISA - Certified Information Systems Auditor', issuer: 'ISACA', year: '2020' },
    { name: 'ISO 27001 Lead Auditor', issuer: 'BSI', year: '2019' }
  ];

  return (
    <DashboardLayout>
      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="flex items-center space-x-3 mb-6">
          <User className="w-8 h-8 text-[#FF9D00]" />
          <div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-[#7B542F] via-[#B6771D] to-[#FF9D00] bg-clip-text text-transparent">
              My Profile
            </h1>
            <p className="text-[#8B6840]">View and manage your account information</p>
          </div>
        </div>

        {/* Profile Header Card */}
        <Card className="p-6 border-2 border-[#FFE4B8] bg-gradient-to-br from-white to-[#FFF9F0]">
          <div className="flex flex-col md:flex-row items-center md:items-start space-y-4 md:space-y-0 md:space-x-6">
            {/* Profile Picture */}
            <div className="relative group">
              <div className="w-32 h-32 rounded-full bg-gradient-to-br from-[#7B542F] via-[#B6771D] to-[#FF9D00] flex items-center justify-center text-white text-4xl font-bold shadow-xl">
                {profileData.name.charAt(0).toUpperCase()}
              </div>
              <button className="absolute bottom-0 right-0 bg-white p-2 rounded-full border-2 border-[#FF9D00] shadow-lg hover:bg-[#FFF4E0] transition-all group-hover:scale-110">
                <Camera className="w-4 h-4 text-[#FF9D00]" />
              </button>
            </div>

            {/* Profile Info */}
            <div className="flex-1 text-center md:text-left">
              <h2 className="text-2xl font-bold text-[#7B542F] mb-2">{profileData.name}</h2>
              <div className="space-y-2">
                <div className="flex items-center justify-center md:justify-start space-x-2 text-[#8B6840]">
                  <Briefcase className="w-4 h-4 text-[#FF9D00]" />
                  <span>{profileData.role} • {profileData.department}</span>
                </div>
                <div className="flex items-center justify-center md:justify-start space-x-2 text-[#8B6840]">
                  <Building className="w-4 h-4 text-[#FF9D00]" />
                  <span>{profileData.company}</span>
                </div>
                <div className="flex items-center justify-center md:justify-start space-x-2 text-[#8B6840]">
                  <MapPin className="w-4 h-4 text-[#FF9D00]" />
                  <span>{profileData.location}</span>
                </div>
                <div className="flex items-center justify-center md:justify-start space-x-2 text-[#8B6840]">
                  <Calendar className="w-4 h-4 text-[#FF9D00]" />
                  <span>Joined {profileData.joinDate}</span>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col space-y-2">
              {!isEditing ? (
                <Button
                  onClick={() => setIsEditing(true)}
                  className="bg-gradient-to-r from-[#7B542F] to-[#B6771D] hover:from-[#B6771D] hover:to-[#FF9D00] text-white"
                >
                  <User className="w-4 h-4 mr-2" />
                  Edit Profile
                </Button>
              ) : (
                <>
                  <Button
                    onClick={handleSave}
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
                    onClick={() => setIsEditing(false)}
                    variant="outline"
                    className="border-2 border-[#FFE4B8] text-[#7B542F] hover:bg-[#FFF4E0]"
                  >
                    Cancel
                  </Button>
                </>
              )}
              <Button
                onClick={() => router.push('/settings')}
                variant="outline"
                className="border-2 border-[#FF9D00] text-[#7B542F] hover:bg-[#FF9D00] hover:text-white"
              >
                <Shield className="w-4 h-4 mr-2" />
                Settings
              </Button>
            </div>
          </div>
        </Card>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <Card key={index} className="p-6 border-2 border-[#FFE4B8] bg-white/80 backdrop-blur-sm hover:shadow-xl transition-all duration-300 transform hover:scale-105">
                <div className="flex items-center justify-between mb-2">
                  <Icon className={`w-8 h-8 ${stat.color}`} />
                </div>
                <p className="text-3xl font-bold text-[#7B542F] mb-1">{stat.value}</p>
                <p className="text-sm text-[#8B6840]">{stat.label}</p>
              </Card>
            );
          })}
        </div>

        {/* Profile Details & Activity */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Profile Details */}
          <Card className="p-6 border-2 border-[#FFE4B8] bg-white/80 backdrop-blur-sm">
            <h3 className="text-xl font-bold text-[#7B542F] mb-6 flex items-center">
              <User className="w-5 h-5 mr-2 text-[#FF9D00]" />
              Profile Details
            </h3>
            
            {isEditing ? (
              <div className="space-y-4">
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
                  <Label className="text-[#7B542F] font-medium">Phone Number</Label>
                  <Input
                    value={profileData.phone}
                    onChange={(e) => setProfileData({ ...profileData, phone: e.target.value })}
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
                  <Label className="text-[#7B542F] font-medium">Bio</Label>
                  <textarea
                    value={profileData.bio}
                    onChange={(e) => setProfileData({ ...profileData, bio: e.target.value })}
                    rows={4}
                    className="w-full px-3 py-2 border-2 border-[#FFE4B8] rounded-md focus:border-[#FF9D00] focus:outline-none text-[#7B542F]"
                  />
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="flex items-start space-x-3 p-3 border-2 border-[#FFE4B8] rounded-lg bg-[#FFF9F0]">
                  <Mail className="w-5 h-5 text-[#FF9D00] mt-0.5" />
                  <div>
                    <p className="text-xs text-[#8B6840] mb-1">Email</p>
                    <p className="text-sm font-medium text-[#7B542F]">{profileData.email}</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3 p-3 border-2 border-[#FFE4B8] rounded-lg bg-[#FFF9F0]">
                  <Phone className="w-5 h-5 text-[#FF9D00] mt-0.5" />
                  <div>
                    <p className="text-xs text-[#8B6840] mb-1">Phone</p>
                    <p className="text-sm font-medium text-[#7B542F]">{profileData.phone}</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3 p-3 border-2 border-[#FFE4B8] rounded-lg bg-[#FFF9F0]">
                  <Briefcase className="w-5 h-5 text-[#FF9D00] mt-0.5" />
                  <div>
                    <p className="text-xs text-[#8B6840] mb-1">Department</p>
                    <p className="text-sm font-medium text-[#7B542F]">{profileData.department}</p>
                  </div>
                </div>
                
                <div className="p-3 border-2 border-[#FFE4B8] rounded-lg bg-[#FFF9F0]">
                  <p className="text-xs text-[#8B6840] mb-2">Bio</p>
                  <p className="text-sm text-[#7B542F]">{profileData.bio}</p>
                </div>
              </div>
            )}
          </Card>

          {/* Recent Activity */}
          <Card className="p-6 border-2 border-[#FFE4B8] bg-white/80 backdrop-blur-sm">
            <h3 className="text-xl font-bold text-[#7B542F] mb-6 flex items-center">
              <Activity className="w-5 h-5 mr-2 text-[#FF9D00]" />
              Recent Activity
            </h3>
            
            <div className="space-y-3">
              {recentActivity.map((activity, index) => {
                const Icon = activity.icon;
                return (
                  <div key={index} className="flex items-start space-x-3 p-3 border border-[#FFE4B8] rounded-lg hover:bg-[#FFF9F0] transition-colors">
                    <Icon className="w-5 h-5 text-[#FF9D00] mt-0.5" />
                    <div className="flex-1">
                      <p className="text-sm font-medium text-[#7B542F]">{activity.action}</p>
                      <div className="flex items-center text-xs text-[#8B6840] mt-1">
                        <Clock className="w-3 h-3 mr-1" />
                        {activity.time}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </Card>
        </div>

        {/* Certifications */}
        <Card className="p-6 border-2 border-[#FFE4B8] bg-white/80 backdrop-blur-sm">
          <h3 className="text-xl font-bold text-[#7B542F] mb-6 flex items-center">
            <Award className="w-5 h-5 mr-2 text-[#FF9D00]" />
            Certifications & Qualifications
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {certifications.map((cert, index) => (
              <div key={index} className="border-2 border-[#FFE4B8] rounded-lg p-4 hover:border-[#FF9D00] transition-all bg-gradient-to-br from-white to-[#FFF9F0]">
                <div className="flex items-start space-x-3">
                  <div className="bg-gradient-to-br from-[#7B542F] to-[#B6771D] p-2 rounded-lg">
                    <Award className="w-5 h-5 text-white" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-medium text-[#7B542F] text-sm mb-1">{cert.name}</h4>
                    <p className="text-xs text-[#8B6840]">{cert.issuer} • {cert.year}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </DashboardLayout>
  );
}
