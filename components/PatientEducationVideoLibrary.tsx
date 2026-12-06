import React, { useState, useEffect } from 'react';
import {
  Play,
  ExternalLink,
  Clock,
  ShieldAlert,
  Search,
  Video,
  CheckCircle2,
  ChevronRight,
  Lock,
  RotateCcw,
  Calendar,
  X
} from 'lucide-react';
import {
  PATIENT_EDUCATION_VIDEOS,
  VIDEO_CATEGORIES,
  PATIENT_VIDEO_MEDICAL_DISCLAIMER,
  PatientEducationVideo,
  VideoCategory
} from '../patientEducationVideosData';

const CONSENT_STORAGE_KEY = 'shankar_youtube_media_consent';

type ConsentStatus = 'unset' | 'granted' | 'rejected';

/**
 * Reads any stored third-party media or cookie consent preference without overriding rejected state.
 */
const readStoredMediaConsent = (): ConsentStatus => {
  if (typeof window === 'undefined') return 'unset';
  try {
    const globalCookieConsent =
      window.localStorage.getItem('cookie_consent') ||
      window.localStorage.getItem('cookieConsent') ||
      window.sessionStorage.getItem('cookie_consent');
    if (globalCookieConsent) {
      const lower = globalCookieConsent.toLowerCase();
      if (lower === 'rejected' || lower === 'declined' || lower === 'false' || lower === 'necessary_only') {
        return 'rejected';
      }
    }

    const stored =
      window.sessionStorage.getItem(CONSENT_STORAGE_KEY) ||
      window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (stored === 'rejected') return 'rejected';
    if (stored === 'granted') return 'granted';
  } catch {
    // Ignore storage access errors in restricted browsing modes
  }
  return 'unset';
};

const writeStoredMediaConsent = (status: ConsentStatus) => {
  if (typeof window === 'undefined') return;
  try {
    window.sessionStorage.setItem(CONSENT_STORAGE_KEY, status);
    window.localStorage.setItem(CONSENT_STORAGE_KEY, status);
  } catch {
    // Ignore storage access errors
  }
};

export interface PatientEducationVideoLibraryProps {
  mode?: 'full' | 'embedded' | 'callout';
  initialCategory?: 'All' | VideoCategory;
  externalSearchQuery?: string;
  onNavigate?: (href: string) => void;
  onBook?: () => void;
}

