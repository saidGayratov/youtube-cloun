import React, { useState, useRef } from 'react';
import { CheckCircle2, MoreVertical } from 'lucide-react';

const VideoCard = ({ video, onSelect, onSelectChannel }) => {
  const [isHovered, setIsHovered] = useState(false);
  const hoverTimerRef = useRef(null);

  if (!video) return null;

  const handleMouseEnter = () => {
    hoverTimerRef.current = setTimeout(() => {
      setIsHovered(true);
    }, 750);
  };

  const handleMouseLeave = () => {
    if (hoverTimerRef.current) {
      clearTimeout(hoverTimerRef.current);
    }
    setIsHovered(false);
  };

  const handleChannelClick = (e) => {
    e.stopPropagation();
    if (onSelectChannel && video.channel) {
      onSelectChannel(video.channel);
    }
  };

  const channelInitial = video.channel ? video.channel[0] : 'Y';

  return (
    <div
      onClick={() => onSelect && onSelect(video)}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="flex flex-col gap-3 group cursor-pointer"
    >
      <div className="relative aspect-video w-full rounded-xl overflow-hidden bg-zinc-900">
        {isHovered && video.youtubeId ? (
          <iframe
            src={`https://www.youtube.com/embed/${video.youtubeId}?autoplay=1&mute=1&controls=0&modestbranding=1&rel=0`}
            title={video.title}
            allow="autoplay; encrypted-media"
            className="w-full h-full border-0 pointer-events-none scale-105"
          />
        ) : (
          <>
            <img
              src={video.thumbnail}
              alt={video.title}
              className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
            />
            {video.duration && (
              <span className="absolute bottom-2 right-2 px-1.5 py-0.5 text-[12px] font-medium bg-black/85 text-white rounded-[4px]">
                {video.duration}
              </span>
            )}
          </>
        )}
      </div>

      <div className="flex gap-3 items-start pr-1">
        <button
          type="button"
          onClick={handleChannelClick}
          className={`w-9 h-9 rounded-full bg-gradient-to-tr ${
            video.avatarColor || 'from-rose-500 to-purple-600'
          } flex items-center justify-center text-sm font-bold text-white shrink-0 mt-0.5 hover:opacity-90 transition-opacity cursor-pointer`}
        >
          {channelInitial}
        </button>

        <div className="flex-1 min-w-0">
          <h3 className="text-[16px] font-medium text-[#f1f1f1] leading-[22px] line-clamp-2 group-hover:text-white">
            {video.title}
          </h3>

          <button
            type="button"
            onClick={handleChannelClick}
            className="mt-1 flex items-center gap-1 text-[14px] text-[#aaaaaa] hover:text-white transition-colors cursor-pointer"
          >
            <span className="truncate">{video.channel}</span>
            {video.verified && (
              <CheckCircle2 className="w-3.5 h-3.5 text-[#aaaaaa] fill-[#aaaaaa] stroke-[#0f0f0f] shrink-0" />
            )}
          </button>

          <div className="text-[14px] text-[#aaaaaa] leading-[20px]">
            <span>{video.views}</span>
            <span className="mx-1">•</span>
            <span>{video.timestamp}</span>
          </div>
        </div>

        <button
          type="button"
          onClick={(e) => e.stopPropagation()}
          className="p-1.5 -mr-2 rounded-full opacity-0 group-hover:opacity-100 hover:bg-[#272727] text-white transition-opacity cursor-pointer"
        >
          <MoreVertical className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};

export default VideoCard;