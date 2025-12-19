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
  Target,
  TrendingUp,
  TrendingDown,
  Activity,
  AlertTriangle,
  Shield,
  Users,
  Database,
  Lock,
  FileText,
  Bell,
  BarChart3,
  ArrowUpRight,
  ArrowDownRight,
  CheckCircle,
  Download,
  Plus
} from 'lucide-react';
import { toast } from 'sonner';

export default function RiskAssessmentPage() {
  const { isAuthenticated, isLoading } = useAuth();
  const router = useRouter();
  const [selectedAssessment, setSelectedAssessment] = useState<typeof recentAssessments[0] | null>(null);
  const [reportOpen, setReportOpen] = useState(false);
  const [newAssessmentOpen, setNewAssessmentOpen] = useState(false);
  const [assessmentName, setAssessmentName] = useState('');
  const [assessmentType, setAssessmentType] = useState('security');
  const [shareDialogOpen, setShareDialogOpen] = useState(false);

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
    toast.success('Preparing risk assessment report...', {
      description: 'Generating PDF formatting',
      icon: <FileText className="w-4 h-4" />
    });

    setTimeout(() => {
      // Simulate file download
      const reportContent = `Risk Assessment Report\nGenerated: ${new Date().toLocaleDateString()}\nOverall Risk Score: 87/100\n\nRisk Categories:\n- Data Security: 95%\n- Access Control: 88%\n- Incident Response: 92%`;
      const blob = new Blob([reportContent], { type: 'text/plain' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `risk-assessment-${Date.now()}.txt`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);

      toast.success('Report downloaded successfully');
    }, 1500);
  };

  const handleNewAssessment = () => {
    setNewAssessmentOpen(true);
  };

  const handleCreateAssessment = () => {
    if (!assessmentName.trim()) {
      toast.error('Please enter an assessment name');
      return;
    }

    toast.promise(
      new Promise((resolve) => {
        setTimeout(() => {
          setNewAssessmentOpen(false);
          setAssessmentName('');
          setAssessmentType('security');
          resolve(true);
        }, 2000);
      }),
      {
        loading: 'Creating new assessment...',
        success: `${assessmentName} created successfully!`,
        error: 'Failed to create assessment'
      }
    );
  };

  const handleViewReport = (assessment: typeof recentAssessments[0]) => {
    setSelectedAssessment(assessment);
    setReportOpen(true);
  };

  const handleDownloadReport = (assessment: typeof recentAssessments[0]) => {
    toast.promise(
      new Promise((resolve) => {
        setTimeout(() => {
          // Generate report content
          const reportContent = `
===========================================
${assessment.name}
===========================================

Generated: ${new Date().toLocaleString()}
Completed: ${assessment.date}
Overall Score: ${assessment.score}%
Status: ${assessment.status}

-------------------------------------------
RISK CATEGORIES BREAKDOWN
-------------------------------------------

Data Security: 95%
  - Strong data encryption protocols
  - Regular security audits conducted
  - Comprehensive access controls

Access Control: 88%
  - Multi-factor authentication enabled
  - Role-based access control implemented
  - Regular access reviews conducted

Incident Response: 92%
  - Incident response plan in place
  - Regular drills and testing
  - Clear escalation procedures

Third-Party Risk: 78%
  - Vendor risk assessments needed
  - Contract reviews pending
  - Additional monitoring required

-------------------------------------------
STRENGTHS
-------------------------------------------
✓ Strong data encryption protocols
✓ Regular security audits conducted
✓ Comprehensive access controls
✓ Incident response plan in place

-------------------------------------------
AREAS FOR IMPROVEMENT
-------------------------------------------
! Employee training completion rate
! Third-party vendor assessments
! Documentation updates needed

-------------------------------------------
RECOMMENDATIONS
-------------------------------------------
1. Complete pending employee security training modules
2. Conduct comprehensive third-party vendor risk assessments
3. Update security policies to reflect latest compliance requirements
4. Implement additional monitoring for high-risk areas

===========================================
End of Report
===========================================
          `.trim();

          const blob = new Blob([reportContent], { type: 'text/plain' });
          const url = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = `${assessment.name.toLowerCase().replace(/ /g, '-')}-report-${Date.now()}.txt`;
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
          URL.revokeObjectURL(url);

          resolve(true);
        }, 1500);
      }),
      {
        loading: 'Generating full report...',
        success: 'Report downloaded successfully!',
        error: 'Download failed'
      }
    );
  };

  const handleShareReport = () => {
    setShareDialogOpen(true);
  };

  const handleCopyLink = () => {
    const link = `${window.location.origin}/risk-assessment/report/${selectedAssessment?.id}`;
    navigator.clipboard.writeText(link);
    toast.success('Link copied to clipboard!');
  };

  const handleEmailShare = () => {
    const subject = encodeURIComponent(`Risk Assessment Report: ${selectedAssessment?.name}`);
    const body = encodeURIComponent(`Please review the risk assessment report: ${selectedAssessment?.name}\n\nScore: ${selectedAssessment?.score}%\nStatus: ${selectedAssessment?.status}\nCompleted: ${selectedAssessment?.date}`);
    window.location.href = `mailto:?subject=${subject}&body=${body}`;
    toast.success('Opening email client...');
  };

  const riskCategories = [
    {
      category: 'Data Security',
      score: 95,
      trend: 'up',
      prediction: 'Low Risk',
      change: '+5',
      issues: 2,
      lastReview: '2 hours ago',
      icon: Lock
    },
    {
      category: 'Access Control',
      score: 88,
      trend: 'stable',
      prediction: 'Medium Risk',
      change: '0',
      issues: 5,
      lastReview: '4 hours ago',
      icon: Users
    },
    {
      category: 'Incident Response',
      score: 92,
      trend: 'up',
      prediction: 'Low Risk',
      change: '+3',
      issues: 1,
      lastReview: '1 hour ago',
      icon: Bell
    },
    {
      category: 'Third-Party Risk',
      score: 78,
      trend: 'down',
      prediction: 'Medium Risk',
      change: '-4',
      issues: 8,
      lastReview: '6 hours ago',
      icon: Shield
    },
    {
      category: 'Data Privacy',
      score: 91,
      trend: 'up',
      prediction: 'Low Risk',
      change: '+2',
      issues: 3,
      lastReview: '3 hours ago',
      icon: Database
    },
    {
      category: 'Regulatory Compliance',
      score: 85,
      trend: 'stable',
      prediction: 'Medium Risk',
      change: '0',
      issues: 4,
      lastReview: '5 hours ago',
      icon: FileText
    }
  ];

  const predictiveAlerts = [
    { id: 1, risk: 'Potential data breach vulnerability detected', severity: 'High', probability: '78%', timeframe: '7 days', category: 'Data Security' },
    { id: 2, risk: 'Third-party vendor compliance gaps', severity: 'Medium', probability: '65%', timeframe: '14 days', category: 'Third-Party Risk' },
    { id: 3, risk: 'Access control policy updates needed', severity: 'Medium', probability: '58%', timeframe: '21 days', category: 'Access Control' },
    { id: 4, risk: 'Regulatory requirement change impact', severity: 'Low', probability: '42%', timeframe: '30 days', category: 'Regulatory Compliance' }
  ];

  const recentAssessments = [
    { id: 1, name: 'Q4 2024 Security Assessment', date: '2 days ago', score: 89, status: 'Completed' },
    { id: 2, name: 'Vendor Risk Analysis', date: '5 days ago', score: 76, status: 'Completed' },
    { id: 3, name: 'GDPR Compliance Review', date: '1 week ago', score: 94, status: 'Completed' },
    { id: 4, name: 'Incident Response Drill', date: '2 weeks ago', score: 88, status: 'Completed' }
  ];

  const overallRiskScore = 87;

  return (
    <DashboardLayout>
      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
          <div>
            <div className="flex items-center space-x-3 mb-2">
              <Target className="w-8 h-8 text-[#FF9D00]" />
              <h1 className="text-3xl font-bold bg-gradient-to-r from-[#7B542F] via-[#B6771D] to-[#FF9D00] bg-clip-text text-transparent">
                Risk Assessment Dashboard
              </h1>
            </div>
            <p className="text-[#8B6840]">Predictive risk analysis and alerts</p>
          </div>
          <div className="flex items-center space-x-3">
            <Button
              onClick={handleExportReport}
              variant="outline"
              className="border-2 border-[#B6771D] text-[#7B542F] hover:bg-[#B6771D] hover:text-white"
            >
              <FileText className="w-4 h-4 mr-2" />
              Export Report
            </Button>
            <Button
              onClick={handleNewAssessment}
              className="bg-gradient-to-r from-[#7B542F] to-[#B6771D] hover:from-[#B6771D] hover:to-[#FF9D00] text-white"
            >
              New Assessment
            </Button>
          </div>
        </div>

        {/* Overall Risk Score */}
        <Card className="p-6 border-2 border-[#FFE4B8] bg-gradient-to-br from-white to-[#FFF9F0]">
          <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
            <div className="text-center md:text-left">
              <p className="text-sm text-[#8B6840] mb-2">Overall Risk Score</p>
              <div className="flex items-baseline space-x-2">
                <span className="text-5xl font-bold bg-gradient-to-r from-[#7B542F] to-[#FF9D00] bg-clip-text text-transparent">
                  {overallRiskScore}
                </span>
                <span className="text-2xl text-[#8B6840]">/ 100</span>
              </div>
              <div className="flex items-center mt-2 text-green-600">
                <TrendingUp className="w-4 h-4 mr-1" />
                <span className="text-sm font-medium">+3% from last month</span>
              </div>
            </div>
            <div className="w-full md:w-64">
              <div className="w-full bg-[#FFF4E0] rounded-full h-4">
                <div
                  className="bg-gradient-to-r from-[#7B542F] to-[#FF9D00] h-4 rounded-full transition-all duration-500"
                  style={{ width: `${overallRiskScore}%` }}
                />
              </div>
              <div className="flex justify-between text-xs text-[#8B6840] mt-2">
                <span>High Risk</span>
                <span>Medium</span>
                <span>Low Risk</span>
              </div>
            </div>
          </div>
        </Card>

        {/* Risk Categories */}
        <Card className="p-6 border-2 border-[#FFE4B8] bg-white/80 backdrop-blur-sm">
          <h2 className="text-xl font-bold text-[#7B542F] mb-6 flex items-center">
            <BarChart3 className="w-5 h-5 mr-2 text-[#FF9D00]" />
            Risk Categories Analysis
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {riskCategories.map((risk, index) => {
              const Icon = risk.icon;
              return (
                <div key={index} className="border-2 border-[#FFE4B8] rounded-lg p-4 hover:border-[#FF9D00] transition-all duration-300 bg-gradient-to-br from-white to-[#FFF9F0]">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center space-x-2">
                      <div className="bg-gradient-to-br from-[#7B542F] to-[#B6771D] p-2 rounded-lg">
                        <Icon className="w-4 h-4 text-white" />
                      </div>
                      <div>
                        <h3 className="font-medium text-[#7B542F] text-sm">{risk.category}</h3>
                        <p className="text-xs text-[#8B6840]">Last: {risk.lastReview}</p>
                      </div>
                    </div>
                    {risk.trend === 'up' ? (
                      <ArrowUpRight className="w-5 h-5 text-green-500" />
                    ) : risk.trend === 'down' ? (
                      <ArrowDownRight className="w-5 h-5 text-red-500" />
                    ) : (
                      <Activity className="w-5 h-5 text-gray-400" />
                    )}
                  </div>

                  <div className="mb-3">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-2xl font-bold text-[#7B542F]">{risk.score}%</span>
                      <span className={`text-xs px-2 py-1 rounded-full font-medium ${risk.change.startsWith('+') ? 'bg-green-100 text-green-700' :
                        risk.change.startsWith('-') ? 'bg-red-100 text-red-700' :
                          'bg-gray-100 text-gray-700'
                        }`}>
                        {risk.change}
                      </span>
                    </div>
                    <div className="w-full bg-[#FFF4E0] rounded-full h-2">
                      <div
                        className={`h-2 rounded-full transition-all duration-500 ${risk.score >= 90 ? 'bg-gradient-to-r from-green-400 to-green-600' :
                          risk.score >= 80 ? 'bg-gradient-to-r from-[#7B542F] to-[#B6771D]' :
                            'bg-gradient-to-r from-yellow-400 to-yellow-600'
                          }`}
                        style={{ width: `${risk.score}%` }}
                      />
                    </div>
                  </div>

                  <div className="flex justify-between items-center pt-3 border-t border-[#FFE4B8]">
                    <span className="text-xs text-[#8B6840]">{risk.issues} issues</span>
                    <span className={`text-xs font-medium ${risk.prediction === 'Low Risk' ? 'text-green-600' :
                      risk.prediction === 'Medium Risk' ? 'text-yellow-600' :
                        'text-red-600'
                      }`}>
                      {risk.prediction}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </Card>

        {/* Predictive Alerts & Recent Assessments */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="p-6 border-2 border-[#FFE4B8] bg-white/80 backdrop-blur-sm">
            <h2 className="text-xl font-bold text-[#7B542F] mb-4 flex items-center">
              <AlertTriangle className="w-5 h-5 mr-2 text-[#FF9D00]" />
              Predictive Risk Alerts
            </h2>
            <div className="space-y-3">
              {predictiveAlerts.map((alert) => (
                <div key={alert.id} className="border-2 border-[#FFE4B8] rounded-lg p-4 hover:border-[#FF9D00] transition-all bg-gradient-to-br from-white to-[#FFF9F0]">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="text-sm font-medium text-[#7B542F] flex-1">{alert.risk}</h3>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ml-2 ${alert.severity === 'High' ? 'bg-red-100 text-red-700 border border-red-200' :
                      alert.severity === 'Medium' ? 'bg-yellow-100 text-yellow-700 border border-yellow-200' :
                        'bg-blue-100 text-blue-700 border border-blue-200'
                      }`}>
                      {alert.severity}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-xs text-[#8B6840]">
                    <span className="flex items-center">
                      <Target className="w-3 h-3 mr-1" />
                      {alert.category}
                    </span>
                    <span>{alert.probability} probability</span>
                  </div>
                  <div className="mt-2 text-xs text-[#8B6840]">
                    Expected in: {alert.timeframe}
                  </div>
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-6 border-2 border-[#FFE4B8] bg-white/80 backdrop-blur-sm">
            <h2 className="text-xl font-bold text-[#7B542F] mb-4 flex items-center">
              <FileText className="w-5 h-5 mr-2 text-[#FF9D00]" />
              Recent Assessments
            </h2>
            <div className="space-y-3">
              {recentAssessments.map((assessment) => (
                <div key={assessment.id} className="border-2 border-[#FFE4B8] rounded-lg p-4 hover:shadow-lg transition-all bg-gradient-to-br from-white to-[#FFF9F0]">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="text-sm font-medium text-[#7B542F]">{assessment.name}</h3>
                      <p className="text-xs text-[#8B6840] mt-1">{assessment.date}</p>
                    </div>
                    <span className="text-lg font-bold text-[#B6771D]">{assessment.score}%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="px-2 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium">
                      {assessment.status}
                    </span>
                    <Button
                      onClick={() => handleViewReport(assessment)}
                      variant="ghost"
                      size="sm"
                      className="h-7 text-xs text-[#7B542F] hover:text-[#FF9D00]"
                    >
                      View Report
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>

      {/* Assessment Report Modal */}
      <Dialog open={reportOpen} onOpenChange={setReportOpen}>
        <DialogContent className="max-w-3xl max-h-[85vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-[#7B542F] flex items-center">
              <FileText className="w-6 h-6 mr-2 text-[#FF9D00]" />
              {selectedAssessment?.name}
            </DialogTitle>
            <DialogDescription className="text-[#8B6840]">
              Completed {selectedAssessment?.date} • Score: {selectedAssessment?.score}%
            </DialogDescription>
          </DialogHeader>

          {selectedAssessment && (
            <div className="space-y-6 mt-4">
              {/* Score Overview */}
              <div className="border-2 border-[#FFE4B8] rounded-lg p-6 bg-gradient-to-br from-white to-[#FFF9F0]">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <p className="text-sm text-[#8B6840] mb-1">Overall Score</p>
                    <p className="text-4xl font-bold bg-gradient-to-r from-[#7B542F] to-[#FF9D00] bg-clip-text text-transparent">
                      {selectedAssessment.score}%
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-[#8B6840] mb-1">Status</p>
                    <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium">
                      {selectedAssessment.status}
                    </span>
                  </div>
                </div>
                <div className="w-full bg-[#FFF4E0] rounded-full h-3">
                  <div
                    className="bg-gradient-to-r from-[#7B542F] to-[#FF9D00] h-3 rounded-full transition-all duration-500"
                    style={{ width: `${selectedAssessment.score}%` }}
                  />
                </div>
              </div>

              {/* Assessment Details */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="border-2 border-[#FFE4B8] rounded-lg p-4 bg-white">
                  <h3 className="font-semibold text-[#7B542F] mb-3 flex items-center">
                    <CheckCircle className="w-4 h-4 mr-2 text-green-600" />
                    Strengths
                  </h3>
                  <ul className="space-y-2 text-sm text-[#8B6840]">
                    <li className="flex items-start">
                      <span className="text-green-600 mr-2">✓</span>
                      Strong data encryption protocols
                    </li>
                    <li className="flex items-start">
                      <span className="text-green-600 mr-2">✓</span>
                      Regular security audits conducted
                    </li>
                    <li className="flex items-start">
                      <span className="text-green-600 mr-2">✓</span>
                      Comprehensive access controls
                    </li>
                    <li className="flex items-start">
                      <span className="text-green-600 mr-2">✓</span>
                      Incident response plan in place
                    </li>
                  </ul>
                </div>

                <div className="border-2 border-[#FFE4B8] rounded-lg p-4 bg-white">
                  <h3 className="font-semibold text-[#7B542F] mb-3 flex items-center">
                    <AlertTriangle className="w-4 h-4 mr-2 text-yellow-600" />
                    Areas for Improvement
                  </h3>
                  <ul className="space-y-2 text-sm text-[#8B6840]">
                    <li className="flex items-start">
                      <span className="text-yellow-600 mr-2">!</span>
                      Employee training completion rate
                    </li>
                    <li className="flex items-start">
                      <span className="text-yellow-600 mr-2">!</span>
                      Third-party vendor assessments
                    </li>
                    <li className="flex items-start">
                      <span className="text-yellow-600 mr-2">!</span>
                      Documentation updates needed
                    </li>
                  </ul>
                </div>
              </div>

              {/* Risk Categories Breakdown */}
              <div className="border-2 border-[#FFE4B8] rounded-lg p-4 bg-white">
                <h3 className="font-semibold text-[#7B542F] mb-4 flex items-center">
                  <BarChart3 className="w-4 h-4 mr-2 text-[#FF9D00]" />
                  Risk Categories Breakdown
                </h3>
                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-[#8B6840]">Data Security</span>
                      <span className="font-medium text-[#7B542F]">95%</span>
                    </div>
                    <div className="w-full bg-[#FFF4E0] rounded-full h-2">
                      <div className="bg-gradient-to-r from-green-400 to-green-600 h-2 rounded-full" style={{ width: '95%' }} />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-[#8B6840]">Access Control</span>
                      <span className="font-medium text-[#7B542F]">88%</span>
                    </div>
                    <div className="w-full bg-[#FFF4E0] rounded-full h-2">
                      <div className="bg-gradient-to-r from-[#7B542F] to-[#B6771D] h-2 rounded-full" style={{ width: '88%' }} />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-[#8B6840]">Incident Response</span>
                      <span className="font-medium text-[#7B542F]">92%</span>
                    </div>
                    <div className="w-full bg-[#FFF4E0] rounded-full h-2">
                      <div className="bg-gradient-to-r from-green-400 to-green-600 h-2 rounded-full" style={{ width: '92%' }} />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-[#8B6840]">Third-Party Risk</span>
                      <span className="font-medium text-[#7B542F]">78%</span>
                    </div>
                    <div className="w-full bg-[#FFF4E0] rounded-full h-2">
                      <div className="bg-gradient-to-r from-yellow-400 to-yellow-600 h-2 rounded-full" style={{ width: '78%' }} />
                    </div>
                  </div>
                </div>
              </div>

              {/* Recommendations */}
              <div className="border-2 border-[#FFE4B8] rounded-lg p-4 bg-white">
                <h3 className="font-semibold text-[#7B542F] mb-3 flex items-center">
                  <Target className="w-4 h-4 mr-2 text-[#FF9D00]" />
                  Recommendations
                </h3>
                <ol className="list-decimal list-inside space-y-2 text-sm text-[#8B6840]">
                  <li>Complete pending employee security training modules</li>
                  <li>Conduct comprehensive third-party vendor risk assessments</li>
                  <li>Update security policies to reflect latest compliance requirements</li>
                  <li>Implement additional monitoring for high-risk areas</li>
                </ol>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center space-x-3 pt-4">
                <Button
                  onClick={() => {
                    if (selectedAssessment) {
                      handleDownloadReport(selectedAssessment);
                    }
                  }}
                  className="flex-1 bg-gradient-to-r from-[#7B542F] to-[#B6771D] hover:from-[#B6771D] hover:to-[#FF9D00] text-white"
                >
                  <Download className="w-4 h-4 mr-2" />
                  Download Full Report
                </Button>
                <Button
                  onClick={handleShareReport}
                  variant="outline"
                  className="flex-1 border-2 border-[#B6771D] text-[#7B542F] hover:bg-[#B6771D] hover:text-white"
                >
                  Share Report
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* New Assessment Modal */}
      <Dialog open={newAssessmentOpen} onOpenChange={setNewAssessmentOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-[#7B542F] flex items-center">
              <Plus className="w-6 h-6 mr-2 text-[#FF9D00]" />
              Create New Risk Assessment
            </DialogTitle>
            <DialogDescription className="text-[#8B6840]">
              Set up a new risk assessment to evaluate your organization's security posture
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-6 mt-4">
            {/* Assessment Name */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-[#7B542F]">
                Assessment Name *
              </label>
              <input
                type="text"
                value={assessmentName}
                onChange={(e) => setAssessmentName(e.target.value)}
                placeholder="e.g., Q1 2025 Security Assessment"
                className="w-full px-4 py-2 border-2 border-[#FFE4B8] rounded-lg focus:border-[#FF9D00] focus:outline-none text-[#7B542F]"
              />
            </div>

            {/* Assessment Type */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-[#7B542F]">
                Assessment Type *
              </label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => setAssessmentType('security')}
                  className={`p-4 border-2 rounded-lg text-left transition-all ${assessmentType === 'security'
                    ? 'border-[#FF9D00] bg-[#FFF9F0]'
                    : 'border-[#FFE4B8] hover:border-[#FF9D00]'
                    }`}
                >
                  <div className="flex items-center space-x-2 mb-2">
                    <Shield className="w-5 h-5 text-[#FF9D00]" />
                    <span className="font-medium text-[#7B542F]">Security Assessment</span>
                  </div>
                  <p className="text-xs text-[#8B6840]">Evaluate security controls and vulnerabilities</p>
                </button>
                <button
                  onClick={() => setAssessmentType('compliance')}
                  className={`p-4 border-2 rounded-lg text-left transition-all ${assessmentType === 'compliance'
                    ? 'border-[#FF9D00] bg-[#FFF9F0]'
                    : 'border-[#FFE4B8] hover:border-[#FF9D00]'
                    }`}
                >
                  <div className="flex items-center space-x-2 mb-2">
                    <CheckCircle className="w-5 h-5 text-[#FF9D00]" />
                    <span className="font-medium text-[#7B542F]">Compliance Review</span>
                  </div>
                  <p className="text-xs text-[#8B6840]">Review regulatory compliance status</p>
                </button>
                <button
                  onClick={() => setAssessmentType('vendor')}
                  className={`p-4 border-2 rounded-lg text-left transition-all ${assessmentType === 'vendor'
                    ? 'border-[#FF9D00] bg-[#FFF9F0]'
                    : 'border-[#FFE4B8] hover:border-[#FF9D00]'
                    }`}
                >
                  <div className="flex items-center space-x-2 mb-2">
                    <Users className="w-5 h-5 text-[#FF9D00]" />
                    <span className="font-medium text-[#7B542F]">Vendor Risk</span>
                  </div>
                  <p className="text-xs text-[#8B6840]">Assess third-party vendor risks</p>
                </button>
                <button
                  onClick={() => setAssessmentType('incident')}
                  className={`p-4 border-2 rounded-lg text-left transition-all ${assessmentType === 'incident'
                    ? 'border-[#FF9D00] bg-[#FFF9F0]'
                    : 'border-[#FFE4B8] hover:border-[#FF9D00]'
                    }`}
                >
                  <div className="flex items-center space-x-2 mb-2">
                    <AlertTriangle className="w-5 h-5 text-[#FF9D00]" />
                    <span className="font-medium text-[#7B542F]">Incident Response</span>
                  </div>
                  <p className="text-xs text-[#8B6840]">Test incident response capabilities</p>
                </button>
              </div>
            </div>

            {/* Scope */}
            <div className="border-2 border-[#FFE4B8] rounded-lg p-4 bg-[#FFF9F0]">
              <h4 className="font-medium text-[#7B542F] mb-3">Assessment Scope</h4>
              <div className="space-y-2">
                <label className="flex items-center space-x-2 text-sm text-[#8B6840]">
                  <input type="checkbox" defaultChecked className="rounded border-[#FFE4B8]" />
                  <span>Data Security</span>
                </label>
                <label className="flex items-center space-x-2 text-sm text-[#8B6840]">
                  <input type="checkbox" defaultChecked className="rounded border-[#FFE4B8]" />
                  <span>Access Control</span>
                </label>
                <label className="flex items-center space-x-2 text-sm text-[#8B6840]">
                  <input type="checkbox" defaultChecked className="rounded border-[#FFE4B8]" />
                  <span>Incident Response</span>
                </label>
                <label className="flex items-center space-x-2 text-sm text-[#8B6840]">
                  <input type="checkbox" className="rounded border-[#FFE4B8]" />
                  <span>Third-Party Risk</span>
                </label>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center space-x-3 pt-4">
              <Button
                onClick={() => {
                  setNewAssessmentOpen(false);
                  setAssessmentName('');
                  setAssessmentType('security');
                }}
                variant="outline"
                className="flex-1 border-2 border-[#FFE4B8] text-[#7B542F] hover:bg-[#FFF4E0]"
              >
                Cancel
              </Button>
              <Button
                onClick={handleCreateAssessment}
                className="flex-1 bg-gradient-to-r from-[#7B542F] to-[#B6771D] hover:from-[#B6771D] hover:to-[#FF9D00] text-white"
              >
                <Plus className="w-4 h-4 mr-2" />
                Create Assessment
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Share Report Dialog */}
      <Dialog open={shareDialogOpen} onOpenChange={setShareDialogOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold text-[#7B542F] flex items-center">
              <FileText className="w-5 h-5 mr-2 text-[#FF9D00]" />
              Share Report
            </DialogTitle>
            <DialogDescription className="text-[#8B6840]">
              Share {selectedAssessment?.name} with your team
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 mt-4">
            {/* Share Options */}
            <div className="space-y-3">
              <button
                onClick={handleCopyLink}
                className="w-full p-4 border-2 border-[#FFE4B8] rounded-lg hover:border-[#FF9D00] hover:bg-[#FFF9F0] transition-all text-left"
              >
                <div className="flex items-center space-x-3">
                  <div className="bg-gradient-to-br from-[#7B542F] to-[#B6771D] p-2 rounded-lg">
                    <FileText className="w-5 h-5 text-white" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-[#7B542F]">Copy Link</p>
                    <p className="text-xs text-[#8B6840]">Share via link</p>
                  </div>
                </div>
              </button>

              <button
                onClick={handleEmailShare}
                className="w-full p-4 border-2 border-[#FFE4B8] rounded-lg hover:border-[#FF9D00] hover:bg-[#FFF9F0] transition-all text-left"
              >
                <div className="flex items-center space-x-3">
                  <div className="bg-gradient-to-br from-[#7B542F] to-[#B6771D] p-2 rounded-lg">
                    <Users className="w-5 h-5 text-white" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-[#7B542F]">Email</p>
                    <p className="text-xs text-[#8B6840]">Send via email</p>
                  </div>
                </div>
              </button>

              <button
                onClick={() => {
                  if (selectedAssessment) {
                    handleDownloadReport(selectedAssessment);
                    setShareDialogOpen(false);
                  }
                }}
                className="w-full p-4 border-2 border-[#FFE4B8] rounded-lg hover:border-[#FF9D00] hover:bg-[#FFF9F0] transition-all text-left"
              >
                <div className="flex items-center space-x-3">
                  <div className="bg-gradient-to-br from-[#7B542F] to-[#B6771D] p-2 rounded-lg">
                    <Download className="w-5 h-5 text-white" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-[#7B542F]">Download & Share</p>
                    <p className="text-xs text-[#8B6840]">Download to share manually</p>
                  </div>
                </div>
              </button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </DashboardLayout>
  );
}