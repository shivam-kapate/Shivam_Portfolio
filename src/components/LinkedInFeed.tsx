import React, { useState, useRef } from 'react';
import { 
  ThumbsUp, 
  MessageSquare, 
  Repeat2, 
  Send, 
  ExternalLink, 
  ChevronLeft, 
  ChevronRight, 
  Globe, 
  MoreHorizontal,
  Sparkles
} from 'lucide-react';
import { linkedinPosts, linkedInProfile } from '../data/linkedinPosts';
import type { LinkedInPost } from '../data/linkedinPosts';

interface Props {
  openModal: (title: string, text: string, image: string) => void;
}

export const LinkedInFeed: React.FC<Props> = ({ openModal }) => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [likedPosts, setLikedPosts] = useState<Record<string, boolean>>({});
  const [likeCounts, setLikeCounts] = useState<Record<string, number>>(() => {
    const initial: Record<string, number> = {};
    linkedinPosts.forEach((post) => {
      initial[post.id] = post.likes;
    });
    return initial;
  });
  const [expandedText, setExpandedText] = useState<Record<string, boolean>>({});

  const toggleLike = (postId: string) => {
    setLikedPosts((prev) => {
      const isLiked = !prev[postId];
      setLikeCounts((c) => ({
        ...c,
        [postId]: (c[postId] || 0) + (isLiked ? 1 : -1)
      }));
      return { ...prev, [postId]: isLiked };
    });
  };

  const toggleExpand = (postId: string) => {
    setExpandedText((prev) => ({
      ...prev,
      [postId]: !prev[postId]
    }));
  };

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const { scrollLeft, clientWidth } = scrollContainerRef.current;
      const scrollAmount = clientWidth * 0.82;
      scrollContainerRef.current.scrollTo({
        left: direction === 'left' ? scrollLeft - scrollAmount : scrollLeft + scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section className="section-container" id="timeline">
      {/* Section Title & Header with Controls */}
      <div className="linkedin-section-top">
        <div className="section-header linkedin-header-block">
          <div className="linkedin-tag-badge">
            <svg 
              className="linkedin-icon-small" 
              viewBox="0 0 24 24" 
              fill="currentColor"
            >
              <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.2V10.9H6.46M7.83 6.45a1.64 1.64 0 1 0 0 3.28 1.64 1.64 0 0 0 0-3.28Z" />
            </svg>
            <span>LinkedIn Activity</span>
          </div>
          <h2>Featured Posts & Real-Time Updates</h2>
          <p className="linkedin-section-desc">
            Direct showcase of my latest projects, hackathons, national competition wins, and technical insights.
          </p>
        </div>

        {/* Carousel Arrow Controls & Profile Direct Link */}
        <div className="linkedin-nav-controls">
          <a
            href={linkedInProfile.profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="linkedin-follow-btn"
          >
            <span>Visit LinkedIn Profile</span>
            <ExternalLink size={14} />
          </a>
          <div className="linkedin-arrows">
            <button 
              onClick={() => scroll('left')} 
              className="linkedin-arrow-btn"
              aria-label="Scroll Left"
            >
              <ChevronLeft size={20} />
            </button>
            <button 
              onClick={() => scroll('right')} 
              className="linkedin-arrow-btn"
              aria-label="Scroll Right"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>

      {/* Horizontal Scrolling LinkedIn Posts Feed */}
      <div className="linkedin-feed-wrapper">
        <div className="linkedin-scroll-track" ref={scrollContainerRef}>
          {linkedinPosts.map((post) => {
            const isLiked = !!likedPosts[post.id];
            const isExpanded = !!expandedText[post.id];
            const currentLikes = likeCounts[post.id] ?? post.likes;

            return (
              <article key={post.id} className="glass-panel linkedin-post-card">
                {/* 1. Post Header: Author Avatar, Headline & Timestamp */}
                <header className="linkedin-card-header">
                  <a 
                    href={post.author.profileUrl}
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="linkedin-avatar-link"
                  >
                    <img 
                      src={post.author.avatar} 
                      alt={post.author.name} 
                      className="linkedin-author-avatar"
                      onError={(e) => {
                        e.currentTarget.src = '/image.png';
                      }}
                    />
                    <div className="linkedin-avatar-badge" title="LinkedIn Verified">
                      <svg viewBox="0 0 24 24" fill="#0A66C2" width="14" height="14">
                        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.2V10.9H6.46M7.83 6.45a1.64 1.64 0 1 0 0 3.28 1.64 1.64 0 0 0 0-3.28Z" />
                      </svg>
                    </div>
                  </a>

                  <div className="linkedin-author-meta">
                    <div className="linkedin-author-name-row">
                      <a 
                        href={post.author.profileUrl}
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="linkedin-author-name"
                      >
                        {post.author.name}
                      </a>
                      <span className="linkedin-author-degree">• 1st</span>
                    </div>
                    <p className="linkedin-author-headline">{post.author.headline}</p>
                    <div className="linkedin-post-timestamp">
                      <span>{post.publishedAt}</span>
                      <Globe size={12} className="linkedin-globe-icon" />
                    </div>
                  </div>

                  <div className="linkedin-header-actions">
                    <button className="linkedin-dots-btn" aria-label="More options">
                      <MoreHorizontal size={18} />
                    </button>
                  </div>
                </header>

                {/* 2. Post Content Body with Hashtags */}
                <div className="linkedin-card-body">
                  <div className={`linkedin-post-text ${isExpanded ? 'expanded' : ''}`}>
                    {post.content.split('\n').map((line, idx) => (
                      <p key={idx} style={{ marginBottom: line.trim() ? '0.45rem' : '0.2rem' }}>
                        {line}
                      </p>
                    ))}
                  </div>

                  {post.content.length > 200 && (
                    <button 
                      onClick={() => toggleExpand(post.id)}
                      className="linkedin-see-more-btn"
                    >
                      {isExpanded ? 'Show less' : '...see more'}
                    </button>
                  )}

                  {/* Hashtags */}
                  {post.tags && post.tags.length > 0 && (
                    <div className="linkedin-tags-row">
                      {post.tags.map((tag, tIdx) => (
                        <span key={tIdx} className="linkedin-tag">{tag}</span>
                      ))}
                    </div>
                  )}
                </div>

                {/* 3. Media / Attached Post Image with click-to-expand */}
                {post.image && (
                  <div 
                    className="linkedin-media-container"
                    onClick={() => openModal(post.author.name + ' - Update', post.content, post.image!)}
                  >
                    <img 
                      src={post.image} 
                      alt="LinkedIn Post Media" 
                      className="linkedin-post-image"
                      loading="lazy" 
                    />
                    <div className="linkedin-media-overlay">
                      <Sparkles size={16} />
                      <span>Click to expand high-res</span>
                    </div>
                  </div>
                )}

                {/* 4. Social Engagement Counters (Likes, Comments, Reposts) */}
                <div className="linkedin-social-stats">
                  <div className="linkedin-reaction-icons">
                    <span className="reaction-badge reaction-like">👍</span>
                    <span className="reaction-badge reaction-heart">❤️</span>
                    <span className="reaction-badge reaction-celebrate">👏</span>
                    <span className="linkedin-reaction-count">{currentLikes}</span>
                  </div>
                  <div className="linkedin-comment-stats">
                    <span>{post.comments} comments</span>
                    <span>•</span>
                    <span>{post.reposts} reposts</span>
                  </div>
                </div>

                {/* 5. LinkedIn Interactive Action Buttons (Like, Comment, Repost, Send/Link) */}
                <footer className="linkedin-card-actions">
                  <button 
                    onClick={() => toggleLike(post.id)} 
                    className={`linkedin-action-btn ${isLiked ? 'liked' : ''}`}
                  >
                    <ThumbsUp size={16} />
                    <span>Like</span>
                  </button>

                  <a 
                    href={post.postUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="linkedin-action-btn"
                  >
                    <MessageSquare size={16} />
                    <span>Comment</span>
                  </a>

                  <a 
                    href={post.postUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="linkedin-action-btn"
                  >
                    <Repeat2 size={16} />
                    <span>Repost</span>
                  </a>

                  <a 
                    href={post.postUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="linkedin-action-btn linkedin-action-send"
                    title="View Original Post on LinkedIn"
                  >
                    <Send size={16} />
                    <span>Post Link</span>
                  </a>
                </footer>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
