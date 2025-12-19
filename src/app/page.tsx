"use client";

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import DashboardLayout from '@/components/DashboardLayout';
import { useAuth } from '@/contexts/AuthContext';
import {
  Shield,
  AlertTriangle,
  CheckCircle,
  TrendingUp,
  FileText,
  Activity,
  BarChart3,
  AlertCircle,
  Users,
  Briefcase,
  Database,
  Zap,
  Clock,
  Target,
  CheckSquare,
  MessageSquare,
  Link2,
  Settings
} from 'lucide-react';
import { toast } from 'sonner';

export default function DashboardPage() {
  const { isAuthenticated, isLoading, user } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push('/login');
    }
  }, [isAuthenticated, isLoading, router]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#FFF9F0] to-[#FFF4E0]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-4 border-[#FF9D00] border-t-transparent mx-auto mb-4"></div>
          <p className="text-[#7B542F] font-medium">Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return null;
  }

  const complianceScore = 94;
  const riskLevel = 'Low';
  const auditReadiness = 92;

  const recentAlerts = [
    { id: 1, type: 'warning', message: 'GDPR data retention policy needs review', time: '2 hours ago', severity: 'Medium' },
    { id: 2, type: 'info', message: 'New SOC2 requirement detected', time: '5 hours ago', severity: 'Low' },
    { id: 3, type: 'success', message: 'ISO 27001 audit completed successfully', time: '1 day ago', severity: 'Info' }
  ];

  const complianceMetrics = [
    { label: 'GDPR', score: 96, status: 'Excellent', lastChecked: '2 hours ago' },
    { label: 'SOC2', score: 92, status: 'Good', lastChecked: '5 hours ago' },
    { label: 'HIPAA', score: 98, status: 'Excellent', lastChecked: '1 day ago' },
    { label: 'ISO 27001', score: 88, status: 'Good', lastChecked: '3 hours ago' }
  ];

  const aiMonitoring = [
    { regulation: 'GDPR Article 32', status: 'Compliant', automated: true, nextCheck: '2 hours' },
    { regulation: 'CCPA Section 1798.100', status: 'Review Needed', automated: true, nextCheck: '1 hour' },
    { regulation: 'HIPAA § 164.312', status: 'Compliant', automated: true, nextCheck: '4 hours' },
    { regulation: 'SOC2 CC6.1', status: 'Compliant', automated: true, nextCheck: '6 hours' }
  ];

  const riskAssessments = [
    { category: 'Data Security', score: 95, trend: 'up', prediction: 'Low Risk' },
    { category: 'Access Control', score: 88, trend: 'stable', prediction: 'Medium Risk' },
    { category: 'Incident Response', score: 92, trend: 'up', prediction: 'Low Risk' },
    { category: 'Third-Party Risk', score: 78, trend: 'down', prediction: 'Medium Risk' }
  ];

  const auditGaps = [
    { area: 'Employee Training Records', status: 'Incomplete', priority: 'High', dueDate: '5 days' },
    { area: 'Vendor Contracts Review', status: 'Pending', priority: 'Medium', dueDate: '12 days' },
    { area: 'Security Policy Updates', status: 'Complete', priority: 'Low', dueDate: 'Completed' }
  ];

  const teamActivity = [
    { user: 'Sarah Johnson', action: 'Completed risk assessment', time: '10 mins ago', avatar: 'SJ' },
    { user: 'Mike Chen', action: 'Updated GDPR compliance report', time: '25 mins ago', avatar: 'MC' },
    { user: 'Emma Wilson', action: 'Reviewed audit findings', time: '1 hour ago', avatar: 'EW' }
  ];

  const integrations = [
    { name: 'SAP ERP', status: 'Connected', lastSync: '5 mins ago', icon: 'Database' },
    { name: 'Workday HR', status: 'Connected', lastSync: '10 mins ago', icon: 'Users' },
    { name: 'QuickBooks', status: 'Connected', lastSync: '15 mins ago', icon: 'BarChart3' },
    { name: 'Legal Suite', status: 'Syncing', lastSync: 'In progress', icon: 'Briefcase' }
  ];

  return (
    <DashboardLayout>
      <div className="p-6 space-y-6">
        {/* Header with Animation */}
        <div className="relative">
          <div className="flex items-center mb-2">
            <h1 className="text-4xl font-bold bg-gradient-to-r from-[#7B542F] via-[#B6771D] to-[#FF9D00] bg-clip-text text-transparent">
              Dashboard Overview
            </h1>
          </div>
          <p className="text-[#8B6840] text-lg">
            Welcome back, <span className="font-semibold text-[#7B542F]">{user?.name}</span>! Real-time compliance monitoring and risk analysis
          </p>
        </div>

        {/* Key Metrics with Gradient Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="p-6 border-l-4 border-[#7B542F] bg-gradient-to-br from-white to-[#FFF4E0] shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-[#8B6840] mb-1 font-medium">Compliance Score</p>
                <p className="text-3xl font-bold text-[#7B542F]">{complianceScore}%</p>
                <p className="text-xs text-green-600 mt-1 flex items-center">
                  <TrendingUp className="w-3 h-3 mr-1" />
                  +2% from last week
                </p>
              </div>
              <div className="bg-gradient-to-br from-[#7B542F] to-[#B6771D] p-3 rounded-full animate-pulse-slow shadow-lg">
                <Shield className="w-6 h-6 text-white" />
              </div>
            </div>
          </Card>

          <Card className="p-6 border-l-4 border-[#FF9D00] bg-gradient-to-br from-white to-[#FFF4E0] shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-[#8B6840] mb-1 font-medium">Risk Level</p>
                <p className="text-3xl font-bold text-[#FF9D00]">{riskLevel}</p>
                <p className="text-xs text-green-600 mt-1 flex items-center">
                  <CheckCircle className="w-3 h-3 mr-1" />
                  Improved
                </p>
              </div>
              <div className="bg-gradient-to-br from-[#FF9D00] to-[#FFCF71] p-3 rounded-full animate-pulse-slow shadow-lg">
                <Activity className="w-6 h-6 text-white" />
              </div>
            </div>
          </Card>

          <Card className="p-6 border-l-4 border-[#B6771D] bg-gradient-to-br from-white to-[#FFF4E0] shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-[#8B6840] mb-1 font-medium">Audit Readiness</p>
                <p className="text-3xl font-bold text-[#B6771D]">{auditReadiness}%</p>
                <p className="text-xs text-[#8B6840] mt-1">3 gaps remaining</p>
              </div>
              <div className="bg-gradient-to-br from-[#B6771D] to-[#7B542F] p-3 rounded-full animate-pulse-slow shadow-lg">
                <CheckSquare className="w-6 h-6 text-white" />
              </div>
            </div>
          </Card>

          <Card className="p-6 border-l-4 border-[#FFCF71] bg-gradient-to-br from-white to-[#FFF4E0] shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-[#8B6840] mb-1 font-medium">Active Users</p>
                <p className="text-3xl font-bold text-[#B6771D]">24</p>
                <p className="text-xs text-[#8B6840] mt-1">Collaborating now</p>
              </div>
              <div className="bg-gradient-to-br from-[#FFCF71] to-[#FF9D00] p-3 rounded-full animate-pulse-slow shadow-lg">
                <Users className="w-6 h-6 text-white" />
              </div>
            </div>
          </Card>
        </div>

        {/* AI Compliance Engine - Automated Monitoring */}
        <Card className="p-6 bg-white/80 backdrop-blur-sm border-2 border-[#FFE4B8] shadow-xl">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-[#7B542F] flex items-center">
              <Zap className="w-5 h-5 mr-2 text-[#FF9D00] animate-pulse" />
              AI Compliance Engine - Automated Monitoring
            </h2>
            <Button
              onClick={() => router.push('/ai-compliance')}
              className="bg-gradient-to-r from-[#7B542F] to-[#B6771D] hover:from-[#B6771D] hover:to-[#FF9D00] text-white shadow-lg transform hover:scale-105 transition-all duration-300"
            >
              <Settings className="w-4 h-4 mr-2" />
              View Details
            </Button>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {aiMonitoring.map((item, index) => (
              <div key={index} className="border-2 border-[#FFE4B8] rounded-lg p-4 hover:border-[#FF9D00] transition-all duration-300 hover:shadow-lg bg-gradient-to-br from-white to-[#FFF9F0]">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <p className="font-medium text-[#7B542F]">{item.regulation}</p>
                    <p className="text-xs text-[#8B6840] mt-1 flex items-center">
                      <Clock className="w-3 h-3 mr-1" />
                      Next check in {item.nextCheck}
                    </p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium shadow-sm ${item.status === 'Compliant'
                    ? 'bg-green-100 text-green-700 border border-green-200'
                    : 'bg-yellow-100 text-yellow-700 border border-yellow-200'
                    }`}>
                    {item.status}
                  </span>
                </div>
                <div className="flex items-center text-xs text-[#8B6840]">
                  <Activity className="w-3 h-3 mr-1 text-[#FF9D00]" />
                  Automated monitoring active
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Risk Assessment Dashboard */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="p-6 bg-white/80 backdrop-blur-sm border-2 border-[#FFE4B8] shadow-xl">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-[#7B542F] flex items-center">
                <Target className="w-5 h-5 mr-2 text-[#FF9D00]" />
                Risk Assessment
              </h2>
              <Button
                variant="ghost"
                onClick={() => router.push('/risk-assessment')}
                className="text-xs text-[#7B542F] hover:text-[#FF9D00]"
              >
                View All →
              </Button>
            </div>
            <div className="space-y-4">
              {riskAssessments.map((risk, index) => (
                <div key={index} className="border-b border-[#FFE4B8] pb-4 last:border-0">
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-medium text-[#7B542F]">{risk.category}</span>
                    <div className="flex items-center space-x-2">
                      <span className="text-sm font-bold text-[#B6771D]">{risk.score}%</span>
                      {risk.trend === 'up' && <TrendingUp className="w-4 h-4 text-green-500" />}
                      {risk.trend === 'down' && <AlertTriangle className="w-4 h-4 text-red-500" />}
                      {risk.trend === 'stable' && <Activity className="w-4 h-4 text-gray-400" />}
                    </div>
                  </div>
                  <div className="flex justify-between items-center">
                    <div className="w-full bg-[#FFF4E0] rounded-full h-2 mr-4">
                      <div
                        className={`h-2 rounded-full transition-all duration-500 ${risk.score >= 90 ? 'bg-gradient-to-r from-green-400 to-green-600' :
                          risk.score >= 80 ? 'bg-gradient-to-r from-[#7B542F] to-[#B6771D]' :
                            'bg-gradient-to-r from-yellow-400 to-yellow-600'
                          }`}
                        style={{ width: `${risk.score}%` }}
                      />
                    </div>
                    <span className="text-xs text-[#8B6840] whitespace-nowrap">{risk.prediction}</span>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Audit Readiness */}
          <Card className="p-6 bg-white/80 backdrop-blur-sm border-2 border-[#FFE4B8] shadow-xl">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-[#7B542F] flex items-center">
                <CheckSquare className="w-5 h-5 mr-2 text-[#FF9D00]" />
                Audit Readiness
              </h2>
              <Button
                variant="ghost"
                onClick={() => router.push('/audit-readiness')}
                className="text-xs text-[#7B542F] hover:text-[#FF9D00]"
              >
                View All →
              </Button>
            </div>
            <div className="space-y-4">
              {auditGaps.map((gap, index) => (
                <div key={index} className="border-2 border-[#FFE4B8] rounded-lg p-4 hover:border-[#FF9D00] transition-all duration-300 bg-gradient-to-br from-white to-[#FFF9F0]">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-medium text-[#7B542F]">{gap.area}</h3>
                    <span className={`px-2 py-1 rounded text-xs font-medium shadow-sm ${gap.priority === 'High' ? 'bg-red-100 text-red-700 border border-red-200' :
                      gap.priority === 'Medium' ? 'bg-yellow-100 text-yellow-700 border border-yellow-200' :
                        'bg-green-100 text-green-700 border border-green-200'
                      }`}>
                      {gap.priority}
                    </span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className={`${gap.status === 'Complete' ? 'text-green-600' :
                      gap.status === 'Incomplete' ? 'text-red-600' :
                        'text-yellow-600'
                      } font-medium`}>
                      {gap.status}
                    </span>
                    <span className="text-[#8B6840] flex items-center">
                      <Clock className="w-3 h-3 mr-1" />
                      {gap.dueDate}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Compliance Frameworks */}
        <Card className="p-6 bg-white/80 backdrop-blur-sm border-2 border-[#FFE4B8] shadow-xl">
          <h2 className="text-xl font-bold text-[#7B542F] mb-6 flex items-center">
            <BarChart3 className="w-5 h-5 mr-2 text-[#FF9D00]" />
            Compliance Frameworks Monitoring
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {complianceMetrics.map((metric, index) => (
              <div key={index} className="border-2 border-[#FFE4B8] rounded-lg p-4 hover:shadow-lg transition-all duration-300 hover:border-[#FF9D00] bg-gradient-to-br from-white to-[#FFF9F0]">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="font-bold text-[#7B542F]">{metric.label}</h3>
                  <span className="text-2xl font-bold bg-gradient-to-r from-[#7B542F] to-[#FF9D00] bg-clip-text text-transparent">{metric.score}%</span>
                </div>
                <div className="w-full bg-[#FFF4E0] rounded-full h-2 mb-2">
                  <div
                    className="bg-gradient-to-r from-[#7B542F] to-[#FF9D00] h-2 rounded-full transition-all duration-500"
                    style={{ width: `${metric.score}%` }}
                  />
                </div>
                <p className="text-xs text-[#8B6840]">Last checked: {metric.lastChecked}</p>
              </div>
            ))}
          </div>
        </Card>

        {/* Collaboration Tools & System Integrations */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Collaboration Tools */}
          <Card className="p-6 bg-white/80 backdrop-blur-sm border-2 border-[#FFE4B8] shadow-xl">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-[#7B542F] flex items-center">
                <MessageSquare className="w-5 h-5 mr-2 text-[#FF9D00]" />
                Team Activity
              </h2>
              <Button
                variant="ghost"
                onClick={() => router.push('/collaboration')}
                className="text-xs text-[#7B542F] hover:text-[#FF9D00]"
              >
                View All →
              </Button>
            </div>
            <div className="space-y-4">
              {teamActivity.map((activity, index) => (
                <div key={index} className="flex items-start space-x-3 pb-4 border-b border-[#FFE4B8] last:border-0">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#7B542F] to-[#FF9D00] text-white flex items-center justify-center font-medium text-sm shadow-lg">
                    {activity.avatar}
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-[#7B542F]">{activity.user}</p>
                    <p className="text-sm text-[#8B6840]">{activity.action}</p>
                    <p className="text-xs text-[#8B6840] mt-1">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* System Integrations */}
          <Card className="p-6 bg-white/80 backdrop-blur-sm border-2 border-[#FFE4B8] shadow-xl">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-[#7B542F] flex items-center">
                <Link2 className="w-5 h-5 mr-2 text-[#FF9D00]" />
                System Integrations
              </h2>
              <Button
                variant="ghost"
                onClick={() => router.push('/integrations')}
                className="text-xs text-[#7B542F] hover:text-[#FF9D00]"
              >
                View All →
              </Button>
            </div>
            <div className="space-y-4">
              {integrations.map((integration, index) => (
                <div key={index} className="flex items-center justify-between p-4 border-2 border-[#FFE4B8] rounded-lg hover:border-[#FF9D00] transition-all duration-300 bg-gradient-to-br from-white to-[#FFF9F0]">
                  <div className="flex items-center space-x-3">
                    <div className="bg-gradient-to-br from-[#7B542F] to-[#B6771D] p-2 rounded shadow-lg">
                      {integration.icon === 'Database' && <Database className="w-5 h-5 text-white" />}
                      {integration.icon === 'Users' && <Users className="w-5 h-5 text-white" />}
                      {integration.icon === 'BarChart3' && <BarChart3 className="w-5 h-5 text-white" />}
                      {integration.icon === 'Briefcase' && <Briefcase className="w-5 h-5 text-white" />}
                    </div>
                    <div>
                      <p className="font-medium text-[#7B542F]">{integration.name}</p>
                      <p className="text-xs text-[#8B6840]">Last sync: {integration.lastSync}</p>
                    </div>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium shadow-sm ${integration.status === 'Connected'
                    ? 'bg-green-100 text-green-700 border border-green-200'
                    : 'bg-yellow-100 text-yellow-700 border border-yellow-200'
                    }`}>
                    {integration.status}
                  </span>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Recent Alerts */}
        <Card className="p-6 bg-white/80 backdrop-blur-sm border-2 border-[#FFE4B8] shadow-xl">
          <h2 className="text-xl font-bold text-[#7B542F] mb-6 flex items-center">
            <AlertCircle className="w-5 h-5 mr-2 text-[#FF9D00]" />
            Recent Alerts & Notifications
          </h2>
          <div className="space-y-3">
            {recentAlerts.map((alert) => (
              <div key={alert.id} className="flex items-center justify-between p-4 border-2 border-[#FFE4B8] rounded-lg hover:bg-[#FFF9F0] transition-all duration-300">
                <div className="flex items-start space-x-3">
                  <div className={`mt-1 ${alert.type === 'warning' ? 'text-yellow-500' :
                    alert.type === 'info' ? 'text-blue-500' :
                      'text-green-500'
                    }`}>
                    {alert.type === 'warning' ? <AlertTriangle className="w-5 h-5" /> :
                      alert.type === 'info' ? <Activity className="w-5 h-5" /> :
                        <CheckCircle className="w-5 h-5" />}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-[#7B542F]">{alert.message}</p>
                    <p className="text-xs text-[#8B6840] mt-1">{alert.time}</p>
                  </div>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-medium shadow-sm ${alert.severity === 'High' ? 'bg-red-100 text-red-700 border border-red-200' :
                  alert.severity === 'Medium' ? 'bg-yellow-100 text-yellow-700 border border-yellow-200' :
                    'bg-blue-100 text-blue-700 border border-blue-200'
                  }`}>
                  {alert.severity}
                </span>
              </div>
            ))}
          </div>
        </Card>

        {/* Quick Actions */}
        <Card className="p-6 bg-white/80 backdrop-blur-sm border-2 border-[#FFE4B8] shadow-xl">
          <h2 className="text-xl font-bold text-[#7B542F] mb-6">Quick Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Button
              onClick={() => {
                toast.success('Generating comprehensive report...', { description: 'This may take a few moments' });
                // Mock delay for report generation
                setTimeout(() => {
                  toast.success('Report ready', { description: 'Your report has been generated successfully.' });
                }, 2000);
              }}
              className="bg-gradient-to-r from-[#7B542F] to-[#B6771D] hover:from-[#B6771D] hover:to-[#FF9D00] text-white h-auto py-4 flex items-center justify-center shadow-lg transform hover:scale-105 transition-all duration-300"
            >
              <FileText className="w-5 h-5 mr-2" />
              Generate Report
            </Button>
            <Button
              variant="outline"
              onClick={() => {
                toast.info('Compliance scan started', { description: 'Scanning all connected systems...' });
                setTimeout(() => {
                  toast.success('Scan Completed', { description: 'No critical issues found.' });
                }, 3000);
              }}
              className="border-2 border-[#FF9D00] text-[#7B542F] hover:bg-[#FF9D00] hover:text-white h-auto py-4 flex items-center justify-center transition-all duration-300 transform hover:scale-105"
            >
              <Activity className="w-5 h-5 mr-2" />
              Run Compliance Scan
            </Button>
            <Button
              variant="outline"
              onClick={() => router.push('/risk-assessment')}
              className="border-2 border-[#B6771D] text-[#7B542F] hover:bg-[#B6771D] hover:text-white h-auto py-4 flex items-center justify-center transition-all duration-300 transform hover:scale-105"
            >
              <TrendingUp className="w-5 h-5 mr-2" />
              View Analytics
            </Button>
            <Button
              variant="outline"
              onClick={() => router.push('/audit-readiness')}
              className="border-2 border-[#7B542F] text-[#7B542F] hover:bg-[#7B542F] hover:text-white h-auto py-4 flex items-center justify-center transition-all duration-300 transform hover:scale-105"
            >
              <CheckSquare className="w-5 h-5 mr-2" />
              Start Audit
            </Button>
          </div>
        </Card>
      </div>
    </DashboardLayout>
  );
}