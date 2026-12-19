import React, { useState, useEffect, useRef } from 'react';
import {
  ThumbsUp,
  ThumbsDown,
  Share2,
  Bookmark,
  CheckCircle2,
  RotateCcw,
  RotateCw,
  RectangleHorizontal,
  PictureInPicture2,
  Send,
  Trash2,
  Copy,
  Check,
  X,
  SlidersHorizontal
} from 'lucide-react';

const Watch = ({
  video,
  allVideos,
  onSelectVideo,
  onSelectChannel,
  onMinimize,
  savedIds,
  onToggleSave,
  subscribedChannels,
  onToggleSubscribe
}) => {
  const [liked, setLiked] = useState(false);
  const [disliked, setDisliked] = useState(false);
  const [isTheater, setIsTheater] = useState(false);
  const [isDescExpanded, setIsDescExpanded] = useState(false);
  const [showShareModal, setShowShareModal] = useState(false);
  const [copied, setCopied] = useState(false);
  const [seekBadge, setSeekBadge] = useState(null);
  const [commentText, setCommentText] = useState('');
  const [commentSort, setCommentSort] = useState('top');
  const [comments, setComments] = useState(() => {
    const saved = localStorage.getItem(`yt_comments_${video.id}`);
    if (saved) return JSON.parse(saved);
    return [
      {
        id: 1,
        author: 'Said Gayratov',
        avatarColor: 'from-rose-500 to-purple-600',
        time: '1 soat oldin',
        text: 'React va Tailwind CSS da yigʻilgan ushbu klon xuddi haqiqiy YouTube bilan bir xil chiqibdi!',
        likes: 48,
        isLiked: false
      },
      {
        id: 2,
        author: 'IT LIVE Student',
        avatarColor: 'from-blue-500 to-cyan-500',
        time: '3 soat oldin',
        text: '10 soniya oldinga va orqaga oʻtkazish tugmalari juda qulay ishlayapti.',
        likes: 19,
        isLiked: false
      }
    ];
  });

  const playerRef = useRef(null);
  const badgeTimerRef = useRef(null);

  const isSubscribed = subscribedChannels.includes(video.channel);
  const isSaved = savedIds.includes(video.id);

  useEffect(() => {
    const saved = localStorage.getItem(`yt_comments_${video.id}`);
    if (saved) {
      setComments(JSON.parse(saved));
    } else {
      setComments([
        {
          id: 1,
          author: 'Said Gayratov',
          avatarColor: 'from-rose-500 to-purple-600',
          time: '1 soat oldin',
          text: 'Ajoyib video, davomini kutib qolamiz!',
          likes: 24,
          isLiked: false
        }
      ]);
    }
    setLiked(false);
    setDisliked(false);
    setIsDescExpanded(false);
  }, [video.id]);

  useEffect(() => {
    localStorage.setItem(`yt_comments_${video.id}`, JSON.stringify(comments));
  }, [comments, video.id]);

  useEffect(() => {
    const initPlayer = () => {
      if (playerRef.current && playerRef.current.destroy) {
        playerRef.current.destroy();
      }
      playerRef.current = new window.YT.Player('yt-custom-player', {
        videoId: video.youtubeId,
        playerVars: {
          autoplay: 1,
          rel: 0,
          modestbranding: 1
        }
      });
    };

    if (window.YT && window.YT.Player) {
      initPlayer();
    } else {
      const existingScript = document.querySelector(
        'script[src="https://www.youtube.com/iframe_api"]'
      );
      if (!existingScript) {
        const tag = document.createElement('script');
        tag.src = 'https://www.youtube.com/iframe_api';
        document.body.appendChild(tag);
      }
      window.onYouTubeIframeAPIReady = initPlayer;
    }

    return () => {
      if (playerRef.current && playerRef.current.destroy) {
        playerRef.current.destroy();
      }
    };
  }, [video.youtubeId]);

  const triggerSeekBadge = (label) => {
    setSeekBadge(label);
    if (badgeTimerRef.current) clearTimeout(badgeTimerRef.current);
    badgeTimerRef.current = setTimeout(() => {
      setSeekBadge(null);
    }, 700);
  };

  const handleSeekBy = (seconds) => {
    const player = playerRef.current;
    if (player && typeof player.getCurrentTime === 'function') {
      const current = player.getCurrentTime();
      const total = player.getDuration();
      const target = Math.max(0, Math.min(total || current + seconds, current + seconds));
      player.seekTo(target, true);
      triggerSeekBadge(seconds > 0 ? '+10 sek' : '-10 sek');
    }
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) return;
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        handleSeekBy(10);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        handleSeekBy(-10);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  });

  const handleAddComment = (e) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    const newComment = {
      id: Date.now(),
      author: 'Said Gayratov',
      avatarColor: 'from-rose-500 to-purple-600',
      time: 'Hozirgina',
      text: commentText.trim(),
      likes: 0,
      isLiked: false,
      isOwn: true
    };
    setComments([newComment, ...comments]);
    setCommentText('');
  };

  const handleToggleCommentLike = (id) => {
    setComments((prev) =>
      prev.map((c) =>
        c.id === id
          ? { ...c, isLiked: !c.isLiked, likes: c.isLiked ? c.likes - 1 : c.likes + 1 }
          : c
      )
    );
  };

  const handleDeleteComment = (id) => {
    setComments((prev) => prev.filter((c) => c.id !== id));
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(`https://youtu.be/${video.youtubeId}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const sortedComments = [...comments].sort((a, b) => {
    if (commentSort === 'top') return b.likes - a.likes;
    return b.id - a.id;
  });

  const recommendedVideos = allVideos.filter((item) => item.id !== video.id);

  return (
    <div className="max-w-[1750px] mx-auto px-4 lg:px-6 py-5">
      {isTheater && (
        <div className="mb-6">
          <div className="relative w-full aspect-video max-h-[75vh] bg-black rounded-xl overflow-hidden">
            <div id="yt-custom-player" className="w-full h-full" />
            {seekBadge && (
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                <span className="px-4 py-2 rounded-full bg-black/80 text-white text-sm font-semibold">
                  {seekBadge}
                </span>
              </div>
            )}
          </div>
        </div>
      )}

      <div className="flex flex-col lg:flex-row gap-6">
        <div className="flex-1 min-w-0">
          {!isTheater && (
            <div className="relative aspect-video w-full rounded-xl overflow-hidden bg-black">
              <div id="yt-custom-player" className="w-full h-full" />
              {seekBadge && (
                <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                  <span className="px-4 py-2 rounded-full bg-black/80 text-white text-sm font-semibold">
                    {seekBadge}
                  </span>
                </div>
              )}
            </div>
          )}

          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 bg-[#181818] border border-[#272727] rounded-xl px-3 py-2">
            <div className="flex items-center gap-2">
              <button
                onClick={() => handleSeekBy(-10)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#272727] hover:bg-[#3f3f3f] active:scale-95 text-[13px] font-medium text-white transition-all cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                <span>10 sek orqaga</span>
              </button>

              <button
                onClick={() => handleSeekBy(10)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#272727] hover:bg-[#3f3f3f] active:scale-95 text-[13px] font-medium text-white transition-all cursor-pointer"
              >
                <span>10 sek oldinga</span>
                <RotateCw className="w-4 h-4" />
              </button>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => onMinimize && onMinimize(video)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#272727] text-white hover:bg-[#3f3f3f] text-[13px] font-medium transition-colors cursor-pointer"
              >
                <PictureInPicture2 className="w-4 h-4" />
                <span>Mini-pleyer</span>
              </button>

              <button
                onClick={() => setIsTheater((prev) => !prev)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[13px] font-medium transition-colors cursor-pointer ${
                  isTheater
                    ? 'bg-[#f1f1f1] text-[#0f0f0f]'
                    : 'bg-[#272727] text-white hover:bg-[#3f3f3f]'
                }`}
              >
                <RectangleHorizontal className="w-4 h-4" />
                <span>{isTheater ? 'Oddiy rejim' : 'Kinoteatr'}</span>
              </button>
            </div>
          </div>

          <h1 className="mt-3 text-[18px] sm:text-[20px] font-bold text-white leading-snug">
            {video.title}
          </h1>

          <div className="mt-3 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <button
                onClick={() => onSelectChannel && onSelectChannel(video.channel)}
                className={`w-10 h-10 rounded-full bg-gradient-to-tr ${video.avatarColor} flex items-center justify-center text-base font-bold text-white shrink-0 cursor-pointer`}
              >
                {video.channel[0]}
              </button>

              <div className="mr-3">
                <button
                  onClick={() => onSelectChannel && onSelectChannel(video.channel)}
                  className="flex items-center gap-1 text-[16px] font-medium text-white hover:underline cursor-pointer"
                >
                  <span>{video.channel}</span>
                  {video.verified && (
                    <CheckCircle2 className="w-4 h-4 text-[#aaaaaa] fill-[#aaaaaa] stroke-[#0f0f0f]" />
                  )}
                </button>
                <p className="text-[12px] text-[#aaaaaa]">
                  {video.subscribers || '245 ming'} obunachi
                </p>
              </div>

              <button
                onClick={() => onToggleSubscribe(video.channel)}
                className={`px-4 h-9 rounded-full text-[14px] font-medium transition-colors cursor-pointer ${
                  isSubscribed
                    ? 'bg-[#272727] text-white hover:bg-[#3f3f3f]'
                    : 'bg-[#f1f1f1] text-[#0f0f0f] hover:bg-white'
                }`}
              >
                {isSubscribed ? 'Obuna boʻlingan' : 'Obuna boʻlish'}
              </button>
            </div>

            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
              <div className="flex items-center bg-[#272727] rounded-full h-9">
                <button
                  onClick={() => {
                    setLiked((prev) => !prev);
                    if (disliked) setDisliked(false);
                  }}
                  className="flex items-center gap-2 px-4 h-full rounded-l-full hover:bg-[#3f3f3f] text-[14px] font-medium transition-colors cursor-pointer"
                >
                  <ThumbsUp className={`w-4 h-4 ${liked ? 'fill-white text-white' : ''}`} />
                  <span>{liked ? '12 401' : '12 ming'}</span>
                </button>
                <div className="w-[1px] h-5 bg-zinc-600" />
                <button
                  onClick={() => {
                    setDisliked((prev) => !prev);
                    if (liked) setLiked(false);
                  }}
                  className="px-3.5 h-full rounded-r-full hover:bg-[#3f3f3f] transition-colors cursor-pointer"
                >
                  <ThumbsDown className={`w-4 h-4 ${disliked ? 'fill-white text-white' : ''}`} />
                </button>
              </div>

              <button
                onClick={() => setShowShareModal(true)}
                className="flex items-center gap-2 px-4 h-9 bg-[#272727] hover:bg-[#3f3f3f] rounded-full text-[14px] font-medium transition-colors cursor-pointer"
              >
                <Share2 className="w-4 h-4" />
                <span>Ulashish</span>
              </button>

              <button
                onClick={() => onToggleSave(video.id)}
                className={`flex items-center gap-2 px-4 h-9 rounded-full text-[14px] font-medium transition-colors cursor-pointer ${
                  isSaved
                    ? 'bg-[#f1f1f1] text-[#0f0f0f]'
                    : 'bg-[#272727] text-white hover:bg-[#3f3f3f]'
                }`}
              >
                <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-[#0f0f0f]' : ''}`} />
                <span>{isSaved ? 'Saqlangan' : 'Saqlash'}</span>
              </button>
            </div>
          </div>

          <div
            onClick={() => setIsDescExpanded((prev) => !prev)}
            className="mt-4 p-3.5 rounded-xl bg-[#272727]/80 hover:bg-[#272727] transition-colors text-[14px] cursor-pointer"
          >
            <div className="font-medium text-white mb-1">
              {video.views} • {video.timestamp} • #{video.category}
            </div>
            <p className={`text-[#f1f1f1] leading-relaxed ${isDescExpanded ? '' : 'line-clamp-2'}`}>
              {video.description ||
                `Ushbu videoda ${video.title} mavzusi boʻyicha barcha kerakli maʼlumotlar koʻrsatilgan.`}
            </p>
            <span className="inline-block mt-1 font-medium text-white">
              {isDescExpanded ? 'Kamroq koʻrsatish' : 'Yana...'}
            </span>
          </div>

          <div className="mt-6">
            <div className="flex items-center gap-6 mb-5">
              <h3 className="text-[20px] font-bold text-white">{comments.length} ta izoh</h3>
              <button
                onClick={() => setCommentSort((prev) => (prev === 'top' ? 'new' : 'top'))}
                className="flex items-center gap-2 text-[14px] font-medium text-[#f1f1f1] hover:text-white cursor-pointer"
              >
                <SlidersHorizontal className="w-4 h-4" />
                <span>{commentSort === 'top' ? 'Eng mashhurlari' : 'Eng yangilari'}</span>
              </button>
            </div>

            <form onSubmit={handleAddComment} className="flex items-start gap-3.5 mb-6">
              <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-[#ff0050] via-[#a855f7] to-[#3b82f6] p-[2px] shrink-0">
                <div className="w-full h-full rounded-full bg-[#0f0f0f] flex items-center justify-center text-sm font-bold text-white">
                  S
                </div>
              </div>

              <div className="flex-1">
                <input
                  type="text"
                  value={commentText}
                  onChange={(e) => setCommentText(e.target.value)}
                  placeholder="Izoh qoldiring..."
                  className="w-full bg-transparent border-b border-[#303030] focus:border-white pb-1.5 text-[14px] text-white placeholder-[#888888] focus:outline-none transition-colors"
                />
                {commentText.trim() && (
                  <div className="flex justify-end gap-2 mt-2.5">
                    <button
                      type="button"
                      onClick={() => setCommentText('')}
                      className="px-4 py-1.5 rounded-full text-[14px] font-medium text-white hover:bg-[#272727] transition-colors cursor-pointer"
                    >
                      Bekor qilish
                    </button>
                    <button
                      type="submit"
                      className="flex items-center gap-1.5 px-4 py-1.5 rounded-full text-[14px] font-medium bg-[#3ea6ff] text-[#0f0f0f] hover:bg-[#65b8ff] transition-colors cursor-pointer"
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>Izoh qoldirish</span>
                    </button>
                  </div>
                )}
              </div>
            </form>

            <div className="space-y-5">
              {sortedComments.map((item) => (
                <div key={item.id} className="flex items-start gap-3.5 group">
                  <div
                    className={`w-10 h-10 rounded-full bg-gradient-to-tr ${item.avatarColor} flex items-center justify-center text-sm font-bold text-white shrink-0`}
                  >
                    {item.author[0]}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-[13px] font-medium text-white">
                        @{item.author.toLowerCase().replace(/\s+/g, '')}
                      </span>
                      <span className="text-[12px] text-[#aaaaaa]">{item.time}</span>
                    </div>

                    <p className="mt-1 text-[14px] text-[#f1f1f1] leading-relaxed">
                      {item.text}
                    </p>

                    <div className="mt-2 flex items-center gap-3">
                      <button
                        onClick={() => handleToggleCommentLike(item.id)}
                        className="flex items-center gap-1.5 text-[12px] text-[#aaaaaa] hover:text-white cursor-pointer"
                      >
                        <ThumbsUp
                          className={`w-4 h-4 ${item.isLiked ? 'fill-white text-white' : ''}`}
                        />
                        <span>{item.likes > 0 ? item.likes : ''}</span>
                      </button>

                      {item.isOwn && (
                        <button
                          onClick={() => handleDeleteComment(item.id)}
                          className="flex items-center gap-1 text-[12px] text-zinc-400 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>Oʻchirish</span>
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="w-full lg:w-[400px] shrink-0 space-y-3">
          {recommendedVideos.map((item) => (
            <div
              key={item.id}
              onClick={() => onSelectVideo(item)}
              className="flex gap-2.5 group cursor-pointer"
            >
              <div className="relative w-40 aspect-video rounded-lg overflow-hidden bg-zinc-900 shrink-0">
                <img
                  src={item.thumbnail}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <span className="absolute bottom-1 right-1 px-1 py-0.5 text-[11px] font-medium bg-black/85 text-white rounded">
                  {item.duration}
                </span>
              </div>

              <div className="flex-1 min-w-0">
                <h4 className="text-[14px] font-medium text-[#f1f1f1] leading-[20px] line-clamp-2 group-hover:text-white">
                  {item.title}
                </h4>
                <div className="mt-1 flex items-center gap-1 text-[12px] text-[#aaaaaa]">
                  <span className="truncate">{item.channel}</span>
                  {item.verified && (
                    <CheckCircle2 className="w-3 h-3 text-[#aaaaaa] fill-[#aaaaaa] stroke-[#0f0f0f] shrink-0" />
                  )}
                </div>
                <div className="text-[12px] text-[#aaaaaa]">
                  {item.views} • {item.timestamp}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {showShareModal && (
        <div
          onClick={() => setShowShareModal(false)}
          className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md bg-[#212121] border border-[#303030] rounded-2xl p-5 text-white"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Videoni ulashish</h3>
              <button
                onClick={() => setShowShareModal(false)}
                className="p-1.5 rounded-full hover:bg-[#303030] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex items-center justify-between gap-2 bg-[#121212] border border-[#303030] rounded-xl px-3 py-2">
              <span className="text-sm text-zinc-300 truncate">
                https://youtu.be/{video.youtubeId}
              </span>
              <button
                onClick={handleCopyLink}
                className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#3ea6ff] text-[#0f0f0f] text-sm font-medium hover:bg-[#65b8ff] shrink-0 cursor-pointer"
              >
                {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                <span>{copied ? 'Nusxalandi' : 'Nusxalash'}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Watch;