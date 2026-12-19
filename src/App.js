import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import CategoryPills from './components/CategoryPills';
import VideoGrid from './components/VideoGrid';
import MiniPlayer from './components/MiniPlayer';
import Watch from './pages/Watch';
import Shorts from './pages/Shorts';
import Channel from './pages/Channel';
import { categories, videos as initialVideos } from './data/mockData';

function App() {
  const [videos, setVideos] = useState(() => {
    const saved = localStorage.getItem('yt_videos');
    return saved ? JSON.parse(saved) : initialVideos;
  });

  const [savedIds, setSavedIds] = useState(() => {
    const saved = localStorage.getItem('yt_saved');
    return saved ? JSON.parse(saved) : [];
  });

  const [historyIds, setHistoryIds] = useState(() => {
    const saved = localStorage.getItem('yt_history');
    return saved ? JSON.parse(saved) : [];
  });

  const [subscribedChannels, setSubscribedChannels] = useState(() => {
    const saved = localStorage.getItem('yt_subs');
    return saved ? JSON.parse(saved) : ['SAID GAYRATOV'];
  });

  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('Barchasi');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedVideo, setSelectedVideo] = useState(null);
  const [miniVideo, setMiniVideo] = useState(null);
  const [selectedChannel, setSelectedChannel] = useState(null);
  const [activeSection, setActiveSection] = useState('Bosh sahifa');
  const [isLoading, setIsLoading] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newYoutubeId, setNewYoutubeId] = useState('');
  const [newCategory, setNewCategory] = useState('Dasturlash');

  useEffect(() => {
    localStorage.setItem('yt_videos', JSON.stringify(videos));
  }, [videos]);

  useEffect(() => {
    localStorage.setItem('yt_saved', JSON.stringify(savedIds));
  }, [savedIds]);

  useEffect(() => {
    localStorage.setItem('yt_history', JSON.stringify(historyIds));
  }, [historyIds]);

  useEffect(() => {
    localStorage.setItem('yt_subs', JSON.stringify(subscribedChannels));
  }, [subscribedChannels]);

  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 500);
    return () => clearTimeout(timer);
  }, [selectedCategory, searchQuery, selectedVideo, activeSection, selectedChannel]);

  const handleToggleSidebar = () => {
    setIsSidebarOpen((prev) => !prev);
  };

  const handleSearch = (query) => {
    setSelectedVideo(null);
    setSelectedChannel(null);
    setActiveSection('Bosh sahifa');
    setIsSidebarOpen(true);
    setSearchQuery(query);
  };

  const handleSelectCategory = (category) => {
    setSelectedVideo(null);
    setSelectedChannel(null);
    setActiveSection('Bosh sahifa');
    setIsSidebarOpen(true);
    setSelectedCategory(category);
  };

  const handleGoHome = () => {
    setSelectedVideo(null);
    setSelectedChannel(null);
    setActiveSection('Bosh sahifa');
    setIsSidebarOpen(true);
    setSelectedCategory('Barchasi');
    setSearchQuery('');
  };

  const handleSelectSection = (section) => {
    setSelectedVideo(null);
    setSelectedChannel(null);
    setActiveSection(section);
    if (categories.includes(section)) {
      setSelectedCategory(section);
    } else {
      setSelectedCategory('Barchasi');
    }
  };

  const handleSelectVideo = (video) => {
    setMiniVideo(null);
    setSelectedChannel(null);
    setSelectedVideo(video);
    setIsSidebarOpen(false);
    setHistoryIds((prev) => [video.id, ...prev.filter((id) => id !== video.id)]);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectChannel = (channelName) => {
    setSelectedVideo(null);
    setSelectedChannel(channelName);
    setIsSidebarOpen(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleMinimizeVideo = (video) => {
    setSelectedVideo(null);
    setMiniVideo(video);
    setIsSidebarOpen(true);
  };

  const handleToggleSave = (id) => {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleToggleSubscribe = (channel) => {
    setSubscribedChannels((prev) =>
      prev.includes(channel) ? prev.filter((c) => c !== channel) : [...prev, channel]
    );
  };

  const extractYoutubeId = (input) => {
    const match = input.match(/(?:v=|youtu\.be\/|embed\/)([a-zA-Z0-9_-]{11})/);
    return match ? match[1] : input.trim();
  };

  const handleAddVideo = (e) => {
    e.preventDefault();
    const cleanId = extractYoutubeId(newYoutubeId);
    if (!newTitle.trim() || !cleanId) return;

    const created = {
      id: String(Date.now()),
      youtubeId: cleanId,
      title: newTitle.trim(),
      channel: 'SAID GAYRATOV',
      verified: true,
      views: '1 marta',
      timestamp: 'Hozirgina',
      duration: '10:00',
      category: newCategory,
      avatarColor: 'from-rose-500 to-purple-600',
      bannerColor: 'from-rose-600 via-purple-700 to-indigo-900',
      subscribers: '245 ming',
      description: newTitle.trim(),
      thumbnail: `https://i.ytimg.com/vi/${cleanId}/hqdefault.jpg`
    };

    setVideos([created, ...videos]);
    setNewTitle('');
    setNewYoutubeId('');
    setShowAddModal(false);
  };

  const filteredVideos = videos.filter((video) => {
    if (activeSection === 'Keyinroq koʻrish') {
      return savedIds.includes(video.id);
    }
    if (activeSection === 'Tomosha tarixi') {
      return historyIds.includes(video.id);
    }
    if (activeSection === 'Obunalar') {
      return subscribedChannels.includes(video.channel);
    }
    if (activeSection === 'Sizning kanalingiz') {
      return video.channel === 'SAID GAYRATOV';
    }

    const matchesCategory =
      selectedCategory === 'Barchasi' || video.category === selectedCategory;
    const matchesSearch =
      video.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      video.channel.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const renderContent = () => {
    if (selectedVideo) {
      return (
        <Watch
          video={selectedVideo}
          allVideos={videos}
          onSelectVideo={handleSelectVideo}
          onSelectChannel={handleSelectChannel}
          onMinimize={handleMinimizeVideo}
          savedIds={savedIds}
          onToggleSave={handleToggleSave}
          subscribedChannels={subscribedChannels}
          onToggleSubscribe={handleToggleSubscribe}
        />
      );
    }

    if (selectedChannel) {
      return (
        <Channel
          channelName={selectedChannel}
          videos={videos}
          onSelectVideo={handleSelectVideo}
          subscribedChannels={subscribedChannels}
          onToggleSubscribe={handleToggleSubscribe}
        />
      );
    }

    if (activeSection === 'Shorts') {
      return (
        <Shorts
          subscribedChannels={subscribedChannels}
          onToggleSubscribe={handleToggleSubscribe}
          onSelectChannel={handleSelectChannel}
        />
      );
    }

    return (
      <>
        <CategoryPills
          categories={categories}
          selectedCategory={selectedCategory}
          onSelectCategory={handleSelectCategory}
        />
        {activeSection !== 'Bosh sahifa' && (
          <div className="px-4 pt-2 pb-1">
            <h2 className="text-xl font-bold text-white">{activeSection}</h2>
          </div>
        )}
        <VideoGrid
          videos={filteredVideos}
          isLoading={isLoading}
          onSelectVideo={handleSelectVideo}
          onSelectChannel={handleSelectChannel}
        />
      </>
    );
  };

  return (
    <div className="min-h-screen bg-[#0f0f0f] text-white">
      <Navbar
        onToggleSidebar={handleToggleSidebar}
        onSearch={handleSearch}
        onGoHome={handleGoHome}
        onOpenAddModal={() => setShowAddModal(true)}
        videos={videos}
        onSelectVideo={handleSelectVideo}
      />
      <div className="flex">
        <Sidebar
          isOpen={isSidebarOpen}
          isWatchPage={Boolean(selectedVideo)}
          onClose={() => setIsSidebarOpen(false)}
          onGoHome={handleGoHome}
          onSelectSection={handleSelectSection}
        />
        <main className="flex-1 min-w-0">{renderContent()}</main>
      </div>

      <MiniPlayer
        video={miniVideo}
        onExpand={handleSelectVideo}
        onClose={() => setMiniVideo(null)}
      />

      {showAddModal && (
        <div
          onClick={() => setShowAddModal(false)}
          className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md bg-[#212121] border border-[#303030] rounded-2xl p-5 text-white"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Yangi video yuklash</h3>
              <button
                onClick={() => setShowAddModal(false)}
                className="p-1.5 rounded-full hover:bg-[#303030] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddVideo} className="space-y-4">
              <div>
                <label className="block text-xs text-zinc-400 mb-1">Video sarlavhasi</label>
                <input
                  type="text"
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="Masalan: Mening yangi React loyiham"
                  className="w-full bg-[#121212] border border-[#303030] rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#3ea6ff]"
                />
              </div>

              <div>
                <label className="block text-xs text-zinc-400 mb-1">
                  YouTube havola yoki Video ID
                </label>
                <input
                  type="text"
                  required
                  value={newYoutubeId}
                  onChange={(e) => setNewYoutubeId(e.target.value)}
                  placeholder="https://www.youtube.com/watch?v=..."
                  className="w-full bg-[#121212] border border-[#303030] rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#3ea6ff]"
                />
              </div>

              <div>
                <label className="block text-xs text-zinc-400 mb-1">Kategoriya</label>
                <select
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value)}
                  className="w-full bg-[#121212] border border-[#303030] rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#3ea6ff]"
                >
                  {categories
                    .filter((c) => c !== 'Barchasi')
                    .map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                </select>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 rounded-full text-sm font-medium hover:bg-[#303030] cursor-pointer"
                >
                  Bekor qilish
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-full text-sm font-medium bg-[#3ea6ff] text-[#0f0f0f] hover:bg-[#65b8ff] cursor-pointer"
                >
                  Joylash
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;