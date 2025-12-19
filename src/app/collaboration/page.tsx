"use client";

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import DashboardLayout from '@/components/DashboardLayout';
import { useAuth } from '@/contexts/AuthContext';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  MessageSquare,
  Users,
  Send,
  CheckCircle,
  Clock,
  AlertCircle,
  UserPlus,
  Filter,
  Search,
  MoreVertical,
  FileText,
  MessageCircle,
  CheckSquare,
  TrendingUp
} from 'lucide-react';
import { toast } from 'sonner';

export default function CollaborationPage() {
  const { isAuthenticated, isLoading, user } = useAuth();
  const router = useRouter();
  const [message, setMessage] = useState('');
  const [inviteDialogOpen, setInviteDialogOpen] = useState(false);
  const [filterDialogOpen, setFilterDialogOpen] = useState(false);
  const [viewAllTeamOpen, setViewAllTeamOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<typeof activeProjects[0] | null>(null);
  const [projectDetailsOpen, setProjectDetailsOpen] = useState(false);

  // Filter states
  const [showActiveProjects, setShowActiveProjects] = useState(true);
  const [showCompletedProjects, setShowCompletedProjects] = useState(true);
  const [showOnHoldProjects, setShowOnHoldProjects] = useState(false);
  const [showOnlineOnly, setShowOnlineOnly] = useState(false);
  const [showAllMembers, setShowAllMembers] = useState(true);

  // Invite team states
  const [inviteEmail, setInviteEmail] = useState('');
  const [inviteRole, setInviteRole] = useState('Team Member');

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

  const handleSendMessage = () => {
    if (message.trim()) {
      const newMessage = {
        id: Date.now(),
        user: user?.name || 'You',
        message: message.trim(),
        time: 'Just now',
        avatar: (user?.name || 'Y').charAt(0).toUpperCase(),
        replies: 0
      };

      setMessages(prev => [newMessage, ...prev]);

      toast.success('Message sent', {
        icon: <Send className="w-4 h-4" />
      });
      setMessage('');
    } else {
      toast.error('Please enter a message', {
        icon: <AlertCircle className="w-4 h-4" />
      });
    }
  };

  const handleInviteTeam = () => {
    setInviteDialogOpen(true);
  };

  const handleFilter = () => {
    setFilterDialogOpen(true);
  };

  const handleViewAllTeam = () => {
    setViewAllTeamOpen(true);
  };

  const handleProjectAction = (project: typeof activeProjects[0]) => {
    setSelectedProject(project);
    setProjectDetailsOpen(true);
  };

  const handleResetFilters = () => {
    setShowActiveProjects(true);
    setShowCompletedProjects(true);
    setShowOnHoldProjects(false);
    setShowOnlineOnly(false);
    setShowAllMembers(true);
    toast.info('Filters reset');
  };

  const handleApplyFilters = () => {
    setFilterDialogOpen(false);
    toast.success('Filters applied!');
  };

  const handleSendInvite = () => {
    if (!inviteEmail) {
      toast.error('Please enter an email address');
      return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(inviteEmail)) {
      toast.error('Please enter a valid email address');
      return;
    }

    toast.success(`Invitation sent to ${inviteEmail}`, {
      description: `Role: ${inviteRole}`,
      icon: <UserPlus className="w-4 h-4" />
    });

    setInviteEmail('');
    setInviteRole('Team Member');
    setInviteDialogOpen(false);
  };

  const teamMembers = [
    { id: 1, name: 'Sarah Johnson', role: 'Compliance Manager', avatar: 'SJ', status: 'online', tasks: 12, completed: 8 },
    { id: 2, name: 'Mike Chen', role: 'Risk Analyst', avatar: 'MC', status: 'online', tasks: 8, completed: 7 },
    { id: 3, name: 'Emma Wilson', role: 'Audit Lead', avatar: 'EW', status: 'away', tasks: 15, completed: 12 },
    { id: 4, name: 'David Brown', role: 'Legal Counsel', avatar: 'DB', status: 'offline', tasks: 6, completed: 4 },
    { id: 5, name: 'Lisa Martinez', role: 'Data Protection Officer', avatar: 'LM', status: 'online', tasks: 10, completed: 9 }
  ];

  const activeProjects = [
    { id: 1, name: 'GDPR Compliance Review', team: 4, progress: 75, tasks: 12, completed: 9, deadline: '5 days' },
    { id: 2, name: 'SOC2 Type II Audit', team: 6, progress: 60, tasks: 20, completed: 12, deadline: '15 days' },
    { id: 3, name: 'ISO 27001 Certification', team: 5, progress: 85, tasks: 18, completed: 15, deadline: '10 days' },
    { id: 4, name: 'HIPAA Compliance Update', team: 3, progress: 45, tasks: 8, completed: 4, deadline: '20 days' }
  ];

  // Filter team members based on status
  const filteredTeamMembers = teamMembers.filter(member => {
    if (showOnlineOnly && !showAllMembers) {
      return member.status === 'online';
    }
    return true;
  });

  // Filter projects based on status (for future use)
  const filteredProjects = activeProjects.filter(project => {
    // You can add project status filtering here when you have status field
    return true;
  });

  const recentActivity = [
    { id: 1, user: 'Sarah Johnson', action: 'completed risk assessment', project: 'GDPR Compliance', time: '10 mins ago', avatar: 'SJ' },
    { id: 2, user: 'Mike Chen', action: 'updated compliance report', project: 'SOC2 Audit', time: '25 mins ago', avatar: 'MC' },
    { id: 3, user: 'Emma Wilson', action: 'reviewed audit findings', project: 'ISO 27001', time: '1 hour ago', avatar: 'EW' },
    { id: 4, user: 'David Brown', action: 'approved policy changes', project: 'Security Policy', time: '2 hours ago', avatar: 'DB' },
    { id: 5, user: 'Lisa Martinez', action: 'created new task', project: 'HIPAA Review', time: '3 hours ago', avatar: 'LM' }
  ];

  const [messages, setMessages] = useState([
    { id: 1, user: 'Sarah Johnson', message: 'Can someone review the latest GDPR assessment?', time: '2 mins ago', avatar: 'SJ', replies: 3 },
    { id: 2, user: 'Mike Chen', message: 'Updated the risk matrix for Q4', time: '15 mins ago', avatar: 'MC', replies: 1 },
    { id: 3, user: 'Emma Wilson', message: 'Meeting scheduled for tomorrow at 2 PM', time: '1 hour ago', avatar: 'EW', replies: 5 }
  ]);

  const stats = [
    { label: 'Active Members', value: '24', icon: Users, change: '+3' },
    { label: 'Open Tasks', value: '45', icon: CheckSquare, change: '-8' },
    { label: 'Projects', value: '12', icon: FileText, change: '+2' },
    { label: 'Messages', value: '156', icon: MessageCircle, change: '+23' }
  ];

  return (
    <DashboardLayout>
      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
          <div>
            <div className="flex items-center space-x-3 mb-2">
              <MessageSquare className="w-8 h-8 text-[#FF9D00]" />
              <h1 className="text-3xl font-bold bg-gradient-to-r from-[#7B542F] via-[#B6771D] to-[#FF9D00] bg-clip-text text-transparent">
                Collaboration Tools
              </h1>
            </div>
            <p className="text-[#8B6840]">Multi-user compliance workflow and reporting</p>
          </div>
          <div className="flex items-center space-x-3">
            <Button
              onClick={handleFilter}
              variant="outline"
              className="border-2 border-[#B6771D] text-[#7B542F] hover:bg-[#B6771D] hover:text-white"
            >
              <Filter className="w-4 h-4 mr-2" />
              Filter
            </Button>
            <Button
              onClick={handleInviteTeam}
              className="bg-gradient-to-r from-[#7B542F] to-[#B6771D] hover:from-[#B6771D] hover:to-[#FF9D00] text-white"
            >
              <UserPlus className="w-4 h-4 mr-2" />
              Invite Team
            </Button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <Card key={index} className="p-6 border-2 border-[#FFE4B8] bg-white/80 backdrop-blur-sm hover:shadow-xl transition-all duration-300">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-sm text-[#8B6840]">{stat.label}</p>
                  <Icon className="w-5 h-5 text-[#FF9D00]" />
                </div>
                <div className="flex items-baseline space-x-2">
                  <p className="text-3xl font-bold text-[#7B542F]">{stat.value}</p>
                  <span className={`text-xs px-2 py-1 rounded-full ${stat.change.startsWith('+') ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'
                    }`}>
                    {stat.change}
                  </span>
                </div>
              </Card>
            );
          })}
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Team Members & Activity */}
          <div className="lg:col-span-2 space-y-6">
            {/* Active Projects */}
            <Card className="p-6 border-2 border-[#FFE4B8] bg-white/80 backdrop-blur-sm">
              <h2 className="text-xl font-bold text-[#7B542F] mb-4 flex items-center">
                <FileText className="w-5 h-5 mr-2 text-[#FF9D00]" />
                Active Projects
              </h2>
              <div className="space-y-3">
                {activeProjects.map((project) => (
                  <div key={project.id} className="border-2 border-[#FFE4B8] rounded-lg p-4 hover:border-[#FF9D00] transition-all bg-gradient-to-br from-white to-[#FFF9F0]">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <h3 className="font-medium text-[#7B542F] mb-1">{project.name}</h3>
                        <div className="flex items-center space-x-4 text-xs text-[#8B6840]">
                          <span className="flex items-center">
                            <Users className="w-3 h-3 mr-1" />
                            {project.team} members
                          </span>
                          <span className="flex items-center">
                            <Clock className="w-3 h-3 mr-1" />
                            Due in {project.deadline}
                          </span>
                        </div>
                      </div>
                      <Button
                        onClick={() => handleProjectAction(project)}
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8"
                      >
                        <MoreVertical className="w-4 h-4 text-[#8B6840]" />
                      </Button>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-[#8B6840]">{project.completed}/{project.tasks} tasks completed</span>
                        <span className="font-medium text-[#7B542F]">{project.progress}%</span>
                      </div>
                      <div className="w-full bg-[#FFF4E0] rounded-full h-2">
                        <div
                          className="bg-gradient-to-r from-[#7B542F] to-[#FF9D00] h-2 rounded-full transition-all duration-500"
                          style={{ width: `${project.progress}%` }}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {/* Recent Activity */}
            <Card className="p-6 border-2 border-[#FFE4B8] bg-white/80 backdrop-blur-sm">
              <h2 className="text-xl font-bold text-[#7B542F] mb-4 flex items-center">
                <TrendingUp className="w-5 h-5 mr-2 text-[#FF9D00]" />
                Recent Activity
              </h2>
              <div className="space-y-3">
                {recentActivity.map((activity) => (
                  <div key={activity.id} className="flex items-start space-x-3 pb-3 border-b border-[#FFE4B8] last:border-0">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#7B542F] to-[#FF9D00] text-white flex items-center justify-center font-medium text-sm flex-shrink-0">
                      {activity.avatar}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-[#7B542F]">
                        <span className="font-medium">{activity.user}</span> {activity.action}
                      </p>
                      <p className="text-xs text-[#8B6840] mt-1">{activity.project}</p>
                      <p className="text-xs text-[#8B6840] mt-1">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Team Members */}
            <Card className="p-6 border-2 border-[#FFE4B8] bg-white/80 backdrop-blur-sm">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold text-[#7B542F] flex items-center">
                  <Users className="w-5 h-5 mr-2 text-[#FF9D00]" />
                  Team
                </h2>
                <Button
                  onClick={handleViewAllTeam}
                  variant="ghost"
                  size="sm"
                  className="h-8 text-xs"
                >
                  View All
                </Button>
              </div>
              <div className="space-y-3">
                {filteredTeamMembers.map((member) => (
                  <div key={member.id} className="flex items-center space-x-3 p-3 border border-[#FFE4B8] rounded-lg hover:bg-[#FFF9F0] transition-colors">
                    <div className="relative">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#7B542F] to-[#FF9D00] text-white flex items-center justify-center font-medium text-sm">
                        {member.avatar}
                      </div>
                      <div className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-white ${member.status === 'online' ? 'bg-green-500' :
                        member.status === 'away' ? 'bg-yellow-500' :
                          'bg-gray-400'
                        }`} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-[#7B542F] truncate">{member.name}</p>
                      <p className="text-xs text-[#8B6840] truncate">{member.role}</p>
                      <p className="text-xs text-[#8B6840] mt-1">{member.completed}/{member.tasks} tasks</p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {/* Messages */}
            <Card className="p-6 border-2 border-[#FFE4B8] bg-white/80 backdrop-blur-sm">
              <h2 className="text-xl font-bold text-[#7B542F] mb-4 flex items-center">
                <MessageCircle className="w-5 h-5 mr-2 text-[#FF9D00]" />
                Messages
              </h2>
              <div className="space-y-3 mb-4">
                {messages.map((msg) => (
                  <div key={msg.id} className="border border-[#FFE4B8] rounded-lg p-3 hover:bg-[#FFF9F0] transition-colors cursor-pointer">
                    <div className="flex items-start space-x-2 mb-2">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#7B542F] to-[#FF9D00] text-white flex items-center justify-center font-medium text-xs flex-shrink-0">
                        {msg.avatar}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-medium text-[#7B542F]">{msg.user}</p>
                        <p className="text-xs text-[#8B6840] mt-1">{msg.message}</p>
                        <div className="flex items-center justify-between mt-2">
                          <span className="text-xs text-[#8B6840]">{msg.time}</span>
                          <span className="text-xs text-[#8B6840]">{msg.replies} replies</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Message Input */}
              <div className="flex items-center space-x-2">
                <Input
                  placeholder="Type a message..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                  className="flex-1 border-2 border-[#FFE4B8] focus:border-[#FF9D00]"
                />
                <Button
                  onClick={handleSendMessage}
                  size="icon"
                  className="bg-gradient-to-r from-[#7B542F] to-[#B6771D] hover:from-[#B6771D] hover:to-[#FF9D00] text-white"
                >
                  <Send className="w-4 h-4" />
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </div>

      {/* Invite Team Dialog */}
      <Dialog open={inviteDialogOpen} onOpenChange={setInviteDialogOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold text-[#7B542F] flex items-center">
              <UserPlus className="w-5 h-5 mr-2 text-[#FF9D00]" />
              Invite Team Members
            </DialogTitle>
            <DialogDescription className="text-[#8B6840]">
              Add team members to collaborate on projects
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 mt-4">
            <div>
              <label className="text-sm font-medium text-[#7B542F] mb-2 block">Email Address</label>
              <Input
                type="email"
                placeholder="colleague@company.com"
                value={inviteEmail}
                onChange={(e) => setInviteEmail(e.target.value)}
                className="border-2 border-[#FFE4B8] focus:border-[#FF9D00]"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-[#7B542F] mb-2 block">Role</label>
              <select
                value={inviteRole}
                onChange={(e) => setInviteRole(e.target.value)}
                className="w-full px-4 py-2 border-2 border-[#FFE4B8] rounded-lg focus:border-[#FF9D00] focus:outline-none text-[#7B542F]"
              >
                <option>Team Member</option>
                <option>Project Manager</option>
                <option>Compliance Officer</option>
                <option>Auditor</option>
              </select>
            </div>
            <div className="flex items-center space-x-3 pt-4">
              <Button
                onClick={() => setInviteDialogOpen(false)}
                variant="outline"
                className="flex-1 border-2 border-[#FFE4B8] text-[#7B542F] hover:bg-[#FFF4E0]"
              >
                Cancel
              </Button>
              <Button
                onClick={handleSendInvite}
                className="flex-1 bg-gradient-to-r from-[#7B542F] to-[#B6771D] hover:from-[#B6771D] hover:to-[#FF9D00] text-white"
              >
                Send Invite
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Filter Dialog */}
      <Dialog open={filterDialogOpen} onOpenChange={setFilterDialogOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold text-[#7B542F] flex items-center">
              <Filter className="w-5 h-5 mr-2 text-[#FF9D00]" />
              Filter Options
            </DialogTitle>
            <DialogDescription className="text-[#8B6840]">
              Customize your collaboration view
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 mt-4">
            <div>
              <label className="text-sm font-medium text-[#7B542F] mb-2 block">Project Status</label>
              <div className="space-y-2">
                <label className="flex items-center space-x-2 text-sm text-[#8B6840]">
                  <input
                    type="checkbox"
                    checked={showActiveProjects}
                    onChange={(e) => setShowActiveProjects(e.target.checked)}
                    className="rounded border-[#FFE4B8]"
                  />
                  <span>Active Projects</span>
                </label>
                <label className="flex items-center space-x-2 text-sm text-[#8B6840]">
                  <input
                    type="checkbox"
                    checked={showCompletedProjects}
                    onChange={(e) => setShowCompletedProjects(e.target.checked)}
                    className="rounded border-[#FFE4B8]"
                  />
                  <span>Completed Projects</span>
                </label>
                <label className="flex items-center space-x-2 text-sm text-[#8B6840]">
                  <input
                    type="checkbox"
                    checked={showOnHoldProjects}
                    onChange={(e) => setShowOnHoldProjects(e.target.checked)}
                    className="rounded border-[#FFE4B8]"
                  />
                  <span>On Hold</span>
                </label>
              </div>
            </div>
            <div>
              <label className="text-sm font-medium text-[#7B542F] mb-2 block">Team Members</label>
              <div className="space-y-2">
                <label className="flex items-center space-x-2 text-sm text-[#8B6840]">
                  <input
                    type="checkbox"
                    checked={showOnlineOnly}
                    onChange={(e) => {
                      setShowOnlineOnly(e.target.checked);
                      if (e.target.checked) setShowAllMembers(false);
                    }}
                    className="rounded border-[#FFE4B8]"
                  />
                  <span>Online Only</span>
                </label>
                <label className="flex items-center space-x-2 text-sm text-[#8B6840]">
                  <input
                    type="checkbox"
                    checked={showAllMembers}
                    onChange={(e) => {
                      setShowAllMembers(e.target.checked);
                      if (e.target.checked) setShowOnlineOnly(false);
                    }}
                    className="rounded border-[#FFE4B8]"
                  />
                  <span>Show All</span>
                </label>
              </div>
            </div>
            <div className="flex items-center space-x-3 pt-4">
              <Button
                onClick={handleResetFilters}
                variant="outline"
                className="flex-1 border-2 border-[#FFE4B8] text-[#7B542F] hover:bg-[#FFF4E0]"
              >
                Reset
              </Button>
              <Button
                onClick={handleApplyFilters}
                className="flex-1 bg-gradient-to-r from-[#7B542F] to-[#B6771D] hover:from-[#B6771D] hover:to-[#FF9D00] text-white"
              >
                Apply Filters
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* View All Team Dialog */}
      <Dialog open={viewAllTeamOpen} onOpenChange={setViewAllTeamOpen}>
        <DialogContent className="max-w-2xl max-h-[85vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold text-[#7B542F] flex items-center">
              <Users className="w-5 h-5 mr-2 text-[#FF9D00]" />
              All Team Members
            </DialogTitle>
            <DialogDescription className="text-[#8B6840]">
              View and manage all team members
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-3 mt-4">
            {teamMembers.map((member) => (
              <div key={member.id} className="border-2 border-[#FFE4B8] rounded-lg p-4 hover:bg-[#FFF9F0] transition-all">
                <div className="flex items-center space-x-3">
                  <div className="relative">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#7B542F] to-[#FF9D00] text-white flex items-center justify-center font-medium text-lg">
                      {member.avatar}
                    </div>
                    <div className={`absolute bottom-0 right-0 w-3.5 h-3.5 rounded-full border-2 border-white ${member.status === 'online' ? 'bg-green-500' :
                      member.status === 'away' ? 'bg-yellow-500' :
                        'bg-gray-400'
                      }`} />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-[#7B542F]">{member.name}</p>
                    <p className="text-sm text-[#8B6840]">{member.role}</p>
                    <div className="flex items-center space-x-4 mt-1 text-xs text-[#8B6840]">
                      <span>{member.completed}/{member.tasks} tasks completed</span>
                      <span className={`px-2 py-0.5 rounded-full ${member.status === 'online' ? 'bg-green-100 text-green-700' :
                        member.status === 'away' ? 'bg-yellow-100 text-yellow-700' :
                          'bg-gray-100 text-gray-700'
                        }`}>
                        {member.status}
                      </span>
                    </div>
                  </div>
                  <Button
                    onClick={() => toast.info(`Messaging ${member.name}...`)}
                    size="sm"
                    variant="outline"
                    className="border-[#FFE4B8] text-[#7B542F] hover:bg-[#FFF4E0]"
                  >
                    <MessageCircle className="w-4 h-4 mr-1" />
                    Message
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </DialogContent>
      </Dialog>

      {/* Project Details Dialog */}
      <Dialog open={projectDetailsOpen} onOpenChange={setProjectDetailsOpen}>
        <DialogContent className="max-w-2xl max-h-[85vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-[#7B542F] flex items-center">
              <FileText className="w-6 h-6 mr-2 text-[#FF9D00]" />
              {selectedProject?.name}
            </DialogTitle>
            <DialogDescription className="text-[#8B6840]">
              Project details and progress tracking
            </DialogDescription>
          </DialogHeader>

          {selectedProject && (
            <div className="space-y-6 mt-4">
              {/* Progress Overview */}
              <div className="border-2 border-[#FFE4B8] rounded-lg p-6 bg-gradient-to-br from-white to-[#FFF9F0]">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <p className="text-sm text-[#8B6840] mb-1">Overall Progress</p>
                    <p className="text-4xl font-bold bg-gradient-to-r from-[#7B542F] to-[#FF9D00] bg-clip-text text-transparent">
                      {selectedProject.progress}%
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-[#8B6840] mb-1">Due in</p>
                    <p className="text-2xl font-bold text-[#7B542F]">{selectedProject.deadline}</p>
                  </div>
                </div>
                <div className="w-full bg-[#FFF4E0] rounded-full h-3">
                  <div
                    className="bg-gradient-to-r from-[#7B542F] to-[#FF9D00] h-3 rounded-full transition-all duration-500"
                    style={{ width: `${selectedProject.progress}%` }}
                  />
                </div>
              </div>

              {/* Project Stats */}
              <div className="grid grid-cols-2 gap-4">
                <div className="border-2 border-[#FFE4B8] rounded-lg p-4 bg-white">
                  <p className="text-xs text-[#8B6840] mb-1">Team Size</p>
                  <p className="text-2xl font-bold text-[#7B542F]">{selectedProject.team}</p>
                  <p className="text-xs text-[#8B6840]">members</p>
                </div>
                <div className="border-2 border-[#FFE4B8] rounded-lg p-4 bg-white">
                  <p className="text-xs text-[#8B6840] mb-1">Tasks</p>
                  <p className="text-2xl font-bold text-[#7B542F]">{selectedProject.completed}/{selectedProject.tasks}</p>
                  <p className="text-xs text-[#8B6840]">completed</p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center space-x-3 pt-4">
                <Button
                  onClick={() => {
                    toast.success('Opening project workspace...');
                    setProjectDetailsOpen(false);
                  }}
                  className="flex-1 bg-gradient-to-r from-[#7B542F] to-[#B6771D] hover:from-[#B6771D] hover:to-[#FF9D00] text-white"
                >
                  <FileText className="w-4 h-4 mr-2" />
                  Open Project
                </Button>
                <Button
                  onClick={() => {
                    setProjectDetailsOpen(false);
                    toast.info('Editing project settings...');
                  }}
                  variant="outline"
                  className="flex-1 border-2 border-[#B6771D] text-[#7B542F] hover:bg-[#B6771D] hover:text-white"
                >
                  Edit Settings
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </DashboardLayout>
  );
}