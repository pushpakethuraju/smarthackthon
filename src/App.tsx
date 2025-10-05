import { useState } from 'react';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { LandingPage } from './components/LandingPage';
import { LoginPage } from './components/LoginPage';
import { Dashboard } from './components/Dashboard';
import { ReportsPage } from './components/ReportsPage';
import { TrainingPage } from './components/TrainingPage';
import { AdminPage } from './components/AdminPage';
import { LayoutDashboard, FileText, Award, Shield, LogOut, Menu, X } from 'lucide-react';

type Page = 'landing' | 'dashboard' | 'reports' | 'training' | 'admin';

function AppContent() {
  const { user, isAuthenticated, logout } = useAuth();
  const [currentPage, setCurrentPage] = useState<Page>('landing');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  if (!isAuthenticated) {
    if (currentPage === 'landing') {
      return <LandingPage onGetStarted={() => setCurrentPage('dashboard')} />;
    }
    return <LoginPage />;
  }

  const canAccessAdmin = user?.role === 'admin';

  const navigation = [
    { name: 'Dashboard', icon: LayoutDashboard, page: 'dashboard' as Page },
    { name: 'Reports', icon: FileText, page: 'reports' as Page },
    { name: 'Training', icon: Award, page: 'training' as Page },
    ...(canAccessAdmin ? [{ name: 'Admin', icon: Shield, page: 'admin' as Page }] : []),
  ];

  return (
    <div className="flex h-screen bg-slate-900">
      <aside className={`${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0 fixed lg:static inset-y-0 left-0 z-50 w-64 bg-slate-800 border-r border-slate-700 transition-transform duration-300`}>
        <div className="flex items-center justify-between p-6 border-b border-slate-700">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <LayoutDashboard className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-white">SRR-ST</span>
          </div>
          <button onClick={() => setMobileMenuOpen(false)} className="lg:hidden text-slate-400 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav className="p-4">
          <div className="mb-6">
            <div className="text-xs font-semibold text-slate-400 uppercase mb-2 px-3">Navigation</div>
            <div className="space-y-1">
              {navigation.map((item) => {
                const Icon = item.icon;
                const isActive = currentPage === item.page;
                return (
                  <button
                    key={item.name}
                    onClick={() => {
                      setCurrentPage(item.page);
                      setMobileMenuOpen(false);
                    }}
                    className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
                      isActive
                        ? 'bg-blue-600 text-white'
                        : 'text-slate-300 hover:bg-slate-700 hover:text-white'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span className="font-medium">{item.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="border-t border-slate-700 pt-4 mt-4">
            <div className="px-3 mb-3">
              <div className="text-xs text-slate-400 mb-1">Logged in as</div>
              <div className="text-sm text-white font-medium truncate">{user?.fullName}</div>
              <div className="text-xs text-slate-400 truncate">{user?.email}</div>
              <div className="mt-1">
                <span className={`text-xs px-2 py-0.5 rounded uppercase font-medium ${
                  user?.role === 'admin' ? 'bg-red-400/20 text-red-400' :
                  user?.role === 'observer' ? 'bg-blue-400/20 text-blue-400' :
                  'bg-green-400/20 text-green-400'
                }`}>
                  {user?.role}
                </span>
              </div>
            </div>
            <button
              onClick={logout}
              className="w-full flex items-center gap-3 px-3 py-2 text-slate-300 hover:bg-slate-700 hover:text-white rounded-lg transition-colors"
            >
              <LogOut className="w-5 h-5" />
              <span className="font-medium">Logout</span>
            </button>
          </div>
        </nav>
      </aside>

      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="lg:hidden bg-slate-800 border-b border-slate-700 px-6 py-4 flex items-center justify-between">
          <button onClick={() => setMobileMenuOpen(true)} className="text-slate-300 hover:text-white">
            <Menu className="w-6 h-6" />
          </button>
          <div className="font-bold text-white">SRR-ST</div>
          <div className="w-6" />
        </header>

        <main className="flex-1 overflow-auto">
          {currentPage === 'dashboard' && <Dashboard />}
          {currentPage === 'reports' && <ReportsPage />}
          {currentPage === 'training' && <TrainingPage />}
          {currentPage === 'admin' && canAccessAdmin && <AdminPage />}
        </main>
      </div>

      {mobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;
