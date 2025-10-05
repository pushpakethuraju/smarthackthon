import { useState, useEffect } from 'react';
import {
  Radio,
  MapPin,
  Activity,
  Battery,
  Signal,
  AlertTriangle,
  Users,
  Plane,
  Bell,
  TrendingUp,
} from 'lucide-react';
import { mockRescuers, mockDrones, mockAlerts, mockDashboardStats } from '../data/mockData';
import { Rescuer, DroneRelay, Alert, RescuerStatus } from '../types';

export const Dashboard = () => {
  const [rescuers, setRescuers] = useState<Rescuer[]>(mockRescuers);
  const [drones] = useState<DroneRelay[]>(mockDrones);
  const [alerts, setAlerts] = useState<Alert[]>(mockAlerts);
  const [selectedRescuer, setSelectedRescuer] = useState<Rescuer | null>(null);
  const stats = mockDashboardStats;

  useEffect(() => {
    const interval = setInterval(() => {
      setRescuers((prev) =>
        prev.map((r) => ({
          ...r,
          batteryLevel: Math.max(0, r.batteryLevel - Math.random() * 0.5),
          signalStrength: Math.max(50, Math.min(100, r.signalStrength + (Math.random() - 0.5) * 5)),
          heartRate: r.heartRate ? Math.max(60, Math.min(120, r.heartRate + (Math.random() - 0.5) * 2)) : undefined,
        }))
      );
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const getStatusColor = (status: RescuerStatus) => {
    switch (status) {
      case 'active':
        return 'bg-green-500';
      case 'inactive':
        return 'bg-gray-500';
      case 'emergency':
        return 'bg-red-500';
    }
  };

  const getStatusTextColor = (status: RescuerStatus) => {
    switch (status) {
      case 'active':
        return 'text-green-400';
      case 'inactive':
        return 'text-gray-400';
      case 'emergency':
        return 'text-red-400';
    }
  };

  return (
    <div className="h-screen flex flex-col bg-slate-900">
      <div className="bg-slate-800 border-b border-slate-700 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Radio className="w-8 h-8 text-blue-400" />
            <div>
              <h1 className="text-xl font-bold text-white">Real-Time Monitoring Dashboard</h1>
              <p className="text-sm text-slate-400">Live tracking and status updates</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-green-400">
              <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              <span className="text-sm font-medium">Live</span>
            </div>
            <button className="relative p-2 hover:bg-slate-700 rounded-lg transition-colors">
              <Bell className="w-5 h-5 text-slate-300" />
              {alerts.filter((a) => !a.isResolved).length > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                  {alerts.filter((a) => !a.isResolved).length}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 p-6">
        <StatCard
          icon={<Users className="w-6 h-6" />}
          label="Total Rescuers"
          value={stats.totalRescuers}
          color="blue"
        />
        <StatCard
          icon={<Activity className="w-6 h-6" />}
          label="Active"
          value={stats.activeRescuers}
          color="green"
        />
        <StatCard
          icon={<AlertTriangle className="w-6 h-6" />}
          label="Emergencies"
          value={stats.emergencyRescuers}
          color="red"
        />
        <StatCard
          icon={<Plane className="w-6 h-6" />}
          label="Active Drones"
          value={stats.activeDrones}
          color="purple"
        />
      </div>

      <div className="flex-1 grid grid-cols-1 lg:grid-cols-3 gap-6 px-6 pb-6 overflow-hidden">
        <div className="lg:col-span-2 bg-slate-800 rounded-xl border border-slate-700 overflow-hidden flex flex-col">
          <div className="p-4 border-b border-slate-700 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-white flex items-center gap-2">
              <MapPin className="w-5 h-5 text-blue-400" />
              Live Map
            </h2>
            <div className="text-xs text-slate-400">
              {rescuers.length} rescuers • {drones.length} drones
            </div>
          </div>

          <div className="flex-1 relative bg-gradient-to-br from-slate-700 to-slate-800 overflow-auto">
            <div className="absolute inset-0 flex items-center justify-center">
              <svg className="w-full h-full opacity-10" viewBox="0 0 100 100" preserveAspectRatio="none">
                {[...Array(20)].map((_, i) => (
                  <line
                    key={`v${i}`}
                    x1={i * 5}
                    y1="0"
                    x2={i * 5}
                    y2="100"
                    stroke="white"
                    strokeWidth="0.1"
                  />
                ))}
                {[...Array(20)].map((_, i) => (
                  <line
                    key={`h${i}`}
                    x1="0"
                    y1={i * 5}
                    x2="100"
                    y2={i * 5}
                    stroke="white"
                    strokeWidth="0.1"
                  />
                ))}
              </svg>
            </div>

            <div className="relative p-8 h-full">
              {rescuers.map((rescuer) => {
                const x = ((rescuer.longitude - 120.95) / 0.15) * 100;
                const y = ((14.62 - rescuer.latitude) / 0.08) * 100;

                return (
                  <button
                    key={rescuer.id}
                    onClick={() => setSelectedRescuer(rescuer)}
                    className="absolute transform -translate-x-1/2 -translate-y-1/2 group"
                    style={{ left: `${x}%`, top: `${y}%` }}
                  >
                    <div className="relative">
                      <div
                        className={`w-4 h-4 rounded-full ${getStatusColor(rescuer.status)} animate-pulse`}
                      />
                      <div
                        className={`absolute inset-0 rounded-full ${getStatusColor(rescuer.status)} opacity-30 animate-ping`}
                      />
                    </div>
                    <div className="absolute left-1/2 top-full mt-2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap bg-slate-900 text-white text-xs px-2 py-1 rounded pointer-events-none z-10">
                      {rescuer.fullName}
                    </div>
                  </button>
                );
              })}

              {drones.map((drone) => {
                const x = ((drone.longitude - 120.95) / 0.15) * 100;
                const y = ((14.62 - drone.latitude) / 0.08) * 100;

                return (
                  <div
                    key={drone.id}
                    className="absolute transform -translate-x-1/2 -translate-y-1/2"
                    style={{ left: `${x}%`, top: `${y}%` }}
                  >
                    <div className="relative">
                      <Plane className="w-6 h-6 text-purple-400" />
                      {drone.status === 'active' && (
                        <div
                          className="absolute rounded-full border-2 border-purple-400 opacity-30"
                          style={{
                            width: '80px',
                            height: '80px',
                            left: '50%',
                            top: '50%',
                            transform: 'translate(-50%, -50%)',
                          }}
                        />
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4 overflow-auto">
          {selectedRescuer ? (
            <div className="bg-slate-800 rounded-xl border border-slate-700 p-4">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-white">Rescuer Details</h3>
                <button
                  onClick={() => setSelectedRescuer(null)}
                  className="text-slate-400 hover:text-white"
                >
                  ×
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-white font-medium">{selectedRescuer.fullName}</span>
                    <span
                      className={`px-2 py-1 rounded text-xs font-medium ${getStatusTextColor(selectedRescuer.status)}`}
                    >
                      {selectedRescuer.status.toUpperCase()}
                    </span>
                  </div>
                  <div className="text-sm text-slate-400">Device: {selectedRescuer.deviceId}</div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <MetricCard
                    icon={<Battery className="w-4 h-4" />}
                    label="Battery"
                    value={`${Math.round(selectedRescuer.batteryLevel)}%`}
                    color={selectedRescuer.batteryLevel > 50 ? 'green' : 'orange'}
                  />
                  <MetricCard
                    icon={<Signal className="w-4 h-4" />}
                    label="Signal"
                    value={`${Math.round(selectedRescuer.signalStrength)}%`}
                    color="blue"
                  />
                  {selectedRescuer.heartRate && (
                    <MetricCard
                      icon={<Activity className="w-4 h-4" />}
                      label="Heart Rate"
                      value={`${Math.round(selectedRescuer.heartRate)} bpm`}
                      color="red"
                    />
                  )}
                  {selectedRescuer.bodyTemperature && (
                    <MetricCard
                      icon={<TrendingUp className="w-4 h-4" />}
                      label="Temp"
                      value={`${selectedRescuer.bodyTemperature.toFixed(1)}°C`}
                      color="orange"
                    />
                  )}
                </div>

                <div className="pt-3 border-t border-slate-700 space-y-2 text-sm">
                  <div className="flex justify-between text-slate-300">
                    <span>Last Movement:</span>
                    <span>{formatTimeAgo(selectedRescuer.lastMovement)}</span>
                  </div>
                  <div className="flex justify-between text-slate-300">
                    <span>Last Contact:</span>
                    <span>{formatTimeAgo(selectedRescuer.lastContact)}</span>
                  </div>
                  <div className="flex justify-between text-slate-300">
                    <span>Location:</span>
                    <span>
                      {selectedRescuer.latitude.toFixed(4)}, {selectedRescuer.longitude.toFixed(4)}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-slate-800 rounded-xl border border-slate-700 p-6 text-center">
              <MapPin className="w-12 h-12 text-slate-600 mx-auto mb-3" />
              <p className="text-slate-400">Click on a rescuer marker to view details</p>
            </div>
          )}

          <div className="bg-slate-800 rounded-xl border border-slate-700 overflow-hidden flex-1">
            <div className="p-4 border-b border-slate-700">
              <h3 className="text-lg font-semibold text-white flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-orange-400" />
                Active Alerts
                <span className="ml-auto text-sm text-slate-400">
                  {alerts.filter((a) => !a.isResolved).length} unresolved
                </span>
              </h3>
            </div>
            <div className="overflow-auto max-h-96">
              {alerts
                .filter((a) => !a.isResolved)
                .slice(0, 10)
                .map((alert) => (
                  <AlertItem key={alert.id} alert={alert} onResolve={() => {
                    setAlerts(prev => prev.map(a => a.id === alert.id ? {...a, isResolved: true} : a));
                  }} />
                ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

interface StatCardProps {
  icon: React.ReactNode;
  label: string;
  value: number;
  color: 'blue' | 'green' | 'red' | 'purple';
}

const StatCard = ({ icon, label, value, color }: StatCardProps) => {
  const colorClasses = {
    blue: 'text-blue-400 bg-blue-400/10',
    green: 'text-green-400 bg-green-400/10',
    red: 'text-red-400 bg-red-400/10',
    purple: 'text-purple-400 bg-purple-400/10',
  };

  return (
    <div className="bg-slate-800 rounded-xl border border-slate-700 p-4">
      <div className="flex items-center gap-3">
        <div className={`p-3 rounded-lg ${colorClasses[color]}`}>{icon}</div>
        <div>
          <div className="text-2xl font-bold text-white">{value}</div>
          <div className="text-sm text-slate-400">{label}</div>
        </div>
      </div>
    </div>
  );
};

interface MetricCardProps {
  icon: React.ReactNode;
  label: string;
  value: string;
  color: 'green' | 'blue' | 'orange' | 'red';
}

const MetricCard = ({ icon, label, value, color }: MetricCardProps) => {
  const colorClasses = {
    green: 'text-green-400 bg-green-400/10',
    blue: 'text-blue-400 bg-blue-400/10',
    orange: 'text-orange-400 bg-orange-400/10',
    red: 'text-red-400 bg-red-400/10',
  };

  return (
    <div className={`${colorClasses[color]} rounded-lg p-3`}>
      <div className="flex items-center gap-2 mb-1">
        {icon}
        <span className="text-xs font-medium">{label}</span>
      </div>
      <div className="text-lg font-bold">{value}</div>
    </div>
  );
};

interface AlertItemProps {
  alert: Alert;
  onResolve: () => void;
}

const AlertItem = ({ alert, onResolve }: AlertItemProps) => {
  const severityColors = {
    low: 'border-l-blue-400 bg-blue-400/5',
    medium: 'border-l-yellow-400 bg-yellow-400/5',
    high: 'border-l-orange-400 bg-orange-400/5',
    critical: 'border-l-red-400 bg-red-400/5',
  };

  return (
    <div className={`p-4 border-b border-slate-700 border-l-4 ${severityColors[alert.severity]}`}>
      <div className="flex items-start justify-between gap-2 mb-2">
        <div className="flex-1">
          <div className="text-sm font-medium text-white mb-1">{alert.rescuerName}</div>
          <div className="text-xs text-slate-400 mb-2">{formatTimeAgo(alert.createdAt)}</div>
          <div className="text-sm text-slate-300">{alert.message}</div>
        </div>
        <button
          onClick={onResolve}
          className="px-3 py-1 bg-slate-700 hover:bg-slate-600 text-white text-xs rounded transition-colors"
        >
          Resolve
        </button>
      </div>
    </div>
  );
};

const formatTimeAgo = (date: Date): string => {
  const seconds = Math.floor((Date.now() - date.getTime()) / 1000);
  if (seconds < 60) return `${seconds}s ago`;
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  return `${hours}h ago`;
};
