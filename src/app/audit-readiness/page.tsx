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
  CheckSquare,
  Clock,
  AlertCircle,
  CheckCircle,
  FileText,
  TrendingUp,
  Calendar,
  Users,
  Shield,
  Download,
  Play
} from 'lucide-react';
import { toast } from 'sonner';

export default function AuditReadinessPage() {
  const { isAuthenticated, isLoading } = useAuth();
  const router = useRouter();
  const [selectedGap, setSelectedGap] = useState<typeof complianceGaps[0] | null>(null);
  const [gapDetailsOpen, setGapDetailsOpen] = useState(false);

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

  const handleExportReport = () => {
    toast.success('Exporting audit readiness report...', {
      description: 'Your report will be downloaded shortly',
      icon: <Download className="w-4 h-4" />
    });
  };

  const handleStartAssessment = () => {
    toast.info('Starting audit assessment...', {
      description: 'Opening assessment wizard',
      icon: <Play className="w-4 h-4" />
    });
  };

  const handleGapDetails = (gap: typeof complianceGaps[0]) => {
    setSelectedGap(gap);
    setGapDetailsOpen(true);
  };

  const handleDownloadDocument = (docName: string, docType: string, docSize: string) => {
    toast.promise(
      new Promise((resolve) => {
        setTimeout(() => {
          // Generate document content
          const documentContent = `
===========================================
${docName}
===========================================

Document Type: ${docType}
File Size: ${docSize}
Generated: ${new Date().toLocaleString()}

-------------------------------------------
DOCUMENT SUMMARY
-------------------------------------------

This is a compliance document for audit readiness.
All information contained herein is confidential and
should be handled according to company policy.

-------------------------------------------
CONTENTS
-------------------------------------------

1. Executive Summary
2. Compliance Status
3. Risk Assessment
4. Recommendations
5. Action Items

===========================================
End of Document
===========================================
          `.trim();

          const blob = new Blob([documentContent], { type: 'text/plain' });
          const url = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = `${docName.toLowerCase().replace(/ /g, '-')}-${Date.now()}.txt`;
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
          URL.revokeObjectURL(url);

          resolve(true);
        }, 1000);
      }),
      {
        loading: `Downloading ${docName}...`,
        success: 'Document downloaded successfully!',
        error: 'Download failed'
      }
    );
  };

  const auditReadinessScore = 92;

  const complianceGaps = [
    {
      id: 1,
      area: 'Employee Training Records',
      status: 'Incomplete',
      priority: 'High',
      dueDate: '5 days',
      completion: 65,
      owner: 'HR Team',
      requiredDocs: 15,
      completedDocs: 10
    },
    {
      id: 2,
      area: 'Vendor Contracts Review',
      status: 'Pending',
      priority: 'Medium',
      dueDate: '12 days',
      completion: 40,
      owner: 'Legal Team',
      requiredDocs: 25,
      completedDocs: 10
    },
    {
      id: 3,
      area: 'Security Policy Updates',
      status: 'Complete',
      priority: 'Low',
      dueDate: 'Completed',
      completion: 100,
      owner: 'Security Team',
      requiredDocs: 8,
      completedDocs: 8
    },
    {
      id: 4,
      area: 'Data Protection Impact Assessment',
      status: 'In Progress',
      priority: 'High',
      dueDate: '8 days',
      completion: 75,
      owner: 'Compliance Team',
      requiredDocs: 12,
      completedDocs: 9
    },
    {
      id: 5,
      area: 'Incident Response Procedures',
      status: 'Complete',
      priority: 'Medium',
      dueDate: 'Completed',
      completion: 100,
      owner: 'IT Team',
      requiredDocs: 6,
      completedDocs: 6
    },
    {
      id: 6,
      area: 'Access Control Documentation',
      status: 'Pending',
      priority: 'High',
      dueDate: '3 days',
      completion: 30,
      owner: 'IT Team',
      requiredDocs: 20,
      completedDocs: 6
    }
  ];

  const upcomingAudits = [
    { id: 1, type: 'ISO 27001', date: 'Jan 15, 2025', auditor: 'BSI Group', status: 'Scheduled', readiness: 94 },
    { id: 2, type: 'SOC 2 Type II', date: 'Feb 28, 2025', auditor: 'Deloitte', status: 'Preparing', readiness: 88 },
    { id: 3, type: 'GDPR Compliance', date: 'Mar 20, 2025', auditor: 'Internal', status: 'Scheduled', readiness: 96 }
  ];

  const recentDocuments = [
    { id: 1, name: 'Q4 Compliance Report', type: 'Report', date: '2 days ago', size: '2.4 MB' },
    { id: 2, name: 'Security Policy v3.2', type: 'Policy', date: '5 days ago', size: '856 KB' },
    { id: 3, name: 'Training Records Export', type: 'Data', date: '1 week ago', size: '1.2 MB' },
    { id: 4, name: 'Vendor Assessment Template', type: 'Template', date: '2 weeks ago', size: '524 KB' }
  ];

  const stats = [
    { label: 'Open Items', value: '12', icon: AlertCircle, color: 'text-yellow-600' },
    { label: 'Completed', value: '134', icon: CheckCircle, color: 'text-green-600' },
    { label: 'In Progress', value: '8', icon: Clock, color: 'text-blue-600' },
    { label: 'Documents', value: '256', icon: FileText, color: 'text-[#B6771D]' }
  ];

  return (
    <DashboardLayout>
      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
          <div>
            <div className="flex items-center space-x-3 mb-2">
              <CheckSquare className="w-8 h-8 text-[#FF9D00]" />
              <h1 className="text-3xl font-bold bg-gradient-to-r from-[#7B542F] via-[#B6771D] to-[#FF9D00] bg-clip-text text-transparent">
                Audit Readiness
              </h1>
            </div>
            <p className="text-[#8B6840]">Continuous tracking for audits and compliance gaps</p>
          </div>
          <div className="flex items-center space-x-3">
            <Button
              onClick={handleExportReport}
              variant="outline"
              className="border-2 border-[#B6771D] text-[#7B542F] hover:bg-[#B6771D] hover:text-white"
            >
              <Download className="w-4 h-4 mr-2" />
              Export Report
            </Button>
            <Button
              onClick={handleStartAssessment}
              className="bg-gradient-to-r from-[#7B542F] to-[#B6771D] hover:from-[#B6771D] hover:to-[#FF9D00] text-white"
            >
              <Play className="w-4 h-4 mr-2" />
              Start Assessment
            </Button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <Card key={index} className="p-6 border-2 border-[#FFE4B8] bg-white/80 backdrop-blur-sm hover:shadow-xl transition-all duration-300">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-[#8B6840] mb-1">{stat.label}</p>
                    <p className="text-3xl font-bold text-[#7B542F]">{stat.value}</p>
                  </div>
                  <Icon className={`w-8 h-8 ${stat.color}`} />
                </div>
              </Card>
            );
          })}
        </div>

        {/* Readiness Score */}
        <Card className="p-6 border-2 border-[#FFE4B8] bg-gradient-to-br from-white to-[#FFF9F0]">
          <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
            <div className="text-center md:text-left">
              <p className="text-sm text-[#8B6840] mb-2">Overall Audit Readiness Score</p>
              <div className="flex items-baseline space-x-2">
                <span className="text-5xl font-bold bg-gradient-to-r from-[#7B542F] to-[#FF9D00] bg-clip-text text-transparent">
                  {auditReadinessScore}%
                </span>
              </div>
              <div className="flex items-center mt-2 text-green-600">
                <TrendingUp className="w-4 h-4 mr-1" />
                <span className="text-sm font-medium">+4% from last assessment</span>
              </div>
            </div>
            <div className="w-full md:w-64">
              <div className="relative">
                <svg className="w-32 h-32 mx-auto" viewBox="0 0 100 100">
                  <circle
                    className="text-[#FFF4E0] stroke-current"
                    strokeWidth="10"
                    cx="50"
                    cy="50"
                    r="40"
                    fill="transparent"
                  />
                  <circle
                    className="text-[#FF9D00] stroke-current"
                    strokeWidth="10"
                    strokeLinecap="round"
                    cx="50"
                    cy="50"
                    r="40"
                    fill="transparent"
                    strokeDasharray={`${auditReadinessScore * 2.51} 251.2`}
                    transform="rotate(-90 50 50)"
                  />
                  <text
                    x="50"
                    y="50"
                    className="text-xl font-bold fill-[#7B542F]"
                    dominantBaseline="middle"
                    textAnchor="middle"
                  >
                    {auditReadinessScore}%
                  </text>
                </svg>
              </div>
            </div>
          </div>
        </Card>

        {/* Compliance Gaps */}
        <Card className="p-6 border-2 border-[#FFE4B8] bg-white/80 backdrop-blur-sm">
          <h2 className="text-xl font-bold text-[#7B542F] mb-6 flex items-center">
            <AlertCircle className="w-5 h-5 mr-2 text-[#FF9D00]" />
            Compliance Gaps & Action Items
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {complianceGaps.map((gap) => (
              <div key={gap.id} className="border-2 border-[#FFE4B8] rounded-lg p-4 hover:border-[#FF9D00] transition-all duration-300 bg-gradient-to-br from-white to-[#FFF9F0]">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <h3 className="font-medium text-[#7B542F] mb-1">{gap.area}</h3>
                    <div className="flex items-center space-x-2 text-xs text-[#8B6840]">
                      <Users className="w-3 h-3" />
                      <span>{gap.owner}</span>
                    </div>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${gap.priority === 'High' ? 'bg-red-100 text-red-700 border border-red-200' :
                    gap.priority === 'Medium' ? 'bg-yellow-100 text-yellow-700 border border-yellow-200' :
                      'bg-green-100 text-green-700 border border-green-200'
                    }`}>
                    {gap.priority}
                  </span>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-[#8B6840]">Progress: {gap.completedDocs}/{gap.requiredDocs} documents</span>
                    <span className="font-medium text-[#7B542F]">{gap.completion}%</span>
                  </div>
                  <div className="w-full bg-[#FFF4E0] rounded-full h-2">
                    <div
                      className={`h-2 rounded-full transition-all duration-500 ${gap.completion === 100 ? 'bg-gradient-to-r from-green-400 to-green-600' :
                        gap.completion >= 70 ? 'bg-gradient-to-r from-[#7B542F] to-[#B6771D]' :
                          'bg-gradient-to-r from-yellow-400 to-yellow-600'
                        }`}
                      style={{ width: `${gap.completion}%` }}
                    />
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-[#FFE4B8]">
                    <div className="flex items-center text-xs">
                      <Clock className="w-3 h-3 mr-1 text-[#8B6840]" />
                      <span className={`${gap.status === 'Complete' ? 'text-green-600' :
                        gap.status === 'Incomplete' ? 'text-red-600' :
                          'text-yellow-600'
                        } font-medium`}>
                        {gap.status}
                      </span>
                      <span className="text-[#8B6840] ml-1">• Due: {gap.dueDate}</span>
                    </div>
                    <Button
                      onClick={() => handleGapDetails(gap)}
                      variant="ghost"
                      size="sm"
                      className="h-6 text-xs text-[#7B542F] hover:text-[#FF9D00]"
                    >
                      Details
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Upcoming Audits & Recent Documents */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="p-6 border-2 border-[#FFE4B8] bg-white/80 backdrop-blur-sm">
            <h2 className="text-xl font-bold text-[#7B542F] mb-4 flex items-center">
              <Calendar className="w-5 h-5 mr-2 text-[#FF9D00]" />
              Upcoming Audits
            </h2>
            <div className="space-y-3">
              {upcomingAudits.map((audit) => (
                <div key={audit.id} className="border-2 border-[#FFE4B8] rounded-lg p-4 hover:shadow-lg transition-all bg-gradient-to-br from-white to-[#FFF9F0]">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="text-sm font-medium text-[#7B542F]">{audit.type}</h3>
                      <p className="text-xs text-[#8B6840] mt-1 flex items-center">
                        <Shield className="w-3 h-3 mr-1" />
                        {audit.auditor}
                      </p>
                    </div>
                    <span className="text-xs px-2 py-1 bg-blue-100 text-blue-700 rounded-full font-medium">
                      {audit.status}
                    </span>
                  </div>
                  <div className="flex items-center justify-between pt-2 border-t border-[#FFE4B8]">
                    <span className="text-xs text-[#8B6840]">{audit.date}</span>
                    <span className="text-sm font-bold text-[#B6771D]">{audit.readiness}% ready</span>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-6 border-2 border-[#FFE4B8] bg-white/80 backdrop-blur-sm">
            <h2 className="text-xl font-bold text-[#7B542F] mb-4 flex items-center">
              <FileText className="w-5 h-5 mr-2 text-[#FF9D00]" />
              Recent Documents
            </h2>
            <div className="space-y-3">
              {recentDocuments.map((doc) => (
                <div
                  key={doc.id}
                  onClick={() => handleDownloadDocument(doc.name, doc.type, doc.size)}
                  className="border-2 border-[#FFE4B8] rounded-lg p-4 hover:bg-[#FFF9F0] transition-all cursor-pointer"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="bg-gradient-to-br from-[#7B542F] to-[#B6771D] p-2 rounded">
                        <FileText className="w-4 h-4 text-white" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-[#7B542F]">{doc.name}</p>
                        <p className="text-xs text-[#8B6840]">{doc.type} • {doc.size}</p>
                      </div>
                    </div>
                    <Download className="w-4 h-4 text-[#8B6840] hover:text-[#FF9D00]" />
                  </div>
                  <p className="text-xs text-[#8B6840] mt-2">{doc.date}</p>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>

      {/* Gap Details Modal */}
      <Dialog open={gapDetailsOpen} onOpenChange={setGapDetailsOpen}>
        <DialogContent className="max-w-2xl max-h-[85vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-[#7B542F] flex items-center">
              <AlertCircle className="w-6 h-6 mr-2 text-[#FF9D00]" />
              {selectedGap?.area}
            </DialogTitle>
            <DialogDescription className="text-[#8B6840]">
              Compliance gap details and action items
            </DialogDescription>
          </DialogHeader>

          {selectedGap && (
            <div className="space-y-6 mt-4">
              {/* Status Overview */}
              <div className="grid grid-cols-2 gap-4">
                <div className="border-2 border-[#FFE4B8] rounded-lg p-4 bg-gradient-to-br from-white to-[#FFF9F0]">
                  <p className="text-xs text-[#8B6840] mb-1">Status</p>
                  <p className={`text-lg font-bold ${selectedGap.status === 'Complete' ? 'text-green-600' :
                      selectedGap.status === 'Incomplete' ? 'text-red-600' :
                        'text-yellow-600'
                    }`}>
                    {selectedGap.status}
                  </p>
                </div>
                <div className="border-2 border-[#FFE4B8] rounded-lg p-4 bg-gradient-to-br from-white to-[#FFF9F0]">
                  <p className="text-xs text-[#8B6840] mb-1">Priority</p>
                  <p className={`text-lg font-bold ${selectedGap.priority === 'High' ? 'text-red-600' :
                      selectedGap.priority === 'Medium' ? 'text-yellow-600' :
                        'text-green-600'
                    }`}>
                    {selectedGap.priority}
                  </p>
                </div>
              </div>

              {/* Progress */}
              <div className="border-2 border-[#FFE4B8] rounded-lg p-4 bg-white">
                <h3 className="font-semibold text-[#7B542F] mb-3 flex items-center">
                  <TrendingUp className="w-4 h-4 mr-2 text-[#FF9D00]" />
                  Completion Progress
                </h3>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-[#8B6840]">Documents Completed</span>
                    <span className="font-medium text-[#7B542F]">{selectedGap.completedDocs}/{selectedGap.requiredDocs}</span>
                  </div>
                  <div className="w-full bg-[#FFF4E0] rounded-full h-3">
                    <div
                      className="bg-gradient-to-r from-[#7B542F] to-[#FF9D00] h-3 rounded-full transition-all duration-500"
                      style={{ width: `${selectedGap.completion}%` }}
                    />
                  </div>
                  <p className="text-right text-sm font-medium text-[#7B542F]">{selectedGap.completion}%</p>
                </div>
              </div>

              {/* Details */}
              <div className="border-2 border-[#FFE4B8] rounded-lg p-4 bg-white">
                <h3 className="font-semibold text-[#7B542F] mb-3 flex items-center">
                  <FileText className="w-4 h-4 mr-2 text-[#FF9D00]" />
                  Gap Details
                </h3>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-[#8B6840]">Owner:</span>
                    <span className="font-medium text-[#7B542F]">{selectedGap.owner}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#8B6840]">Due Date:</span>
                    <span className="font-medium text-[#7B542F]">{selectedGap.dueDate}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#8B6840]">Required Documents:</span>
                    <span className="font-medium text-[#7B542F]">{selectedGap.requiredDocs}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#8B6840]">Completed Documents:</span>
                    <span className="font-medium text-[#7B542F]">{selectedGap.completedDocs}</span>
                  </div>
                </div>
              </div>

              {/* Action Items */}
              <div className="border-2 border-[#FFE4B8] rounded-lg p-4 bg-white">
                <h3 className="font-semibold text-[#7B542F] mb-3 flex items-center">
                  <CheckSquare className="w-4 h-4 mr-2 text-[#FF9D00]" />
                  Required Actions
                </h3>
                <ul className="space-y-2 text-sm text-[#8B6840]">
                  <li className="flex items-start">
                    <span className="text-[#FF9D00] mr-2">•</span>
                    Complete remaining {selectedGap.requiredDocs - selectedGap.completedDocs} documents
                  </li>
                  <li className="flex items-start">
                    <span className="text-[#FF9D00] mr-2">•</span>
                    Review and update existing documentation
                  </li>
                  <li className="flex items-start">
                    <span className="text-[#FF9D00] mr-2">•</span>
                    Coordinate with {selectedGap.owner} for completion
                  </li>
                  <li className="flex items-start">
                    <span className="text-[#FF9D00] mr-2">•</span>
                    Schedule review meeting before due date
                  </li>
                </ul>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center space-x-3 pt-4">
                <Button
                  onClick={() => {
                    toast.success('Assigning task...');
                    setGapDetailsOpen(false);
                  }}
                  className="flex-1 bg-gradient-to-r from-[#7B542F] to-[#B6771D] hover:from-[#B6771D] hover:to-[#FF9D00] text-white"
                >
                  <Users className="w-4 h-4 mr-2" />
                  Assign Task
                </Button>
                <Button
                  onClick={() => {
                    setGapDetailsOpen(false);
                    toast.info('Opening documentation...');
                  }}
                  variant="outline"
                  className="flex-1 border-2 border-[#B6771D] text-[#7B542F] hover:bg-[#B6771D] hover:text-white"
                >
                  <FileText className="w-4 h-4 mr-2" />
                  View Docs
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </DashboardLayout>
  );
}