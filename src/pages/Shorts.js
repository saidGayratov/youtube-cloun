import React, { useState } from 'react';
import {
  ThumbsUp,
  ThumbsDown,
  MessageSquare,
  Share2,
  ChevronUp,
  ChevronDown
} from 'lucide-react';
import { shortsList } from '../data/mockData';

const Shorts = ({ subscribedChannels, onToggleSubscribe, onSelectChannel }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [likedIds, setLikedIds] = useState([]);

  const currentShort = shortsList[currentIndex];
  const isLiked = likedIds.includes(currentShort.id);
  const isSubscribed = subscribedChannels.includes(currentShort.channel);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % shortsList.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + shortsList.length) % shortsList.length);
  };

  const toggleLike = () => {
    setLikedIds((prev) =>
      prev.includes(currentShort.id)
        ? prev.filter((id) => id !== currentShort.id)
        : [...prev, currentShort.id]
    );
  };

  return (
    <div className="flex items-center justify-center h-[calc(100vh-56px)] px-4 py-4 select-none">
      <div className="flex items-end gap-4 h-full max-h-[760px]">
        <div className="relative h-full aspect-[9/16] rounded-2xl overflow-hidden bg-black border border-[#272727] shadow-2xl">
          <iframe
            key={currentShort.youtubeId}
            src={`https://www.youtube.com/embed/${currentShort.youtubeId}?autoplay=1&loop=1&playlist=${currentShort.youtubeId}&rel=0`}
            title={currentShort.title}
            allow="autoplay; encrypted-media"
            className="w-full h-full border-0"
          />

          <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent p-4">
            <div className="pointer-events-auto flex items-center gap-2.5 mb-2.5">
              <button
                onClick={() => onSelectChannel && onSelectChannel(currentShort.channel)}
                className={`w-9 h-9 rounded-full bg-gradient-to-tr ${currentShort.avatarColor} flex items-center justify-center text-sm font-bold text-white shrink-0 cursor-pointer`}
              >
                {currentShort.channel[0]}
              </button>
              <button
                onClick={() => onSelectChannel && onSelectChannel(currentShort.channel)}
                className="text-[14px] font-semibold text-white hover:underline cursor-pointer"
              >
                @{currentShort.channel.toLowerCase().replace(/\s+/g, '')}
              </button>
              <button
                onClick={() => onToggleSubscribe(currentShort.channel)}
                className={`px-3 py-1 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                  isSubscribed
                    ? 'bg-[#272727] text-white'
                    : 'bg-white text-black hover:bg-zinc-200'
                }`}
              >
                {isSubscribed ? 'Obuna boʻlingan' : 'Obuna boʻlish'}
              </button>
            </div>

            <p className="text-[14px] text-white leading-snug line-clamp-2">
              {currentShort.title}
            </p>
          </div>
        </div>

        <div className="flex flex-col items-center gap-5 pb-2">
          <div className="flex flex-col items-center gap-1">
            <button
              onClick={toggleLike}
              className={`w-12 h-12 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
                isLiked ? 'bg-white text-black' : 'bg-[#272727] text-white hover:bg-[#3f3f3f]'
              }`}
            >
              <ThumbsUp className={`w-5 h-5 ${isLiked ? 'fill-black' : ''}`} />
            </button>
            <span className="text-xs text-zinc-300 font-medium">{currentShort.likes}</span>
          </div>

          <div className="flex flex-col items-center gap-1">
            <button className="w-12 h-12 rounded-full bg-[#272727] hover:bg-[#3f3f3f] text-white flex items-center justify-center transition-colors cursor-pointer">
              <ThumbsDown className="w-5 h-5" />
            </button>
            <span className="text-xs text-zinc-300 font-medium">Yoqmadi</span>
          </div>

          <div className="flex flex-col items-center gap-1">
            <button className="w-12 h-12 rounded-full bg-[#272727] hover:bg-[#3f3f3f] text-white flex items-center justify-center transition-colors cursor-pointer">
              <MessageSquare className="w-5 h-5" />
            </button>
            <span className="text-xs text-zinc-300 font-medium">
              {currentShort.commentsCount}
            </span>
          </div>

          <div className="flex flex-col items-center gap-1">
            <button className="w-12 h-12 rounded-full bg-[#272727] hover:bg-[#3f3f3f] text-white flex items-center justify-center transition-colors cursor-pointer">
              <Share2 className="w-5 h-5" />
            </button>
            <span className="text-xs text-zinc-300 font-medium">Ulashish</span>
          </div>
        </div>

        <div className="hidden sm:flex flex-col gap-3 self-center ml-4">
          <button
            onClick={handlePrev}
            className="w-12 h-12 rounded-full bg-[#272727] hover:bg-[#3f3f3f] text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronUp className="w-6 h-6" />
          </button>
          <button
            onClick={handleNext}
            className="w-12 h-12 rounded-full bg-[#272727] hover:bg-[#3f3f3f] text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronDown className="w-6 h-6" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Shorts;