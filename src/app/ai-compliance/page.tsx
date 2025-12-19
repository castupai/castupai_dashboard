"use client";

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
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
  Zap,
  Activity,
  Clock,
  Settings,
  CheckCircle,
  AlertTriangle,
  RefreshCw,
  FileText,
  TrendingUp,
  AlertCircle,
  Sparkles,
  PlayCircle,
  PauseCircle,
  Download
} from 'lucide-react';
import { toast } from 'sonner';

export default function AICompliancePage() {
  const { isAuthenticated, isLoading } = useAuth();
  const router = useRouter();
  const [autoMonitoring, setAutoMonitoring] = useState(true);
  const [isScanning, setIsScanning] = useState(false);
  const [selectedRegulation, setSelectedRegulation] = useState<typeof regulations[0] | null>(null);
  const [detailsOpen, setDetailsOpen] = useState(false);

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

  const handleToggleMonitoring = () => {
    setAutoMonitoring(!autoMonitoring);
    if (!autoMonitoring) {
      toast.success('AI Monitoring resumed!', {
        description: 'Real-time compliance monitoring is now active',
        icon: <PlayCircle className="w-4 h-4" />
      });
    } else {
      toast.info('AI Monitoring paused', {
        description: 'You can resume monitoring anytime',
        icon: <PauseCircle className="w-4 h-4" />
      });
    }
  };

  const handleConfigure = () => {
    router.push('/settings?tab=ai-engine');
  };

  const handleGenerateReport = () => {
    toast.success('Generating compliance report...', {
      description: 'Your report will be ready in a few moments',
      icon: <FileText className="w-4 h-4" />
    });

    // Simulate report generation
    setTimeout(() => {
      const reportData = `Compliance Report - ${new Date().toLocaleDateString()}\n\nRegulations Monitored: 156\nCompliance Rate: 94.2%\nActive Alerts: 3\n\nDetailed Analysis:\n- GDPR Article 32: Compliant\n- CCPA Section 1798.100: Review Needed\n- HIPAA § 164.312: Compliant\n- SOC2 CC6.1: Compliant\n- ISO 27001 A.12.1: Pending Review\n- PCI DSS 3.4: Compliant`;

      const blob = new Blob([reportData], { type: 'text/plain' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `compliance-report-${Date.now()}.txt`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);

      toast.success('Report generated successfully!', {
        description: 'Download started automatically',
        icon: <Download className="w-4 h-4" />
      });
    }, 2000);
  };

  const handleComplianceScan = () => {
    if (isScanning) return;

    setIsScanning(true);
    toast.info('Running compliance scan...', {
      description: 'Scanning all 156 regulations',
      icon: <RefreshCw className="w-4 h-4 animate-spin" />
    });

    setTimeout(() => {
      setIsScanning(false);
      toast.success('Compliance scan completed!', {
        description: 'All regulations checked successfully',
        icon: <CheckCircle className="w-4 h-4" />
      });
    }, 3000);
  };

  const handleViewAnalytics = () => {
    router.push('/risk-assessment');
  };

  const handleStartAudit = () => {
    router.push('/audit-readiness');
  };

  const handleDownloadModalReport = () => {
    if (!selectedRegulation) return;

    toast.success(`Generating report for ${selectedRegulation.name}...`, {
      description: 'Your report will be ready in a few moments',
      icon: <FileText className="w-4 h-4" />
    });

    setTimeout(() => {
      const reportData = `Regulation Compliance Report\nDate: ${new Date().toLocaleString()}\n\nRegulation: ${selectedRegulation.name}\nStatus: ${selectedRegulation.status}\nRisk Level: ${selectedRegulation.risk}\nLast Check: ${selectedRegulation.lastCheck}\nNext Check: ${selectedRegulation.nextCheck}\n\nAutomated Monitoring: Active\n\nCompliance Analysis:\nThe system has analyzed compliance requirements for ${selectedRegulation.name} and determined the current status as ${selectedRegulation.status}.`;

      const blob = new Blob([reportData], { type: 'text/plain' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${selectedRegulation.name.replace(/\s+/g, '-').toLowerCase()}-report.txt`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);

      toast.success('Report generated successfully!', {
        description: 'Download started automatically',
        icon: <Download className="w-4 h-4" />
      });
    }, 1500);
  };

  const regulations = [
    { id: 1, name: 'GDPR Article 32', status: 'Compliant', lastCheck: '10 mins ago', nextCheck: '2 hours', automated: true, risk: 'Low' },
    { id: 2, name: 'CCPA Section 1798.100', status: 'Review Needed', lastCheck: '25 mins ago', nextCheck: '1 hour', automated: true, risk: 'Medium' },
    { id: 3, name: 'HIPAA § 164.312', status: 'Compliant', lastCheck: '1 hour ago', nextCheck: '4 hours', automated: true, risk: 'Low' },
    { id: 4, name: 'SOC2 CC6.1', status: 'Compliant', lastCheck: '2 hours ago', nextCheck: '6 hours', automated: true, risk: 'Low' },
    { id: 5, name: 'ISO 27001 A.12.1', status: 'Pending Review', lastCheck: '3 hours ago', nextCheck: '8 hours', automated: true, risk: 'High' },
    { id: 6, name: 'PCI DSS 3.4', status: 'Compliant', lastCheck: '45 mins ago', nextCheck: '3 hours', automated: true, risk: 'Low' }
  ];

  const recentActivity = [
    { id: 1, action: 'Regulation scan completed', regulation: 'GDPR Article 32', time: '10 mins ago', result: 'Pass' },
    { id: 2, action: 'Compliance gap detected', regulation: 'CCPA Section 1798.100', time: '25 mins ago', result: 'Warning' },
    { id: 3, action: 'Automated report generated', regulation: 'All frameworks', time: '1 hour ago', result: 'Success' },
    { id: 4, action: 'Policy update detected', regulation: 'HIPAA § 164.312', time: '2 hours ago', result: 'Info' }
  ];

  const stats = [
    { label: 'Regulations Monitored', value: '156', change: '+12', trend: 'up' },
    { label: 'Automated Checks/Day', value: '2,847', change: '+234', trend: 'up' },
    { label: 'Compliance Rate', value: '94.2%', change: '+2.1%', trend: 'up' },
    { label: 'Active Alerts', value: '3', change: '-5', trend: 'down' }
  ];

  const handleViewDetails = (regulation: typeof regulations[0]) => {
    setSelectedRegulation(regulation);
    setDetailsOpen(true);
  };

  return (
    <DashboardLayout>
      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
          <div>
            <div className="flex items-center space-x-3 mb-2">
              <Zap className="w-8 h-8 text-[#FF9D00] animate-pulse" />
              <h1 className="text-3xl font-bold bg-gradient-to-r from-[#7B542F] via-[#B6771D] to-[#FF9D00] bg-clip-text text-transparent">
                AI Compliance Engine
              </h1>
            </div>
            <p className="text-[#8B6840]">Automated monitoring and reporting of regulations</p>
          </div>
          <div className="flex items-center space-x-3">
            <Button
              onClick={handleConfigure}
              variant="outline"
              className="border-2 border-[#B6771D] text-[#7B542F] hover:bg-[#B6771D] hover:text-white"
            >
              <Settings className="w-4 h-4 mr-2" />
              Configure
            </Button>
            <Button
              onClick={handleToggleMonitoring}
              className={`${autoMonitoring
                ? 'bg-gradient-to-r from-[#7B542F] to-[#B6771D]'
                : 'bg-gray-400'
                } text-white hover:opacity-90`}
            >
              {autoMonitoring ? (
                <>
                  <PauseCircle className="w-4 h-4 mr-2" />
                  Pause Monitoring
                </>
              ) : (
                <>
                  <PlayCircle className="w-4 h-4 mr-2" />
                  Resume Monitoring
                </>
              )}
            </Button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <Card key={index} className="p-6 border-2 border-[#FFE4B8] bg-white/80 backdrop-blur-sm hover:shadow-xl transition-all duration-300 transform hover:scale-105">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm text-[#8B6840] font-medium">{stat.label}</p>
                <span className={`text-xs px-2 py-1 rounded-full ${stat.trend === 'up' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'
                  }`}>
                  {stat.change}
                </span>
              </div>
              <p className="text-3xl font-bold text-[#7B542F]">{stat.value}</p>
              <div className="flex items-center mt-2">
                {stat.trend === 'up' && <TrendingUp className="w-4 h-4 text-green-500 mr-1" />}
                <span className="text-xs text-[#8B6840]">vs last period</span>
              </div>
            </Card>
          ))}
        </div>

        {/* AI Monitoring Status */}
        <Card className="p-6 border-2 border-[#FFE4B8] bg-white/80 backdrop-blur-sm">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-[#7B542F] flex items-center">
              <Activity className="w-5 h-5 mr-2 text-[#FF9D00]" />
              Real-Time Monitoring Status
            </h2>
            <div className="flex items-center space-x-2">
              {autoMonitoring && (
                <>
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                  <span className="text-sm text-green-600 font-medium">Active</span>
                </>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {regulations.map((reg) => (
              <div key={reg.id} className="border-2 border-[#FFE4B8] rounded-lg p-4 hover:border-[#FF9D00] transition-all duration-300 bg-gradient-to-br from-white to-[#FFF9F0]">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <h3 className="font-medium text-[#7B542F] mb-1">{reg.name}</h3>
                    <div className="flex items-center space-x-2 text-xs text-[#8B6840]">
                      <Clock className="w-3 h-3" />
                      <span>Last check: {reg.lastCheck}</span>
                    </div>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${reg.status === 'Compliant'
                    ? 'bg-green-100 text-green-700 border border-green-200'
                    : reg.status === 'Review Needed'
                      ? 'bg-yellow-100 text-yellow-700 border border-yellow-200'
                      : 'bg-orange-100 text-orange-700 border border-orange-200'
                    }`}>
                    {reg.status}
                  </span>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-[#8B6840]">Next check in: {reg.nextCheck}</span>
                    <span className={`font-medium ${reg.risk === 'Low' ? 'text-green-600' :
                      reg.risk === 'Medium' ? 'text-yellow-600' :
                        'text-red-600'
                      }`}>
                      {reg.risk} Risk
                    </span>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-[#FFE4B8]">
                    <div className="flex items-center text-xs text-[#8B6840]">
                      <Sparkles className="w-3 h-3 mr-1 text-[#FF9D00]" />
                      AI Monitoring Active
                    </div>
                    <Button
                      onClick={() => handleViewDetails(reg)}
                      variant="ghost"
                      size="sm"
                      className="h-7 text-xs text-[#7B542F] hover:text-[#7B542F] hover:bg-[#FFF4E0]"
                    >
                      View Details
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Recent Activity & Quick Actions */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <Card className="lg:col-span-2 p-6 border-2 border-[#FFE4B8] bg-white/80 backdrop-blur-sm">
            <h2 className="text-xl font-bold text-[#7B542F] mb-4 flex items-center">
              <RefreshCw className="w-5 h-5 mr-2 text-[#FF9D00]" />
              Recent Activity
            </h2>
            <div className="space-y-3">
              {recentActivity.map((activity) => (
                <div key={activity.id} className="flex items-start space-x-3 p-3 border border-[#FFE4B8] rounded-lg hover:bg-[#FFF9F0] transition-colors">
                  <div className={`mt-1 ${activity.result === 'Pass' ? 'text-green-500' :
                    activity.result === 'Warning' ? 'text-yellow-500' :
                      activity.result === 'Success' ? 'text-blue-500' :
                        'text-gray-500'
                    }`}>
                    {activity.result === 'Pass' ? <CheckCircle className="w-5 h-5" /> :
                      activity.result === 'Warning' ? <AlertTriangle className="w-5 h-5" /> :
                        activity.result === 'Success' ? <CheckCircle className="w-5 h-5" /> :
                          <AlertCircle className="w-5 h-5" />}
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-[#7B542F]">{activity.action}</p>
                    <p className="text-xs text-[#8B6840]">{activity.regulation}</p>
                    <p className="text-xs text-[#8B6840] mt-1">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-6 border-2 border-[#FFE4B8] bg-white/80 backdrop-blur-sm">
            <h2 className="text-xl font-bold text-[#7B542F] mb-4">Quick Actions</h2>
            <div className="space-y-3">
              <Button
                onClick={handleGenerateReport}
                className="w-full bg-gradient-to-r from-[#7B542F] to-[#B6771D] hover:from-[#B6771D] hover:to-[#FF9D00] text-white transition-all duration-300"
              >
                <FileText className="w-4 h-4 mr-2" />
                Generate Report
              </Button>
              <Button
                onClick={handleComplianceScan}
                disabled={isScanning}
                variant="outline"
                className="w-full border-2 border-[#FF9D00] text-[#7B542F] hover:bg-[#FF9D00] hover:text-white transition-all duration-300"
              >
                <RefreshCw className={`w-4 h-4 mr-2 ${isScanning ? 'animate-spin' : ''}`} />
                Run Compliance Scan
              </Button>
              <Button
                onClick={handleViewAnalytics}
                variant="outline"
                className="w-full border-2 border-[#B6771D] text-[#7B542F] hover:bg-[#B6771D] hover:text-white transition-all duration-300"
              >
                <Activity className="w-4 h-4 mr-2" />
                View Analytics
              </Button>
              <Button
                onClick={handleStartAudit}
                variant="outline"
                className="w-full border-2 border-[#7B542F] text-[#7B542F] hover:bg-[#7B542F] hover:text-white transition-all duration-300"
              >
                <CheckCircle className="w-4 h-4 mr-2" />
                Start Audit
              </Button>
            </div>
          </Card>
        </div>
      </div>

      {/* Regulation Details Modal */}
      <Dialog open={detailsOpen} onOpenChange={setDetailsOpen}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-[#7B542F] flex items-center">
              <Sparkles className="w-6 h-6 mr-2 text-[#FF9D00]" />
              {selectedRegulation?.name}
            </DialogTitle>
            <DialogDescription className="text-[#8B6840]">
              Detailed compliance information and monitoring status
            </DialogDescription>
          </DialogHeader>

          {selectedRegulation && (
            <div className="space-y-6 mt-4">
              {/* Status Overview */}
              <div className="grid grid-cols-2 gap-4">
                <div className="border-2 border-[#FFE4B8] rounded-lg p-4 bg-gradient-to-br from-white to-[#FFF9F0]">
                  <p className="text-xs text-[#8B6840] mb-1">Current Status</p>
                  <p className={`text-lg font-bold ${selectedRegulation.status === 'Compliant' ? 'text-green-600' :
                    selectedRegulation.status === 'Review Needed' ? 'text-yellow-600' :
                      'text-orange-600'
                    }`}>
                    {selectedRegulation.status}
                  </p>
                </div>
                <div className="border-2 border-[#FFE4B8] rounded-lg p-4 bg-gradient-to-br from-white to-[#FFF9F0]">
                  <p className="text-xs text-[#8B6840] mb-1">Risk Level</p>
                  <p className={`text-lg font-bold ${selectedRegulation.risk === 'Low' ? 'text-green-600' :
                    selectedRegulation.risk === 'Medium' ? 'text-yellow-600' :
                      'text-red-600'
                    }`}>
                    {selectedRegulation.risk} Risk
                  </p>
                </div>
              </div>

              {/* Monitoring Info */}
              <div className="border-2 border-[#FFE4B8] rounded-lg p-4 bg-white">
                <h3 className="font-semibold text-[#7B542F] mb-3 flex items-center">
                  <Activity className="w-4 h-4 mr-2 text-[#FF9D00]" />
                  Monitoring Schedule
                </h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-[#8B6840]">Last Check:</span>
                    <span className="font-medium text-[#7B542F]">{selectedRegulation.lastCheck}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#8B6840]">Next Check:</span>
                    <span className="font-medium text-[#7B542F]">{selectedRegulation.nextCheck}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#8B6840]">Automation:</span>
                    <span className="font-medium text-green-600">Active</span>
                  </div>
                </div>
              </div>

              {/* Compliance Details */}
              <div className="border-2 border-[#FFE4B8] rounded-lg p-4 bg-white">
                <h3 className="font-semibold text-[#7B542F] mb-3 flex items-center">
                  <FileText className="w-4 h-4 mr-2 text-[#FF9D00]" />
                  Compliance Requirements
                </h3>
                <div className="space-y-3 text-sm">
                  <div>
                    <p className="font-medium text-[#7B542F] mb-1">Description:</p>
                    <p className="text-[#8B6840]">
                      {selectedRegulation.name === 'GDPR Article 32' && 'Security of processing - implementing appropriate technical and organizational measures to ensure a level of security appropriate to the risk.'}
                      {selectedRegulation.name === 'CCPA Section 1798.100' && 'Right to know what personal information is collected, used, shared or sold - consumers have the right to request disclosure.'}
                      {selectedRegulation.name === 'HIPAA § 164.312' && 'Technical safeguards - implement technical policies and procedures for electronic information systems that maintain electronic protected health information.'}
                      {selectedRegulation.name === 'SOC2 CC6.1' && 'Logical and physical access controls - the entity implements logical access security software, infrastructure, and architectures over protected information assets.'}
                      {selectedRegulation.name === 'ISO 27001 A.12.1' && 'Operational procedures and responsibilities - ensuring correct and secure operations of information processing facilities.'}
                      {selectedRegulation.name === 'PCI DSS 3.4' && 'Render PAN unreadable anywhere it is stored - protect cardholder data with strong cryptography and security protocols.'}
                    </p>
                  </div>
                  <div>
                    <p className="font-medium text-[#7B542F] mb-1">Key Controls:</p>
                    <ul className="list-disc list-inside text-[#8B6840] space-y-1">
                      <li>Automated compliance scanning</li>
                      <li>Real-time monitoring and alerts</li>
                      <li>Documentation and audit trails</li>
                      <li>Regular compliance assessments</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center space-x-3 pt-4">
                <Button
                  onClick={handleDownloadModalReport}
                  className="flex-1 bg-gradient-to-r from-[#7B542F] to-[#B6771D] hover:from-[#B6771D] hover:to-[#FF9D00] text-white"
                >
                  <Download className="w-4 h-4 mr-2" />
                  Download Report
                </Button>
                <Button
                  onClick={handleConfigure}
                  variant="outline"
                  className="flex-1 border-2 border-[#B6771D] text-[#7B542F] hover:bg-[#B6771D] hover:text-white"
                >
                  <Settings className="w-4 h-4 mr-2" />
                  Configure
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </DashboardLayout>
  );
}