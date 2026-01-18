import React, { useState } from 'react';
import ToastGenerator from './components/ToastGenerator';
import EvidenceGenerator from './components/EvidenceGenerator';
import Reflect from './components/Reflect';
import DisclaimerModal from './components/DisclaimerModal';
import UserProfileEditor from './components/UserProfileEditor';
import { ViewState, UserProfile } from './types';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewState>('home');
  const [acceptedDisclaimer, setAcceptedDisclaimer] = useState(false);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [sanValue, setSanValue] = useState(85); // 初始 San 值

  const goHome = () => setCurrentView('home');

  const handleProfileSave = (profile: UserProfile) => {
    setUserProfile(profile);
    setCurrentView('home');
  };

  const handleAdopt = () => {
    setSanValue(prev => prev + 1);
  };

  const renderView = () => {
    // Force Profile Creation if not exists
    if (!userProfile && acceptedDisclaimer) {
        return <UserProfileEditor onSave={handleProfileSave} />;
    }

    switch (currentView) {
      case 'profile':
        return <UserProfileEditor initialProfile={userProfile} onSave={handleProfileSave} />;
      case 'toast':
        return <ToastGenerator userProfile={userProfile!} onBack={goHome} onAdopt={handleAdopt} />;
      case 'shield':
        return <EvidenceGenerator userProfile={userProfile!} onBack={goHome} onAdopt={handleAdopt} />;
      case 'reflect':
        return <Reflect onBack={goHome} onAdopt={handleAdopt} />;
      case 'home':
      default:
        return (
          <div className="flex flex-col h-full p-6 max-w-md mx-auto justify-center space-y-8 animate-fade-in relative">
             {/* Decorative Background Elements */}
             <div className="absolute top-10 left-0 text-6xl opacity-20 rotate-[-15deg] pointer-events-none">🍺</div>
             <div className="absolute bottom-20 right-0 text-6xl opacity-20 rotate-[15deg] pointer-events-none">😵</div>

             <div className="text-center space-y-4 relative z-10">
               <div onClick={() => setCurrentView('profile')} className="cursor-pointer group">
                  <div className="w-24 h-24 bg-game-red border-4 border-ink rounded-full flex items-center justify-center mx-auto mb-4 shadow-retro rotate-3 group-hover:rotate-6 transition-transform overflow-hidden relative">
                    {userProfile?.userAvatar ? (
                        <img src={userProfile.userAvatar} alt="Me" className="w-full h-full object-cover" />
                    ) : (
                        <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path></svg>
                    )}
                  </div>
                  <div>
                    <h1 className="text-4xl font-game font-bold text-ink drop-shadow-sm transform -rotate-2">
                      千杯不醉
                    </h1>
                    <div className="inline-block bg-ink text-white px-2 py-0.5 text-xs font-bold rounded mt-2 transform rotate-1 group-hover:bg-game-blue transition-colors">
                      {userProfile ? `玩家: ${userProfile.nickname}` : '点击创建档案'}
                    </div>
                  </div>
               </div>
               
               {userProfile && (
                 <div className="bg-white border-2 border-ink rounded-lg p-2 max-w-[200px] mx-auto shadow-retro-sm">
                   <div className="flex justify-between text-xs font-bold text-ink mb-1">
                     <span>社交san值 (Social Sanity)</span>
                     <span className="text-game-blue">{sanValue}</span>
                   </div>
                   <div className="w-full bg-gray-200 rounded-full h-2.5 border border-ink overflow-hidden">
                     <div 
                        className="bg-game-green h-2 rounded-full transition-all duration-500 ease-out" 
                        style={{ width: `${Math.min(sanValue, 100)}%` }}
                     ></div>
                   </div>
                 </div>
               )}
             </div>

             <div className="space-y-4 w-full relative z-10">
                <button 
                  onClick={() => setCurrentView('toast')}
                  className="group w-full relative bg-white hover:bg-yellow-50 p-4 rounded-xl border-2 border-ink shadow-retro transition-all active:translate-x-[4px] active:translate-y-[4px] active:shadow-none flex items-center"
                >
                  <div className="w-14 h-14 bg-game-yellow border-2 border-ink rounded-lg flex items-center justify-center text-3xl mr-4 group-hover:scale-110 transition-transform shadow-retro-sm">
                    🥂
                  </div>
                  <div className="text-left flex-1">
                    <h3 className="font-game font-bold text-xl text-ink">祝酒词生成器</h3>
                    <p className="text-xs text-gray-500 font-bold">Speech LV.10 • 智能提词</p>
                  </div>
                  <div className="w-8 h-8 rounded-full border-2 border-ink flex items-center justify-center bg-game-blue text-white group-hover:rotate-90 transition-transform">
                    ▶
                  </div>
                </button>

                <button 
                  onClick={() => setCurrentView('shield')}
                  className="group w-full relative bg-white hover:bg-red-50 p-4 rounded-xl border-2 border-ink shadow-retro transition-all active:translate-x-[4px] active:translate-y-[4px] active:shadow-none flex items-center"
                >
                  <div className="w-14 h-14 bg-game-red border-2 border-ink rounded-lg flex items-center justify-center text-3xl mr-4 group-hover:scale-110 transition-transform shadow-retro-sm">
                    🛡️
                  </div>
                  <div className="text-left flex-1">
                    <h3 className="font-game font-bold text-xl text-ink">花式挡酒盾牌</h3>
                    <p className="text-xs text-gray-500 font-bold">Defense LV.99 • 完美防御</p>
                  </div>
                  <div className="w-8 h-8 rounded-full border-2 border-ink flex items-center justify-center bg-game-blue text-white group-hover:rotate-90 transition-transform">
                    ▶
                  </div>
                </button>

                <button 
                  onClick={() => setCurrentView('reflect')}
                  className="group w-full relative bg-white hover:bg-purple-50 p-4 rounded-xl border-2 border-ink shadow-retro transition-all active:translate-x-[4px] active:translate-y-[4px] active:shadow-none flex items-center"
                >
                  <div className="w-14 h-14 bg-purple-400 border-2 border-ink rounded-lg flex items-center justify-center text-3xl mr-4 group-hover:scale-110 transition-transform shadow-retro-sm">
                    ☯️
                  </div>
                  <div className="text-left flex-1">
                    <h3 className="font-game font-bold text-xl text-ink">乾坤大挪移</h3>
                    <p className="text-xs text-gray-500 font-bold">Skill LV.50 • 话术反弹</p>
                  </div>
                  <div className="w-8 h-8 rounded-full border-2 border-ink flex items-center justify-center bg-game-blue text-white group-hover:rotate-90 transition-transform">
                    ▶
                  </div>
                </button>
             </div>

             <div className="text-center text-[10px] text-ink/50 pt-8 font-bold">
               PRESS START TO SURVIVE <br/> v1.1.0 • Designed for Chinese Dining Culture
             </div>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-paper font-sans selection:bg-game-red selection:text-white pb-safe">
      {!acceptedDisclaimer && <DisclaimerModal onAccept={() => setAcceptedDisclaimer(true)} />}
      
      <main className="h-screen overflow-y-auto no-scrollbar relative">
        {renderView()}
      </main>
    </div>
  );
};

export default App;