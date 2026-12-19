import React from 'react';
import { Maximize2, X } from 'lucide-react';

const MiniPlayer = ({ video, onExpand, onClose }) => {
  if (!video) return null;

  return (
    <div className="fixed bottom-4 right-4 z-50 w-80 sm:w-96 bg-[#181818] border border-[#303030] rounded-xl overflow-hidden shadow-2xl">
      <div className="relative aspect-video w-full bg-black">
        <iframe
          src={`https://www.youtube.com/embed/${video.youtubeId}?autoplay=1&rel=0`}
          title={video.title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="w-full h-full border-0"
        />
        <div className="absolute top-2 right-2 flex items-center gap-1.5">
          <button
            onClick={() => onExpand(video)}
            title="Kattalashtirish"
            className="p-1.5 rounded-full bg-black/75 hover:bg-black text-white transition-colors cursor-pointer"
          >
            <Maximize2 className="w-4 h-4" />
          </button>
          <button
            onClick={onClose}
            title="Yopish"
            className="p-1.5 rounded-full bg-black/75 hover:bg-black text-white transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div
        onClick={() => onExpand(video)}
        className="px-3 py-2.5 flex items-center justify-between gap-2 cursor-pointer hover:bg-[#222222] transition-colors"
      >
        <div className="min-w-0">
          <p className="text-[13px] font-medium text-white truncate">{video.title}</p>
          <p className="text-[11px] text-[#aaaaaa] truncate">{video.channel}</p>
        </div>
      </div>
    </div>
  );
};

export default MiniPlayer;