export type VideoCategory = 'Hip' | 'Knee' | 'Robotic Surgery' | 'Recovery';

export const VIDEO_CATEGORIES: readonly ('All' | VideoCategory)[] = [
  'All',
  'Hip',
  'Knee',
  'Robotic Surgery',
  'Recovery'
] as const;

export interface PatientEducationVideoLink {
  title: string;
  href: string;
}

export interface PatientEducationVideo {
  id: string;
  slug: string;
  /** Optional dedicated watch-page route slug for future expansion when multiple videos are added */
  watchPageSlug?: string;
  /** Optional direct video file URL (.mp4/.webm); omitted for YouTube-hosted videos so VideoObject.contentUrl is never populated with a watch page URL */
  directVideoFileUrl?: string;
  title: string;
  youtubeId: string;
  youtubeUrl: string;
  embedUrl: string;
  iframeSrc: string;
  uploadDate: string;
  duration: string;
  durationShort: string;
  isoDuration: string;
  localThumbnail: string;
  thumbnailUrl: string;
  presenter: string;
  category: VideoCategory;
  description: string;
  keyTopics: string[];
  relatedLinks: PatientEducationVideoLink[];
}

export const PATIENT_VIDEO_MEDICAL_DISCLAIMER =
  'This video is provided for general patient education only and does not replace an individual medical consultation, diagnosis, or personalised treatment plan from a qualified healthcare professional.';

export const PATIENT_EDUCATION_VIDEOS: PatientEducationVideo[] = [
  {
    id: 'early-hip-osteoarthritis-avn',
    slug: 'early-hip-osteoarthritis-avascular-necrosis-symptoms-causes-treatment',
    title: 'Early Hip Osteoarthritis & Avascular Necrosis (AVN) – Symptoms, Causes & Treatment',
    youtubeId: 'q048S6B_yWM',
    youtubeUrl: 'https://youtu.be/q048S6B_yWM',
    embedUrl: 'https://www.youtube-nocookie.com/embed/q048S6B_yWM',
    iframeSrc: 'https://www.youtube-nocookie.com/embed/q048S6B_yWM?rel=0',
    uploadDate: '2026-12-05',
    duration: '3 minutes 58 seconds',
    durationShort: '3:58',
    isoDuration: 'PT3M58S',
    localThumbnail: '/videos/early-hip-osteoarthritis-avn-thumb.jpg',
    thumbnailUrl: 'https://www.shivakumarshankar.co.uk/videos/early-hip-osteoarthritis-avn-thumb.jpg',
    presenter: 'Mr Shivakumar Shankar, Consultant Orthopaedic Surgeon',
    category: 'Hip',
    description:
      'An educational video explaining early hip osteoarthritis, avascular necrosis, symptoms, investigations, diagnosis, non-surgical management and hip replacement treatment options.',
    keyTopics: [
      'Early hip osteoarthritis vs avascular necrosis (AVN) of the femoral head',
      'Recognising groin pain, stiffness, weight-bearing discomfort, and night pain',
      'Diagnostic pathways: weight-bearing pelvic X-rays and MRI scanning',
      'Conservative and non-surgical management options',
      'When to consider total hip replacement, minimally invasive, or robotic-assisted surgery'
    ],
    relatedLinks: [
      { title: 'Total Hip Replacement', href: '/hip-replacement' },
      { title: 'MAKO Robotic Hip Replacement', href: '/robotic-hip-replacement' },
      { title: 'Minimally Invasive Hip Replacement', href: '/minimally-invasive-hip-replacement' },
      { title: 'Hip Replacement Recovery Guide', href: '/hip-replacement-recovery' },
      { title: 'Book Private Consultation', href: '/book-consultation' }
    ]
  }
];

/**
 * Generates a Schema.org VideoObject entity from the single-source video registry.
 * Strictly omits contentUrl unless a valid directVideoFileUrl is provided.
 */
export const buildVideoObjectJsonLd = (video: PatientEducationVideo, pageCanonicalUrl = 'https://www.shivakumarshankar.co.uk/patient-education-videos') => {
  const schema: Record<string, unknown> = {
    '@type': 'VideoObject',
    '@id': `https://www.shivakumarshankar.co.uk/patient-education-videos#video-${video.id}`,
    name: video.title,
    description: video.description,
    thumbnailUrl: [video.thumbnailUrl],
    uploadDate: video.uploadDate,
    duration: video.isoDuration,
    embedUrl: video.embedUrl,
    inLanguage: 'en-GB',
    isFamilyFriendly: true,
    mainEntityOfPage: {
      '@id': `${pageCanonicalUrl}#webpage`
    },
    author: {
      '@type': 'Physician',
      '@id': 'https://www.shivakumarshankar.co.uk/#physician',
      name: 'Mr Shivakumar Shankar',
      jobTitle: 'Consultant Orthopaedic Hip and Knee Surgeon',
      identifier: 'GMC 6038414',
      url: 'https://www.shivakumarshankar.co.uk/about-mr-shivakumar-shankar'
    },
    publisher: {
      '@id': 'https://www.shivakumarshankar.co.uk/#physician'
    }
  };

  if (video.directVideoFileUrl) {
    schema.contentUrl = video.directVideoFileUrl;
  }

  return schema;
};

