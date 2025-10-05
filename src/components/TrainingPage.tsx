import { useState } from 'react';
import { Award, Trophy, Target, Clock, Zap, TrendingUp, Play, Star } from 'lucide-react';
import { mockTrainingSessions, mockRescuerStats, scenarioTypes, badgeDefinitions } from '../data/mockData';

type Tab = 'start' | 'leaderboard' | 'history' | 'badges';

export const TrainingPage = () => {
  const [activeTab, setActiveTab] = useState<Tab>('start');
  const [selectedScenario, setSelectedScenario] = useState('');
  const [selectedDifficulty, setSelectedDifficulty] = useState<'easy' | 'medium' | 'hard' | 'expert'>('medium');
  const [isTraining, setIsTraining] = useState(false);

  const handleStartTraining = () => {
    if (!selectedScenario) {
      alert('Please select a scenario first');
      return;
    }

    setIsTraining(true);
    setTimeout(() => {
      const score = Math.floor(Math.random() * 300) + 700;
      const points = Math.floor(score / 2);
      alert(
        `Training Complete!\n\nScenario: ${selectedScenario}\nDifficulty: ${selectedDifficulty}\nScore: ${score}/1000\nPoints Earned: ${points}\n\nAI Feedback: Strong performance! Continue practicing communication protocols for even better results.`
      );
      setIsTraining(false);
    }, 3000);
  };

  const handleRandomChallenge = () => {
    const randomScenario = scenarioTypes[Math.floor(Math.random() * scenarioTypes.length)];
    const difficulties: Array<'easy' | 'medium' | 'hard' | 'expert'> = ['easy', 'medium', 'hard', 'expert'];
    const randomDifficulty = difficulties[Math.floor(Math.random() * difficulties.length)];

    setSelectedScenario(randomScenario);
    setSelectedDifficulty(randomDifficulty);
    setActiveTab('start');
  };

  return (
    <div className="min-h-screen bg-slate-900 p-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2 flex items-center gap-3">
            <Award className="w-8 h-8 text-yellow-400" />
            Training & Gamification
          </h1>
          <p className="text-slate-400">Improve your skills through realistic disaster simulations</p>
        </div>

        <div className="mb-6 flex flex-wrap gap-2">
          <TabButton
            active={activeTab === 'start'}
            onClick={() => setActiveTab('start')}
            icon={<Play className="w-4 h-4" />}
            label="Start Training"
          />
          <TabButton
            active={activeTab === 'leaderboard'}
            onClick={() => setActiveTab('leaderboard')}
            icon={<Trophy className="w-4 h-4" />}
            label="Leaderboard"
          />
          <TabButton
            active={activeTab === 'history'}
            onClick={() => setActiveTab('history')}
            icon={<Clock className="w-4 h-4" />}
            label="History"
          />
          <TabButton
            active={activeTab === 'badges'}
            onClick={() => setActiveTab('badges')}
            icon={<Award className="w-4 h-4" />}
            label="Badges"
          />
          <button
            onClick={handleRandomChallenge}
            className="ml-auto px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white rounded-lg font-medium transition-all flex items-center gap-2"
          >
            <Zap className="w-4 h-4" />
            Random Challenge
          </button>
        </div>

        {activeTab === 'start' && (
          <div className="grid lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-slate-800 rounded-xl border border-slate-700 p-6">
                <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                  <Target className="w-5 h-5 text-blue-400" />
                  Select Scenario
                </h2>
                <div className="grid md:grid-cols-2 gap-3">
                  {scenarioTypes.map((scenario) => (
                    <button
                      key={scenario}
                      onClick={() => setSelectedScenario(scenario)}
                      className={`p-4 rounded-lg text-left transition-all ${
                        selectedScenario === scenario
                          ? 'bg-blue-600 text-white border-2 border-blue-400'
                          : 'bg-slate-700 text-slate-300 hover:bg-slate-600 border-2 border-transparent'
                      }`}
                    >
                      <div className="font-medium">{scenario}</div>
                    </button>
                  ))}
                </div>
              </div>

              <div className="bg-slate-800 rounded-xl border border-slate-700 p-6">
                <h2 className="text-lg font-semibold text-white mb-4">Difficulty Level</h2>
                <div className="grid grid-cols-4 gap-3">
                  {(['easy', 'medium', 'hard', 'expert'] as const).map((difficulty) => (
                    <button
                      key={difficulty}
                      onClick={() => setSelectedDifficulty(difficulty)}
                      className={`p-4 rounded-lg text-center transition-all capitalize ${
                        selectedDifficulty === difficulty
                          ? 'bg-blue-600 text-white'
                          : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                      }`}
                    >
                      {difficulty}
                    </button>
                  ))}
                </div>
              </div>

              <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl p-6 text-white">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-bold mb-2">
                      {selectedScenario || 'No Scenario Selected'}
                    </h3>
                    <p className="text-blue-100 capitalize">Difficulty: {selectedDifficulty}</p>
                  </div>
                  <div className="bg-white/20 rounded-lg px-3 py-1">
                    <span className="text-sm font-medium">Est. 15-30 min</span>
                  </div>
                </div>
                <button
                  onClick={handleStartTraining}
                  disabled={isTraining || !selectedScenario}
                  className="w-full py-3 bg-white text-blue-600 hover:bg-blue-50 disabled:bg-slate-600 disabled:text-slate-400 disabled:cursor-not-allowed font-semibold rounded-lg transition-colors flex items-center justify-center gap-2"
                >
                  {isTraining ? (
                    <>
                      <div className="w-5 h-5 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
                      Training in Progress...
                    </>
                  ) : (
                    <>
                      <Play className="w-5 h-5" />
                      Start Training Session
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-slate-800 rounded-xl border border-slate-700 p-6">
                <h3 className="text-lg font-semibold text-white mb-4">Your Stats</h3>
                <div className="space-y-4">
                  <StatItem label="Total Points" value="2,420" icon={<Star className="w-4 h-4" />} />
                  <StatItem label="Sessions" value="10" icon={<Target className="w-4 h-4" />} />
                  <StatItem label="Avg Score" value="812" icon={<TrendingUp className="w-4 h-4" />} />
                  <StatItem label="Rank" value="#2" icon={<Trophy className="w-4 h-4" />} color="yellow" />
                </div>
              </div>

              <div className="bg-slate-800 rounded-xl border border-slate-700 p-6">
                <h3 className="text-lg font-semibold text-white mb-4">Recent Badges</h3>
                <div className="grid grid-cols-3 gap-3">
                  {Object.entries(badgeDefinitions).slice(0, 6).map(([key, badge]) => (
                    <div
                      key={key}
                      className="aspect-square bg-slate-700 rounded-lg flex items-center justify-center text-3xl hover:bg-slate-600 transition-colors cursor-pointer"
                      title={badge.name}
                    >
                      {badge.icon}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'leaderboard' && (
          <div className="bg-slate-800 rounded-xl border border-slate-700 overflow-hidden">
            <div className="p-6 border-b border-slate-700">
              <h2 className="text-lg font-semibold text-white flex items-center gap-2">
                <Trophy className="w-5 h-5 text-yellow-400" />
                Global Leaderboard
              </h2>
              <p className="text-sm text-slate-400 mt-1">Top performers ranked by total points</p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-slate-700/50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-300 uppercase">Rank</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-300 uppercase">Rescuer</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-300 uppercase">Points</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-300 uppercase">Sessions</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-300 uppercase">Avg Score</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-300 uppercase">Badges</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-700">
                  {mockRescuerStats.map((stat) => (
                    <tr key={stat.rescuerId} className="hover:bg-slate-700/30 transition-colors">
                      <td className="px-6 py-4">
                        <div
                          className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${
                            stat.rank === 1
                              ? 'bg-yellow-400 text-slate-900'
                              : stat.rank === 2
                              ? 'bg-slate-400 text-slate-900'
                              : stat.rank === 3
                              ? 'bg-orange-400 text-slate-900'
                              : 'bg-slate-700 text-slate-300'
                          }`}
                        >
                          {stat.rank}
                        </div>
                      </td>
                      <td className="px-6 py-4 text-white font-medium">{stat.rescuerName}</td>
                      <td className="px-6 py-4 text-blue-400 font-semibold">{stat.totalPoints.toLocaleString()}</td>
                      <td className="px-6 py-4 text-slate-300">{stat.totalSessions}</td>
                      <td className="px-6 py-4 text-slate-300">{stat.avgScore}</td>
                      <td className="px-6 py-4">
                        <div className="flex gap-1">
                          {stat.badges.slice(0, 3).map((badge) => (
                            <span key={badge} className="text-lg" title={badgeDefinitions[badge]?.name}>
                              {badgeDefinitions[badge]?.icon}
                            </span>
                          ))}
                          {stat.badges.length > 3 && (
                            <span className="text-xs text-slate-400 ml-1">+{stat.badges.length - 3}</span>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'history' && (
          <div className="bg-slate-800 rounded-xl border border-slate-700 overflow-hidden">
            <div className="p-6 border-b border-slate-700">
              <h2 className="text-lg font-semibold text-white">Training History</h2>
              <p className="text-sm text-slate-400 mt-1">Your completed training sessions</p>
            </div>
            <div className="divide-y divide-slate-700">
              {mockTrainingSessions.map((session) => (
                <div key={session.id} className="p-6 hover:bg-slate-700/30 transition-colors">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="text-white font-semibold mb-1">{session.scenarioType}</h3>
                      <p className="text-sm text-slate-400">
                        {new Date(session.completedAt).toLocaleDateString()} •{' '}
                        <span className="capitalize">{session.difficulty}</span>
                      </p>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-white">{session.score}</div>
                      <div className="text-xs text-slate-400">/ 1000</div>
                    </div>
                  </div>
                  <div className="grid grid-cols-4 gap-3 mb-3">
                    <MetricBox label="Objectives" value={`${session.objectivesCompleted}/${session.objectivesTotal}`} />
                    <MetricBox label="Accuracy" value={`${session.accuracy}%`} />
                    <MetricBox label="Avg Time" value={`${session.responseTimeAvg.toFixed(1)}s`} />
                    <MetricBox label="Points" value={`+${session.pointsEarned}`} />
                  </div>
                  {session.badgesEarned.length > 0 && (
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-xs text-slate-400">Badges Earned:</span>
                      <div className="flex gap-1">
                        {session.badgesEarned.map((badge) => (
                          <span key={badge} className="text-lg" title={badgeDefinitions[badge]?.name}>
                            {badgeDefinitions[badge]?.icon}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                  <div className="bg-slate-700/50 rounded-lg p-3">
                    <p className="text-sm text-slate-300">
                      <span className="font-medium text-blue-400">AI Feedback:</span> {session.feedback}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'badges' && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Object.entries(badgeDefinitions).map(([key, badge]) => (
              <div
                key={key}
                className="bg-slate-800 rounded-xl border border-slate-700 p-6 hover:border-blue-500 transition-colors"
              >
                <div className="text-5xl mb-4 text-center">{badge.icon}</div>
                <h3 className="text-lg font-semibold text-white text-center mb-2">{badge.name}</h3>
                <p className="text-sm text-slate-400 text-center">{badge.description}</p>
              </div>
            ))}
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

interface StatItemProps {
  label: string;
  value: string;
  icon: React.ReactNode;
  color?: string;
}

const StatItem = ({ label, value, icon, color = 'blue' }: StatItemProps) => {
  const colorClass = color === 'yellow' ? 'text-yellow-400' : 'text-blue-400';
  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-2">
        <div className={colorClass}>{icon}</div>
        <span className="text-slate-300">{label}</span>
      </div>
      <span className="text-white font-semibold">{value}</span>
    </div>
  );
};

interface MetricBoxProps {
  label: string;
  value: string;
}

const MetricBox = ({ label, value }: MetricBoxProps) => {
  return (
    <div className="bg-slate-700 rounded-lg p-2 text-center">
      <div className="text-xs text-slate-400 mb-1">{label}</div>
      <div className="text-sm font-semibold text-white">{value}</div>
    </div>
  );
};
