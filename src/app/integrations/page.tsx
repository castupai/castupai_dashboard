"use client";

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import DashboardLayout from '@/components/DashboardLayout';
import { useAuth } from '@/contexts/AuthContext';
import {
  Link2,
  Database,
  Users,
  BarChart3,
  Briefcase,
  CheckCircle,
  AlertCircle,
  RefreshCw,
  Settings,
  Plus,
  Activity,
  Clock,
  Zap,
  Download
} from 'lucide-react';
import { toast } from 'sonner';

export default function IntegrationsPage() {
  const { isAuthenticated, isLoading } = useAuth();
  const router = useRouter();
  const [isSyncing, setIsSyncing] = useState(false);
  const [syncingIds, setSyncingIds] = useState<number[]>([]);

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

  const handleSyncAll = async () => {
    setIsSyncing(true);
    toast.info('Starting sync for all integrations...', {
      icon: <RefreshCw className="w-4 h-4 animate-spin" />
    });

    await new Promise(resolve => setTimeout(resolve, 2000));

    toast.success('All integrations synced successfully!', {
      description: '41,400+ data points synchronized',
      icon: <CheckCircle className="w-4 h-4" />
    });
    setIsSyncing(false);
  };

  const handleSyncSingle = async (integrationName: string, id: number) => {
    setSyncingIds([...syncingIds, id]);
    toast.info(`Syncing ${integrationName}...`, {
      icon: <RefreshCw className="w-4 h-4 animate-spin" />
    });

    await new Promise(resolve => setTimeout(resolve, 1500));

    toast.success(`${integrationName} synced successfully!`, {
      icon: <CheckCircle className="w-4 h-4" />
    });
    setSyncingIds(syncingIds.filter(syncId => syncId !== id));
  };

  const handleConfigure = (integrationName: string) => {
    toast.info(`Opening configuration for ${integrationName}...`, {
      icon: <Settings className="w-4 h-4" />
    });
  };

  const handleConnect = (integration: typeof availableIntegrations[0]) => {
    toast.promise(
      new Promise((resolve) => {
        setTimeout(() => {
          setAvailableIntegrations(prev => prev.filter(i => i.id !== integration.id));
          setActiveIntegrations(prev => [...prev, {
            id: Date.now(),
            name: integration.name,
            category: integration.category,
            status: 'Connected',
            lastSync: 'Just now',
            icon: integration.icon,
            syncRate: 'Hourly',
            dataPoints: '0',
            health: 100
          }]);
          resolve(true);
        }, 1500);
      }),
      {
        loading: `Connecting to ${integration.name}...`,
        success: `${integration.name} connected successfully!`,
        error: 'Connection failed'
      }
    );
  };

  const handleDisconnect = (integration: typeof activeIntegrations[0]) => {
    toast.promise(
      new Promise((resolve) => {
        setTimeout(() => {
          setActiveIntegrations(prev => prev.filter(i => i.id !== integration.id));
          setAvailableIntegrations(prev => [...prev, {
            id: Date.now(),
            name: integration.name,
            category: integration.category,
            icon: integration.icon
          }]);
          resolve(true);
        }, 1000);
      }),
      {
        loading: `Disconnecting ${integration.name}...`,
        success: `${integration.name} disconnected successfully!`,
        error: 'Disconnect failed'
      }
    );
  };

  const handleAddIntegration = () => {
    toast.info('Opening integration marketplace...', {
      description: '150+ integrations available',
      icon: <Plus className="w-4 h-4" />
    });
  };

  const handleDownload = (fileName: string) => {
    toast.success(`Downloading ${fileName}...`, {
      icon: <Download className="w-4 h-4" />
    });
  };

  const [activeIntegrations, setActiveIntegrations] = useState([
    {
      id: 1,
      name: 'SAP ERP',
      category: 'ERP',
      status: 'Connected',
      lastSync: '5 mins ago',
      icon: Database,
      syncRate: 'Every 15 minutes',
      dataPoints: '12,847',
      health: 98
    },
    {
      id: 2,
      name: 'Workday HR',
      category: 'HR',
      status: 'Connected',
      lastSync: '10 mins ago',
      icon: Users,
      syncRate: 'Hourly',
      dataPoints: '3,452',
      health: 95
    },
    {
      id: 3,
      name: 'QuickBooks',
      category: 'Finance',
      status: 'Connected',
      lastSync: '15 mins ago',
      icon: BarChart3,
      syncRate: 'Daily',
      dataPoints: '8,234',
      health: 100
    },
    {
      id: 4,
      name: 'Legal Suite',
      category: 'Legal',
      status: 'Syncing',
      lastSync: 'In progress',
      icon: Briefcase,
      syncRate: 'Weekly',
      dataPoints: '1,567',
      health: 87
    },
    {
      id: 5,
      name: 'ServiceNow',
      category: 'IT',
      status: 'Connected',
      lastSync: '1 hour ago',
      icon: Settings,
      syncRate: 'Real-time',
      dataPoints: '5,891',
      health: 92
    },
    {
      id: 6,
      name: 'Salesforce',
      category: 'CRM',
      status: 'Warning',
      lastSync: '2 hours ago',
      icon: Activity,
      syncRate: 'Every 30 minutes',
      dataPoints: '9,432',
      health: 75
    }
  ]);

  const [availableIntegrations, setAvailableIntegrations] = useState([
    { id: 1, name: 'Microsoft Dynamics', category: 'ERP', icon: Database },
    { id: 2, name: 'BambooHR', category: 'HR', icon: Users },
    { id: 3, name: 'Oracle Financials', category: 'Finance', icon: BarChart3 },
    { id: 4, name: 'DocuSign', category: 'Legal', icon: Briefcase },
    { id: 5, name: 'Jira', category: 'IT', icon: Settings },
    { id: 6, name: 'HubSpot', category: 'CRM', icon: Activity }
  ]);

  const syncHistory = [
    { id: 1, integration: 'SAP ERP', action: 'Full sync completed', time: '5 mins ago', status: 'success', records: 1234 },
    { id: 2, integration: 'Workday HR', action: 'Incremental sync', time: '10 mins ago', status: 'success', records: 45 },
    { id: 3, integration: 'QuickBooks', action: 'Data validation', time: '15 mins ago', status: 'success', records: 890 },
    { id: 4, integration: 'Salesforce', action: 'Sync failed - retry scheduled', time: '2 hours ago', status: 'warning', records: 0 },
    { id: 5, integration: 'ServiceNow', action: 'Full sync completed', time: '1 day ago', status: 'success', records: 2341 }
  ];

  const stats = [
    { label: 'Active Integrations', value: '6', icon: Link2, color: 'text-[#7B542F]' },
    { label: 'Data Points Synced', value: '41.4K', icon: Database, color: 'text-[#B6771D]' },
    { label: 'Avg Health Score', value: '91%', icon: Activity, color: 'text-green-600' },
    { label: 'Last Sync', value: '5m', icon: Clock, color: 'text-[#FF9D00]' }
  ];

  return (
    <DashboardLayout>
      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
          <div>
            <div className="flex items-center space-x-3 mb-2">
              <Link2 className="w-8 h-8 text-[#FF9D00]" />
              <h1 className="text-3xl font-bold bg-gradient-to-r from-[#7B542F] via-[#B6771D] to-[#FF9D00] bg-clip-text text-transparent">
                System Integrations
              </h1>
            </div>
            <p className="text-[#8B6840]">Connect with ERP, HR, Finance, and Legal systems</p>
          </div>
          <div className="flex items-center space-x-3">
            <Button
              onClick={handleSyncAll}
              disabled={isSyncing}
              variant="outline"
              className="border-2 border-[#B6771D] text-[#7B542F] hover:bg-[#B6771D] hover:text-white"
            >
              <RefreshCw className={`w-4 h-4 mr-2 ${isSyncing ? 'animate-spin' : ''}`} />
              {isSyncing ? 'Syncing...' : 'Sync All'}
            </Button>
            <Button
              onClick={handleAddIntegration}
              className="bg-gradient-to-r from-[#7B542F] to-[#B6771D] hover:from-[#B6771D] hover:to-[#FF9D00] text-white"
            >
              <Plus className="w-4 h-4 mr-2" />
              Add Integration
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

        {/* Active Integrations */}
        <Card className="p-6 border-2 border-[#FFE4B8] bg-white/80 backdrop-blur-sm">
          <h2 className="text-xl font-bold text-[#7B542F] mb-6 flex items-center">
            <Zap className="w-5 h-5 mr-2 text-[#FF9D00]" />
            Active Integrations
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {activeIntegrations.map((integration) => {
              const Icon = integration.icon;
              const isCurrentlySyncing = syncingIds.includes(integration.id);
              return (
                <div key={integration.id} className="border-2 border-[#FFE4B8] rounded-lg p-4 hover:border-[#FF9D00] transition-all duration-300 bg-gradient-to-br from-white to-[#FFF9F0]">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center space-x-3">
                      <div className="bg-gradient-to-br from-[#7B542F] to-[#B6771D] p-2.5 rounded-lg shadow-lg">
                        <Icon className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <h3 className="font-medium text-[#7B542F]">{integration.name}</h3>
                        <p className="text-xs text-[#8B6840]">{integration.category}</p>
                      </div>
                    </div>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${integration.status === 'Connected'
                      ? 'bg-green-100 text-green-700 border border-green-200'
                      : integration.status === 'Syncing'
                        ? 'bg-blue-100 text-blue-700 border border-blue-200'
                        : 'bg-yellow-100 text-yellow-700 border border-yellow-200'
                      }`}>
                      {isCurrentlySyncing ? 'Syncing' : integration.status}
                    </span>
                  </div>

                  <div className="space-y-2 mb-3">
                    <div className="flex items-center justify-between text-xs text-[#8B6840]">
                      <span>Health Score</span>
                      <span className="font-medium text-[#7B542F]">{integration.health}%</span>
                    </div>
                    <div className="w-full bg-[#FFF4E0] rounded-full h-1.5">
                      <div
                        className={`h-1.5 rounded-full transition-all duration-500 ${integration.health >= 90 ? 'bg-gradient-to-r from-green-400 to-green-600' :
                          integration.health >= 80 ? 'bg-gradient-to-r from-[#7B542F] to-[#B6771D]' :
                            'bg-gradient-to-r from-yellow-400 to-yellow-600'
                          }`}
                        style={{ width: `${integration.health}%` }}
                      />
                    </div>
                  </div>

                  <div className="space-y-1 text-xs text-[#8B6840] mb-3">
                    <div className="flex items-center justify-between">
                      <span>Last sync:</span>
                      <span className="font-medium">{integration.lastSync}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>Sync rate:</span>
                      <span className="font-medium">{integration.syncRate}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>Data points:</span>
                      <span className="font-medium">{integration.dataPoints}</span>
                    </div>
                  </div>

                  <div className="space-y-2 pt-3 border-t border-[#FFE4B8]">
                    <div className="flex items-center space-x-2">
                      <Button
                        onClick={() => handleConfigure(integration.name)}
                        variant="ghost"
                        size="sm"
                        className="flex-1 h-8 text-xs text-[#7B542F] hover:text-[#FF9D00]"
                      >
                        <Settings className="w-3 h-3 mr-1" />
                        Configure
                      </Button>
                      <Button
                        onClick={() => handleSyncSingle(integration.name, integration.id)}
                        disabled={isCurrentlySyncing}
                        variant="ghost"
                        size="sm"
                        className="flex-1 h-8 text-xs text-[#7B542F] hover:text-[#FF9D00]"
                      >
                        <RefreshCw className={`w-3 h-3 mr-1 ${isCurrentlySyncing ? 'animate-spin' : ''}`} />
                        {isCurrentlySyncing ? 'Syncing...' : 'Sync Now'}
                      </Button>
                    </div>
                    <Button
                      onClick={() => handleDisconnect(integration)}
                      variant="outline"
                      size="sm"
                      className="w-full h-8 text-xs border-red-200 text-red-600 hover:bg-red-50 hover:text-red-700"
                    >
                      Disconnect
                    </Button>
                  </div>
                </div>
              );
            })}
          </div>
        </Card>

        {/* Available Integrations & Sync History */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="p-6 border-2 border-[#FFE4B8] bg-white/80 backdrop-blur-sm">
            <h2 className="text-xl font-bold text-[#7B542F] mb-4 flex items-center">
              <Plus className="w-5 h-5 mr-2 text-[#FF9D00]" />
              Available Integrations
            </h2>
            <div className="grid grid-cols-2 gap-3">
              {availableIntegrations.map((integration) => {
                const Icon = integration.icon;
                return (
                  <div key={integration.id} className="border-2 border-[#FFE4B8] rounded-lg p-4 hover:border-[#FF9D00] transition-all cursor-pointer bg-gradient-to-br from-white to-[#FFF9F0] group">
                    <div className="flex flex-col items-center text-center space-y-2">
                      <div className="bg-gradient-to-br from-[#7B542F] to-[#B6771D] p-3 rounded-lg group-hover:scale-110 transition-transform duration-300">
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-[#7B542F]">{integration.name}</p>
                        <p className="text-xs text-[#8B6840]">{integration.category}</p>
                      </div>
                      <Button
                        onClick={() => handleConnect(integration)}
                        size="sm"
                        className="w-full mt-2 bg-gradient-to-r from-[#7B542F] to-[#B6771D] hover:from-[#B6771D] hover:to-[#FF9D00] text-white h-7 text-xs"
                      >
                        Connect
                      </Button>
                    </div>
                  </div>
                );
              })}
            </div>
          </Card>

          <Card className="p-6 border-2 border-[#FFE4B8] bg-white/80 backdrop-blur-sm">
            <h2 className="text-xl font-bold text-[#7B542F] mb-4 flex items-center">
              <Clock className="w-5 h-5 mr-2 text-[#FF9D00]" />
              Sync History
            </h2>
            <div className="space-y-3">
              {syncHistory.map((item) => (
                <div key={item.id} className="flex items-start space-x-3 p-3 border border-[#FFE4B8] rounded-lg hover:bg-[#FFF9F0] transition-colors">
                  <div className={`mt-1 ${item.status === 'success' ? 'text-green-500' : 'text-yellow-500'
                    }`}>
                    {item.status === 'success' ? (
                      <CheckCircle className="w-5 h-5" />
                    ) : (
                      <AlertCircle className="w-5 h-5" />
                    )}
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-[#7B542F]">{item.integration}</p>
                    <p className="text-xs text-[#8B6840] mt-1">{item.action}</p>
                    <div className="flex items-center justify-between mt-2">
                      <span className="text-xs text-[#8B6840]">{item.time}</span>
                      {item.records > 0 && (
                        <span className="text-xs text-[#8B6840]">{item.records} records</span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}