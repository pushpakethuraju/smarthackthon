import { useState } from 'react';
import { Users, Radio, Settings, UserPlus, CreditCard as Edit2, Trash2, Shield } from 'lucide-react';
import { mockRescuers } from '../data/mockData';
import { UserRole } from '../types';

type AdminTab = 'users' | 'devices' | 'settings';

interface UserData {
  id: string;
  email: string;
  fullName: string;
  role: UserRole;
  isActive: boolean;
}

export const AdminPage = () => {
  const [activeTab, setActiveTab] = useState<AdminTab>('users');
  const [users, setUsers] = useState<UserData[]>([
    { id: '1', email: 'admin@srrst.com', fullName: 'System Administrator', role: 'admin', isActive: true },
    { id: '2', email: 'observer@srrst.com', fullName: 'Field Observer', role: 'observer', isActive: true },
    ...mockRescuers.map(r => ({
      id: r.userId,
      email: `${r.fullName.toLowerCase().replace(/\s/g, '.')}@srrst.com`,
      fullName: r.fullName,
      role: 'rescuer' as UserRole,
      isActive: true,
    })),
  ]);

  const [showAddUser, setShowAddUser] = useState(false);
  const [newUser, setNewUser] = useState({ email: '', fullName: '', role: 'rescuer' as UserRole });

  const handleAddUser = () => {
    if (!newUser.email || !newUser.fullName) {
      alert('Please fill in all fields');
      return;
    }

    const user: UserData = {
      id: Math.random().toString(36).substr(2, 9),
      ...newUser,
      isActive: true,
    };

    setUsers([...users, user]);
    setNewUser({ email: '', fullName: '', role: 'rescuer' });
    setShowAddUser(false);
    alert('User added successfully!');
  };

  const handleToggleStatus = (userId: string) => {
    setUsers(users.map(u => u.id === userId ? { ...u, isActive: !u.isActive } : u));
  };

  const handleDeleteUser = (userId: string) => {
    if (confirm('Are you sure you want to delete this user?')) {
      setUsers(users.filter(u => u.id !== userId));
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 p-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2 flex items-center gap-3">
            <Shield className="w-8 h-8 text-red-400" />
            Admin Panel
          </h1>
          <p className="text-slate-400">Manage users, devices, and system settings</p>
        </div>

        <div className="mb-6 flex gap-2">
          <TabButton
            active={activeTab === 'users'}
            onClick={() => setActiveTab('users')}
            icon={<Users className="w-4 h-4" />}
            label="Users"
          />
          <TabButton
            active={activeTab === 'devices'}
            onClick={() => setActiveTab('devices')}
            icon={<Radio className="w-4 h-4" />}
            label="Devices"
          />
          <TabButton
            active={activeTab === 'settings'}
            onClick={() => setActiveTab('settings')}
            icon={<Settings className="w-4 h-4" />}
            label="Settings"
          />
        </div>

        {activeTab === 'users' && (
          <div className="bg-slate-800 rounded-xl border border-slate-700 overflow-hidden">
            <div className="p-6 border-b border-slate-700 flex items-center justify-between">
              <div>
                <h2 className="text-lg font-semibold text-white">User Management</h2>
                <p className="text-sm text-slate-400 mt-1">Manage system users and permissions</p>
              </div>
              <button
                onClick={() => setShowAddUser(true)}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors flex items-center gap-2"
              >
                <UserPlus className="w-4 h-4" />
                Add User
              </button>
            </div>

            {showAddUser && (
              <div className="p-6 bg-slate-700/50 border-b border-slate-700">
                <h3 className="text-white font-semibold mb-4">Add New User</h3>
                <div className="grid md:grid-cols-3 gap-4 mb-4">
                  <input
                    type="email"
                    placeholder="Email"
                    value={newUser.email}
                    onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
                    className="px-4 py-2 bg-slate-800 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-blue-500"
                  />
                  <input
                    type="text"
                    placeholder="Full Name"
                    value={newUser.fullName}
                    onChange={(e) => setNewUser({ ...newUser, fullName: e.target.value })}
                    className="px-4 py-2 bg-slate-800 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-blue-500"
                  />
                  <select
                    value={newUser.role}
                    onChange={(e) => setNewUser({ ...newUser, role: e.target.value as UserRole })}
                    className="px-4 py-2 bg-slate-800 border border-slate-600 rounded-lg text-white focus:outline-none focus:border-blue-500"
                  >
                    <option value="rescuer">Rescuer</option>
                    <option value="observer">Observer</option>
                    <option value="admin">Admin</option>
                  </select>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={handleAddUser}
                    className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg font-medium transition-colors"
                  >
                    Create User
                  </button>
                  <button
                    onClick={() => {
                      setShowAddUser(false);
                      setNewUser({ email: '', fullName: '', role: 'rescuer' });
                    }}
                    className="px-4 py-2 bg-slate-600 hover:bg-slate-500 text-white rounded-lg font-medium transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-slate-700/50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-300 uppercase">User</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-300 uppercase">Email</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-300 uppercase">Role</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-300 uppercase">Status</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-300 uppercase">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-700">
                  {users.map((user) => (
                    <tr key={user.id} className="hover:bg-slate-700/30 transition-colors">
                      <td className="px-6 py-4 text-white font-medium">{user.fullName}</td>
                      <td className="px-6 py-4 text-slate-300">{user.email}</td>
                      <td className="px-6 py-4">
                        <span
                          className={`px-2 py-1 rounded text-xs font-medium uppercase ${
                            user.role === 'admin'
                              ? 'bg-red-400/20 text-red-400'
                              : user.role === 'observer'
                              ? 'bg-blue-400/20 text-blue-400'
                              : 'bg-green-400/20 text-green-400'
                          }`}
                        >
                          {user.role}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <button
                          onClick={() => handleToggleStatus(user.id)}
                          className={`px-3 py-1 rounded text-xs font-medium ${
                            user.isActive
                              ? 'bg-green-400/20 text-green-400 hover:bg-green-400/30'
                              : 'bg-gray-400/20 text-gray-400 hover:bg-gray-400/30'
                          } transition-colors`}
                        >
                          {user.isActive ? 'Active' : 'Inactive'}
                        </button>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex gap-2">
                          <button className="p-2 hover:bg-slate-600 rounded transition-colors text-blue-400">
                            <Edit2 className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleDeleteUser(user.id)}
                            className="p-2 hover:bg-slate-600 rounded transition-colors text-red-400"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'devices' && (
          <div className="bg-slate-800 rounded-xl border border-slate-700 overflow-hidden">
            <div className="p-6 border-b border-slate-700">
              <h2 className="text-lg font-semibold text-white">Device Management</h2>
              <p className="text-sm text-slate-400 mt-1">Monitor and manage radio devices</p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-slate-700/50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-300 uppercase">Device ID</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-300 uppercase">Assigned To</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-300 uppercase">Battery</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-300 uppercase">Signal</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-300 uppercase">Status</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-300 uppercase">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-700">
                  {mockRescuers.map((rescuer) => (
                    <tr key={rescuer.id} className="hover:bg-slate-700/30 transition-colors">
                      <td className="px-6 py-4 text-white font-mono">{rescuer.deviceId}</td>
                      <td className="px-6 py-4 text-slate-300">{rescuer.fullName}</td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <div className="w-20 h-2 bg-slate-700 rounded-full overflow-hidden">
                            <div
                              className={`h-full ${
                                rescuer.batteryLevel > 50 ? 'bg-green-400' : 'bg-orange-400'
                              }`}
                              style={{ width: `${rescuer.batteryLevel}%` }}
                            />
                          </div>
                          <span className="text-slate-300 text-sm">{Math.round(rescuer.batteryLevel)}%</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <div className="w-20 h-2 bg-slate-700 rounded-full overflow-hidden">
                            <div
                              className="h-full bg-blue-400"
                              style={{ width: `${rescuer.signalStrength}%` }}
                            />
                          </div>
                          <span className="text-slate-300 text-sm">{Math.round(rescuer.signalStrength)}%</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span
                          className={`px-2 py-1 rounded text-xs font-medium uppercase ${
                            rescuer.status === 'active'
                              ? 'bg-green-400/20 text-green-400'
                              : rescuer.status === 'emergency'
                              ? 'bg-red-400/20 text-red-400'
                              : 'bg-gray-400/20 text-gray-400'
                          }`}
                        >
                          {rescuer.status}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <button className="px-3 py-1 bg-blue-600 hover:bg-blue-700 text-white text-sm rounded transition-colors">
                          Configure
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'settings' && (
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-slate-800 rounded-xl border border-slate-700 p-6">
              <h2 className="text-lg font-semibold text-white mb-4">Alert Settings</h2>
              <div className="space-y-4">
                <SettingToggle label="Enable Email Notifications" enabled={true} />
                <SettingToggle label="Enable SMS Alerts" enabled={true} />
                <SettingToggle label="Auto-Resolve Low Priority Alerts" enabled={false} />
                <div>
                  <label className="block text-sm text-slate-300 mb-2">Alert Threshold (minutes)</label>
                  <input
                    type="number"
                    defaultValue={20}
                    className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:border-blue-500"
                  />
                </div>
              </div>
            </div>

            <div className="bg-slate-800 rounded-xl border border-slate-700 p-6">
              <h2 className="text-lg font-semibold text-white mb-4">System Settings</h2>
              <div className="space-y-4">
                <SettingToggle label="Real-time Updates" enabled={true} />
                <SettingToggle label="AI Anomaly Detection" enabled={true} />
                <SettingToggle label="Drone Relay Auto-Deploy" enabled={false} />
                <div>
                  <label className="block text-sm text-slate-300 mb-2">Update Interval (seconds)</label>
                  <input
                    type="number"
                    defaultValue={3}
                    className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:border-blue-500"
                  />
                </div>
              </div>
            </div>

            <div className="bg-slate-800 rounded-xl border border-slate-700 p-6">
              <h2 className="text-lg font-semibold text-white mb-4">Training Settings</h2>
              <div className="space-y-4">
                <SettingToggle label="Gamification Enabled" enabled={true} />
                <SettingToggle label="Public Leaderboard" enabled={true} />
                <SettingToggle label="Badge System" enabled={true} />
                <div>
                  <label className="block text-sm text-slate-300 mb-2">Points Multiplier</label>
                  <input
                    type="number"
                    step="0.1"
                    defaultValue={1.0}
                    className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:border-blue-500"
                  />
                </div>
              </div>
            </div>

            <div className="bg-slate-800 rounded-xl border border-slate-700 p-6">
              <h2 className="text-lg font-semibold text-white mb-4">Data Retention</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm text-slate-300 mb-2">Location History (days)</label>
                  <input
                    type="number"
                    defaultValue={90}
                    className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm text-slate-300 mb-2">Alert History (days)</label>
                  <input
                    type="number"
                    defaultValue={365}
                    className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:border-blue-500"
                  />
                </div>
                <button className="w-full px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors">
                  Save Settings
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

interface TabButtonProps {
  active: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  label: string;
}

const TabButton = ({ active, onClick, icon, label }: TabButtonProps) => {
  return (
    <button
      onClick={onClick}
      className={`px-4 py-2 rounded-lg font-medium transition-colors flex items-center gap-2 ${
        active ? 'bg-blue-600 text-white' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
      }`}
    >
      {icon}
      {label}
    </button>
  );
};

interface SettingToggleProps {
  label: string;
  enabled: boolean;
}

const SettingToggle = ({ label, enabled }: SettingToggleProps) => {
  const [isEnabled, setIsEnabled] = useState(enabled);

  return (
    <div className="flex items-center justify-between">
      <span className="text-slate-300">{label}</span>
      <button
        onClick={() => setIsEnabled(!isEnabled)}
        className={`relative w-12 h-6 rounded-full transition-colors ${
          isEnabled ? 'bg-blue-600' : 'bg-slate-600'
        }`}
      >
        <div
          className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-transform ${
            isEnabled ? 'translate-x-7' : 'translate-x-1'
          }`}
        />
      </button>
    </div>
  );
};
