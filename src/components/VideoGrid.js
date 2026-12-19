import React from 'react';
import VideoCard from './VideoCard';
import VideoSkeleton from './VideoSkeleton';

const VideoGrid = ({ videos = [], isLoading, onSelectVideo, onSelectChannel }) => {
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-4 gap-y-9 px-4 pt-2 pb-10">
        {Array.from({ length: 8 }).map((_, index) => (
          <VideoSkeleton key={index} />
        ))}
      </div>
    );
  }

  const validVideos = Array.isArray(videos) ? videos.filter((v) => v && v.id) : [];

  if (validVideos.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-zinc-400">
        <p className="text-lg font-medium">Hech qanday video topilmadi</p>
        <p className="text-sm mt-1">Boshqa kalit soʻz yoki kategoriya tanlab koʻring</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-4 gap-y-9 px-4 pt-2 pb-10">
      {validVideos.map((video) => (
        <VideoCard
          key={video.id}
          video={video}
          onSelect={onSelectVideo}
          onSelectChannel={onSelectChannel}
        />
      ))}
    </div>
  );
};

export default VideoGrid;