/**
 * Renders pre-rendered static HTML for the Patient Education Video Library from the single-source registry.
 * Used by scripts/generate-static-pages.js so static HTML and React rendering share 100% identical metadata.
 * Static HTML uses only the locally hosted thumbnail asset and makes zero third-party YouTube requests.
 */
export const renderStaticVideoLibraryHtml = (
  mode: 'full' | 'embedded' | 'callout' = 'full'
): string => {
  const videoCardsHtml = PATIENT_EDUCATION_VIDEOS.map(
    (video) => `
      <article id="video-${video.id}" class="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
        <div class="grid grid-cols-1 lg:grid-cols-12">
          <div class="lg:col-span-7 bg-slate-900 relative flex flex-col justify-between">
            <div class="relative aspect-video w-full overflow-hidden bg-slate-950">
              <img
                src="${video.localThumbnail}"
                alt="${video.title} — ${video.presenter}"
                width="1280"
                height="720"
                loading="lazy"
                decoding="async"
                class="w-full h-full object-cover opacity-90"
              />
              <div class="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-900/45 to-slate-900/20 flex flex-col justify-between p-4 sm:p-6">
                <div class="flex items-center justify-between gap-2 flex-wrap">
                  <span class="px-2.5 py-1 rounded-md bg-[#1B4965] text-white text-[11px] font-bold uppercase tracking-wider border border-white/15">
                    ${video.category} Education Video
                  </span>
                  <span class="px-2.5 py-1 rounded-md bg-slate-950/85 text-white text-xs font-bold border border-white/15">
                    Duration: ${video.durationShort} (${video.duration})
                  </span>
                </div>
                <div class="my-auto py-3 text-center max-w-md mx-auto">
                  <p class="text-white font-bold text-sm sm:text-base mb-1.5">
                    Privacy-Enhanced Video Player (Click to Load)
                  </p>
                  <p class="text-slate-200 text-[11px] sm:text-xs leading-relaxed mb-3">
                    To protect your privacy, no resources are loaded from YouTube until you choose to load the player. Loading the embedded player connects to <code class="text-amber-300">youtube-nocookie.com</code>, which may process device data or set third-party cookies in accordance with Google&rsquo;s privacy policy.
                  </p>
                  <div class="flex flex-wrap items-center justify-center gap-2.5">
                    <a
                      href="${video.youtubeUrl}"
                      target="_blank"
                      rel="noopener noreferrer"
                      class="inline-flex items-center gap-2 bg-[#E8A24C] hover:bg-[#D99136] text-white font-bold text-xs px-4 py-2.5 rounded-lg shadow-sm transition-colors"
                    >
                      Watch on YouTube (${video.durationShort}) &rarr;
                    </a>
                  </div>
                </div>
                <div class="flex items-center justify-between text-[11px] text-slate-300 border-t border-white/15 pt-2.5 flex-wrap gap-2">
                  <span>Presenter: <strong class="text-white">${video.presenter}</strong></span>
                  <a
                    href="${video.youtubeUrl}"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="text-amber-300 hover:underline font-semibold"
                  >
                    External link: ${video.youtubeUrl} &rarr;
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div class="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between space-y-5">
            <div class="space-y-4">
              <div class="flex flex-wrap items-center gap-2">
                <span class="text-[11px] font-bold uppercase tracking-wider bg-[#EAF1F6] text-[#1B4965] px-2.5 py-1 rounded">
                  ${video.category}
                </span>
                <span class="text-xs text-slate-500 font-semibold">
                  ${video.duration}
                </span>
              </div>

              <h3 class="text-xl sm:text-2xl font-black text-slate-900 leading-snug">
                ${video.title}
              </h3>

              <p class="text-xs font-bold text-[#1B4965]">
                Presented by ${video.presenter} (GMC: 6038414)
              </p>

              <p class="text-xs sm:text-sm text-slate-600 leading-relaxed">
                ${video.description}
              </p>

              <div class="bg-slate-50 p-4 rounded-xl border border-slate-100 space-y-2">
                <h4 class="text-xs font-extrabold uppercase tracking-wider text-slate-700">
                  Key Clinical Topics Covered:
                </h4>
                <ul class="space-y-1.5 text-xs text-slate-600 leading-relaxed">
                  ${video.keyTopics.map((topic) => `<li>&bull; ${topic}</li>`).join('\n                  ')}
                </ul>
              </div>
            </div>

            <div class="pt-4 border-t border-slate-100 space-y-3">
              <p class="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                Related Clinical Guides &amp; Procedures:
              </p>
              <div class="flex flex-wrap gap-2">
                ${video.relatedLinks
                  .map(
                    (link) =>
                      `<a href="${link.href}" class="text-xs font-bold text-[#1B4965] bg-[#F8FAFC] hover:bg-[#EAF1F6] border border-slate-200 px-3 py-1.5 rounded-lg transition-colors">${link.title} &rarr;</a>`
                  )
                  .join('\n                ')}
              </div>
            </div>
          </div>
        </div>
      </article>
    `
  ).join('\n');

  if (mode === 'callout') {
    return `
      <section id="patient-education-video" class="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-xs space-y-5">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
          <div>
            <span class="inline-block text-[11px] font-bold uppercase tracking-wider text-[#1B4965] bg-[#EAF1F6] px-2.5 py-0.5 rounded mb-1.5">
              Consultant Patient Education Video
            </span>
            <h2 class="text-xl sm:text-2xl font-black text-slate-900">
              Watch: Early Hip Osteoarthritis &amp; Avascular Necrosis (AVN)
            </h2>
          </div>
          <a href="/patient-education-videos" class="text-xs font-bold text-[#1B4965] hover:underline whitespace-nowrap">
            View Full Video Library &rarr;
          </a>
        </div>
        ${videoCardsHtml}
        <div class="p-3.5 bg-[#FFFBEB] rounded-xl border border-[#FDE68A] text-xs text-amber-900 leading-relaxed">
          <strong>Medical Disclaimer:</strong> ${PATIENT_VIDEO_MEDICAL_DISCLAIMER}
        </div>
      </section>
    `;
  }

  return `
      <section id="patient-education-videos-library" class="mb-10 space-y-6">
        <div class="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-xs space-y-4">
          <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <span class="inline-block text-[11px] font-bold uppercase tracking-wider text-[#1B4965] bg-[#EAF1F6] px-2.5 py-1 rounded mb-2">
                Patient Education Video Library
              </span>
              <h2 class="text-2xl font-black text-slate-900">
                Consultant Orthopaedic Patient Education Videos
              </h2>
              <p class="text-xs sm:text-sm text-slate-600 mt-1 max-w-3xl leading-relaxed">
                Clear, consultant-led educational videos by Mr Shivakumar Shankar explaining hip and knee conditions, diagnostic investigations, non-surgical management, and surgical treatment options.
              </p>
            </div>
            ${
              mode === 'embedded'
                ? `<a href="/patient-education-videos" class="inline-flex items-center gap-1.5 bg-[#1B4965] hover:bg-[#13364B] text-white px-4 py-2.5 rounded-lg text-xs font-bold transition-colors self-start md:self-center whitespace-nowrap">Open Dedicated Video Library &rarr;</a>`
                : ''
            }
          </div>
          <div class="flex flex-wrap gap-2 pt-2 border-t border-slate-100 text-xs font-bold text-slate-600">
            <span class="px-3 py-1.5 rounded-lg bg-[#1B4965] text-white">All Videos (${PATIENT_EDUCATION_VIDEOS.length})</span>
            <span class="px-3 py-1.5 rounded-lg bg-slate-100 text-slate-700">Hip (${PATIENT_EDUCATION_VIDEOS.filter((v) => v.category === 'Hip').length})</span>
            <span class="px-3 py-1.5 rounded-lg bg-slate-100 text-slate-700">Knee (${PATIENT_EDUCATION_VIDEOS.filter((v) => v.category === 'Knee').length})</span>
            <span class="px-3 py-1.5 rounded-lg bg-slate-100 text-slate-700">Robotic Surgery (${PATIENT_EDUCATION_VIDEOS.filter((v) => v.category === 'Robotic Surgery').length})</span>
            <span class="px-3 py-1.5 rounded-lg bg-slate-100 text-slate-700">Recovery (${PATIENT_EDUCATION_VIDEOS.filter((v) => v.category === 'Recovery').length})</span>
          </div>
        </div>

        ${videoCardsHtml}

        <div class="p-4 bg-[#FFFBEB] rounded-xl border border-[#FDE68A] text-xs text-amber-900 leading-relaxed">
          <strong>Medical Education Disclaimer:</strong> ${PATIENT_VIDEO_MEDICAL_DISCLAIMER}
        </div>
      </section>
  `;
};