export const PatientEducationVideoLibrary: React.FC<PatientEducationVideoLibraryProps> = ({
  mode = 'full',
  initialCategory = 'All',
  externalSearchQuery = '',
  onNavigate,
  onBook
}) => {
  const [selectedCategory, setSelectedCategory] = useState<'All' | VideoCategory>(initialCategory);
  const [searchQuery, setSearchQuery] = useState('');
  const [consentStatus, setConsentStatus] = useState<ConsentStatus>(() => readStoredMediaConsent());
  const [freshConsentChecked, setFreshConsentChecked] = useState(false);
  // Track which specific video IDs the user has explicitly clicked to load in the current view
  const [loadedVideoIds, setLoadedVideoIds] = useState<Record<string, boolean>>({});

  useEffect(() => {
    setConsentStatus(readStoredMediaConsent());
  }, []);

  const handleInternalNav = (href: string, e: React.MouseEvent) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate(href);
    }
  };

  const handleLoadVideo = (videoId: string) => {
    // If third-party media was previously rejected, require explicit fresh consent confirmation first
    if (consentStatus === 'rejected' && !freshConsentChecked) {
      return;
    }
    writeStoredMediaConsent('granted');
    setConsentStatus('granted');
    setLoadedVideoIds((prev) => ({ ...prev, [videoId]: true }));
  };

  const handleWithdrawConsent = () => {
    writeStoredMediaConsent('rejected');
    setConsentStatus('rejected');
    setFreshConsentChecked(false);
    setLoadedVideoIds({});
  };

  const effectiveQuery = (externalSearchQuery || searchQuery).toLowerCase().trim();

  const filteredVideos = PATIENT_EDUCATION_VIDEOS.filter((video) => {
    const matchesCategory = selectedCategory === 'All' || video.category === selectedCategory;
    const matchesSearch =
      !effectiveQuery ||
      video.title.toLowerCase().includes(effectiveQuery) ||
      video.description.toLowerCase().includes(effectiveQuery) ||
      video.category.toLowerCase().includes(effectiveQuery) ||
      video.keyTopics.some((t) => t.toLowerCase().includes(effectiveQuery));
    return matchesCategory && matchesSearch;
  });

  const renderVideoCard = (video: PatientEducationVideo) => {
    const isPlayerLoaded = Boolean(loadedVideoIds[video.id]) && consentStatus === 'granted';
    const isRejectedAndUnconfirmed = consentStatus === 'rejected' && !freshConsentChecked;

    return (
      <article
        key={video.id}
        id={`video-${video.id}`}
        className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Left / Top: 16:9 Responsive Video Player + Privacy & Playback Controls Panel */}
          <div className="lg:col-span-7 bg-[#F8FAFC] border-b lg:border-b-0 lg:border-r border-slate-200 flex flex-col justify-between">
            <div>
              {/* 16:9 Video Frame */}
              <div className="relative aspect-video w-full overflow-hidden bg-slate-950">
                {isPlayerLoaded ? (
                  <iframe
                    src={video.iframeSrc}
                    title={video.title}
                    loading="lazy"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                    className="w-full h-full border-0"
                  />
                ) : (
                  <>
                    <img
                      src={video.localThumbnail}
                      alt={`${video.title} — ${video.presenter}`}
                      width={1280}
                      height={720}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover opacity-90"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-900/45 to-slate-900/20 flex flex-col justify-between p-3 sm:p-5">
                      {/* Top Badges */}
                      <div className="flex items-center justify-between gap-2 flex-wrap">
                        <span className="px-2.5 py-1 rounded-md bg-[#1B4965] text-white text-[10px] sm:text-[11px] font-bold uppercase tracking-wider border border-white/15 shadow-2xs">
                          {video.category} Education Video
                        </span>
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-slate-950/85 text-white text-xs font-bold border border-white/15">
                          <Clock size={12} className="text-[#E8A24C]" />
                          <span>{video.durationShort}</span>
                        </span>
                      </div>

                      {/* Centre Action Buttons */}
                      <div className="my-auto flex flex-wrap items-center justify-center gap-2.5">
                        <button
                          type="button"
                          onClick={() => handleLoadVideo(video.id)}
                          disabled={isRejectedAndUnconfirmed}
                          aria-label={`Load YouTube Video: ${video.title}`}
                          className="inline-flex items-center gap-2 bg-[#E8A24C] hover:bg-[#D99136] disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold text-xs sm:text-sm px-4 sm:px-5 py-2.5 rounded-xl shadow-lg transition-all cursor-pointer"
                        >
                          <Play size={16} className="fill-white flex-shrink-0" />
                          <span>Load YouTube Video ({video.durationShort})</span>
                        </button>

                        <a
                          href={video.youtubeUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 bg-slate-950/80 hover:bg-slate-900 text-white border border-white/30 font-bold text-xs px-3.5 py-2.5 rounded-xl transition-colors shadow-md"
                        >
                          <span>Watch on YouTube</span>
                          <ExternalLink size={13} />
                        </a>
                      </div>

                      {/* Bottom Caption Bar inside 16:9 */}
                      <div className="flex items-center justify-between text-[11px] text-slate-200 border-t border-white/15 pt-2 gap-2">
                        <span className="truncate font-semibold">{video.presenter}</span>
                        <span className="whitespace-nowrap text-slate-300 hidden sm:inline">
                          Duration: {video.duration}
                        </span>
                      </div>
                    </div>
                  </>
                )}
              </div>

              {/* Privacy & Third-Party Media Consent Notice Box (Always 100% readable below the 16:9 frame on mobile, tablet & desktop) */}
              <div className="p-4 sm:p-5 bg-white border-b border-slate-200 space-y-3">
                {consentStatus === 'rejected' && !isPlayerLoaded && (
                  <div className="bg-amber-50 border border-amber-300 rounded-xl p-3 text-xs text-amber-950 leading-relaxed">
                    <p className="font-bold text-amber-900 mb-1.5">
                      Third-Party Media Preference: Previously Declined
                    </p>
                    <label className="flex items-start gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={freshConsentChecked}
                        onChange={(e) => setFreshConsentChecked(e.target.checked)}
                        className="mt-0.5 rounded border-amber-400 text-[#1B4965] focus:ring-[#1B4965]"
                      />
                      <span>
                        I provide fresh, informed consent to load the embedded YouTube player (
                        <code className="font-semibold text-[#1B4965]">youtube-nocookie.com</code>).
                      </span>
                    </label>
                  </div>
                )}

                <div className="flex items-start gap-2.5 text-xs text-slate-600 leading-relaxed">
                  <Lock size={14} className="text-[#1B4965] flex-shrink-0 mt-0.5" />
                  <p>
                    <strong className="text-slate-900">Privacy-Enhanced Video Playback:</strong> No thumbnails,
                    scripts, or resources are loaded from YouTube until you click{' '}
                    <strong className="text-slate-800">Load YouTube Video</strong>. Loading the embedded player
                    connects to <code className="text-[#1B4965] font-semibold">youtube-nocookie.com</code> with
                    autoplay disabled, which may process device/IP information or set cookies in accordance with
                    Google&rsquo;s privacy policy.
                  </p>
                </div>
              </div>
            </div>

            {/* Bottom Presenter & External Link Bar */}
            <div className="p-4 sm:px-5 bg-[#F8FAFC] flex flex-wrap items-center justify-between gap-3 text-xs">
              <div className="flex items-center gap-2 text-slate-700">
                <Video size={15} className="text-[#1B4965] flex-shrink-0" />
                <span className="font-bold text-slate-900">{video.presenter}</span>
              </div>
              <div className="flex items-center gap-3 flex-wrap">
                {isPlayerLoaded && (
                  <button
                    type="button"
                    onClick={handleWithdrawConsent}
                    className="inline-flex items-center gap-1 text-xs font-bold text-amber-800 bg-amber-50 hover:bg-amber-100 border border-amber-300 px-2.5 py-1 rounded-lg transition-colors cursor-pointer"
                  >
                    <RotateCcw size={12} />
                    <span>Withdraw YouTube Consent / Hide Player</span>
                  </button>
                )}
                <a
                  href={video.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#1B4965] hover:underline"
                >
                  <span>Watch on YouTube ({video.durationShort})</span>
                  <ExternalLink size={12} />
                </a>
              </div>
            </div>
          </div>

          {/* Right / Bottom: Clinical Summary, Key Topics & Internal Links */}
          <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between space-y-5">
            <div className="space-y-3.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[11px] font-bold uppercase tracking-wider bg-[#EAF1F6] text-[#1B4965] px-2.5 py-0.5 rounded border border-slate-200">
                  {video.category} Guide
                </span>
                <span className="text-xs text-slate-500 font-semibold flex items-center gap-1">
                  <Clock size={12} className="text-[#1B4965]" /> {video.duration}
                </span>
              </div>

              <h3 className="text-xl sm:text-2xl font-black text-slate-900 leading-snug">
                {video.title}
              </h3>

              <p className="text-xs font-bold text-[#1B4965]">
                Presented by {video.presenter} (GMC: 6038414)
              </p>

              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {video.description}
              </p>

              <div className="bg-[#F8FAFC] p-4 rounded-xl border border-slate-200/80 space-y-2">
                <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-800">
                  Key Clinical Topics Covered:
                </h4>
                <ul className="space-y-1.5 text-xs text-slate-600 leading-relaxed">
                  {video.keyTopics.map((topic, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle2 size={13} className="text-[#1B4965] flex-shrink-0 mt-0.5" />
                      <span>{topic}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 space-y-3">
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                Related Clinical Guides &amp; Procedures:
              </p>
              <div className="flex flex-wrap gap-2">
                {video.relatedLinks.map((link, idx) => (
                  <a
                    key={idx}
                    href={link.href}
                    onClick={(e) => handleInternalNav(link.href, e)}
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#1B4965] bg-[#F8FAFC] hover:bg-[#EAF1F6] border border-slate-200 px-3 py-1.5 rounded-lg transition-colors"
                  >
                    <span>{link.title}</span>
                    <ChevronRight size={12} />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </article>
    );
  };

  if (mode === 'callout') {
    const hipVideos = PATIENT_EDUCATION_VIDEOS.filter((v) => v.category === 'Hip');
    return (
      <section
        id="patient-education-video"
        className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-xs space-y-5"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
          <div>
            <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-[#1B4965] bg-[#EAF1F6] px-2.5 py-0.5 rounded mb-1.5">
              Consultant Patient Education Video
            </span>
            <h2 className="text-xl sm:text-2xl font-black text-slate-900">
              Watch: Early Hip Osteoarthritis &amp; Avascular Necrosis (AVN)
            </h2>
          </div>
          <a
            href="/patient-education-videos"
            onClick={(e) => handleInternalNav('/patient-education-videos', e)}
            className="inline-flex items-center gap-1 text-xs font-bold text-[#1B4965] hover:underline whitespace-nowrap"
          >
            <span>View Full Video Library</span>
            <ChevronRight size={14} />
          </a>
        </div>

        <div className="space-y-6">{hipVideos.map(renderVideoCard)}</div>

        <div className="p-3.5 bg-[#FFFBEB] rounded-xl border border-[#FDE68A] flex items-start gap-2.5 text-xs text-amber-900 leading-relaxed">
          <ShieldAlert size={16} className="text-amber-700 flex-shrink-0 mt-0.5" />
          <p>
            <strong>Medical Education Disclaimer:</strong> {PATIENT_VIDEO_MEDICAL_DISCLAIMER}
          </p>
        </div>
      </section>
    );
  }

  return (
    <section id="patient-education-videos-library" className="mb-14 space-y-6">
      {/* Header & Filter Bar */}
      <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-xs space-y-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-[#1B4965] bg-[#EAF1F6] px-2.5 py-1 rounded mb-2 border border-slate-200">
              Patient Education Video Library
            </span>
            <h2 className="text-2xl font-black text-slate-900">
              Consultant Orthopaedic Patient Education Videos
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1 max-w-3xl leading-relaxed">
              Clear, consultant-led educational videos by Mr Shivakumar Shankar explaining hip and knee conditions,
              diagnostic investigations, non-surgical management, and surgical treatment options.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {mode === 'embedded' && (
              <a
                href="/patient-education-videos"
                onClick={(e) => handleInternalNav('/patient-education-videos', e)}
                className="inline-flex items-center gap-1.5 bg-[#1B4965] hover:bg-[#13364B] text-white px-4 py-2.5 rounded-lg text-xs font-bold transition-colors whitespace-nowrap"
              >
                <span>Dedicated Video Library</span>
                <ChevronRight size={14} />
              </a>
            )}
            {onBook && (
              <button
                type="button"
                onClick={onBook}
                className="inline-flex items-center gap-1.5 bg-[#E8A24C] hover:bg-[#D99136] text-white px-4 py-2.5 rounded-lg text-xs font-bold transition-colors whitespace-nowrap cursor-pointer"
              >
                <Calendar size={14} />
                <span>Book Consultation</span>
              </button>
            )}
          </div>
        </div>

        {/* Category Filter Tabs & Search Input */}
        <div className="pt-4 border-t border-slate-100 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
          <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Video Categories">
            {VIDEO_CATEGORIES.map((category) => {
              const count =
                category === 'All'
                  ? PATIENT_EDUCATION_VIDEOS.length
                  : PATIENT_EDUCATION_VIDEOS.filter((v) => v.category === category).length;
              const isSelected = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-[#1B4965] text-white shadow-2xs'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {category === 'All' ? `All Videos (${count})` : `${category} (${count})`}
                </button>
              );
            })}
          </div>

          {!externalSearchQuery && (
            <div className="relative w-full md:w-72">
              <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Search educational videos..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-8 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-900 focus:outline-none focus:bg-white focus:border-[#1B4965]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear video search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                >
                  <X size={13} />
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Video Cards List or Empty Filter State */}
      {filteredVideos.length > 0 ? (
        <div className="space-y-6">{filteredVideos.map(renderVideoCard)}</div>
      ) : (
        <div className="bg-white p-8 rounded-2xl border border-slate-200 text-center space-y-3">
          <Video size={28} className="mx-auto text-[#1B4965]" />
          <h3 className="text-base font-bold text-slate-900">
            No {selectedCategory !== 'All' ? selectedCategory : ''} videos match your current filter
          </h3>
          <p className="text-xs text-slate-600 max-w-md mx-auto leading-relaxed">
            Additional consultant educational videos for {selectedCategory !== 'All' ? selectedCategory : 'hip and knee'}{' '}
            pathways are being prepared. You can view our current hip osteoarthritis &amp; AVN video or read our
            written clinical guides below.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('All');
                setSearchQuery('');
              }}
              className="px-4 py-2 rounded-lg bg-[#1B4965] text-white text-xs font-bold hover:bg-[#13364B] transition-colors cursor-pointer"
            >
              Show All Videos ({PATIENT_EDUCATION_VIDEOS.length})
            </button>
            <a
              href="/patient-information"
              onClick={(e) => handleInternalNav('/patient-information', e)}
              className="px-4 py-2 rounded-lg bg-slate-100 text-slate-800 text-xs font-bold hover:bg-slate-200 transition-colors"
            >
              Explore Written Patient Guides &rarr;
            </a>
          </div>
        </div>
      )}

      {/* Medical Education Disclaimer */}
      <div className="p-4 bg-[#FFFBEB] rounded-xl border border-[#FDE68A] flex items-start gap-3 text-xs text-amber-900 leading-relaxed">
        <ShieldAlert size={18} className="text-amber-700 flex-shrink-0 mt-0.5" />
        <p>
          <strong>Medical Education Disclaimer:</strong> {PATIENT_VIDEO_MEDICAL_DISCLAIMER}
        </p>
      </div>
    </section>
  );
};

export default PatientEducationVideoLibrary;
