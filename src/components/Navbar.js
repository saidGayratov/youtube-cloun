import React, { useState, useRef, useEffect } from 'react';
import { Menu, Search, Mic, Video, Bell, X } from 'lucide-react';

const Navbar = ({
  onToggleSidebar,
  onSearch,
  onGoHome,
  onOpenAddModal,
  videos,
  onSelectVideo
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const searchBoxRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (searchBoxRef.current && !searchBoxRef.current.contains(e.target)) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    setShowSuggestions(false);
    if (onSearch) {
      onSearch(searchQuery);
    }
  };

  const handleLogoClick = (e) => {
    e.preventDefault();
    setSearchQuery('');
    setShowSuggestions(false);
    if (onGoHome) {
      onGoHome();
    }
  };

  const suggestions = searchQuery.trim()
    ? videos
        .filter(
          (v) =>
            v.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            v.channel.toLowerCase().includes(searchQuery.toLowerCase())
        )
        .slice(0, 6)
    : [];

  return (
    <header className="sticky top-0 z-50 flex items-center justify-between px-4 h-14 bg-[#0f0f0f] text-white select-none">
      <div className="flex items-center gap-4">
        <button
          onClick={onToggleSidebar}
          className="p-2 rounded-full hover:bg-[#272727] active:bg-[#3f3f3f] transition-colors cursor-pointer"
        >
          <Menu className="w-6 h-6 text-white stroke-[1.5]" />
        </button>

        <a href="/" onClick={handleLogoClick} className="flex items-center gap-1 group">
          <div className="flex items-center justify-center w-[30px] h-[21px] bg-[#ff0000] rounded-[6px]">
            <div className="w-0 h-0 border-t-[4.5px] border-t-transparent border-l-[8px] border-l-white border-b-[4.5px] border-b-transparent ml-0.5" />
          </div>
          <span className="text-[20px] font-bold tracking-[-0.04em] text-white font-sans">
            YouTube
          </span>
        </a>
      </div>

      <div ref={searchBoxRef} className="relative flex items-center flex-1 max-w-[720px] mx-4">
        <form onSubmit={handleSubmit} className="flex flex-1 items-center ml-6">
          <div className="flex flex-1 items-center bg-[#121212] border border-[#303030] rounded-l-full px-4 h-10 focus-within:border-[#1c62b9] focus-within:ml-0 transition-all">
            <Search className="w-4 h-4 text-zinc-400 mr-3 hidden sm:block stroke-[1.75]" />
            <input
              type="text"
              value={searchQuery}
              onFocus={() => setShowSuggestions(true)}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setShowSuggestions(true);
              }}
              placeholder="Qidirish"
              className="w-full bg-transparent text-[16px] text-white placeholder-[#888888] focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  onSearch && onSearch('');
                }}
                className="p-1.5 -mr-2 rounded-full hover:bg-[#272727] text-zinc-300 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5 stroke-[1.5]" />
              </button>
            )}
          </div>
          <button
            type="submit"
            className="flex items-center justify-center w-16 h-10 bg-[#222222] border border-l-0 border-[#303030] rounded-r-full hover:bg-[#2a2a2a] transition-colors cursor-pointer"
          >
            <Search className="w-5 h-5 text-white stroke-[1.5]" />
          </button>
        </form>

        {showSuggestions && suggestions.length > 0 && (
          <div className="absolute top-12 left-6 right-14 bg-[#212121] border border-[#303030] rounded-2xl py-2 shadow-2xl z-50">
            {suggestions.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setSearchQuery(item.title);
                  setShowSuggestions(false);
                  onSelectVideo && onSelectVideo(item);
                }}
                className="flex items-center gap-3 w-full px-4 py-2 text-left text-[14px] text-white hover:bg-[#303030] transition-colors cursor-pointer"
              >
                <Search className="w-4 h-4 text-zinc-400 shrink-0" />
                <span className="truncate flex-1">{item.title}</span>
                <span className="text-xs text-zinc-400 shrink-0">{item.channel}</span>
              </button>
            ))}
          </div>
        )}

        <button
          type="button"
          className="ml-3 w-10 h-10 bg-[#222222] hover:bg-[#303030] rounded-full transition-colors hidden md:flex items-center justify-center shrink-0 cursor-pointer"
        >
          <Mic className="w-5 h-5 text-white stroke-[1.75]" />
        </button>
      </div>

      <div className="flex items-center gap-2">
        <button
          onClick={onOpenAddModal}
          title="Yangi video qoʻshish"
          className="p-2 rounded-full hover:bg-[#272727] transition-colors cursor-pointer"
        >
          <Video className="w-6 h-6 text-white stroke-[1.5]" />
        </button>

        <button className="relative p-2 rounded-full hover:bg-[#272727] transition-colors cursor-pointer">
          <Bell className="w-6 h-6 text-white stroke-[1.5]" />
          <span className="absolute top-1.5 right-1 flex items-center justify-center px-1 min-w-[18px] h-[18px] text-[11px] font-medium bg-[#cc0000] text-white rounded-full border-2 border-[#0f0f0f]">
            3
          </span>
        </button>

        <button className="ml-1 p-[2.5px] rounded-full bg-gradient-to-tr from-[#ff0050] via-[#a855f7] to-[#3b82f6] hover:scale-105 active:scale-95 transition-transform cursor-pointer">
          <div className="flex items-center justify-center w-8 h-8 rounded-full bg-[#0f0f0f] text-white font-semibold text-sm">
            S
          </div>
        </button>
      </div>
    </header>
  );
};

export default Navbar;