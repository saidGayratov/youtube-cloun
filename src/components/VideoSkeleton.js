import React from 'react';

const VideoSkeleton = () => {
  return (
    <div className="flex flex-col gap-3 animate-pulse">
      <div className="aspect-video w-full rounded-xl bg-[#272727]" />

      <div className="flex gap-3 items-start">
        <div className="w-9 h-9 rounded-full bg-[#272727] shrink-0 mt-0.5" />

        <div className="flex-1 space-y-2.5 pt-1">
          <div className="h-4 bg-[#272727] rounded-md w-11/12" />
          <div className="h-4 bg-[#272727] rounded-md w-3/4" />
          <div className="h-3 bg-[#272727] rounded-md w-1/2 mt-2" />
        </div>
      </div>
    </div>
  );
};

export default VideoSkeleton;