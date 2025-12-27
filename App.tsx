import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import ChatView from './components/ChatView';
import PlannerView from './components/PlannerView';
import EvaluatorView from './components/EvaluatorView';
import QuestionGenView from './components/QuestionGenView';
import { ViewMode } from './types';
import { Menu } from 'lucide-react';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewMode>('chat');
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const renderView = () => {
    switch (currentView) {
      case 'chat': return <ChatView />;
      case 'planner': return <PlannerView />;
      case 'evaluator': return <EvaluatorView />;
      case 'questions': return <QuestionGenView />;
      default: return <ChatView />;
    }
  };

  return (
    <div className="flex h-screen w-full bg-slate-50 overflow-hidden relative">
      <Sidebar 
        currentView={currentView} 
        onViewChange={setCurrentView}
        isMobileOpen={isMobileOpen}
        setIsMobileOpen={setIsMobileOpen}
      />
      
      <main className="flex-1 flex flex-col h-full w-full relative">
        {/* Mobile Header */}
        <div className="md:hidden flex items-center p-4 bg-indigo-900 text-white shadow-md">
            <button onClick={() => setIsMobileOpen(true)} className="p-2 -ml-2 rounded-lg hover:bg-indigo-800">
                <Menu size={24} />
            </button>
            <span className="ml-3 font-semibold text-lg">ScholarAI</span>
        </div>

        <div className="flex-1 overflow-hidden relative">
            {renderView()}
        </div>
      </main>
    </div>
  );
};

export default App;
