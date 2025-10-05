import { Radio, Satellite, Map, Shield, Activity, Zap, Users, Award, ArrowRight } from 'lucide-react';

interface LandingPageProps {
  onGetStarted: () => void;
}

export const LandingPage = ({ onGetStarted }: LandingPageProps) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-900/80 backdrop-blur-md border-b border-slate-700">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Radio className="w-8 h-8 text-blue-400" />
            <span className="text-xl font-bold text-white">SRR-ST</span>
          </div>
          <button
            onClick={onGetStarted}
            className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors"
          >
            Get Started
          </button>
        </div>
      </nav>

      <section className="pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
              Smart Resilient Radio
              <br />
              <span className="text-blue-400">Satellite Tracker</span>
            </h1>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto mb-8">
              Advanced real-time tracking system for disaster response teams featuring GPS satellite integration,
              AI-powered alerts, health monitoring, and drone relay networks.
            </p>
            <button
              onClick={onGetStarted}
              className="inline-flex items-center gap-2 px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold text-lg transition-all hover:scale-105"
            >
              Launch Dashboard
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>

          <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-slate-700 bg-slate-800/50">
            <div className="aspect-video bg-gradient-to-br from-slate-700 to-slate-800 flex items-center justify-center">
              <div className="text-center">
                <Map className="w-24 h-24 text-blue-400 mx-auto mb-4" />
                <p className="text-slate-300 text-lg">Live Demo Video Placeholder</p>
                <p className="text-slate-400 text-sm mt-2">Interactive system demonstration</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-6 bg-slate-800/50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-white text-center mb-16">Core Features</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <FeatureCard
              icon={<Satellite className="w-10 h-10" />}
              title="GPS Satellite Tracking"
              description="Real-time location tracking with high-precision GPS and satellite communication"
            />
            <FeatureCard
              icon={<Activity className="w-10 h-10" />}
              title="Health Monitoring"
              description="Continuous vital signs monitoring including heart rate and body temperature"
            />
            <FeatureCard
              icon={<Zap className="w-10 h-10" />}
              title="AI-Powered Alerts"
              description="Intelligent anomaly detection for movement, health, and device status"
            />
            <FeatureCard
              icon={<Radio className="w-10 h-10" />}
              title="Drone Relay Network"
              description="Extended communication range with autonomous drone relay stations"
            />
            <FeatureCard
              icon={<Shield className="w-10 h-10" />}
              title="Emergency SOS"
              description="One-touch emergency signal with automatic alert escalation"
            />
            <FeatureCard
              icon={<Map className="w-10 h-10" />}
              title="Live Mapping"
              description="Interactive real-time map showing all rescuers and drone positions"
            />
            <FeatureCard
              icon={<Award className="w-10 h-10" />}
              title="Gamified Training"
              description="Simulation-based training with scoring, badges, and leaderboards"
            />
            <FeatureCard
              icon={<Users className="w-10 h-10" />}
              title="Role-Based Access"
              description="Multi-role support for admins, rescuers, and observers"
            />
          </div>
        </div>
      </section>

      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-white text-center mb-16">System Capabilities</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <CapabilityCard
              title="Real-Time Monitoring"
              items={[
                'Live GPS tracking with map visualization',
                'Status indicators (Active, Inactive, Emergency)',
                'Battery and signal strength monitoring',
                'Health sensor data (heart rate, temperature)',
                'Movement detection and alerts',
              ]}
            />
            <CapabilityCard
              title="Advanced Analytics"
              items={[
                'AI-powered predictive movement analysis',
                'Anomaly detection for health and activity',
                'Historical location tracking',
                'Performance metrics and reports',
                'Training session analytics',
              ]}
            />
            <CapabilityCard
              title="Communication Infrastructure"
              items={[
                'Satellite communication backup',
                'Drone relay network extension',
                'WebSocket real-time updates',
                'SMS/Email emergency notifications',
                'Multi-device synchronization',
              ]}
            />
          </div>
        </div>
      </section>

      <section className="py-20 px-6 bg-slate-800/50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-white text-center mb-16">Training & Development</h2>
          <div className="bg-slate-800 rounded-2xl p-8 md:p-12 border border-slate-700">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h3 className="text-2xl font-bold text-white mb-4">Gamified Simulation Platform</h3>
                <p className="text-slate-300 mb-6">
                  Prepare your rescue teams with realistic disaster scenarios including earthquakes, floods,
                  wildfires, and more. Track performance, earn badges, and compete on the leaderboard.
                </p>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3 text-slate-300">
                    <div className="w-6 h-6 rounded-full bg-blue-600 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-xs text-white">✓</span>
                    </div>
                    <span>Randomized disaster challenge generator</span>
                  </li>
                  <li className="flex items-start gap-3 text-slate-300">
                    <div className="w-6 h-6 rounded-full bg-blue-600 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-xs text-white">✓</span>
                    </div>
                    <span>Performance scoring with AI-generated feedback</span>
                  </li>
                  <li className="flex items-start gap-3 text-slate-300">
                    <div className="w-6 h-6 rounded-full bg-blue-600 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-xs text-white">✓</span>
                    </div>
                    <span>Achievement system with badges and rewards</span>
                  </li>
                  <li className="flex items-start gap-3 text-slate-300">
                    <div className="w-6 h-6 rounded-full bg-blue-600 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-xs text-white">✓</span>
                    </div>
                    <span>Global leaderboard and team rankings</span>
                  </li>
                </ul>
              </div>
              <div className="bg-slate-700 rounded-xl p-8 text-center">
                <Award className="w-20 h-20 text-yellow-400 mx-auto mb-4" />
                <p className="text-slate-300 text-lg">Interactive training simulations enhance team preparedness and response efficiency</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-white mb-6">Ready to Deploy?</h2>
          <p className="text-xl text-slate-300 mb-8">
            Start monitoring your rescue teams with advanced satellite tracking and AI-powered insights.
          </p>
          <button
            onClick={onGetStarted}
            className="inline-flex items-center gap-2 px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold text-lg transition-all hover:scale-105"
          >
            Access System
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </section>

      <footer className="py-8 px-6 bg-slate-900 border-t border-slate-700">
        <div className="max-w-7xl mx-auto text-center text-slate-400">
          <p>&copy; 2025 Smart Resilient Radio Satellite Tracker. Advanced disaster response technology.</p>
        </div>
      </footer>
    </div>
  );
};

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const FeatureCard = ({ icon, title, description }: FeatureCardProps) => {
  return (
    <div className="bg-slate-800 rounded-xl p-6 border border-slate-700 hover:border-blue-500 transition-colors">
      <div className="text-blue-400 mb-4">{icon}</div>
      <h3 className="text-xl font-semibold text-white mb-2">{title}</h3>
      <p className="text-slate-300">{description}</p>
    </div>
  );
};

interface CapabilityCardProps {
  title: string;
  items: string[];
}

const CapabilityCard = ({ title, items }: CapabilityCardProps) => {
  return (
    <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
      <h3 className="text-xl font-semibold text-white mb-4">{title}</h3>
      <ul className="space-y-3">
        {items.map((item, index) => (
          <li key={index} className="flex items-start gap-2 text-slate-300">
            <div className="w-1.5 h-1.5 rounded-full bg-blue-400 flex-shrink-0 mt-2" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};
