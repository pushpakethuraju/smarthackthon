import { useState } from 'react';
import { FileText, Download, Calendar, Filter, TrendingUp, Users, AlertTriangle, Award } from 'lucide-react';
import { mockRescuers, mockAlerts, mockTrainingSessions } from '../data/mockData';

type ReportType = 'location' | 'health' | 'training' | 'alerts' | 'comprehensive';
type FileFormat = 'pdf' | 'excel';

export const ReportsPage = () => {
  const [reportType, setReportType] = useState<ReportType>('comprehensive');
  const [fileFormat, setFileFormat] = useState<FileFormat>('pdf');
  const [startDate, setStartDate] = useState('2025-10-01');
  const [endDate, setEndDate] = useState('2025-10-04');
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerateReport = () => {
    setIsGenerating(true);
    setTimeout(() => {
      const filename = `${reportType}-report-${Date.now()}.${fileFormat}`;
      alert(`Report generated successfully: ${filename}\n\nNote: In production, this would download a real ${fileFormat.toUpperCase()} file with complete data.`);
      setIsGenerating(false);
    }, 1500);
  };

  const getReportPreview = () => {
    switch (reportType) {
      case 'location':
        return {
          title: 'Location Tracking Report',
          data: mockRescuers.map((r) => ({
            name: r.fullName,
            device: r.deviceId,
            lat: r.latitude.toFixed(6),
            lng: r.longitude.toFixed(6),
            status: r.status,
          })),
          columns: ['Name', 'Device ID', 'Latitude', 'Longitude', 'Status'],
        };
      case 'health':
        return {
          title: 'Health Monitoring Report',
          data: mockRescuers
            .filter((r) => r.heartRate)
            .map((r) => ({
              name: r.fullName,
              heartRate: r.heartRate,
              temperature: r.bodyTemperature,
              battery: `${Math.round(r.batteryLevel)}%`,
              signal: `${Math.round(r.signalStrength)}%`,
            })),
          columns: ['Name', 'Heart Rate (bpm)', 'Temperature (°C)', 'Battery', 'Signal'],
        };
      case 'training':
        return {
          title: 'Training Performance Report',
          data: mockTrainingSessions.map((t) => ({
            name: t.rescuerName,
            scenario: t.scenarioType,
            score: t.score,
            accuracy: `${t.accuracy}%`,
            points: t.pointsEarned,
          })),
          columns: ['Rescuer', 'Scenario', 'Score', 'Accuracy', 'Points Earned'],
        };
      case 'alerts':
        return {
          title: 'Alerts & Incidents Report',
          data: mockAlerts.map((a) => ({
            name: a.rescuerName,
            type: a.alertType,
            severity: a.severity,
            status: a.isResolved ? 'Resolved' : 'Active',
            time: new Date(a.createdAt).toLocaleString(),
          })),
          columns: ['Rescuer', 'Alert Type', 'Severity', 'Status', 'Timestamp'],
        };
      case 'comprehensive':
        return {
          title: 'Comprehensive System Report',
          data: [
            { metric: 'Total Rescuers', value: mockRescuers.length },
            { metric: 'Active Rescuers', value: mockRescuers.filter((r) => r.status === 'active').length },
            { metric: 'Emergency Situations', value: mockRescuers.filter((r) => r.status === 'emergency').length },
            { metric: 'Total Alerts', value: mockAlerts.length },
            { metric: 'Unresolved Alerts', value: mockAlerts.filter((a) => !a.isResolved).length },
            { metric: 'Training Sessions', value: mockTrainingSessions.length },
            { metric: 'Avg Training Score', value: Math.round(mockTrainingSessions.reduce((sum, t) => sum + t.score, 0) / mockTrainingSessions.length) },
          ],
          columns: ['Metric', 'Value'],
        };
    }
  };

  const preview = getReportPreview();

  return (
    <div className="min-h-screen bg-slate-900 p-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2 flex items-center gap-3">
            <FileText className="w-8 h-8 text-blue-400" />
            Reports & Analytics
          </h1>
          <p className="text-slate-400">Generate and download comprehensive system reports</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-slate-800 rounded-xl border border-slate-700 p-6">
              <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                <Filter className="w-5 h-5 text-blue-400" />
                Report Configuration
              </h2>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Report Type</label>
                  <select
                    value={reportType}
                    onChange={(e) => setReportType(e.target.value as ReportType)}
                    className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:border-blue-500"
                  >
                    <option value="comprehensive">Comprehensive</option>
                    <option value="location">Location Tracking</option>
                    <option value="health">Health Monitoring</option>
                    <option value="training">Training Performance</option>
                    <option value="alerts">Alerts & Incidents</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">File Format</label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => setFileFormat('pdf')}
                      className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                        fileFormat === 'pdf'
                          ? 'bg-blue-600 text-white'
                          : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                      }`}
                    >
                      PDF
                    </button>
                    <button
                      onClick={() => setFileFormat('excel')}
                      className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                        fileFormat === 'excel'
                          ? 'bg-blue-600 text-white'
                          : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                      }`}
                    >
                      Excel
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    <Calendar className="w-4 h-4 inline mr-1" />
                    Date Range
                  </label>
                  <div className="space-y-2">
                    <input
                      type="date"
                      value={startDate}
                      onChange={(e) => setStartDate(e.target.value)}
                      className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:border-blue-500"
                    />
                    <input
                      type="date"
                      value={endDate}
                      onChange={(e) => setEndDate(e.target.value)}
                      className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:border-blue-500"
                    />
                  </div>
                </div>

                <button
                  onClick={handleGenerateReport}
                  disabled={isGenerating}
                  className="w-full px-4 py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-600 disabled:cursor-not-allowed text-white font-semibold rounded-lg transition-colors flex items-center justify-center gap-2"
                >
                  {isGenerating ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Generating...
                    </>
                  ) : (
                    <>
                      <Download className="w-5 h-5" />
                      Generate Report
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="bg-slate-800 rounded-xl border border-slate-700 p-6">
              <h3 className="text-sm font-semibold text-white mb-3">Quick Stats</h3>
              <div className="space-y-3">
                <QuickStat icon={<Users className="w-4 h-4" />} label="Total Rescuers" value="6" />
                <QuickStat icon={<TrendingUp className="w-4 h-4" />} label="Active Missions" value="4" />
                <QuickStat icon={<AlertTriangle className="w-4 h-4" />} label="Open Alerts" value="5" />
                <QuickStat icon={<Award className="w-4 h-4" />} label="Training Sessions" value="12" />
              </div>
            </div>
          </div>

          <div className="lg:col-span-2">
            <div className="bg-slate-800 rounded-xl border border-slate-700 overflow-hidden">
              <div className="p-6 border-b border-slate-700">
                <h2 className="text-lg font-semibold text-white">{preview.title}</h2>
                <p className="text-sm text-slate-400 mt-1">
                  Preview of data to be included in the report
                </p>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-slate-700/50">
                    <tr>
                      {preview.columns.map((col, idx) => (
                        <th key={idx} className="px-6 py-3 text-left text-xs font-medium text-slate-300 uppercase tracking-wider">
                          {col}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-700">
                    {preview.data.map((row, idx) => (
                      <tr key={idx} className="hover:bg-slate-700/30 transition-colors">
                        {Object.values(row).map((cell, cellIdx) => (
                          <td key={cellIdx} className="px-6 py-4 whitespace-nowrap text-sm text-slate-300">
                            {String(cell)}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="p-6 border-t border-slate-700 bg-slate-700/20">
                <div className="flex items-center gap-2 text-sm text-slate-400">
                  <FileText className="w-4 h-4" />
                  <span>
                    Showing preview of {preview.data.length} records
                    {reportType === 'comprehensive' ? ' • Full report includes detailed analytics' : ''}
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-6 grid md:grid-cols-2 gap-4">
              <ReportTypeCard
                icon={<Users className="w-6 h-6" />}
                title="Location Reports"
                description="GPS tracking, movement history, and coverage analysis"
                active={reportType === 'location'}
                onClick={() => setReportType('location')}
              />
              <ReportTypeCard
                icon={<Activity className="w-6 h-6" />}
                title="Health Reports"
                description="Vital signs, health anomalies, and wellness tracking"
                active={reportType === 'health'}
                onClick={() => setReportType('health')}
              />
              <ReportTypeCard
                icon={<Award className="w-6 h-6" />}
                title="Training Reports"
                description="Performance metrics, scores, badges, and leaderboards"
                active={reportType === 'training'}
                onClick={() => setReportType('training')}
              />
              <ReportTypeCard
                icon={<AlertTriangle className="w-6 h-6" />}
                title="Alert Reports"
                description="Incidents, emergencies, response times, and resolutions"
                active={reportType === 'alerts'}
                onClick={() => setReportType('alerts')}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

interface QuickStatProps {
  icon: React.ReactNode;
  label: string;
  value: string;
}

const QuickStat = ({ icon, label, value }: QuickStatProps) => {
  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-2 text-slate-300">
        <div className="text-blue-400">{icon}</div>
        <span className="text-sm">{label}</span>
      </div>
      <span className="text-white font-semibold">{value}</span>
    </div>
  );
};

interface ReportTypeCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  active: boolean;
  onClick: () => void;
}

const ReportTypeCard = ({ icon, title, description, active, onClick }: ReportTypeCardProps) => {
  return (
    <button
      onClick={onClick}
      className={`p-4 rounded-xl border text-left transition-all ${
        active
          ? 'bg-blue-600/20 border-blue-500'
          : 'bg-slate-800 border-slate-700 hover:border-slate-600'
      }`}
    >
      <div className={`mb-3 ${active ? 'text-blue-400' : 'text-slate-400'}`}>{icon}</div>
      <h3 className="text-white font-semibold mb-1">{title}</h3>
      <p className="text-sm text-slate-400">{description}</p>
    </button>
  );
};

const Activity = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
  </svg>
);
