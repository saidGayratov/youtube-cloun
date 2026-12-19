import React, { useState } from 'react';
import {
  Home,
  Flame,
  PlaySquare,
  Clock,
  ThumbsUp,
  History,
  UserSquare2,
  Music2,
  Gamepad2,
  Trophy,
  Code2,
  Film,
  Settings,
  HelpCircle,
  ChevronRight,
  Menu
} from 'lucide-react';

const Sidebar = ({ isOpen, isWatchPage, onClose, onGoHome, onSelectSection }) => {
  const [activeItem, setActiveItem] = useState('Bosh sahifa');

  const mainLinks = [
    { icon: Home, label: 'Bosh sahifa' },
    { icon: Flame, label: 'Shorts' },
    { icon: PlaySquare, label: 'Obunalar' }
  ];

  const youLinks = [
    { icon: UserSquare2, label: 'Sizning kanalingiz' },
    { icon: History, label: 'Tomosha tarixi' },
    { icon: Clock, label: 'Keyinroq koʻrish' },
    { icon: ThumbsUp, label: 'Yoqqan videolar' }
  ];

  const exploreLinks = [
    { icon: Flame, label: 'Trendda' },
    { icon: Music2, label: 'Musiqa' },
    { icon: Gamepad2, label: 'Oʻyinlar' },
    { icon: Trophy, label: 'Sport' },
    { icon: Code2, label: 'Dasturlash' },
    { icon: Film, label: 'Filmlar' }
  ];

  const subscriptions = [
    { name: 'SAID GAYRATOV', color: 'from-rose-500 to-purple-600', live: true },
    { name: 'IT LIVE ACADEMY', color: 'from-blue-500 to-cyan-500', live: false },
    { name: 'AVTOTUNINGUZ', color: 'from-amber-500 to-orange-600', live: false },
    { name: 'React Official', color: 'from-sky-400 to-blue-600', live: false }
  ];

  const handleItemClick = (label) => {
    setActiveItem(label);
    if (label === 'Bosh sahifa' && onGoHome) {
      onGoHome();
    } else if (onSelectSection) {
      onSelectSection(label);
    }
    if (isWatchPage && onClose) {
      onClose();
    }
  };

  const renderLinks = () => (
    <>
      <div className="space-y-0.5 pb-3 border-b border-[#272727]">
        {mainLinks.map((item) => {
          const Icon = item.icon;
          const isActive = activeItem === item.label;
          return (
            <button
              key={item.label}
              onClick={() => handleItemClick(item.label)}
              className={`flex items-center gap-6 w-full px-3 h-10 rounded-[10px] text-[14px] transition-colors cursor-pointer ${
                isActive
                  ? 'bg-[#272727] font-medium text-white'
                  : 'text-[#f1f1f1] hover:bg-[#272727]/80 font-normal'
              }`}
            >
              <Icon className={`w-5 h-5 shrink-0 ${isActive ? 'stroke-[2.25]' : 'stroke-[1.75]'}`} />
              <span className="truncate">{item.label}</span>
            </button>
          );
        })}
      </div>

      <div className="space-y-0.5 py-3 border-b border-[#272727]">
        <button className="flex items-center gap-2 w-full px-3 h-10 rounded-[10px] text-[16px] font-medium hover:bg-[#272727]/80 transition-colors cursor-pointer">
          <span>Siz</span>
          <ChevronRight className="w-4 h-4 text-[#f1f1f1]" />
        </button>

        {youLinks.map((item) => {
          const Icon = item.icon;
          const isActive = activeItem === item.label;
          return (
            <button
              key={item.label}
              onClick={() => handleItemClick(item.label)}
              className={`flex items-center gap-6 w-full px-3 h-10 rounded-[10px] text-[14px] transition-colors cursor-pointer ${
                isActive
                  ? 'bg-[#272727] font-medium text-white'
                  : 'text-[#f1f1f1] hover:bg-[#272727]/80 font-normal'
              }`}
            >
              <Icon className={`w-5 h-5 shrink-0 ${isActive ? 'stroke-[2.25]' : 'stroke-[1.75]'}`} />
              <span className="truncate">{item.label}</span>
            </button>
          );
        })}
      </div>

      <div className="space-y-0.5 py-3 border-b border-[#272727]">
        <h3 className="px-3 py-1.5 text-[16px] font-medium text-white">
          Obunalar
        </h3>
        {subscriptions.map((sub) => (
          <button
            key={sub.name}
            onClick={() => handleItemClick(sub.name)}
            className="flex items-center justify-between w-full px-3 h-10 rounded-[10px] text-[14px] hover:bg-[#272727]/80 transition-colors cursor-pointer"
          >
            <div className="flex items-center gap-6 min-w-0">
              <div
                className={`w-6 h-6 rounded-full bg-gradient-to-tr ${sub.color} flex items-center justify-center text-[11px] font-bold text-white shrink-0`}
              >
                {sub.name[0]}
              </div>
              <span className="truncate text-[#f1f1f1]">{sub.name}</span>
            </div>
            {sub.live && (
              <span className="w-1.5 h-1.5 rounded-full bg-[#3ea6ff] shrink-0 ml-2" />
            )}
          </button>
        ))}
      </div>

      <div className="space-y-0.5 py-3 border-b border-[#272727]">
        <h3 className="px-3 py-1.5 text-[16px] font-medium text-white">
          Kategoriyalar
        </h3>
        {exploreLinks.map((item) => {
          const Icon = item.icon;
          const isActive = activeItem === item.label;
          return (
            <button
              key={item.label}
              onClick={() => handleItemClick(item.label)}
              className={`flex items-center gap-6 w-full px-3 h-10 rounded-[10px] text-[14px] transition-colors cursor-pointer ${
                isActive
                  ? 'bg-[#272727] font-medium text-white'
                  : 'text-[#f1f1f1] hover:bg-[#272727]/80 font-normal'
              }`}
            >
              <Icon className={`w-5 h-5 shrink-0 ${isActive ? 'stroke-[2.25]' : 'stroke-[1.75]'}`} />
              <span className="truncate">{item.label}</span>
            </button>
          );
        })}
      </div>

      <div className="space-y-0.5 pt-3 pb-4">
        <button className="flex items-center gap-6 w-full px-3 h-10 rounded-[10px] text-[14px] text-[#f1f1f1] hover:bg-[#272727]/80 transition-colors cursor-pointer">
          <Settings className="w-5 h-5 shrink-0 stroke-[1.75]" />
          <span>Sozlamalar</span>
        </button>
        <button className="flex items-center gap-6 w-full px-3 h-10 rounded-[10px] text-[14px] text-[#f1f1f1] hover:bg-[#272727]/80 transition-colors cursor-pointer">
          <HelpCircle className="w-5 h-5 shrink-0 stroke-[1.75]" />
          <span>Yordam</span>
        </button>
      </div>
    </>
  );

  if (isWatchPage) {
    return (
      <>
        {isOpen && (
          <div
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/60 transition-opacity"
          />
        )}

        <aside
          className={`fixed top-0 left-0 z-50 w-[240px] h-screen bg-[#0f0f0f] text-[#f1f1f1] flex flex-col select-none transition-transform duration-200 ease-out ${
            isOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
        >
          <div className="flex items-center gap-4 px-4 h-14 shrink-0">
            <button
              onClick={onClose}
              className="p-2 rounded-full hover:bg-[#272727] transition-colors cursor-pointer"
            >
              <Menu className="w-6 h-6 text-white stroke-[1.5]" />
            </button>

            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onGoHome && onGoHome();
                onClose && onClose();
              }}
              className="flex items-center gap-1"
            >
              <div className="flex items-center justify-center w-[30px] h-[21px] bg-[#ff0000] rounded-[6px]">
                <div className="w-0 h-0 border-t-[4.5px] border-t-transparent border-l-[8px] border-l-white border-b-[4.5px] border-b-transparent ml-0.5" />
              </div>
              <span className="text-[20px] font-bold tracking-[-0.04em] text-white font-sans">
                YouTube
              </span>
            </a>
          </div>

          <div className="flex-1 overflow-y-auto yt-scrollbar px-3 py-2">
            {renderLinks()}
          </div>
        </aside>
      </>
    );
  }

  if (!isOpen) {
    return (
      <aside className="hidden sm:flex flex-col items-center w-[72px] bg-[#0f0f0f] text-white py-1 select-none shrink-0">
        {mainLinks.concat(youLinks[1]).map((item) => {
          const Icon = item.icon;
          const isActive = activeItem === item.label;
          return (
            <button
              key={item.label}
              onClick={() => handleItemClick(item.label)}
              className={`flex flex-col items-center justify-center w-16 py-4 rounded-[10px] transition-colors cursor-pointer ${
                isActive ? 'bg-[#272727]' : 'hover:bg-[#272727]/80'
              }`}
            >
              <Icon className="w-5 h-5 mb-1.5 text-white stroke-[1.75]" />
              <span className="text-[10px] text-center leading-tight line-clamp-1 px-1 text-[#f1f1f1]">
                {item.label}
              </span>
            </button>
          );
        })}
      </aside>
    );
  }

  return (
    <aside className="w-[240px] bg-[#0f0f0f] text-[#f1f1f1] h-[calc(100vh-56px)] sticky top-14 overflow-y-auto yt-scrollbar px-3 py-2 select-none shrink-0">
      {renderLinks()}
    </aside>
  );
};

export default Sidebar;