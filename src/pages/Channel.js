import React, { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import VideoGrid from '../components/VideoGrid';

const Channel = ({
  channelName,
  videos,
  onSelectVideo,
  subscribedChannels,
  onToggleSubscribe
}) => {
  const [activeTab, setActiveTab] = useState('Videolar');

  const channelVideos = videos.filter((v) => v.channel === channelName);
  const channelInfo = channelVideos[0] || {
    channel: channelName,
    verified: true,
    avatarColor: 'from-rose-500 to-purple-600',
    bannerColor: 'from-rose-600 via-purple-700 to-indigo-900',
    subscribers: '120 ming',
    description: `${channelName} rasmiy YouTube kanali.`
  };

  const isSubscribed = subscribedChannels.includes(channelName);

  return (
    <div className="pb-12">
      <div className={`h-36 sm:h-52 w-full bg-gradient-to-r ${channelInfo.bannerColor}`} />

      <div className="max-w-[1400px] mx-auto px-4 sm:px-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-6">
          <div className="flex items-center gap-5">
            <div
              className={`w-20 h-20 sm:w-28 sm:h-28 rounded-full bg-gradient-to-tr ${channelInfo.avatarColor} flex items-center justify-center text-3xl sm:text-4xl font-bold text-white shrink-0 border-4 border-[#0f0f0f]`}
            >
              {channelName[0]}
            </div>

            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl sm:text-3xl font-bold text-white">{channelName}</h1>
                {channelInfo.verified && (
                  <CheckCircle2 className="w-5 h-5 text-[#aaaaaa] fill-[#aaaaaa] stroke-[#0f0f0f]" />
                )}
              </div>

              <p className="text-sm text-[#aaaaaa] mt-1">
                @{channelName.toLowerCase().replace(/\s+/g, '')} • {channelInfo.subscribers}{' '}
                obunachi • {channelVideos.length} ta video
              </p>

              <p className="text-sm text-zinc-300 mt-2 max-w-2xl line-clamp-2">
                {channelInfo.description}
              </p>
            </div>
          </div>

          <button
            onClick={() => onToggleSubscribe(channelName)}
            className={`px-6 h-10 rounded-full text-sm font-semibold transition-colors self-start sm:self-center cursor-pointer ${
              isSubscribed
                ? 'bg-[#272727] text-white hover:bg-[#3f3f3f]'
                : 'bg-[#f1f1f1] text-[#0f0f0f] hover:bg-white'
            }`}
          >
            {isSubscribed ? 'Obuna boʻlingan' : 'Obuna boʻlish'}
          </button>
        </div>

        <div className="flex items-center gap-6 border-b border-[#272727] mb-6">
          {['Videolar', 'Kanal haqida'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`pb-3 text-sm font-medium border-b-2 transition-colors cursor-pointer ${
                activeTab === tab
                  ? 'border-white text-white'
                  : 'border-transparent text-[#aaaaaa] hover:text-white'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {activeTab === 'Videolar' ? (
        <VideoGrid
          videos={channelVideos}
          isLoading={false}
          onSelectVideo={onSelectVideo}
        />
      ) : (
        <div className="max-w-[1400px] mx-auto px-4 sm:px-8 text-zinc-300 space-y-3">
          <h3 className="text-lg font-semibold text-white">Tavsif</h3>
          <p className="leading-relaxed max-w-2xl">{channelInfo.description}</p>
          <p className="text-sm text-[#aaaaaa] pt-2">
            Jami obunachilar: {channelInfo.subscribers}
          </p>
        </div>
      )}
    </div>
  );
};

export default Channel;