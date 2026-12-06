import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { CLINICAL_PROCEDURES } from '../clinicalProceduresData.js';
import {
  PATIENT_EDUCATION_VIDEOS,
  buildVideoObjectJsonLd,
  renderStaticVideoLibraryHtml
} from '../patientEducationVideosData.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const distDir = path.resolve(__dirname, '../dist');

if (!fs.existsSync(distDir)) {
  console.error('Dist directory does not exist! Run vite build first.');
  process.exit(1);
}

const baseIndexHtml = fs.readFileSync(path.join(distDir, 'index.html'), 'utf8');

// Shared accessible navigation header HTML
const renderHeader = (currentPath) => `
    <header class="bg-white border-b border-slate-200 sticky top-0 z-40">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <a href="/" class="text-xl sm:text-2xl font-black text-[#1B4965] tracking-tight hover:opacity-90 transition-opacity">
            Mr Shivakumar Shankar
          </a>
          <p class="text-xs sm:text-sm font-semibold text-slate-600 mt-0.5">
            Consultant Orthopaedic Hip and Knee Surgeon &bull; London &amp; Essex
          </p>
        </div>
        <nav aria-label="Main Navigation" class="overflow-x-auto pb-1 md:pb-0">
          <ul class="flex items-center gap-2 sm:gap-4 text-xs font-bold uppercase tracking-wider text-slate-700 whitespace-nowrap">
            <li><a href="/" class="px-2.5 py-1.5 rounded hover:text-[#1B4965] hover:bg-slate-100 transition-colors ${currentPath === '' ? 'text-[#1B4965] font-extrabold bg-[#EAF1F6]' : ''}">Home</a></li>
            <li><a href="/about-mr-shivakumar-shankar" class="px-2.5 py-1.5 rounded hover:text-[#1B4965] hover:bg-slate-100 transition-colors ${currentPath.includes('about') ? 'text-[#1B4965] font-extrabold bg-[#EAF1F6]' : ''}">About Mr Shankar</a></li>
            <li><a href="/hip-replacement" class="px-2.5 py-1.5 rounded hover:text-[#1B4965] hover:bg-slate-100 transition-colors ${currentPath.includes('hip') ? 'text-[#1B4965] font-extrabold bg-[#EAF1F6]' : ''}">Hip Surgery</a></li>
            <li><a href="/knee-replacement" class="px-2.5 py-1.5 rounded hover:text-[#1B4965] hover:bg-slate-100 transition-colors ${currentPath.includes('knee') || currentPath.includes('prp') ? 'text-[#1B4965] font-extrabold bg-[#EAF1F6]' : ''}">Knee Surgery</a></li>
            <li><a href="/robotic-computer-assisted-surgery" class="px-2.5 py-1.5 rounded hover:text-[#1B4965] hover:bg-slate-100 transition-colors ${currentPath.includes('robotic') ? 'text-[#1B4965] font-extrabold bg-[#EAF1F6]' : ''}">Robotic Tech</a></li>
            <li><a href="/patient-information" class="px-2.5 py-1.5 rounded hover:text-[#1B4965] hover:bg-slate-100 transition-colors ${currentPath.includes('patient') || currentPath.includes('recovery') ? 'text-[#1B4965] font-extrabold bg-[#EAF1F6]' : ''}">Patient Info</a></li>
            <li><a href="/hospitals-locations" class="px-2.5 py-1.5 rounded hover:text-[#1B4965] hover:bg-slate-100 transition-colors ${currentPath.includes('hospital') || currentPath.includes('surgeon') ? 'text-[#1B4965] font-extrabold bg-[#EAF1F6]' : ''}">Locations</a></li>
            <li><a href="/reviews" class="px-2.5 py-1.5 rounded hover:text-[#1B4965] hover:bg-slate-100 transition-colors ${currentPath.includes('reviews') ? 'text-[#1B4965] font-extrabold bg-[#EAF1F6]' : ''}">Reviews</a></li>
            <li><a href="/book-consultation" class="px-3 py-1.5 rounded-lg bg-[#E8A24C] hover:bg-[#D99136] text-white font-bold transition-colors">Book Consultation</a></li>
          </ul>
        </nav>
      </div>
    </header>
`;

// Shared accessible footer HTML with canonical links and practice info
const renderFooter = () => `
    <footer class="bg-gradient-to-b from-slate-100 via-[#F8FAFC] to-white text-slate-700 py-16 text-sm border-t border-slate-200 mt-16">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-10">
        <div class="space-y-4">
          <h4 class="font-extrabold text-slate-900 text-base">Mr Shivakumar Shankar</h4>
          <p class="text-xs text-slate-600 leading-relaxed">
            MBBS, DHA, MRCSEd, MSc (Tr &amp; Orth), FRCSEd (Tr &amp; Orth)<br>
            PG Diploma Principles of Computer-Assisted &amp; Robotic Arthroplasty<br>
            Consultant Orthopaedic Hip and Knee Surgeon &bull; London &amp; Essex<br>
            NHS Clinical Lead, Barking, Havering &amp; Redbridge University Hospitals NHS Trust<br>
            GMC Number: 6038414 (Specialist Register)
          </p>
          <div class="text-xs text-slate-600">
            <strong class="text-slate-900 block mb-1">Private Practice Medical Secretary:</strong>
            Remya Rexlin &bull; 07587 765888 / 020 3523 0621<br>
            hip.knee_specialist@yahoo.com
          </div>
        </div>

        <div>
          <h4 class="text-slate-900 font-bold mb-4 uppercase tracking-wider text-xs">Quick Links</h4>
          <ul class="space-y-2 text-xs">
            <li><a href="/" class="text-slate-600 hover:text-[#1B4965] transition-colors">Home</a></li>
            <li><a href="/about-mr-shivakumar-shankar" class="text-slate-600 hover:text-[#1B4965] transition-colors">About Mr Shankar</a></li>
            <li><a href="/hip-replacement" class="text-slate-600 hover:text-[#1B4965] transition-colors">Hip Replacement Surgery</a></li>
            <li><a href="/knee-replacement" class="text-slate-600 hover:text-[#1B4965] transition-colors">Knee Replacement &amp; Arthroplasty</a></li>
            <li><a href="/robotic-computer-assisted-surgery" class="text-slate-600 hover:text-[#1B4965] transition-colors">Robotic &amp; Computer-Assisted</a></li>
            <li><a href="/knee-arthroscopy" class="text-slate-600 hover:text-[#1B4965] transition-colors">Knee Arthroscopy &amp; Keyhole</a></li>
            <li><a href="/patient-information" class="text-slate-600 hover:text-[#1B4965] transition-colors">Patient Information Guides</a></li>
            <li><a href="/media-social" class="text-slate-600 hover:text-[#1B4965] transition-colors">Media &amp; Social</a></li>
            <li><a href="/reviews" class="text-[#1B4965] font-bold hover:underline transition-colors">Patient Reviews (Doctify &amp; IWGC)</a></li>
            <li><a href="/book-consultation" class="text-[#1B4965] font-bold hover:text-[#13364B] transition-colors">Book Private Consultation</a></li>
          </ul>
        </div>

        <div>
          <h4 class="text-slate-900 font-bold mb-4 uppercase tracking-wider text-xs">Specialist Procedures</h4>
          <ul class="space-y-2 text-xs">
            <li><a href="/hip-replacement" class="text-slate-600 hover:text-[#1B4965] transition-colors">Total Hip Replacement</a></li>
            <li><a href="/robotic-hip-replacement" class="text-slate-600 hover:text-[#1B4965] transition-colors">Robotic Hip Replacement</a></li>
            <li><a href="/computer-assisted-hip-replacement" class="text-slate-600 hover:text-[#1B4965] transition-colors">Computer-Assisted Hip Replacement</a></li>
            <li><a href="/minimally-invasive-hip-replacement" class="text-slate-600 hover:text-[#1B4965] transition-colors">Minimally Invasive Hip (Rottinger)</a></li>
            <li><a href="/revision-hip-replacement" class="text-slate-600 hover:text-[#1B4965] transition-colors">Revision Hip Replacement</a></li>
            <li><a href="/knee-replacement" class="text-slate-600 hover:text-[#1B4965] transition-colors">Total Knee Replacement</a></li>
            <li><a href="/robotic-knee-replacement" class="text-slate-600 hover:text-[#1B4965] transition-colors">Robotic Mako Knee Surgery</a></li>
            <li><a href="/partial-knee-replacement" class="text-slate-600 hover:text-[#1B4965] transition-colors">Partial (Unicompartmental) Knee</a></li>
            <li><a href="/knee-arthroscopy" class="text-slate-600 hover:text-[#1B4965] transition-colors">Knee Arthroscopy &amp; Meniscal Repair</a></li>
            <li><a href="/prp-injection" class="text-slate-600 hover:text-[#1B4965] transition-colors">Platelet-Rich Plasma (PRP) Injections</a></li>
          </ul>
        </div>

        <div>
          <h4 class="text-slate-900 font-bold mb-4 uppercase tracking-wider text-xs">Hospital Locations</h4>
          <div class="space-y-3 text-xs text-slate-600">
            <div>
              <strong class="text-slate-900 block">Spire Hartswood Hospital (Private)</strong>
              Eagle Way, Great Warley, Brentwood, Essex CM13 3LE<br>
              Tel: 01277 266 766
            </div>
            <div>
              <strong class="text-slate-900 block">Nuffield Health Brentwood Hospital (Private)</strong>
              Shenfield Road, Brentwood, Essex CM15 8EH<br>
              Tel: 01277 695 695
            </div>
            <div>
              <strong class="text-slate-900 block">NHS Hospitals (BHRUT)</strong>
              Queen's Hospital (Romford) &bull; King George Hospital (Goodmayes)
            </div>
          </div>
        </div>
      </div>

      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 pt-6 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
        <p>&copy; ${new Date().getFullYear()} Mr Shivakumar Shankar. All rights reserved. London &amp; Essex Hip and Knee Practice.</p>
        <div class="flex gap-4">
          <a href="/patient-information" class="hover:underline">Patient Information</a>
          <a href="/sitemap.xml" class="hover:underline">Sitemap</a>
          <a href="/contact" class="hover:underline">Contact Practice</a>
        </div>
      </div>
    </footer>
`;

const renderPageShell = (path, badge, h1, lead, contentHtml) => `
  ${renderHeader(path)}
  <main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 font-sans text-slate-800">
    <nav aria-label="Breadcrumb" class="text-xs text-slate-500 mb-6">
      <a href="/" class="hover:underline">Home</a> &gt; <span class="font-bold text-slate-800">${h1}</span>
    </nav>
    <section class="mb-12">
      ${path === '' ? `
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div class="lg:col-span-7">
          <span class="inline-block px-3 py-1 rounded-full bg-[#EAF1F6] text-[#1B4965] text-xs font-bold uppercase tracking-wider mb-3">
            ${badge}
          </span>
          <h1 class="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight leading-tight">
            ${h1}
          </h1>
          <p class="text-base sm:text-lg text-slate-600 mt-4 leading-relaxed max-w-4xl">
            ${lead}
          </p>
        </div>
        <div class="lg:col-span-5 relative flex justify-center lg:justify-end">
          <div class="relative z-10 w-full max-w-md">
            <figure class="relative rounded-2xl overflow-hidden border border-slate-200 shadow-xl bg-white m-0 w-full max-w-md">
              <img src="/profile.jpg" alt="Mr Shivakumar Shankar, Consultant Orthopaedic Hip and Knee Surgeon in London and Essex" title="Mr Shivakumar Shankar — Consultant Orthopaedic Hip and Knee Surgeon" width="600" height="605" class="w-full h-auto object-cover object-top max-h-[520px]" loading="eager" decoding="async" fetchpriority="high" />
              <figcaption class="p-4 bg-slate-50 border-t border-slate-200">
                <p class="text-base font-bold text-slate-900 leading-snug">Mr Shivakumar Shankar</p>
                <p class="text-xs text-[#1B4965] font-semibold mt-0.5">Consultant Orthopaedic Hip &amp; Knee Surgeon</p>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>` : `
      <span class="inline-block px-3 py-1 rounded-full bg-[#EAF1F6] text-[#1B4965] text-xs font-bold uppercase tracking-wider mb-3">
        ${badge}
      </span>
      <h1 class="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight leading-tight">
        ${h1}
      </h1>
      <p class="text-base sm:text-lg text-slate-600 mt-4 leading-relaxed max-w-4xl">
        ${lead}
      </p>`}
    </section>
    ${contentHtml}
  </main>
  ${renderFooter()}
`;

// Helper for standard three-card layout
const renderCardGrid = (cards) => `
  <section class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
    ${cards.map(c => `
      <div class="p-6 bg-white rounded-2xl border border-slate-200 shadow-xs">
        <h2 class="text-lg font-bold text-slate-900 mb-2">${c.title}</h2>
        <p class="text-xs sm:text-sm text-slate-600 leading-relaxed mb-3">${c.desc}</p>
        ${c.bullets ? `<ul class="text-xs text-slate-700 space-y-1">${c.bullets.map(b => `<li>&bull; ${b}</li>`).join('')}</ul>` : ''}
      </div>
    `).join('')}
  </section>
`;

// Standard verified hospital locations for structured data
const STANDARD_HOSPITAL_LOCATIONS = [
  {
    "@type": "Hospital",
    "name": "Nuffield Health Brentwood Hospital",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Shenfield Road",
      "addressLocality": "Brentwood",
      "addressRegion": "Essex",
      "postalCode": "CM15 8EH",
      "addressCountry": "GB"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 51.6268,
      "longitude": 0.3188
    },
    "telephone": "01277 695 695",
    "url": "https://www.nuffieldhealth.com/consultants/mr-shivakumar-shankar",
    "hasMap": "https://www.google.com/maps/dir/?api=1&destination=Nuffield+Health+Brentwood+Hospital,Shenfield+Road,Brentwood,Essex,CM15+8EH"
  },
  {
    "@type": "Hospital",
    "name": "Spire Hartswood Hospital",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Eagle Way, Great Warley",
      "addressLocality": "Brentwood",
      "addressRegion": "Essex",
      "postalCode": "CM13 3LE",
      "addressCountry": "GB"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 51.5976,
      "longitude": 0.2882
    },
    "telephone": "01277 266 766",
    "url": "https://www.spirehealthcare.com/consultant-profiles/mr-shivakumar-shankar-c6038414/",
    "hasMap": "https://www.google.com/maps/dir/?api=1&destination=Spire+Hartswood+Hospital,Eagle+Way,Great+Warley,Brentwood,Essex,CM13+3LE"
  }
];

// Single authoritative Person/Physician/MedicalBusiness schema entity
const getPhysicianEntity = (locations = STANDARD_HOSPITAL_LOCATIONS) => ({
  "@type": ["Person", "Physician", "MedicalBusiness"],
  "@id": "https://www.shivakumarshankar.co.uk/#physician",
  "name": "Mr Shivakumar Shankar",
  "alternateName": [
    "Shivakumar Shankar",
    "Mr Shiva Shankar",
    "Shiva Shankar",
    "Shiv Shankar",
    "Shivakumar Shankar FRCSEd (Tr & Orth)",
    "S. Shankar Orthopaedic Surgeon"
  ],
  "legalName": "Mr Shivakumar Shankar",
  "jobTitle": "Consultant Orthopaedic Hip and Knee Surgeon",
  "medicalSpecialty": [
    "https://schema.org/Surgical",
    "https://schema.org/Musculoskeletal"
  ],
  "knowsAbout": [
    "Orthopaedic Surgery",
    "Hip Replacement Surgery",
    "Knee Replacement Surgery",
    "Robotic-Assisted Joint Replacement",
    "Computer-Assisted Joint Replacement",
    "Revision Hip Surgery",
    "Partial Knee Replacement",
    "Knee Arthroscopy",
    "Primary Hip Replacement",
    "Revision Hip Replacement",
    "MAKO Robotic Hip Replacement",
    "Computer-Assisted Hip Replacement",
    "Primary Knee Replacement",
    "MAKO Robotic Knee Replacement"
  ],
  "affiliation": [
    {
      "@type": "Hospital",
      "name": "Barking, Havering and Redbridge University Hospitals NHS Trust"
    },
    {
      "@type": "Hospital",
      "name": "Nuffield Health Brentwood Hospital",
      "url": "https://www.nuffieldhealth.com/consultants/mr-shivakumar-shankar",
      "hasMap": "https://www.google.com/maps/dir/?api=1&destination=Nuffield+Health+Brentwood+Hospital,Shenfield+Road,Brentwood,Essex,CM15+8EH",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Shenfield Road",
        "addressLocality": "Brentwood",
        "addressRegion": "Essex",
        "postalCode": "CM15 8EH",
        "addressCountry": "GB"
      }
    },
    {
      "@type": "Hospital",
      "name": "Spire Hartswood Hospital",
      "url": "https://www.spirehealthcare.com/consultant-profiles/mr-shivakumar-shankar-c6038414/",
      "hasMap": "https://www.google.com/maps/dir/?api=1&destination=Spire+Hartswood+Hospital,Eagle+Way,Great+Warley,Brentwood,Essex,CM13+3LE",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Eagle Way, Great Warley",
        "addressLocality": "Brentwood",
        "addressRegion": "Essex",
        "postalCode": "CM13 3LE",
        "addressCountry": "GB"
      }
    }
  ],
  "description": "Consultant Orthopaedic Hip and Knee Surgeon specialising in primary, complex, and revision hip and knee surgery, with specialist interests in MAKO robotic joint replacement, computer-assisted navigation, and tissue-preserving arthroplasty across London and Essex.",
  "url": "https://www.shivakumarshankar.co.uk/",
  "image": {
    "@type": "ImageObject",
    "@id": "https://www.shivakumarshankar.co.uk/profile.jpg#primaryimage",
    "name": "Mr Shivakumar Shankar, Consultant Orthopaedic Hip and Knee Surgeon in London and Essex",
    "url": "https://www.shivakumarshankar.co.uk/profile.jpg",
    "contentUrl": "https://www.shivakumarshankar.co.uk/profile.jpg",
    "caption": "Mr Shivakumar Shankar, Consultant Orthopaedic Hip and Knee Surgeon in London and Essex",
    "representativeOfPage": true,
    "width": 3009,
    "height": 3035
  },
  "telephone": "+447587765888",
  "email": "hip.knee_specialist@yahoo.com",
  "identifier": "GMC 6038414",
  "hasCredential": [
    {
      "@type": "EducationalOccupationalCredential",
      "credentialCategory": "degree",
      "name": "FRCSEd (Tr & Orth) - Fellow of the Royal College of Surgeons of Edinburgh"
    },
    {
      "@type": "EducationalOccupationalCredential",
      "credentialCategory": "degree",
      "name": "MSc (Trauma & Orthopaedics) - University College London (UCL)"
    },
    {
      "@type": "EducationalOccupationalCredential",
      "credentialCategory": "degree",
      "name": "Postgraduate Diploma in Computer and Robot-Assisted Orthopaedic Surgery"
    },
    {
      "@type": "EducationalOccupationalCredential",
      "credentialCategory": "degree",
      "name": "MBBS"
    },
    {
      "@type": "EducationalOccupationalCredential",
      "credentialCategory": "degree",
      "name": "MRCS"
    },
    {
      "@type": "EducationalOccupationalCredential",
      "credentialCategory": "degree",
      "name": "CCT - Certificate of Completion of Training in Trauma & Orthopaedics"
    }
  ],
  "sameAs": [
    "https://www.gmc-uk.org/registrants/6038414",
    "https://www.spirehealthcare.com/consultant-profiles/mr-shivakumar-shankar-c6038414/",
    "https://appointments.spirehealthcare.com/?c=C6038414",
    "https://www.nuffieldhealth.com/consultants/mr-shivakumar-shankar",
    "https://www.doctify.com/en-gb/specialist/shivakumar-shankar",
    "https://www.iwantgreatcare.org/doctors/mr-shivakumar-shankar",
    "https://finder.bupa.co.uk/Consultant/mr-shivakumar-shankar-orthopaedic-surgery-brentwood-romford",
    "https://www.linkedin.com/in/shivakumar-shankar-25758026/",
    "https://www.linkedin.com/in/shivakumar-shankar-25758026/recent-activity/all/",
    "https://x.com/ShankarHipKnee",
    "https://www.instagram.com/ShankarHipKnee",
    "https://www.tiktok.com/@ShankarHipKnee",
    "https://www.youtube.com/@ShankarHipKnee"
  ],
  "areaServed": [
    { "@type": "City", "name": "London" },
    { "@type": "AdministrativeArea", "name": "Essex" },
    { "@type": "City", "name": "Brentwood" },
    { "@type": "City", "name": "Romford" },
    { "@type": "City", "name": "Chelmsford" },
    { "@type": "AdministrativeArea", "name": "North East London" }
  ],
  "availableService": [
    {
      "@type": "MedicalProcedure",
      "name": "Total Hip Replacement",
      "description": "Primary and complex total hip arthroplasty using advanced bearing surfaces and muscle-sparing techniques."
    },
    {
      "@type": "MedicalProcedure",
      "name": "Robotic Total Hip Replacement",
      "description": "CT-guided 3D pre-operative planning and robotic arm-assisted component positioning for precision cup alignment."
    },
    {
      "@type": "MedicalProcedure",
      "name": "Computer-Assisted Hip Replacement",
      "description": "Real-time intra-operative optical navigation for accurate acetabular cup orientation and leg length restoration."
    },
    {
      "@type": "MedicalProcedure",
      "name": "Minimally Invasive Hip Replacement",
      "description": "Muscle-preserving surgical approaches designed for reduced soft tissue disruption and accelerated mobilisation."
    },
    {
      "@type": "MedicalProcedure",
      "name": "Revision Hip Replacement",
      "description": "Specialist assessment, component exchange, and reconstruction for painful, loose, worn, or unstable hip replacements."
    },
    {
      "@type": "MedicalProcedure",
      "name": "Total Knee Replacement",
      "description": "Personalised alignment and kinematic joint resurfacing for severe knee osteoarthritis."
    },
    {
      "@type": "MedicalProcedure",
      "name": "Robotic Knee Replacement",
      "description": "Mako robotic-assisted total knee replacement delivering 3D CT-guided implant positioning and balanced ligament tension."
    },
    {
      "@type": "MedicalProcedure",
      "name": "Computer-Assisted Knee Replacement",
      "description": "Real-time intra-operative optical tracking and digital navigation for accurate limb mechanical axis restoration."
    },
    {
      "@type": "MedicalProcedure",
      "name": "Partial Knee Replacement",
      "description": "Unicompartmental medial, lateral, or patellofemoral knee resurfacing preserving healthy natural joint compartments."
    },
    {
      "@type": "MedicalProcedure",
      "name": "Knee Arthroscopy & Meniscal Surgery",
      "description": "Keyhole diagnostic and therapeutic arthroscopic surgery for meniscal tears, cartilage debridement, and joint preservation."
    }
  ],
  "workLocation": locations,
  "location": locations
});

// Patient-focused FAQs for About Mr Shivakumar Shankar
const ABOUT_FAQS = [
  {
    question: "What are Mr Shankar's medical qualifications and specialist credentials?",
    answer: "Mr Shivakumar Shankar is a Consultant Orthopaedic Surgeon specialising in hip and knee surgery. He holds MBBS, DHA, MRCSEd, MSc in Trauma & Orthopaedics from University College London (UCL), and FRCSEd (Tr & Orth) from the Royal College of Surgeons of Edinburgh. He holds a specialist Postgraduate Diploma in Principles of Computer-Assisted and Robotic Orthopaedic Surgery and was awarded his Certificate of Completion of Training (CCT) in October 2016. He is fully registered on the GMC Specialist Register (GMC reference: 6038414)."
  },
  {
    question: "How much surgical experience does Mr Shankar have in joint replacement?",
    answer: "Mr Shankar has performed manual and computer-assisted hip and knee replacement surgery for approximately 9 years in consultant and senior arthroplasty practice, completing over 3,000 hip and knee replacements and more than 1,200 knee arthroscopies. Building upon this extensive conventional and computer-assisted foundation, Mr Shankar more recently adopted MAKO robotic-assisted surgery and has personally performed more than 100 MAKO robotic joint replacements—a milestone reflecting his individual surgical caseload rather than the total performed by BHRUT NHS Trust."
  },
  {
    question: "What is the difference between robotic surgery at Nuffield Brentwood and computer navigation at Spire Hartswood?",
    answer: "Mr Shankar offers distinct, advanced technologies depending on the hospital facility: At Nuffield Health Brentwood Hospital, he provides MAKO robotic-assisted total hip, total knee, and partial knee replacements utilising pre-operative 3D CT virtual planning and haptic robotic boundary protection. At Spire Hartswood Hospital in Brentwood, he provides conventional and computer-navigated hip and knee replacements using optical infra-red tracking for real-time limb alignment. Spire Hartswood does not operate a MAKO robotic system; patients specifically seeking MAKO robotic joint replacement are seen for surgery at Nuffield Health Brentwood Hospital or within his NHS practice at BHRUT."
  },
  {
    question: "What minimally invasive approaches does Mr Shankar use for hip replacement?",
    answer: "Mr Shankar has completed specialist international fellowship training in muscle-sparing hip arthroplasty. He utilises the true muscle-preserving Rottinger approach (trained at CABPS Centre, Centre Hospitalier de Haguenau, France) and the direct anterior approach (trained at Rummelsberg Hospital, Germany). These approaches work through natural inter-muscular and inter-nervous planes without detaching key abductor or posterior stabilising muscles, promoting reduced post-operative discomfort, less soft-tissue trauma, and accelerated early rehabilitation."
  },
  {
    question: "What NHS appointments and clinical leadership roles does Mr Shankar hold?",
    answer: "Mr Shankar holds a substantive NHS Consultant appointment at Barking, Havering and Redbridge University Hospitals NHS Trust (BHRUT) across Queen's Hospital in Romford (acute trauma, fracture care and outpatient clinics) and King George Hospital in Goodmayes (BHRUT's dedicated Elective Surgical Centre for planned hip and knee replacement and MAKO robotic-assisted surgery). He has served as the NHS Clinical Lead and Clinical Director for Trauma and Orthopaedics, Clinical Lead for Femur Fracture Management, Clinical Audit Lead, and Lead for Infection Control within the department. He also leads high-efficiency joint replacement throughput at the trust's Elective Surgical Hub (HULK-10 initiative)."
  },
  {
    question: "Which private hospitals does Mr Shankar consult and operate at?",
    answer: "Mr Shankar conducts private consultations and elective operating lists in Brentwood, Essex at two premier facilities: Nuffield Health Brentwood Hospital (Shenfield Road, Brentwood, CM15 8EH) and Spire Hartswood Hospital (Eagle Way, Great Warley, Brentwood, CM13 3LE). Both hospitals feature laminar-flow ultra-clean theatres, on-site MRI/CT diagnostics, dedicated inpatient physiotherapy, and private en-suite recovery rooms."
  },
  {
    question: "How can I book a private consultation, and is health insurance accepted?",
    answer: "Private appointments can be booked directly online via Spire Healthcare or Nuffield Health booking portals, or by contacting Mr Shankar's private medical secretary on 07587 765888 or 020 3523 0621 (email: hip.knee_specialist@yahoo.com). Mr Shankar is fee-assured and recognised by all major UK private medical insurers including Bupa, AXA Health, Aviva, Vitality, WPA, and Cigna. Self-funding patients are also welcomed, with transparent consultation fees (£250 initial consultation, £200 follow-up)."
  },
  {
    question: "Does Mr Shankar perform revision hip replacement surgery?",
    answer: "Yes. Having completed subspecialty fellowship training in complex joint reconstruction at the Royal National Orthopaedic Hospital (RNOH), Stanmore, Mr Shankar performs revision hip replacement surgery across both private and NHS hospital settings. Selected revision hip procedures suitable for the facilities and perioperative support available at private hospitals are undertaken by Mr Shankar at Nuffield Health Brentwood Hospital and Spire Hartswood Hospital following individual clinical assessment (including procedures for implant loosening, wear, instability or other mechanical problems). Mr Shankar also undertakes complex revision hip replacement surgery and complex hip reconstruction within his NHS hospital practice at Barking, Havering and Redbridge University Hospitals NHS Trust (BHRUT), where complex cases have access to specialist multidisciplinary assessment, complex reconstruction resources and dedicated perioperative support."
  }
];

// Helper to generate full structured schema for About ProfilePage
const generateAboutPageJsonLd = (canonicalUrl = 'https://www.shivakumarshankar.co.uk/about-mr-shivakumar-shankar') => ({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": "https://www.shivakumarshankar.co.uk/#website",
      "url": "https://www.shivakumarshankar.co.uk/",
      "name": "London and Essex Hip and Knee Surgeon",
      "description": "Official medical practice website of Mr Shivakumar Shankar, Consultant Orthopaedic Hip & Knee Surgeon.",
      "inLanguage": "en-GB",
      "publisher": {
        "@id": "https://www.shivakumarshankar.co.uk/#physician"
      }
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${canonicalUrl}#breadcrumbs`,
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://www.shivakumarshankar.co.uk/"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "About Mr Shankar",
          "item": "https://www.shivakumarshankar.co.uk/about-mr-shivakumar-shankar"
        }
      ]
    },
    getPhysicianEntity(),
    {
      "@type": "ProfilePage",
      "@id": canonicalUrl,
      "url": canonicalUrl,
      "name": "About Mr Shivakumar Shankar | Consultant Hip & Knee Surgeon",
      "description": "Biography, credentials, and surgical training of Mr Shivakumar Shankar, NHS Clinical Lead & Consultant Orthopaedic Surgeon at Spire and Nuffield Hospitals.",
      "inLanguage": "en-GB",
      "isPartOf": {
        "@id": "https://www.shivakumarshankar.co.uk/#website"
      },
      "breadcrumb": {
        "@id": `${canonicalUrl}#breadcrumbs`
      },
      "primaryImageOfPage": {
        "@id": "https://www.shivakumarshankar.co.uk/profile.jpg#primaryimage"
      },
      "mainEntity": {
        "@id": "https://www.shivakumarshankar.co.uk/#physician"
      }
    },
    {
      "@type": "FAQPage",
      "@id": `${canonicalUrl}#faqpage`,
      "mainEntity": ABOUT_FAQS.map(faq => ({
        "@type": "Question",
        "name": faq.question,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": faq.answer
        }
      }))
    }
  ]
});

// Comprehensive, well-organised professional biography for the About page
const renderAboutPageContent = () => `
      <!-- 1. HERO PROFILE & SUMMARY SECTION -->
      <section class="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-sm mb-12">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div class="lg:col-span-7 space-y-5">
            <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EAF1F6] text-[#1B4965] text-xs font-bold uppercase tracking-wider border border-slate-200">
              Consultant Orthopaedic Hip &amp; Knee Surgeon &bull; GMC 6038414
            </div>
            <h2 class="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
              Dedicated to Precision Joint Reconstruction &amp; Muscle Preservation
            </h2>
            <p class="font-serif italic text-lg sm:text-xl text-[#1B4965]">
              "Restoring your active lifestyle through technical excellence and patient-focused surgical care."
            </p>
            <p class="text-sm sm:text-base text-slate-700 leading-relaxed">
              Mr Shivakumar Shankar is a fellowship-trained Consultant Orthopaedic Surgeon specialising in hip and knee surgery, with substantive NHS practice at Barking, Havering and Redbridge University Hospitals NHS Trust (BHRUT) and private consulting practices at Spire Hartswood Hospital and Nuffield Health Brentwood Hospital in Essex.
            </p>
            <div class="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700 space-y-1.5">
              <p><strong>Primary Qualifications:</strong> MBBS (2000), DHA, MRCSEd, MSc in Trauma &amp; Orthopaedics (University College London), FRCSEd (Tr &amp; Orth).</p>
              <p><strong>Subspecialty Accreditation:</strong> Postgraduate Diploma in Principles of Computer-Assisted and Robotic Orthopaedic Surgery &bull; Certificate of Completion of Training (CCT Awarded October 2016).</p>
              <p><strong>General Medical Council:</strong> GMC Reference 6038414 &bull; Registered on the Specialist Register for Trauma and Orthopaedic Surgery.</p>
            </div>
            <div class="p-4 rounded-xl bg-amber-50 border border-amber-200/80 text-xs text-slate-700">
              <p class="font-bold text-slate-900 uppercase tracking-wider mb-1 text-[11px]">Regional Pioneer</p>
              <p>Mr Shivakumar Shankar introduced the first MAKO robotic-assisted total hip replacement at King George Hospital, Goodmayes, in 2020, and introduced MAKO robotic-assisted joint replacement to his private practice at Nuffield Health Brentwood Hospital in September 2026.</p>
            </div>
            <div class="flex flex-wrap gap-3 pt-2">
              <a href="/book-consultation" class="bg-[#E8A24C] hover:bg-[#D99136] text-white px-6 py-3 rounded-lg font-bold text-xs uppercase tracking-wider transition-all shadow-md">
                Book Private Consultation
              </a>
              <a href="#fellowships" class="bg-white hover:bg-slate-50 text-[#1B4965] border border-slate-300 px-6 py-3 rounded-lg font-bold text-xs uppercase tracking-wider transition-all shadow-2xs">
                View Surgical Fellowships
              </a>
            </div>
          </div>
          <div class="lg:col-span-5 flex flex-col items-center">
            <figure class="relative rounded-2xl overflow-hidden border border-slate-200 shadow-xl bg-white m-0 w-full max-w-sm">
              <img src="/profile.jpg" alt="Mr Shivakumar Shankar, Consultant Orthopaedic Hip and Knee Surgeon in London and Essex" title="Mr Shivakumar Shankar — Consultant Orthopaedic Hip and Knee Surgeon" width="600" height="605" class="w-full h-auto object-cover object-top max-h-[440px]" loading="eager" decoding="async" fetchpriority="high" />
              <figcaption class="p-4 bg-slate-50 border-t border-slate-200">
                <p class="text-sm font-bold text-slate-900 leading-snug">Mr Shivakumar Shankar</p>
                <p class="text-xs text-[#1B4965] font-semibold mt-0.5">Consultant Orthopaedic Hip &amp; Knee Surgeon</p>
                <p class="text-[11px] text-slate-500 mt-1">NHS Clinical Lead &bull; Spire Hartswood &bull; Nuffield Brentwood</p>
              </figcaption>
            </figure>
          </div>
        </div>

        <!-- 4 Surgical Metric Highlights -->
        <div class="grid grid-cols-2 md:grid-cols-4 gap-4 mt-10 pt-8 border-t border-slate-200">
          <div class="p-4 rounded-xl bg-slate-50 border border-slate-200 text-center">
            <p class="text-2xl sm:text-3xl font-black text-[#1B4965]">9+ Years</p>
            <p class="text-xs font-bold text-[#E8A24C] uppercase tracking-wider mt-0.5">Arthroplasty Experience</p>
            <p class="text-[11px] text-slate-600 mt-1">Extensive manual, computer-navigated and robotic joint replacement.</p>
          </div>
          <div class="p-4 rounded-xl bg-slate-50 border border-slate-200 text-center">
            <p class="text-2xl sm:text-3xl font-black text-[#1B4965]">3,000+</p>
            <p class="text-xs font-bold text-[#E8A24C] uppercase tracking-wider mt-0.5">Joint Replacements</p>
            <p class="text-[11px] text-slate-600 mt-1">High-volume primary and complex hip and knee arthroplasty.</p>
          </div>
          <div class="p-4 rounded-xl bg-slate-50 border border-slate-200 text-center">
            <p class="text-2xl sm:text-3xl font-black text-[#1B4965]">1,200+</p>
            <p class="text-xs font-bold text-[#E8A24C] uppercase tracking-wider mt-0.5">Knee Arthroscopies</p>
            <p class="text-[11px] text-slate-600 mt-1">Keyhole interventions, meniscal preservation and cartilage restoration.</p>
          </div>
          <div class="p-4 rounded-xl bg-slate-50 border border-slate-200 text-center">
            <p class="text-2xl sm:text-3xl font-black text-[#1B4965]">100+</p>
            <p class="text-xs font-bold text-[#E8A24C] uppercase tracking-wider mt-0.5">Robotic Surgeries</p>
            <p class="text-[11px] text-slate-600 mt-1">MAKO robotic joint replacements personally performed by Mr Shankar.</p>
          </div>
        </div>
      </section>

      <!-- 2. EXTENSIVE EXPERIENCE & SURGICAL INNOVATION -->
      <section class="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-sm mb-12">
        <div class="inline-flex items-center gap-2 text-[#1B4965] font-bold text-xs uppercase tracking-wider mb-3 bg-[#EAF1F6] px-3 py-1 rounded-full">
          About Mr. Shivakumar Shankar
        </div>
        <h2 class="text-xl sm:text-2xl font-bold text-slate-900 mb-4">
          Extensive Experience &amp; Surgical Innovation
        </h2>
        <div class="space-y-4 text-sm sm:text-base text-slate-700 leading-relaxed">
          <p>
            Mr. Shivakumar Shankar is a highly experienced Consultant Orthopaedic and Trauma Surgeon based in London and Essex, specialising in hip and knee surgery. Recognised for his commitment to surgical precision and patient-centred care, Mr Shankar has performed manual and computer-assisted joint replacement surgery for approximately 9 years in consultant and senior arthroplasty practice, completing over <strong>3,000 hip and knee replacements</strong> (<a href="/hip-replacement" class="font-bold text-[#1B4965] underline hover:text-[#0A192F]">explore hip replacement surgery</a> &bull; <a href="/knee-replacement" class="font-bold text-[#1B4965] underline hover:text-[#0A192F]">explore knee replacement surgery</a> &bull; <a href="/revision-hip-replacement" class="font-bold text-[#1B4965] underline hover:text-[#0A192F]">explore revision hip surgery</a>) and more than <strong>1,200 knee arthroscopies</strong> across his career.
          </p>
          <p>
            His primary focus is restoring mobility, relieving pain, and helping patients return safely to active, independent lives. He provides comprehensive care across the full spectrum of lower-limb conditions, from non-surgical management and joint preservation to complex primary and revision joint replacement.
          </p>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
            <div class="p-6 rounded-2xl bg-[#F8FAFC] border border-slate-200 flex flex-col justify-between">
              <div>
                <h3 class="text-base font-bold text-slate-900 mb-2">
                  Regional Surgical Innovation &amp; Robotic Experience
                </h3>
                <p class="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
                  Mr Shankar is one of the earliest surgeons in the region to adopt both computer-navigated and robotic-assisted techniques for hip and knee replacement. Mr Shivakumar Shankar introduced the first MAKO robotic-assisted total hip replacement at King George Hospital, Goodmayes, in 2020, and introduced MAKO robotic-assisted joint replacement to his private practice at Nuffield Health Brentwood Hospital in September 2026. Building upon his mature foundation in conventional and computer-navigated arthroplasty, he has personally performed over <strong>100 MAKO robotic joint replacements</strong> (an individual surgeon milestone rather than the total BHRUT trust volume).
                </p>
              </div>
              <div>
                <a href="/robotic-computer-assisted-surgery" class="inline-flex items-center gap-1.5 text-xs font-bold text-[#1B4965] hover:text-[#0A192F] underline underline-offset-4">
                  Explore Robotic &amp; Computer-Assisted Surgery &rarr;
                </a>
              </div>
            </div>

            <div class="p-6 rounded-2xl bg-[#F8FAFC] border border-slate-200 flex flex-col justify-between">
              <div>
                <h3 class="text-base font-bold text-slate-900 mb-2">
                  Minimally Invasive Hip Replacement Training
                </h3>
                <p class="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
                  Trained at specialist European centres in Haguenau, France and Rummelsberg, Germany, Mr Shankar offers muscle-sparing hip replacement techniques including the Rottinger anterolateral approach and the Direct Anterior Approach (DAA). Working through natural muscular intervals without detaching key stabilising tendons supports early post-operative mobilisation and rehabilitation.
                </p>
              </div>
              <div>
                <a href="/minimally-invasive-hip-replacement" class="inline-flex items-center gap-1.5 text-xs font-bold text-[#1B4965] hover:text-[#0A192F] underline underline-offset-4">
                  Explore Minimally Invasive Hip Replacement &rarr;
                </a>
              </div>
            </div>
          </div>

          <div class="p-6 rounded-2xl bg-[#EAF1F6]/60 border border-[#1B4965]/20 mt-4">
            <h3 class="text-base font-bold text-slate-900 mb-2">
              Revision Hip Replacement &mdash; Private and NHS Practice
            </h3>
            <p class="text-xs sm:text-sm text-slate-700 leading-relaxed mb-4">
              Mr Shankar undertakes suitable revision hip replacement procedures in private hospitals following individual clinical assessment and consideration of available facilities and perioperative support. Complex revision hip replacement and reconstruction requiring specialist multidisciplinary resources are undertaken within his NHS practice at BHRUT.
            </p>
            <div class="flex flex-wrap gap-4 pt-2 border-t border-slate-200/80 text-xs font-bold">
              <a href="/revision-hip-replacement" class="text-[#1B4965] hover:text-[#0A192F] underline underline-offset-4">
                Revision Hip Replacement Overview &rarr;
              </a>
              <a href="/king-george-hospital-goodmayes" class="text-[#1B4965] hover:text-[#0A192F] underline underline-offset-4">
                King George Hospital, Goodmayes (NHS Elective Hub) &rarr;
              </a>
              <a href="/queens-hospital-romford" class="text-[#1B4965] hover:text-[#0A192F] underline underline-offset-4">
                Queen's Hospital, Romford (NHS BHRUT) &rarr;
              </a>
            </div>
          </div>
        </div>
      </section>

      <!-- 3. FELLOWSHIP & SUBSPECIALIST TRAINING -->
      <section id="fellowships" class="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-sm mb-12">
        <div id="credentials">
          <div class="inline-flex items-center gap-2 text-[#1B4965] font-bold text-xs uppercase tracking-wider mb-3 bg-[#EAF1F6] px-3 py-1 rounded-full">
            World-Class Pedigree
          </div>
          <h2 class="text-xl sm:text-2xl font-bold text-slate-900 mb-3">
            Fellowship &amp; Subspecialist Training
          </h2>
          <p class="text-sm sm:text-base text-slate-700 leading-relaxed mb-6">
            Mr. Shankar completed higher surgical training in the prestigious London and North East Thames Deanery (including rotations at the Royal National Orthopaedic Hospital in Stanmore, Great Ormond Street Hospital, and the Royal London Hospital), followed by international subspecialist fellowships across the UK and Europe:
          </p>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div class="p-5 rounded-2xl bg-slate-50 border border-slate-200">
              <span class="text-[11px] font-bold text-[#1B4965] uppercase tracking-wider bg-white px-2.5 py-1 rounded border border-slate-200 inline-block mb-2">Prestige UK Arthroplasty Centre</span>
              <h3 class="text-base font-bold text-slate-900 mb-1">Lower Limb Arthroplasty Fellowship</h3>
              <p class="text-xs font-semibold text-slate-600 mb-2">Royal National Orthopaedic Hospital (RNOH), Stanmore &amp; St Albans</p>
              <p class="text-xs text-slate-700 leading-relaxed">
                Advanced fellowship focusing on primary and complex revision hip and knee arthroplasty, severe bone loss reconstruction, custom implant planning and biomechanical limb alignment under internationally eminent joint reconstruction surgeons (<a href="/revision-hip-replacement" class="font-bold underline text-[#1B4965] hover:text-[#0A192F]">learn more about revision hip replacement</a>).
              </p>
            </div>
            <div class="p-5 rounded-2xl bg-slate-50 border border-slate-200">
              <span class="text-[11px] font-bold text-[#1B4965] uppercase tracking-wider bg-white px-2.5 py-1 rounded border border-slate-200 inline-block mb-2">Diploma in Robotics &amp; Navigation</span>
              <h3 class="text-base font-bold text-slate-900 mb-1">Computer-Navigated &amp; Robotic Arthroplasty Fellowship</h3>
              <p class="text-xs font-semibold text-slate-600 mb-2">Golden Jubilee National Hospital, Glasgow, UK</p>
              <p class="text-xs text-slate-700 leading-relaxed">
                Subspecialist surgical training in computer-assisted optical navigation and robotic joint reconstruction, leading to the award of the Postgraduate Diploma in Principles of Computer-Assisted and Robotic Orthopaedic Surgery.
              </p>
            </div>
            <div class="p-5 rounded-2xl bg-slate-50 border border-slate-200">
              <span class="text-[11px] font-bold text-[#1B4965] uppercase tracking-wider bg-white px-2.5 py-1 rounded border border-slate-200 inline-block mb-2">European Soft-Tissue Sparing</span>
              <h3 class="text-base font-bold text-slate-900 mb-1">Rottinger Muscle-Sparing Hip Arthroplasty Training</h3>
              <p class="text-xs font-semibold text-slate-600 mb-2">CABPS Centre, Centre Hospitalier de Haguenau, France</p>
              <p class="text-xs text-slate-700 leading-relaxed">
                Intensive international clinical immersion in the true muscle-sparing Rottinger anterolateral approach for total hip replacement, mastering precise inter-nervous and inter-muscular exposure that leaves abductor muscles intact.
              </p>
            </div>
            <div class="p-5 rounded-2xl bg-slate-50 border border-slate-200">
              <span class="text-[11px] font-bold text-[#1B4965] uppercase tracking-wider bg-white px-2.5 py-1 rounded border border-slate-200 inline-block mb-2">Direct Anterior Hip Expertise</span>
              <h3 class="text-base font-bold text-slate-900 mb-1">International Arthroplasty Travelling Fellowship</h3>
              <p class="text-xs font-semibold text-slate-600 mb-2">Orthopaedic Department, Rummelsberg Hospital, Germany</p>
              <p class="text-xs text-slate-700 leading-relaxed">
                Specialist fellowship with Professor Wagner's renowned lower limb unit in Germany, gaining extensive experience in direct anterior approach hip arthroplasty, tissue-sparing mechanics and accelerated post-operative mobilisation.
              </p>
            </div>
            <div class="p-5 rounded-2xl bg-slate-50 border border-slate-200 md:col-span-2">
              <span class="text-[11px] font-bold text-[#1B4965] uppercase tracking-wider bg-white px-2.5 py-1 rounded border border-slate-200 inline-block mb-2">CCT Awarded 2016</span>
              <h3 class="text-base font-bold text-slate-900 mb-1">Higher Surgical Training Rotation (London Deanery)</h3>
              <p class="text-xs font-semibold text-slate-600 mb-2">North East Thames &amp; London Deanery / RNOH Rotation &bull; London &amp; Essex</p>
              <p class="text-xs text-slate-700 leading-relaxed">
                Comprehensive training through RNOH Stanmore, Great Ormond Street Hospital, The Royal London Major Trauma Centre, and regional Essex centres.
              </p>
            </div>
          </div>
        </div>
      </section>

      <!-- 4. NHS LEADERSHIP & ACADEMIC ROLES -->
      <section id="leadership" class="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-sm mb-12">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div class="lg:col-span-7 space-y-4">
            <div class="inline-flex items-center gap-2 text-[#1B4965] font-bold text-xs uppercase tracking-wider bg-[#EAF1F6] px-3 py-1 rounded-full">
              Clinical Governance
            </div>
            <h2 class="text-xl sm:text-2xl font-bold text-slate-900">
              Senior NHS Leadership Roles
            </h2>
            <p class="text-sm sm:text-base text-slate-700 leading-relaxed">
              Mr. Shankar is a senior NHS Consultant at <strong>Barking, Havering and Redbridge University Hospitals NHS Trust (BHRUT)</strong>, practising across <strong>Queen's Hospital in Romford</strong> (acute trauma, fracture care and outpatient clinics) and <strong>King George Hospital in Goodmayes</strong> (BHRUT's dedicated Elective Surgical Centre for planned hip and knee replacement and MAKO robotic-assisted surgery), where he has held several key leadership positions (including leading the high-efficiency HULK-10 elective surgical hub initiative):
            </p>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div class="p-4 rounded-xl bg-slate-50 border border-slate-200">
                <h3 class="text-sm font-bold text-slate-900 mb-1">Interim &amp; Acting Clinical Lead for Trauma and Orthopaedics</h3>
                <p class="text-xs text-slate-600 leading-relaxed">Provided clinical and strategic leadership for the orthopaedic department across Queen's and King George Hospitals (BHRUT NHS Trust).</p>
              </div>
              <div class="p-4 rounded-xl bg-slate-50 border border-slate-200">
                <h3 class="text-sm font-bold text-slate-900 mb-1">Clinical Director for Trauma and Orthopaedics</h3>
                <p class="text-xs text-slate-600 leading-relaxed">Oversaw clinical governance, surgical standards, and service transformation across one of London's busiest acute NHS trusts.</p>
              </div>
              <div class="p-4 rounded-xl bg-slate-50 border border-slate-200">
                <h3 class="text-sm font-bold text-slate-900 mb-1">Clinical Lead for Femur Fracture Management</h3>
                <p class="text-xs text-slate-600 leading-relaxed">Directed multidisciplinary fracture pathways, improving time-to-surgery and post-operative rehabilitation outcomes.</p>
              </div>
              <div class="p-4 rounded-xl bg-slate-50 border border-slate-200">
                <h3 class="text-sm font-bold text-slate-900 mb-1">Clinical Lead for Clinical Audit &amp; Elective Orthopaedics</h3>
                <p class="text-xs text-slate-600 leading-relaxed">Spearheaded high-intensity elective surgical recovery programmes (including the 'Bones R Us' and 'HULK-10' surgical hubs) to reduce patient waiting lists.</p>
              </div>
              <div class="p-4 rounded-xl bg-slate-50 border border-slate-200 sm:col-span-2">
                <h3 class="text-sm font-bold text-slate-900 mb-1">Clinical Lead for Infection Control in Trauma and Orthopaedics</h3>
                <p class="text-xs text-slate-600 leading-relaxed">Established strict theatre protocols and enhanced surgical site infection prevention standards in joint arthroplasty.</p>
              </div>
            </div>
          </div>

          <div class="lg:col-span-5 space-y-4">
            <div class="inline-flex items-center gap-2 text-[#1B4965] font-bold text-xs uppercase tracking-wider bg-[#EAF1F6] px-3 py-1 rounded-full">
              Academic Excellence
            </div>
            <h2 class="text-xl sm:text-2xl font-bold text-slate-900">
              Research &amp; Academic Interests
            </h2>
            <div class="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-4">
              <div>
                <h3 class="text-sm font-bold text-slate-900 mb-1">Journal Peer Reviewer</h3>
                <p class="text-xs text-slate-600 leading-relaxed">Serves as an invited peer reviewer for the prestigious <strong>Indian Journal of Orthopaedics</strong>, evaluating emerging global research.</p>
              </div>
              <div>
                <h3 class="text-sm font-bold text-slate-900 mb-1">Medical Student &amp; Trainee Education</h3>
                <p class="text-xs text-slate-600 leading-relaxed">Actively involved in teaching medical students from <strong>Queen Mary University of London (QMUL)</strong> and training future orthopaedic registrars.</p>
              </div>
              <div class="pt-3 border-t border-slate-200">
                <p class="text-[11px] font-bold uppercase tracking-wider text-[#1B4965] mb-2">Academic Focus Areas</p>
                <ul class="space-y-1.5 text-xs text-slate-700">
                  <li>&bull; Minimally invasive &amp; muscle-sparing arthroplasty</li>
                  <li>&bull; Computer-assisted and robotic joint surgery</li>
                  <li>&bull; Enhanced Recovery After Surgery (ERAS) protocols</li>
                  <li>&bull; Orthopaedic trauma &amp; periprosthetic fracture fixation</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- 5. PRACTICE IDENTITY & VERIFIED PLATFORMS -->
      <section class="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-sm mb-12">
        <div class="mb-8 p-6 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <p class="text-[11px] font-bold uppercase tracking-wider text-[#1B4965] mb-1">Practice Identity</p>
            <h2 class="text-lg sm:text-xl font-bold text-slate-900 mb-1">London Essex Hip and Knee Surgeon</h2>
            <p class="text-xs sm:text-sm text-slate-600 leading-relaxed">
              <strong>London Essex Hip and Knee Surgeon</strong> is the private practice brand of <strong>Mr Shivakumar Shankar</strong>, Consultant Trauma and Orthopaedic Surgeon (GMC: 6038414), serving patients across Brentwood, Romford, Shenfield, Hornchurch, Chelmsford, Essex, and North East London.
            </p>
          </div>
          <div class="px-4 py-3 rounded-xl bg-white border border-slate-200 text-xs font-bold text-[#1B4965] shrink-0">
            GMC Specialist Register: 6038414
          </div>
        </div>

        <h3 class="text-lg sm:text-xl font-bold text-slate-900 mb-2">
          Connect &amp; Verify Mr Shankar Across Official Platforms
        </h3>
        <p class="text-xs sm:text-sm text-slate-600 leading-relaxed mb-6">
          Verify credentials on the Bupa Consultant Finder or follow clinical updates and surgical innovations on LinkedIn and X:
        </p>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <a href="https://finder.bupa.co.uk/Consultant/mr-shivakumar-shankar-orthopaedic-surgery-brentwood-romford" target="_blank" rel="noopener noreferrer" class="p-4 rounded-xl bg-slate-50 border border-slate-200 hover:border-[#1B4965] transition-colors">
            <span class="text-[10px] font-bold uppercase tracking-wider text-[#0079C8] block mb-1">Bupa Fee-Assured</span>
            <span class="text-sm font-bold text-slate-900 block">Bupa Consultant Profile</span>
            <span class="text-xs text-slate-600">Recognised Bupa Orthopaedic Hip &amp; Knee Specialist.</span>
          </a>
          <a href="https://www.linkedin.com/in/shivakumar-shankar-25758026/recent-activity/all/" target="_blank" rel="noopener noreferrer" class="p-4 rounded-xl bg-slate-50 border border-slate-200 hover:border-[#1B4965] transition-colors">
            <span class="text-[10px] font-bold uppercase tracking-wider text-[#0A66C2] block mb-1">Professional Network</span>
            <span class="text-sm font-bold text-slate-900 block">LinkedIn Profile</span>
            <span class="text-xs text-slate-600">Academic background, clinical leadership at BHRUT, and robotic milestones.</span>
          </a>
          <a href="https://x.com/ShankarHipKnee" target="_blank" rel="noopener noreferrer" class="p-4 rounded-xl bg-slate-50 border border-slate-200 hover:border-[#1B4965] transition-colors">
            <span class="text-[10px] font-bold uppercase tracking-wider text-slate-700 block mb-1">@ShankarHipKnee</span>
            <span class="text-sm font-bold text-slate-900 block">Official X (Twitter)</span>
            <span class="text-xs text-slate-600">Updates on MAKO robotic surgery, HULK-10 surgical hubs, and insights.</span>
          </a>
        </div>

        <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 pt-4 border-t border-slate-200">
          <a href="https://www.gmc-uk.org/registrants/6038414" target="_blank" rel="noopener noreferrer" class="p-3 rounded-xl bg-slate-50 border border-slate-200 text-center hover:border-[#1B4965] transition-colors">
            <span class="text-[11px] font-bold text-slate-900 block">GMC Register</span>
            <span class="text-[10px] text-slate-500">6038414</span>
          </a>
          <a href="https://www.spirehealthcare.com/consultant-profiles/mr-shivakumar-shankar-c6038414/" target="_blank" rel="noopener noreferrer" class="p-3 rounded-xl bg-slate-50 border border-slate-200 text-center hover:border-[#1B4965] transition-colors">
            <span class="text-[11px] font-bold text-slate-900 block">Spire Profile</span>
            <span class="text-[10px] text-slate-500">Hartswood</span>
          </a>
          <a href="https://www.nuffieldhealth.com/consultants/mr-shivakumar-shankar" target="_blank" rel="noopener noreferrer" class="p-3 rounded-xl bg-slate-50 border border-slate-200 text-center hover:border-[#1B4965] transition-colors">
            <span class="text-[11px] font-bold text-slate-900 block">Nuffield Health</span>
            <span class="text-[10px] text-slate-500">Brentwood</span>
          </a>
          <a href="https://finder.bupa.co.uk/Consultant/mr-shivakumar-shankar-orthopaedic-surgery-brentwood-romford" target="_blank" rel="noopener noreferrer" class="p-3 rounded-xl bg-slate-50 border border-slate-200 text-center hover:border-[#1B4965] transition-colors">
            <span class="text-[11px] font-bold text-slate-900 block">Bupa Finder</span>
            <span class="text-[10px] text-slate-500">Fee-Assured</span>
          </a>
          <a href="https://www.doctify.com/en-gb/specialist/shivakumar-shankar" target="_blank" rel="noopener noreferrer" class="p-3 rounded-xl bg-slate-50 border border-slate-200 text-center hover:border-[#1B4965] transition-colors">
            <span class="text-[11px] font-bold text-slate-900 block">Doctify</span>
            <span class="text-[10px] text-slate-500">Verified Reviews</span>
          </a>
          <a href="https://www.iwantgreatcare.org/doctors/mr-shivakumar-shankar" target="_blank" rel="noopener noreferrer" class="p-3 rounded-xl bg-slate-50 border border-slate-200 text-center hover:border-[#1B4965] transition-colors">
            <span class="text-[11px] font-bold text-slate-900 block">IWGC</span>
            <span class="text-[10px] text-slate-500">Patient Feedback</span>
          </a>
        </div>
      </section>

      <!-- 6. WHY CHOOSE MR SHANKAR -->
      <section class="bg-[#1B4965] rounded-3xl p-6 sm:p-10 text-white shadow-sm mb-12">
        <p class="text-[#E8A24C] font-bold text-xs uppercase tracking-wider mb-2">Patient-Centred Excellence</p>
        <h2 class="text-xl sm:text-2xl font-bold text-white mb-6">Why Choose Mr. Shankar?</h2>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div class="bg-white/10 p-5 rounded-2xl border border-white/15">
            <h3 class="text-sm font-bold text-white mb-1.5">First Robotic Hip Surgeon in Essex &amp; NE London</h3>
            <p class="text-xs text-slate-200 leading-relaxed">The regional pioneer who introduced computer-assisted and robotic total hip replacement to the Essex and North East London region.</p>
          </div>
          <div class="bg-white/10 p-5 rounded-2xl border border-white/15">
            <h3 class="text-sm font-bold text-white mb-1.5">High-Volume Arthroplasty &amp; NJR Verified</h3>
            <p class="text-xs text-slate-200 leading-relaxed">Audited National Joint Registry activity for Hip (H) and Knee (K) joint replacements with more than 3,000 replacements performed.</p>
          </div>
          <div class="bg-white/10 p-5 rounded-2xl border border-white/15">
            <h3 class="text-sm font-bold text-white mb-1.5">Diploma in Robotic &amp; Computer-Assisted Surgery</h3>
            <p class="text-xs text-slate-200 leading-relaxed">Holds a Postgraduate Diploma in Computer and Robot-Assisted Orthopaedic Surgery with fellowship training at Golden Jubilee Hospital, Glasgow.</p>
          </div>
          <div class="bg-white/10 p-5 rounded-2xl border border-white/15">
            <h3 class="text-sm font-bold text-white mb-1.5">Dual UK Fellowships (RNOH Stanmore &amp; Golden Jubilee)</h3>
            <p class="text-xs text-slate-200 leading-relaxed">Subspecialty trained at the UK's premier orthopaedic centres in complex joint reconstruction, navigation, and revision surgery.</p>
          </div>
        </div>
      </section>

      <!-- 7. FREQUENTLY ASKED QUESTIONS -->
      <section class="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-sm mb-12">
        <h2 class="text-xl sm:text-2xl font-bold text-slate-900 mb-2">
          Frequently Asked Questions
        </h2>
        <p class="text-xs sm:text-sm text-slate-600 mb-6">
          Clear, factual answers regarding Mr Shankar's qualifications, surgical volume, hospital technology, and consultation pathways.
        </p>
        <div class="space-y-4">
          <div class="p-5 rounded-xl bg-slate-50 border border-slate-200">
            <h3 class="text-sm sm:text-base font-bold text-slate-900 mb-2">What are Mr Shankar's medical qualifications and specialist credentials?</h3>
            <p class="text-xs sm:text-sm text-slate-700 leading-relaxed">Mr Shivakumar Shankar is a Consultant Orthopaedic Surgeon specialising in hip and knee surgery. He holds MBBS, DHA, MRCSEd, MSc in Trauma &amp; Orthopaedics from University College London (UCL), and FRCSEd (Tr &amp; Orth) from the Royal College of Surgeons of Edinburgh. He holds a specialist Postgraduate Diploma in Principles of Computer-Assisted and Robotic Orthopaedic Surgery and was awarded his Certificate of Completion of Training (CCT) in October 2016. He is fully registered on the GMC Specialist Register (GMC reference: 6038414).</p>
          </div>
          <div class="p-5 rounded-xl bg-slate-50 border border-slate-200">
            <h3 class="text-sm sm:text-base font-bold text-slate-900 mb-2">How much surgical experience does Mr Shankar have in joint replacement?</h3>
            <p class="text-xs sm:text-sm text-slate-700 leading-relaxed">Mr Shankar has performed manual and computer-assisted hip and knee replacement surgery for approximately 9 years in consultant and senior arthroplasty practice, completing over 3,000 hip and knee replacements and more than 1,200 knee arthroscopies. Building upon this extensive conventional and computer-assisted foundation, Mr Shankar more recently adopted MAKO robotic-assisted surgery and has personally performed more than 100 MAKO robotic joint replacements—a milestone reflecting his individual surgical caseload rather than the total performed by BHRUT NHS Trust.</p>
          </div>
          <div class="p-5 rounded-xl bg-slate-50 border border-slate-200">
            <h3 class="text-sm sm:text-base font-bold text-slate-900 mb-2">What is the difference between robotic surgery at Nuffield Brentwood and computer navigation at Spire Hartswood?</h3>
            <p class="text-xs sm:text-sm text-slate-700 leading-relaxed">Mr Shankar offers distinct, advanced technologies depending on the hospital facility: At Nuffield Health Brentwood Hospital, he provides MAKO robotic-assisted total hip, total knee, and partial knee replacements utilising pre-operative 3D CT virtual planning and haptic robotic boundary protection. At Spire Hartswood Hospital in Brentwood, he provides conventional and computer-navigated hip and knee replacements using optical infra-red tracking for real-time limb alignment. Spire Hartswood does not operate a MAKO robotic system; patients specifically seeking MAKO robotic joint replacement are seen for surgery at Nuffield Health Brentwood Hospital or within his NHS practice at BHRUT.</p>
          </div>
          <div class="p-5 rounded-xl bg-slate-50 border border-slate-200">
            <h3 class="text-sm sm:text-base font-bold text-slate-900 mb-2">What minimally invasive approaches does Mr Shankar use for hip replacement?</h3>
            <p class="text-xs sm:text-sm text-slate-700 leading-relaxed">Mr Shankar has completed specialist international fellowship training in muscle-sparing hip arthroplasty. He utilises the true muscle-preserving Rottinger approach (trained at CABPS Centre, Centre Hospitalier de Haguenau, France) and the direct anterior approach (trained at Rummelsberg Hospital, Germany). These approaches work through natural inter-muscular and inter-nervous planes without detaching key abductor or posterior stabilising muscles, promoting reduced post-operative discomfort, less soft-tissue trauma, and accelerated early rehabilitation.</p>
          </div>
          <div class="p-5 rounded-xl bg-slate-50 border border-slate-200">
            <h3 class="text-sm sm:text-base font-bold text-slate-900 mb-2">What NHS appointments and clinical leadership roles does Mr Shankar hold?</h3>
            <p class="text-xs sm:text-sm text-slate-700 leading-relaxed">Mr Shankar holds a substantive NHS Consultant appointment at Barking, Havering and Redbridge University Hospitals NHS Trust (BHRUT) across Queen's Hospital in Romford (acute trauma, fracture care and outpatient clinics) and King George Hospital in Goodmayes (BHRUT's dedicated Elective Surgical Centre for planned hip and knee replacement and MAKO robotic-assisted surgery). He has served as the NHS Clinical Lead and Clinical Director for Trauma and Orthopaedics, Clinical Lead for Femur Fracture Management, Clinical Audit Lead, and Lead for Infection Control within the department. He also leads high-efficiency joint replacement throughput at the trust's Elective Surgical Hub (HULK-10 initiative).</p>
          </div>
          <div class="p-5 rounded-xl bg-slate-50 border border-slate-200">
            <h3 class="text-sm sm:text-base font-bold text-slate-900 mb-2">Which private hospitals does Mr Shankar consult and operate at?</h3>
            <p class="text-xs sm:text-sm text-slate-700 leading-relaxed">Mr Shankar conducts private consultations and elective operating lists in Brentwood, Essex at two premier facilities: Nuffield Health Brentwood Hospital (Shenfield Road, Brentwood, CM15 8EH) and Spire Hartswood Hospital (Eagle Way, Great Warley, Brentwood, CM13 3LE). Both hospitals feature laminar-flow ultra-clean theatres, on-site MRI/CT diagnostics, dedicated inpatient physiotherapy, and private en-suite recovery rooms.</p>
          </div>
          <div class="p-5 rounded-xl bg-slate-50 border border-slate-200">
            <h3 class="text-sm sm:text-base font-bold text-slate-900 mb-2">How can I book a private consultation, and is health insurance accepted?</h3>
            <p class="text-xs sm:text-sm text-slate-700 leading-relaxed">Private appointments can be booked directly online via Spire Healthcare or Nuffield Health booking portals, or by contacting Mr Shankar's private medical secretary on 07587 765888 or 020 3523 0621 (email: hip.knee_specialist@yahoo.com). Mr Shankar is fee-assured and recognised by all major UK private medical insurers including Bupa, AXA Health, Aviva, Vitality, WPA, and Cigna. Self-funding patients are also welcomed, with transparent consultation fees (£250 initial consultation, £200 follow-up).</p>
          </div>
          <div class="p-5 rounded-xl bg-slate-50 border border-slate-200">
            <h3 class="text-sm sm:text-base font-bold text-slate-900 mb-2">Does Mr Shankar perform revision hip replacement surgery?</h3>
            <p class="text-xs sm:text-sm text-slate-700 leading-relaxed">Yes. Having completed subspecialty fellowship training in complex joint reconstruction at the Royal National Orthopaedic Hospital (RNOH), Stanmore, Mr Shankar performs revision hip replacement surgery across both private and NHS hospital settings. Selected revision hip procedures suitable for the facilities and perioperative support available at private hospitals are undertaken by Mr Shankar at Nuffield Health Brentwood Hospital and Spire Hartswood Hospital following individual clinical assessment (including procedures for implant loosening, wear, instability or other mechanical problems). Mr Shankar also undertakes complex revision hip replacement surgery and complex hip reconstruction within his NHS hospital practice at Barking, Havering and Redbridge University Hospitals NHS Trust (BHRUT), where complex cases have access to specialist multidisciplinary assessment, complex reconstruction resources and dedicated perioperative support.</p>
          </div>
        </div>
      </section>

      <!-- 8. WHERE MR SHANKAR PRACTISES (CONCISE GATEWAY SECTION) -->
      <section class="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-sm mb-12">
        <div class="inline-flex items-center gap-2 text-[#1B4965] font-bold text-xs uppercase tracking-wider mb-3 bg-[#EAF1F6] px-3 py-1 rounded-full">
          Private &amp; NHS Practice Locations
        </div>
        <h2 class="text-xl sm:text-2xl font-bold text-slate-900 mb-4">
          Where Mr Shankar Practises
        </h2>
        <div class="space-y-4 text-sm sm:text-base text-slate-700 leading-relaxed mb-8">
          <p>
            Mr Shivakumar Shankar provides private outpatient consultations and surgery at <a href="/spire-hartswood-hospital" class="text-[#1B4965] font-semibold hover:underline">Spire Hartswood Hospital</a> and <a href="/nuffield-brentwood-hospital" class="text-[#1B4965] font-semibold hover:underline">Nuffield Health Brentwood Hospital</a> in Brentwood, Essex, and holds his substantive NHS Consultant Orthopaedic Surgeon appointment at Barking, Havering and Redbridge University Hospitals NHS Trust (<a href="/queens-hospital-romford" class="text-[#1B4965] font-semibold hover:underline">Queen's Hospital, Romford</a> and <a href="/king-george-hospital-goodmayes" class="text-[#1B4965] font-semibold hover:underline">King George Hospital, Goodmayes</a>).
          </p>
          <p>
            For private patients in Brentwood, <a href="/nuffield-brentwood-hospital" class="text-[#1B4965] font-semibold hover:underline">Nuffield Health Brentwood Hospital</a> offers Stryker MAKO robotic-assisted hip, total knee and partial knee replacement alongside conventional joint surgery, while <a href="/spire-hartswood-hospital" class="text-[#1B4965] font-semibold hover:underline">Spire Hartswood Hospital</a> offers conventional and computer-navigated hip and knee replacement and keyhole knee arthroscopy (MAKO robotic surgery is not available at Spire Hartswood).
          </p>
          <p>
            Selected <a href="/revision-hip-replacement" class="text-[#1B4965] font-semibold hover:underline">revision hip replacement</a> procedures suitable for private hospital facilities are undertaken at Nuffield Health Brentwood and Spire Hartswood following individual clinical assessment, while complex revision hip replacement and complex reconstruction are undertaken within Mr Shankar's NHS practice at BHRUT.
          </p>
          <p>
            Private appointments are available for both insured patients (Bupa, AXA Health, Aviva, Vitality, WPA and major UK insurers) and self-funding patients (initial consultation &pound;250, follow-up &pound;200).
          </p>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <a href="/hospitals-locations" class="p-4 rounded-xl bg-slate-50 border border-slate-200 hover:border-[#1B4965] transition-colors block">
            <span class="text-[10px] font-bold uppercase tracking-wider text-[#1B4965] block mb-1">Locations Hub</span>
            <span class="text-sm font-bold text-slate-900 block">View All Hospitals &amp; Locations &rarr;</span>
            <span class="text-xs text-slate-500">Compare hospital facilities, technology &amp; travel access</span>
          </a>
          <a href="/nuffield-brentwood-hospital" class="p-4 rounded-xl bg-slate-50 border border-slate-200 hover:border-[#1B4965] transition-colors block">
            <span class="text-[10px] font-bold uppercase tracking-wider text-[#1B4965] block mb-1">Private &bull; Brentwood CM15 8EH</span>
            <span class="text-sm font-bold text-slate-900 block">Nuffield Health Brentwood Hospital &rarr;</span>
            <span class="text-xs text-slate-500">MAKO robotic-assisted &amp; conventional joint replacement</span>
          </a>
          <a href="/spire-hartswood-hospital" class="p-4 rounded-xl bg-slate-50 border border-slate-200 hover:border-[#1B4965] transition-colors block">
            <span class="text-[10px] font-bold uppercase tracking-wider text-[#1B4965] block mb-1">Private &bull; Brentwood CM13 3LE</span>
            <span class="text-sm font-bold text-slate-900 block">Spire Hartswood Hospital &rarr;</span>
            <span class="text-xs text-slate-500">Computer-navigated arthroplasty &amp; knee arthroscopy</span>
          </a>
          <a href="/queens-hospital-romford" class="p-4 rounded-xl bg-slate-50 border border-slate-200 hover:border-[#1B4965] transition-colors block">
            <span class="text-[10px] font-bold uppercase tracking-wider text-[#1B4965] block mb-1">NHS &bull; Romford RM7 0AG</span>
            <span class="text-sm font-bold text-slate-900 block">Queen's Hospital Romford (BHRUT) &rarr;</span>
            <span class="text-xs text-slate-500">NHS trauma, outpatient care & complex revision hip reconstruction</span>
          </a>
          <a href="/king-george-hospital-goodmayes" class="p-4 rounded-xl bg-slate-50 border border-slate-200 hover:border-[#1B4965] transition-colors block">
            <span class="text-[10px] font-bold uppercase tracking-wider text-[#1B4965] block mb-1">NHS &bull; Goodmayes IG3 8YB</span>
            <span class="text-sm font-bold text-slate-900 block">King George Hospital Goodmayes &rarr;</span>
            <span class="text-xs text-slate-500">BHRUT Elective Surgical Hub &amp; orthopaedic services</span>
          </a>
          <a href="/book-consultation" class="p-4 rounded-xl bg-[#E8A24C] hover:bg-[#D99136] text-white transition-colors block">
            <span class="text-[10px] font-bold uppercase tracking-wider text-white/90 block mb-1">Appointments</span>
            <span class="text-sm font-bold text-white block">Book a Consultation &rarr;</span>
            <span class="text-xs text-white/90">Arrange a private appointment in Brentwood, Essex</span>
          </a>
        </div>
      </section>
`;

// Helper to generate full structured schema for clinical procedures
const generateProcedureJsonLd = ({
  path: pagePath,
  title,
  description,
  canonical,
  data,
  procedureName,
  bodyLocation,
  howPerformed,
  breadcrumbs = [],
  extraGraphEntities = []
}) => {
  const breadcrumbElements = [
    { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.shivakumarshankar.co.uk/" }
  ];
  breadcrumbs.forEach((b, idx) => {
    breadcrumbElements.push({
      "@type": "ListItem",
      "position": idx + 2,
      "name": b.name,
      "item": b.href.startsWith('http') ? b.href : `https://www.shivakumarshankar.co.uk${b.href}`
    });
  });
  breadcrumbElements.push({
    "@type": "ListItem",
    "position": breadcrumbs.length + 2,
    "name": data.badge,
    "item": canonical
  });

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": "https://www.shivakumarshankar.co.uk/#website",
        "url": "https://www.shivakumarshankar.co.uk/",
        "name": "London and Essex Hip and Knee Surgeon",
        "description": "Official medical practice website of Mr Shivakumar Shankar, Consultant Orthopaedic Hip & Knee Surgeon.",
        "inLanguage": "en-GB",
        "publisher": {
          "@id": "https://www.shivakumarshankar.co.uk/#physician"
        }
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${canonical}#breadcrumbs`,
        "itemListElement": breadcrumbElements
      },
      getPhysicianEntity(STANDARD_HOSPITAL_LOCATIONS),
      {
        "@type": "SurgicalProcedure",
        "@id": `${canonical}#procedure`,
        "name": procedureName,
        "bodyLocation": bodyLocation,
        "description": data.leadParagraph,
        "howPerformed": howPerformed
      },
      {
        "@type": "MedicalWebPage",
        "@id": `${canonical}#webpage`,
        "url": canonical,
        "name": title,
        "description": description,
        "inLanguage": "en-GB",
        "isPartOf": {
          "@id": "https://www.shivakumarshankar.co.uk/#website"
        },
        "author": {
          "@id": "https://www.shivakumarshankar.co.uk/#physician"
        },
        "about": [
          { "@id": `${canonical}#procedure` },
          { "@id": "https://www.shivakumarshankar.co.uk/#physician" }
        ],
        "mainEntity": {
          "@id": `${canonical}#procedure`
        },
        "primaryImageOfPage": {
          "@id": "https://www.shivakumarshankar.co.uk/profile.jpg#primaryimage"
        },
        "breadcrumb": {
          "@id": `${canonical}#breadcrumbs`
        }
      },
      {
        "@type": "FAQPage",
        "@id": `${canonical}#faqpage`,
        "mainEntity": data.faqs.map(faq => ({
          "@type": "Question",
          "name": faq.question,
          "acceptedAnswer": {
            "@type": "Answer",
            "text": faq.answer
          }
        }))
      },
      ...extraGraphEntities
    ]
  };
};

// Helper to generate accurate page-specific structured data for non-procedure canonical pages
const generateStandardPageJsonLd = ({
  canonical,
  title,
  description,
  breadcrumbs = [],
  faqs = [],
  medicalProcedure = null,
  extraGraphEntities = []
}) => {
  const breadcrumbElements = [
    { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.shivakumarshankar.co.uk/" }
  ];
  breadcrumbs.forEach((b, idx) => {
    breadcrumbElements.push({
      "@type": "ListItem",
      "position": idx + 2,
      "name": b.name,
      "item": b.href.startsWith('http') ? b.href : `https://www.shivakumarshankar.co.uk${b.href}`
    });
  });

  const graph = [
    {
      "@type": "WebSite",
      "@id": "https://www.shivakumarshankar.co.uk/#website",
      "url": "https://www.shivakumarshankar.co.uk/",
      "name": "London and Essex Hip and Knee Surgeon",
      "description": "Official medical practice website of Mr Shivakumar Shankar, Consultant Orthopaedic Hip & Knee Surgeon.",
      "inLanguage": "en-GB",
      "publisher": {
        "@id": "https://www.shivakumarshankar.co.uk/#physician"
      }
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${canonical}#breadcrumbs`,
      "itemListElement": breadcrumbElements
    },
    getPhysicianEntity(STANDARD_HOSPITAL_LOCATIONS)
  ];

  if (medicalProcedure) {
    graph.push({
      "@type": "MedicalProcedure",
      "@id": `${canonical}#procedure`,
      ...medicalProcedure
    });
  }

  graph.push({
    "@type": "MedicalWebPage",
    "@id": `${canonical}#webpage`,
    "url": canonical,
    "name": title,
    "description": description,
    "inLanguage": "en-GB",
    "isPartOf": {
      "@id": "https://www.shivakumarshankar.co.uk/#website"
    },
    "author": {
      "@id": "https://www.shivakumarshankar.co.uk/#physician"
    },
    "breadcrumb": {
      "@id": `${canonical}#breadcrumbs`
    },
    "primaryImageOfPage": {
      "@id": "https://www.shivakumarshankar.co.uk/profile.jpg#primaryimage"
    },
    "about": medicalProcedure
      ? [{ "@id": `${canonical}#procedure` }, { "@id": "https://www.shivakumarshankar.co.uk/#physician" }]
      : [{ "@id": "https://www.shivakumarshankar.co.uk/#physician" }],
    "mainEntity": medicalProcedure
      ? { "@id": `${canonical}#procedure` }
      : { "@id": "https://www.shivakumarshankar.co.uk/#physician" }
  });

  if (faqs && faqs.length > 0) {
    graph.push({
      "@type": "FAQPage",
      "@id": `${canonical}#faqpage`,
      "mainEntity": faqs.map(faq => ({
        "@type": "Question",
        "name": faq.question,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": faq.answer
        }
      }))
    });
  }

  if (extraGraphEntities && extraGraphEntities.length > 0) {
    graph.push(...extraGraphEntities);
  }

  return {
    "@context": "https://schema.org",
    "@graph": graph
  };
};

const PRP_PAGE_FAQS = [
  {
    question: "Is PRP treatment covered by private medical insurance?",
    answer: "Coverage varies between insurers and individual policies. PRP treatment may not be covered or may require prior authorisation. Patients should check directly with their private medical insurer before proceeding. Where insurance does not cover PRP, treatment may be available as a self-funded option, subject to clinical assessment and suitability."
  },
  {
    question: "Is PRP right for everyone?",
    answer: "No. Patients with advanced structural deformity or end-stage arthritis are typically better served by surgical intervention."
  },
  {
    question: "How many PRP injections will I need?",
    answer: "For knee osteoarthritis, my usual treatment protocol is a course of three PRP injections, typically given at intervals of approximately 2–3 weeks. However, treatment is individualised. A single PRP injection may also be considered depending on the condition being treated, the severity of symptoms, clinical findings, patient preference and response to treatment. The appropriate number and timing of injections will be discussed following clinical assessment."
  },
  {
    question: "What should I expect during the appointment?",
    answer: "PRP treatment is generally performed as an outpatient procedure. The time required can vary depending on the assessment and treatment being undertaken (typically approximately 30 to 45 minutes)."
  },
  {
    question: "What is the recovery after an injection?",
    answer: "Recovery and response to PRP vary between individuals and according to the condition being treated. Some temporary soreness or discomfort may occur following treatment. Some temporary modification of activity may be recommended, and advice regarding activity, exercise and rehabilitation will be tailored to the individual. Patients should follow the individual aftercare advice provided following their procedure."
  },
  {
    question: "Can PRP cure arthritis?",
    answer: "No. PRP is not a cure for joint arthritis and cannot regrow lost articular cartilage."
  }
];

const HIP_RECOVERY_FAQS = [
  {
    question: "When can I drive after a total hip replacement?",
    answer: "Most patients return to driving between 4 and 6 weeks after hip replacement, provided they are no longer taking sedating opioid painkillers, can enter and exit the car comfortably, and can perform a confident emergency stop. Patients with an automatic car following a left hip replacement may sometimes resume slightly earlier after clinical confirmation."
  },
  {
    question: "How long will I stay in hospital after hip replacement surgery?",
    answer: "With Enhanced Recovery After Surgery (ERAS) pathways at Nuffield Health Brentwood Hospital and Spire Hartswood Hospital, the typical inpatient stay is 1 to 2 nights, with selected medically fit patients eligible for day-case discharge once safe on crutches and stairs."
  },
  {
    question: "Do I need to sleep on my back after a hip replacement?",
    answer: "Sleeping on your back is recommended during the first 2 to 4 weeks, or sleeping on your non-operated side with a firm pillow between your knees to prevent the operated leg crossing the midline. Mr Shankar’s team will confirm any specific hip precautions based on your surgical approach."
  },
  {
    question: "When can I fly after hip replacement surgery?",
    answer: "Short-haul flights are generally deferred until at least 6 weeks post-operatively, and long-haul flights (over 4 hours) are typically advised to wait until 12 weeks after surgery due to the elevated risk of deep vein thrombosis (DVT) during prolonged cabin immobility."
  }
];

const KNEE_RECOVERY_FAQS = [
  {
    question: "How long is it normal for a replaced knee to stay swollen or warm?",
    answer: "Moderate swelling and a slight feeling of warmth around the knee are completely normal for 3 to 6 months after knee replacement as internal soft tissues remodel. Provided there is no spreading redness, fever, worsening rest pain, or wound discharge, this settles gradually with icing and elevation."
  },
  {
    question: "When can I drive after a total or partial knee replacement?",
    answer: "After a total knee replacement, most patients resume driving at 4 to 6 weeks. After a partial (unicompartmental) knee replacement, driving is often possible at 3 to 4 weeks. In all cases, you must be off strong opioid analgesia and able to perform an emergency stop safely."
  },
  {
    question: "Can I kneel after a knee replacement?",
    answer: "Once the surgical scar has fully healed and matured (typically from 8 to 12 weeks onwards), kneeling does not damage the metal or polyethylene implant components. Some patients notice mild scar sensitivity or numbness on the outer side of the incision, which improves by kneeling on a soft cushion."
  },
  {
    question: "Why is straightening the knee (0° extension) so important early on?",
    answer: "If a replaced knee heals with a slight bend (fixed flexion contracture), standing and walking require constant quadriceps muscle effort and can cause a persistent limp. Avoiding pillows directly underneath the back of the knee and performing daily heel-prop stretches ensures full extension."
  }
];

const HOMEPAGE_AND_HUB_FAQS = [
  {
    question: "What is the difference between robotic-assisted and computer-assisted joint replacement?",
    answer: "Computer-assisted surgery uses real-time optical cameras and infrared sensors during the operation to measure your limb alignment and guide accurate bone cuts without needing a pre-operative CT scan. Robotic-assisted surgery (such as the Mako system) goes a step further: it uses a pre-operative 3D CT scan to create a virtual model of your joint, and Mr Shankar guides a robotic arm with active haptic boundaries to prepare the bone within fractions of a millimetre. Importantly, the robot never operates autonomously—Mr Shankar remains in 100% control at all times. While these technologies improve implant positioning accuracy, long-term success still depends on surgical skill and dedicated rehabilitation."
  },
  {
    question: "How long does recovery take after a total hip or knee replacement?",
    answer: "Every patient recovers at their own pace, depending on age, pre-operative fitness, and the specific procedure. Under Enhanced Recovery After Surgery (ERAS) pathways, most patients stand and walk with a physiotherapist on the day of surgery and return home within 1 to 2 days (with selected patients suitable for day-case discharge). Most patients transition from crutches to a walking stick between 2 and 4 weeks, resume driving around 4 to 6 weeks (once able to perform an emergency stop safely), return to desk work in 4 to 6 weeks, and continue gaining strength and endurance for 6 to 12 months."
  },
  {
    question: "What are the benefits of the minimally invasive Rottinger hip replacement approach?",
    answer: "The Rottinger approach is a true muscle-sparing anterolateral technique that accesses the hip joint by gently parting the natural interval between muscles rather than cutting or detaching tendons from the bone. Because the key abductor muscles remain intact, patients typically experience less post-operative pain, reduced blood loss, greater natural joint stability, and a faster return to walking without a limp. Mr Shankar will assess your anatomy and bone quality to confirm whether a minimally invasive approach is right for you."
  },
  {
    question: "Do you accept private medical insurance and self-pay patients?",
    answer: "Yes. Mr Shankar is a fee-assured consultant recognised by all major UK private medical insurers, including Bupa, AXA Health, Aviva, Vitality, WPA, Cigna, and Allianz. If you are using insurance, please obtain a pre-authorisation number from your insurer before your appointment. For self-funding patients, Initial Consultations are £250 and Follow-Up Consultations are £200, with all-inclusive fixed-price surgical packages available through Spire Hartswood and Nuffield Health Brentwood hospitals."
  },
  {
    question: "Which hospitals does Mr Shivakumar Shankar operate at?",
    answer: "For private patients, Mr Shankar consults and operates at Spire Hartswood Hospital (Brentwood, CM13 3LE) and Nuffield Health Brentwood Hospital (Shenfield Road, CM15 8EH). Both hospitals are easily accessible from East London, Romford, Chelmsford, and the M25 (Junction 28). His substantive NHS practice is based at Barking, Havering and Redbridge University Hospitals NHS Trust (Queen's Hospital in Romford and the King George Hospital Elective Surgical Hub in Goodmayes)."
  },
  {
    question: "When is knee arthroscopy recommended instead of a knee replacement?",
    answer: "Knee arthroscopy (keyhole surgery) is a joint-preserving day-case procedure primarily recommended for younger or active patients with specific mechanical symptoms—such as locking, catching, or sharp localised pain—caused by a torn meniscus, focal cartilage flap, or loose body. In accordance with national clinical guidelines, arthroscopy is generally not recommended for widespread bone-on-bone osteoarthritis, where partial or total knee replacement provides much more reliable pain relief."
  },
  {
    question: "Are there non-surgical alternatives to hip or knee replacement?",
    answer: "Yes. Surgery is only recommended when symptoms significantly impact your quality of life and non-surgical measures are no longer sufficient. During your consultation, Mr Shankar will always discuss conservative options first, which may include targeted physiotherapy to strengthen supporting muscles, weight optimisation, activity modification, oral anti-inflammatory medication, or targeted image-guided joint injections (such as corticosteroid, hyaluronic acid viscosupplementation, or Platelet-Rich Plasma [PRP])."
  },
  {
    question: "What are the main surgical risks of hip or knee replacement?",
    answer: "Hip and knee replacements are among the most successful operations in modern medicine, but like all surgery they carry potential risks. These include infection (less than 1%), blood clots (deep vein thrombosis or pulmonary embolism), bleeding, nerve or blood vessel injury, joint stiffness, leg length difference, hip dislocation, persistent discomfort, and long-term implant wear or loosening. Mr Shankar discusses all relevant risks transparently during your consultation and uses strict theatre sterility, blood-clot prophylaxis, and precision alignment techniques to minimise them."
  }
];

// Helper to render comprehensive, patient-friendly clinical procedure HTML matching ClinicalProcedurePage.tsx
const renderClinicalProcedurePage = (data, breadcrumbs = []) => {
  const {
    slug,
    badge,
    h1,
    leadParagraph,
    overview,
    whoMayBenefit,
    symptomsTreated,
    procedureExplanation,
    technologyComparison,
    benefitsAndLimitations,
    risksAndComplications,
    recoveryTimeline,
    rehabilitationMilestones,
    faqs,
    relatedLinks
  } = data;

  return `
    ${renderHeader(slug)}
    <article class="pt-8 sm:pt-12 pb-20 font-sans text-slate-800 bg-[#F8FAFC]">
      <!-- 1. HERO BREADCRUMB & HEADER -->
      <section class="bg-white border-b border-slate-200 py-10 sm:py-14">
        <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" class="mb-4 flex items-center gap-2 text-xs font-semibold text-slate-500 flex-wrap">
            <a href="/" class="hover:text-[#1B4965]">Home</a>
            ${breadcrumbs.map(b => `<span>/</span><a href="${b.href}" class="hover:text-[#1B4965]">${b.name}</a>`).join('')}
            <span>/</span>
            <span class="text-[#1B4965] font-bold">${badge}</span>
          </nav>

          <span class="inline-block px-3.5 py-1 rounded-full bg-[#EAF1F6] text-[#1B4965] text-xs font-bold uppercase tracking-wider mb-4 border border-slate-200">
            ${badge}
          </span>

          <h1 class="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight leading-tight">
            ${h1}
          </h1>

          <p class="text-lg sm:text-xl text-slate-600 mt-4 leading-relaxed max-w-4xl">
            ${leadParagraph}
          </p>

          <div class="flex flex-wrap items-center gap-3 pt-6">
            <a
              href="/book-consultation"
              class="bg-[#E8A24C] hover:bg-[#D99136] text-white px-6 py-3 rounded-lg font-bold text-sm transition-all shadow-sm flex items-center gap-2"
            >
              Book Surgical Consultation
            </a>
            <a
              href="#procedure-details"
              class="bg-slate-100 hover:bg-slate-200 text-slate-800 px-5 py-3 rounded-lg font-bold text-sm transition-colors"
            >
              Procedure Details
            </a>
            <a
              href="#recovery-rehab"
              class="bg-slate-100 hover:bg-slate-200 text-slate-800 px-5 py-3 rounded-lg font-bold text-sm transition-colors"
            >
              Recovery &amp; Risks
            </a>
          </div>
        </div>
      </section>

      <!-- 2. CLINICAL OVERVIEW & CANDIDATE CRITERIA -->
      <section class="py-12 sm:py-16">
        <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div class="lg:col-span-8 space-y-8">
              <!-- Clinical Overview -->
              <div class="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-xs space-y-4">
                <h2 class="text-2xl font-black text-slate-900 flex items-center gap-2.5">
                  Clinical Overview
                </h2>
                ${overview.map(para => `
                  <p class="text-slate-700 leading-relaxed text-base">
                    ${para}
                  </p>
                `).join('')}
              </div>

              <!-- Who May Benefit & Symptoms Treated -->
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div class="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs">
                  <h3 class="text-lg font-bold text-slate-900 mb-3 flex items-center gap-2 text-[#1B4965]">
                    Who May Benefit
                  </h3>
                  <ul class="space-y-2 text-sm text-slate-700">
                    ${whoMayBenefit.map(item => `
                      <li class="flex items-start gap-2">
                        <span class="text-[#1B4965] font-bold mt-0.5">•</span>
                        <span>${item}</span>
                      </li>
                    `).join('')}
                  </ul>
                </div>

                <div class="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs">
                  <h3 class="text-lg font-bold text-slate-900 mb-3 flex items-center gap-2 text-[#1B4965]">
                    Symptoms Commonly Treated
                  </h3>
                  <ul class="space-y-2 text-sm text-slate-700">
                    ${symptomsTreated.map(item => `
                      <li class="flex items-start gap-2">
                        <span class="text-[#E8A24C] font-bold mt-0.5">•</span>
                        <span>${item}</span>
                      </li>
                    `).join('')}
                  </ul>
                </div>
              </div>

              ${slug === 'hip-replacement' ? renderStaticVideoLibraryHtml('callout') : ''}

              <!-- 3. EXPLANATION OF THE PROCEDURE -->
              <div id="procedure-details" class="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-xs space-y-5">
                <h2 class="text-2xl font-black text-slate-900">
                  ${procedureExplanation.title}
                </h2>
                <p class="text-slate-700 leading-relaxed">
                  ${procedureExplanation.description}
                </p>
                <div class="space-y-3 pt-2">
                  <h4 class="text-xs uppercase font-extrabold tracking-wider text-slate-500">
                    Key Surgical Stages:
                  </h4>
                  <div class="grid grid-cols-1 gap-3">
                    ${procedureExplanation.steps.map((step, idx) => `
                      <div class="flex items-start gap-3 p-3.5 bg-slate-50 rounded-xl border border-slate-100">
                        <span class="flex-shrink-0 w-6 h-6 rounded-full bg-[#1B4965] text-white text-xs font-bold flex items-center justify-center mt-0.5">
                          ${idx + 1}
                        </span>
                        <p class="text-sm text-slate-700 leading-relaxed font-medium">
                          ${step}
                        </p>
                      </div>
                    `).join('')}
                  </div>
                </div>
              </div>

              <!-- Technology Comparison (if present) -->
              ${technologyComparison ? `
                <div class="bg-[#F0F5F9] p-6 sm:p-8 rounded-2xl border border-[#D0E2EC] shadow-xs space-y-4">
                  <h2 class="text-2xl font-black text-slate-900">
                    ${technologyComparison.title}
                  </h2>
                  <p class="text-sm text-slate-700 leading-relaxed">
                    ${technologyComparison.description}
                  </p>
                  <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                    ${technologyComparison.points.map(pt => `
                      <div class="bg-white p-4 rounded-xl border border-slate-200">
                        <strong class="text-xs uppercase font-bold text-[#1B4965] block mb-1">
                          ${pt.label}
                        </strong>
                        <p class="text-xs text-slate-600 leading-relaxed">
                          ${pt.detail}
                        </p>
                      </div>
                    `).join('')}
                  </div>
                </div>
              ` : ''}

              <!-- 4. BENEFITS AND LIMITATIONS -->
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div class="bg-emerald-50/70 p-6 rounded-2xl border border-emerald-200 shadow-xs">
                  <h3 class="text-lg font-black text-emerald-900 mb-3 flex items-center gap-2">
                    Potential Benefits
                  </h3>
                  <ul class="space-y-2 text-sm text-slate-700">
                    ${benefitsAndLimitations.benefits.map(b => `
                      <li class="flex items-start gap-2">
                        <span class="text-emerald-600 font-bold">✓</span>
                        <span>${b}</span>
                      </li>
                    `).join('')}
                  </ul>
                </div>

                <div class="bg-amber-50/70 p-6 rounded-2xl border border-amber-200 shadow-xs">
                  <h3 class="text-lg font-black text-amber-900 mb-3 flex items-center gap-2">
                    Limitations &amp; Considerations
                  </h3>
                  <ul class="space-y-2 text-sm text-slate-700">
                    ${benefitsAndLimitations.limitations.map(lim => `
                      <li class="flex items-start gap-2">
                        <span class="text-amber-600 font-bold">•</span>
                        <span>${lim}</span>
                      </li>
                    `).join('')}
                  </ul>
                </div>
              </div>

              <!-- 5. RISKS AND COMPLICATIONS -->
              <div class="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-xs space-y-4">
                <div class="flex items-center gap-2 text-amber-700 font-extrabold uppercase text-xs tracking-wider">
                  Informed Surgical Consent
                </div>
                <h2 class="text-2xl font-black text-slate-900">
                  Potential Risks &amp; Complications
                </h2>
                <p class="text-sm text-slate-600 leading-relaxed">
                  All surgical interventions involve potential risks. Mr Shankar conducts thorough pre-operative assessments and discusses every aspect openly with patients to support balanced, informed decision-making:
                </p>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  ${risksAndComplications.map(risk => `
                    <div class="p-3 bg-slate-50 rounded-xl border border-slate-100 flex items-start gap-2.5">
                      <span class="text-rose-500 font-bold text-xs mt-0.5">!</span>
                      <span class="text-xs text-slate-700 leading-relaxed">${risk}</span>
                    </div>
                  `).join('')}
                </div>
              </div>

              <!-- 6. RECOVERY & REHABILITATION -->
              <div id="recovery-rehab" class="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-xs space-y-6">
                <h2 class="text-2xl font-black text-slate-900 flex items-center gap-2">
                  Recovery Timeline &amp; Rehabilitation
                </h2>
                <p class="text-sm text-slate-600 leading-relaxed">
                  Individual recovery rates vary depending on general fitness, age, and joint condition. Early mobilisation under hospital physiotherapy supervision is fundamental to achieving an optimal outcome:
                </p>
                <div class="space-y-4">
                  ${recoveryTimeline.map(item => `
                    <div class="flex flex-col sm:flex-row sm:items-start gap-3 p-4 bg-slate-50 rounded-xl border border-slate-100">
                      <span class="sm:w-36 flex-shrink-0 text-xs font-extrabold text-[#1B4965] uppercase">
                        ${item.phase}
                      </span>
                      <p class="text-sm text-slate-700 leading-relaxed">
                        ${item.description}
                      </p>
                    </div>
                  `).join('')}
                </div>

                <div class="pt-4 border-t border-slate-100">
                  <h4 class="text-xs uppercase font-extrabold tracking-wider text-slate-500 mb-3">
                    Rehabilitation Milestones:
                  </h4>
                  <ul class="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-700">
                    ${rehabilitationMilestones.map(m => `
                      <li class="flex items-start gap-2">
                        <span class="text-[#1B4965] font-bold">✓</span>
                        <span>${m}</span>
                      </li>
                    `).join('')}
                  </ul>
                </div>
              </div>

              <!-- 7. HOSPITAL LOCATIONS -->
              <div class="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-xs space-y-4">
                <h2 class="text-2xl font-black text-slate-900">
                  Hospital Locations &amp; Private Consultation Clinics
                </h2>
                <div class="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
                  <div class="p-4 bg-slate-50 rounded-xl border border-slate-200">
                    <h3 class="text-sm font-bold text-slate-900 mb-1">Nuffield Health Brentwood</h3>
                    <span class="text-[10px] font-bold uppercase tracking-wider text-[#1B4965] bg-[#EAF1F6] px-2 py-0.5 rounded inline-block mb-2">Private Centre</span>
                    <p class="text-xs text-slate-600 leading-relaxed mb-2">Shenfield Road, Brentwood, Essex CM15 8EH. Housing the Stryker MAKO robotic system for private insured and self-funding joint replacement patients.</p>
                    <a href="/nuffield-brentwood-hospital" class="text-xs font-bold text-[#1B4965] hover:underline">Hospital details &rarr;</a>
                  </div>
                  <div class="p-4 bg-slate-50 rounded-xl border border-slate-200">
                    <h3 class="text-sm font-bold text-slate-900 mb-1">Spire Hartswood Hospital</h3>
                    <span class="text-[10px] font-bold uppercase tracking-wider text-slate-600 bg-slate-200 px-2 py-0.5 rounded inline-block mb-2">Conventional &amp; Navigated</span>
                    <p class="text-xs text-slate-600 leading-relaxed mb-2">Eagle Way, Great Warley, Brentwood, Essex CM13 3LE. Offering conventional manual and computer-navigated arthroplasty (not MAKO robotic surgery).</p>
                    <a href="/spire-hartswood-hospital" class="text-xs font-bold text-[#1B4965] hover:underline">Hospital details &rarr;</a>
                  </div>
                  <div class="p-4 bg-slate-50 rounded-xl border border-slate-200">
                    <h3 class="text-sm font-bold text-slate-900 mb-1">BHRUT NHS Trust</h3>
                    <span class="text-[10px] font-bold uppercase tracking-wider text-[#1B4965] bg-[#EAF1F6] px-2 py-0.5 rounded inline-block mb-2">NHS Practice</span>
                    <p class="text-xs text-slate-600 leading-relaxed mb-2">King George Hospital Elective Surgical Hub in Goodmayes (planned hip &amp; knee replacement and MAKO robotic surgery) &amp; Queen's Hospital Romford (acute trauma &amp; outpatient clinics).</p>
                    <a href="/king-george-hospital-goodmayes" class="text-xs font-bold text-[#1B4965] hover:underline">Hospital details &rarr;</a>
                  </div>
                </div>
              </div>

              <!-- 8. FREQUENTLY ASKED QUESTIONS -->
              <div class="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-xs space-y-5">
                <h2 class="text-2xl font-black text-slate-900 flex items-center gap-2">
                  Frequently Asked Questions
                </h2>
                <div class="space-y-4">
                  ${faqs.map((faq, idx) => `
                    <div class="p-4 bg-slate-50 rounded-xl border border-slate-100 space-y-2">
                      <h3 class="text-base font-bold text-slate-900">
                        ${idx + 1}. ${faq.question}
                      </h3>
                      <p class="text-sm text-slate-700 leading-relaxed">
                        ${faq.answer}
                      </p>
                    </div>
                  `).join('')}
                </div>
              </div>

              <!-- 9. MEDICAL DISCLAIMER -->
              <div class="p-4 bg-slate-100 rounded-xl border border-slate-200 text-xs text-slate-600 leading-relaxed">
                <strong>Medical Information Disclaimer:</strong> The information provided on this page is for general educational purposes and does not substitute for a formal clinical consultation. Recovery timelines, implant choices, and outcomes vary for each individual patient. Please consult Mr Shivakumar Shankar or your treating orthopaedic team for personalised medical advice.
              </div>
            </div>

            <!-- SIDEBAR -->
            <div class="lg:col-span-4 space-y-6">
              <!-- Consultant Card -->
              <div class="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
                <div class="flex items-center gap-3">
                  <div class="w-12 h-12 rounded-full bg-[#EAF1F6] text-[#1B4965] flex items-center justify-center font-bold text-lg">
                    SS
                  </div>
                  <div>
                    <h3 class="font-bold text-slate-900 text-base">Mr Shivakumar Shankar</h3>
                    <p class="text-xs text-slate-500">Consultant Orthopaedic Hip &amp; Knee Surgeon</p>
                  </div>
                </div>
                <p class="text-xs text-slate-600 leading-relaxed">
                  Substantive NHS Consultant Orthopaedic Surgeon at BHRUT (Queen's &amp; King George Hospitals) with a Postgraduate Diploma in Computer and Robot-Assisted Arthroplasty. GMC Specialist Register: 6038414.
                </p>
                <div class="pt-2 border-t border-slate-100 space-y-2 text-xs text-slate-700">
                  <p><strong>NHS Practice:</strong> Queen's Hospital Romford &amp; King George Hospital Goodmayes (BHRUT)</p>
                  <p><strong>Private Practice:</strong> Nuffield Health Brentwood Hospital &amp; Spire Hartswood Hospital</p>
                </div>
                <a
                  href="/book-consultation"
                  class="w-full bg-[#1B4965] hover:bg-[#13364B] text-white py-3 rounded-lg font-bold text-xs transition-colors flex items-center justify-center gap-2"
                >
                  Book Private Consultation
                </a>
              </div>

              <!-- Secretary Contact Box -->
              <div class="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-3 text-xs text-slate-700">
                <span class="text-[10px] font-extrabold uppercase text-[#1B4965] tracking-wider block">
                  Private Practice Enquiries
                </span>
                <p class="font-bold text-slate-900 text-sm">Remya Rexlin</p>
                <p class="text-slate-500">Medical Secretary to Mr Shankar</p>
                <div class="pt-2 space-y-1.5">
                  <p><strong>Mobile:</strong> <a href="tel:07587765888" class="text-[#1B4965] hover:underline font-bold">07587 765888</a></p>
                  <p><strong>Office:</strong> <a href="tel:02035230621" class="text-[#1B4965] hover:underline">020 3523 0621</a></p>
                  <p><strong>Email:</strong> <a href="mailto:hip.knee_specialist@yahoo.com" class="text-[#1B4965] hover:underline break-all">hip.knee_specialist@yahoo.com</a></p>
                </div>
              </div>

              <!-- Related Internal Links -->
              <div class="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
                <h4 class="text-sm font-bold uppercase tracking-wider text-slate-900">
                  Related Clinical Pages
                </h4>
                <div class="space-y-3">
                  ${relatedLinks.map(link => `
                    <a
                      href="${link.href}"
                      class="block p-3 rounded-xl bg-slate-50 hover:bg-[#EAF1F6] border border-slate-100 hover:border-[#1B4965]/30 transition-colors group"
                    >
                      <strong class="text-xs font-bold text-slate-900 group-hover:text-[#1B4965] flex items-center justify-between">
                        <span>${link.title}</span>
                        <span class="text-slate-400 group-hover:text-[#1B4965]">&rarr;</span>
                      </strong>
                      <p class="text-[11px] text-slate-500 mt-1 leading-normal">
                        ${link.description}
                      </p>
                    </a>
                  `).join('')}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </article>
    ${renderFooter()}
  `;
};

// Extract all 19 media items from MediaGalleryHub.tsx to ensure 100% data fidelity without manual duplication
const hubFilePath = path.resolve(__dirname, '../components/MediaGalleryHub.tsx');
let mediaArchiveHtml = '';
try {
  const hubContent = fs.readFileSync(hubFilePath, 'utf8');
  const start = hubContent.indexOf('export const DEFAULT_MEDIA: MediaItem[] = [');
  const end = hubContent.indexOf('];\n\n// Helper to extract');
  if (start !== -1 && end !== -1) {
    const raw = hubContent.substring(start, end);
    const items = raw.split(/\n  \{\n/).slice(1).map(b => {
      const getF = (f) => {
        const m = b.match(new RegExp(f + ":\\s*['\"`]([^'\"`]+)['\"`]"));
        return m ? m[1] : '';
      };
      const id = getF('id');
      const title = getF('title');
      const category = getF('category');
      const date = getF('date');
      const src = (b.match(/(?:src|thumbnail):\s*['"]([^'"]+)['"]/) || [])[1] || './profile.jpg';
      const externalUrl = getF('externalUrl');
      const descM = b.match(/description:\s*(?:`([^`]+)`|'([^']+)'|"([^"]+)")/);
      const description = descM ? (descM[1] || descM[2] || descM[3]).trim().replace(/\n+/g, ' ') : '';
      return { id, title, category, date, src, externalUrl, description };
    });

    mediaArchiveHtml = items.map(item => `
        <article class="p-5 bg-white rounded-xl border border-slate-200 shadow-xs flex flex-col justify-between overflow-hidden">
          <div>
            <div class="relative aspect-16/10 w-full bg-slate-900 overflow-hidden rounded-lg mb-3">
              <img src="${item.src}" alt="${item.title.replace(/"/g, '&quot;')}" class="w-full h-full object-cover" width="600" height="375" loading="lazy" />
            </div>
            <div class="flex items-center justify-between text-[11px] text-slate-500 mb-2">
              <span class="font-bold text-[#1B4965] uppercase tracking-wider text-[10px] bg-[#EAF1F6] px-2 py-0.5 rounded">${item.category}</span>
              ${item.date ? `<span class="font-semibold text-slate-700">${item.date}</span>` : ''}
            </div>
            <h2 class="font-bold text-slate-900 text-sm mb-2 line-clamp-2">${item.title}</h2>
            <p class="text-xs text-slate-600 leading-relaxed line-clamp-3">${item.description.replace(/"/g, '&quot;')}</p>
          </div>
          ${item.externalUrl ? `<a href="${item.externalUrl}" target="_blank" rel="noopener noreferrer" class="mt-4 text-xs font-bold text-[#1B4965] hover:underline flex items-center gap-1">View Publication &rarr;</a>` : ''}
        </article>
    `).join('');
  }
} catch (e) {
  console.error('Warning: could not parse media items for static rendering', e);
}

// ============================================================================
// PHASE 2B STAGE 5: BRENTWOOD PRIVATE HOSPITALS STRUCTURED DATA & RENDERERS
// ============================================================================

const NUFFIELD_BRENTWOOD_FAQS = [
  {
    question: "What joint replacement procedures does Mr Shankar perform at Nuffield Health Brentwood Hospital?",
    answer: "At Nuffield Health Brentwood Hospital, Mr Shivakumar Shankar performs Stryker MAKO robotic-arm assisted total hip replacement, MAKO robotic-assisted total knee replacement, and MAKO robotic-assisted partial (unicompartmental) knee replacement. He also provides selected revision hip replacement procedures suitable for private hospital facilities (for implant loosening, wear, instability or mechanical issues following clinical assessment), conventional hip and knee arthroplasty, muscle-sparing hip surgery (direct anterior and Rottinger approaches), diagnostic and therapeutic image-guided joint injections, and keyhole knee arthroscopy. Nuffield Brentwood serves as Mr Shankar's primary private surgical base in Essex for robotic-arm assisted joint reconstruction."
  },
  {
    question: "Why is Nuffield Health Brentwood Hospital the designated centre for MAKO robotic surgery?",
    answer: "Nuffield Health Brentwood Hospital houses the specialised Stryker MAKO robotic arm-assisted surgical system and the requisite on-site 3D CT scanning and virtual templating software required for robotic arthroplasty. Mr Shankar introduced MAKO robotic joint replacement to private practice at Nuffield Brentwood to provide patients with patient-specific pre-operative 3D modelling and intra-operative stereotactic haptic guidance. MAKO robotic surgery is not offered at Spire Hartswood Hospital; private patients seeking robotic joint replacement consult with Mr Shankar at Nuffield Brentwood."
  },
  {
    question: "Do I need a GP referral to see Mr Shankar at Nuffield Health Brentwood Hospital?",
    answer: "If you are self-funding your treatment, a GP referral is welcomed but not mandatory—you may book an outpatient consultation directly with Mr Shankar's medical secretary or via the Nuffield Health online booking portal. If you are using private medical insurance (such as Bupa, AXA Health, Aviva, Vitality, or WPA), most insurers require a formal GP referral letter before authorising consultation and imaging fees. Mr Shankar maintains close communication with your GP, sending clinical letters regarding your diagnosis and management plan."
  },
  {
    question: "How does the pre-operative 3D CT robotic planning pathway work at Nuffield Brentwood?",
    answer: "Following your initial consultation, if robotic joint replacement is indicated and agreed, you will undergo a specialised low-dose 3D CT scan at Nuffield Health Brentwood Hospital. The CT protocol captures precise cross-sectional anatomy of your hip, knee, and ankle joints. The imaging data is loaded into the MAKO proprietary planning software, allowing Mr Shankar to generate a patient-specific three-dimensional model of your joint, select exact implant sizing, and determine ideal component orientation and resection depths prior to entering the operating theatre."
  },
  {
    question: "What travel, public transport, and parking facilities are available at Nuffield Brentwood?",
    answer: "Nuffield Health Brentwood Hospital is situated on Shenfield Road (A1023), Brentwood, Essex CM15 8EH, between Brentwood town centre and Shenfield. The hospital provides generous, complimentary on-site parking for patients and visitors, including designated accessible bays directly adjacent to the main reception entrance. For public transport, Shenfield Rail Station (Elizabeth Line and Greater Anglia mainline) is approximately one mile away (a 5-minute taxi journey), offering frequent fast connections from London Liverpool Street, Stratford, Romford, and Chelmsford. Brentwood Station is also approximately 1.5 miles away."
  },
  {
    question: "How does self-funding work for robotic joint replacement at Nuffield Brentwood?",
    answer: "Nuffield Health Brentwood Hospital provides all-inclusive, fixed-price self-pay surgery packages for robotic hip and knee replacement. The package encompasses the consultant surgeon fee, consultant anaesthetist fee, hospital stay, theatre charges, implants, diagnostic tests during admission, routine take-home medications, and post-operative inpatient and outpatient physiotherapy. Outpatient consultation fees are transparent: £250 for an initial appointment and £200 for a follow-up review. Flexible finance options are also available through Nuffield Health to spread treatment costs over time, subject to approval."
  }
];

const SPIRE_HARTSWOOD_FAQS = [
  {
    question: "What procedures does Mr Shankar perform at Spire Hartswood Hospital?",
    answer: "At Spire Hartswood Hospital, Mr Shivakumar Shankar provides outpatient orthopaedic consultations, selected revision hip replacement procedures suitable for private hospital facilities (including procedures for implant loosening, wear, instability or mechanical issues following individual clinical assessment), conventional and computer-navigated hip and knee replacement using optical infrared tracking, and unicompartmental partial knee replacement. He also performs day-case knee arthroscopy for meniscal tears and mechanical joint symptoms, as well as fluoroscopic and ultrasound-guided hip and knee joint injections for targeted pain management and diagnostic assessment."
  },
  {
    question: "Is MAKO robotic surgery available at Spire Hartswood Hospital?",
    answer: "No. MAKO robotic-assisted surgery is not currently available at Spire Hartswood Hospital. Spire Hartswood is equipped for conventional and optical computer-navigated hip and knee replacement surgery, which utilises intra-operative infrared tracking without pre-operative CT scans. Patients specifically seeking MAKO robotic-assisted total hip or knee replacement can be treated by Mr Shankar at Nuffield Health Brentwood Hospital, located less than three miles away on Shenfield Road in Brentwood, or within his NHS service at Barking, Havering and Redbridge University Hospitals NHS Trust (BHRUT)."
  },
  {
    question: "Do I need a GP referral to book a consultation at Spire Hartswood Hospital?",
    answer: "Patients self-funding their consultation and treatment do not strictly need a GP referral and can schedule an appointment directly through the Spire Healthcare online booking portal or by contacting Mr Shankar's medical secretary. However, if you are utilising private medical insurance (including Bupa, AXA Health, Aviva, Vitality, and WPA), your insurance provider will typically require a GP referral letter prior to issuing an authorisation code for your appointment."
  },
  {
    question: "How does optical computer-navigated knee replacement work at Spire Hartswood?",
    answer: "Optical computer navigation utilises infrared tracking cameras and lightweight reflective marker arrays temporarily attached to the distal femur and proximal tibia. In theatre, Mr Shankar digitises key anatomical landmarks to register your true mechanical Hip-Knee-Ankle axis on a high-resolution display. The system provides real-time millimetric measurements of cutting blocks and dynamic ligament tension through full flexion and extension. A major technical advantage is that optical navigation avoids drilling intramedullary alignment rods into the femoral marrow canal, eliminating canal pressurisation."
  },
  {
    question: "What parking and travel facilities are available at Spire Hartswood Hospital?",
    answer: "Spire Hartswood Hospital is located on Eagle Way, Great Warley, Brentwood, Essex CM13 3LE. It offers extensive, free on-site parking for patients and visitors directly outside the main entrance. The hospital is exceptionally well connected by road, situated just off the M25 (Junction 28 and Junction 29) and the A12, making it readily accessible from Romford, Hornchurch, Upminster, Chelmsford, and Greater London. Brentwood Rail Station (Elizabeth Line) is approximately five minutes away by car or taxi."
  },
  {
    question: "How are private surgical treatments funded at Spire Hartswood Hospital?",
    answer: "Spire Hartswood Hospital welcomes both insured and self-funding patients. Mr Shankar is fee-assured and recognised by all major UK private medical insurers. For patients paying for their own surgery, Spire provides transparent 'fixed-price packages' that bundle the surgeon's fee, anaesthetist fee, surgical theatre costs, prosthetic implants, private en-suite accommodation, routine post-operative medications, and dedicated physiotherapy. Outpatient consultation fees are fixed at £250 for an initial assessment and £200 for a follow-up review."
  }
];

const NUFFIELD_BRENTWOOD_HOSPITAL_DATA = {
  name: "Nuffield Health Brentwood Hospital",
  telephone: "01277 695 695",
  url: "https://www.nuffieldhealth.com/consultants/mr-shivakumar-shankar",
  hasMap: "https://www.google.com/maps/dir/?api=1&destination=Nuffield+Health+Brentwood+Hospital,Shenfield+Road,Brentwood,Essex,CM15+8EH",
  address: {
    streetAddress: "Shenfield Road",
    addressLocality: "Brentwood",
    addressRegion: "Essex",
    postalCode: "CM15 8EH"
  },
  geo: {
    latitude: 51.6268,
    longitude: 0.3188
  },
  availableServices: [
    "MAKO Robotic-Assisted Total Hip Replacement",
    "MAKO Robotic-Assisted Total Knee Replacement",
    "MAKO Robotic-Assisted Partial Knee Replacement",
    "Selected Revision Hip Replacement Surgery",
    "Conventional Total Hip Replacement",
    "Conventional Total Knee Replacement",
    "Muscle-Sparing Hip Surgery",
    "Diagnostic 3D CT Planning for Joint Arthroplasty",
    "Outpatient Orthopaedic Consultation",
    "Inpatient Orthopaedic Rehabilitation & Physiotherapy"
  ]
};

const SPIRE_HARTSWOOD_HOSPITAL_DATA = {
  name: "Spire Hartswood Hospital",
  telephone: "01277 266 766",
  url: "https://www.spirehealthcare.com/consultant-profiles/mr-shivakumar-shankar-c6038414/",
  hasMap: "https://www.google.com/maps/dir/?api=1&destination=Spire+Hartswood+Hospital,Eagle+Way,Great+Warley,Brentwood,Essex,CM13+3LE",
  address: {
    streetAddress: "Eagle Way, Great Warley",
    addressLocality: "Brentwood",
    addressRegion: "Essex",
    postalCode: "CM13 3LE"
  },
  geo: {
    latitude: 51.5976,
    longitude: 0.2882
  },
  availableServices: [
    "Optical Computer-Navigated Hip & Knee Replacement",
    "Selected Revision Hip Replacement Surgery",
    "Conventional Total Hip Replacement",
    "Conventional Total Knee Replacement",
    "Unicompartmental Partial Knee Replacement",
    "Muscle-Sparing Total Hip Arthroplasty",
    "Knee Arthroscopy & Meniscal Preservation",
    "Image-Guided Hip and Knee Joint Injections",
    "Outpatient Orthopaedic Consultation",
    "Inpatient Orthopaedic Rehabilitation & Physiotherapy"
  ]
};

const QUEENS_HOSPITAL_DATA = {
  name: "Queen's Hospital, Romford (BHRUT NHS Trust)",
  telephone: "01708 435000",
  url: "https://www.bhrhospitals.nhs.uk/queens-hospital",
  address: {
    streetAddress: "Rom Valley Way",
    addressLocality: "Romford",
    addressRegion: "Greater London / Essex",
    postalCode: "RM7 0AG"
  },
  geo: {
    latitude: 51.5694,
    longitude: 0.1837
  },
  availableServices: [
    "Substantive NHS Consultant Orthopaedic Care",
    "Acute Orthopaedic Trauma & Fracture Reconstruction",
    "Complex Revision Hip Surgery (NHS Practice at BHRUT)",
    "Outpatient Orthopaedic & Arthroplasty Assessment Clinics",
    "Fragility Neck of Femur Fracture Care",
    "Peri-Prosthetic Fracture Reconstruction",
    "Specialist Outpatient Fracture & Arthroplasty Clinics",
    "Multidisciplinary Inpatient Rehabilitation"
  ]
};

const QUEENS_HOSPITAL_FAQS = [
  {
    question: "What is Mr Shivakumar Shankar's role and clinical leadership at Queen's Hospital and BHRUT?",
    answer: "Mr Shivakumar Shankar has served as a substantive Consultant Orthopaedic Surgeon at Barking, Havering and Redbridge University Hospitals NHS Trust (BHRUT) since 2017. He has held major clinical leadership appointments within the Trust, including Clinical Director for Trauma and Orthopaedics, NHS Clinical Lead for Trauma and Orthopaedics, Femur Fracture Lead, and Infection Control Lead. In these leadership roles, Mr Shankar has overseen clinical governance, patient safety protocols, surgical audit, and the continuous enhancement of trauma and elective orthopaedic care pathways across Queen's and King George Hospitals."
  },
  {
    question: "What orthopaedic services are provided at Queen's Hospital Romford?",
    answer: "Queen's Hospital on Rom Valley Way is BHRUT's acute major hospital and regional trauma centre. Orthopaedic services at Queen's include acute trauma admissions, complex multi-trauma management, fragility fracture care (including neck of femur fracture pathways), peri-prosthetic fracture reconstruction, and comprehensive orthopaedic outpatient clinics. Planned elective hip replacement, elective knee replacement, and MAKO robotic-assisted joint replacement surgery are carried out at King George Hospital's protected elective surgical hub in Goodmayes (no elective hip or knee replacement or MAKO robotic surgery is performed at Queen's Hospital), while acute, emergency, and inpatient trauma care is delivered at Queen's."
  },
  {
    question: "How is complex revision hip surgery managed within BHRUT NHS Trust?",
    answer: "Mr Shankar personally undertakes complex revision hip replacement surgery and hip reconstruction within his substantive NHS hospital practice at BHRUT. In the NHS setting at BHRUT, complex revision procedures—including operations for severe acetabular and femoral bone loss, mechanical implant failure, periprosthetic fractures, and chronic instability—are supported by specialist multidisciplinary assessment, complex reconstruction implant systems (such as trabecular metal augments and modular stems), dedicated microbiology services, and access to intensive care and high-dependency perioperative units. Selected revision hip procedures suitable for private hospital facilities are undertaken in his private practice at Nuffield Health Brentwood and Spire Hartswood Hospitals."
  },
  {
    question: "How can NHS patients obtain a referral to see Mr Shankar at Queen's Hospital Romford?",
    answer: "NHS patients seeking an outpatient appointment with Mr Shivakumar Shankar at Queen's Hospital must be referred by their NHS General Practitioner (GP) via the NHS e-Referral Service (e-RS, formerly Choose and Book). GPs can direct referrals to the Trauma & Orthopaedics department at Barking, Havering and Redbridge University Hospitals NHS Trust, naming Mr Shivakumar Shankar as the named consultant specialist. Once received, referrals are clinically triaged based on urgency, and the hospital appointment booking team contacts the patient with available outpatient clinic dates."
  },
  {
    question: "What public transport links, parking, and accessibility facilities are available at Queen's Hospital?",
    answer: "Queen's Hospital is situated on Rom Valley Way, Romford, Greater London / Essex RM7 0AG. It is exceptionally well served by public transport: Romford Rail Station (Elizabeth Line, Greater Anglia mainline, and London Overground) is approximately 0.8 miles away, with frequent direct bus connections (routes 5, 128, 175, 193, 365, 496, 498, and 499) stopping directly outside the hospital main entrance. For patients arriving by car, a dedicated multi-storey pay-and-display visitor car park is available on-site with designated accessible Blue Badge parking spaces and step-free access throughout."
  },
  {
    question: "What are the differences between NHS treatment at Queen's Hospital and private care in Brentwood?",
    answer: "NHS treatment at Queen's Hospital is fully funded by the NHS without direct patient charge, but is subject to national clinical referral pathways, clinical prioritisation, and standard NHS waiting lists. In contrast, Mr Shankar's private practice at Nuffield Health Brentwood Hospital and Spire Hartswood Hospital in Brentwood, Essex, offers expedited consultation scheduling, consultant-delivered continuity where Mr Shankar personally conducts every consultation and procedure, private en-suite bedrooms, and self-pay or health insurance funding (Bupa, AXA Health, Aviva, Vitality, WPA)."
  }
];

const KING_GEORGE_HOSPITAL_DATA = {
  name: "King George Hospital, Goodmayes (BHRUT NHS Trust)",
  telephone: "020 8970 8000",
  url: "https://www.bhrhospitals.nhs.uk/king-george-hospital",
  address: {
    streetAddress: "Barley Lane",
    addressLocality: "Goodmayes, Ilford",
    addressRegion: "Essex / Greater London",
    postalCode: "IG3 8YB"
  },
  geo: {
    latitude: 51.5802,
    longitude: 0.1084
  },
  availableServices: [
    "Dedicated BHRUT Elective Surgical Centre",
    "MAKO Robotic-Assisted Hip & Knee Replacement Surgery",
    "Protected Clean-Air Elective Total Hip Replacement",
    "Protected Clean-Air Elective Total Knee Replacement",
    "Partial (Unicompartmental) Knee Replacement",
    "Complex Revision Hip Surgery (BHRUT Elective Pathways)",
    "Knee Arthroscopy & Meniscal Surgery",
    "Pre-Operative Joint School Education",
    "Inpatient Enhanced Recovery Physiotherapy"
  ]
};

const KING_GEORGE_HOSPITAL_FAQS = [
  {
    question: "What is the role of King George Hospital as BHRUT's dedicated Elective Surgical Centre?",
    answer: "King George Hospital in Goodmayes, Ilford, operates as the dedicated Elective Surgical Hub for Barking, Havering and Redbridge University Hospitals NHS Trust (BHRUT). It features protected, ring-fenced clean-air laminar airflow orthopaedic operating theatres and dedicated elective surgical wards that are separate from acute emergency trauma admissions. This specialised elective model protects planned hip and knee joint replacement operations from winter bed pressures and acute emergency cancellations, ensuring reliable, high-volume joint reconstruction for patients across North East London and Essex."
  },
  {
    question: "What surgical procedures does Mr Shankar perform at King George Hospital?",
    answer: "Within his NHS practice at King George Hospital, Mr Shivakumar Shankar performs high-volume planned elective total hip replacement, total knee replacement, partial (unicompartmental) knee replacement, MAKO robotic-assisted joint replacement surgery (having introduced the first MAKO robotic-assisted total hip replacement at King George Hospital, Goodmayes, in 2020), knee arthroscopy, and revision joint surgery across BHRUT elective pathways. His NHS elective practice benefits from established enhanced recovery arthroplasty protocols, modern multimodal analgesia, and dedicated inpatient physiotherapists who assist patients to mobilise on the day of surgery."
  },
  {
    question: "What were the 'Bones R Us' and HULK-10 elective recovery initiatives led by Mr Shankar?",
    answer: "Mr Shankar pioneered and led celebrated high-intensity elective orthopaedic surgical initiatives at BHRUT—including the 'Bones R Us' super-weekends and HULK-10 elective sprints—designed to drastically reduce orthopaedic surgery waiting lists following the COVID-19 pandemic. By coordinating multidisciplinary theatre teams, dedicated anaesthetists, and recovery staff over intensive weekend lists, Mr Shankar and his surgical colleagues safely performed high volumes of joint replacement operations, returning dozens of patients to pain-free mobility and receiving regional recognition across NHS London."
  },
  {
    question: "How does the clean-air elective surgical pathway at King George protect joint replacement patients?",
    answer: "All joint replacement operations at King George Hospital are carried out in modern laminar airflow ultra-clean ventilation theatres, which create a continuous curtain of sterile, HEPA-filtered positive-pressure air over the sterile field. In addition, as former Infection Control Lead for the department, Mr Shankar enforces rigorous MRSA screening, strict pre-operative skin decolonisation, prophylactic intravenous antibiotics, and specialised barrier draping, maintaining exceptionally low prosthetic joint infection rates across BHRUT elective arthroplasty."
  },
  {
    question: "How can NHS patients be referred to King George Hospital for hip or knee surgery?",
    answer: "NHS patients requiring hip or knee replacement can be referred by their GP through the NHS e-Referral Service (e-RS) to Barking, Havering and Redbridge University Hospitals NHS Trust (BHRUT). Patients and their GPs can request referral to Mr Shivakumar Shankar. Following initial outpatient consultation and diagnostic assessment, elective surgical procedures are scheduled at King George Hospital's Elective Surgical Hub, supported by pre-operative Joint School education and comprehensive multidisciplinary rehabilitation."
  },
  {
    question: "How do patients travel to King George Hospital Goodmayes, and what parking is available?",
    answer: "King George Hospital is located on Barley Lane, Goodmayes, Ilford, Essex / Greater London IG3 8YB. It is conveniently situated between Goodmayes and Newbury Park. By rail, Goodmayes Rail Station (Elizabeth Line) is approximately 1 mile away, with frequent direct TfL bus connections (routes 364, 387, 396, and 173) connecting the station directly to the hospital grounds. Newbury Park Underground Station (Central line) is also within easy bus reach. For motorists, the hospital offers on-site pay-and-display parking with dedicated Blue Badge accessible spaces adjacent to the main elective entrance."
  }
];

const generateHospitalPageJsonLd = ({
  path: pagePath,
  canonical,
  title,
  description,
  hospital,
  faqs = []
}) => ({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": "https://www.shivakumarshankar.co.uk/#website",
      "url": "https://www.shivakumarshankar.co.uk/",
      "name": "London and Essex Hip and Knee Surgeon",
      "description": "Official medical practice website of Mr Shivakumar Shankar, Consultant Orthopaedic Hip & Knee Surgeon.",
      "inLanguage": "en-GB",
      "publisher": {
        "@id": "https://www.shivakumarshankar.co.uk/#physician"
      }
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${canonical}#breadcrumbs`,
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://www.shivakumarshankar.co.uk/"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Hospitals & Locations",
          "item": "https://www.shivakumarshankar.co.uk/hospitals-locations"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": hospital.name,
          "item": canonical
        }
      ]
    },
    {
      "@type": "Hospital",
      "@id": `${canonical}#hospital`,
      "name": hospital.name,
      "url": hospital.url,
      ...(hospital.hasMap ? { "hasMap": hospital.hasMap } : {}),
      "telephone": hospital.telephone,
      "address": {
        "@type": "PostalAddress",
        "streetAddress": hospital.address.streetAddress,
        "addressLocality": hospital.address.addressLocality,
        "addressRegion": hospital.address.addressRegion,
        "postalCode": hospital.address.postalCode,
        "addressCountry": "GB"
      },
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": hospital.geo.latitude,
        "longitude": hospital.geo.longitude
      },
      "medicalSpecialty": [
        "https://schema.org/Surgical",
        "https://schema.org/Musculoskeletal"
      ],
      "availableService": hospital.availableServices.map(service => ({
        "@type": "MedicalProcedure",
        "name": service
      }))
    },
    getPhysicianEntity([
      {
        "@type": "Hospital",
        "@id": `${canonical}#hospital`,
        "name": hospital.name,
        "address": {
          "@type": "PostalAddress",
          "streetAddress": hospital.address.streetAddress,
          "addressLocality": hospital.address.addressLocality,
          "addressRegion": hospital.address.addressRegion,
          "postalCode": hospital.address.postalCode,
          "addressCountry": "GB"
        },
        "geo": {
          "@type": "GeoCoordinates",
          "latitude": hospital.geo.latitude,
          "longitude": hospital.geo.longitude
        },
        "telephone": hospital.telephone,
        "url": hospital.url,
        ...(hospital.hasMap ? { "hasMap": hospital.hasMap } : {})
      }
    ]),
    {
      "@type": "MedicalWebPage",
      "@id": `${canonical}#webpage`,
      "url": canonical,
      "name": title,
      "description": description,
      "inLanguage": "en-GB",
      "isPartOf": {
        "@id": "https://www.shivakumarshankar.co.uk/#website"
      },
      "breadcrumb": {
        "@id": `${canonical}#breadcrumbs`
      },
      "primaryImageOfPage": {
        "@id": "https://www.shivakumarshankar.co.uk/profile.jpg#primaryimage"
      },
      "about": [
        { "@id": "https://www.shivakumarshankar.co.uk/#physician" },
        { "@id": `${canonical}#hospital` }
      ],
      "mainEntity": {
        "@id": "https://www.shivakumarshankar.co.uk/#physician"
      }
    },
    {
      "@type": "FAQPage",
      "@id": `${canonical}#faqpage`,
      "mainEntity": faqs.map(faq => ({
        "@type": "Question",
        "name": faq.question,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": faq.answer
        }
      }))
    }
  ]
});

const renderHospitalPageShell = (path, badge, h1, lead, contentHtml, hospitalName) => `
  ${renderHeader(path)}
  <main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 font-sans text-slate-800">
    <nav aria-label="Breadcrumb" class="text-xs text-slate-500 mb-6 flex items-center gap-1.5 flex-wrap">
      <a href="/" class="hover:underline hover:text-[#1B4965]">Home</a>
      <span>&gt;</span>
      <a href="/hospitals-locations" class="hover:underline hover:text-[#1B4965]">Hospitals &amp; Locations</a>
      <span>&gt;</span>
      <span class="font-bold text-slate-800">${hospitalName}</span>
    </nav>
    <section class="mb-10">
      <span class="inline-block px-3.5 py-1 rounded-full bg-[#EAF1F6] text-[#1B4965] text-xs font-bold uppercase tracking-wider mb-3.5 border border-slate-200">
        ${badge}
      </span>
      <h1 class="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight leading-tight">
        ${h1}
      </h1>
      <p class="text-base sm:text-lg text-slate-600 mt-4 leading-relaxed max-w-4xl">
        ${lead}
      </p>
    </section>
    ${contentHtml}
  </main>
  ${renderFooter()}
`;

const renderNuffieldBrentwoodContent = () => `
  <!-- QUICK CONTACT & BOOKING ACTION BAR -->
  <div class="mb-10 p-6 bg-white rounded-2xl border border-slate-200 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
    <div>
      <span class="text-xs uppercase font-extrabold text-[#1B4965] tracking-wider block mb-1">
        Nuffield Health Brentwood Hospital &bull; Direct Appointments
      </span>
      <h2 class="text-xl font-black text-slate-900">
        Schedule a Private Consultation with Mr Shivakumar Shankar
      </h2>
      <p class="text-xs text-slate-600 mt-1 max-w-2xl leading-relaxed">
        Shenfield Road, Brentwood, Essex CM15 8EH. Main Hospital: <strong>01277 695 695</strong> &bull; Appointments: <strong>01277 886 737</strong> &bull; Practice Secretary (Remya Rexlin): <strong>07587 765888</strong>.
      </p>
    </div>
    <div class="flex flex-wrap items-center gap-3 shrink-0">
      <a
        href="https://www.nuffieldhealth.com/consultants/mr-shivakumar-shankar#book"
        target="_blank"
        rel="noopener noreferrer"
        class="bg-emerald-700 hover:bg-emerald-800 text-white px-5 py-2.5 rounded-lg text-xs font-bold transition-all shadow-xs flex items-center gap-1.5"
      >
        <span>Nuffield Online Portal</span>
        <span>&rarr;</span>
      </a>
      <a
        href="/book-consultation"
        class="bg-[#1B4965] hover:bg-[#13364B] text-white px-5 py-2.5 rounded-lg text-xs font-bold transition-all shadow-xs"
      >
        Request Clinic Appointment
      </a>
    </div>
  </div>

  <!-- KEY CLINICAL METRICS & FACILITY HIGHLIGHTS -->
  <section class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
    <div class="p-5 bg-white rounded-xl border border-slate-200 shadow-2xs">
      <div class="text-[11px] font-bold uppercase text-[#1B4965] tracking-wider mb-1">Location &amp; Access</div>
      <div class="text-base font-black text-slate-900 mb-1">Shenfield Road, Brentwood</div>
      <p class="text-xs text-slate-600 leading-relaxed">Essex CM15 8EH. Free on-site patient parking. 1 mile from Shenfield Rail Station (Elizabeth Line).</p>
    </div>
    <div class="p-5 bg-white rounded-xl border border-slate-200 shadow-2xs">
      <div class="text-[11px] font-bold uppercase text-emerald-700 tracking-wider mb-1">Primary Robotic Centre</div>
      <div class="text-base font-black text-slate-900 mb-1">Stryker MAKO Robotics</div>
      <p class="text-xs text-slate-600 leading-relaxed">Designated private hospital for MAKO robotic-arm assisted total hip, total knee, and partial knee surgery.</p>
    </div>
    <div class="p-5 bg-white rounded-xl border border-slate-200 shadow-2xs">
      <div class="text-[11px] font-bold uppercase text-[#1B4965] tracking-wider mb-1">Diagnostic Imaging</div>
      <div class="text-base font-black text-slate-900 mb-1">3D CT Scanning Suite</div>
      <p class="text-xs text-slate-600 leading-relaxed">On-site low-dose 3D CT scanner calibrated for MAKO stereotactic planning, 1.5T MRI, and digital X-ray.</p>
    </div>
    <div class="p-5 bg-white rounded-xl border border-slate-200 shadow-2xs">
      <div class="text-[11px] font-bold uppercase text-[#1B4965] tracking-wider mb-1">Inpatient Care</div>
      <div class="text-base font-black text-slate-900 mb-1">Private En-Suite Rooms</div>
      <p class="text-xs text-slate-600 leading-relaxed">Ultra-clean laminar flow theatres, dedicated orthopaedic physiotherapy team, and enhanced recovery protocols.</p>
    </div>
  </section>

  <!-- 1. CONSULTANT-LED PRIVATE ORTHOPAEDIC PRACTICE -->
  <section class="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-xs mb-10">
    <div class="max-w-4xl">
      <span class="text-xs font-bold uppercase tracking-wider text-[#1B4965] bg-[#EAF1F6] px-3 py-1 rounded-full mb-3 inline-block">
        Consultant Arthroplasty Practice
      </span>
      <h2 class="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-4 tracking-tight">
        Consultant-Led Private Orthopaedic Care in Brentwood, Essex
      </h2>
      <p class="text-sm sm:text-base text-slate-700 leading-relaxed mb-4">
        Mr Shivakumar Shankar is a fellowship-trained Consultant Orthopaedic Surgeon specialising in complex and routine hip and knee reconstruction. Holding substantive NHS appointments at Barking, Havering and Redbridge University Hospitals NHS Trust (BHRUT)—where he has served as Clinical Director and NHS Clinical Lead for Trauma and Orthopaedics—Mr Shankar provides dedicated private outpatient clinics and elective operating lists at Nuffield Health Brentwood Hospital on Shenfield Road.
      </p>
      <p class="text-sm sm:text-base text-slate-700 leading-relaxed mb-4">
        At Nuffield Health Brentwood Hospital, your care is entirely consultant-delivered. From your initial clinical consultation, physical examination, and diagnostic imaging review through to pre-operative 3D CT surgical templating, the surgical procedure itself, and subsequent ward reviews and outpatient check-ups, Mr Shankar personally oversees every step of your clinical journey. His practice is supported by experienced hospital nurses, specialist musculoskeletal radiographers, and a dedicated inpatient orthopaedic physiotherapy team.
      </p>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t border-slate-100 text-xs text-slate-700">
        <div class="p-3 bg-slate-50 rounded-lg">
          <strong class="block text-slate-900 mb-0.5">3,000+ Joint Surgeries</strong>
          Extensive experience in primary and complex hip and knee arthroplasty over 9+ years of senior practice.
        </div>
        <div class="p-3 bg-slate-50 rounded-lg">
          <strong class="block text-slate-900 mb-0.5">100+ MAKO Robotic Series</strong>
          Personal surgical series of over 100 MAKO robotic-assisted procedures performed by Mr Shankar.
        </div>
        <div class="p-3 bg-slate-50 rounded-lg">
          <strong class="block text-slate-900 mb-0.5">Specialist Fellowships</strong>
          Dual UK fellowships at RNOH Stanmore and Golden Jubilee Hospital, Glasgow (Robotic &amp; Navigation Diploma).
        </div>
      </div>
    </div>
  </section>

  <!-- 2. CLINICAL SERVICES & MAKO ROBOTIC SURGERY -->
  <section class="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-xs mb-10">
    <div class="max-w-4xl">
      <span class="text-xs font-bold uppercase tracking-wider text-emerald-800 bg-emerald-50 px-3 py-1 rounded-full mb-3 inline-block border border-emerald-200">
        Clinical Services &amp; Surgical Technology
      </span>
      <h2 class="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-4 tracking-tight">
        Specialist Hip &amp; Knee Procedures Offered at Nuffield Brentwood
      </h2>
      <p class="text-sm sm:text-base text-slate-700 leading-relaxed mb-6">
        Nuffield Health Brentwood Hospital serves as Mr Shankar's primary private surgical base in Essex for Stryker MAKO robotic-arm assisted joint arthroplasty. A comprehensive range of surgical and non-surgical treatments is available:
      </p>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div class="p-5 rounded-xl border border-slate-200 bg-slate-50/50 space-y-2">
          <h3 class="text-base font-bold text-slate-900 flex items-center gap-2">
            <span class="w-2 h-2 rounded-full bg-emerald-600"></span>
            MAKO Robotic-Assisted Total Hip Replacement
          </h3>
          <p class="text-xs text-slate-600 leading-relaxed">
            Utilises pre-operative 3D CT virtual planning to model patient-specific acetabular and femoral anatomy. Intra-operatively, the robotic arm guides reaming and cup impaction within pre-planned stereotactic boundaries, optimising cup inclination, version, femoral offset, and leg length restoration.
          </p>
          <a href="/robotic-hip-replacement" class="text-xs font-bold text-[#1B4965] hover:underline inline-block pt-1">
            Learn more about Robotic Hip Surgery &rarr;
          </a>
        </div>

        <div class="p-5 rounded-xl border border-slate-200 bg-slate-50/50 space-y-2">
          <h3 class="text-base font-bold text-slate-900 flex items-center gap-2">
            <span class="w-2 h-2 rounded-full bg-emerald-600"></span>
            MAKO Robotic-Assisted Total Knee Replacement
          </h3>
          <p class="text-xs text-slate-600 leading-relaxed">
            Combines pre-operative CT modelling with real-time kinematic soft-tissue balancing across flexion and extension arcs. Stereotactic haptic boundaries guide the oscillating bone saw, preventing bone resections outside pre-planned zones while preserving healthy collateral ligaments.
          </p>
          <a href="/robotic-knee-replacement" class="text-xs font-bold text-[#1B4965] hover:underline inline-block pt-1">
            Learn more about Robotic Knee Surgery &rarr;
          </a>
        </div>

        <div class="p-5 rounded-xl border border-slate-200 bg-slate-50/50 space-y-2">
          <h3 class="text-base font-bold text-slate-900 flex items-center gap-2">
            <span class="w-2 h-2 rounded-full bg-[#1B4965]"></span>
            MAKO Robotic Partial (Unicompartmental) Knee Replacement
          </h3>
          <p class="text-xs text-slate-600 leading-relaxed">
            Targeted resurfacing of isolated medial or lateral compartment osteoarthritis. Spares healthy articular cartilage, subchondral bone, and both the anterior and posterior cruciate ligaments (ACL/PCL), allowing natural knee kinematics and rapid post-operative recovery.
          </p>
          <a href="/partial-knee-replacement" class="text-xs font-bold text-[#1B4965] hover:underline inline-block pt-1">
            Learn more about Partial Knee Surgery &rarr;
          </a>
        </div>

        <div class="p-5 rounded-xl border border-slate-200 bg-slate-50/50 space-y-2">
          <h3 class="text-base font-bold text-slate-900 flex items-center gap-2">
            <span class="w-2 h-2 rounded-full bg-[#1B4965]"></span>
            Conventional Hip &amp; Knee Arthroplasty
          </h3>
          <p class="text-xs text-slate-600 leading-relaxed">
            Time-proven conventional hip and knee replacements using premium biocompatible implants, ceramic bearings, and cross-linked polyethylene inserts. Ideal for patients suited to established manual instrumentation with decades of UK National Joint Registry evidence.
          </p>
          <a href="/hip-replacement" class="text-xs font-bold text-[#1B4965] hover:underline inline-block pt-1">
            Explore Total Hip Replacement &rarr;
          </a>
        </div>

        <div class="p-5 rounded-xl border border-slate-200 bg-slate-50/50 space-y-2">
          <h3 class="text-base font-bold text-slate-900 flex items-center gap-2">
            <span class="w-2 h-2 rounded-full bg-slate-600"></span>
            Minimally Invasive &amp; Muscle-Sparing Approaches
          </h3>
          <p class="text-xs text-slate-600 leading-relaxed">
            Specialist soft-tissue preserving techniques including the direct anterior approach and the true muscle-sparing Rottinger anterolateral approach, avoiding detachment of major gluteal muscle tendons to accelerate early walking and reduce post-operative pain.
          </p>
          <a href="/minimally-invasive-hip-replacement" class="text-xs font-bold text-[#1B4965] hover:underline inline-block pt-1">
            Explore Muscle-Sparing Hip Techniques &rarr;
          </a>
        </div>

        <div class="p-5 rounded-xl border border-slate-200 bg-slate-50/50 space-y-2">
          <h3 class="text-base font-bold text-slate-900 flex items-center gap-2">
            <span class="w-2 h-2 rounded-full bg-slate-600"></span>
            Diagnostic Joint Injections &amp; Knee Arthroscopy
          </h3>
          <p class="text-xs text-slate-600 leading-relaxed">
            Outpatient ultrasound- and fluoroscopic-guided joint injections for targeted pain relief and differential diagnosis (confirming hip vs lumbar spine pathology). Day-case keyhole knee arthroscopy for mechanical catching, meniscal tears, and chondral preservation.
          </p>
          <a href="/knee-arthroscopy" class="text-xs font-bold text-[#1B4965] hover:underline inline-block pt-1">
            Explore Knee Joint Preservation &rarr;
          </a>
        </div>

        <div class="p-5 rounded-xl border border-slate-200 bg-slate-50/50 space-y-2">
          <h3 class="text-base font-bold text-slate-900 flex items-center gap-2">
            <span class="w-2 h-2 rounded-full bg-purple-700"></span>
            Selected Revision Hip Replacement Surgery
          </h3>
          <p class="text-xs text-slate-600 leading-relaxed">
            Revision hip procedures suitable for the facilities and perioperative support available at private hospitals are undertaken by Mr Shankar following individual clinical assessment and appropriate pre-operative investigations. These may include selected revision hip replacement procedures for implant loosening, wear, instability or other mechanical problems, depending on the complexity of the case and suitability for the hospital.
          </p>
          <a href="/revision-hip-replacement" class="text-xs font-bold text-[#1B4965] hover:underline inline-block pt-1">
            Explore Revision Hip Surgery &rarr;
          </a>
        </div>
      </div>
    </div>
  </section>

  <!-- 3. THE 3D CT ROBOTIC PLANNING PATHWAY -->
  <section class="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-xs mb-10">
    <div class="max-w-4xl">
      <span class="text-xs font-bold uppercase tracking-wider text-[#1B4965] bg-[#EAF1F6] px-3 py-1 rounded-full mb-3 inline-block">
        Robotic Preparation Pathway
      </span>
      <h2 class="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-4 tracking-tight">
        The 3D CT Robotic Planning Pathway at Nuffield Brentwood
      </h2>
      <p class="text-sm sm:text-base text-slate-700 leading-relaxed mb-6">
        A fundamental distinction of MAKO robotic-assisted surgery is that surgical planning begins well before entering the operating theatre. Unlike conventional surgery—which relies on standard two-dimensional X-rays and manual cutting blocks—robotic arthroplasty follows a structured digital preparation sequence at Nuffield Health Brentwood Hospital:
      </p>

      <div class="space-y-4 text-xs sm:text-sm text-slate-700">
        <div class="p-4 rounded-xl bg-slate-50 border border-slate-200 flex gap-3.5">
          <span class="w-7 h-7 rounded-full bg-[#1B4965] text-white flex items-center justify-center font-bold shrink-0 text-xs">1</span>
          <div>
            <strong class="text-slate-900 block text-sm mb-1">Outpatient Clinical Assessment &amp; Initial Imaging</strong>
            Mr Shankar conducts a thorough clinical examination, reviews your medical history, and evaluates your joint symptoms and activity limitations. Digital weight-bearing plain radiographs are obtained on-site to confirm the degree of arthritic joint degeneration.
          </div>
        </div>

        <div class="p-4 rounded-xl bg-slate-50 border border-slate-200 flex gap-3.5">
          <span class="w-7 h-7 rounded-full bg-[#1B4965] text-white flex items-center justify-center font-bold shrink-0 text-xs">2</span>
          <div>
            <strong class="text-slate-900 block text-sm mb-1">Dedicated Low-Dose 3D CT Scan</strong>
            If robotic-assisted surgery is agreed, you will undergo a specialised CT scan at Nuffield Brentwood's radiology department using the proprietary Stryker MAKO scanning protocol. This captures precise three-dimensional anatomy of your hip, knee, and ankle joints.
          </div>
        </div>

        <div class="p-4 rounded-xl bg-slate-50 border border-slate-200 flex gap-3.5">
          <span class="w-7 h-7 rounded-full bg-[#1B4965] text-white flex items-center justify-center font-bold shrink-0 text-xs">3</span>
          <div>
            <strong class="text-slate-900 block text-sm mb-1">Custom Digital Pre-Operative Surgical Plan</strong>
            The CT dataset is converted into a 3D virtual computer model of your joint. Mr Shankar evaluates your bone anatomy, selects exact implant sizes, plans the precise depth and angle of bone resections, and fine-tunes component alignment and leg length targets in software.
          </div>
        </div>

        <div class="p-4 rounded-xl bg-slate-50 border border-slate-200 flex gap-3.5">
          <span class="w-7 h-7 rounded-full bg-[#1B4965] text-white flex items-center justify-center font-bold shrink-0 text-xs">4</span>
          <div>
            <strong class="text-slate-900 block text-sm mb-1">Intra-Operative Robotic-Arm Guidance</strong>
            In theatre, optical tracking arrays register your real-time limb position against the virtual 3D CT model. Mr Shankar manipulates the robotic arm, which enforces stereotactic haptic boundaries to ensure resections and component placement strictly match the pre-approved plan.
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- 4. INPATIENT FACILITIES & ENHANCED RECOVERY -->
  <section class="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-xs mb-10">
    <div class="max-w-4xl">
      <span class="text-xs font-bold uppercase tracking-wider text-[#1B4965] bg-[#EAF1F6] px-3 py-1 rounded-full mb-3 inline-block">
        Inpatient Care &amp; Rehabilitation
      </span>
      <h2 class="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-4 tracking-tight">
        Operating Theatres, Enhanced Recovery &amp; Dedicated Physiotherapy
      </h2>
      <p class="text-sm sm:text-base text-slate-700 leading-relaxed mb-4">
        Nuffield Health Brentwood Hospital offers modern surgical infrastructure designed to maximise patient safety, comfort, and clinical outcomes:
      </p>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-5 text-xs text-slate-700 mb-6">
        <div class="p-4 rounded-xl bg-slate-50 border border-slate-200">
          <strong class="text-slate-900 block text-sm mb-1">Laminar Flow Operating Theatres</strong>
          Ultra-clean filtered air ventilation systems maintain exceptional sterility in theatre, substantially lowering the risk of prosthetic joint infections.
        </div>
        <div class="p-4 rounded-xl bg-slate-50 border border-slate-200">
          <strong class="text-slate-900 block text-sm mb-1">Enhanced Recovery After Surgery (ERAS)</strong>
          Standardised multi-modal pain relief, tranexamic acid to minimise surgical blood loss, and early mobilisation protocols supporting rapid recovery.
        </div>
        <div class="p-4 rounded-xl bg-slate-50 border border-slate-200">
          <strong class="text-slate-900 block text-sm mb-1">Dedicated Inpatient Physiotherapists</strong>
          Specialist orthopaedic physiotherapists assist patients with standing and walking within hours of surgery, guiding stair practice and home exercise plans.
        </div>
        <div class="p-4 rounded-xl bg-slate-50 border border-slate-200">
          <strong class="text-slate-900 block text-sm mb-1">Private En-Suite Patient Bedrooms</strong>
          Spacious private bedrooms featuring en-suite walk-in shower rooms, flat-screen television, complimentary Wi-Fi, and 24-hour dedicated nursing care.
        </div>
      </div>
    </div>
  </section>

  <!-- 5. BOOKING PATHWAYS: INSURED & SELF-PAY -->
  <section class="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-xs mb-10">
    <div class="max-w-4xl">
      <span class="text-xs font-bold uppercase tracking-wider text-[#1B4965] bg-[#EAF1F6] px-3 py-1 rounded-full mb-3 inline-block">
        Consultation &amp; Funding Pathways
      </span>
      <h2 class="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-4 tracking-tight">
        Patient Booking Pathways: Private Medical Insurance &amp; Self-Funding
      </h2>
      <p class="text-sm sm:text-base text-slate-700 leading-relaxed mb-6">
        Consultations and surgical treatments at Nuffield Health Brentwood Hospital are accessible to both privately insured and self-funding patients:
      </p>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div class="p-5 rounded-xl border border-slate-200 bg-slate-50/50">
          <h3 class="text-base font-bold text-slate-900 mb-2">Private Medical Insurance</h3>
          <p class="text-xs text-slate-600 leading-relaxed mb-3">
            Mr Shankar is fee-assured and fully recognised by all leading UK private medical insurance companies, including:
          </p>
          <ul class="text-xs text-slate-700 space-y-1 mb-4">
            <li>&bull; <strong>Bupa</strong> (Consultant Finder registered)</li>
            <li>&bull; <strong>AXA Health</strong>, <strong>Aviva</strong>, <strong>Vitality</strong></li>
            <li>&bull; <strong>WPA</strong>, <strong>Cigna</strong>, <strong>Healix</strong>, <strong>Police Mutual</strong></li>
          </ul>
          <p class="text-xs text-slate-500 italic">
            Please contact your insurer prior to consultation to obtain pre-authorisation. Most insurers require a GP referral letter.
          </p>
        </div>

        <div class="p-5 rounded-xl border border-slate-200 bg-slate-50/50">
          <h3 class="text-base font-bold text-slate-900 mb-2">Self-Funding Fixed-Price Packages</h3>
          <p class="text-xs text-slate-600 leading-relaxed mb-3">
            For self-paying patients, Nuffield Health provides transparent fixed-price treatment packages with no hidden costs:
          </p>
          <ul class="text-xs text-slate-700 space-y-1 mb-4">
            <li>&bull; <strong>Initial Consultation:</strong> £250</li>
            <li>&bull; <strong>Follow-up Consultation:</strong> £200</li>
            <li>&bull; <strong>Surgery Packages:</strong> Bundle consultant surgeon fee, anaesthetist fee, hospital stay, implants, medications, and physiotherapy.</li>
            <li>&bull; <strong>Direct Access:</strong> Self-paying patients can self-refer without a mandatory GP letter.</li>
          </ul>
          <p class="text-xs text-slate-500 italic">
            Flexible monthly finance payment plans are available through Nuffield Health, subject to credit approval.
          </p>
        </div>
      </div>

      <div class="p-4 rounded-xl bg-slate-100 border border-slate-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <span class="text-xs font-bold text-slate-900 block">Hospital Appointments &amp; Enquiries:</span>
          <span class="text-xs text-slate-600">Telephone <strong>01277 695 695</strong> (Appointments: <strong>01277 886 737</strong>) &bull; Practice Secretary: <strong>07587 765888</strong></span>
        </div>
        <a
          href="https://www.nuffieldhealth.com/consultants/mr-shivakumar-shankar#book"
          target="_blank"
          rel="noopener noreferrer"
          class="bg-emerald-700 hover:bg-emerald-800 text-white px-4 py-2 rounded-lg text-xs font-bold shrink-0 transition-colors"
        >
          Book on Nuffield Health &rarr;
        </a>
      </div>
    </div>
  </section>

  <!-- 6. LOCATION, TRAVEL & PARKING -->
  <section class="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-xs mb-10">
    <div class="max-w-4xl">
      <span class="text-xs font-bold uppercase tracking-wider text-[#1B4965] bg-[#EAF1F6] px-3 py-1 rounded-full mb-3 inline-block">
        Travel &amp; Directions
      </span>
      <h2 class="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-4 tracking-tight">
        Hospital Address, Directions &amp; Free On-Site Parking
      </h2>
      <p class="text-sm sm:text-base text-slate-700 leading-relaxed mb-6">
        Nuffield Health Brentwood Hospital is conveniently located on Shenfield Road in Brentwood, easily accessible from across Essex, North East London, and Greater London:
      </p>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-5 text-xs text-slate-700 mb-6">
        <div class="p-4 rounded-xl bg-slate-50 border border-slate-200">
          <strong class="text-slate-900 block text-sm mb-1">Hospital Address</strong>
          <p>Nuffield Health Brentwood Hospital<br />Shenfield Road<br />Brentwood, Essex<br /><strong>CM15 8EH</strong></p>
        </div>
        <div class="p-4 rounded-xl bg-slate-50 border border-slate-200">
          <strong class="text-slate-900 block text-sm mb-1">Road &amp; Motorway Access</strong>
          <p>Directly on the A1023 (Shenfield Road). Rapid access from the M25 motorway via <strong>Junction 28 (A12)</strong>. Accessible within 20 minutes from Romford, Hornchurch, Billericay, and Chelmsford.</p>
        </div>
        <div class="p-4 rounded-xl bg-slate-50 border border-slate-200">
          <strong class="text-slate-900 block text-sm mb-1">Rail &amp; Public Transport</strong>
          <p><strong>Shenfield Station:</strong> 1 mile away (approx. 5 mins taxi). Direct Elizabeth Line and Greater Anglia mainline trains from London Liverpool Street, Stratford, and Chelmsford.<br /><strong>Brentwood Station:</strong> 1.5 miles away.</p>
        </div>
      </div>

      <div class="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-900 mb-4">
        <strong>Complimentary Parking:</strong> Ample free on-site parking is provided for patients and visitors directly outside the hospital entrance, including designated accessible (blue badge) bays.
      </div>

      <div class="flex flex-wrap items-center gap-3">
        <a href="https://www.google.com/maps/dir/?api=1&destination=Nuffield+Health+Brentwood+Hospital,Shenfield+Road,Brentwood,Essex,CM15+8EH" target="_blank" rel="noopener noreferrer" class="bg-white hover:bg-slate-50 text-[#1B4965] border border-slate-300 px-4 py-2.5 rounded-lg text-xs font-bold transition-colors inline-flex items-center gap-1.5 shadow-2xs">
          <span>Google Maps Directions &rarr;</span>
        </a>
        <a href="https://www.nuffieldhealth.com/consultants/mr-shivakumar-shankar" target="_blank" rel="noopener noreferrer" class="bg-white hover:bg-slate-50 text-slate-800 border border-slate-300 px-4 py-2.5 rounded-lg text-xs font-bold transition-colors inline-flex items-center gap-1.5 shadow-2xs">
          <span>Official Nuffield Consultant Profile &rarr;</span>
        </a>
      </div>
    </div>
  </section>

  <!-- 7. FREQUENTLY ASKED QUESTIONS -->
  <section class="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-xs mb-12">
    <div class="max-w-4xl">
      <span class="text-xs font-bold uppercase tracking-wider text-[#1B4965] bg-[#EAF1F6] px-3 py-1 rounded-full mb-3 inline-block">
        Patient Guidance
      </span>
      <h2 class="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-6 tracking-tight">
        Frequently Asked Questions: Nuffield Health Brentwood Hospital
      </h2>

      <div class="space-y-4">
        ${NUFFIELD_BRENTWOOD_FAQS.map((faq, i) => `
          <div class="p-4 sm:p-5 rounded-xl border border-slate-200 bg-slate-50/50">
            <h3 class="text-sm sm:text-base font-bold text-slate-900 mb-2">
              ${faq.question}
            </h3>
            <p class="text-xs sm:text-sm text-slate-600 leading-relaxed">
              ${faq.answer}
            </p>
          </div>
        `).join('')}
      </div>
    </div>
  </section>

  <!-- 8. CONTEXTUAL INTERNAL LINKS & CLINICAL PATHWAYS -->
  <section class="p-6 sm:p-8 bg-slate-50 rounded-2xl border border-slate-200 mb-8">
    <h3 class="text-lg font-black text-slate-900 mb-4">
      Explore Related Procedures &amp; Practice Locations
    </h3>
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
      <a href="/robotic-hip-replacement" class="p-3 bg-white hover:bg-[#EAF1F6] rounded-xl font-bold text-slate-800 hover:text-[#1B4965] border border-slate-200 transition-colors">
        Robotic Hip Replacement &rarr;
      </a>
      <a href="/robotic-knee-replacement" class="p-3 bg-white hover:bg-[#EAF1F6] rounded-xl font-bold text-slate-800 hover:text-[#1B4965] border border-slate-200 transition-colors">
        Robotic Knee Replacement &rarr;
      </a>
      <a href="/partial-knee-replacement" class="p-3 bg-white hover:bg-[#EAF1F6] rounded-xl font-bold text-slate-800 hover:text-[#1B4965] border border-slate-200 transition-colors">
        Partial Knee Replacement &rarr;
      </a>
      <a href="/revision-hip-replacement" class="p-3 bg-white hover:bg-[#EAF1F6] rounded-xl font-bold text-slate-800 hover:text-[#1B4965] border border-slate-200 transition-colors">
        Revision Hip Replacement &rarr;
      </a>
      <a href="/hip-replacement" class="p-3 bg-white hover:bg-[#EAF1F6] rounded-xl font-bold text-slate-800 hover:text-[#1B4965] border border-slate-200 transition-colors">
        Total Hip Replacement &rarr;
      </a>
      <a href="/knee-replacement" class="p-3 bg-white hover:bg-[#EAF1F6] rounded-xl font-bold text-slate-800 hover:text-[#1B4965] border border-slate-200 transition-colors">
        Total Knee Replacement &rarr;
      </a>
      <a href="/about-mr-shivakumar-shankar" class="p-3 bg-white hover:bg-[#EAF1F6] rounded-xl font-bold text-slate-800 hover:text-[#1B4965] border border-slate-200 transition-colors">
        About Mr Shivakumar Shankar &rarr;
      </a>
      <a href="/spire-hartswood-hospital" class="p-3 bg-white hover:bg-[#EAF1F6] rounded-xl font-bold text-slate-800 hover:text-[#1B4965] border border-slate-200 transition-colors">
        Spire Hartswood Hospital &rarr;
      </a>
      <a href="/book-consultation" class="p-3 bg-white hover:bg-[#EAF1F6] rounded-xl font-bold text-[#1B4965] border border-slate-200 transition-colors">
        Book Private Consultation &rarr;
      </a>
    </div>
  </section>
`;

const renderSpireHartswoodContent = () => `
  <!-- QUICK CONTACT & BOOKING ACTION BAR -->
  <div class="mb-10 p-6 bg-white rounded-2xl border border-slate-200 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
    <div>
      <span class="text-xs uppercase font-extrabold text-[#1B4965] tracking-wider block mb-1">
        Spire Hartswood Hospital &bull; Direct Appointments
      </span>
      <h2 class="text-xl font-black text-slate-900">
        Schedule a Private Consultation with Mr Shivakumar Shankar
      </h2>
      <p class="text-xs text-slate-600 mt-1 max-w-2xl leading-relaxed">
        Eagle Way, Great Warley, Brentwood, Essex CM13 3LE. Main Hospital: <strong>01277 266 766</strong> &bull; Appointments: <strong>01277 266 777</strong> &bull; Practice Secretary (Remya Rexlin): <strong>07587 765888</strong>.
      </p>
    </div>
    <div class="flex flex-wrap items-center gap-3 shrink-0">
      <a
        href="https://appointments.spirehealthcare.com/?c=C6038414"
        target="_blank"
        rel="noopener noreferrer"
        class="bg-[#1B4965] hover:bg-[#13364B] text-white px-5 py-2.5 rounded-lg text-xs font-bold transition-all shadow-xs flex items-center gap-1.5"
      >
        <span>Spire Online Portal</span>
        <span>&rarr;</span>
      </a>
      <a
        href="/book-consultation"
        class="bg-slate-100 hover:bg-slate-200 text-slate-800 px-5 py-2.5 rounded-lg text-xs font-bold transition-all shadow-xs"
      >
        Request Clinic Appointment
      </a>
    </div>
  </div>

  <!-- KEY CLINICAL METRICS & FACILITY HIGHLIGHTS -->
  <section class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
    <div class="p-5 bg-white rounded-xl border border-slate-200 shadow-2xs">
      <div class="text-[11px] font-bold uppercase text-[#1B4965] tracking-wider mb-1">Location &amp; Access</div>
      <div class="text-base font-black text-slate-900 mb-1">Eagle Way, Great Warley</div>
      <p class="text-xs text-slate-600 leading-relaxed">Brentwood CM13 3LE. Generous free on-site parking. 5 minutes from M25 (J28/J29) and Brentwood Station.</p>
    </div>
    <div class="p-5 bg-white rounded-xl border border-slate-200 shadow-2xs">
      <div class="text-[11px] font-bold uppercase text-[#1B4965] tracking-wider mb-1">Hip &amp; Knee Technology</div>
      <div class="text-base font-black text-slate-900 mb-1">Optical Computer Navigation</div>
      <p class="text-xs text-slate-600 leading-relaxed">Conventional and computer-navigated hip and knee replacement; avoids intramedullary rods; does not routinely require a separate pre-operative planning CT scan.</p>
    </div>
    <div class="p-5 bg-white rounded-xl border border-slate-200 shadow-2xs">
      <div class="text-[11px] font-bold uppercase text-amber-800 tracking-wider mb-1">Technology Note</div>
      <div class="text-base font-black text-slate-900 mb-1">Optical Navigation Centre</div>
      <p class="text-xs text-slate-600 leading-relaxed">Spire offers conventional and computer-navigated hip and knee replacement; MAKO robotic-assisted surgery is not currently available at Spire Hartswood.</p>
    </div>
    <div class="p-5 bg-white rounded-xl border border-slate-200 shadow-2xs">
      <div class="text-[11px] font-bold uppercase text-[#1B4965] tracking-wider mb-1">Inpatient Care</div>
      <div class="text-base font-black text-slate-900 mb-1">Private En-Suite Rooms</div>
      <p class="text-xs text-slate-600 leading-relaxed">Laminar-flow ultra-clean theatres, dedicated inpatient physiotherapy department, and peaceful parkland setting.</p>
    </div>
  </section>

  <!-- 1. ESTABLISHED PRIVATE PRACTICE IN BRENTWOOD -->
  <section class="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-xs mb-10">
    <div class="max-w-4xl">
      <span class="text-xs font-bold uppercase tracking-wider text-[#1B4965] bg-[#EAF1F6] px-3 py-1 rounded-full mb-3 inline-block">
        Established Private Practice
      </span>
      <h2 class="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-4 tracking-tight">
        Established Private Orthopaedic Consultations in Brentwood, Essex
      </h2>
      <p class="text-sm sm:text-base text-slate-700 leading-relaxed mb-4">
        Mr Shivakumar Shankar has established a longstanding, trusted private orthopaedic practice at Spire Hartswood Hospital on Eagle Way in Great Warley, Brentwood. As an experienced Consultant Orthopaedic Surgeon with substantive NHS leadership roles across Barking, Havering and Redbridge University Hospitals NHS Trust (BHRUT)—including Interim &amp; Acting Clinical Lead and Clinical Director for Trauma and Orthopaedics—Mr Shankar provides comprehensive consultant-led care for patients throughout Essex and London.
      </p>
      <p class="text-sm sm:text-base text-slate-700 leading-relaxed mb-4">
        At Spire Hartswood Hospital, patients benefit from a complete, unhurried consultant pathway. Mr Shankar personally evaluates each patient, takes a comprehensive clinical history, performs targeted physical examinations, interprets diagnostic X-rays and MRI scans, carries out all surgical operations personally, and conducts all post-operative reviews on the hospital ward and in the outpatient department.
      </p>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t border-slate-100 text-xs text-slate-700">
        <div class="p-3 bg-slate-50 rounded-lg">
          <strong class="block text-slate-900 mb-0.5">3,000+ Joint Arthroplasties</strong>
          High-volume surgeon performing hip and knee replacements across manual, computer-assisted, and robotic modalities.
        </div>
        <div class="p-3 bg-slate-50 rounded-lg">
          <strong class="block text-slate-900 mb-0.5">1,200+ Knee Arthroscopies</strong>
          Substantial experience in keyhole meniscal repair, joint debridement, and cartilage preservation.
        </div>
        <div class="p-3 bg-slate-50 rounded-lg">
          <strong class="block text-slate-900 mb-0.5">GMC Specialist Register</strong>
          GMC Reference 6038414 &bull; CCT in Trauma &amp; Orthopaedics &bull; Postgraduate Diploma in CAOS Arthroplasty.
        </div>
      </div>
    </div>
  </section>

  <!-- 2. CLINICAL SERVICES OFFERED AT SPIRE HARTSWOOD -->
  <section class="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-xs mb-10">
    <div class="max-w-4xl">
      <span class="text-xs font-bold uppercase tracking-wider text-[#1B4965] bg-[#EAF1F6] px-3 py-1 rounded-full mb-3 inline-block">
        Clinical Services &amp; Arthroplasty
      </span>
      <h2 class="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-4 tracking-tight">
        Specialist Hip &amp; Knee Treatments at Spire Hartswood Hospital
      </h2>
      <p class="text-sm sm:text-base text-slate-700 leading-relaxed mb-6">
        At Spire Hartswood Hospital, Mr Shankar provides a full range of adult joint reconstruction, arthroscopy, and non-surgical interventional treatments:
      </p>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div class="p-5 rounded-xl border border-slate-200 bg-slate-50/50 space-y-2">
          <h3 class="text-base font-bold text-slate-900 flex items-center gap-2">
            <span class="w-2 h-2 rounded-full bg-[#1B4965]"></span>
            Computer-Navigated Hip &amp; Knee Replacement
          </h3>
          <p class="text-xs text-slate-600 leading-relaxed">
            Intra-operative optical infrared tracking calculating live limb mechanical axes, component orientation, and joint gap symmetry. Avoids breaching the femoral intramedullary canal, lowering intramedullary pressure rises. Requires no pre-operative CT scan radiation.
          </p>
          <a href="/computer-assisted-knee-replacement" class="text-xs font-bold text-[#1B4965] hover:underline inline-block pt-1">
            Learn more about Computer Navigation &rarr;
          </a>
        </div>

        <div class="p-5 rounded-xl border border-slate-200 bg-slate-50/50 space-y-2">
          <h3 class="text-base font-bold text-slate-900 flex items-center gap-2">
            <span class="w-2 h-2 rounded-full bg-[#1B4965]"></span>
            Conventional Total Hip Replacement
          </h3>
          <p class="text-xs text-slate-600 leading-relaxed">
            Proven hip replacement replacing the arthritic femoral head and acetabulum with durable ceramic and cross-linked polyethylene components. Muscle-sparing approaches (direct anterior, Rottinger) and posterior approaches restoring natural hip mechanics.
          </p>
          <a href="/hip-replacement" class="text-xs font-bold text-[#1B4965] hover:underline inline-block pt-1">
            Explore Total Hip Replacement &rarr;
          </a>
        </div>

        <div class="p-5 rounded-xl border border-slate-200 bg-slate-50/50 space-y-2">
          <h3 class="text-base font-bold text-slate-900 flex items-center gap-2">
            <span class="w-2 h-2 rounded-full bg-[#1B4965]"></span>
            Conventional Total Knee Replacement
          </h3>
          <p class="text-xs text-slate-600 leading-relaxed">
            Reliable mechanical resurfacing of femoral and tibial joint surfaces, correcting bow-leg (varus) or knock-knee (valgus) deformities, backed by extensive National Joint Registry data demonstrating excellent 15- to 20-year survivorship.
          </p>
          <a href="/knee-replacement" class="text-xs font-bold text-[#1B4965] hover:underline inline-block pt-1">
            Explore Total Knee Replacement &rarr;
          </a>
        </div>

        <div class="p-5 rounded-xl border border-slate-200 bg-slate-50/50 space-y-2">
          <h3 class="text-base font-bold text-slate-900 flex items-center gap-2">
            <span class="w-2 h-2 rounded-full bg-[#1B4965]"></span>
            Partial (Unicompartmental) Knee Replacement
          </h3>
          <p class="text-xs text-slate-600 leading-relaxed">
            Precision resurfacing limited to either the medial or lateral compartment. Preserves both native cruciate ligaments (ACL and PCL) and healthy cartilage, enabling normal joint proprioception, smaller incisions, and swift functional return.
          </p>
          <a href="/partial-knee-replacement" class="text-xs font-bold text-[#1B4965] hover:underline inline-block pt-1">
            Explore Partial Knee Arthroplasty &rarr;
          </a>
        </div>

        <div class="p-5 rounded-xl border border-slate-200 bg-slate-50/50 space-y-2">
          <h3 class="text-base font-bold text-slate-900 flex items-center gap-2">
            <span class="w-2 h-2 rounded-full bg-slate-600"></span>
            Knee Arthroscopy &amp; Meniscal Repair
          </h3>
          <p class="text-xs text-slate-600 leading-relaxed">
            Minimally invasive keyhole procedures for meniscal tears, chondral flaps, loose bodies, and persistent mechanical symptoms. Day-case admission with rapid return to daily mobility and sports-specific rehabilitation.
          </p>
          <a href="/knee-arthroscopy" class="text-xs font-bold text-[#1B4965] hover:underline inline-block pt-1">
            Learn more about Knee Arthroscopy &rarr;
          </a>
        </div>

        <div class="p-5 rounded-xl border border-slate-200 bg-slate-50/50 space-y-2">
          <h3 class="text-base font-bold text-slate-900 flex items-center gap-2">
            <span class="w-2 h-2 rounded-full bg-slate-600"></span>
            Image-Guided Hip &amp; Knee Injections
          </h3>
          <p class="text-xs text-slate-600 leading-relaxed">
            Ultrasound- and fluoroscopy-guided local anaesthetic and corticosteroid injections. Serves as a vital diagnostic tool to differentiate hip osteoarthritis from referred lumbar spine pain, while delivering effective anti-inflammatory symptom relief.
          </p>
          <a href="/hip-replacement" class="text-xs font-bold text-[#1B4965] hover:underline inline-block pt-1">
            Explore Joint Injections &rarr;
          </a>
        </div>

        <div class="p-5 rounded-xl border border-slate-200 bg-slate-50/50 space-y-2">
          <h3 class="text-base font-bold text-slate-900 flex items-center gap-2">
            <span class="w-2 h-2 rounded-full bg-purple-700"></span>
            Selected Revision Hip Replacement Surgery
          </h3>
          <p class="text-xs text-slate-600 leading-relaxed">
            Revision hip procedures suitable for the facilities and perioperative support available at private hospitals are undertaken by Mr Shankar following individual clinical assessment and appropriate pre-operative investigations. These include selected revision hip replacement procedures for implant loosening, wear, instability or other mechanical problems, depending on the complexity of the case and suitability for the hospital.
          </p>
          <a href="/revision-hip-replacement" class="text-xs font-bold text-[#1B4965] hover:underline inline-block pt-1">
            Explore Revision Hip Surgery &rarr;
          </a>
        </div>
      </div>
    </div>
  </section>

  <!-- 3. TECHNOLOGY CLARIFICATION: NAVIGATION VS ROBOTICS -->
  <section class="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-xs mb-10">
    <div class="max-w-4xl">
      <span class="text-xs font-bold uppercase tracking-wider text-amber-800 bg-amber-50 px-3 py-1 rounded-full mb-3 inline-block border border-amber-200">
        Clinical Technology Clarification
      </span>
      <h2 class="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-4 tracking-tight">
        Surgical Technology Distinction: Optical Navigation vs MAKO Robotics
      </h2>
      <p class="text-sm sm:text-base text-slate-700 leading-relaxed mb-4">
        To provide complete transparency for patients and referring general practitioners, Mr Shankar clearly distinguishes the surgical technologies available across his private practice locations in Brentwood:
      </p>

      <div class="p-5 rounded-xl bg-amber-50/70 border border-amber-200 text-xs sm:text-sm text-slate-800 mb-6 space-y-3">
        <p class="font-bold text-amber-950">
          Important Notice Regarding MAKO Robotic Surgery:
        </p>
        <p class="leading-relaxed">
          Spire Hartswood Hospital offers <strong>conventional and optical computer-navigated hip and knee replacement surgery</strong>; <strong>MAKO robotic-assisted surgery is not currently available at Spire Hartswood</strong>. Computer navigation provides digital angular and gap readouts to assist the surgeon's manual instrumentation without requiring a pre-operative CT scan or robotic arm.
        </p>
        <p class="leading-relaxed">
          Patients who specifically seek <strong>Stryker MAKO robotic-arm assisted hip or knee replacement</strong> are treated by Mr Shankar at <strong>Nuffield Health Brentwood Hospital</strong> on Shenfield Road (located less than 3 miles from Spire Hartswood) or within his NHS service at Barking, Havering and Redbridge University Hospitals NHS Trust (BHRUT).
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-5 text-xs text-slate-700">
        <div class="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
          <strong class="text-slate-900 block text-sm">Spire Hartswood Hospital (Navigation &amp; Conventional)</strong>
          <ul class="space-y-1">
            <li>&bull; Conventional and computer-navigated hip and knee replacement</li>
            <li>&bull; Optical infrared cameras and tracker arrays in theatre</li>
            <li>&bull; Live digital display of mechanical axis and gap balance</li>
            <li>&bull; Avoids breaching the femoral marrow canal (no intramedullary rods)</li>
            <li>&bull; <strong>No pre-operative CT scan radiation required</strong></li>
            <li>&bull; MAKO robotic-assisted surgery not currently available at Spire Hartswood</li>
          </ul>
        </div>
        <div class="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
          <strong class="text-slate-900 block text-sm">Nuffield Health Brentwood Hospital (MAKO Robotics)</strong>
          <ul class="space-y-1">
            <li>&bull; Pre-operative low-dose 3D CT scan and virtual modelling</li>
            <li>&bull; Surgeon-guided robotic arm with active stereotactic haptic boundaries</li>
            <li>&bull; Real-time dynamic soft-tissue gap balancing</li>
            <li>&bull; Available for MAKO Total Hip, Total Knee &amp; Partial Knee</li>
            <li>&bull; Located on Shenfield Road, Brentwood CM15 8EH</li>
          </ul>
        </div>
      </div>
    </div>
  </section>

  <!-- 4. OPERATING THEATRES & REHABILITATION -->
  <section class="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-xs mb-10">
    <div class="max-w-4xl">
      <span class="text-xs font-bold uppercase tracking-wider text-[#1B4965] bg-[#EAF1F6] px-3 py-1 rounded-full mb-3 inline-block">
        Hospital Infrastructure
      </span>
      <h2 class="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-4 tracking-tight">
        Laminar Flow Theatres, Fast-Track Imaging &amp; Dedicated Rehabilitation
      </h2>
      <p class="text-sm sm:text-base text-slate-700 leading-relaxed mb-4">
        Spire Hartswood Hospital provides state-of-the-art medical and inpatient facilities in a tranquil, wooded setting in Great Warley:
      </p>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-5 text-xs text-slate-700 mb-6">
        <div class="p-4 rounded-xl bg-slate-50 border border-slate-200">
          <strong class="text-slate-900 block text-sm mb-1">Ultra-Clean Laminar Flow Theatres</strong>
          Specialised orthopaedic operating suites equipped with HEPA-filtered laminar airflow canopies, maintaining exceptionally low airborne particulate levels to minimise surgical site infection risk.
        </div>
        <div class="p-4 rounded-xl bg-slate-50 border border-slate-200">
          <strong class="text-slate-900 block text-sm mb-1">On-Site Diagnostic Imaging</strong>
          Rapid-access imaging suite including 1.5T MRI, digital weight-bearing X-rays, multi-slice CT scanning, and musculoskeletal ultrasound.
        </div>
        <div class="p-4 rounded-xl bg-slate-50 border border-slate-200">
          <strong class="text-slate-900 block text-sm mb-1">Inpatient Physiotherapy Team</strong>
          Experienced orthopaedic physiotherapists assist patients with early mobilisation on the day of surgery, providing tailored gait training, stair negotiation practice, and home exercise protocols.
        </div>
        <div class="p-4 rounded-xl bg-slate-50 border border-slate-200">
          <strong class="text-slate-900 block text-sm mb-1">Private En-Suite Recovery Rooms</strong>
          Comfortable private inpatient bedrooms featuring en-suite bathroom facilities, flat-screen television, free Wi-Fi, peaceful garden views, and 24-hour medical and nursing care.
        </div>
      </div>
    </div>
  </section>

  <!-- 5. BOOKING PATHWAYS: INSURED & SELF-PAY -->
  <section class="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-xs mb-10">
    <div class="max-w-4xl">
      <span class="text-xs font-bold uppercase tracking-wider text-[#1B4965] bg-[#EAF1F6] px-3 py-1 rounded-full mb-3 inline-block">
        Consultation &amp; Funding Pathways
      </span>
      <h2 class="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-4 tracking-tight">
        Patient Booking Pathways: Insured Care &amp; Fixed-Price Self-Funding
      </h2>
      <p class="text-sm sm:text-base text-slate-700 leading-relaxed mb-6">
        Spire Hartswood Hospital accommodates both privately insured and self-funding patients with transparent pricing:
      </p>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div class="p-5 rounded-xl border border-slate-200 bg-slate-50/50">
          <h3 class="text-base font-bold text-slate-900 mb-2">Private Medical Insurance</h3>
          <p class="text-xs text-slate-600 leading-relaxed mb-3">
            Mr Shankar is fee-assured and recognised across all major UK health insurance providers:
          </p>
          <ul class="text-xs text-slate-700 space-y-1 mb-4">
            <li>&bull; <strong>Bupa</strong> (Consultant ID: 038414 / Spire Hartswood listed)</li>
            <li>&bull; <strong>AXA Health</strong>, <strong>Aviva</strong>, <strong>Vitality</strong></li>
            <li>&bull; <strong>WPA</strong>, <strong>Cigna</strong>, <strong>Healix</strong>, <strong>Police Mutual</strong></li>
          </ul>
          <p class="text-xs text-slate-500 italic">
            Please obtain an authorisation code from your insurer prior to attending. A GP referral letter is generally required by insurers.
          </p>
        </div>

        <div class="p-5 rounded-xl border border-slate-200 bg-slate-50/50">
          <h3 class="text-base font-bold text-slate-900 mb-2">Self-Pay Fixed-Price Packages</h3>
          <p class="text-xs text-slate-600 leading-relaxed mb-3">
            Spire Healthcare provides transparent, all-inclusive package pricing for surgical joint replacement:
          </p>
          <ul class="text-xs text-slate-700 space-y-1 mb-4">
            <li>&bull; <strong>Initial Consultation:</strong> £250</li>
            <li>&bull; <strong>Follow-up Consultation:</strong> £200</li>
            <li>&bull; <strong>Fixed-Price Surgery:</strong> Covers surgeon fee, anaesthetist fee, operating theatre time, prosthetic implants, private accommodation, medications, and physiotherapy.</li>
            <li>&bull; <strong>Direct Self-Referral:</strong> Self-paying patients do not strictly require a GP referral letter.</li>
          </ul>
          <p class="text-xs text-slate-500 italic">
            Spire Healthcare offers interest-bearing and interest-free finance options to help spread treatment charges over time.
          </p>
        </div>
      </div>

      <div class="p-4 rounded-xl bg-slate-100 border border-slate-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <span class="text-xs font-bold text-slate-900 block">Hospital Appointments &amp; Enquiries:</span>
          <span class="text-xs text-slate-600">Telephone <strong>01277 266 766</strong> (Appointments: <strong>01277 266 777</strong>) &bull; Practice Secretary: <strong>07587 765888</strong></span>
        </div>
        <a
          href="https://appointments.spirehealthcare.com/?c=C6038414"
          target="_blank"
          rel="noopener noreferrer"
          class="bg-[#1B4965] hover:bg-[#13364B] text-white px-4 py-2 rounded-lg text-xs font-bold shrink-0 transition-colors"
        >
          Book on Spire Healthcare &rarr;
        </a>
      </div>
    </div>
  </section>

  <!-- 6. LOCATION, TRAVEL & PARKING -->
  <section class="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-xs mb-10">
    <div class="max-w-4xl">
      <span class="text-xs font-bold uppercase tracking-wider text-[#1B4965] bg-[#EAF1F6] px-3 py-1 rounded-full mb-3 inline-block">
        Travel &amp; Directions
      </span>
      <h2 class="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-4 tracking-tight">
        Hospital Address, Directions &amp; Free On-Site Parking
      </h2>
      <p class="text-sm sm:text-base text-slate-700 leading-relaxed mb-6">
        Spire Hartswood Hospital is situated in Great Warley, Brentwood, Essex, in peaceful landscaped grounds with outstanding road access:
      </p>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-5 text-xs text-slate-700 mb-6">
        <div class="p-4 rounded-xl bg-slate-50 border border-slate-200">
          <strong class="text-slate-900 block text-sm mb-1">Hospital Address</strong>
          <p>Spire Hartswood Hospital<br />Eagle Way, Great Warley<br />Brentwood, Essex<br /><strong>CM13 3LE</strong></p>
        </div>
        <div class="p-4 rounded-xl bg-slate-50 border border-slate-200">
          <strong class="text-slate-900 block text-sm mb-1">Road &amp; Motorway Access</strong>
          <p>Superbly positioned close to the <strong>M25 (Junction 28 &amp; 29)</strong> and <strong>A12</strong>. Accessible within 15–20 minutes from Upminster, Hornchurch, Romford, Basildon, and Chelmsford.</p>
        </div>
        <div class="p-4 rounded-xl bg-slate-50 border border-slate-200">
          <strong class="text-slate-900 block text-sm mb-1">Rail &amp; Public Transport</strong>
          <p><strong>Brentwood Station:</strong> Approx. 5 minutes by car or taxi (Elizabeth Line).<br /><strong>Shenfield Station:</strong> Approx. 10 minutes by taxi (Elizabeth Line &amp; Greater Anglia mainline).</p>
        </div>
      </div>

      <div class="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-900 mb-4">
        <strong>Complimentary Parking:</strong> Generous free on-site parking is situated directly outside the hospital entrance, with step-free accessible parking spaces immediately adjoining reception.
      </div>

      <div class="flex flex-wrap items-center gap-3">
        <a href="https://www.google.com/maps/dir/?api=1&destination=Spire+Hartswood+Hospital,Eagle+Way,Great+Warley,Brentwood,Essex,CM13+3LE" target="_blank" rel="noopener noreferrer" class="bg-white hover:bg-slate-50 text-[#1B4965] border border-slate-300 px-4 py-2.5 rounded-lg text-xs font-bold transition-colors inline-flex items-center gap-1.5 shadow-2xs">
          <span>Google Maps Directions &rarr;</span>
        </a>
        <a href="https://www.spirehealthcare.com/consultant-profiles/mr-shivakumar-shankar-c6038414/" target="_blank" rel="noopener noreferrer" class="bg-white hover:bg-slate-50 text-slate-800 border border-slate-300 px-4 py-2.5 rounded-lg text-xs font-bold transition-colors inline-flex items-center gap-1.5 shadow-2xs">
          <span>Official Spire Consultant Profile &rarr;</span>
        </a>
      </div>
    </div>
  </section>

  <!-- 7. FREQUENTLY ASKED QUESTIONS -->
  <section class="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-xs mb-12">
    <div class="max-w-4xl">
      <span class="text-xs font-bold uppercase tracking-wider text-[#1B4965] bg-[#EAF1F6] px-3 py-1 rounded-full mb-3 inline-block">
        Patient Guidance
      </span>
      <h2 class="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-6 tracking-tight">
        Frequently Asked Questions: Spire Hartswood Hospital
      </h2>

      <div class="space-y-4">
        ${SPIRE_HARTSWOOD_FAQS.map((faq, i) => `
          <div class="p-4 sm:p-5 rounded-xl border border-slate-200 bg-slate-50/50">
            <h3 class="text-sm sm:text-base font-bold text-slate-900 mb-2">
              ${faq.question}
            </h3>
            <p class="text-xs sm:text-sm text-slate-600 leading-relaxed">
              ${faq.answer}
            </p>
          </div>
        `).join('')}
      </div>
    </div>
  </section>

  <!-- 8. CONTEXTUAL INTERNAL LINKS & CLINICAL PATHWAYS -->
  <section class="p-6 sm:p-8 bg-slate-50 rounded-2xl border border-slate-200 mb-8">
    <h3 class="text-lg font-black text-slate-900 mb-4">
      Explore Related Procedures &amp; Practice Locations
    </h3>
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
      <a href="/computer-assisted-knee-replacement" class="p-3 bg-white hover:bg-[#EAF1F6] rounded-xl font-bold text-slate-800 hover:text-[#1B4965] border border-slate-200 transition-colors">
        Computer-Navigated Knee &rarr;
      </a>
      <a href="/revision-hip-replacement" class="p-3 bg-white hover:bg-[#EAF1F6] rounded-xl font-bold text-slate-800 hover:text-[#1B4965] border border-slate-200 transition-colors">
        Revision Hip Replacement &rarr;
      </a>
      <a href="/hip-replacement" class="p-3 bg-white hover:bg-[#EAF1F6] rounded-xl font-bold text-slate-800 hover:text-[#1B4965] border border-slate-200 transition-colors">
        Total Hip Replacement &rarr;
      </a>
      <a href="/knee-replacement" class="p-3 bg-white hover:bg-[#EAF1F6] rounded-xl font-bold text-slate-800 hover:text-[#1B4965] border border-slate-200 transition-colors">
        Total Knee Replacement &rarr;
      </a>
      <a href="/partial-knee-replacement" class="p-3 bg-white hover:bg-[#EAF1F6] rounded-xl font-bold text-slate-800 hover:text-[#1B4965] border border-slate-200 transition-colors">
        Partial Knee Replacement &rarr;
      </a>
      <a href="/nuffield-brentwood-hospital" class="p-3 bg-white hover:bg-[#EAF1F6] rounded-xl font-bold text-slate-800 hover:text-[#1B4965] border border-slate-200 transition-colors">
        Nuffield Health Brentwood &rarr;
      </a>
      <a href="/about-mr-shivakumar-shankar" class="p-3 bg-white hover:bg-[#EAF1F6] rounded-xl font-bold text-slate-800 hover:text-[#1B4965] border border-slate-200 transition-colors">
        About Mr Shivakumar Shankar &rarr;
      </a>
      <a href="/reviews" class="p-3 bg-white hover:bg-[#EAF1F6] rounded-xl font-bold text-slate-800 hover:text-[#1B4965] border border-slate-200 transition-colors">
        Patient Reviews &amp; Outcomes &rarr;
      </a>
      <a href="/book-consultation" class="p-3 bg-white hover:bg-[#EAF1F6] rounded-xl font-bold text-[#1B4965] border border-slate-200 transition-colors">
        Book Private Consultation &rarr;
      </a>
    </div>
  </section>
`;

const renderQueensHospitalContent = () => `
  <!-- QUICK CONTACT & TRUST ACTION BAR -->
  <div class="mb-10 p-6 bg-white rounded-2xl border border-slate-200 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
    <div>
      <span class="text-xs uppercase font-extrabold text-[#1B4965] tracking-wider block mb-1">
        BHRUT NHS Trust &bull; Major Acute Hospital &amp; Regional Trauma Centre
      </span>
      <h2 class="text-xl font-black text-slate-900">
        Queen's Hospital, Romford &bull; Mr Shivakumar Shankar
      </h2>
      <p class="text-xs text-slate-600 mt-1 max-w-2xl leading-relaxed">
        Rom Valley Way, Romford, Greater London / Essex RM7 0AG. Trust Switchboard: <strong>01708 435000</strong> &bull; Substantive NHS Consultant in Trauma &amp; Orthopaedics &bull; Private Practice Secretary (Remya Rexlin): <strong>07587 765888</strong>.
      </p>
    </div>
    <div class="flex flex-wrap items-center gap-3 shrink-0">
      <a
        href="#referral-pathway"
        class="bg-[#1B4965] hover:bg-[#13364B] text-white px-5 py-2.5 rounded-lg text-xs font-bold transition-all shadow-xs flex items-center gap-1.5"
      >
        <span>NHS e-RS Referral Guide</span>
        <span>&darr;</span>
      </a>
      <a
        href="/book-consultation"
        class="bg-[#E8A24C] hover:bg-[#D99136] text-white px-5 py-2.5 rounded-lg text-xs font-bold transition-all shadow-xs"
      >
        Private Consultation Option
      </a>
    </div>
  </div>

  <!-- KEY METRICS GRID -->
  <section class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
    <div class="p-5 bg-white rounded-xl border border-slate-200 shadow-2xs">
      <div class="text-[11px] font-bold uppercase text-[#1B4965] tracking-wider mb-1">NHS Consultant Since 2017</div>
      <div class="text-base font-black text-slate-900 mb-1">Substantive BHRUT Post</div>
      <p class="text-xs text-slate-600 leading-relaxed">Former Clinical Director &amp; NHS Clinical Lead for Trauma and Orthopaedics; Femur Fracture &amp; Infection Control Lead.</p>
    </div>
    <div class="p-5 bg-white rounded-xl border border-slate-200 shadow-2xs">
      <div class="text-[11px] font-bold uppercase text-emerald-700 tracking-wider mb-1">Trauma Centre Context</div>
      <div class="text-base font-black text-slate-900 mb-1">Major Acute Hospital</div>
      <p class="text-xs text-slate-600 leading-relaxed">Regional acute trauma centre delivering 24/7 emergency surgical care, fragility fracture management, and peri-prosthetic fracture repair.</p>
    </div>
    <div class="p-5 bg-white rounded-xl border border-slate-200 shadow-2xs">
      <div class="text-[11px] font-bold uppercase text-[#1B4965] tracking-wider mb-1">Complex Revision (NHS)</div>
      <div class="text-base font-black text-slate-900 mb-1">BHRUT Trust-Level Scope</div>
      <p class="text-xs text-slate-600 leading-relaxed">Complex revision hip replacement and reconstruction personally undertaken by Mr Shankar with MDT perioperative support.</p>
    </div>
    <div class="p-5 bg-white rounded-xl border border-slate-200 shadow-2xs">
      <div class="text-[11px] font-bold uppercase text-[#1B4965] tracking-wider mb-1">Location &amp; Access</div>
      <div class="text-base font-black text-slate-900 mb-1">Rom Valley Way, Romford</div>
      <p class="text-xs text-slate-600 leading-relaxed">RM7 0AG. Close to Romford Station (Elizabeth Line). Multi-storey parking and direct TfL bus routes (5, 128, 175, 193, 365, 496, 498, 499).</p>
    </div>
  </section>

  <!-- 1. SUBSTANTIVE NHS CONSULTANT PRACTICE & LEADERSHIP -->
  <section class="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-xs mb-10">
    <div class="max-w-4xl">
      <span class="text-xs font-bold uppercase tracking-wider text-[#1B4965] bg-[#EAF1F6] px-3 py-1 rounded-full mb-3 inline-block">
        NHS Consultant Base &bull; Barking, Havering and Redbridge University Hospitals NHS Trust
      </span>
      <h2 class="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-4 tracking-tight">
        Consultant Hip &amp; Knee Surgeon in Romford — Substantive NHS Practice at Queen's Hospital
      </h2>
      <p class="text-sm sm:text-base text-slate-700 leading-relaxed mb-4">
        Queen's Hospital in Romford serves as the substantive NHS consultant base for Mr Shivakumar Shankar within Barking, Havering and Redbridge University Hospitals NHS Trust (BHRUT). Appointed as a substantive NHS Consultant in Trauma and Orthopaedics in 2017, Mr Shankar has dedicated years of clinical service to the communities of Havering, Barking and Dagenham, Redbridge, and <a href="/essex-hip-knee-surgeon" class="font-bold underline text-[#1B4965] hover:text-[#0A192F]">south-west Essex</a> (GMC Number: 6038414).
      </p>
      <p class="text-sm sm:text-base text-slate-700 leading-relaxed mb-4">
        Over his tenure at BHRUT, Mr Shankar has undertaken pivotal clinical leadership responsibilities. He has served as <strong>Clinical Director for Trauma and Orthopaedics</strong> and <strong>NHS Clinical Lead for Trauma and Orthopaedics</strong>, overseeing clinical governance, patient safety protocols, surgical training, and clinical effectiveness across the entire orthopaedic directorate. He has also fulfilled departmental lead roles as <strong>Clinical Lead for Femur Fracture Management</strong>—driving multidisciplinary pathway improvements for vulnerable elderly fracture patients—and <strong>Clinical Lead for Infection Control</strong>, implementing rigorous theatre protocols that uphold exemplary patient safety standards.
      </p>
      <p class="text-sm sm:text-base text-slate-700 leading-relaxed text-slate-600">
        Within the Trust, care is strategically coordinated across BHRUT's two main hospital sites: acute, emergency trauma, peri-prosthetic fracture management, <a href="/revision-hip-replacement" class="font-bold underline text-[#1B4965] hover:text-[#0A192F]">complex NHS revision hip reconstruction</a>, and outpatient assessment services operate at Queen's Hospital in Romford, while planned elective <a href="/hip-replacement" class="font-bold underline text-[#1B4965] hover:text-[#0A192F]">hip replacement</a>, <a href="/knee-replacement" class="font-bold underline text-[#1B4965] hover:text-[#0A192F]">knee replacement</a>, and MAKO robotic-assisted joint replacement operations are carried out at <a href="/king-george-hospital-goodmayes" class="font-bold underline text-[#1B4965] hover:text-[#0A192F]">King George Hospital's protected elective surgical centre in Goodmayes</a> (no elective hip or knee replacement or MAKO robotic surgery is performed at Queen's Hospital). Private consultations and surgery take place separately in Brentwood at <a href="/nuffield-brentwood-hospital" class="font-bold underline text-[#1B4965] hover:text-[#0A192F]">Nuffield Health Brentwood Hospital</a> and <a href="/spire-hartswood-hospital" class="font-bold underline text-[#1B4965] hover:text-[#0A192F]">Spire Hartswood Hospital</a>.
      </p>
    </div>
  </section>

  <!-- 2. CLINICAL SERVICES & ARTHROPLASTY SCOPE -->
  <section class="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-xs mb-10">
    <div class="max-w-4xl">
      <span class="text-xs font-bold uppercase tracking-wider text-[#1B4965] bg-[#EAF1F6] px-3 py-1 rounded-full mb-3 inline-block">
        Clinical Services
      </span>
      <h2 class="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-4 tracking-tight">
        NHS Orthopaedic Trauma, Fracture Care &amp; Outpatient Services at Queen's Hospital
      </h2>
      <p class="text-sm sm:text-base text-slate-700 leading-relaxed mb-6">
        As one of North East London's major acute hospitals and regional trauma centres, Queen's Hospital delivers comprehensive emergency trauma, fracture, and outpatient orthopaedic care:
      </p>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div class="p-5 rounded-xl bg-slate-50 border border-slate-200">
          <h3 class="text-base font-bold text-slate-900 mb-2">Acute Trauma &amp; Fracture Reconstruction</h3>
          <p class="text-xs text-slate-600 leading-relaxed">
            As a regional acute trauma centre, Queen's Hospital provides comprehensive 24/7 trauma care. Mr Shankar manages acute musculoskeletal injuries, complex peri-articular fractures, fragility hip fractures, and peri-prosthetic fractures around existing hip and knee replacements.
          </p>
        </div>
        <div class="p-5 rounded-xl bg-slate-50 border border-slate-200">
          <h3 class="text-base font-bold text-slate-900 mb-2">Arthroplasty Assessment &amp; BHRUT Elective Pathway</h3>
          <p class="text-xs text-slate-600 leading-relaxed">
            Outpatient clinical investigation and non-operative management for hip and knee arthritis at Queen's Hospital, with planned elective hip and knee replacement and MAKO robotic-assisted surgery carried out at King George Hospital's dedicated Elective Surgical Centre in Goodmayes.
          </p>
        </div>
        <div class="p-5 rounded-xl bg-slate-50 border border-slate-200">
          <h3 class="text-base font-bold text-slate-900 mb-2">Outpatient Fracture &amp; Arthroplasty Clinics</h3>
          <p class="text-xs text-slate-600 leading-relaxed">
            Specialist consultant-led outpatient clinics for new GP referrals, fracture follow-up, post-operative arthroplasty surveillance, and assessment of painful or failing previous joint replacements.
          </p>
        </div>
        <div class="p-5 rounded-xl bg-slate-50 border border-slate-200">
          <h3 class="text-base font-bold text-slate-900 mb-2">Multidisciplinary Collaboration</h3>
          <p class="text-xs text-slate-600 leading-relaxed">
            Close partnership with orthogeriatricians, specialist musculoskeletal physiotherapists, clinical nurse specialists, occupational therapists, and consultant microbiologists ensuring holistic patient care.
          </p>
        </div>
      </div>
    </div>
  </section>

  <!-- 3. REVISION HIP SURGERY ACROSS NHS & PRIVATE PRACTICE -->
  <section class="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-xs mb-10">
    <div class="max-w-4xl">
      <span class="text-xs font-bold uppercase tracking-wider text-[#1B4965] bg-[#EAF1F6] px-3 py-1 rounded-full mb-3 inline-block">
        Clinical Scope of Practice
      </span>
      <h2 class="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-4 tracking-tight">
        Revision Hip Surgery — Scope of Practice Across Private &amp; NHS Practice
      </h2>
      <p class="text-sm sm:text-base text-slate-700 leading-relaxed mb-4">
        Mr Shivakumar Shankar performs revision hip replacement surgery across both private and NHS hospital settings, with care structured according to patient clinical complexity, perioperative requirements, and institutional facilities:
      </p>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
        <div class="p-6 rounded-xl bg-[#EAF1F6] border border-blue-200">
          <span class="text-xs font-bold uppercase tracking-wider text-[#1B4965] block mb-2">
            NHS Hospital Practice &bull; BHRUT
          </span>
          <h3 className="text-lg font-black text-slate-900 mb-2">
            Complex Revision Hip Replacement &amp; Reconstruction
          </h3>
          <p class="text-xs text-slate-700 leading-relaxed mb-3">
            Mr Shankar undertakes complex revision hip replacement surgery and hip reconstruction within his NHS hospital practice at Barking, Havering and Redbridge University Hospitals NHS Trust (BHRUT).
          </p>
          <p class="text-xs text-slate-700 leading-relaxed">
            Within BHRUT, complex revision cases are managed with access to specialist multidisciplinary assessment, complex reconstruction resources (including modular revision stems, trabecular metal acetabular augments, cages, and bone graft substitutes), and dedicated perioperative support, including intensive care (ITU) and high-dependency (HDU) monitoring.
          </p>
        </div>
        <div class="p-6 rounded-xl bg-emerald-50 border border-emerald-200">
          <span class="text-xs font-bold uppercase tracking-wider text-emerald-800 block mb-2">
            Private Hospital Practice &bull; Brentwood
          </span>
          <h3 class="text-lg font-black text-slate-900 mb-2">
            Selected Revision Hip Surgery in Private Hospitals
          </h3>
          <p class="text-xs text-slate-700 leading-relaxed mb-3">
            At his private practice locations—Nuffield Health Brentwood Hospital and Spire Hartswood Hospital in Brentwood, Essex—revision hip procedures suitable for the facilities and perioperative support available at private hospitals are undertaken by Mr Shankar following individual clinical assessment and appropriate pre-operative investigations.
          </p>
          <p class="text-xs text-slate-700 leading-relaxed">
            These include selected revision hip replacement procedures for implant loosening, component wear, instability, or mechanical issues, depending on case complexity and hospital suitability.
          </p>
        </div>
      </div>
    </div>
  </section>

  <!-- 4. NHS REFERRAL PATHWAY (e-RS) -->
  <section id="referral-pathway" class="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-xs mb-10">
    <div class="max-w-4xl">
      <span class="text-xs font-bold uppercase tracking-wider text-[#1B4965] bg-[#EAF1F6] px-3 py-1 rounded-full mb-3 inline-block">
        Patient Referral Guide
      </span>
      <h2 class="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-4 tracking-tight">
        How NHS Patients Access Care via the NHS e-Referral Service (e-RS)
      </h2>
      <p class="text-sm sm:text-base text-slate-700 leading-relaxed mb-6">
        Under NHS Constitution rights, patients registered with an NHS GP in England have the right to choose the hospital and clinical team for their first consultant-led outpatient appointment:
      </p>
      <div class="space-y-4">
        <div class="p-4 rounded-xl bg-slate-50 border border-slate-200 flex items-start gap-4">
          <div class="w-8 h-8 rounded-full bg-[#1B4965] text-white flex items-center justify-center font-bold text-xs shrink-0">1</div>
          <div>
            <h3 class="text-sm font-bold text-slate-900 mb-1">Consult Your General Practitioner (GP)</h3>
            <p class="text-xs text-slate-600 leading-relaxed">
              Discuss your hip or knee joint symptoms, functional limitations, and conservative treatment history with your NHS GP. If surgical assessment is warranted, request a referral to the Trauma &amp; Orthopaedics department at BHRUT.
            </p>
          </div>
        </div>
        <div class="p-4 rounded-xl bg-slate-50 border border-slate-200 flex items-start gap-4">
          <div class="w-8 h-8 rounded-full bg-[#1B4965] text-white flex items-center justify-center font-bold text-xs shrink-0">2</div>
          <div>
            <h3 class="text-sm font-bold text-slate-900 mb-1">Named Consultant Referral via NHS e-RS</h3>
            <p class="text-xs text-slate-600 leading-relaxed">
              Your GP or practice administrative team submits your referral electronically through the NHS e-Referral Service (e-RS, formerly Choose &amp; Book), selecting Barking, Havering and Redbridge University Hospitals NHS Trust and naming <strong>Mr Shivakumar Shankar</strong> as the preferred consultant.
            </p>
          </div>
        </div>
        <div class="p-4 rounded-xl bg-slate-50 border border-slate-200 flex items-start gap-4">
          <div class="w-8 h-8 rounded-full bg-[#1B4965] text-white flex items-center justify-center font-bold text-xs shrink-0">3</div>
          <div>
            <h3 class="text-sm font-bold text-slate-900 mb-1">Clinical Triage &amp; Outpatient Appointment</h3>
            <p class="text-xs text-slate-600 leading-relaxed">
              Referrals are clinically evaluated based on severity. The Trust central booking office will contact you with booking options or invite you to book an appointment through the NHS App or online portal.
            </p>
          </div>
        </div>
        <div class="p-4 rounded-xl bg-slate-50 border border-slate-200 flex items-start gap-4">
          <div class="w-8 h-8 rounded-full bg-[#1B4965] text-white flex items-center justify-center font-bold text-xs shrink-0">4</div>
          <div>
            <h3 class="text-sm font-bold text-slate-900 mb-1">Alternative: Private Consultation Pathway</h3>
            <p class="text-xs text-slate-600 leading-relaxed">
              Patients seeking expedited consultant review without standard NHS waiting times can consult Mr Shankar privately at Nuffield Health Brentwood Hospital or Spire Hartswood Hospital in Brentwood, Essex. Contact his medical secretary (Remya Rexlin) on <strong>07587 765888</strong>.
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- 5. LOCATION, TRANSPORT & AMENITIES -->
  <section class="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-xs mb-10">
    <div class="max-w-4xl">
      <span class="text-xs font-bold uppercase tracking-wider text-[#1B4965] bg-[#EAF1F6] px-3 py-1 rounded-full mb-3 inline-block">
        Hospital Location &amp; Access
      </span>
      <h2 class="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-4 tracking-tight">
        Location, Public Transport &amp; Parking at Queen's Hospital Romford
      </h2>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
        <div class="p-5 rounded-xl bg-slate-50 border border-slate-200">
          <h3 class="text-base font-bold text-slate-900 mb-2">Hospital Address</h3>
          <p class="text-xs text-slate-700 leading-relaxed mb-2">
            Queen's Hospital<br />
            Rom Valley Way<br />
            Romford, Greater London / Essex<br />
            <strong>RM7 0AG</strong>
          </p>
          <p class="text-xs text-slate-500">Main Switchboard: 01708 435000</p>
        </div>
        <div class="p-5 rounded-xl bg-slate-50 border border-slate-200">
          <h3 class="text-base font-bold text-slate-900 mb-2">Public Transport</h3>
          <p class="text-xs text-slate-700 leading-relaxed mb-2">
            <strong>Romford Station</strong> (Elizabeth Line, Greater Anglia, London Overground) is approx. 0.8 miles away.
          </p>
          <p class="text-xs text-slate-600">
            Frequent direct TfL buses stop directly outside the hospital entrance: <strong>5, 128, 175, 193, 365, 496, 498, 499</strong>.
          </p>
        </div>
        <div class="p-5 rounded-xl bg-slate-50 border border-slate-200">
          <h3 class="text-base font-bold text-slate-900 mb-2">Parking &amp; Facilities</h3>
          <p class="text-xs text-slate-700 leading-relaxed mb-2">
            Multi-storey pay-and-display visitor car park on-site with automatic number plate recognition (ANPR).
          </p>
          <p class="text-xs text-slate-600">
            Designated accessible Blue Badge bays, 20-minute patient drop-off bays, step-free access, on-site pharmacy, and cafes.
          </p>
        </div>
      </div>
    </div>
  </section>

  <!-- 6. FREQUENTLY ASKED QUESTIONS -->
  <section class="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-xs mb-10">
    <div class="max-w-4xl">
      <span class="text-xs font-bold uppercase tracking-wider text-[#1B4965] bg-[#EAF1F6] px-3 py-1 rounded-full mb-3 inline-block">
        Patient Questions
      </span>
      <h2 class="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-4 tracking-tight">
        Frequently Asked Questions — Queen's Hospital Romford
      </h2>
      <div class="space-y-4 mt-6">
        ${QUEENS_HOSPITAL_FAQS.map(faq => `
          <div class="p-5 rounded-xl bg-slate-50 border border-slate-200">
            <h3 class="text-base font-bold text-slate-900 mb-2">${faq.question}</h3>
            <p class="text-xs text-slate-600 leading-relaxed">${faq.answer}</p>
          </div>
        `).join('')}
      </div>
    </div>
  </section>

  <!-- 7. INTERNAL LINKS -->
  <section class="p-6 sm:p-8 bg-slate-50 rounded-2xl border border-slate-200">
    <h3 class="text-lg font-black text-slate-900 mb-4">
      Explore Related Hospital Locations &amp; Arthroplasty Services
    </h3>
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
      <a href="/king-george-hospital-goodmayes" class="p-3 bg-white hover:bg-[#EAF1F6] rounded-xl font-bold text-slate-800 hover:text-[#1B4965] border border-slate-200 transition-colors">
        King George Hospital Goodmayes (NHS) &rarr;
      </a>
      <a href="/nuffield-brentwood-hospital" class="p-3 bg-white hover:bg-[#EAF1F6] rounded-xl font-bold text-slate-800 hover:text-[#1B4965] border border-slate-200 transition-colors">
        Nuffield Health Brentwood (Private) &rarr;
      </a>
      <a href="/spire-hartswood-hospital" class="p-3 bg-white hover:bg-[#EAF1F6] rounded-xl font-bold text-slate-800 hover:text-[#1B4965] border border-slate-200 transition-colors">
        Spire Hartswood Hospital (Private) &rarr;
      </a>
      <a href="/revision-hip-replacement" class="p-3 bg-white hover:bg-[#EAF1F6] rounded-xl font-bold text-slate-800 hover:text-[#1B4965] border border-slate-200 transition-colors">
        Revision Hip Replacement &rarr;
      </a>
      <a href="/hip-replacement" class="p-3 bg-white hover:bg-[#EAF1F6] rounded-xl font-bold text-slate-800 hover:text-[#1B4965] border border-slate-200 transition-colors">
        Total Hip Replacement &rarr;
      </a>
      <a href="/knee-replacement" class="p-3 bg-white hover:bg-[#EAF1F6] rounded-xl font-bold text-slate-800 hover:text-[#1B4965] border border-slate-200 transition-colors">
        Total Knee Replacement &rarr;
      </a>
      <a href="/about-mr-shivakumar-shankar" class="p-3 bg-white hover:bg-[#EAF1F6] rounded-xl font-bold text-slate-800 hover:text-[#1B4965] border border-slate-200 transition-colors">
        About Mr Shivakumar Shankar &rarr;
      </a>
      <a href="/contact" class="p-3 bg-white hover:bg-[#EAF1F6] rounded-xl font-bold text-[#1B4965] border border-slate-200 transition-colors">
        Contact Practice Secretary &rarr;
      </a>
    </div>
  </section>
`;

const renderKingGeorgeHospitalContent = () => `
  <!-- QUICK CONTACT & TRUST ACTION BAR -->
  <div class="mb-10 p-6 bg-white rounded-2xl border border-slate-200 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
    <div>
      <span class="text-xs uppercase font-extrabold text-[#1B4965] tracking-wider block mb-1">
        BHRUT NHS Trust &bull; Dedicated Elective Surgical Centre
      </span>
      <h2 class="text-xl font-black text-slate-900">
        King George Hospital, Goodmayes &bull; Mr Shivakumar Shankar
      </h2>
      <p class="text-xs text-slate-600 mt-1 max-w-2xl leading-relaxed">
        Barley Lane, Goodmayes, Ilford, Essex IG3 8YB. Trust Switchboard: <strong>020 8970 8000</strong> &bull; Elective Orthopaedic Surgical Hub &bull; Private Practice Secretary (Remya Rexlin): <strong>07587 765888</strong>.
      </p>
    </div>
    <div class="flex flex-wrap items-center gap-3 shrink-0">
      <a
        href="#referral-pathway"
        class="bg-[#1B4965] hover:bg-[#13364B] text-white px-5 py-2.5 rounded-lg text-xs font-bold transition-all shadow-xs flex items-center gap-1.5"
      >
        <span>NHS e-RS Referral Guide</span>
        <span>&darr;</span>
      </a>
      <a
        href="/book-consultation"
        class="bg-[#E8A24C] hover:bg-[#D99136] text-white px-5 py-2.5 rounded-lg text-xs font-bold transition-all shadow-xs"
      >
        Private Consultation Option
      </a>
    </div>
  </div>

  <!-- KEY METRICS GRID -->
  <section class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
    <div class="p-5 bg-white rounded-xl border border-slate-200 shadow-2xs">
      <div class="text-[11px] font-bold uppercase text-[#1B4965] tracking-wider mb-1">Protected Elective Hub</div>
      <div class="text-base font-black text-slate-900 mb-1">Dedicated Clean Theatres</div>
      <p class="text-xs text-slate-600 leading-relaxed">Ring-fenced laminar airflow theatres isolated from emergency trauma surges, designed to protect elective capacity and minimise surgical cancellations.</p>
    </div>
    <div class="p-5 bg-white rounded-xl border border-slate-200 shadow-2xs">
      <div class="text-[11px] font-bold uppercase text-emerald-700 tracking-wider mb-1">Elective Recovery Lead</div>
      <div class="text-base font-black text-slate-900 mb-1">&lsquo;Bones R Us&rsquo; &amp; HULK-10</div>
      <p class="text-xs text-slate-600 leading-relaxed">Pioneered high-intensity surgical sprints delivering high-volume hip and knee joint replacements to reduce post-pandemic backlogs.</p>
    </div>
    <div class="p-5 bg-white rounded-xl border border-slate-200 shadow-2xs">
      <div class="text-[11px] font-bold uppercase text-[#1B4965] tracking-wider mb-1">Complex Revision (NHS)</div>
      <div class="text-base font-black text-slate-900 mb-1">BHRUT Trust-Level Scope</div>
      <p class="text-xs text-slate-600 leading-relaxed">Complex revision hip replacement and reconstruction personally undertaken by Mr Shankar with MDT perioperative support.</p>
    </div>
    <div class="p-5 bg-white rounded-xl border border-slate-200 shadow-2xs">
      <div class="text-[11px] font-bold uppercase text-[#1B4965] tracking-wider mb-1">Location &amp; Access</div>
      <div class="text-base font-black text-slate-900 mb-1">Barley Lane, Goodmayes</div>
      <p class="text-xs text-slate-600 leading-relaxed">IG3 8YB. Goodmayes Station (Elizabeth Line) and Newbury Park (Central line). On-site pay-and-display parking and bus links (364, 387, 396, 173).</p>
    </div>
  </section>

  <!-- 1. DEDICATED ELECTIVE SURGICAL HUB -->
  <section class="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-xs mb-10">
    <div class="max-w-4xl">
      <span class="text-xs font-bold uppercase tracking-wider text-[#1B4965] bg-[#EAF1F6] px-3 py-1 rounded-full mb-3 inline-block">
        Elective Orthopaedic Centre &bull; Barking, Havering and Redbridge University Hospitals NHS Trust
      </span>
      <h2 class="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-4 tracking-tight">
        King George Hospital — Dedicated Elective Orthopaedic Surgical Hub
      </h2>
      <p class="text-sm sm:text-base text-slate-700 leading-relaxed mb-4">
        King George Hospital in Goodmayes, Ilford, serves as the designated, protected Elective Surgical Centre for Barking, Havering and Redbridge University Hospitals NHS Trust (BHRUT). While acute emergency trauma admissions are concentrated at Queen's Hospital in Romford, King George Hospital operates as a specialised, high-efficiency hub dedicated to planned elective hip and knee replacement and MAKO robotic-assisted joint replacement surgery. Mr Shivakumar Shankar introduced the first MAKO robotic-assisted total hip replacement at King George Hospital, Goodmayes, in 2020.
      </p>
      <p class="text-sm sm:text-base text-slate-700 leading-relaxed mb-4">
        A cornerstone of the King George elective model is the complete separation of planned elective beds and operating theatres from emergency medical and trauma pressures. Orthopaedic joint replacement lists are hosted in specialised ultra-clean laminar airflow theatre suites equipped with HEPA filtration, creating a sterile air curtain that substantially minimises surgical site infection risks. Having served as <strong>Clinical Lead for Infection Control</strong> for the department, Mr Shivakumar Shankar enforces meticulous infection prevention protocols, MRSA screening, and enhanced surgical prophylaxis.
      </p>
      <p class="text-sm sm:text-base text-slate-700 leading-relaxed text-slate-600">
        This ring-fenced elective arrangement provides patients across North East London and Essex with outstanding procedural reliability, substantially reduced risk of elective cancellation during seasonal winter bed pressures, and dedicated orthopaedic rehabilitation wards supported by specialist physiotherapists.
      </p>
    </div>
  </section>

  <!-- 2. ELECTIVE RECOVERY LEADERSHIP ('BONES R US' & HULK-10) -->
  <section class="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-xs mb-10">
    <div class="max-w-4xl">
      <span class="text-xs font-bold uppercase tracking-wider text-[#1B4965] bg-[#EAF1F6] px-3 py-1 rounded-full mb-3 inline-block">
        Elective Recovery Innovation
      </span>
      <h2 class="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-4 tracking-tight">
        Pioneering NHS Elective Recovery — &lsquo;Bones R Us&rsquo; &amp; HULK-10 Sprints
      </h2>
      <p class="text-sm sm:text-base text-slate-700 leading-relaxed mb-4">
        In the wake of unprecedented post-pandemic orthopaedic waiting list backlogs across the NHS, Mr Shivakumar Shankar championed innovative, high-intensity elective surgical recovery programmes at BHRUT that garnered regional and national recognition:
      </p>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
        <div class="p-6 rounded-xl bg-slate-50 border border-slate-200">
          <h3 class="text-base font-bold text-slate-900 mb-2">&lsquo;Bones R Us&rsquo; Intensive Joint Sprints</h3>
          <p class="text-xs text-slate-600 leading-relaxed">
            Mr Shankar spearheaded the celebrated &lsquo;Bones R Us&rsquo; intensive surgical recovery weekends at King George Hospital. By synchronising multidisciplinary theatre staff, consultant anaesthetists, nursing teams, and dedicated physiotherapists, Mr Shankar personally completed high-volume joint replacement lists across dedicated weekends, dramatically accelerating access for long-waiting hip and knee patients.
          </p>
        </div>
        <div class="p-6 rounded-xl bg-slate-50 border border-slate-200">
          <h3 class="text-base font-bold text-slate-900 mb-2">HULK-10 Elective Arthroplasty Sprints</h3>
          <p class="text-xs text-slate-600 leading-relaxed">
            Building on this clinical model, Mr Shankar co-led the &lsquo;HULK-10&rsquo; high-intensity elective arthroplasty initiative. By streamlining pre-assessment, standardising surgical trays, and implementing modern multimodal pain protocols, surgical teams safely carried out high volumes of complex and routine joint replacements, receiving acclaim across NHS London.
          </p>
        </div>
      </div>
    </div>
  </section>

  <!-- 3. REVISION HIP SURGERY ACROSS NHS & PRIVATE PRACTICE -->
  <section class="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-xs mb-10">
    <div class="max-w-4xl">
      <span class="text-xs font-bold uppercase tracking-wider text-[#1B4965] bg-[#EAF1F6] px-3 py-1 rounded-full mb-3 inline-block">
        Clinical Scope of Practice
      </span>
      <h2 class="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-4 tracking-tight">
        Revision Hip Surgery — Scope of Practice Across Private &amp; NHS Practice
      </h2>
      <p class="text-sm sm:text-base text-slate-700 leading-relaxed mb-4">
        Mr Shivakumar Shankar performs revision hip replacement surgery across both private and NHS hospital settings, with care structured according to patient clinical complexity, perioperative requirements, and institutional facilities:
      </p>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
        <div class="p-6 rounded-xl bg-[#EAF1F6] border border-blue-200">
          <span class="text-xs font-bold uppercase tracking-wider text-[#1B4965] block mb-2">
            NHS Hospital Practice &bull; BHRUT
          </span>
          <h3 class="text-lg font-black text-slate-900 mb-2">
            Complex Revision Hip Replacement &amp; Reconstruction
          </h3>
          <p class="text-xs text-slate-700 leading-relaxed mb-3">
            Mr Shankar undertakes complex revision hip replacement surgery and hip reconstruction within his NHS hospital practice at Barking, Havering and Redbridge University Hospitals NHS Trust (BHRUT).
          </p>
          <p class="text-xs text-slate-700 leading-relaxed">
            Within BHRUT, complex revision cases are managed with access to specialist multidisciplinary assessment, complex reconstruction resources (including modular revision stems, trabecular metal acetabular augments, cages, and bone graft substitutes), and dedicated perioperative support, including intensive care (ITU) and high-dependency (HDU) monitoring.
          </p>
        </div>
        <div class="p-6 rounded-xl bg-emerald-50 border border-emerald-200">
          <span class="text-xs font-bold uppercase tracking-wider text-emerald-800 block mb-2">
            Private Hospital Practice &bull; Brentwood
          </span>
          <h3 class="text-lg font-black text-slate-900 mb-2">
            Selected Revision Hip Surgery in Private Hospitals
          </h3>
          <p class="text-xs text-slate-700 leading-relaxed mb-3">
            At his private practice locations—Nuffield Health Brentwood Hospital and Spire Hartswood Hospital in Brentwood, Essex—revision hip procedures suitable for the facilities and perioperative support available at private hospitals are undertaken by Mr Shankar following individual clinical assessment and appropriate pre-operative investigations.
          </p>
          <p class="text-xs text-slate-700 leading-relaxed">
            These include selected revision hip replacement procedures for implant loosening, component wear, instability, or mechanical issues, depending on case complexity and hospital suitability.
          </p>
        </div>
      </div>
    </div>
  </section>

  <!-- 4. NHS REFERRAL PATHWAY (e-RS) -->
  <section id="referral-pathway" class="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-xs mb-10">
    <div class="max-w-4xl">
      <span class="text-xs font-bold uppercase tracking-wider text-[#1B4965] bg-[#EAF1F6] px-3 py-1 rounded-full mb-3 inline-block">
        Patient Referral Guide
      </span>
      <h2 class="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-4 tracking-tight">
        How NHS Patients Access Care via the NHS e-Referral Service (e-RS)
      </h2>
      <p class="text-sm sm:text-base text-slate-700 leading-relaxed mb-6">
        NHS patients in Essex, London, and nationwide can access Mr Shankar's NHS elective orthopaedic service through the electronic referral pathway:
      </p>
      <div class="space-y-4">
        <div class="p-4 rounded-xl bg-slate-50 border border-slate-200 flex items-start gap-4">
          <div class="w-8 h-8 rounded-full bg-[#1B4965] text-white flex items-center justify-center font-bold text-xs shrink-0">1</div>
          <div>
            <h3 class="text-sm font-bold text-slate-900 mb-1">GP Consultation &amp; Assessment</h3>
            <p class="text-xs text-slate-600 leading-relaxed">
              Visit your GP for physical examination and weight-bearing X-rays. If joint replacement is considered appropriate, request an elective referral to BHRUT Trauma &amp; Orthopaedics.
            </p>
          </div>
        </div>
        <div class="p-4 rounded-xl bg-slate-50 border border-slate-200 flex items-start gap-4">
          <div class="w-8 h-8 rounded-full bg-[#1B4965] text-white flex items-center justify-center font-bold text-xs shrink-0">2</div>
          <div>
            <h3 class="text-sm font-bold text-slate-900 mb-1">Electronic e-RS Referral</h3>
            <p class="text-xs text-slate-600 leading-relaxed">
              Your GP practice sends your referral via the NHS e-Referral Service to Barking, Havering and Redbridge University Hospitals NHS Trust, naming <strong>Mr Shivakumar Shankar</strong> as the consultant orthopaedic surgeon.
            </p>
          </div>
        </div>
        <div class="p-4 rounded-xl bg-slate-50 border border-slate-200 flex items-start gap-4">
          <div class="w-8 h-8 rounded-full bg-[#1B4965] text-white flex items-center justify-center font-bold text-xs shrink-0">3</div>
          <div>
            <h3 class="text-sm font-bold text-slate-900 mb-1">Pre-Assessment &amp; Elective Surgery at King George</h3>
            <p class="text-xs text-slate-600 leading-relaxed">
              Following clinic review, patients attend Joint School and pre-operative anaesthetic assessment before planned surgery in King George Hospital's protected clean elective theatres.
            </p>
          </div>
        </div>
        <div class="p-4 rounded-xl bg-slate-50 border border-slate-200 flex items-start gap-4">
          <div class="w-8 h-8 rounded-full bg-[#1B4965] text-white flex items-center justify-center font-bold text-xs shrink-0">4</div>
          <div>
            <h3 class="text-sm font-bold text-slate-900 mb-1">Fast-Track Private Option</h3>
            <p class="text-xs text-slate-600 leading-relaxed">
              For patients seeking immediate consultation and rapid surgery dates without NHS waitlists, Mr Shankar consults privately in Brentwood at Nuffield Health Brentwood and Spire Hartswood Hospitals. Contact his practice secretary on <strong>07587 765888</strong>.
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- 5. LOCATION, TRANSPORT & AMENITIES -->
  <section class="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-xs mb-10">
    <div class="max-w-4xl">
      <span class="text-xs font-bold uppercase tracking-wider text-[#1B4965] bg-[#EAF1F6] px-3 py-1 rounded-full mb-3 inline-block">
        Hospital Location &amp; Travel
      </span>
      <h2 class="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-4 tracking-tight">
        Location, Public Transport &amp; Parking at King George Hospital Goodmayes
      </h2>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
        <div class="p-5 rounded-xl bg-slate-50 border border-slate-200">
          <h3 class="text-base font-bold text-slate-900 mb-2">Hospital Address</h3>
          <p class="text-xs text-slate-700 leading-relaxed mb-2">
            King George Hospital<br />
            Barley Lane<br />
            Goodmayes, Ilford, Essex / London<br />
            <strong>IG3 8YB</strong>
          </p>
          <p class="text-xs text-slate-500">Trust Switchboard: 020 8970 8000</p>
        </div>
        <div class="p-5 rounded-xl bg-slate-50 border border-slate-200">
          <h3 class="text-base font-bold text-slate-900 mb-2">Public Transport</h3>
          <p class="text-xs text-slate-700 leading-relaxed mb-2">
            <strong>Goodmayes Rail Station</strong> (Elizabeth Line) is approx. 1 mile away. <strong>Newbury Park</strong> (Central line) is also nearby.
          </p>
          <p class="text-xs text-slate-600">
            Frequent direct TfL buses stop directly within the hospital grounds: <strong>173, 364, 387, 396</strong>.
          </p>
        </div>
        <div class="p-5 rounded-xl bg-slate-50 border border-slate-200">
          <h3 class="text-base font-bold text-slate-900 mb-2">Parking &amp; Facilities</h3>
          <p class="text-xs text-slate-700 leading-relaxed mb-2">
            On-site pay-and-display visitor parking with designated Blue Badge spaces outside the main elective entrance.
          </p>
          <p class="text-xs text-slate-600">
            Drop-off bays, step-free access throughout, outpatient pharmacy, hospital restaurant, and rehabilitation physiotherapy gym.
          </p>
        </div>
      </div>
    </div>
  </section>

  <!-- 6. FREQUENTLY ASKED QUESTIONS -->
  <section class="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-xs mb-10">
    <div class="max-w-4xl">
      <span class="text-xs font-bold uppercase tracking-wider text-[#1B4965] bg-[#EAF1F6] px-3 py-1 rounded-full mb-3 inline-block">
        Patient Questions
      </span>
      <h2 class="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-4 tracking-tight">
        Frequently Asked Questions — King George Hospital Goodmayes
      </h2>
      <div class="space-y-4 mt-6">
        ${KING_GEORGE_HOSPITAL_FAQS.map(faq => `
          <div class="p-5 rounded-xl bg-slate-50 border border-slate-200">
            <h3 class="text-base font-bold text-slate-900 mb-2">${faq.question}</h3>
            <p class="text-xs text-slate-600 leading-relaxed">${faq.answer}</p>
          </div>
        `).join('')}
      </div>
    </div>
  </section>

  <!-- 7. INTERNAL LINKS -->
  <section class="p-6 sm:p-8 bg-slate-50 rounded-2xl border border-slate-200">
    <h3 class="text-lg font-black text-slate-900 mb-4">
      Explore Related Hospital Locations &amp; Arthroplasty Services
    </h3>
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
      <a href="/queens-hospital-romford" class="p-3 bg-white hover:bg-[#EAF1F6] rounded-xl font-bold text-slate-800 hover:text-[#1B4965] border border-slate-200 transition-colors">
        Queen's Hospital Romford (NHS) &rarr;
      </a>
      <a href="/nuffield-brentwood-hospital" class="p-3 bg-white hover:bg-[#EAF1F6] rounded-xl font-bold text-slate-800 hover:text-[#1B4965] border border-slate-200 transition-colors">
        Nuffield Health Brentwood (Private) &rarr;
      </a>
      <a href="/spire-hartswood-hospital" class="p-3 bg-white hover:bg-[#EAF1F6] rounded-xl font-bold text-slate-800 hover:text-[#1B4965] border border-slate-200 transition-colors">
        Spire Hartswood Hospital (Private) &rarr;
      </a>
      <a href="/revision-hip-replacement" class="p-3 bg-white hover:bg-[#EAF1F6] rounded-xl font-bold text-slate-800 hover:text-[#1B4965] border border-slate-200 transition-colors">
        Revision Hip Replacement &rarr;
      </a>
      <a href="/hip-replacement" class="p-3 bg-white hover:bg-[#EAF1F6] rounded-xl font-bold text-slate-800 hover:text-[#1B4965] border border-slate-200 transition-colors">
        Total Hip Replacement &rarr;
      </a>
      <a href="/knee-replacement" class="p-3 bg-white hover:bg-[#EAF1F6] rounded-xl font-bold text-slate-800 hover:text-[#1B4965] border border-slate-200 transition-colors">
        Total Knee Replacement &rarr;
      </a>
      <a href="/about-mr-shivakumar-shankar" class="p-3 bg-white hover:bg-[#EAF1F6] rounded-xl font-bold text-slate-800 hover:text-[#1B4965] border border-slate-200 transition-colors">
        About Mr Shivakumar Shankar &rarr;
      </a>
      <a href="/contact" class="p-3 bg-white hover:bg-[#EAF1F6] rounded-xl font-bold text-[#1B4965] border border-slate-200 transition-colors">
        Contact Practice Secretary &rarr;
      </a>
    </div>
  </section>
`;

// ============================================================================
// PHASE 2B STAGE 6: ESSEX & LONDON HIP, KNEE & REVISION SURGEON DATA & RENDERERS
// ============================================================================

const ESSEX_FAQS = [
  {
    question: "Where does Mr Shankar provide private hip, knee, and revision hip consultations in Essex?",
    answer: "Mr Shivakumar Shankar conducts private outpatient consultations and surgery at two leading private hospitals in Brentwood, Essex: Nuffield Health Brentwood Hospital on Shenfield Road (CM15 8EH) and Spire Hartswood Hospital on Eagle Way in Great Warley (CM13 3LE). Both hospitals offer on-site advanced diagnostic imaging, laminar airflow theatres, dedicated inpatient physiotherapy, and comfortable en-suite private rooms. Both locations are easily accessible from Brentwood, Shenfield, Billericay, Romford, Upminster, Chelmsford, and throughout Essex."
  },
  {
    question: "What is revision hip replacement, and when is it indicated?",
    answer: "Revision total hip replacement is a specialised surgical procedure to remove and replace one or more components of a previously implanted artificial hip that has worn out, become loose, dislocated, or developed complications over time. Common indications include aseptic loosening (breakdown of implant fixation without infection), polyethylene bearing wear and osteolysis (bone loss around the prosthesis), recurrent hip instability or dislocation, periprosthetic fracture following a fall, or persistent joint pain and stiffness requiring comprehensive tertiary assessment."
  },
  {
    question: "How is a painful or loose previous hip replacement evaluated in Essex?",
    answer: "Mr Shankar carries out a rigorous, systematic diagnostic evaluation for patients with painful or failing hip replacements. This begins with a detailed surgical history and comprehensive clinical gait and abductor examination. Investigations include specialised weight-bearing radiographs of the pelvis and hip, blood inflammatory markers (ESR and C-reactive protein) to screen for occult infection, and high-resolution CT scanning with Metal Artefact Reduction Software (MARS) to accurately quantify bone loss and component orientation. Where infection is suspected, image-guided synovial fluid aspiration is performed under sterile conditions."
  },
  {
    question: "What is the difference between robotic surgery at Nuffield Brentwood and computer navigation at Spire Hartswood?",
    answer: "Mr Shankar offers distinct technological capabilities across his Essex private hospital locations: At Nuffield Health Brentwood Hospital, he provides Stryker MAKO robotic-arm assisted total hip, total knee, and partial knee replacements utilising patient-specific 3D CT pre-operative virtual planning and stereotactic haptic guidance. At Spire Hartswood Hospital, he provides conventional and optical computer-navigated hip and knee replacement using intra-operative infrared tracking without pre-operative CT scans. MAKO robotic-assisted surgery is not currently available at Spire Hartswood; private patients seeking robotic joint replacement consult with Mr Shankar at Nuffield Brentwood."
  },
  {
    question: "Do patients from Essex need a GP referral for a private consultation?",
    answer: "For self-funding patients paying for their own consultations or surgery packages, a GP referral is welcomed but not strictly required—appointments can be arranged directly with Mr Shankar's medical secretary or via hospital online booking portals. For patients utilising private medical insurance (such as Bupa, AXA Health, Aviva, Vitality, or WPA), insurance providers generally require a formal GP referral letter prior to issuing pre-authorisation for outpatient appointments and diagnostic scans."
  },
  {
    question: "What are the recovery and rehabilitation expectations following revision hip surgery?",
    answer: "Revision hip replacement is inherently more complex than primary hip arthroplasty, and recovery timelines depend heavily on the extent of reconstruction, residual bone quality, and whether bone grafting or structural augments were required. While early mobilising with inpatient physiotherapists begins within 24 hours of surgery, patients often use crutches or walking aids for 6 to 12 weeks to protect implant osseointegration. A bespoke, structured rehabilitation plan is established to rebuild abductor muscle strength, joint mobility, and walking endurance safely."
  }
];

const LONDON_FAQS = [
  {
    question: "How can patients from London and North East London access Mr Shankar's orthopaedic services?",
    answer: "Patients from London and North East London can access Mr Shankar through two established pathways: NHS patients can be referred by their GP via the NHS e-Referral Service (e-RS) to Barking, Havering and Redbridge University Hospitals NHS Trust (BHRUT), where Mr Shankar consults and operates at Queen's Hospital in Romford and King George Hospital in Goodmayes. Private patients from London can schedule fast-track outpatient consultations and surgery at Mr Shankar's private hospital locations in Brentwood, Essex (Nuffield Health Brentwood and Spire Hartswood), easily reached via the Elizabeth Line."
  },
  {
    question: "Where does Mr Shankar hold private consultations for London patients?",
    answer: "Mr Shankar's private outpatient clinics and surgical lists are held at Nuffield Health Brentwood Hospital (Shenfield Road, CM15 8EH) and Spire Hartswood Hospital (Eagle Way, CM13 3LE) in Brentwood, Essex. Rather than operating out of central London consulting rooms, his practice is centred in Brentwood, providing London patients with high-specification laminar airflow surgical facilities, state-of-the-art robotic and navigated technologies, free on-site parking, and rapid transit from central London stations via the Elizabeth Line."
  },
  {
    question: "What is Mr Shankar's experience and NHS leadership background in North East London?",
    answer: "Mr Shankar has served as a substantive NHS Consultant in Trauma and Orthopaedics at BHRUT since 2017. He has held senior departmental clinical leadership appointments, including Interim & Acting Clinical Lead for Trauma and Orthopaedics, Clinical Director for Trauma and Orthopaedics, and Clinical Lead for Femur Fracture Management. He has led regional elective recovery sprints (including the 'Bones R Us' and HULK-10 initiatives), personally performing high-volume joint replacements and delivering award-winning emergency and elective orthopaedic care for London and Essex communities."
  },
  {
    question: "How are patients with painful or failing hip replacements investigated and treated?",
    answer: "Drawing on his advanced subspecialty fellowship training at the Royal National Orthopaedic Hospital (RNOH), Stanmore—the UK's premier tertiary orthopaedic centre—Mr Shankar provides comprehensive diagnostic investigation for problematic hip replacements. Patients undergo detailed clinical evaluation, serological inflammatory markers (ESR/CRP), specialised low-dose radiographs, and MARS CT imaging. Depending on the underlying cause (aseptic loosening, polyethylene wear, instability, or bone loss), management ranges from targeted non-surgical measures to modular component exchange or full acetabular and femoral revision reconstruction."
  },
  {
    question: "How do London patients travel to Mr Shankar's private hospitals in Brentwood?",
    answer: "Both Brentwood private hospitals offer straightforward travel from London. Via rail, Greater Anglia fast trains reach Shenfield from London Liverpool Street in approximately 23 to 25 minutes, while direct Elizabeth Line services connect central London stations (Paddington, Bond Street, Farringdon, Liverpool Street, Whitechapel, and Stratford) directly to Brentwood and Shenfield stations in approximately 35 to 45 minutes, followed by a brief 5-minute taxi to Nuffield Brentwood or Spire Hartswood. By road, both hospitals are situated just off the M25 (Junction 28 and Junction 29) and the A12, featuring generous, complimentary on-site parking."
  },
  {
    question: "What are the differences between NHS referrals and private consultations with Mr Shankar?",
    answer: "NHS care is provided within BHRUT at Queen's and King George Hospitals, funded by the NHS without direct patient charge, but subject to standard NHS waiting times and e-Referral booking coordination by your GP. Private care at Nuffield Brentwood or Spire Hartswood allows rapid appointment scheduling, consultant-delivered continuity with Mr Shankar personally performing every procedure and follow-up review, private en-suite bedrooms, and transparent self-pay or health insurance funding (Bupa, AXA, Aviva, Vitality, WPA)."
  }
];

const generateRegionalPageJsonLd = ({
  path: pagePath,
  canonical,
  title,
  description,
  regionName,
  areaServed = [],
  faqs = []
}) => ({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": "https://www.shivakumarshankar.co.uk/#website",
      "url": "https://www.shivakumarshankar.co.uk/",
      "name": "London and Essex Hip and Knee Surgeon",
      "description": "Official medical practice website of Mr Shivakumar Shankar, Consultant Orthopaedic Hip & Knee Surgeon.",
      "inLanguage": "en-GB",
      "publisher": {
        "@id": "https://www.shivakumarshankar.co.uk/#physician"
      }
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${canonical}#breadcrumbs`,
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://www.shivakumarshankar.co.uk/"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Hospitals & Locations",
          "item": "https://www.shivakumarshankar.co.uk/hospitals-locations"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": regionName,
          "item": canonical
        }
      ]
    },
    getPhysicianEntity(STANDARD_HOSPITAL_LOCATIONS),
    {
      "@type": "MedicalWebPage",
      "@id": `${canonical}#webpage`,
      "url": canonical,
      "name": title,
      "description": description,
      "inLanguage": "en-GB",
      "isPartOf": {
        "@id": "https://www.shivakumarshankar.co.uk/#website"
      },
      "breadcrumb": {
        "@id": `${canonical}#breadcrumbs`
      },
      "primaryImageOfPage": {
        "@id": "https://www.shivakumarshankar.co.uk/profile.jpg#primaryimage"
      },
      "about": [
        { "@id": "https://www.shivakumarshankar.co.uk/#physician" }
      ],
      "mainEntity": {
        "@id": "https://www.shivakumarshankar.co.uk/#physician"
      }
    },
    {
      "@type": "FAQPage",
      "@id": `${canonical}#faqpage`,
      "mainEntity": faqs.map(faq => ({
        "@type": "Question",
        "name": faq.question,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": faq.answer
        }
      }))
    }
  ]
});

const renderRegionalPageShell = (path, badge, h1, lead, contentHtml, regionName) => `
  ${renderHeader(path)}
  <main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 font-sans text-slate-800">
    <nav aria-label="Breadcrumb" class="text-xs text-slate-500 mb-6 flex items-center gap-1.5 flex-wrap">
      <a href="/" class="hover:underline hover:text-[#1B4965]">Home</a>
      <span>&gt;</span>
      <a href="/hospitals-locations" class="hover:underline hover:text-[#1B4965]">Hospitals &amp; Locations</a>
      <span>&gt;</span>
      <span class="font-bold text-slate-800">${regionName}</span>
    </nav>
    <section class="mb-10">
      <span class="inline-block px-3.5 py-1 rounded-full bg-[#EAF1F6] text-[#1B4965] text-xs font-bold uppercase tracking-wider mb-3.5 border border-slate-200">
        ${badge}
      </span>
      <h1 class="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight leading-tight">
        ${h1}
      </h1>
      <p class="text-base sm:text-lg text-slate-600 mt-4 leading-relaxed max-w-4xl">
        ${lead}
      </p>
    </section>
    ${contentHtml}
  </main>
  ${renderFooter()}
`;

const renderEssexPageContent = () => `
  <!-- QUICK CONTACT & LOCATIONS ACTION BAR -->
  <div class="mb-10 p-6 bg-white rounded-2xl border border-slate-200 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
    <div>
      <span class="text-xs uppercase font-extrabold text-[#1B4965] tracking-wider block mb-1">
        Consultant Hip, Knee &amp; Revision Arthroplasty in Essex
      </span>
      <h2 class="text-xl font-black text-slate-900">
        Private Consultations &amp; Surgery in Brentwood, Essex
      </h2>
      <p class="text-xs text-slate-600 mt-1 max-w-2xl leading-relaxed">
        Mr Shankar consults privately at <strong>Nuffield Health Brentwood Hospital</strong> (Shenfield Road: 01277 695 695) and <strong>Spire Hartswood Hospital</strong> (Eagle Way: 01277 266 766). Practice Secretary (Remya Rexlin): <strong>07587 765888</strong>.
      </p>
    </div>
    <div class="flex flex-wrap items-center gap-3 shrink-0">
      <a
        href="/book-consultation"
        class="bg-[#E8A24C] hover:bg-[#D99136] text-white px-5 py-2.5 rounded-lg text-xs font-bold transition-all shadow-xs"
      >
        Book Private Consultation
      </a>
      <a
        href="/contact"
        class="bg-slate-100 hover:bg-slate-200 text-slate-800 px-5 py-2.5 rounded-lg text-xs font-bold transition-colors"
      >
        Contact Secretary
      </a>
    </div>
  </div>

  <!-- KEY CLINICAL METRICS GRID -->
  <section class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
    <div class="p-5 bg-white rounded-xl border border-slate-200 shadow-2xs">
      <div class="text-[11px] font-bold uppercase text-[#1B4965] tracking-wider mb-1">High-Volume Experience</div>
      <div class="text-base font-black text-slate-900 mb-1">3,000+ Joint Surgeries</div>
      <p class="text-xs text-slate-600 leading-relaxed">Extensive career arthroplasty caseload across primary total hip, knee, and complex revision reconstruction.</p>
    </div>
    <div class="p-5 bg-white rounded-xl border border-slate-200 shadow-2xs">
      <div class="text-[11px] font-bold uppercase text-emerald-700 tracking-wider mb-1">MAKO Robotic Arthroplasty</div>
      <div class="text-base font-black text-slate-900 mb-1">100+ Robotic Series</div>
      <p class="text-xs text-slate-600 leading-relaxed">Personal surgical series of over 100 MAKO robotic-assisted procedures at Nuffield Health Brentwood.</p>
    </div>
    <div class="p-5 bg-white rounded-xl border border-slate-200 shadow-2xs">
      <div class="text-[11px] font-bold uppercase text-[#1B4965] tracking-wider mb-1">Computer Navigation</div>
      <div class="text-base font-black text-slate-900 mb-1">Spire Hartswood Centre</div>
      <p class="text-xs text-slate-600 leading-relaxed">Conventional and optical computer-navigated hip and knee replacement avoiding intramedullary rods and separate pre-operative planning CT scans.</p>
    </div>
    <div class="p-5 bg-white rounded-xl border border-slate-200 shadow-2xs">
      <div class="text-[11px] font-bold uppercase text-purple-700 tracking-wider mb-1">Tertiary Hip Expertise</div>
      <div class="text-base font-black text-slate-900 mb-1">Revision Hip Arthroplasty</div>
      <p class="text-xs text-slate-600 leading-relaxed">Fellowship-trained at RNOH Stanmore for the investigation and reconstruction of failing hip replacements.</p>
    </div>
  </section>

  <!-- 1. SPECIALIST PRACTICE IN ESSEX -->
  <section class="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-xs mb-10">
    <div class="max-w-4xl">
      <span class="text-xs font-bold uppercase tracking-wider text-[#1B4965] bg-[#EAF1F6] px-3 py-1 rounded-full mb-3 inline-block">
        Regional Clinical Practice
      </span>
      <h2 class="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-4 tracking-tight">
        Consultant Hip, Knee &amp; Revision Hip Surgeon Across Brentwood, Romford &amp; Essex
      </h2>
      <p class="text-sm sm:text-base text-slate-700 leading-relaxed mb-4">
        Mr Shivakumar Shankar provides consultant-delivered orthopaedic <a href="/hip-replacement" class="font-bold underline text-[#1B4965] hover:text-[#0A192F]">hip replacement</a>, <a href="/knee-replacement" class="font-bold underline text-[#1B4965] hover:text-[#0A192F]">knee replacement</a>, and <a href="/revision-hip-replacement" class="font-bold underline text-[#1B4965] hover:text-[#0A192F]">revision hip surgery</a> for patients throughout Essex. His private practice is based in Brentwood at <a href="/nuffield-brentwood-hospital" class="font-bold underline text-[#1B4965] hover:text-[#0A192F]">Nuffield Health Brentwood Hospital</a> on Shenfield Road (offering Stryker MAKO robotic-assisted joint replacement) and <a href="/spire-hartswood-hospital" class="font-bold underline text-[#1B4965] hover:text-[#0A192F]">Spire Hartswood Hospital</a> on Eagle Way in Great Warley (offering conventional and computer-navigated joint replacement). These locations provide rapid road and rail access for patients attending from Brentwood, Shenfield, Billericay, Romford, Upminster, Chelmsford, Basildon, Epping, and wider Essex communities.
      </p>
      <p class="text-sm sm:text-base text-slate-700 leading-relaxed mb-4">
        Holding substantive NHS consultant appointments at Barking, Havering and Redbridge University Hospitals NHS Trust (BHRUT)—practising across <a href="/queens-hospital-romford" class="font-bold underline text-[#1B4965] hover:text-[#0A192F]">Queen's Hospital in Romford</a> (acute trauma, fracture care and outpatient clinics) and <a href="/king-george-hospital-goodmayes" class="font-bold underline text-[#1B4965] hover:text-[#0A192F]">King George Hospital in Goodmayes</a> (dedicated Elective Surgical Centre for planned hip and knee replacement and MAKO robotic-assisted surgery)—Mr Shankar provides seasoned clinical acumen combined with advanced joint reconstruction technology. Whether assessing primary hip and knee osteoarthritis or conducting detailed investigations for patients with painful, failing, or unstable previous joint replacements, care is delivered with strict adherence to evidence-based practice and personalised patient focus.
      </p>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t border-slate-100 text-xs text-slate-700">
        <div class="p-3 bg-slate-50 rounded-lg">
          <strong class="block text-slate-900 mb-0.5">GMC Specialist Registration</strong>
          GMC Reference 6038414 &bull; Specialist Register in Trauma &amp; Orthopaedics since 2016.
        </div>
        <div class="p-3 bg-slate-50 rounded-lg">
          <strong class="block text-slate-900 mb-0.5">Dual UK Fellowships</strong>
          RNOH Stanmore (Lower Limb Arthroplasty &amp; Revision) and Golden Jubilee Glasgow (Robotics &amp; CAOS).
        </div>
        <div class="p-3 bg-slate-50 rounded-lg">
          <strong class="block text-slate-900 mb-0.5">Advanced Surgical Diploma</strong>
          Postgraduate Diploma in Principles of Computer and Robot-Assisted Orthopaedic Surgery.
        </div>
      </div>
    </div>
  </section>

  <!-- 2. PRIMARY HIP REPLACEMENT IN ESSEX -->
  <section class="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-xs mb-10">
    <div class="max-w-4xl">
      <span class="text-xs font-bold uppercase tracking-wider text-[#1B4965] bg-[#EAF1F6] px-3 py-1 rounded-full mb-3 inline-block">
        Primary Hip Arthroplasty
      </span>
      <h2 class="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-4 tracking-tight">
        Primary Total Hip Replacement Surgery in Essex
      </h2>
      <p class="text-sm sm:text-base text-slate-700 leading-relaxed mb-4">
        Hip replacement is one of the most successful surgical interventions in modern healthcare, relieving severe groin, buttock, and thigh pain caused by end-stage hip osteoarthritis, avascular necrosis, or inflammatory joint disease. Mr Shankar utilises contemporary surgical approaches and modern implant biomaterials—such as ceramic articulation and highly cross-linked polyethylene bearings—engineered for exceptional durability and natural joint biomechanics.
      </p>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-5 text-xs text-slate-700 mb-4">
        <div class="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
          <strong class="text-slate-900 block text-sm">Muscle-Sparing Approaches</strong>
          Trained in the direct anterior approach and the true muscle-sparing Rottinger anterolateral approach (CABPS Centre, Haguenau, France), working between natural muscle planes without detaching the key abductor tendons.
        </div>
        <div class="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
          <strong class="text-slate-900 block text-sm">MAKO Robotic-Assisted Hip Arthroplasty</strong>
          Available at Nuffield Health Brentwood Hospital, combining pre-operative 3D CT virtual planning with stereotactic robotic haptic guidance for precise acetabular cup version, inclination, and leg length restoration.
        </div>
      </div>
      <a href="/hip-replacement" class="text-xs font-bold text-[#1B4965] hover:underline">
        Explore Total Hip Replacement Techniques &rarr;
      </a>
    </div>
  </section>

  <!-- 3. DEDICATED REVISION HIP REPLACEMENT SECTION -->
  <section class="bg-white rounded-2xl p-6 sm:p-8 border-2 border-purple-200 shadow-xs mb-10">
    <div class="max-w-4xl">
      <span class="text-xs font-bold uppercase tracking-wider text-purple-800 bg-purple-50 px-3 py-1 rounded-full mb-3 inline-block border border-purple-200">
        Specialist Revision Arthroplasty
      </span>
      <h2 class="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-4 tracking-tight">
        Revision Hip Replacement Surgery in Essex — Mr Shivakumar Shankar
      </h2>
      <p class="text-sm sm:text-base text-slate-700 leading-relaxed mb-4">
        Revision total hip replacement is a complex surgical procedure that involves removing and replacing one or more components of a previously implanted artificial hip joint. While modern primary hip replacements routinely achieve 15- to 20-year survival rates exceeding 90% in UK National Joint Registry data, artificial joints can fail over time, experience mechanical wear, or develop complications that necessitate specialist revision surgery.
      </p>
      <p class="text-sm sm:text-base text-slate-700 leading-relaxed mb-4">
        Trained at the world-renowned <strong>Royal National Orthopaedic Hospital (RNOH), Stanmore</strong>—the UK's premier tertiary orthopaedic centre for complex primary and revision joint arthroplasty—Mr Shivakumar Shankar provides comprehensive clinical evaluation, investigation, and revision surgical planning for patients across Essex presenting with problematic, painful, or failing previous hip replacements.
      </p>

      <div class="p-5 bg-purple-50/50 rounded-2xl border border-purple-200 mb-6 space-y-3 text-xs sm:text-sm text-slate-700">
        <h3 class="text-sm sm:text-base font-bold text-slate-900">
          Revision Hip Replacement — Scope of Practice Across Private and NHS Settings in Essex
        </h3>
        <p class="leading-relaxed">
          Mr Shankar performs revision hip replacement surgery across both private and NHS hospital settings in Essex, ensuring patients receive care tailored to case complexity:
        </p>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
          <div class="p-3.5 bg-white rounded-xl border border-purple-100 space-y-1">
            <strong class="text-slate-900 block text-xs">Private Hospital Practice (Nuffield &amp; Spire Brentwood)</strong>
            Revision hip procedures suitable for the facilities and perioperative support available at private hospitals are undertaken by Mr Shankar following individual clinical assessment and appropriate pre-operative investigations. These may include selected revision hip replacement procedures for implant loosening, wear, instability or other mechanical problems, depending on the complexity of the case and suitability for the hospital.
          </div>
          <div class="p-3.5 bg-white rounded-xl border border-purple-100 space-y-1">
            <strong class="text-slate-900 block text-xs">NHS Hospital Practice (BHRUT)</strong>
            Mr Shankar also undertakes complex revision hip replacement surgery and complex hip reconstruction within his NHS hospital practice at Barking, Havering and Redbridge University Hospitals NHS Trust (BHRUT). Complex revision procedures are managed within the appropriate NHS surgical setting, with access to specialist multidisciplinary assessment, complex reconstruction resources and perioperative support as clinically required.
          </div>
        </div>
        <p class="text-[11px] text-slate-500 italic pt-1">
          The decision regarding the appropriate hospital and surgical pathway depends on the complexity of the revision, patient comorbidities, anticipated reconstructive requirements and available hospital resources.
        </p>
      </div>

      <div class="space-y-6 pt-2">
        <div>
          <h3 class="text-base sm:text-lg font-bold text-slate-900 mb-2">
            Why Does a Hip Replacement Require Revision Surgery?
          </h3>
          <p class="text-xs sm:text-sm text-slate-700 leading-relaxed mb-3">
            A previously replaced hip may require revision for several identifiable mechanical, biological, or anatomical reasons:
          </p>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-700">
            <div class="p-3.5 bg-slate-50 rounded-xl border border-slate-200">
              <strong class="text-slate-900 block mb-1">Aseptic Loosening</strong>
              Over years of repetitive mechanical loading, the biological or cement bond between the implant and bone can break down, causing the acetabular cup or femoral stem to loosen, shift position, and generate weight-bearing pain.
            </div>
            <div class="p-3.5 bg-slate-50 rounded-xl border border-slate-200">
              <strong class="text-slate-900 block mb-1">Polyethylene Wear &amp; Osteolysis</strong>
              Microscopic wear particles generated from older polyethylene liners trigger a macrophage immune response that resorbs surrounding bone (osteolysis), leading to progressive bone loss and implant instability.
            </div>
            <div class="p-3.5 bg-slate-50 rounded-xl border border-slate-200">
              <strong class="text-slate-900 block mb-1">Instability &amp; Recurrent Dislocation</strong>
              Implant malposition, soft-tissue laxity, abductor muscle deficiency, or component impingement can lead to the femoral head dislodging from the acetabular cup, requiring surgical stabilisation.
            </div>
            <div class="p-3.5 bg-slate-50 rounded-xl border border-slate-200">
              <strong class="text-slate-900 block mb-1">Periprosthetic Fracture</strong>
              A fall or low-energy trauma can cause the bone around the femoral stem or acetabular component to fracture, necessitating internal fracture fixation and revision of loose implants.
            </div>
            <div class="p-3.5 bg-slate-50 rounded-xl border border-slate-200">
              <strong class="text-slate-900 block mb-1">Suspected Prosthetic Joint Infection</strong>
              Bacterial colonisation of the prosthetic surfaces requires meticulous exclusion through serology and sterile joint aspiration before any mechanical revision is undertaken.
            </div>
            <div class="p-3.5 bg-slate-50 rounded-xl border border-slate-200">
              <strong class="text-slate-900 block mb-1">Persistent Unexplained Pain</strong>
              Detailed tertiary diagnostic workup to differentiate true prosthetic failure from referred lumbar spine pathology, psoas tendon impingement, or occult loosening.
            </div>
          </div>
        </div>

        <div>
          <h3 class="text-base sm:text-lg font-bold text-slate-900 mb-2">
            Assessment &amp; Investigation of the Problematic Hip Replacement
          </h3>
          <p class="text-xs sm:text-sm text-slate-700 leading-relaxed mb-3">
            Evaluating a painful hip replacement requires a structured, multi-modality diagnostic sequence:
          </p>
          <ul class="text-xs sm:text-sm text-slate-700 space-y-2 mb-4">
            <li class="flex items-start gap-2">
              <span class="text-purple-700 font-bold">&bull;</span>
              <span><strong>Detailed Clinical History &amp; Gait Assessment:</strong> Identifying the precise onset, location (groin, buttock, or thigh), start-up pain upon standing, and checking abductor muscle strength (Trendelenburg sign).</span>
            </li>
            <li class="flex items-start gap-2">
              <span class="text-purple-700 font-bold">&bull;</span>
              <span><strong>Serological Inflammatory Markers:</strong> Routine blood testing including Erythrocyte Sedimentation Rate (ESR) and C-Reactive Protein (CRP) to screen for occult infection.</span>
            </li>
            <li class="flex items-start gap-2">
              <span class="text-purple-700 font-bold">&bull;</span>
              <span><strong>Specialised Plain Radiographs:</strong> Comparing serial anteroposterior pelvis, shoot-through lateral hip, and Judet views to detect subtle component migration, radiolucent lines, or osteolytic cavitary bone loss.</span>
            </li>
            <li class="flex items-start gap-2">
              <span class="text-purple-700 font-bold">&bull;</span>
              <span><strong>MARS Computed Tomography (CT):</strong> High-resolution CT scanning with Metal Artefact Reduction Software (MARS) to accurately map three-dimensional bone stock deficits and component rotation.</span>
            </li>
            <li class="flex items-start gap-2">
              <span class="text-purple-700 font-bold">&bull;</span>
              <span><strong>Image-Guided Diagnostic Aspiration:</strong> Performed under sterile ultrasound or fluoroscopic control when infection cannot be definitively excluded, sending synovial fluid for white cell count, differential, and extended microbiological culture.</span>
            </li>
          </ul>
        </div>

        <div>
          <h3 class="text-base sm:text-lg font-bold text-slate-900 mb-2">
            Surgical Reconstruction Options &amp; Managing Bone Loss
          </h3>
          <p class="text-xs sm:text-sm text-slate-700 leading-relaxed mb-3">
            Revision hip surgery is tailored to the specific failure mechanism and the extent of bone loss:
          </p>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-700">
            <div class="p-3.5 bg-slate-50 rounded-xl border border-slate-200">
              <strong class="text-slate-900 block mb-1">Isolated Component / Modular Exchange</strong>
              When the well-fixed metal cup and stem remain securely osseointegrated, revision may be limited to exchanging a worn polyethylene liner and modular femoral head, minimising operative trauma.
            </div>
            <div class="p-3.5 bg-slate-50 rounded-xl border border-slate-200">
              <strong class="text-slate-900 block mb-1">Acetabular Cup Reconstruction</strong>
              Loose acetabular components are removed and reconstructed using highly porous biological trabecular metal cups, multi-hole revision shells, structural titanium augments, or bone grafting to restore the anatomical hip centre of rotation.
            </div>
            <div class="p-3.5 bg-slate-50 rounded-xl border border-slate-200">
              <strong class="text-slate-900 block mb-1">Femoral Stem Revision</strong>
              Loose or fractured femoral stems are managed using modular or monobloc uncemented tapered fluted titanium revision stems that achieve distal scratch-fit diaphyseal fixation below the area of proximal bone loss.
            </div>
            <div class="p-3.5 bg-slate-50 rounded-xl border border-slate-200">
              <strong class="text-slate-900 block mb-1">Careful Case Triaging &amp; Governance</strong>
              Revision hip arthroplasty requires meticulous clinical selection. Complex two-stage reconstructions for multi-resistant infections or massive pelvic discontinuity are multidisciplinary cases triaged with dedicated tertiary orthopaedic input.
            </div>
          </div>
        </div>

        <div class="p-4 rounded-xl bg-purple-50 border border-purple-200 text-xs sm:text-sm text-purple-950 space-y-1.5">
          <strong class="block text-sm">Risks, Complexity &amp; Recovery Expectations Following Revision Surgery</strong>
          <p class="leading-relaxed">
            Patients should be aware that revision total hip replacement is a substantially more demanding operation than a primary hip replacement. Because previous implants must be removed and scar tissue mobilised, surgery carries higher risks of bleeding, nerve irritation, fracture, and dislocation. Hospital stays and recovery timelines are typically longer, often requiring protected weight-bearing with crutches for 6 to 12 weeks to safeguard implant fixation and bone healing.
          </p>
        </div>
      </div>
    </div>
  </section>

  <!-- 4. TOTAL & PARTIAL KNEE SURGERY -->
  <section class="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-xs mb-10">
    <div class="max-w-4xl">
      <span class="text-xs font-bold uppercase tracking-wider text-[#1B4965] bg-[#EAF1F6] px-3 py-1 rounded-full mb-3 inline-block">
        Knee Arthroplasty
      </span>
      <h2 class="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-4 tracking-tight">
        Total &amp; Partial (Unicompartmental) Knee Replacement in Essex
      </h2>
      <p class="text-sm sm:text-base text-slate-700 leading-relaxed mb-4">
        Mr Shankar offers a spectrum of knee preservation, resurfacing, and reconstruction options tailored to the exact pattern of osteoarthritis:
      </p>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-5 text-xs text-slate-700 mb-4">
        <div class="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
          <strong class="text-slate-900 block text-sm">Total Knee Replacement</strong>
          Conventional, computer-navigated, and MAKO robotic-assisted total knee arthroplasty designed to restore coronal mechanical alignment, relieve chronic weight-bearing pain, and correct severe bow-leg or knock-knee deformities.
          <a href="/knee-replacement" class="text-xs font-bold text-[#1B4965] hover:underline block pt-1">
            Explore Total Knee Surgery &rarr;
          </a>
        </div>
        <div class="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
          <strong class="text-slate-900 block text-sm">Partial (Unicompartmental) Knee Replacement</strong>
          Targeted resurfacing of isolated medial or lateral compartment osteoarthritis, preserving the anterior and posterior cruciate ligaments (ACL and PCL) to deliver natural joint kinematics and accelerated functional recovery.
          <a href="/partial-knee-replacement" class="text-xs font-bold text-[#1B4965] hover:underline block pt-1">
            Explore Partial Knee Resurfacing &rarr;
          </a>
        </div>
      </div>
    </div>
  </section>

  <!-- 5. HOSPITAL TECHNOLOGY COMPARISON IN BRENTWOOD -->
  <section class="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-xs mb-10">
    <div class="max-w-4xl">
      <span class="text-xs font-bold uppercase tracking-wider text-[#1B4965] bg-[#EAF1F6] px-3 py-1 rounded-full mb-3 inline-block">
        Private Hospital Facilities
      </span>
      <h2 class="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-4 tracking-tight">
        Private Practice Hospitals &amp; Surgical Technology in Brentwood
      </h2>
      <p class="text-sm sm:text-base text-slate-700 leading-relaxed mb-6">
        Mr Shankar consults and operates across two premier private hospitals in Brentwood, ensuring clear technology mapping for patients and GPs:
      </p>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div class="p-5 rounded-xl border border-slate-200 bg-slate-50/50 space-y-3">
          <div class="flex justify-between items-center">
            <span class="text-xs font-bold uppercase text-emerald-800 bg-emerald-50 px-2.5 py-0.5 rounded border border-emerald-200">MAKO Robotic Centre</span>
            <span class="text-xs text-slate-500 font-semibold">Shenfield Road</span>
          </div>
          <h3 class="text-base font-bold text-slate-900">Nuffield Health Brentwood Hospital</h3>
          <p class="text-xs text-slate-600 leading-relaxed">
            Shenfield Road, Brentwood, Essex CM15 8EH. Tel: <strong>01277 695 695</strong> (Appointments: <strong>01277 886 737</strong>).
          </p>
          <ul class="text-xs text-slate-700 space-y-1">
            <li>&bull; MAKO Robotic-assisted Total Hip, Total Knee &amp; Partial Knee surgery</li>
            <li>&bull; On-site low-dose 3D CT scanner for pre-operative virtual modelling</li>
            <li>&bull; Conventional joint replacement &amp; muscle-sparing approaches</li>
            <li>&bull; 1 mile from Shenfield Station (Elizabeth Line); free on-site parking</li>
          </ul>
          <a href="/nuffield-brentwood-hospital" class="text-xs font-bold text-emerald-700 hover:underline block pt-1">
            View Nuffield Health Brentwood Details &rarr;
          </a>
        </div>

        <div class="p-5 rounded-xl border border-slate-200 bg-slate-50/50 space-y-3">
          <div class="flex justify-between items-center">
            <span class="text-xs font-bold uppercase text-[#1B4965] bg-[#EAF1F6] px-2.5 py-0.5 rounded border border-slate-200">Optical Navigation Centre</span>
            <span class="text-xs text-slate-500 font-semibold">Eagle Way, Great Warley</span>
          </div>
          <h3 class="text-base font-bold text-slate-900">Spire Hartswood Hospital</h3>
          <p class="text-xs text-slate-600 leading-relaxed">
            Eagle Way, Great Warley, Brentwood, Essex CM13 3LE. Tel: <strong>01277 266 766</strong> (Appointments: <strong>01277 266 777</strong>).
          </p>
          <ul class="text-xs text-slate-700 space-y-1">
            <li>&bull; Conventional and optical infrared computer-navigated hip and knee replacement</li>
            <li>&bull; Avoids femoral intramedullary rods; requires no pre-operative CT scan</li>
            <li>&bull; Partial knee surgery &amp; keyhole knee arthroscopy</li>
            <li>&bull; <em>Note: MAKO robotic-assisted surgery is not currently available at Spire Hartswood</em></li>
          </ul>
          <a href="/spire-hartswood-hospital" class="text-xs font-bold text-[#1B4965] hover:underline block pt-1">
            View Spire Hartswood Details &rarr;
          </a>
        </div>
      </div>
    </div>
  </section>

  <!-- 6. BOOKING PATHWAYS -->
  <section class="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-xs mb-10">
    <div class="max-w-4xl">
      <span class="text-xs font-bold uppercase tracking-wider text-[#1B4965] bg-[#EAF1F6] px-3 py-1 rounded-full mb-3 inline-block">
        Appointments &amp; Funding
      </span>
      <h2 class="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-4 tracking-tight">
        Private Consultations, Insured Care &amp; Fixed-Price Self-Funding
      </h2>
      <p class="text-sm sm:text-base text-slate-700 leading-relaxed mb-4">
        Mr Shankar warmly welcomes both privately insured and self-funding patients across Essex:
      </p>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-5 text-xs text-slate-700 mb-6">
        <div class="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
          <strong class="text-slate-900 block text-sm">Private Medical Insurance</strong>
          Fee-assured with all major UK insurers: Bupa, AXA Health, Aviva, Vitality, WPA, Cigna, Healix, Police Mutual. Most insurers require a GP referral letter prior to issuing authorisation codes.
        </div>
        <div class="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
          <strong class="text-slate-900 block text-sm">Self-Funding Fixed Prices</strong>
          Initial Consultation: £250 &bull; Follow-Up Review: £200. Transparent fixed-price surgery packages bundle surgeon fee, anaesthetist fee, theatre time, implants, hospital stay, and physiotherapy.
        </div>
      </div>
      <div class="p-4 rounded-xl bg-slate-100 border border-slate-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <span class="text-xs font-bold text-slate-900 block">Contact Practice Secretary Remya Rexlin:</span>
          <span class="text-xs text-slate-600">Telephone <strong>07587 765888</strong> / <strong>020 3523 0621</strong> &bull; Email: <strong>hip.knee_specialist@yahoo.com</strong></span>
        </div>
        <a
          href="/book-consultation"
          class="bg-[#1B4965] hover:bg-[#13364B] text-white px-4 py-2 rounded-lg text-xs font-bold shrink-0 transition-colors"
        >
          Book Consultation &rarr;
        </a>
      </div>
    </div>
  </section>

  <!-- 7. FREQUENTLY ASKED QUESTIONS -->
  <section class="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-xs mb-12">
    <div class="max-w-4xl">
      <span class="text-xs font-bold uppercase tracking-wider text-[#1B4965] bg-[#EAF1F6] px-3 py-1 rounded-full mb-3 inline-block">
        Patient Guidance
      </span>
      <h2 class="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-6 tracking-tight">
        Frequently Asked Questions: Hip, Knee &amp; Revision Surgery in Essex
      </h2>

      <div class="space-y-4">
        ${ESSEX_FAQS.map((faq, i) => `
          <div class="p-4 sm:p-5 rounded-xl border border-slate-200 bg-slate-50/50">
            <h3 class="text-sm sm:text-base font-bold text-slate-900 mb-2">
              ${faq.question}
            </h3>
            <p class="text-xs sm:text-sm text-slate-600 leading-relaxed">
              ${faq.answer}
            </p>
          </div>
        `).join('')}
      </div>
    </div>
  </section>

  <!-- 8. CONTEXTUAL INTERNAL LINKS -->
  <section class="p-6 sm:p-8 bg-slate-50 rounded-2xl border border-slate-200 mb-8">
    <h3 class="text-lg font-black text-slate-900 mb-4">
      Explore Related Specialist Procedures &amp; Practice Locations
    </h3>
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
      <a href="/hip-replacement" class="p-3 bg-white hover:bg-[#EAF1F6] rounded-xl font-bold text-slate-800 hover:text-[#1B4965] border border-slate-200 transition-colors">
        Total Hip Replacement &rarr;
      </a>
      <a href="/knee-replacement" class="p-3 bg-white hover:bg-[#EAF1F6] rounded-xl font-bold text-slate-800 hover:text-[#1B4965] border border-slate-200 transition-colors">
        Total Knee Replacement &rarr;
      </a>
      <a href="/robotic-hip-replacement" class="p-3 bg-white hover:bg-[#EAF1F6] rounded-xl font-bold text-slate-800 hover:text-[#1B4965] border border-slate-200 transition-colors">
        MAKO Robotic Hip Replacement &rarr;
      </a>
      <a href="/robotic-knee-replacement" class="p-3 bg-white hover:bg-[#EAF1F6] rounded-xl font-bold text-slate-800 hover:text-[#1B4965] border border-slate-200 transition-colors">
        MAKO Robotic Knee Replacement &rarr;
      </a>
      <a href="/revision-hip-replacement" class="p-3 bg-white hover:bg-[#EAF1F6] rounded-xl font-bold text-slate-800 hover:text-[#1B4965] border border-slate-200 transition-colors">
        Revision Hip Replacement &rarr;
      </a>
      <a href="/partial-knee-replacement" class="p-3 bg-white hover:bg-[#EAF1F6] rounded-xl font-bold text-slate-800 hover:text-[#1B4965] border border-slate-200 transition-colors">
        Partial Knee Replacement &rarr;
      </a>
      <a href="/computer-assisted-knee-replacement" class="p-3 bg-white hover:bg-[#EAF1F6] rounded-xl font-bold text-slate-800 hover:text-[#1B4965] border border-slate-200 transition-colors">
        Computer-Navigated Knee Surgery &rarr;
      </a>
      <a href="/minimally-invasive-hip-replacement" class="p-3 bg-white hover:bg-[#EAF1F6] rounded-xl font-bold text-slate-800 hover:text-[#1B4965] border border-slate-200 transition-colors">
        Minimally Invasive Hip Replacement &rarr;
      </a>
      <a href="/nuffield-brentwood-hospital" class="p-3 bg-white hover:bg-[#EAF1F6] rounded-xl font-bold text-slate-800 hover:text-[#1B4965] border border-slate-200 transition-colors">
        Nuffield Health Brentwood &rarr;
      </a>
      <a href="/spire-hartswood-hospital" class="p-3 bg-white hover:bg-[#EAF1F6] rounded-xl font-bold text-slate-800 hover:text-[#1B4965] border border-slate-200 transition-colors">
        Spire Hartswood Hospital &rarr;
      </a>
      <a href="/london-hip-knee-surgeon" class="p-3 bg-white hover:bg-[#EAF1F6] rounded-xl font-bold text-slate-800 hover:text-[#1B4965] border border-slate-200 transition-colors">
        London Hip &amp; Knee Surgeon &rarr;
      </a>
      <a href="/book-consultation" class="p-3 bg-white hover:bg-[#EAF1F6] rounded-xl font-bold text-[#1B4965] border border-slate-200 transition-colors">
        Book Private Consultation &rarr;
      </a>
    </div>
  </section>
`;

const renderLondonPageContent = () => `
  <!-- QUICK CONTACT & LOCATIONS ACTION BAR -->
  <div class="mb-10 p-6 bg-white rounded-2xl border border-slate-200 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
    <div>
      <span class="text-xs uppercase font-extrabold text-[#1B4965] tracking-wider block mb-1">
        London &amp; North East London Orthopaedic Arthroplasty
      </span>
      <h2 class="text-xl font-black text-slate-900">
        Substantive NHS Practice &amp; Private Consultations in Brentwood
      </h2>
      <p class="text-xs text-slate-600 mt-1 max-w-2xl leading-relaxed">
        NHS Consultant at BHRUT (Queen's Hospital Romford &amp; King George Hospital Goodmayes). Private consultations and surgery at Nuffield Health Brentwood and Spire Hartswood in Brentwood, Essex, easily reached via the Elizabeth Line from Central London.
      </p>
    </div>
    <div class="flex flex-wrap items-center gap-3 shrink-0">
      <a
        href="/book-consultation"
        class="bg-[#E8A24C] hover:bg-[#D99136] text-white px-5 py-2.5 rounded-lg text-xs font-bold transition-all shadow-xs"
      >
        Book Private Consultation
      </a>
      <a
        href="/contact"
        class="bg-slate-100 hover:bg-slate-200 text-slate-800 px-5 py-2.5 rounded-lg text-xs font-bold transition-colors"
      >
        Contact Secretary
      </a>
    </div>
  </div>

  <!-- KEY CLINICAL METRICS GRID -->
  <section class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
    <div class="p-5 bg-white rounded-xl border border-slate-200 shadow-2xs">
      <div class="text-[11px] font-bold uppercase text-[#1B4965] tracking-wider mb-1">NHS Clinical Leadership</div>
      <div class="text-base font-black text-slate-900 mb-1">BHRUT NHS Consultant</div>
      <p class="text-xs text-slate-600 leading-relaxed">Substantive Consultant at Queen's and King George Hospitals; former Interim &amp; Acting Clinical Lead for T&amp;O.</p>
    </div>
    <div class="p-5 bg-white rounded-xl border border-slate-200 shadow-2xs">
      <div class="text-[11px] font-bold uppercase text-purple-700 tracking-wider mb-1">Revision Arthroplasty</div>
      <div class="text-base font-black text-slate-900 mb-1">RNOH Stanmore Trained</div>
      <p class="text-xs text-slate-600 leading-relaxed">Subspecialty fellowship training in primary and complex revision hip and knee surgery at the UK's leading orthopaedic centre.</p>
    </div>
    <div class="p-5 bg-white rounded-xl border border-slate-200 shadow-2xs">
      <div class="text-[11px] font-bold uppercase text-emerald-700 tracking-wider mb-1">Robotic &amp; Navigated Care</div>
      <div class="text-base font-black text-slate-900 mb-1">CAOS Diploma &amp; MAKO</div>
      <p class="text-xs text-slate-600 leading-relaxed">Fellowship-trained at Golden Jubilee Hospital, Glasgow; personal surgical series of 100+ MAKO robotic joint replacements.</p>
    </div>
    <div class="p-5 bg-white rounded-xl border border-slate-200 shadow-2xs">
      <div class="text-[11px] font-bold uppercase text-[#1B4965] tracking-wider mb-1">London Transport Link</div>
      <div class="text-base font-black text-slate-900 mb-1">Rail &amp; Elizabeth Line</div>
      <p class="text-xs text-slate-600 leading-relaxed">Direct rail from Liverpool Street (23–25 mins via Greater Anglia; 35–45 mins via Elizabeth Line) to Shenfield and Brentwood.</p>
    </div>
  </section>

  <!-- 1. PROFESSIONAL BACKGROUND & NHS LEADERSHIP -->
  <section class="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-xs mb-10">
    <div class="max-w-4xl">
      <span class="text-xs font-bold uppercase tracking-wider text-[#1B4965] bg-[#EAF1F6] px-3 py-1 rounded-full mb-3 inline-block">
        North East London Leadership
      </span>
      <h2 class="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-4 tracking-tight">
        Consultant Practice &amp; NHS Clinical Leadership in North East London
      </h2>
      <p class="text-sm sm:text-base text-slate-700 leading-relaxed mb-4">
        Mr Shivakumar Shankar is a Consultant Orthopaedic Surgeon specialising in hip and knee reconstruction, joint preservation, and complex revision surgery. Holding a substantive NHS Consultant appointment at Barking, Havering and Redbridge University Hospitals NHS Trust (BHRUT) since 2017, Mr Shankar serves a diverse population across Havering, Redbridge, Barking &amp; Dagenham, and the wider North East London health economy.
      </p>
      <p class="text-sm sm:text-base text-slate-700 leading-relaxed mb-4">
        Throughout his tenure at Queen's Hospital in Romford (a major acute regional trauma centre) and King George Hospital in Goodmayes (the high-volume elective orthopaedic surgical centre), Mr Shankar has held senior clinical leadership positions. He has served as Interim &amp; Acting Clinical Lead for Trauma and Orthopaedics, Clinical Director for Trauma and Orthopaedics, and Clinical Lead for Femur Fracture Management. He has spearheaded critical waiting-list reduction initiatives—including the landmark 'Bones R Us' and HULK-10 high-efficiency joint replacement programmes—expanding surgical access and maintaining exceptional surgical governance standards.
      </p>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t border-slate-100 text-xs text-slate-700">
        <div class="p-3 bg-slate-50 rounded-lg">
          <strong class="block text-slate-900 mb-0.5">Queen's Hospital Romford</strong>
          Major regional acute hospital and trauma centre in Romford, Greater London (BHRUT).
        </div>
        <div class="p-3 bg-slate-50 rounded-lg">
          <strong class="block text-slate-900 mb-0.5">King George Hospital Goodmayes</strong>
          High-volume elective orthopaedic surgery hub for planned hip &amp; knee replacement and MAKO robotic surgery.
        </div>
        <div class="p-3 bg-slate-50 rounded-lg">
          <strong class="block text-slate-900 mb-0.5">NHS Waiting-List Innovator</strong>
          Led weekend super-clinics assessing 260 outpatients in 2 days and multi-theatre arthroplasty sprints.
        </div>
      </div>
    </div>
  </section>

  <!-- 2. TERTIARY FELLOWSHIPS & CREDENTIALS -->
  <section class="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-xs mb-10">
    <div class="max-w-4xl">
      <span class="text-xs font-bold uppercase tracking-wider text-[#1B4965] bg-[#EAF1F6] px-3 py-1 rounded-full mb-3 inline-block">
        Surgical Credentials &amp; Training
      </span>
      <h2 class="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-4 tracking-tight">
        Tertiary Fellowship Training &amp; Specialist Arthroplasty Credentials
      </h2>
      <p class="text-sm sm:text-base text-slate-700 leading-relaxed mb-4">
        Mr Shankar's surgical expertise is built upon formal higher surgical training within the London Deanery and subspecialist arthroplasty fellowships at premier UK and international institutions:
      </p>
      <div class="space-y-3 text-xs sm:text-sm text-slate-700 mb-4">
        <div class="p-4 rounded-xl bg-slate-50 border border-slate-200">
          <strong class="text-slate-900 block text-sm mb-1">Royal National Orthopaedic Hospital (RNOH), Stanmore</strong>
          Completed a dedicated Lower Limb Arthroplasty and Revision Fellowship shared between RNOH Stanmore (the UK's pre-eminent tertiary orthopaedic specialist hospital) and St Albans Hospital, gaining extensive experience in primary and complex revision hip and knee reconstructions.
        </div>
        <div class="p-4 rounded-xl bg-slate-50 border border-slate-200">
          <strong class="text-slate-900 block text-sm mb-1">Golden Jubilee National Hospital, Glasgow</strong>
          Completed a specialist subspecialty fellowship in computer-assisted navigation and robotic hip and knee arthroplasty, earning the formal Postgraduate Diploma in Computer and Robot-Assisted Orthopaedic Surgery.
        </div>
        <div class="p-4 rounded-xl bg-slate-50 border border-slate-200">
          <strong class="text-slate-900 block text-sm mb-1">Academic &amp; Postgraduate Qualifications</strong>
          Master of Science (MSc) in Trauma &amp; Orthopaedics from University College London (UCL), Fellow of the Royal College of Surgeons of Edinburgh (FRCSEd Tr &amp; Orth), and Certificate of Completion of Training (CCT awarded October 2016).
        </div>
      </div>
    </div>
  </section>

  <!-- 3. DEDICATED REVISION HIP REPLACEMENT SECTION -->
  <section class="bg-white rounded-2xl p-6 sm:p-8 border-2 border-purple-200 shadow-xs mb-10">
    <div class="max-w-4xl">
      <span class="text-xs font-bold uppercase tracking-wider text-purple-800 bg-purple-50 px-3 py-1 rounded-full mb-3 inline-block border border-purple-200">
        Complex Hip Arthroplasty
      </span>
      <h2 class="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-4 tracking-tight">
        Revision Hip Replacement Surgeon for London and North East London Patients
      </h2>
      <p class="text-sm sm:text-base text-slate-700 leading-relaxed mb-4">
        For patients living in London and North East London who are experiencing ongoing pain, instability, or mechanical issues with an existing artificial hip joint, specialised tertiary-level assessment is essential. A hip replacement that has performed reliably for many years can deteriorate, lose fixation, or suffer bone loss around the implants.
      </p>
      <p class="text-sm sm:text-base text-slate-700 leading-relaxed mb-4">
        Mr Shivakumar Shankar provides thorough, systematic evaluation for patients with problematic previous hip replacements, utilising the diagnostic protocols and surgical techniques honed during his subspecialist fellowship at RNOH Stanmore:
      </p>

      <div class="p-5 bg-purple-50/50 rounded-2xl border border-purple-200 mb-6 space-y-3 text-xs sm:text-sm text-slate-700">
        <h3 class="text-sm sm:text-base font-bold text-slate-900">
          Complex Revision Hip Surgery Across NHS and Private Practice for London Patients
        </h3>
        <p class="leading-relaxed">
          Mr Shankar delivers revision hip replacement surgery across complementary practice settings, matching each patient to the appropriate clinical environment:
        </p>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
          <div class="p-3.5 bg-white rounded-xl border border-purple-100 space-y-1">
            <strong class="text-slate-900 block text-xs">Complex NHS Revision Surgery (BHRUT)</strong>
            Mr Shankar undertakes complex revision hip replacement surgery and complex hip reconstruction within his NHS hospital practice at Barking, Havering and Redbridge University Hospitals NHS Trust (BHRUT). Complex revision procedures are managed within the appropriate NHS surgical setting, with access to specialist multidisciplinary assessment, complex reconstruction resources and perioperative support as clinically required.
          </div>
          <div class="p-3.5 bg-white rounded-xl border border-purple-100 space-y-1">
            <strong class="text-slate-900 block text-xs">Private Hospital Practice (Brentwood)</strong>
            For private patients from London, selected revision hip replacement procedures suitable for the facilities and perioperative support available at private hospitals are undertaken by Mr Shankar at Nuffield Health Brentwood Hospital and Spire Hartswood Hospital following individual clinical assessment and appropriate pre-operative investigations.
          </div>
        </div>
        <p class="text-[11px] text-slate-500 italic pt-1">
          The decision regarding the appropriate hospital and surgical pathway depends on the complexity of the revision, patient comorbidities, anticipated reconstructive requirements and available hospital resources.
        </p>
      </div>

      <div class="space-y-6 pt-2">
        <div>
          <h3 class="text-base sm:text-lg font-bold text-slate-900 mb-2">
            Investigating the Problematic Hip Replacement
          </h3>
          <p class="text-xs sm:text-sm text-slate-700 leading-relaxed mb-3">
            Patients often present with groin ache, pain on initiating walking, thigh discomfort, limb length discrepancy, or sudden giving way. Mr Shankar conducts a multi-step investigation:
          </p>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-700">
            <div class="p-3.5 bg-slate-50 rounded-xl border border-slate-200">
              <strong class="text-slate-900 block mb-1">Differentiating Pain Sources</strong>
              Distinguishing prosthetic failure from referred lumbar spine nerve root irritation, trochanteric bursitis, or psoas tendon impingement against an anteriorly prominent cup.
            </div>
            <div class="p-3.5 bg-slate-50 rounded-xl border border-slate-200">
              <strong class="text-slate-900 block mb-1">Aseptic Loosening &amp; Osteolysis</strong>
              Serial radiographs and MARS CT to identify implant migration, fibrous tissue formation at bone-implant interfaces, and cavitary bone loss caused by polyethylene wear debris.
            </div>
            <div class="p-3.5 bg-slate-50 rounded-xl border border-slate-200">
              <strong class="text-slate-900 block mb-1">Excluding Occult Infection</strong>
              Mandatory inflammatory blood serology (ESR, CRP) and, where indicated, ultrasound-guided synovial fluid aspiration sent for extended microbiological culture before contemplating mechanical revision.
            </div>
            <div class="p-3.5 bg-slate-50 rounded-xl border border-slate-200">
              <strong class="text-slate-900 block mb-1">Instability &amp; Dislocation Risk</strong>
              Assessing acetabular cup version, inclination, femoral offset, and abductor muscle integrity in patients experiencing recurrent subluxation or dislocation episodes.
            </div>
          </div>
        </div>

        <div>
          <h3 class="text-base sm:text-lg font-bold text-slate-900 mb-2">
            Reconstructive Surgical Strategies
          </h3>
          <p class="text-xs sm:text-sm text-slate-700 leading-relaxed mb-3">
            Surgical revision is customised to the specific structural deficits:
          </p>
          <ul class="text-xs sm:text-sm text-slate-700 space-y-2 mb-4">
            <li class="flex items-start gap-2">
              <span class="text-purple-700 font-bold">&bull;</span>
              <span><strong>Modular Liner &amp; Head Exchange:</strong> In patients with isolated bearing wear and well-integrated, undamaged metal components, replacing the polyethylene liner and modular head can restore stability without removing bone-fixed shells.</span>
            </li>
            <li class="flex items-start gap-2">
              <span class="text-purple-700 font-bold">&bull;</span>
              <span><strong>Acetabular Revision:</strong> Removing loose cups and reconstructing acetabular bone stock using highly porous titanium or trabecular metal cups, screw augmentation, and modular structural wedges.</span>
            </li>
            <li class="flex items-start gap-2">
              <span class="text-purple-700 font-bold">&bull;</span>
              <span><strong>Femoral Stem Revision:</strong> Removing loose or fractured femoral stems and achieving stable diaphyseal fixation using uncemented tapered fluted modular or monobloc titanium revision stems.</span>
            </li>
          </ul>
        </div>

        <div class="p-4 rounded-xl bg-purple-50 border border-purple-200 text-xs sm:text-sm text-purple-950">
          <strong>Clinical Note on Surgical Complexity:</strong> Revision hip surgery involves greater operative exposure, longer surgical durations, and tailored post-operative weight-bearing precautions compared to primary hip replacement. Cases requiring complex two-stage management for multi-organism infection or extensive pelvic reconstruction are managed with multidisciplinary team coordination.
        </div>
      </div>
    </div>
  </section>

  <!-- 4. PRIMARY HIP & KNEE REPLACEMENT -->
  <section class="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-xs mb-10">
    <div class="max-w-4xl">
      <span class="text-xs font-bold uppercase tracking-wider text-[#1B4965] bg-[#EAF1F6] px-3 py-1 rounded-full mb-3 inline-block">
        Primary Arthroplasty
      </span>
      <h2 class="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-4 tracking-tight">
        Primary Hip &amp; Knee Surgery: Conventional, Navigated &amp; Robotic
      </h2>
      <p class="text-sm sm:text-base text-slate-700 leading-relaxed mb-4">
        Mr Shankar provides comprehensive primary joint reconstruction for London patients:
      </p>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs text-slate-700 mb-4">
        <div class="p-4 rounded-xl bg-slate-50 border border-slate-200">
          <strong class="text-slate-900 block text-sm mb-1">Primary Total Hip Replacement</strong>
          Muscle-sparing direct anterior and Rottinger approaches, durable ceramic bearings, and precision anatomical offset restoration.
        </div>
        <div class="p-4 rounded-xl bg-slate-50 border border-slate-200">
          <strong class="text-slate-900 block text-sm mb-1">Total Knee Replacement</strong>
          Conventional and computer-navigated arthroplasty achieving neutral coronal alignment and dynamic ligament balancing.
        </div>
        <div class="p-4 rounded-xl bg-slate-50 border border-slate-200">
          <strong class="text-slate-900 block text-sm mb-1">Partial Knee Resurfacing</strong>
          Medial or lateral unicompartmental knee replacement preserving native cruciate ligaments and native knee proprioception.
        </div>
      </div>
      <div class="flex flex-wrap gap-3 pt-2">
        <a href="/hip-replacement" class="text-xs font-bold text-[#1B4965] hover:underline">Hip Replacement &rarr;</a>
        <a href="/knee-replacement" class="text-xs font-bold text-[#1B4965] hover:underline">Knee Replacement &rarr;</a>
        <a href="/partial-knee-replacement" class="text-xs font-bold text-[#1B4965] hover:underline">Partial Knee &rarr;</a>
        <a href="/robotic-hip-replacement" class="text-xs font-bold text-[#1B4965] hover:underline">Robotic Hip &rarr;</a>
      </div>
    </div>
  </section>

  <!-- 5. ACCESSING BRENTWOOD CLINICS FROM LONDON -->
  <section class="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-xs mb-10">
    <div class="max-w-4xl">
      <span class="text-xs font-bold uppercase tracking-wider text-[#1B4965] bg-[#EAF1F6] px-3 py-1 rounded-full mb-3 inline-block">
        Travel &amp; Practice Locations
      </span>
      <h2 class="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-4 tracking-tight">
        Accessing Private Consultations &amp; Surgery from London
      </h2>
      <p class="text-sm sm:text-base text-slate-700 leading-relaxed mb-4">
        Mr Shankar's private surgical practice is centred at two premier private hospitals in Brentwood, Essex—chosen specifically for their modern laminar airflow operating theatres, on-site 3D CT and MRI diagnostics, advanced robotic technology, and tranquil recovery environment. <strong>Mr Shankar does not operate out of central London consulting rooms</strong>; instead, London patients travel to Brentwood, which is exceptionally well-connected:
      </p>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-5 text-xs text-slate-700 mb-6">
        <div class="p-4 rounded-xl bg-slate-50 border border-slate-200">
          <strong class="text-slate-900 block text-sm mb-1 flex items-center gap-1.5">
            <Train size={15} className="text-[#1B4965]" />
            Rail &amp; Elizabeth Line Transit
          </strong>
          <p class="leading-relaxed mb-2">
            Frequent train services run directly from Central London stations:
          </p>
          <ul class="space-y-1 text-slate-600">
            <li>&bull; <strong>Greater Anglia Fast Trains (from Liverpool Street):</strong> ~23–25 mins direct to Shenfield</li>
            <li>&bull; <strong>Elizabeth Line (from Liverpool Street / Stratford):</strong> ~35–45 mins to Shenfield / ~38 mins to Brentwood</li>
            <li>&bull; <strong>From Paddington / Farringdon / Tottenham Court Road:</strong> Direct Elizabeth Line through-trains</li>
            <li>&bull; Shenfield Station is approx. 1 mile from Nuffield Brentwood (5 mins taxi); Brentwood Station is approx. 5 mins taxi to Spire Hartswood.</li>
          </ul>
        </div>

        <div class="p-4 rounded-xl bg-slate-50 border border-slate-200">
          <strong class="text-slate-900 block text-sm mb-1 flex items-center gap-1.5">
            <Car size={15} className="text-[#1B4965]" />
            Road Access &amp; Free On-Site Parking
          </strong>
          <p class="leading-relaxed mb-2">
            Both hospitals are situated immediately accessible from major road arteries:
          </p>
          <ul class="space-y-1 text-slate-600">
            <li>&bull; Direct access via the <strong>A12</strong> and <strong>M25 (Junction 28 &amp; 29)</strong></li>
            <li>&bull; Approx. 20–30 mins driving from Romford, Ilford, and North East London</li>
            <li>&bull; <strong>Free On-Site Parking:</strong> Both Spire Hartswood and Nuffield Brentwood provide complimentary patient parking with accessible bays.</li>
          </ul>
        </div>
      </div>
    </div>
  </section>

  <!-- 6. NHS VS PRIVATE REFERRAL PATHWAYS -->
  <section class="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-xs mb-10">
    <div class="max-w-4xl">
      <span class="text-xs font-bold uppercase tracking-wider text-[#1B4965] bg-[#EAF1F6] px-3 py-1 rounded-full mb-3 inline-block">
        Referral Pathways
      </span>
      <h2 class="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-4 tracking-tight">
        Understanding Referral Pathways: NHS Care vs Private Consultation
      </h2>
      <p class="text-sm sm:text-base text-slate-700 leading-relaxed mb-4">
        Mr Shankar maintains distinct NHS and private clinical services to serve patients according to their needs and preferences:
      </p>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-5 text-xs text-slate-700 mb-6">
        <div class="p-4 rounded-xl bg-sky-50 border border-sky-200 space-y-2">
          <strong class="text-slate-900 block text-sm">NHS Referral Pathway (BHRUT)</strong>
          <p class="text-slate-600 leading-relaxed">
            NHS patients are assessed and treated within Barking, Havering and Redbridge University Hospitals NHS Trust at Queen's Hospital in Romford or King George Hospital in Goodmayes. Referrals must be initiated by your NHS GP through the NHS e-Referral Service (e-RS) addressed to the Orthopaedic Department.
          </p>
        </div>

        <div class="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
          <strong class="text-slate-900 block text-sm">Private Consultation Pathway (Brentwood)</strong>
          <p class="text-slate-600 leading-relaxed">
            Private consultations at Nuffield Health Brentwood or Spire Hartswood provide rapid access without NHS waiting list delays. Patients benefit from consultant-delivered continuity with Mr Shankar personally performing your surgery. Welcomes insured (Bupa, AXA, Aviva, Vitality, WPA) and self-funding patients (£250 initial consultation).
          </p>
        </div>
      </div>

      <div class="p-4 rounded-xl bg-slate-100 border border-slate-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <span class="text-xs font-bold text-slate-900 block">Private Medical Secretary (Remya Rexlin):</span>
          <span class="text-xs text-slate-600">Telephone: <strong>07587 765888</strong> / <strong>020 3523 0621</strong> &bull; Email: <strong>hip.knee_specialist@yahoo.com</strong></span>
        </div>
        <a
          href="/book-consultation"
          class="bg-[#1B4965] hover:bg-[#13364B] text-white px-4 py-2 rounded-lg text-xs font-bold shrink-0 transition-colors"
        >
          Book Consultation &rarr;
        </a>
      </div>
    </div>
  </section>

  <!-- 7. FREQUENTLY ASKED QUESTIONS -->
  <section class="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-xs mb-12">
    <div class="max-w-4xl">
      <span class="text-xs font-bold uppercase tracking-wider text-[#1B4965] bg-[#EAF1F6] px-3 py-1 rounded-full mb-3 inline-block">
        Patient Guidance
      </span>
      <h2 class="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-6 tracking-tight">
        Frequently Asked Questions: London &amp; North East London Care
      </h2>

      <div class="space-y-4">
        ${LONDON_FAQS.map((faq, i) => `
          <div class="p-4 sm:p-5 rounded-xl border border-slate-200 bg-slate-50/50">
            <h3 class="text-sm sm:text-base font-bold text-slate-900 mb-2">
              ${faq.question}
            </h3>
            <p class="text-xs sm:text-sm text-slate-600 leading-relaxed">
              ${faq.answer}
            </p>
          </div>
        `).join('')}
      </div>
    </div>
  </section>

  <!-- 8. CONTEXTUAL INTERNAL LINKS -->
  <section class="p-6 sm:p-8 bg-slate-50 rounded-2xl border border-slate-200 mb-8">
    <h3 class="text-lg font-black text-slate-900 mb-4">
      Explore Related Procedures &amp; Practice Locations
    </h3>
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
      <a href="/hip-replacement" class="p-3 bg-white hover:bg-[#EAF1F6] rounded-xl font-bold text-slate-800 hover:text-[#1B4965] border border-slate-200 transition-colors">
        Total Hip Replacement &rarr;
      </a>
      <a href="/knee-replacement" class="p-3 bg-white hover:bg-[#EAF1F6] rounded-xl font-bold text-slate-800 hover:text-[#1B4965] border border-slate-200 transition-colors">
        Total Knee Replacement &rarr;
      </a>
      <a href="/robotic-hip-replacement" class="p-3 bg-white hover:bg-[#EAF1F6] rounded-xl font-bold text-slate-800 hover:text-[#1B4965] border border-slate-200 transition-colors">
        MAKO Robotic Hip Replacement &rarr;
      </a>
      <a href="/robotic-knee-replacement" class="p-3 bg-white hover:bg-[#EAF1F6] rounded-xl font-bold text-slate-800 hover:text-[#1B4965] border border-slate-200 transition-colors">
        MAKO Robotic Knee Replacement &rarr;
      </a>
      <a href="/revision-hip-replacement" class="p-3 bg-white hover:bg-[#EAF1F6] rounded-xl font-bold text-slate-800 hover:text-[#1B4965] border border-slate-200 transition-colors">
        Revision Hip Replacement &rarr;
      </a>
      <a href="/partial-knee-replacement" class="p-3 bg-white hover:bg-[#EAF1F6] rounded-xl font-bold text-slate-800 hover:text-[#1B4965] border border-slate-200 transition-colors">
        Partial Knee Replacement &rarr;
      </a>
      <a href="/computer-assisted-knee-replacement" class="p-3 bg-white hover:bg-[#EAF1F6] rounded-xl font-bold text-slate-800 hover:text-[#1B4965] border border-slate-200 transition-colors">
        Computer-Navigated Knee Surgery &rarr;
      </a>
      <a href="/minimally-invasive-hip-replacement" class="p-3 bg-white hover:bg-[#EAF1F6] rounded-xl font-bold text-slate-800 hover:text-[#1B4965] border border-slate-200 transition-colors">
        Minimally Invasive Hip Replacement &rarr;
      </a>
      <a href="/essex-hip-knee-surgeon" class="p-3 bg-white hover:bg-[#EAF1F6] rounded-xl font-bold text-slate-800 hover:text-[#1B4965] border border-slate-200 transition-colors">
        Essex Hip &amp; Knee Surgeon &rarr;
      </a>
      <a href="/nuffield-brentwood-hospital" class="p-3 bg-white hover:bg-[#EAF1F6] rounded-xl font-bold text-slate-800 hover:text-[#1B4965] border border-slate-200 transition-colors">
        Nuffield Health Brentwood &rarr;
      </a>
      <a href="/spire-hartswood-hospital" class="p-3 bg-white hover:bg-[#EAF1F6] rounded-xl font-bold text-slate-800 hover:text-[#1B4965] border border-slate-200 transition-colors">
        Spire Hartswood Hospital &rarr;
      </a>
      <a href="/queens-hospital-romford" class="p-3 bg-white hover:bg-[#EAF1F6] rounded-xl font-bold text-slate-800 hover:text-[#1B4965] border border-slate-200 transition-colors">
        Queen's Hospital Romford (NHS) &rarr;
      </a>
      <a href="/book-consultation" class="p-3 bg-white hover:bg-[#EAF1F6] rounded-xl font-bold text-[#1B4965] border border-slate-200 transition-colors">
        Book Private Consultation &rarr;
      </a>
    </div>
  </section>
`;

// Complete Page Definitions for all indexable canonical routes
const pageDefinitions = [
  // 1. Home
  {
    path: '',
    title: 'Mr Shivakumar Shankar | London & Essex Hip and Knee Surgeon',
    description: 'Mr Shivakumar Shankar is a Consultant Orthopaedic Hip and Knee Surgeon in London and Essex, offering hip and knee replacement, robotic surgery & arthroscopy.',
    canonical: 'https://www.shivakumarshankar.co.uk/',
    bodyHtml: renderPageShell(
      '',
      'Restoring your active lifestyle',
      'Mr Shivakumar Shankar — Consultant Orthopaedic Hip and Knee Surgeon in London and Essex',
      'Consultant Orthopaedic Surgeon providing specialist assessment and surgery across <a href="/hip-replacement" class="font-bold underline text-[#1B4965] hover:text-[#0A192F]">hip replacement</a>, <a href="/knee-replacement" class="font-bold underline text-[#1B4965] hover:text-[#0A192F]">knee replacement</a>, <a href="/robotic-hip-replacement" class="font-bold underline text-[#1B4965] hover:text-[#0A192F]">MAKO robotic hip</a> and <a href="/robotic-knee-replacement" class="font-bold underline text-[#1B4965] hover:text-[#0A192F]">robotic knee replacement</a>, <a href="/computer-assisted-hip-replacement" class="font-bold underline text-[#1B4965] hover:text-[#0A192F]">computer-assisted joint replacement</a>, <a href="/minimally-invasive-hip-replacement" class="font-bold underline text-[#1B4965] hover:text-[#0A192F]">minimally invasive hip surgery</a>, <a href="/revision-hip-replacement" class="font-bold underline text-[#1B4965] hover:text-[#0A192F]">revision hip replacement</a>, and <a href="/knee-arthroscopy" class="font-bold underline text-[#1B4965] hover:text-[#0A192F]">knee arthroscopy</a> in Brentwood, Essex, and London. Private consultations at <a href="/spire-hartswood-hospital" class="font-bold underline text-[#1B4965] hover:text-[#0A192F]">Spire Hartswood Hospital</a> and <a href="/nuffield-brentwood-hospital" class="font-bold underline text-[#1B4965] hover:text-[#0A192F]">Nuffield Health Brentwood Hospital</a>, with substantive NHS practice at <a href="/queens-hospital-romford" class="font-bold underline text-[#1B4965] hover:text-[#0A192F]">Queen\'s Hospital, Romford</a> and <a href="/king-george-hospital-goodmayes" class="font-bold underline text-[#1B4965] hover:text-[#0A192F]">King George Hospital, Goodmayes</a>.',
      `
      ${renderCardGrid([
        {
          title: 'Regional Robotic Pioneer',
          desc: 'Mr Shankar was the first surgeon to perform computer-assisted and <a href="/robotic-hip-replacement" class="font-bold underline text-[#1B4965] hover:text-[#0A192F]">robotic total hip replacement</a> in Essex and North East London, and provides private <a href="/robotic-knee-replacement" class="font-bold underline text-[#1B4965] hover:text-[#0A192F]">MAKO robotic knee replacement</a> at Nuffield Health Brentwood Hospital.'
        },
        {
          title: 'Minimally Invasive Joint Care',
          desc: 'Specialist expertise in tissue-sparing Rottinger anterior hip surgery and keyhole knee arthroscopy preserving vital soft tissues, supporting a patient-focused approach to recovery and rehabilitation.'
        },
        {
          title: 'Revision Hip Replacement',
          desc: 'Specialist assessment, component exchange, and complex reconstruction for painful, loose, worn, or unstable hip replacements across private and NHS hospital settings (<a href="/revision-hip-replacement" class="font-bold underline text-[#1B4965] hover:text-[#0A192F]">learn more about revision hip surgery</a>).'
        },
        {
          title: 'Patient Feedback & Reviews',
          desc: 'Read independently published patient feedback and reviews about Mr Shankar\'s care, including experiences of hip and knee surgery and recovery.'
        }
      ])}

      <!-- Media & Social Carousel Section -->
      <section id="media" class="py-16 border-t border-slate-200 bg-slate-50 rounded-2xl p-6 sm:p-8 mb-12">
        <div class="text-center max-w-3xl mx-auto mb-8">
          <span class="inline-block px-3 py-1 rounded-full bg-white border border-slate-200 text-[#1B4965] text-xs font-bold uppercase tracking-wider mb-2">
            Professional News &amp; Updates
          </span>
          <h2 class="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Latest News &amp; Professional Updates
          </h2>
          <p class="text-slate-600 text-xs sm:text-sm mt-2 leading-relaxed">
            Follow Mr Shivakumar Shankar for professional updates, patient education and information about developments in hip and knee surgery.
          </p>
        </div>

        <!-- Carousel Cards Container (Responsive & Accessible Static Representation) -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          <!-- Card 1: 29 September 2026 -->
          <article data-carousel-card class="p-5 bg-white rounded-xl border border-slate-200 shadow-xs flex flex-col justify-between overflow-hidden">
            <div>
              <div class="relative aspect-16/10 w-full bg-slate-900 overflow-hidden rounded-lg mb-3">
                <img src="/nuffield-brentwood-mako-2026-v1.jpg" alt="Mr Shivakumar Shankar with the Stryker specialist and surgical scrub team following the first MAKO robotic-assisted joint replacement at Nuffield Health Brentwood Hospital" class="w-full h-full object-cover" width="600" height="375" loading="lazy" />
              </div>
              <div class="flex items-center justify-between text-[11px] text-slate-500 mb-2">
                <span class="font-bold text-[#1B4965] uppercase tracking-wider text-[10px] bg-[#EAF1F6] px-2 py-0.5 rounded">Robotic Surgery</span>
                <span class="font-semibold text-slate-700">29 September 2026</span>
              </div>
              <h3 class="font-bold text-slate-900 text-sm mb-2 line-clamp-2">MAKO Robotic-Assisted Joint Replacement Introduced to Private Practice in Brentwood</h3>
              <p class="text-xs text-slate-600 leading-relaxed line-clamp-2">
                On 29 September 2026, Mr Shivakumar Shankar performed his first MAKO robotic-assisted joint replacement at Nuffield Health Brentwood Hospital, marking an important development in his private hip and knee practice.
              </p>
            </div>
            <a href="https://www.instagram.com/shivakumarshankar/" target="_blank" rel="noopener noreferrer" class="mt-4 text-xs font-bold text-[#1B4965] hover:underline flex items-center gap-1">
              Read more &rarr;
            </a>
          </article>

          <!-- Card 2: 24 September 2026 -->
          <article data-carousel-card class="p-5 bg-white rounded-xl border border-slate-200 shadow-xs flex flex-col justify-between overflow-hidden">
            <div>
              <div class="relative aspect-16/10 w-full bg-slate-900 overflow-hidden rounded-lg mb-3">
                <img src="/shankar-personal-100-mako-2026.jpg" alt="Mr Shivakumar Shankar marking his personal milestone of 100 MAKO robotic-assisted joint replacement procedures personally performed by him" class="w-full h-full object-cover" width="600" height="375" loading="lazy" />
              </div>
              <div class="flex items-center justify-between text-[11px] text-slate-500 mb-2">
                <span class="font-bold text-[#1B4965] uppercase tracking-wider text-[10px] bg-[#EAF1F6] px-2 py-0.5 rounded">Robotic Surgery</span>
                <span class="font-semibold text-slate-700">24 September 2026</span>
              </div>
              <h3 class="font-bold text-slate-900 text-sm mb-2 line-clamp-2">100 MAKO Robotic-Assisted Joint Replacements — A Personal Surgical Milestone for Mr Shankar</h3>
              <p class="text-xs text-slate-600 leading-relaxed line-clamp-2">
                On 24 September 2026, Mr Shivakumar Shankar marked a personal surgical milestone of completing 100 MAKO robotic-assisted joint replacement procedures personally performed by him (representing his individual surgical series, rather than a trust total for BHRUT).
              </p>
            </div>
            <a href="https://www.instagram.com/shivakumarshankar/" target="_blank" rel="noopener noreferrer" class="mt-4 text-xs font-bold text-[#1B4965] hover:underline flex items-center gap-1">
              Read more &rarr;
            </a>
          </article>

          <!-- Card 3: 18 January 2023 -->
          <article data-carousel-card class="p-5 bg-white rounded-xl border border-slate-200 shadow-xs flex flex-col justify-between overflow-hidden">
            <div>
              <div class="relative aspect-16/10 w-full bg-slate-900 overflow-hidden rounded-lg mb-3">
                <img src="/bhrut-100th-robotic-joint-2023.jpg" alt="BHRUT NHS Trust marking the 100th patient robotic joint replacement at King George Hospital" class="w-full h-full object-cover" width="600" height="375" loading="lazy" />
              </div>
              <div class="flex items-center justify-between text-[11px] text-slate-500 mb-2">
                <span class="font-bold text-[#1B4965] uppercase tracking-wider text-[10px] bg-[#EAF1F6] px-2 py-0.5 rounded">Robotic Surgery</span>
                <span class="font-semibold text-slate-700">18 January 2023</span>
              </div>
              <h3 class="font-bold text-slate-900 text-sm mb-2 line-clamp-2">BHRUT NHS Trust: 100th Robotic Joint Replacement Milestone (Catherine’s Story)</h3>
              <p class="text-xs text-slate-600 leading-relaxed line-clamp-2">
                Fitness manager Catherine O'Brien-Passfield becomes the 100th patient to receive a robotic-assisted joint replacement at Barking, Havering and Redbridge University Hospitals NHS Trust, performed by Mr Shivakumar Shankar.
              </p>
            </div>
            <a href="https://www.bhrhospitals.nhs.uk/news/fitness-manager-catherine-gets-a-whole-new-lease-of-life-after-being-the-100th-patient-to-have-a-robotic-joint-replacement-5735" target="_blank" rel="noopener noreferrer" class="mt-4 text-xs font-bold text-[#1B4965] hover:underline flex items-center gap-1">
              Read more &rarr;
            </a>
          </article>

          <!-- Card 4: 16 August 2021 -->
          <article data-carousel-card class="p-5 bg-white rounded-xl border border-slate-200 shadow-xs flex flex-col justify-between overflow-hidden">
            <div>
              <div class="relative aspect-16/10 w-full bg-slate-900 overflow-hidden rounded-lg mb-3">
                <img src="./King George Hospital entrance.jpeg" alt="King George Hospital Elective Surgical Hub" class="w-full h-full object-cover" width="600" height="375" loading="lazy" />
              </div>
              <div class="flex items-center justify-between text-[11px] text-slate-500 mb-2">
                <span class="font-bold text-[#1B4965] uppercase tracking-wider text-[10px] bg-[#EAF1F6] px-2 py-0.5 rounded">Clinical Education</span>
                <span class="font-semibold text-slate-700">16 August 2021</span>
              </div>
              <h3 class="font-bold text-slate-900 text-sm mb-2 line-clamp-2">BHR Hospitals: ‘From Bones R Us to Back2Backs’ — 51 Hip &amp; Knee Replacements in 5 Days</h3>
              <p class="text-xs text-slate-600 leading-relaxed line-clamp-2">
                Consultant Shivakumar Shankar specifically named in the Trust's elective recovery programme, achieving 51 hip and knee replacements in five days through focused surgical sprints.
              </p>
            </div>
            <a href="https://www.bhrhospitals.nhs.uk/news/from-bones-r-us-to-back2backs-51-hip-and-knee-replacements-in-five-days-4933" target="_blank" rel="noopener noreferrer" class="mt-4 text-xs font-bold text-[#1B4965] hover:underline flex items-center gap-1">
              Read more &rarr;
            </a>
          </article>

          <!-- Card 5: 13 July 2021 -->
          <article data-carousel-card class="p-5 bg-white rounded-xl border border-slate-200 shadow-xs flex flex-col justify-between overflow-hidden">
            <div>
              <div class="relative aspect-16/10 w-full bg-slate-900 overflow-hidden rounded-lg mb-3">
                <img src="./Queens Hospital.jpg" alt="Queen's Hospital Romford" class="w-full h-full object-cover" width="600" height="375" loading="lazy" />
              </div>
              <div class="flex items-center justify-between text-[11px] text-slate-500 mb-2">
                <span class="font-bold text-[#1B4965] uppercase tracking-wider text-[10px] bg-[#EAF1F6] px-2 py-0.5 rounded">Clinical Education</span>
                <span class="font-semibold text-slate-700">13 July 2021</span>
              </div>
              <h3 class="font-bold text-slate-900 text-sm mb-2 line-clamp-2">BHR Hospitals: ‘Super’ Clinics Led by Mr Shankar Tackle Waiting Lists (260 Outpatients in 2 Days)</h3>
              <p class="text-xs text-slate-600 leading-relaxed line-clamp-2">
                Mr Shankar led high-volume weekend outpatient recovery clinics at Barking, Havering and Redbridge University Hospitals NHS Trust, assessing 260 patients across two days to accelerate specialist care.
              </p>
            </div>
            <a href="https://www.bhrhospitals.nhs.uk/news/super-clinics-to-help-reduce-waiting-times-4886" target="_blank" rel="noopener noreferrer" class="mt-4 text-xs font-bold text-[#1B4965] hover:underline flex items-center gap-1">
              Read more &rarr;
            </a>
          </article>

          <!-- Card 6: 30 July 2020 -->
          <article data-carousel-card class="p-5 bg-white rounded-xl border border-slate-200 shadow-xs flex flex-col justify-between overflow-hidden">
            <div>
              <div class="relative aspect-16/10 w-full bg-slate-900 overflow-hidden rounded-lg mb-3">
                <img src="./Attend anywhere virtual clinic.png" alt="Attend Anywhere Virtual Orthopaedic Clinic" class="w-full h-full object-cover" width="600" height="375" loading="lazy" />
              </div>
              <div class="flex items-center justify-between text-[11px] text-slate-500 mb-2">
                <span class="font-bold text-[#1B4965] uppercase tracking-wider text-[10px] bg-[#EAF1F6] px-2 py-0.5 rounded">Clinical Education</span>
                <span class="font-semibold text-slate-700">30 July 2020</span>
              </div>
              <h3 class="font-bold text-slate-900 text-sm mb-2 line-clamp-2">BHR Hospitals: Pioneering ‘Attend Anywhere’ Virtual Consultations During COVID-19</h3>
              <p class="text-xs text-slate-600 leading-relaxed line-clamp-2">
                Pioneering remote digital video clinics at BHR Hospitals during lockdown, ensuring vulnerable joint patients received expert orthopaedic triage, rehabilitation guidance, and continuous clinical support.
              </p>
            </div>
            <a href="https://www.bhrhospitals.nhs.uk/news/video-consultations-now-available-at-our-hospitals-3855" target="_blank" rel="noopener noreferrer" class="mt-4 text-xs font-bold text-[#1B4965] hover:underline flex items-center gap-1">
              Read more &rarr;
            </a>
          </article>
        </div>

        <!-- View all Media & Social link/button -->
        <div class="mt-8 text-center">
          <a href="/media-social" class="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg bg-white border border-slate-300 hover:border-[#1B4965] text-[#1B4965] hover:text-[#13364B] text-xs font-bold uppercase tracking-wider transition-all shadow-2xs">
            View all Media &amp; Social &rarr;
          </a>
        </div>

        <!-- Social Channels (@ShankarHipKnee) -->
        <div class="mt-8 pt-8 border-t border-slate-200 text-center">
          <p class="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
            Follow Mr Shivakumar Shankar
          </p>
          <div class="flex items-center justify-center gap-2 sm:gap-3 flex-wrap">
            <a href="https://www.linkedin.com/in/shivakumar-shankar-25758026/recent-activity/all/" target="_blank" rel="noopener noreferrer" class="px-3 py-1.5 rounded-md bg-white border border-slate-200 text-slate-700 hover:text-[#1B4965] hover:border-slate-300 text-xs font-semibold shadow-2xs transition-colors">LinkedIn</a>
            <a href="https://x.com/ShankarHipKnee" target="_blank" rel="noopener noreferrer" class="px-3 py-1.5 rounded-md bg-white border border-slate-200 text-slate-700 hover:text-[#1B4965] hover:border-slate-300 text-xs font-semibold shadow-2xs transition-colors">X (@ShankarHipKnee)</a>
            <a href="https://www.youtube.com/@ShankarHipKnee" target="_blank" rel="noopener noreferrer" class="px-3 py-1.5 rounded-md bg-white border border-slate-200 text-slate-700 hover:text-[#1B4965] hover:border-slate-300 text-xs font-semibold shadow-2xs transition-colors">YouTube</a>
            <a href="https://www.instagram.com/ShankarHipKnee" target="_blank" rel="noopener noreferrer" class="px-3 py-1.5 rounded-md bg-white border border-slate-200 text-slate-700 hover:text-[#1B4965] hover:border-slate-300 text-xs font-semibold shadow-2xs transition-colors">Instagram</a>
            <a href="https://www.tiktok.com/@ShankarHipKnee" target="_blank" rel="noopener noreferrer" class="px-3 py-1.5 rounded-md bg-white border border-slate-200 text-slate-700 hover:text-[#1B4965] hover:border-slate-300 text-xs font-semibold shadow-2xs transition-colors">TikTok</a>
            <a href="https://finder.bupa.co.uk/Consultant/mr-shivakumar-shankar-orthopaedic-surgery-brentwood-romford" target="_blank" rel="noopener noreferrer" class="px-3 py-1.5 rounded-md bg-white border border-slate-200 text-slate-700 hover:text-[#1B4965] hover:border-slate-300 text-xs font-semibold shadow-2xs transition-colors">Bupa Profile</a>
          </div>
        </div>
      </section>

      <!-- Private Practice Locations Section -->
      <section id="private-practice-locations" class="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-xs mb-12">
        <div class="mb-6">
          <span class="inline-block px-3 py-1 rounded-full bg-[#EAF1F6] text-[#1B4965] text-xs font-bold uppercase tracking-wider mb-2">
            Brentwood, Essex &bull; Private Practice
          </span>
          <h2 class="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Private Practice Locations
          </h2>
          <p class="text-xs sm:text-sm text-slate-600 mt-1 max-w-3xl leading-relaxed">
            Mr Shivakumar Shankar holds independent practising privileges for private outpatient consultations and surgery at two established private hospitals in Brentwood, Essex, easily accessible from across Essex and London:
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div class="p-6 rounded-2xl border border-slate-200 bg-slate-50/50 flex flex-col justify-between space-y-4">
            <div class="space-y-2">
              <div class="flex items-center justify-between gap-2">
                <span class="text-[11px] font-bold uppercase tracking-wider text-emerald-800 bg-emerald-50 px-2.5 py-0.5 rounded border border-emerald-200">MAKO Robotic Centre</span>
                <a href="/nuffield-brentwood-hospital" class="text-xs font-bold text-[#1B4965] hover:underline">Hospital Guide &rarr;</a>
              </div>
              <h3 class="text-lg font-extrabold text-slate-900">Nuffield Health Brentwood Hospital</h3>
              <p class="text-xs text-slate-700 font-semibold">Shenfield Road, Brentwood, Essex CM15 8EH &bull; Tel: 01277 695 695</p>
              <ul class="text-xs text-slate-600 space-y-1 list-disc pl-4">
                <li>MAKO robotic-assisted hip and knee replacement.</li>
                <li>Conventional and other appropriate hip and knee procedures.</li>
              </ul>
            </div>
            <div class="flex flex-wrap gap-2 pt-2 border-t border-slate-200">
              <a href="https://www.nuffieldhealth.com/consultants/mr-shivakumar-shankar" target="_blank" rel="noopener noreferrer" class="bg-white hover:bg-slate-100 text-[#1B4965] border border-slate-300 px-3 py-1.5 rounded-lg text-xs font-bold transition-colors">Official Nuffield Profile &rarr;</a>
              <a href="https://www.google.com/maps/dir/?api=1&destination=Nuffield+Health+Brentwood+Hospital,Shenfield+Road,Brentwood,Essex,CM15+8EH" target="_blank" rel="noopener noreferrer" class="bg-white hover:bg-slate-100 text-slate-800 border border-slate-300 px-3 py-1.5 rounded-lg text-xs font-bold transition-colors">Google Maps Directions &rarr;</a>
            </div>
          </div>

          <div class="p-6 rounded-2xl border border-slate-200 bg-slate-50/50 flex flex-col justify-between space-y-4">
            <div class="space-y-2">
              <div class="flex items-center justify-between gap-2">
                <span class="text-[11px] font-bold uppercase tracking-wider text-[#1B4965] bg-[#EAF1F6] px-2.5 py-0.5 rounded border border-slate-200">Navigated &amp; Conventional</span>
                <a href="/spire-hartswood-hospital" class="text-xs font-bold text-[#1B4965] hover:underline">Hospital Guide &rarr;</a>
              </div>
              <h3 class="text-lg font-extrabold text-slate-900">Spire Hartswood Hospital</h3>
              <p class="text-xs text-slate-700 font-semibold">Eagle Way, Great Warley, Brentwood, Essex CM13 3LE &bull; Tel: 01277 266 766</p>
              <ul class="text-xs text-slate-600 space-y-1 list-disc pl-4">
                <li>Conventional and computer-navigated hip and knee replacement.</li>
                <li>Knee arthroscopy and other appropriate procedures.</li>
                <li>MAKO robotic surgery is not available at this hospital.</li>
              </ul>
            </div>
            <div class="flex flex-wrap gap-2 pt-2 border-t border-slate-200">
              <a href="https://www.spirehealthcare.com/consultant-profiles/mr-shivakumar-shankar-c6038414/" target="_blank" rel="noopener noreferrer" class="bg-white hover:bg-slate-100 text-[#1B4965] border border-slate-300 px-3 py-1.5 rounded-lg text-xs font-bold transition-colors">Official Spire Profile &rarr;</a>
              <a href="https://www.google.com/maps/dir/?api=1&destination=Spire+Hartswood+Hospital,Eagle+Way,Great+Warley,Brentwood,Essex,CM13+3LE" target="_blank" rel="noopener noreferrer" class="bg-white hover:bg-slate-100 text-slate-800 border border-slate-300 px-3 py-1.5 rounded-lg text-xs font-bold transition-colors">Google Maps Directions &rarr;</a>
            </div>
          </div>
        </div>
      </section>

      <section id="faq" class="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-xs mb-12">
        <div class="mb-6">
          <span class="inline-block px-3 py-1 rounded-full bg-[#EAF1F6] text-[#1B4965] text-xs font-bold uppercase tracking-wider mb-2">
            Patient Guidance &bull; Informed Consent
          </span>
          <h2 class="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Frequently Asked Questions
          </h2>
          <p class="text-xs sm:text-sm text-slate-600 mt-1 max-w-3xl leading-relaxed">
            Clear, evidence-based answers to common questions about robotic and computer-assisted joint replacement, recovery timelines, hospital locations, and private consultations.
          </p>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          ${[
            {
              question: "What is the difference between robotic-assisted surgery and conventional joint replacement?",
              answer: "Robotic technology does not replace the surgeon; rather, it serves as a precision navigational instrument guided by Mr Shankar. It uses pre-operative 3D CT modelling and intra-operative sensory mapping to support precise execution of the planned implant position, balance soft tissues throughout full movement, and preserve bone."
            },
            {
              question: "Where does Mr Shankar hold his private consultations and operating lists?",
              answer: "Mr Shankar conducts private consultations and surgery at Spire Hartswood Hospital and Nuffield Health Brentwood Hospital in Brentwood, Essex. Both hospitals offer rapid on-site diagnostic imaging (MRI, CT, ultrasound, digital X-ray), advanced laminar-flow ultra-clean operating theatres, dedicated joint replacement surgical teams, and private en-suite rooms."
            },
            {
              question: "Will my private health insurance cover the cost of my treatment?",
              answer: "Often, yes—subject to the specific terms and excess of your policy. Mr Shankar is fee-assured and fully recognised by all major UK private medical insurance companies, including Bupa, AXA Health, Aviva, Vitality, WPA, Cigna, Healix, and Police Mutual. Please contact your insurer prior to your appointment to obtain pre-authorisation and confirm that Mr Shankar and your chosen hospital (Spire Hartswood or Nuffield Brentwood) are covered."
            },
            {
              question: "How much does a private self-funded consultation cost?",
              answer: "For patients self-funding their care without private medical insurance, Mr Shankar's outpatient consultation fees are transparent and capped: First Appointment (Initial Consultation) is £250, and Follow-Up Appointment is £200. If diagnostic investigations (such as weight-bearing X-rays or MRI) are indicated, or if surgical treatment is recommended, these are quoted transparently by the hospital (Spire Hartswood or Nuffield Health Brentwood) with no hidden fees."
            },
            {
              question: "How do I know if I need a Total Knee Replacement or a Partial Knee Replacement?",
              answer: "If arthritis is confined strictly to one compartment of your knee (such as the medial inside or patellofemoral kneecap) and your cruciate ligaments are healthy, you may be an excellent candidate for a partial (unicompartmental) knee replacement. If multiple compartments are arthritic, a total knee replacement provides the most reliable and durable pain relief. Mr Shankar conducts careful clinical examination and specialised weight-bearing imaging to recommend the ideal solution."
            },
            ...HOMEPAGE_AND_HUB_FAQS
          ].map(faq => `
            <div class="p-4 rounded-xl border border-slate-200 bg-slate-50/50 space-y-1.5">
              <h3 class="text-sm font-bold text-slate-900">${faq.question}</h3>
              <p class="text-xs text-slate-600 leading-relaxed">${faq.answer}</p>
            </div>
          `).join('')}
        </div>
      </section>

      <section class="p-8 bg-[#EAF1F6] rounded-2xl border border-slate-300 flex flex-col md:flex-row items-center justify-between gap-6 mb-12">
        <div>
          <h2 class="text-xl font-bold text-[#1B4965]">Consultation &amp; Surgical Scheduling</h2>
          <p class="text-xs sm:text-sm text-slate-600 mt-1 max-w-2xl">
            Private consultations at Spire Hartswood Hospital and Nuffield Health Brentwood Hospital in Essex. Direct booking with medical secretary Remya Rexlin.
          </p>
        </div>
        <div class="flex gap-3">
          <a href="/book-consultation" class="bg-[#E8A24C] hover:bg-[#D99136] text-white px-6 py-3 rounded-lg font-bold text-xs uppercase tracking-wider transition-colors shadow-sm">
            Book Online
          </a>
          <a href="/contact" class="bg-white hover:bg-slate-50 text-[#1B4965] border border-slate-300 px-6 py-3 rounded-lg font-bold text-xs transition-colors">
            Contact Secretary
          </a>
        </div>
      </section>
      `
    )
  },

  // 2. About Mr Shivakumar Shankar
  {
    path: 'about-mr-shivakumar-shankar',
    title: 'About Mr Shivakumar Shankar | Consultant Hip & Knee Surgeon',
    description: 'Biography, credentials, and surgical training of Mr Shivakumar Shankar, NHS Clinical Lead & Consultant Orthopaedic Surgeon at Spire and Nuffield Hospitals.',
    canonical: 'https://www.shivakumarshankar.co.uk/about-mr-shivakumar-shankar',
    customJsonLd: generateAboutPageJsonLd('https://www.shivakumarshankar.co.uk/about-mr-shivakumar-shankar'),
    bodyHtml: renderPageShell(
      'about',
      'Consultant Orthopaedic Surgeon • GMC 6038414',
      'About Mr Shivakumar Shankar FRCS (Tr & Orth)',
      'Mr Shivakumar Shankar is a highly accomplished Consultant Orthopaedic Surgeon specialising in hip and knee surgery, serving as the NHS Clinical Lead for Orthopaedics at Barking, Havering and Redbridge University Hospitals NHS Trust, with private consulting practices at Spire Hartswood Hospital and Nuffield Health Brentwood Hospital.',
      renderAboutPageContent()
    )
  },

  // 4. Hip Replacement
  {
    path: 'hip-replacement',
    title: 'Hip Replacement Surgeon Brentwood, Essex & London | Mr Shivakumar Shankar',
    description: 'Consultant Hip Surgeon in Brentwood, Essex & London. Mr Shivakumar Shankar offers conventional, computer-navigated, MAKO robotic & minimally invasive hip surgery.',
    canonical: 'https://www.shivakumarshankar.co.uk/hip-replacement',
    customJsonLd: generateProcedureJsonLd({
      path: 'hip-replacement',
      title: 'Hip Replacement Surgeon Brentwood, Essex & London | Mr Shivakumar Shankar',
      description: 'Consultant Hip Surgeon in Brentwood, Essex & London. Mr Shivakumar Shankar offers conventional, computer-navigated, MAKO robotic & minimally invasive hip surgery.',
      canonical: 'https://www.shivakumarshankar.co.uk/hip-replacement',
      data: CLINICAL_PROCEDURES['hip-replacement'],
      procedureName: 'Total Hip Replacement Surgery',
      bodyLocation: 'Hip joint',
      howPerformed: 'Pre-operative digital templating, muscle-preserving surgical exposure, precision acetabular reaming, uncemented hydroxyapatite-coated titanium cup seating, high-performance ceramic-on-polyethylene bearing placement, femoral canal preparation, anatomical stem impaction, and intra-operative stability and leg length verification.',
      breadcrumbs: [],
      extraGraphEntities: PATIENT_EDUCATION_VIDEOS.map(v =>
        buildVideoObjectJsonLd(v, 'https://www.shivakumarshankar.co.uk/hip-replacement')
      )
    }),
    bodyHtml: renderClinicalProcedurePage(
      CLINICAL_PROCEDURES['hip-replacement'],
      []
    )
  },

  // 5. Robotic Hip Replacement
  {
    path: 'robotic-hip-replacement',
    title: 'Robotic Hip Replacement London & Essex | Mr Shivakumar Shankar',
    description: 'MAKO robotic total hip replacement in Essex & London with Mr Shivakumar Shankar. 3D CT planning & haptic guidance at Nuffield Health Brentwood & BHRUT.',
    canonical: 'https://www.shivakumarshankar.co.uk/robotic-hip-replacement',
    customJsonLd: generateProcedureJsonLd({
      path: 'robotic-hip-replacement',
      title: 'Robotic Hip Replacement London & Essex | Mr Shivakumar Shankar',
      description: 'MAKO robotic total hip replacement in Essex & London with Mr Shivakumar Shankar. 3D CT planning & haptic guidance at Nuffield Health Brentwood & BHRUT.',
      canonical: 'https://www.shivakumarshankar.co.uk/robotic-hip-replacement',
      data: CLINICAL_PROCEDURES['robotic-hip-replacement'],
      procedureName: 'MAKO Robotic-Assisted Total Hip Replacement',
      bodyLocation: 'Hip joint',
      howPerformed: 'Pre-operative pelvic 3D CT virtual anatomical modelling, dynamic spinopelvic planning, real-time optical array registration, tactile robotic-arm haptic bone preparation, CT-guided acetabular cup orientation and positioning, and femoral offset and leg length restoration under complete surgeon control.',
      breadcrumbs: [
        { name: 'Hip Surgery', href: '/hip-replacement' }
      ]
    }),
    bodyHtml: renderClinicalProcedurePage(
      CLINICAL_PROCEDURES['robotic-hip-replacement'],
      [
        { name: 'Hip Surgery', href: '/hip-replacement' }
      ]
    )
  },

  // 6. Computer-Assisted Hip Replacement
  {
    path: 'computer-assisted-hip-replacement',
    title: 'Computer-Assisted Hip Replacement Essex & London | Mr Shivakumar Shankar',
    description: 'Consultant-led computer-assisted & navigated hip replacement in Essex and London with Mr Shivakumar Shankar. Real-time optical tracking with no routine pre-op CT scan required in Brentwood & BHRUT.',
    canonical: 'https://www.shivakumarshankar.co.uk/computer-assisted-hip-replacement',
    customJsonLd: generateProcedureJsonLd({
      path: 'computer-assisted-hip-replacement',
      title: 'Computer-Assisted Hip Replacement Essex & London | Mr Shivakumar Shankar',
      description: 'Consultant-led computer-assisted & navigated hip replacement in Essex and London with Mr Shivakumar Shankar. Real-time optical tracking with no routine pre-op CT scan required in Brentwood & BHRUT.',
      canonical: 'https://www.shivakumarshankar.co.uk/computer-assisted-hip-replacement',
      data: CLINICAL_PROCEDURES['computer-assisted-hip-replacement'],
      procedureName: 'Computer-Assisted & Navigated Total Hip Replacement',
      bodyLocation: 'Hip joint',
      howPerformed: 'Rigid pelvic and femoral optical tracker array placement, anatomical landmark digitisation, real-time infrared spatial orientation, continuous digital measurement of acetabular cup inclination and anteversion, and live intra-operative verification of leg length and femoral offset without pre-operative CT scans.',
      breadcrumbs: [
        { name: 'Hip Surgery', href: '/hip-replacement' }
      ]
    }),
    bodyHtml: renderClinicalProcedurePage(
      CLINICAL_PROCEDURES['computer-assisted-hip-replacement'],
      [
        { name: 'Hip Surgery', href: '/hip-replacement' }
      ]
    )
  },

  // 7. Minimally Invasive Hip Replacement
  {
    path: 'minimally-invasive-hip-replacement',
    title: 'Minimally Invasive Hip Replacement Essex & London | Mr Shivakumar Shankar',
    description: 'Specialist minimally invasive & muscle-sparing hip replacement in Essex and London with Mr Shivakumar Shankar. Rottinger and direct anterior approaches in Brentwood & Romford.',
    canonical: 'https://www.shivakumarshankar.co.uk/minimally-invasive-hip-replacement',
    customJsonLd: generateProcedureJsonLd({
      path: 'minimally-invasive-hip-replacement',
      data: CLINICAL_PROCEDURES['minimally-invasive-hip-replacement'],
      title: 'Minimally Invasive Hip Replacement Essex & London | Mr Shivakumar Shankar',
      description: 'Specialist minimally invasive & muscle-sparing hip replacement in Essex and London with Mr Shivakumar Shankar. Rottinger and direct anterior approaches in Brentwood & Romford.',
      canonical: 'https://www.shivakumarshankar.co.uk/minimally-invasive-hip-replacement',
      procedureName: 'Minimally Invasive & Muscle-Sparing Hip Replacement Surgery',
      bodyLocation: 'Hip joint',
      howPerformed: 'Inter-muscular and inter-nervous surgical approach (Rottinger anterolateral or Direct Anterior Approach) accessing the hip capsule without detaching primary abductor tendons or short external rotators, followed by anatomical acetabular preparation, precision cup and femoral component placement, and dynamic intra-operative stability testing.',
      breadcrumbs: [
        { name: 'Hip Surgery', href: '/hip-replacement' }
      ]
    }),
    bodyHtml: renderClinicalProcedurePage(
      CLINICAL_PROCEDURES['minimally-invasive-hip-replacement'],
      [
        { name: 'Hip Surgery', href: '/hip-replacement' }
      ]
    )
  },

  // 8. Revision Hip Replacement
  {
    path: 'revision-hip-replacement',
    title: 'Revision Hip Replacement Surgeon in Essex | Mr Shivakumar Shankar',
    description: 'Revision hip surgery with Mr Shivakumar Shankar in Essex and London. Suitable revision procedures are undertaken privately; complex cases are treated in the NHS.',
    canonical: 'https://www.shivakumarshankar.co.uk/revision-hip-replacement',
    customJsonLd: generateProcedureJsonLd({
      path: 'revision-hip-replacement',
      data: CLINICAL_PROCEDURES['revision-hip-replacement'],
      title: 'Revision Hip Replacement Surgeon in Essex | Mr Shivakumar Shankar',
      description: 'Revision hip surgery with Mr Shivakumar Shankar in Essex and London. Suitable revision procedures are undertaken privately; complex cases are treated in the NHS.',
      canonical: 'https://www.shivakumarshankar.co.uk/revision-hip-replacement',
      procedureName: 'Revision Total Hip Replacement Surgery',
      bodyLocation: 'Hip joint',
      howPerformed: 'Pre-operative MARS CT and serological workup, surgical exposure with scar adhesiolysis, extraction of failed primary components with bone stock preservation, acetabular reconstruction using trabecular metal augments or bone grafting, femoral canal revision using modular fluted tapered uncemented stems, soft-tissue balancing and trial reduction, component impaction, and layered anatomical closure.',
      breadcrumbs: [
        { name: 'Hip Surgery', href: '/hip-replacement' }
      ]
    }),
    bodyHtml: renderClinicalProcedurePage(
      CLINICAL_PROCEDURES['revision-hip-replacement'],
      [
        { name: 'Hip Surgery', href: '/hip-replacement' }
      ]
    )
  },

  // 9. Knee Replacement
  {
    path: 'knee-replacement',
    title: 'Knee Replacement Surgeon Brentwood, Essex & London | Mr Shivakumar Shankar',
    description: 'Consultant Knee Surgeon in Brentwood, Essex & London. Mr Shivakumar Shankar offers total, partial, computer-navigated & MAKO robotic knee replacement surgery.',
    canonical: 'https://www.shivakumarshankar.co.uk/knee-replacement',
    customJsonLd: generateProcedureJsonLd({
      path: 'knee-replacement',
      title: 'Knee Replacement Surgeon Brentwood, Essex & London | Mr Shivakumar Shankar',
      description: 'Consultant Knee Surgeon in Brentwood, Essex & London. Mr Shivakumar Shankar offers total, partial, computer-navigated & MAKO robotic knee replacement surgery.',
      canonical: 'https://www.shivakumarshankar.co.uk/knee-replacement',
      data: CLINICAL_PROCEDURES['knee-replacement'],
      procedureName: 'Total Knee Replacement Surgery',
      bodyLocation: 'Knee joint',
      howPerformed: 'Precision bone resections of the distal femur and proximal tibia matching patient-specific constitutional anatomy, dynamic soft-tissue balancing across flexion and extension, cementation of biocompatible cobalt-chromium femoral and titanium tibial components, and insertion of a durable cross-linked polyethylene bearing insert.',
      breadcrumbs: []
    }),
    bodyHtml: renderClinicalProcedurePage(
      CLINICAL_PROCEDURES['knee-replacement'],
      []
    )
  },

  // 9. Robotic Knee Replacement
  {
    path: 'robotic-knee-replacement',
    title: 'MAKO Robotic Knee Replacement in Brentwood, Essex | Mr Shivakumar Shankar',
    description: 'MAKO robotic-assisted total and partial knee replacement with Mr Shivakumar Shankar at Nuffield Health Brentwood Hospital, Essex. Learn about planning and treatment.',
    canonical: 'https://www.shivakumarshankar.co.uk/robotic-knee-replacement',
    customJsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "WebSite",
          "@id": "https://www.shivakumarshankar.co.uk/#website",
          "url": "https://www.shivakumarshankar.co.uk/",
          "name": "London and Essex Hip and Knee Surgeon",
          "description": "Official medical practice website of Mr Shivakumar Shankar, Consultant Orthopaedic Hip & Knee Surgeon.",
          "inLanguage": "en-GB",
          "publisher": {
            "@id": "https://www.shivakumarshankar.co.uk/#physician"
          }
        },
        {
          "@type": "BreadcrumbList",
          "@id": "https://www.shivakumarshankar.co.uk/robotic-knee-replacement#breadcrumbs",
          "itemListElement": [
            {
              "@type": "ListItem",
              "position": 1,
              "name": "Home",
              "item": "https://www.shivakumarshankar.co.uk/"
            },
            {
              "@type": "ListItem",
              "position": 2,
              "name": "Knee Replacement",
              "item": "https://www.shivakumarshankar.co.uk/knee-replacement"
            },
            {
              "@type": "ListItem",
              "position": 3,
              "name": "Robotic Knee Replacement",
              "item": "https://www.shivakumarshankar.co.uk/robotic-knee-replacement"
            }
          ]
        },
        getPhysicianEntity(),
        {
          "@type": "SurgicalProcedure",
          "@id": "https://www.shivakumarshankar.co.uk/robotic-knee-replacement#procedure",
          "name": "Robotic Knee Replacement Surgery",
          "bodyLocation": "Knee joint",
          "description": "Consultant-led Mako robotic-assisted total and partial knee replacement combining pre-operative 3D CT virtual modelling, dynamic ligament balancing, and haptic robotic arm guidance.",
          "howPerformed": "Low-dose pre-operative 3D CT modelling, real-time optical tracking arrays, dynamic soft-tissue tension mapping across flexion and extension, and surgeon-guided tactile haptic boundary bone resection."
        },
        {
          "@type": "MedicalWebPage",
          "@id": "https://www.shivakumarshankar.co.uk/robotic-knee-replacement#webpage",
          "url": "https://www.shivakumarshankar.co.uk/robotic-knee-replacement",
          "name": "MAKO Robotic Knee Replacement in Brentwood, Essex | Mr Shivakumar Shankar",
          "description": "MAKO robotic-assisted total and partial knee replacement with Mr Shivakumar Shankar at Nuffield Health Brentwood Hospital, Essex. Learn about planning and treatment.",
          "inLanguage": "en-GB",
          "author": {
            "@id": "https://www.shivakumarshankar.co.uk/#physician"
          },
          "about": {
            "@id": "https://www.shivakumarshankar.co.uk/robotic-knee-replacement#procedure"
          },
          "mainEntity": {
            "@id": "https://www.shivakumarshankar.co.uk/robotic-knee-replacement#procedure"
          },
          "primaryImageOfPage": {
            "@id": "https://www.shivakumarshankar.co.uk/profile.jpg#primaryimage"
          },
          "breadcrumb": {
            "@id": "https://www.shivakumarshankar.co.uk/robotic-knee-replacement#breadcrumbs"
          }
        },
        {
          "@type": "FAQPage",
          "@id": "https://www.shivakumarshankar.co.uk/robotic-knee-replacement#faqpage",
          "mainEntity": [
            {
              "@type": "Question",
              "name": "What is MAKO robotic knee replacement?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "MAKO robotic-assisted knee replacement is an advanced surgical technique combining pre-operative low-dose 3D CT virtual modelling with real-time intra-operative haptic guidance. Before surgery, a 3D digital model of the patient's unique knee anatomy is created to calculate optimal implant dimensions, alignment, and orientation. During the operation, Mr Shankar uses the robotic arm as a high-precision instrument to dynamically balance soft tissues and prepare bone within millimetre-level stereotactic safety boundaries, protecting native collateral ligaments and surrounding neurovascular structures."
              }
            },
            {
              "@type": "Question",
              "name": "Does the robot perform the surgery?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "No. The robotic system never acts autonomously or makes independent decisions. Mr Shivakumar Shankar maintains complete clinical control throughout the procedure. The robotic arm provides tactile (haptic) resistance that guides the saw blade strictly within pre-planned digital boundaries, preventing bone cuts outside the defined surgical plan. All surgical exposures, soft-tissue releases, bone preparation, and implant seating are performed directly by the consultant surgeon."
              }
            },
            {
              "@type": "Question",
              "name": "What is the difference between robotic total and partial knee replacement?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "In a robotic total knee replacement (TKR), all three compartments of the knee (medial, lateral, and patellofemoral) are resurfaced to address extensive, end-stage tricompartmental arthritis. In a robotic partial knee replacement (unicompartmental arthroplasty), only the damaged arthritic compartment (typically the medial inside or lateral outside) is resurfaced. Because the healthy joint compartments, articular cartilage, and both the anterior and posterior cruciate ligaments (ACL and PCL) are preserved, a partial knee replacement often feels more natural and allows for a faster recovery. Mr Shankar performs comprehensive clinical and radiological evaluations to determine whether a partial or total procedure is most appropriate."
              }
            },
            {
              "@type": "Question",
              "name": "What are the benefits and limitations of robotic knee replacement?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Potential clinical benefits include CT-guided bone preparation precision within pre-planned stereotactic boundaries, customised implant positioning matching individual constitutional anatomy, real-time dynamic soft-tissue balancing across the entire arc of motion, and reduced soft-tissue disruption via haptic boundary constraints. However, there are limitations: robotic surgery requires a specialised pre-operative CT scan and temporary bone tracking pins in the femur and tibia. Furthermore, improved technical precision does not automatically guarantee superior long-term clinical outcomes or eliminate standard surgical recovery timelines, and individual outcomes remain dependent on dedicated post-operative physiotherapy."
              }
            },
            {
              "@type": "Question",
              "name": "Is a CT scan required for robotic knee replacement?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes. A dedicated pre-operative low-dose CT scan of the hip, knee, and ankle is essential for MAKO robotic surgery. This scan enables the specialised software to generate a patient-specific 3D computer model of the bony anatomy and establish the true mechanical axis. This detailed pre-operative template allows Mr Shankar to pre-select implant sizing, position, and rotation before entering the operating theatre, minimising unexpected intra-operative sizing compromises."
              }
            },
            {
              "@type": "Question",
              "name": "How long does recovery take after robotic knee replacement?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Recovery varies between patients based on age, overall health, and pre-existing joint deformity. Patients typically mobilise with walking aids within hours of surgery under physiotherapist supervision. Hospital stays average 1 to 2 nights at Nuffield Health Brentwood Hospital or NHS elective units. Most patients transition from two crutches to one crutch or a walking stick within 2 to 4 weeks, and walk independently by 4 to 6 weeks. Driving is generally resumed around 6 weeks, once full emergency stop control is restored, and low-impact activities like swimming, stationary cycling, and golf can usually recommence between 8 and 12 weeks. Complete soft-tissue remodelling continues for 6 to 12 months."
              }
            },
            {
              "@type": "Question",
              "name": "Where is robotic knee replacement available privately and through the NHS?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "For private patients (both insured and self-funding), Mr Shankar performs MAKO robotic-assisted total and partial knee replacements at Nuffield Health Brentwood Hospital in Brentwood, Essex, convenient for patients travelling from Essex, East London, and Greater London. For NHS patients, Mr Shankar undertakes robotic joint replacement at Barking, Havering and Redbridge University Hospitals NHS Trust (BHRUT), where he has personally completed over 100 MAKO joint replacements (representing his individual surgical caseload, rather than the total performed across the trust). Please note that Spire Hartswood Hospital in Brentwood offers conventional manual and computer-navigated knee replacement surgery, not MAKO robotic surgery."
              }
            }
          ]
        }
      ]
    },
    bodyHtml: `
    ${renderHeader('robotic-knee-replacement')}
    <article class="pt-8 sm:pt-12 pb-20 font-sans text-slate-800 bg-[#F8FAFC]">
      <!-- 1. HERO BREADCRUMB & HEADER -->
      <section class="bg-white border-b border-slate-200 py-10 sm:py-14">
        <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" class="mb-4 flex items-center gap-2 text-xs font-semibold text-slate-500 flex-wrap">
            <a href="/" class="hover:text-[#1B4965]">Home</a>
            <span>/</span>
            <a href="/knee-replacement" class="hover:text-[#1B4965]">Knee Replacement</a>
            <span>/</span>
            <span class="text-[#1B4965] font-bold">Robotic Knee Replacement</span>
          </nav>

          <span class="inline-block px-3.5 py-1 rounded-full bg-[#EAF1F6] text-[#1B4965] text-xs font-bold uppercase tracking-wider mb-4 border border-slate-200">
            Robotic Arthroplasty • Mako™ System
          </span>

          <h1 class="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight leading-tight">
            Robotic Knee Replacement Surgery in London and Essex
          </h1>

          <p class="text-lg sm:text-xl text-slate-600 mt-4 leading-relaxed max-w-4xl">
            Consultant-led MAKO robotic-assisted total and partial knee replacement (robot-assisted knee surgery), where clinically appropriate, with Mr Shivakumar Shankar in London, East London, Romford, and Brentwood, Essex. Private MAKO robotic knee surgery is available at <a href="/nuffield-brentwood-hospital" class="font-bold underline text-[#1B4965] hover:text-[#0A192F]">Nuffield Health Brentwood Hospital</a>, combining pre-operative 3D CT planning, dynamic ligament balancing, and haptic robotic guidance.
          </p>

          <div class="flex flex-wrap items-center gap-3 pt-6">
            <a
              href="/book-consultation"
              class="bg-[#E8A24C] hover:bg-[#D99136] text-white px-6 py-3 rounded-lg font-bold text-sm transition-all shadow-sm flex items-center gap-2"
            >
              Book Surgical Consultation
            </a>
            <a
              href="#procedure-details"
              class="bg-slate-100 hover:bg-slate-200 text-slate-800 px-5 py-3 rounded-lg font-bold text-sm transition-colors"
            >
              Procedure Details
            </a>
            <a
              href="#recovery-rehab"
              class="bg-slate-100 hover:bg-slate-200 text-slate-800 px-5 py-3 rounded-lg font-bold text-sm transition-colors"
            >
              Recovery &amp; Risks
            </a>
          </div>
        </div>
      </section>

      <!-- 2. CLINICAL OVERVIEW & CANDIDATE CRITERIA -->
      <section class="py-12 sm:py-16">
        <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div class="lg:col-span-8 space-y-8">
              <!-- Clinical Overview -->
              <div class="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-xs space-y-4">
                <h2 class="text-2xl font-black text-slate-900 flex items-center gap-2.5">
                  Clinical Overview: MAKO Robotic Total &amp; Partial Knee Replacement in London &amp; Essex
                </h2>
                <p class="text-slate-700 leading-relaxed text-base">
                  Robotic-assisted knee replacement (also referred to as robot-assisted knee surgery or Mako robotic knee surgery) utilises the Stryker MAKO system to support accurate bone preparation and component alignment. Rather than relying solely on conventional mechanical cutting blocks and manual visual alignment jigs, the MAKO platform integrates a patient-specific pre-operative 3D CT scan with intra-operative optical tracking sensors and surgeon-controlled robotic arm guidance.
                </p>
                <p class="text-slate-700 leading-relaxed text-base">
                  The technology supports both <strong>robotic total knee replacement</strong> (resurfacing tricompartmental end-stage osteoarthritis) and <strong>robotic partial (unicompartmental) knee replacement</strong> where clinically appropriate (resurfacing an isolated medial or lateral arthritic compartment while preserving the anterior cruciate ligament, posterior cruciate ligament, and healthy cartilage).
                </p>
                <p class="text-slate-700 leading-relaxed text-base">
                  Mr Shivakumar Shankar has extensive specialist experience in computer-assisted and robotic joint arthroplasty, holding a Postgraduate Diploma in Computer and Robot-Assisted Orthopaedic Surgery alongside his substantive NHS consultant appointment at Barking, Havering and Redbridge University Hospitals NHS Trust (BHRUT) in Romford and Goodmayes (North East London). At King George Hospital’s Elective Surgical Hub, Mr Shankar reached a personal surgical milestone of completing over 100 MAKO robotic-assisted joint replacements personally performed by him (representing his individual surgical series within the trust's elective recovery programme featured on BBC London News).
                </p>
                <p class="text-slate-700 leading-relaxed text-base">
                  MAKO robotic-assisted hip and knee replacement is available for private patients (both insured and self-funding) at <a href="/nuffield-brentwood-hospital" class="font-bold underline text-[#1B4965] hover:text-[#0A192F]">Nuffield Health Brentwood Hospital</a> in Brentwood, Essex (CM15 8EH), conveniently located near the M25 and A12 for patients travelling from Brentwood, Romford, Chelmsford, Essex, East London, and Greater London. Mr Shankar also performs robotic-assisted knee replacement within BHRUT NHS services. Please note that at <a href="/spire-hartswood-hospital" class="font-bold underline text-[#1B4965] hover:text-[#0A192F]">Spire Hartswood Hospital</a> in Brentwood (CM13 3LE), Mr Shankar provides conventional manual and <a href="/computer-assisted-knee-replacement" class="font-bold underline text-[#1B4965] hover:text-[#0A192F]">computer-navigated knee replacement</a>, rather than MAKO robotic surgery. Robotic technology assists the surgeon and does not operate independently; improved technical accuracy in implant alignment does not automatically guarantee superior long-term clinical outcomes, and successful recovery depends on structured <a href="/knee-replacement-recovery" class="font-bold underline text-[#1B4965] hover:text-[#0A192F]">knee replacement rehabilitation</a>.
                </p>
              </div>

              <!-- Who May Benefit & Symptoms Treated -->
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div class="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs">
                  <h3 class="text-lg font-bold text-slate-900 mb-3 flex items-center gap-2 text-[#1B4965]">
                    Who May Benefit
                  </h3>
                  <ul class="space-y-2 text-sm text-slate-700">
                    <li class="flex items-start gap-2">
                      <span class="text-[#1B4965] font-bold mt-0.5">•</span>
                      <span>Patients with advanced knee osteoarthritis (tricompartmental or bicompartmental) who have exhausted conservative therapies.</span>
                    </li>
                    <li class="flex items-start gap-2">
                      <span class="text-[#1B4965] font-bold mt-0.5">•</span>
                      <span>Individuals with isolated medial or lateral compartment osteoarthritis suitable for tissue-preserving Mako partial knee replacement.</span>
                    </li>
                    <li class="flex items-start gap-2">
                      <span class="text-[#1B4965] font-bold mt-0.5">•</span>
                      <span>Patients with significant constitutional varus (bow-legged) or valgus (knock-kneed) deformity requiring personalised alignment.</span>
                    </li>
                    <li class="flex items-start gap-2">
                      <span class="text-[#1B4965] font-bold mt-0.5">•</span>
                      <span>Active patients seeking CT-guided implant positioning and dynamic soft-tissue balancing to optimise joint stability, balance, and functional range of motion.</span>
                    </li>
                    <li class="flex items-start gap-2">
                      <span class="text-[#1B4965] font-bold mt-0.5">•</span>
                      <span><strong>Conservative alternatives considered first:</strong> targeted quadriceps physiotherapy, weight management, unloading braces, and intra-articular steroid or PRP injections.</span>
                    </li>
                  </ul>
                </div>

                <div class="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs">
                  <h3 class="text-lg font-bold text-slate-900 mb-3 flex items-center gap-2 text-[#1B4965]">
                    Symptoms Commonly Treated
                  </h3>
                  <ul class="space-y-2 text-sm text-slate-700">
                    <li class="flex items-start gap-2">
                      <span class="text-[#E8A24C] font-bold mt-0.5">•</span>
                      <span>Persistent, disabling knee pain when walking, climbing stairs, standing, or resting.</span>
                    </li>
                    <li class="flex items-start gap-2">
                      <span class="text-[#E8A24C] font-bold mt-0.5">•</span>
                      <span>Joint stiffness, loss of full knee straightening (extension) or bending (flexion), and painful night aching.</span>
                    </li>
                    <li class="flex items-start gap-2">
                      <span class="text-[#E8A24C] font-bold mt-0.5">•</span>
                      <span>Visible angular deformity (bowing or knocking) causing an abnormal walking gait.</span>
                    </li>
                    <li class="flex items-start gap-2">
                      <span class="text-[#E8A24C] font-bold mt-0.5">•</span>
                      <span>Intermittent joint swelling, chronic warmth, and progressive loss of physical independence.</span>
                    </li>
                  </ul>
                </div>
              </div>

              <!-- 3. EXPLANATION OF THE PROCEDURE -->
              <div id="procedure-details" class="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-xs space-y-5">
                <h2 class="text-2xl font-black text-slate-900">
                  The 4-Stage Mako Robotic Knee Arthroplasty Sequence
                </h2>
                <p class="text-slate-700 leading-relaxed">
                  How pre-operative 3D CT virtual modelling, dynamic ligament tension assessment, and haptic boundary guidance operate during surgery:
                </p>
                <div class="space-y-3 pt-2">
                  <h4 class="text-xs uppercase font-extrabold tracking-wider text-slate-500">
                    Key Surgical Stages:
                  </h4>
                  <div class="grid grid-cols-1 gap-3">
                    <div class="flex items-start gap-3 p-3.5 bg-slate-50 rounded-xl border border-slate-100">
                      <span class="flex-shrink-0 w-6 h-6 rounded-full bg-[#1B4965] text-white text-xs font-bold flex items-center justify-center mt-0.5">1</span>
                      <p class="text-sm text-slate-700 leading-relaxed font-medium">
                        <strong>Pre-Operative 3D CT Modelling:</strong> A dedicated low-dose CT scan of your hip, knee, and ankle generates an exact patient-specific 3D digital model. Mr Shankar pre-plans implant sizing, rotation, and bone resections to match your unique constitutional anatomy before entering the operating theatre.
                      </p>
                    </div>
                    <div class="flex items-start gap-3 p-3.5 bg-slate-50 rounded-xl border border-slate-100">
                      <span class="flex-shrink-0 w-6 h-6 rounded-full bg-[#1B4965] text-white text-xs font-bold flex items-center justify-center mt-0.5">2</span>
                      <p class="text-sm text-slate-700 leading-relaxed font-medium">
                        <strong>Intra-Operative Dynamic Ligament Balancing:</strong> Optical tracking arrays temporarily placed on the femur and tibia provide live digital feedback. Mr Shankar moves the knee through its complete arc of motion, capturing ligament tension in flexion and extension to fine-tune implant alignment digitally before making a single bone cut.
                      </p>
                    </div>
                    <div class="flex items-start gap-3 p-3.5 bg-slate-50 rounded-xl border border-slate-100">
                      <span class="flex-shrink-0 w-6 h-6 rounded-full bg-[#1B4965] text-white text-xs font-bold flex items-center justify-center mt-0.5">3</span>
                      <p class="text-sm text-slate-700 leading-relaxed font-medium">
                        <strong>Tactile Haptic-Guided Bone Resection:</strong> Guided by Mr Shankar, the robotic arm assists the saw blade strictly within pre-defined virtual boundaries. Stereotactic haptic resistance prevents bone cuts outside the planned safety envelope, safeguarding the posterior cruciate ligament, collateral ligaments, and critical popliteal blood vessels.
                      </p>
                    </div>
                    <div class="flex items-start gap-3 p-3.5 bg-slate-50 rounded-xl border border-slate-100">
                      <span class="flex-shrink-0 w-6 h-6 rounded-full bg-[#1B4965] text-white text-xs font-bold flex items-center justify-center mt-0.5">4</span>
                      <p class="text-sm text-slate-700 leading-relaxed font-medium">
                        <strong>Component Seating &amp; Kinematic Verification:</strong> Precision femoral, tibial, and highly cross-linked polyethylene bearing components are seated. Joint gap symmetry, stability, and range of movement are re-assessed in real time to confirm smooth, stable joint articulation.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Technology Comparison -->
              <div class="bg-[#F0F5F9] p-6 sm:p-8 rounded-2xl border border-[#D0E2EC] shadow-xs space-y-4">
                <h2 class="text-2xl font-black text-slate-900">
                  Robotic Guidance vs Conventional Alignment
                </h2>
                <p class="text-sm text-slate-700 leading-relaxed">
                  An evidence-based, balanced comparison of surgical modalities in knee replacement:
                </p>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <div class="bg-white p-4 rounded-xl border border-slate-200">
                    <strong class="text-xs uppercase font-bold text-[#1B4965] block mb-1">Pre-Operative Planning</strong>
                    <p class="text-xs text-slate-600 leading-relaxed">Robotic surgery uses a patient-specific 3D CT model to pre-determine implant sizing and orientation; conventional surgery relies on 2D plain radiographs and intra-operative estimation.</p>
                  </div>
                  <div class="bg-white p-4 rounded-xl border border-slate-200">
                    <strong class="text-xs uppercase font-bold text-[#1B4965] block mb-1">Soft-Tissue Tensioning</strong>
                    <p class="text-xs text-slate-600 leading-relaxed">Mako provides real-time digital gap balancing across the full flexion-extension arc prior to bone cuts; manual methods assess tension subjectively after cuts are completed.</p>
                  </div>
                  <div class="bg-white p-4 rounded-xl border border-slate-200">
                    <strong class="text-xs uppercase font-bold text-[#1B4965] block mb-1">Stereotactic Boundary Protection</strong>
                    <p class="text-xs text-slate-600 leading-relaxed">Active haptic resistance physically constrains the saw blade within safety zones, protecting adjacent collateral ligaments and neurovascular structures.</p>
                  </div>
                  <div class="bg-white p-4 rounded-xl border border-slate-200">
                    <strong class="text-xs uppercase font-bold text-[#1B4965] block mb-1">Clinical Evidence Perspective</strong>
                    <p class="text-xs text-slate-600 leading-relaxed">Robotic technology significantly reduces alignment outliers and soft-tissue trauma. However, improved technical accuracy does not automatically guarantee superior long-term implant survival, and patient recovery remains dependent on structured rehabilitation.</p>
                  </div>
                </div>
              </div>

              <!-- 4. BENEFITS AND LIMITATIONS -->
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div class="bg-emerald-50/70 p-6 rounded-2xl border border-emerald-200 shadow-xs">
                  <h3 class="text-lg font-black text-emerald-900 mb-3 flex items-center gap-2">
                    Potential Benefits
                  </h3>
                  <ul class="space-y-2 text-sm text-slate-700">
                    <li class="flex items-start gap-2">
                      <span class="text-emerald-600 font-bold">✓</span>
                      <span>CT-guided bone preparation precision tailored to patient-specific constitutional anatomy.</span>
                    </li>
                    <li class="flex items-start gap-2">
                      <span class="text-emerald-600 font-bold">✓</span>
                      <span>Intra-operative dynamic soft-tissue balancing across the full range of motion before bone cuts.</span>
                    </li>
                    <li class="flex items-start gap-2">
                      <span class="text-emerald-600 font-bold">✓</span>
                      <span>Haptic boundary protection minimising bone resection and safeguarding adjacent soft-tissue envelopes.</span>
                    </li>
                    <li class="flex items-start gap-2">
                      <span class="text-emerald-600 font-bold">✓</span>
                      <span>Enables both bone-preserving partial (unicompartmental) and total knee arthroplasty.</span>
                    </li>
                    <li class="flex items-start gap-2">
                      <span class="text-emerald-600 font-bold">✓</span>
                      <span>Documented reduction in perioperative soft-tissue trauma, facilitating early mobilisation.</span>
                    </li>
                  </ul>
                </div>

                <div class="bg-amber-50/70 p-6 rounded-2xl border border-amber-200 shadow-xs">
                  <h3 class="text-lg font-black text-amber-900 mb-3 flex items-center gap-2">
                    Limitations &amp; Considerations
                  </h3>
                  <ul class="space-y-2 text-sm text-slate-700">
                    <li class="flex items-start gap-2">
                      <span class="text-amber-600 font-bold">•</span>
                      <span>Requires a specialised pre-operative low-dose CT scan involving minimal ionising radiation.</span>
                    </li>
                    <li class="flex items-start gap-2">
                      <span class="text-amber-600 font-bold">•</span>
                      <span>Requires placement of temporary optical tracking pins in the femur and tibia.</span>
                    </li>
                    <li class="flex items-start gap-2">
                      <span class="text-amber-600 font-bold">•</span>
                      <span>Does not eliminate standard surgical recovery timelines or the requirement for dedicated physiotherapy.</span>
                    </li>
                    <li class="flex items-start gap-2">
                      <span class="text-amber-600 font-bold">•</span>
                      <span>Does not guarantee that the replaced joint will feel 100% like an unoperated natural knee.</span>
                    </li>
                  </ul>
                </div>
              </div>

              <!-- 5. RISKS AND COMPLICATIONS -->
              <div class="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-xs space-y-4">
                <div class="flex items-center gap-2 text-amber-700 font-extrabold uppercase text-xs tracking-wider">
                  Informed Surgical Consent
                </div>
                <h2 class="text-2xl font-black text-slate-900">
                  Potential Risks &amp; Complications
                </h2>
                <p class="text-sm text-slate-600 leading-relaxed">
                  All surgical interventions involve potential risks. Mr Shankar conducts thorough pre-operative assessments and discusses every aspect openly with patients to support balanced, informed decision-making:
                </p>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  <div class="p-3 bg-slate-50 rounded-xl border border-slate-100 flex items-start gap-2.5">
                    <span class="text-rose-500 font-bold text-xs mt-0.5">!</span>
                    <span class="text-xs text-slate-700 leading-relaxed">Standard joint replacement risks: surgical site infection (less than 1%), deep vein thrombosis (DVT) or pulmonary embolism (PE), joint stiffness, or persistent aching.</span>
                  </div>
                  <div class="p-3 bg-slate-50 rounded-xl border border-slate-100 flex items-start gap-2.5">
                    <span class="text-rose-500 font-bold text-xs mt-0.5">!</span>
                    <span class="text-xs text-slate-700 leading-relaxed">Temporary tracking pin site tenderness or superficial bruising on the tibia or femur.</span>
                  </div>
                  <div class="p-3 bg-slate-50 rounded-xl border border-slate-100 flex items-start gap-2.5">
                    <span class="text-rose-500 font-bold text-xs mt-0.5">!</span>
                    <span class="text-xs text-slate-700 leading-relaxed">Implant wear, loosening, or potential requirement for revision surgery over long-term follow-up.</span>
                  </div>
                  <div class="p-3 bg-slate-50 rounded-xl border border-slate-100 flex items-start gap-2.5">
                    <span class="text-rose-500 font-bold text-xs mt-0.5">!</span>
                    <span class="text-xs text-slate-700 leading-relaxed">All risks are mitigated through perioperative prophylactic antibiotics, multimodal pain control, thromboprophylaxis, and early physiotherapist mobilisation.</span>
                  </div>
                </div>
              </div>

              <!-- 6. RECOVERY & REHABILITATION -->
              <div id="recovery-rehab" class="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-xs space-y-6">
                <h2 class="text-2xl font-black text-slate-900 flex items-center gap-2">
                  Recovery Timeline &amp; Rehabilitation
                </h2>
                <p class="text-sm text-slate-600 leading-relaxed">
                  Individual recovery rates vary depending on general fitness, age, and joint condition. Early mobilisation under hospital physiotherapy supervision is fundamental to achieving an optimal outcome:
                </p>
                <div class="space-y-4">
                  <div class="flex flex-col sm:flex-row sm:items-start gap-3 p-4 bg-slate-50 rounded-xl border border-slate-100">
                    <span class="sm:w-36 flex-shrink-0 text-xs font-extrabold text-[#1B4965] uppercase">Day 0 (Surgery)</span>
                    <p class="text-sm text-slate-700 leading-relaxed">Early mobilisation with a specialist physiotherapist within hours of surgery; standing, weight-bearing as tolerated with crutches, and gentle ankle pump exercises.</p>
                  </div>
                  <div class="flex flex-col sm:flex-row sm:items-start gap-3 p-4 bg-slate-50 rounded-xl border border-slate-100">
                    <span class="sm:w-36 flex-shrink-0 text-xs font-extrabold text-[#1B4965] uppercase">Days 1 to 3</span>
                    <p class="text-sm text-slate-700 leading-relaxed">Inpatient recovery averaging 1 to 2 nights at Nuffield Health Brentwood Hospital or NHS elective unit. Focus on active knee extension (0°), bending to 90°, stair navigation, and safe transfer techniques.</p>
                  </div>
                  <div class="flex flex-col sm:flex-row sm:items-start gap-3 p-4 bg-slate-50 rounded-xl border border-slate-100">
                    <span class="sm:w-36 flex-shrink-0 text-xs font-extrabold text-[#1B4965] uppercase">Weeks 1 to 6</span>
                    <p class="text-sm text-slate-700 leading-relaxed">Transitioning from two crutches to one crutch or a walking stick. Managing swelling with ice, compression, and elevation. Resuming light sedentary desk work around weeks 4 to 6.</p>
                  </div>
                  <div class="flex flex-col sm:flex-row sm:items-start gap-3 p-4 bg-slate-50 rounded-xl border border-slate-100">
                    <span class="sm:w-36 flex-shrink-0 text-xs font-extrabold text-[#1B4965] uppercase">Weeks 6 to 12</span>
                    <p class="text-sm text-slate-700 leading-relaxed">Resuming driving once safe emergency stopping is confirmed (typically 6 weeks). Progressing to low-impact recreational activities including outdoor walking, stationary cycling, swimming, and golf.</p>
                  </div>
                  <div class="flex flex-col sm:flex-row sm:items-start gap-3 p-4 bg-slate-50 rounded-xl border border-slate-100">
                    <span class="sm:w-36 flex-shrink-0 text-xs font-extrabold text-[#1B4965] uppercase">Months 6 to 12</span>
                    <p class="text-sm text-slate-700 leading-relaxed">Gradual resolution of residual joint warmth, progressive quadriceps strength restoration, and consolidation of durable joint function.</p>
                  </div>
                </div>

                <div class="pt-4 border-t border-slate-100">
                  <h4 class="text-xs uppercase font-extrabold tracking-wider text-slate-500 mb-3">
                    Rehabilitation Milestones:
                  </h4>
                  <ul class="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-700">
                    <li class="flex items-start gap-2">
                      <span class="text-[#1B4965] font-bold">✓</span>
                      <span>Full passive and active knee extension (straightening to 0°) achieved within 2 weeks.</span>
                    </li>
                    <li class="flex items-start gap-2">
                      <span class="text-[#1B4965] font-bold">✓</span>
                      <span>Active knee flexion reaching 90° to 100° by weeks 3 to 4, progressing to 110°–120° by week 6.</span>
                    </li>
                    <li class="flex items-start gap-2">
                      <span class="text-[#1B4965] font-bold">✓</span>
                      <span>Independent indoor and outdoor walking without walking aids between weeks 4 and 6.</span>
                    </li>
                    <li class="flex items-start gap-2">
                      <span class="text-[#1B4965] font-bold">✓</span>
                      <span>Safe negotiation of stairs using alternating feet with good quadriceps control by weeks 6 to 8.</span>
                    </li>
                  </ul>
                </div>
              </div>

              <!-- 7. HOSPITAL LOCATIONS -->
              <div class="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-xs space-y-4">
                <h2 class="text-2xl font-black text-slate-900">
                  Hospital Locations &amp; Private Consultation Clinics
                </h2>
                <div class="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
                  <div class="p-4 bg-slate-50 rounded-xl border border-slate-200">
                    <h3 class="text-sm font-bold text-slate-900 mb-1">Nuffield Health Brentwood</h3>
                    <span class="text-[10px] font-bold uppercase tracking-wider text-[#1B4965] bg-[#EAF1F6] px-2 py-0.5 rounded inline-block mb-2">Private MAKO Centre</span>
                    <p class="text-xs text-slate-600 leading-relaxed mb-2">Dedicated private hospital housing the Stryker MAKO robotic system for insured and self-funding knee replacement patients.</p>
                    <a href="/nuffield-brentwood-hospital" class="text-xs font-bold text-[#1B4965] hover:underline">Hospital details &rarr;</a>
                  </div>
                  <div class="p-4 bg-slate-50 rounded-xl border border-slate-200">
                    <h3 class="text-sm font-bold text-slate-900 mb-1">King George Hospital (BHRUT NHS)</h3>
                    <span class="text-[10px] font-bold uppercase tracking-wider text-[#1B4965] bg-[#EAF1F6] px-2 py-0.5 rounded inline-block mb-2">NHS Robotic &amp; Elective Hub</span>
                    <p class="text-xs text-slate-600 leading-relaxed mb-2">King George Hospital Elective Surgical Hub in Goodmayes (BHRUT), where Mr Shankar introduced the first MAKO robotic-assisted total hip replacement in 2020 and has personally performed over 100 MAKO joint replacements.</p>
                    <a href="/king-george-hospital-goodmayes" class="text-xs font-bold text-[#1B4965] hover:underline">Hospital details &rarr;</a>
                  </div>
                  <div class="p-4 bg-slate-50 rounded-xl border border-slate-200">
                    <h3 class="text-sm font-bold text-slate-900 mb-1">Spire Hartswood Hospital</h3>
                    <span class="text-[10px] font-bold uppercase tracking-wider text-slate-600 bg-slate-200 px-2 py-0.5 rounded inline-block mb-2">Conventional &amp; Navigated</span>
                    <p class="text-xs text-slate-600 leading-relaxed mb-2">Private hospital in Brentwood offering conventional manual and computer-navigated knee arthroplasty (not MAKO robotic surgery).</p>
                    <a href="/spire-hartswood-hospital" class="text-xs font-bold text-[#1B4965] hover:underline">Hospital details &rarr;</a>
                  </div>
                </div>
              </div>

              <!-- 8. FREQUENTLY ASKED QUESTIONS -->
              <div class="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-xs space-y-5">
                <h2 class="text-2xl font-black text-slate-900 flex items-center gap-2">
                  Frequently Asked Questions (Robotic Knee Surgery)
                </h2>
                <div class="space-y-4">
                  <div class="p-4 bg-slate-50 rounded-xl border border-slate-100 space-y-2">
                    <h3 class="text-base font-bold text-slate-900">
                      1. What is MAKO robotic knee replacement?
                    </h3>
                    <p class="text-sm text-slate-700 leading-relaxed">
                      MAKO robotic-assisted knee replacement is an advanced surgical technique combining pre-operative low-dose 3D CT virtual modelling with real-time intra-operative haptic guidance. Before surgery, a 3D digital model of the patient's unique knee anatomy is created to calculate optimal implant dimensions, alignment, and orientation. During the operation, Mr Shankar uses the robotic arm as a high-precision instrument to dynamically balance soft tissues and prepare bone within millimetre-level stereotactic safety boundaries, protecting native collateral ligaments and surrounding neurovascular structures.
                    </p>
                  </div>
                  <div class="p-4 bg-slate-50 rounded-xl border border-slate-100 space-y-2">
                    <h3 class="text-base font-bold text-slate-900">
                      2. Does the robot perform the surgery?
                    </h3>
                    <p class="text-sm text-slate-700 leading-relaxed">
                      No. The robotic system never acts autonomously or makes independent decisions. Mr Shivakumar Shankar maintains complete clinical control throughout the procedure. The robotic arm provides tactile (haptic) resistance that guides the saw blade strictly within pre-planned digital boundaries, preventing bone cuts outside the defined surgical plan. All surgical exposures, soft-tissue releases, bone preparation, and implant seating are performed directly by the consultant surgeon.
                    </p>
                  </div>
                  <div class="p-4 bg-slate-50 rounded-xl border border-slate-100 space-y-2">
                    <h3 class="text-base font-bold text-slate-900">
                      3. What is the difference between robotic total and partial knee replacement?
                    </h3>
                    <p class="text-sm text-slate-700 leading-relaxed">
                      In a robotic total knee replacement (TKR), all three compartments of the knee (medial, lateral, and patellofemoral) are resurfaced to address extensive, end-stage tricompartmental arthritis. In a robotic partial knee replacement (unicompartmental arthroplasty), only the damaged arthritic compartment (typically the medial inside or lateral outside) is resurfaced. Because the healthy joint compartments, articular cartilage, and both the anterior and posterior cruciate ligaments (ACL and PCL) are preserved, a partial knee replacement often feels more natural and allows for a faster recovery. Mr Shankar performs comprehensive clinical and radiological evaluations to determine whether a partial or total procedure is most appropriate.
                    </p>
                  </div>
                  <div class="p-4 bg-slate-50 rounded-xl border border-slate-100 space-y-2">
                    <h3 class="text-base font-bold text-slate-900">
                      4. What are the benefits and limitations of robotic knee replacement?
                    </h3>
                    <p class="text-sm text-slate-700 leading-relaxed">
                      Potential clinical benefits include CT-guided bone preparation precision within pre-planned stereotactic boundaries, customised implant positioning matching individual constitutional anatomy, real-time dynamic soft-tissue balancing across the entire arc of motion, and reduced soft-tissue disruption via haptic boundary constraints. However, there are limitations: robotic surgery requires a specialised pre-operative CT scan and temporary bone tracking pins in the femur and tibia. Furthermore, improved technical precision does not automatically guarantee superior long-term clinical outcomes or eliminate standard surgical recovery timelines, and individual outcomes remain dependent on dedicated post-operative physiotherapy.
                    </p>
                  </div>
                  <div class="p-4 bg-slate-50 rounded-xl border border-slate-100 space-y-2">
                    <h3 class="text-base font-bold text-slate-900">
                      5. Is a CT scan required for robotic knee replacement?
                    </h3>
                    <p class="text-sm text-slate-700 leading-relaxed">
                      Yes. A dedicated pre-operative low-dose CT scan of the hip, knee, and ankle is essential for MAKO robotic surgery. This scan enables the specialised software to generate a patient-specific 3D computer model of the bony anatomy and establish the true mechanical axis. This detailed pre-operative template allows Mr Shankar to pre-select implant sizing, position, and rotation before entering the operating theatre, minimising unexpected intra-operative sizing compromises.
                    </p>
                  </div>
                  <div class="p-4 bg-slate-50 rounded-xl border border-slate-100 space-y-2">
                    <h3 class="text-base font-bold text-slate-900">
                      6. How long does recovery take after robotic knee replacement?
                    </h3>
                    <p class="text-sm text-slate-700 leading-relaxed">
                      Recovery varies between patients based on age, overall health, and pre-existing joint deformity. Patients typically mobilise with walking aids within hours of surgery under physiotherapist supervision. Hospital stays average 1 to 2 nights at Nuffield Health Brentwood Hospital or NHS elective units. Most patients transition from two crutches to one crutch or a walking stick within 2 to 4 weeks, and walk independently by 4 to 6 weeks. Driving is generally resumed around 6 weeks, once full emergency stop control is restored, and low-impact activities like swimming, stationary cycling, and golf can usually recommence between 8 and 12 weeks. Complete soft-tissue remodelling continues for 6 to 12 months.
                    </p>
                  </div>
                  <div class="p-4 bg-slate-50 rounded-xl border border-slate-100 space-y-2">
                    <h3 class="text-base font-bold text-slate-900">
                      7. Where is robotic knee replacement available privately and through the NHS?
                    </h3>
                    <p class="text-sm text-slate-700 leading-relaxed">
                      For private patients (both insured and self-funding), Mr Shankar performs MAKO robotic-assisted total and partial knee replacements at Nuffield Health Brentwood Hospital in Brentwood, Essex, convenient for patients travelling from Essex, East London, and Greater London. For NHS patients, Mr Shankar undertakes robotic joint replacement at Barking, Havering and Redbridge University Hospitals NHS Trust (BHRUT), where he has personally completed over 100 MAKO joint replacements (representing his individual surgical caseload, rather than the total performed across the trust). Please note that Spire Hartswood Hospital in Brentwood offers conventional manual and computer-navigated knee replacement surgery, not MAKO robotic surgery.
                    </p>
                  </div>
                </div>
              </div>

              <!-- 9. MEDICAL DISCLAIMER -->
              <div class="p-4 bg-slate-100 rounded-xl border border-slate-200 text-xs text-slate-600 leading-relaxed">
                <strong>Medical Information Disclaimer:</strong> The information provided on this page is for general educational purposes and does not substitute for a formal clinical consultation. Recovery timelines, implant choices, and outcomes vary for each individual patient. Please consult Mr Shivakumar Shankar or your treating orthopaedic team for personalised medical advice.
              </div>
            </div>

            <!-- SIDEBAR -->
            <div class="lg:col-span-4 space-y-6">
              <!-- Consultant Card -->
              <div class="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
                <div class="flex items-center gap-3">
                  <div class="w-12 h-12 rounded-full bg-[#EAF1F6] text-[#1B4965] flex items-center justify-center font-bold text-lg">
                    SS
                  </div>
                  <div>
                    <h3 class="font-bold text-slate-900 text-base">Mr Shivakumar Shankar</h3>
                    <p class="text-xs text-slate-500">Consultant Orthopaedic Hip &amp; Knee Surgeon</p>
                  </div>
                </div>
                <p class="text-xs text-slate-600 leading-relaxed">
                  Substantive NHS Consultant Orthopaedic Surgeon at BHRUT (Queen's &amp; King George Hospitals) with a Postgraduate Diploma in Computer and Robot-Assisted Arthroplasty. GMC Specialist Register: 6038414.
                </p>
                <div class="pt-2 border-t border-slate-100 space-y-2 text-xs text-slate-700">
                  <p><strong>NHS Practice:</strong> Queen's Hospital Romford &amp; King George Hospital Goodmayes (BHRUT)</p>
                  <p><strong>Private Practice:</strong> Nuffield Health Brentwood Hospital (MAKO Robotic) &amp; Spire Hartswood Hospital</p>
                </div>
                <a
                  href="/book-consultation"
                  class="w-full bg-[#1B4965] hover:bg-[#13364B] text-white py-3 rounded-lg font-bold text-xs transition-colors flex items-center justify-center gap-2"
                >
                  Book Private Consultation
                </a>
              </div>

              <!-- Secretary Contact Box -->
              <div class="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-3 text-xs text-slate-700">
                <span class="text-[10px] font-extrabold uppercase text-[#1B4965] tracking-wider block">
                  Private Practice Enquiries
                </span>
                <p class="font-bold text-slate-900 text-sm">Remya Rexlin</p>
                <p class="text-slate-500">Medical Secretary to Mr Shankar</p>
                <div class="pt-2 space-y-1.5">
                  <p><strong>Mobile:</strong> <a href="tel:07587765888" class="text-[#1B4965] hover:underline font-bold">07587 765888</a></p>
                  <p><strong>Office:</strong> <a href="tel:02035230621" class="text-[#1B4965] hover:underline">020 3523 0621</a></p>
                  <p><strong>Email:</strong> <a href="mailto:hip.knee_specialist@yahoo.com" class="text-[#1B4965] hover:underline break-all">hip.knee_specialist@yahoo.com</a></p>
                </div>
              </div>

              <!-- Related Internal Links -->
              <div class="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
                <h4 class="text-sm font-bold uppercase tracking-wider text-slate-900">
                  Related Clinical Pages
                </h4>
                <div class="space-y-3">
                  <a
                    href="/knee-replacement"
                    class="block p-3 rounded-xl bg-slate-50 hover:bg-[#EAF1F6] border border-slate-100 hover:border-[#1B4965]/30 transition-colors group"
                  >
                    <strong class="text-xs font-bold text-slate-900 group-hover:text-[#1B4965] flex items-center justify-between">
                      <span>Total Knee Replacement</span>
                      <span class="text-slate-400 group-hover:text-[#1B4965]">&rarr;</span>
                    </strong>
                    <p class="text-[11px] text-slate-500 mt-1 leading-normal">
                      Comprehensive guide to total knee arthroplasty, kinematics, and implant choices.
                    </p>
                  </a>
                  <a
                    href="/partial-knee-replacement"
                    class="block p-3 rounded-xl bg-slate-50 hover:bg-[#EAF1F6] border border-slate-100 hover:border-[#1B4965]/30 transition-colors group"
                  >
                    <strong class="text-xs font-bold text-slate-900 group-hover:text-[#1B4965] flex items-center justify-between">
                      <span>Partial Knee Replacement</span>
                      <span class="text-slate-400 group-hover:text-[#1B4965]">&rarr;</span>
                    </strong>
                    <p class="text-[11px] text-slate-500 mt-1 leading-normal">
                      Tissue-sparing unicompartmental knee resurfacing preserving native cruciate ligaments.
                    </p>
                  </a>
                  <a
                    href="/computer-assisted-knee-replacement"
                    class="block p-3 rounded-xl bg-slate-50 hover:bg-[#EAF1F6] border border-slate-100 hover:border-[#1B4965]/30 transition-colors group"
                  >
                    <strong class="text-xs font-bold text-slate-900 group-hover:text-[#1B4965] flex items-center justify-between">
                      <span>Computer-Assisted Knee Surgery</span>
                      <span class="text-slate-400 group-hover:text-[#1B4965]">&rarr;</span>
                    </strong>
                    <p class="text-[11px] text-slate-500 mt-1 leading-normal">
                      Optical navigation restoring mechanical alignment axes without pre-operative CT scans.
                    </p>
                  </a>
                  <a
                    href="/knee-replacement-recovery"
                    class="block p-3 rounded-xl bg-slate-50 hover:bg-[#EAF1F6] border border-slate-100 hover:border-[#1B4965]/30 transition-colors group"
                  >
                    <strong class="text-xs font-bold text-slate-900 group-hover:text-[#1B4965] flex items-center justify-between">
                      <span>Knee Recovery Guide</span>
                      <span class="text-slate-400 group-hover:text-[#1B4965]">&rarr;</span>
                    </strong>
                    <p class="text-[11px] text-slate-500 mt-1 leading-normal">
                      Detailed week-by-week rehabilitation, swelling management, and return-to-driving milestones.
                    </p>
                  </a>
                  <a
                    href="/nuffield-brentwood-hospital"
                    class="block p-3 rounded-xl bg-slate-50 hover:bg-[#EAF1F6] border border-slate-100 hover:border-[#1B4965]/30 transition-colors group"
                  >
                    <strong class="text-xs font-bold text-slate-900 group-hover:text-[#1B4965] flex items-center justify-between">
                      <span>Nuffield Health Brentwood Hospital</span>
                      <span class="text-slate-400 group-hover:text-[#1B4965]">&rarr;</span>
                    </strong>
                    <p class="text-[11px] text-slate-500 mt-1 leading-normal">
                      Private MAKO robotic-assisted joint replacement centre in Brentwood, Essex.
                    </p>
                  </a>
                  <a
                    href="/spire-hartswood-hospital"
                    class="block p-3 rounded-xl bg-slate-50 hover:bg-[#EAF1F6] border border-slate-100 hover:border-[#1B4965]/30 transition-colors group"
                  >
                    <strong class="text-xs font-bold text-slate-900 group-hover:text-[#1B4965] flex items-center justify-between">
                      <span>Spire Hartswood Hospital</span>
                      <span class="text-slate-400 group-hover:text-[#1B4965]">&rarr;</span>
                    </strong>
                    <p class="text-[11px] text-slate-500 mt-1 leading-normal">
                      Conventional and computer-navigated hip and knee replacement in Brentwood, Essex.
                    </p>
                  </a>
                  <a
                    href="/london-hip-knee-surgeon"
                    class="block p-3 rounded-xl bg-slate-50 hover:bg-[#EAF1F6] border border-slate-100 hover:border-[#1B4965]/30 transition-colors group"
                  >
                    <strong class="text-xs font-bold text-slate-900 group-hover:text-[#1B4965] flex items-center justify-between">
                      <span>London &amp; East London Hip &amp; Knee Surgeon</span>
                      <span class="text-slate-400 group-hover:text-[#1B4965]">&rarr;</span>
                    </strong>
                    <p class="text-[11px] text-slate-500 mt-1 leading-normal">
                      Information for patients travelling from East London, North East London, and Greater London.
                    </p>
                  </a>
                  <a
                    href="/essex-hip-knee-surgeon"
                    class="block p-3 rounded-xl bg-slate-50 hover:bg-[#EAF1F6] border border-slate-100 hover:border-[#1B4965]/30 transition-colors group"
                  >
                    <strong class="text-xs font-bold text-slate-900 group-hover:text-[#1B4965] flex items-center justify-between">
                      <span>Essex &amp; Brentwood Hip &amp; Knee Surgeon</span>
                      <span class="text-slate-400 group-hover:text-[#1B4965]">&rarr;</span>
                    </strong>
                    <p class="text-[11px] text-slate-500 mt-1 leading-normal">
                      Specialist orthopaedic consultations and joint replacement across Brentwood, Romford, and Essex.
                    </p>
                  </a>
                  <a
                    href="/book-consultation"
                    class="block p-3 rounded-xl bg-slate-50 hover:bg-[#EAF1F6] border border-slate-100 hover:border-[#1B4965]/30 transition-colors group"
                  >
                    <strong class="text-xs font-bold text-slate-900 group-hover:text-[#1B4965] flex items-center justify-between">
                      <span>Book a Consultation</span>
                      <span class="text-slate-400 group-hover:text-[#1B4965]">&rarr;</span>
                    </strong>
                    <p class="text-[11px] text-slate-500 mt-1 leading-normal">
                      Schedule an outpatient consultation with Mr Shivakumar Shankar in Essex or London.
                    </p>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </article>
    ${renderFooter()}
    `
  },

  // 10. Computer-Assisted Knee Replacement
  {
    path: 'computer-assisted-knee-replacement',
    title: 'Computer-Navigated Knee Replacement Essex & London | Mr Shivakumar Shankar',
    description: 'Specialist computer-assisted and navigated total knee replacement in Essex and London with Mr Shivakumar Shankar. Optical infrared tracking and mechanical axis alignment at Spire Hartswood Hospital, Brentwood.',
    canonical: 'https://www.shivakumarshankar.co.uk/computer-assisted-knee-replacement',
    customJsonLd: generateProcedureJsonLd({
      path: 'computer-assisted-knee-replacement',
      data: CLINICAL_PROCEDURES['computer-assisted-knee-replacement'],
      title: 'Computer-Navigated Knee Replacement Essex & London | Mr Shivakumar Shankar',
      description: 'Specialist computer-assisted and navigated total knee replacement in Essex and London with Mr Shivakumar Shankar. Optical infrared tracking and mechanical axis alignment at Spire Hartswood Hospital, Brentwood.',
      canonical: 'https://www.shivakumarshankar.co.uk/computer-assisted-knee-replacement',
      procedureName: 'Computer-Navigated Total Knee Replacement Surgery',
      bodyLocation: 'Knee joint',
      howPerformed: 'Intra-operative optical infrared navigation registering the hip-knee-ankle mechanical axis, setting navigated femoral and tibial cutting blocks without breaching the femoral intramedullary canal, assessing dynamic flexion-extension gap balance, and securing precision prosthetic components under complete surgeon control.',
      breadcrumbs: [
        { name: 'Knee Surgery', href: '/knee-replacement' }
      ]
    }),
    bodyHtml: renderClinicalProcedurePage(
      CLINICAL_PROCEDURES['computer-assisted-knee-replacement'],
      [
        { name: 'Knee Surgery', href: '/knee-replacement' }
      ]
    )
  },

  // 11. Partial Knee Replacement
  {
    path: 'partial-knee-replacement',
    title: 'Partial Knee Replacement Essex, Brentwood & London | Mr Shivakumar Shankar',
    description: 'Consultant-led conventional & MAKO robotic partial (unicompartmental) knee replacement in Brentwood, Essex & London with Mr Shivakumar Shankar.',
    canonical: 'https://www.shivakumarshankar.co.uk/partial-knee-replacement',
    customJsonLd: generateProcedureJsonLd({
      path: 'partial-knee-replacement',
      title: 'Partial Knee Replacement Essex, Brentwood & London | Mr Shivakumar Shankar',
      description: 'Consultant-led conventional & MAKO robotic partial (unicompartmental) knee replacement in Brentwood, Essex & London with Mr Shivakumar Shankar.',
      canonical: 'https://www.shivakumarshankar.co.uk/partial-knee-replacement',
      data: CLINICAL_PROCEDURES['partial-knee-replacement'],
      procedureName: 'Partial (Unicompartmental) Knee Replacement Surgery',
      bodyLocation: 'Knee joint (medial or lateral compartment)',
      howPerformed: 'Tissue-sparing resurfacing of the damaged medial or lateral knee compartment while keeping healthy articular cartilage, native subchondral bone, and both the anterior and posterior cruciate ligaments (ACL and PCL) intact, using cemented metallic alloy implants and a durable polyethylene bearing.',
      breadcrumbs: [{ name: 'Knee Replacement', href: '/knee-replacement' }]
    }),
    bodyHtml: renderClinicalProcedurePage(
      CLINICAL_PROCEDURES['partial-knee-replacement'],
      [{ name: 'Knee Replacement', href: '/knee-replacement' }]
    )
  },

  // 12. Knee Arthroscopy
  {
    path: 'knee-arthroscopy',
    title: 'Knee Arthroscopy & Keyhole Surgery | Mr Shivakumar Shankar',
    description: 'Minimally invasive keyhole knee surgery for meniscal tears, cartilage repair, and loose bodies in London and Essex. Over 1,200 procedures performed.',
    canonical: 'https://www.shivakumarshankar.co.uk/knee-arthroscopy',
    customJsonLd: generateProcedureJsonLd({
      path: 'knee-arthroscopy',
      title: 'Knee Arthroscopy & Keyhole Surgery | Mr Shivakumar Shankar',
      description: 'Minimally invasive keyhole knee surgery for meniscal tears, cartilage repair, and loose bodies in London and Essex. Over 1,200 procedures performed.',
      canonical: 'https://www.shivakumarshankar.co.uk/knee-arthroscopy',
      data: CLINICAL_PROCEDURES['knee-arthroscopy'],
      procedureName: 'Knee Arthroscopy & Keyhole Meniscal Preservation Surgery',
      bodyLocation: 'Knee joint',
      howPerformed: 'Minimally invasive day-case keyhole arthroscopy through 5mm anterolateral and anteromedial portals using high-definition fibre-optic camera visualisation, sterile saline joint distension, systematic intra-articular diagnostic inspection, biological meniscal suture repair or targeted partial meniscectomy, chondroplasty, and loose body removal.',
      breadcrumbs: [
        { name: 'Knee Surgery', href: '/knee-replacement' }
      ]
    }),
    bodyHtml: renderClinicalProcedurePage(
      CLINICAL_PROCEDURES['knee-arthroscopy'],
      [
        { name: 'Knee Surgery', href: '/knee-replacement' }
      ]
    )
  },

  // 13. PRP Injections (Platelet-Rich Plasma)
  {
    path: 'prp-injection',
    title: 'PRP Injections | Mr Shivakumar Shankar | London & Essex',
    description: 'Consultant-led Platelet-Rich Plasma (PRP) injections in London and Essex for selected knee and musculoskeletal conditions. Balanced clinical assessment.',
    canonical: 'https://www.shivakumarshankar.co.uk/prp-injection',
    customJsonLd: generateStandardPageJsonLd({
      canonical: 'https://www.shivakumarshankar.co.uk/prp-injection',
      title: 'PRP Injections | Mr Shivakumar Shankar | London & Essex',
      description: 'Consultant-led Platelet-Rich Plasma (PRP) injections in London and Essex for selected knee and musculoskeletal conditions. Balanced clinical assessment.',
      breadcrumbs: [
        { name: 'Knee Surgery', href: '/knee-replacement' },
        { name: 'PRP Injections', href: '/prp-injection' }
      ],
      medicalProcedure: {
        "name": "Platelet-Rich Plasma (PRP) Joint & Tendon Injection",
        "procedureType": "https://schema.org/NoninvasiveProcedure",
        "bodyLocation": "Knee joint and musculoskeletal soft tissues",
        "description": "Autologous Platelet-Rich Plasma (PRP) non-surgical injection therapy prepared from the patient's own venous blood for selected mild-to-moderate knee osteoarthritis and tendon conditions."
      },
      faqs: PRP_PAGE_FAQS
    }),
    bodyHtml: renderPageShell(
      'prp-injection',
      'Non-Surgical Musculoskeletal Therapy • London & Essex',
      'PRP Injections in London &amp; Essex',
      'Platelet-Rich Plasma (PRP) injections are a non-surgical treatment option that may be considered for selected musculoskeletal conditions. PRP is prepared from a patient\'s own blood and contains a concentration of platelets and associated growth factors.',
      `
      <section class="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-xs mb-8 space-y-4">
        <h2 class="text-2xl font-bold text-slate-900">What is PRP? (Platelet-Rich Plasma)</h2>
        <p class="text-sm text-slate-700 leading-relaxed">
          Platelet-Rich Plasma (PRP) is an autologous treatment prepared exclusively from the patient's own blood. A small amount of venous blood is collected in the clinic and processed in a specialised centrifuge to separate and concentrate platelets in the plasma. The resulting platelet-rich plasma is then carefully injected into the relevant joint or soft tissue. Because it is autologous, foreign biological reactions or allergic rejection risks are virtually eliminated.
        </p>
      </section>

      <section class="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-xs mb-8 space-y-4">
        <h2 class="text-2xl font-bold text-slate-900">Conditions Where PRP May Be Considered</h2>
        <p class="text-sm text-slate-700 leading-relaxed">
          PRP may be considered as an additional non-surgical treatment option for selected patients with:
        </p>
        <ul class="text-sm text-slate-700 space-y-2 list-disc pl-5">
          <li><strong>Selected mild-to-moderate knee osteoarthritis:</strong> In patients experiencing persistent joint aching or swelling despite initial conservative measures.</li>
          <li><strong>Selected tendon-related conditions:</strong> Including chronic patellar tendinopathy or recalcitrant soft-tissue irritation.</li>
          <li><strong>Other appropriate musculoskeletal conditions:</strong> Evaluated carefully on an individual clinical basis.</li>
        </ul>
        <div class="p-4 bg-amber-50 rounded-xl border border-amber-200 text-xs sm:text-sm text-amber-900 mt-3">
          <strong>Clinical Note:</strong> Evidence varies depending on the condition and grade of wear. PRP is not suitable for every patient and does not cure osteoarthritis or regrow completely worn cartilage.
        </div>
      </section>

      <section class="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-xs mb-8 space-y-4">
        <h2 class="text-2xl font-bold text-slate-900">How PRP Treatment Works</h2>
        <ol class="text-sm text-slate-700 space-y-3 list-decimal pl-5">
          <li><strong>Consultation and Clinical Assessment:</strong> Comprehensive clinical evaluation, examination, and review of recent imaging (X-rays or MRI).</li>
          <li><strong>Discussion of Treatment Suitability:</strong> Open discussion regarding whether PRP, other non-surgical therapies, or surgical procedures are most appropriate.</li>
          <li><strong>Blood Sample Collection:</strong> A routine blood draw of 15 to 30 ml from a vein in your arm.</li>
          <li><strong>Preparation of PRP:</strong> Strict aseptic processing in a dedicated centrifuge to concentrate the platelet layer.</li>
          <li><strong>Injection into the Affected Area:</strong> Precise delivery of the concentrated plasma into the joint under aseptic outpatient conditions.</li>
          <li><strong>Post-Treatment Advice and Rehabilitation:</strong> Some temporary modification of activity may be recommended following treatment. Specific advice will depend on the area treated and the individual's clinical circumstances. Patients should follow the individual aftercare advice provided following their procedure.</li>
        </ol>
      </section>

      <section class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div class="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-3">
          <h2 class="text-xl font-bold text-slate-900">Potential Benefits</h2>
          <p class="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Some patients experience improvement in pain and joint function, but response varies between individuals. No treatment offers guaranteed pain relief, cartilage regeneration, or guaranteed avoidance of surgery.
          </p>
        </div>
        <div class="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-3">
          <h2 class="text-xl font-bold text-slate-900">Limitations and Evidence</h2>
          <p class="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Clinical evidence for PRP varies between conditions and studies. It is not an alternative to joint replacement in patients with advanced bone-on-bone arthritis.
          </p>
        </div>
      </section>

      <section class="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-xs mb-8 space-y-4">
        <h2 class="text-2xl font-bold text-slate-900">Risks and Side Effects</h2>
        <p class="text-sm text-slate-700 leading-relaxed">
          PRP is generally well-tolerated. Recognised potential side effects include temporary soreness or discomfort following treatment, mild swelling, localised bruising, an extremely rare risk of infection, and the possibility that response varies between individuals.
        </p>
      </section>

      <section class="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-xs mb-8 space-y-4">
        <h2 class="text-2xl font-bold text-slate-900">Alternative Non-Surgical and Surgical Options</h2>
        <p class="text-sm text-slate-700 leading-relaxed">
          Patients have multiple evidence-based pathways depending on clinical severity: activity modification, physiotherapy, weight management, simple analgesia, corticosteroid or hyaluronic acid injections, and surgical options such as <a href="/knee-arthroscopy" class="font-bold text-[#1B4965] hover:underline">knee arthroscopy</a>, <a href="/partial-knee-replacement" class="font-bold text-[#1B4965] hover:underline">partial knee replacement</a>, or <a href="/knee-replacement" class="font-bold text-[#1B4965] hover:underline">total knee replacement</a> when indicated.
        </p>
      </section>

      <section class="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-xs mb-8 space-y-4">
        <h2 class="text-2xl font-bold text-slate-900">Suitability and Clinical Assessment</h2>
        <p class="text-sm text-slate-700 leading-relaxed">
          Suitability is determined through expert clinical evaluation by Consultant Orthopaedic Surgeon Mr Shivakumar Shankar, review of radiographic imaging (weight-bearing X-rays or MRI), and transparent discussion tailored to your personal goals.
        </p>
      </section>

      <section class="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-xs mb-8 space-y-4">
        <h2 class="text-2xl font-bold text-slate-900">Funding and Insurance</h2>
        <p class="text-sm text-slate-700 leading-relaxed">
          PRP treatment is generally a self-funded treatment. Some private medical insurers may not cover or authorise PRP injections, depending on the individual policy, insurer criteria and the clinical circumstances. Patients are advised to check directly with their insurer before proceeding with treatment.
        </p>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
          <div class="p-4 bg-slate-50 rounded-xl border border-slate-200 text-xs sm:text-sm text-slate-700 space-y-2">
            <h3 class="font-bold text-slate-900">Private Medical Insurance</h3>
            <ul class="space-y-1 list-disc pl-4 text-xs text-slate-600">
              <li>PRP may not be covered under all private medical insurance policies.</li>
              <li>Prior authorisation may be required by some insurers before treatment.</li>
              <li>Patients should confirm their individual level of cover directly with their insurer.</li>
              <li>The fact that a patient has private medical insurance does not necessarily mean that PRP treatment will be covered.</li>
            </ul>
          </div>
          <div class="p-4 bg-slate-50 rounded-xl border border-slate-200 text-xs sm:text-sm text-slate-700 space-y-2">
            <h3 class="font-bold text-slate-900">Self-Funded Treatment</h3>
            <ul class="space-y-1 list-disc pl-4 text-xs text-slate-600">
              <li>If insurance does not cover the treatment, PRP may be available as a self-funded option, subject to clinical suitability.</li>
              <li>Suitability is confirmed during your consultation following detailed examination.</li>
              <li>Transparent hospital facility and package fee details are confirmed in advance.</li>
            </ul>
          </div>
        </div>
      </section>

      <section class="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-xs mb-8 space-y-4">
        <h2 class="text-2xl font-bold text-slate-900">Frequently Asked Questions</h2>
        <div class="space-y-3 text-sm text-slate-700">
          <div>
            <h3 class="font-bold text-slate-900">Is PRP treatment covered by private medical insurance?</h3>
            <p class="text-xs sm:text-sm text-slate-600">Coverage varies between insurers and individual policies. PRP treatment may not be covered or may require prior authorisation. Patients should check directly with their private medical insurer before proceeding. Where insurance does not cover PRP, treatment may be available as a self-funded option, subject to clinical assessment and suitability.</p>
          </div>
          <div>
            <h3 class="font-bold text-slate-900">Is PRP right for everyone?</h3>
            <p class="text-xs sm:text-sm text-slate-600">No. Patients with advanced structural deformity or end-stage arthritis are typically better served by surgical intervention.</p>
          </div>
          <div>
            <h3 class="font-bold text-slate-900">How many PRP injections will I need?</h3>
            <p class="text-xs sm:text-sm text-slate-700">For knee osteoarthritis, my usual treatment protocol is a course of <strong>three PRP injections, typically given at intervals of approximately 2–3 weeks</strong>. However, treatment is individualised. A <strong>single PRP injection may also be considered</strong> depending on the condition being treated, the severity of symptoms, clinical findings, patient preference and response to treatment. The appropriate number and timing of injections will be discussed following clinical assessment.</p>
          </div>
          <div>
            <h3 class="font-bold text-slate-900">What should I expect during the appointment?</h3>
            <p class="text-xs sm:text-sm text-slate-600">PRP treatment is generally performed as an outpatient procedure. The time required can vary depending on the assessment and treatment being undertaken (typically approximately 30 to 45 minutes).</p>
          </div>
          <div>
            <h3 class="font-bold text-slate-900">What is the recovery after an injection?</h3>
            <p class="text-xs sm:text-sm text-slate-600">Recovery and response to PRP vary between individuals and according to the condition being treated. Some temporary soreness or discomfort may occur following treatment. Some temporary modification of activity may be recommended, and advice regarding activity, exercise and rehabilitation will be tailored to the individual. Patients should follow the individual aftercare advice provided following their procedure.</p>
          </div>
          <div>
            <h3 class="font-bold text-slate-900">Can PRP cure arthritis?</h3>
            <p class="text-xs sm:text-sm text-slate-600"><strong>No.</strong> PRP is not a cure for joint arthritis and cannot regrow lost articular cartilage.</p>
          </div>
        </div>
      </section>

      <section class="p-8 bg-[#EAF1F6] rounded-2xl border border-slate-300 flex flex-col md:flex-row items-center justify-between gap-6 mb-12">
        <div>
          <h2 class="text-xl font-bold text-[#1B4965]">Consultation &amp; PRP Suitability Assessment</h2>
          <p class="text-xs sm:text-sm text-slate-600 mt-1 max-w-2xl">
            To discuss whether PRP injection is suitable for your condition, book a consultation with Mr Shivakumar Shankar at <a href="/spire-hartswood-hospital" class="font-bold text-[#1B4965] hover:underline">Spire Hartswood Hospital</a> or <a href="/nuffield-brentwood-hospital" class="font-bold text-[#1B4965] hover:underline">Nuffield Health Brentwood Hospital</a> in Essex.
          </p>
          <div class="p-3 bg-white/80 rounded-lg border border-slate-300 text-xs text-slate-700 mt-3 max-w-2xl">
            <strong>Please note:</strong> PRP treatment is generally self-funded, and private medical insurance cover varies between policies. Please check with your insurer before treatment.
          </div>
        </div>
        <div class="flex gap-3">
          <a href="/book-consultation" class="bg-[#E8A24C] hover:bg-[#D99136] text-white px-6 py-3 rounded-lg font-bold text-xs uppercase tracking-wider transition-colors shadow-sm">
            Book Consultation
          </a>
          <a href="/contact" class="bg-white hover:bg-slate-50 text-[#1B4965] border border-slate-300 px-6 py-3 rounded-lg font-bold text-xs transition-colors">
            Contact Secretary
          </a>
        </div>
      </section>
      `
    )
  },

  // 14. Robotic & Computer-Assisted Surgery Overview
  {
    path: 'robotic-computer-assisted-surgery',
    title: 'Robotic & Computer-Assisted Hip & Knee Surgery | Essex & London',
    description: 'Pioneering robotic & computer-assisted joint replacement by Mr Shivakumar Shankar. Navigational precision and personalised soft-tissue balancing.',
    canonical: 'https://www.shivakumarshankar.co.uk/robotic-computer-assisted-surgery',
    customJsonLd: generateStandardPageJsonLd({
      canonical: 'https://www.shivakumarshankar.co.uk/robotic-computer-assisted-surgery',
      title: 'Robotic & Computer-Assisted Hip & Knee Surgery | Essex & London',
      description: 'Pioneering robotic & computer-assisted joint replacement by Mr Shivakumar Shankar. Navigational precision and personalised soft-tissue balancing.',
      breadcrumbs: [
        { name: 'Robotic & Computer-Assisted Surgery', href: '/robotic-computer-assisted-surgery' }
      ],
      faqs: []
    }),
    bodyHtml: renderPageShell(
      'robotic-computer-assisted-surgery',
      'Regional Pioneer in Essex & North East London',
      'Robotic &amp; Computer-Assisted Hip and Knee Surgery',
      'Mr Shivakumar Shankar has personally completed more than 100 MAKO robotic hip and knee replacement surgeries (representing his individual surgical series, rather than a trust total) and was the first surgeon to perform computer-assisted and robotic total hip replacement in Essex and North East London, combining longstanding conventional and computer-assisted experience with MAKO robotic guidance.',
      `
      ${renderCardGrid([
        {
          title: 'Surgeon Control vs Robot',
          desc: 'The robot never acts autonomously. It operates as an assistive precision tool with active safety boundaries controlled by Mr Shankar.'
        },
        {
          title: '3D Virtual Modelling',
          desc: 'Pre-operative CT planning provides detailed anatomical templating matched specifically to individual bone geometry.'
        },
        {
          title: 'Dynamic Gap Balancing',
          desc: 'Evaluates soft-tissue balance in real-time through the full motion arc prior to executing bone resections.'
        }
      ])}
      <section class="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-xs mb-10 space-y-4">
        <h2 class="text-xl font-bold text-slate-900">Private Hospital Technology Availability in Brentwood, Essex</h2>
        <p class="text-xs sm:text-sm text-slate-700 leading-relaxed">
          Mr Shankar provides private robotic-assisted and computer-navigated joint replacement across his two Brentwood private practice locations:
        </p>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div class="p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
            <h3 class="text-base font-bold text-slate-900"><a href="/nuffield-brentwood-hospital" class="text-[#1B4965] hover:underline">Nuffield Health Brentwood Hospital (CM15 8EH)</a></h3>
            <p class="text-xs text-slate-600 leading-relaxed">Equipped with the Stryker MAKO robotic-arm assisted system for <a href="/robotic-hip-replacement" class="font-bold text-[#1B4965] hover:underline">MAKO robotic hip replacement</a>, <a href="/robotic-knee-replacement" class="font-bold text-[#1B4965] hover:underline">MAKO robotic total knee replacement</a>, and <a href="/partial-knee-replacement" class="font-bold text-[#1B4965] hover:underline">partial knee replacement</a>, alongside conventional arthroplasty.</p>
          </div>
          <div class="p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
            <h3 class="text-base font-bold text-slate-900"><a href="/spire-hartswood-hospital" class="text-[#1B4965] hover:underline">Spire Hartswood Hospital (CM13 3LE)</a></h3>
            <p class="text-xs text-slate-600 leading-relaxed">Equipped with optical infrared tracking for <a href="/computer-assisted-knee-replacement" class="font-bold text-[#1B4965] hover:underline">computer-navigated knee replacement</a>, <a href="/computer-assisted-hip-replacement" class="font-bold text-[#1B4965] hover:underline">computer-assisted hip replacement</a>, and conventional joint surgery (MAKO robotic surgery is not available at Spire Hartswood).</p>
          </div>
        </div>
        <div class="pt-2 flex flex-wrap gap-3 text-xs">
          <a href="/conventional-vs-computer-assisted-vs-robotic-surgery" class="font-bold text-[#1B4965] hover:underline">View Modality Comparison Matrix &rarr;</a>
          <a href="/contact" class="font-bold text-[#1B4965] hover:underline">Contact Practice Secretary &rarr;</a>
        </div>
      </section>
      `
    )
  },

  // 15. Conventional vs Computer-Assisted vs Robotic
  {
    path: 'conventional-vs-computer-assisted-vs-robotic-surgery',
    title: 'Conventional vs Computer-Assisted vs Robotic Surgery | Clinical Guide',
    description: 'Objective comparison of conventional manual, computer-navigated, and robotic-assisted joint replacement surgery with clinical evidence.',
    canonical: 'https://www.shivakumarshankar.co.uk/conventional-vs-computer-assisted-vs-robotic-surgery',
    customJsonLd: generateStandardPageJsonLd({
      canonical: 'https://www.shivakumarshankar.co.uk/conventional-vs-computer-assisted-vs-robotic-surgery',
      title: 'Conventional vs Computer-Assisted vs Robotic Surgery | Clinical Guide',
      description: 'Objective comparison of conventional manual, computer-navigated, and robotic-assisted joint replacement surgery with clinical evidence.',
      breadcrumbs: [
        { name: 'Robotic & Computer-Assisted Surgery', href: '/robotic-computer-assisted-surgery' },
        { name: 'Conventional vs Navigated vs Robotic', href: '/conventional-vs-computer-assisted-vs-robotic-surgery' }
      ],
      faqs: []
    }),
    bodyHtml: renderPageShell(
      'conventional-vs-computer-assisted-vs-robotic-surgery',
      'Clinical Comparison • Evidence-Based Overview',
      'Conventional vs Computer-Assisted vs Robotic Surgery',
      'A balanced, educational review evaluating the differences in surgical planning, component alignment, intra-operative navigation, surgeon control, and clinical evidence across manual, computer-navigated, and robotic joint replacement.',
      `
      ${renderCardGrid([
        {
          title: 'Conventional Manual Surgery',
          desc: 'Proven worldwide over decades using mechanical alignment jigs and surgeon tactile assessment. Dependent on individual anatomical landmarks.'
        },
        {
          title: 'Computer-Assisted Navigation',
          desc: 'Intra-operative optical tracking verifies mechanical axes and component angles in real time without pre-operative CT scans.'
        },
        {
          title: 'Robotic-Assisted Surgery',
          desc: 'Combines pre-operative 3D CT modelling with active haptic stereotactic boundary guidance and dynamic soft-tissue tension mapping.'
        }
      ])}
      <section class="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-xs mb-10 space-y-4">
        <h2 class="text-xl font-bold text-slate-900">Hospital Availability &amp; Individualised Surgical Selection</h2>
        <p class="text-xs sm:text-sm text-slate-700 leading-relaxed">
          Robotic assistance does not guarantee better clinical outcomes, longer implant survivorship, or faster healing for every patient. Mr Shankar selects the most appropriate technique following clinical examination and imaging at <a href="/nuffield-brentwood-hospital" class="font-bold text-[#1B4965] hover:underline">Nuffield Health Brentwood Hospital</a> (MAKO robotic and conventional surgery) or <a href="/spire-hartswood-hospital" class="font-bold text-[#1B4965] hover:underline">Spire Hartswood Hospital</a> (conventional and computer-navigated surgery; MAKO robotic surgery is not available at Spire Hartswood). To arrange an assessment, <a href="/contact" class="font-bold text-[#1B4965] hover:underline">contact Mr Shankar’s practice secretary</a>.
        </p>
      </section>
      `
    )
  },

  // 16. Patient Information Hub
  {
    path: 'patient-information',
    title: 'Patient Information & Surgical Guides | Mr Shivakumar Shankar',
    description: 'Comprehensive patient resources, surgical preparations, informed consent, and rehabilitation pathways for hip and knee operations.',
    canonical: 'https://www.shivakumarshankar.co.uk/patient-information',
    customJsonLd: generateStandardPageJsonLd({
      canonical: 'https://www.shivakumarshankar.co.uk/patient-information',
      title: 'Patient Information & Surgical Guides | Mr Shivakumar Shankar',
      description: 'Comprehensive patient resources, surgical preparations, informed consent, and rehabilitation pathways for hip and knee operations.',
      breadcrumbs: [
        { name: 'Patient Information', href: '/patient-information' }
      ],
      faqs: [],
      extraGraphEntities: PATIENT_EDUCATION_VIDEOS.map(v =>
        buildVideoObjectJsonLd(v, 'https://www.shivakumarshankar.co.uk/patient-information')
      )
    }),
    bodyHtml: renderPageShell(
      'patient-information',
      'Patient Information Hub',
      'Patient Information &amp; Surgical Education Guides',
      'Clear, factual guidance for patients undergoing hip or knee surgery under the care of Mr Shivakumar Shankar in London and Essex.',
      `
      <section class="mb-8 p-4 bg-[#FFFBEB] rounded-xl border border-[#FDE68A] text-xs text-amber-900 leading-relaxed">
        <strong>Important Clinical Notice:</strong> Recovery rates vary from person to person depending on general health, bone quality, muscular strength, and surgical approach. Always follow the explicit instructions and post-operative guidance given by your treating clinical and surgical team.
      </section>

      <nav aria-label="Patient Information Hub Sections" class="mb-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        <a href="/patient-education-videos" class="p-3.5 rounded-xl border text-center text-xs font-bold bg-white hover:bg-slate-50 text-slate-800 border-slate-200">Education Videos</a>
        <a href="/hip-replacement-recovery" class="p-3.5 rounded-xl border text-center text-xs font-bold bg-white hover:bg-slate-50 text-slate-800 border-slate-200">Hip Recovery</a>
        <a href="/knee-replacement-recovery" class="p-3.5 rounded-xl border text-center text-xs font-bold bg-white hover:bg-slate-50 text-slate-800 border-slate-200">Knee Recovery</a>
        <a href="/preparing-for-surgery" class="p-3.5 rounded-xl border text-center text-xs font-bold bg-white hover:bg-slate-50 text-slate-800 border-slate-200">Preparing for Surgery</a>
        <a href="/frequently-asked-questions" class="p-3.5 rounded-xl border text-center text-xs font-bold bg-white hover:bg-slate-50 text-slate-800 border-slate-200">Patient FAQs</a>
        <a href="/physio-protocols" class="p-3.5 rounded-xl border text-center text-xs font-bold bg-white hover:bg-slate-50 text-slate-800 border-slate-200">Physio Protocols</a>
      </nav>

      ${renderStaticVideoLibraryHtml('embedded')}

      <section class="mb-10 bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-xs space-y-6">
        <h2 class="text-2xl font-black text-slate-900">Hip Replacement Recovery Milestones &amp; Practical Advice</h2>
        <p class="text-sm text-slate-600 leading-relaxed">
          Enhanced Recovery After Surgery (ERAS) protocols combine spinal anaesthesia, targeted local anaesthetic infiltration, and muscle-sparing surgical exposure so that most patients stand and walk with a physiotherapist on the day of their hip replacement. While individual progress depends on pre-operative fitness, bone quality, and whether surgery is primary or revision, the structured timeline below outlines typical post-operative milestones.
        </p>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div class="p-4 bg-slate-50 rounded-xl border border-slate-100 space-y-2">
            <h3 class="font-bold text-slate-900 text-sm text-[#1B4965]">Day 0 to Week 2</h3>
            <ul class="text-xs text-slate-600 space-y-1.5 leading-relaxed">
              <li>&bull; Same-day mobilisation with two crutches or a frame under physiotherapy supervision.</li>
              <li>&bull; Safe stair negotiation practice (up with the non-operated leg first, down with the crutches and operated leg first) prior to hospital discharge.</li>
              <li>&bull; Keep your waterproof surgical dressing undisturbed, clean, and dry; shower only as instructed by the ward team.</li>
              <li>&bull; Scheduled multimodal analgesia and venous thromboembolism (VTE) prophylaxis tablets or injections.</li>
            </ul>
          </div>
          <div class="p-4 bg-slate-50 rounded-xl border border-slate-100 space-y-2">
            <h3 class="font-bold text-slate-900 text-sm text-[#1B4965]">Weeks 2 to 6</h3>
            <ul class="text-xs text-slate-600 space-y-1.5 leading-relaxed">
              <li>&bull; Progressive transition from two crutches to a single walking stick held in the hand opposite the operated hip.</li>
              <li>&bull; Surgical wound check and clip or suture review by the outpatient nursing team at day 10 to 14.</li>
              <li>&bull; Gradual increase in outdoor walking on even pavements and targeted hip abductor (gluteus medius) strengthening.</li>
              <li>&bull; Sleeping comfortably on your back or on the non-operated side with a firm pillow placed between the knees.</li>
            </ul>
          </div>
          <div class="p-4 bg-slate-50 rounded-xl border border-slate-100 space-y-2">
            <h3 class="font-bold text-slate-900 text-sm text-[#1B4965]">Weeks 6 to 12+</h3>
            <ul class="text-xs text-slate-600 space-y-1.5 leading-relaxed">
              <li>&bull; Consultant clinical and radiological follow-up review at approximately 6 weeks post-operation.</li>
              <li>&bull; Return to driving (typically 4 to 6 weeks) once completely off strong opioid medication and able to perform a firm emergency stop.</li>
              <li>&bull; Return to desk-based work at 4 to 6 weeks, or physically demanding manual work at 8 to 12 weeks.</li>
              <li>&bull; Graduated resumption of low-impact activities including swimming (once the wound is fully sealed), static cycling, golf, and country walking.</li>
            </ul>
          </div>
        </div>
        <div class="pt-4 border-t border-slate-100 flex flex-wrap gap-3 text-xs">
          <span class="font-bold text-slate-700">Related Hip Procedures:</span>
          <a href="/hip-replacement" class="font-bold text-[#1B4965] hover:underline">Total Hip Replacement &rarr;</a>
          <a href="/robotic-hip-replacement" class="font-bold text-[#1B4965] hover:underline">MAKO Robotic Hip Replacement &rarr;</a>
          <a href="/minimally-invasive-hip-replacement" class="font-bold text-[#1B4965] hover:underline">Minimally Invasive Hip Surgery &rarr;</a>
          <a href="/revision-hip-replacement" class="font-bold text-[#1B4965] hover:underline">Revision Hip Replacement &rarr;</a>
        </div>
      </section>

      <section class="mb-10 bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-xs space-y-6">
        <h2 class="text-2xl font-black text-slate-900">Knee Replacement Rehabilitation &amp; Mobility Focus</h2>
        <p class="text-sm text-slate-600 leading-relaxed">
          Successful recovery after total or partial knee replacement relies on active patient participation in daily physiotherapy, disciplined swelling control, and progressive range-of-motion exercises. Unlike the hip, the knee joint requires dedicated daily work to prevent scar tissue stiffness and restore both full straightening (extension) and smooth bending (flexion).
        </p>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div class="p-4 bg-slate-50 rounded-xl border border-slate-100 space-y-2">
            <h3 class="font-bold text-slate-900 text-sm text-[#1B4965]">Restoring Extension (0&deg;)</h3>
            <p class="text-xs text-slate-600 leading-relaxed">
              Straightening the knee completely (0 degrees) is the critical early objective for an efficient, limp-free walking gait. Practise pressing the back of the knee firmly down into the mattress and resting your heel on a rolled towel with nothing supporting the back of the knee.
            </p>
          </div>
          <div class="p-4 bg-slate-50 rounded-xl border border-slate-100 space-y-2">
            <h3 class="font-bold text-slate-900 text-sm text-[#1B4965]">Swelling &amp; Ice Management</h3>
            <p class="text-xs text-slate-600 leading-relaxed">
              Post-operative swelling and mild warmth around the knee are normal physiological responses for 3 to 6 months. Regular cryotherapy (ice packs wrapped in a damp towel for 15–20 minutes, 4 times daily) and high leg elevation after exercise control joint effusion.
            </p>
          </div>
          <div class="p-4 bg-slate-50 rounded-xl border border-slate-100 space-y-2">
            <h3 class="font-bold text-slate-900 text-sm text-[#1B4965]">Achieving Flexion (90&deg; to 115&deg;+)</h3>
            <p class="text-xs text-slate-600 leading-relaxed">
              Aim for 90 degrees of knee bend before or shortly after week 2, progressing towards 110–120+ degrees over weeks 6 to 12. Seated heel slides and gentle upright stationary cycling (once flexion reaches ~95&deg;) safely build flexion and quadriceps endurance.
            </p>
          </div>
        </div>
        <div class="pt-4 border-t border-slate-100 flex flex-wrap gap-3 text-xs">
          <span class="font-bold text-slate-700">Related Knee Procedures:</span>
          <a href="/knee-replacement" class="font-bold text-[#1B4965] hover:underline">Total Knee Replacement &rarr;</a>
          <a href="/robotic-knee-replacement" class="font-bold text-[#1B4965] hover:underline">MAKO Robotic Knee Replacement &rarr;</a>
          <a href="/partial-knee-replacement" class="font-bold text-[#1B4965] hover:underline">Partial Knee Replacement &rarr;</a>
          <a href="/computer-assisted-knee-replacement" class="font-bold text-[#1B4965] hover:underline">Computer-Navigated Knee Surgery &rarr;</a>
        </div>
      </section>

      <section class="mb-10 bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-xs space-y-6">
        <h2 class="text-2xl font-black text-slate-900">Preparing for Joint Replacement: Checklist &amp; Advice</h2>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div class="p-5 bg-slate-50 rounded-xl border border-slate-100 space-y-3">
            <h3 class="font-bold text-slate-900 text-sm">What to Prepare at Home</h3>
            <ul class="text-xs text-slate-600 space-y-1.5 leading-relaxed">
              <li>&bull; Remove loose rugs, cables, and trip hazards from main walkways.</li>
              <li>&bull; Arrange non-slip mats in the bathroom and consider a stable shower stool.</li>
              <li>&bull; Stock up on easy-to-prepare meals and store essentials at waist height.</li>
              <li>&bull; Ensure a stable chair with arms and firm cushion is available.</li>
            </ul>
          </div>
          <div class="p-5 bg-slate-50 rounded-xl border border-slate-100 space-y-3">
            <h3 class="font-bold text-slate-900 text-sm">What to Bring to Hospital</h3>
            <ul class="text-xs text-slate-600 space-y-1.5 leading-relaxed">
              <li>&bull; All current medications in their original labelled pharmacy boxes.</li>
              <li>&bull; Supportive, flat walking shoes or slippers with firm non-slip rubber soles.</li>
              <li>&bull; Loose, comfortable day clothes that easily accommodate joint dressings.</li>
              <li>&bull; Personal toiletries, phone, and long charging lead.</li>
            </ul>
          </div>
        </div>
      </section>

      <section class="mb-10 bg-rose-50/70 p-6 sm:p-8 rounded-2xl border border-rose-200 shadow-xs space-y-4">
        <h3 class="text-lg font-black text-rose-950">When to Contact the Clinical Team Immediately</h3>
        <p class="text-xs text-rose-900 leading-relaxed">
          While serious complications are uncommon, you must contact the hospital ward, Mr Shankar's secretary, or emergency services immediately if you experience:
        </p>
        <ul class="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-rose-900">
          <li>&bull; Sudden, severe pain or swelling in the calf of either leg (potential DVT).</li>
          <li>&bull; Sudden breathlessness, shortness of breath, or sharp chest pain (potential PE).</li>
          <li>&bull; Spreading redness, heat, worsening wound leakage, foul discharge, or high fever (&gt;38&deg;C).</li>
          <li>&bull; Sudden inability to bear weight through the operated leg or acute joint dislocation.</li>
        </ul>
      </section>

      <section class="mb-10 space-y-6">
        <div class="flex justify-between items-center">
          <h2 class="text-2xl font-black text-slate-900">Downloadable Clinical Rehabilitation Protocols</h2>
          <span class="text-xs text-slate-500 hidden sm:inline">PDF format &bull; Clinically approved</span>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div class="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-3">
            <div class="flex justify-between items-center">
              <span class="text-[10px] uppercase font-bold text-[#1B4965] bg-[#EAF1F6] px-2.5 py-0.5 rounded">Hip Joint</span>
              <span class="text-xs text-slate-400 font-semibold">Day 0 to Week 12</span>
            </div>
            <h3 class="font-bold text-slate-900 text-base">Total Hip Replacement Rehabilitation</h3>
            <p class="text-xs text-slate-600 leading-relaxed">Comprehensive day-by-day mobilisation guide, stair technique, sleeping postures, and safe hip precautions following anterior, posterior, or Rottinger approach.</p>
          </div>
          <div class="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-3">
            <div class="flex justify-between items-center">
              <span class="text-[10px] uppercase font-bold text-[#1B4965] bg-[#EAF1F6] px-2.5 py-0.5 rounded">Knee Joint</span>
              <span class="text-xs text-slate-400 font-semibold">Day 0 to Week 12+</span>
            </div>
            <h3 class="font-bold text-slate-900 text-base">Total &amp; Robotic Knee Arthroplasty Protocol</h3>
            <p class="text-xs text-slate-600 leading-relaxed">Structured recovery pathway focusing on early extension restoration, swelling control, quad reactivation, and progressive flexion milestones.</p>
          </div>
          <div class="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-3">
            <div class="flex justify-between items-center">
              <span class="text-[10px] uppercase font-bold text-[#1B4965] bg-[#EAF1F6] px-2.5 py-0.5 rounded">Knee Joint</span>
              <span class="text-xs text-slate-400 font-semibold">Day 0 to Week 8</span>
            </div>
            <h3 class="font-bold text-slate-900 text-base">Partial (Unicompartmental) Knee Protocol</h3>
            <p class="text-xs text-slate-600 leading-relaxed">Structured recovery programme taking advantage of preserved cruciate ligaments and minimal muscle disruption.</p>
          </div>
          <div class="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-3">
            <div class="flex justify-between items-center">
              <span class="text-[10px] uppercase font-bold text-[#1B4965] bg-[#EAF1F6] px-2.5 py-0.5 rounded">Knee Joint</span>
              <span class="text-xs text-slate-400 font-semibold">Day 0 to Week 6</span>
            </div>
            <h3 class="font-bold text-slate-900 text-base">Knee Arthroscopy &amp; Meniscal Repair Protocol</h3>
            <p class="text-xs text-slate-600 leading-relaxed">Post-operative guide following keyhole knee surgery, meniscal debridement or suture repair, and biological cartilage care.</p>
          </div>
        </div>
      </section>

      <section class="mb-10 bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-xs space-y-6">
        <h2 class="text-2xl font-black text-slate-900">Patient FAQs</h2>
        <div class="space-y-4">
          <div class="p-4 bg-slate-50 rounded-xl border border-slate-100 space-y-2">
            <h3 class="font-bold text-slate-900 text-sm">Why should I consider private treatment?</h3>
            <p class="text-xs text-slate-600 leading-relaxed">Private appointments and treatment can usually be arranged with minimal delay at Spire Hartswood Hospital or Nuffield Health Brentwood Hospital. The consultant you choose—Mr Shankar—personally oversees every stage of your clinical pathway, including clinical assessment, detailed review of investigations (weight-bearing X-rays, MRI, CT), performing the surgery itself, and conducting all follow-up care. Where inpatient hospital care is required, private hospitals provide comfortable, en-suite private rooms with dedicated nursing and dedicated post-operative physiotherapy.</p>
          </div>
          <div class="p-4 bg-slate-50 rounded-xl border border-slate-100 space-y-2">
            <h3 class="font-bold text-slate-900 text-sm">What happens at my first visit?</h3>
            <p class="text-xs text-slate-600 leading-relaxed">During your initial consultation, Mr Shankar will take a full medical history, discuss your joint symptoms, mobility limitations, and lifestyle expectations, and perform a thorough clinical examination of your hip or knee. If imaging is required, weight-bearing digital X-rays can be arranged on the day of your consultation at the hospital; if an MRI scan is indicated, it might take place on the same day or be scheduled for another day depending on scanner availability and insurance authorisation. Mr Shankar will discuss your diagnosis in clear terms, outline both non-surgical and surgical options, and provide personalised recommendations with follow-up arranged as needed.</p>
          </div>
          <div class="p-4 bg-slate-50 rounded-xl border border-slate-100 space-y-2">
            <h3 class="font-bold text-slate-900 text-sm">Do I need a GP referral to book a private consultation?</h3>
            <p class="text-xs text-slate-600 leading-relaxed">If you have private medical insurance, most insurance policies require a GP referral letter prior to authorising your consultation. However, if you are self-funding your treatment, a GP referral is welcomed but not strictly essential—you can book directly with Mr Shankar's secretary. In all cases, Mr Shankar keeps your GP informed of all findings, investigations, and treatment plans with your consent.</p>
          </div>
          <div class="p-4 bg-slate-50 rounded-xl border border-slate-100 space-y-2">
            <h3 class="font-bold text-slate-900 text-sm">Where does Mr Shankar hold his private consultations and operating lists?</h3>
            <p class="text-xs text-slate-600 leading-relaxed">Mr Shankar conducts private consultations and surgery at Spire Hartswood Hospital and Nuffield Health Brentwood Hospital in Brentwood, Essex. Both hospitals offer rapid on-site diagnostic imaging (MRI, CT, ultrasound, digital X-ray), advanced laminar-flow ultra-clean operating theatres, dedicated joint replacement surgical teams, and private en-suite rooms.</p>
          </div>
          <div class="p-4 bg-slate-50 rounded-xl border border-slate-100 space-y-2">
            <h3 class="font-bold text-slate-900 text-sm">How much does a private self-funded consultation cost?</h3>
            <p class="text-xs text-slate-600 leading-relaxed">For patients self-funding their care without private medical insurance, Mr Shankar's outpatient consultation fees are transparent and capped: First Appointment (Initial Consultation) is &pound;250, and Follow-Up Appointment is &pound;200. If diagnostic investigations (such as weight-bearing X-rays or MRI) are indicated, or if surgical treatment is recommended, these are quoted transparently by the hospital (Spire Hartswood or Nuffield Health Brentwood) with no hidden fees.</p>
          </div>
          <div class="p-4 bg-slate-50 rounded-xl border border-slate-100 space-y-2">
            <h3 class="font-bold text-slate-900 text-sm">Will my private health insurance cover the cost of my treatment?</h3>
            <p class="text-xs text-slate-600 leading-relaxed">Often, yes—subject to the specific terms and excess of your policy. Mr Shankar is fee-assured and fully recognised by all major UK private medical insurance companies, including Bupa, AXA Health, Aviva, Vitality, WPA, Cigna, Healix, and Police Mutual. Please contact your insurer prior to your appointment to obtain pre-authorisation and confirm that Mr Shankar and your chosen hospital (Spire Hartswood or Nuffield Brentwood) are covered. Our practice team can assist with procedural codes and practical paperwork where needed.</p>
          </div>
        </div>
      </section>

      <section class="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-xs mb-10">
        <h2 class="text-xl font-bold text-slate-900 mb-4">Dedicated Patient Guides &amp; Hospital Pathways</h2>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
          <a href="/hip-replacement-recovery" class="p-3 bg-slate-50 hover:bg-[#EAF1F6] rounded-xl font-bold text-slate-800 hover:text-[#1B4965] border border-slate-200">Hip Replacement Recovery Guide &rarr;</a>
          <a href="/knee-replacement-recovery" class="p-3 bg-slate-50 hover:bg-[#EAF1F6] rounded-xl font-bold text-slate-800 hover:text-[#1B4965] border border-slate-200">Knee Replacement Recovery Guide &rarr;</a>
          <a href="/preparing-for-surgery" class="p-3 bg-slate-50 hover:bg-[#EAF1F6] rounded-xl font-bold text-slate-800 hover:text-[#1B4965] border border-slate-200">Preparing for Surgery &rarr;</a>
          <a href="/physio-protocols" class="p-3 bg-slate-50 hover:bg-[#EAF1F6] rounded-xl font-bold text-slate-800 hover:text-[#1B4965] border border-slate-200">Downloadable Physio Protocols &rarr;</a>
          <a href="/frequently-asked-questions" class="p-3 bg-slate-50 hover:bg-[#EAF1F6] rounded-xl font-bold text-slate-800 hover:text-[#1B4965] border border-slate-200">Frequently Asked Questions &rarr;</a>
          <a href="/nuffield-brentwood-hospital" class="p-3 bg-slate-50 hover:bg-[#EAF1F6] rounded-xl font-bold text-slate-800 hover:text-[#1B4965] border border-slate-200">Nuffield Health Brentwood &rarr;</a>
          <a href="/spire-hartswood-hospital" class="p-3 bg-slate-50 hover:bg-[#EAF1F6] rounded-xl font-bold text-slate-800 hover:text-[#1B4965] border border-slate-200">Spire Hartswood Hospital &rarr;</a>
          <a href="/contact" class="p-3 bg-slate-50 hover:bg-[#EAF1F6] rounded-xl font-bold text-[#1B4965] border border-slate-200">Contact Practice Secretary &rarr;</a>
        </div>
      </section>
      `
    )
  },

  // 17. Hip Replacement Recovery
  {
    path: 'hip-replacement-recovery',
    title: 'Hip Replacement Recovery Timeline & Guide | Mr Shivakumar Shankar',
    description: 'Hip replacement recovery guide by Mr Shivakumar Shankar, covering walking, physiotherapy, recovery milestones, driving and returning to everyday activities.',
    canonical: 'https://www.shivakumarshankar.co.uk/hip-replacement-recovery',
    customJsonLd: generateStandardPageJsonLd({
      canonical: 'https://www.shivakumarshankar.co.uk/hip-replacement-recovery',
      title: 'Hip Replacement Recovery Timeline & Guide | Mr Shivakumar Shankar',
      description: 'Hip replacement recovery guide by Mr Shivakumar Shankar, covering walking, physiotherapy, recovery milestones, driving and returning to everyday activities.',
      breadcrumbs: [
        { name: 'Patient Information', href: '/patient-information' },
        { name: 'Hip Replacement Recovery Guide', href: '/hip-replacement-recovery' }
      ],
      faqs: HIP_RECOVERY_FAQS
    }),
    bodyHtml: renderPageShell(
      'hip-replacement-recovery',
      'Recovery Pathway • Hip Arthroplasty',
      'Hip Replacement Recovery &amp; Rehabilitation Guide',
      'Comprehensive hip replacement recovery milestones, physiotherapy exercises, wound care guidance, walking progression, returning to driving, and return to work under Mr Shivakumar Shankar in London and Essex.',
      `
      <section class="mb-8 p-4 bg-[#FFFBEB] rounded-xl border border-[#FDE68A] text-xs text-amber-900 leading-relaxed">
        <strong>Important Clinical Notice:</strong> Recovery rates vary from person to person depending on general health, bone quality, muscular strength, and surgical approach. Always follow the explicit instructions and post-operative guidance given by your treating clinical and surgical team.
      </section>

      <section class="mb-10 bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-xs space-y-6">
        <h2 class="text-2xl font-black text-slate-900">Hip Replacement Recovery Milestones &amp; Practical Advice</h2>
        <p class="text-sm text-slate-600 leading-relaxed">
          Enhanced Recovery After Surgery (ERAS) protocols combine spinal anaesthesia, targeted local anaesthetic infiltration, and muscle-sparing surgical exposure so that most patients stand and walk with a physiotherapist on the day of their hip replacement. While individual progress depends on pre-operative fitness, bone quality, and whether surgery is primary or revision, the structured timeline below outlines typical post-operative milestones.
        </p>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div class="p-4 bg-slate-50 rounded-xl border border-slate-100 space-y-2">
            <h3 class="font-bold text-slate-900 text-sm text-[#1B4965]">Day 0 to Week 2</h3>
            <ul class="text-xs text-slate-600 space-y-1.5 leading-relaxed">
              <li>&bull; Same-day mobilisation with two crutches or a frame under physiotherapy supervision.</li>
              <li>&bull; Safe stair negotiation practice (up with the non-operated leg first, down with the crutches and operated leg first) prior to hospital discharge.</li>
              <li>&bull; Keep your waterproof surgical dressing undisturbed, clean, and dry; shower only as instructed by the ward team.</li>
              <li>&bull; Scheduled multimodal analgesia and venous thromboembolism (VTE) prophylaxis tablets or injections.</li>
            </ul>
          </div>
          <div class="p-4 bg-slate-50 rounded-xl border border-slate-100 space-y-2">
            <h3 class="font-bold text-slate-900 text-sm text-[#1B4965]">Weeks 2 to 6</h3>
            <ul class="text-xs text-slate-600 space-y-1.5 leading-relaxed">
              <li>&bull; Progressive transition from two crutches to a single walking stick held in the hand opposite the operated hip.</li>
              <li>&bull; Surgical wound check and clip or suture review by the outpatient nursing team at day 10 to 14.</li>
              <li>&bull; Gradual increase in outdoor walking on even pavements and targeted hip abductor (gluteus medius) strengthening.</li>
              <li>&bull; Sleeping comfortably on your back or on the non-operated side with a firm pillow placed between the knees.</li>
            </ul>
          </div>
          <div class="p-4 bg-slate-50 rounded-xl border border-slate-100 space-y-2">
            <h3 class="font-bold text-slate-900 text-sm text-[#1B4965]">Weeks 6 to 12+</h3>
            <ul class="text-xs text-slate-600 space-y-1.5 leading-relaxed">
              <li>&bull; Consultant clinical and radiological follow-up review at approximately 6 weeks post-operation.</li>
              <li>&bull; Return to driving (typically 4 to 6 weeks) once completely off strong opioid medication and able to perform a firm emergency stop.</li>
              <li>&bull; Return to desk-based work at 4 to 6 weeks, or physically demanding manual work at 8 to 12 weeks.</li>
              <li>&bull; Graduated resumption of low-impact activities including swimming (once the wound is fully sealed), static cycling, golf, and country walking.</li>
            </ul>
          </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
          <div class="p-5 bg-slate-50 rounded-xl border border-slate-100 space-y-2.5">
            <h3 class="font-bold text-slate-900 text-sm text-[#1B4965]">Core Daily Hip Physiotherapy Exercises</h3>
            <p class="text-xs text-slate-600 leading-relaxed">
              Consistent, gentle daily repetition (3 to 4 times per day) is more effective than infrequent strenuous workouts:
            </p>
            <ul class="text-xs text-slate-600 space-y-1.5 leading-relaxed">
              <li>&bull; <strong>Ankle Pumps &amp; Gluteal Squeezes:</strong> Hourly foot dorsiflexion/plantarflexion and buttock contractions in the first fortnight to stimulate venous return.</li>
              <li>&bull; <strong>Heel Slides &amp; Static Quadriceps:</strong> Controlled knee and hip flexion sliding the heel along the bed, followed by pressing the back of the knee flat for 5 seconds.</li>
              <li>&bull; <strong>Standing Hip Abduction &amp; Extension:</strong> Holding a sturdy kitchen worktop, gently lift the operated leg out to the side and backwards while keeping the trunk upright to eliminate any pre-operative limp.</li>
            </ul>
          </div>

          <div class="p-5 bg-slate-50 rounded-xl border border-slate-100 space-y-2.5">
            <h3 class="font-bold text-slate-900 text-sm text-[#1B4965]">Private Hospital Rehabilitation &amp; Follow-Up in Brentwood</h3>
            <p class="text-xs text-slate-600 leading-relaxed">
              Inpatient and outpatient physiotherapy, wound care clinics, and 6-week consultant follow-up appointments are coordinated directly at your treating hospital:
            </p>
            <ul class="text-xs text-slate-600 space-y-1.5 leading-relaxed">
              <li>&bull; <a href="/nuffield-brentwood-hospital" class="font-bold text-[#1B4965] hover:underline">Nuffield Health Brentwood Hospital (CM15 8EH)</a> — Dedicated inpatient and outpatient physiotherapy following <strong>MAKO robotic-assisted</strong>, minimally invasive, and conventional total hip replacement.</li>
              <li>&bull; <a href="/spire-hartswood-hospital" class="font-bold text-[#1B4965] hover:underline">Spire Hartswood Hospital, Brentwood (CM13 3LE)</a> — Specialist arthroplasty rehabilitation following <strong>conventional and computer-navigated</strong> total hip replacement (MAKO robotic surgery is not available at Spire Hartswood).</li>
              <li>&bull; <a href="/contact" class="font-bold text-[#1B4965] hover:underline">Contact Practice Secretary</a> — Reach Mr Shankar’s team for post-operative appointments, insurance authorisation, or clinical queries.</li>
            </ul>
          </div>
        </div>

        <div class="pt-4 border-t border-slate-100 space-y-4">
          <h3 class="text-lg font-black text-slate-900">Frequently Asked Questions: Hip Replacement Recovery</h3>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            ${HIP_RECOVERY_FAQS.map(faq => `
              <div class="p-4 bg-slate-50 rounded-xl border border-slate-100 space-y-1.5">
                <h4 class="font-bold text-slate-900 text-xs">${faq.question}</h4>
                <p class="text-xs text-slate-600 leading-relaxed">${faq.answer}</p>
              </div>
            `).join('')}
          </div>
        </div>

        <div class="pt-4 border-t border-slate-100 flex flex-wrap gap-3 text-xs">
          <span class="font-bold text-slate-700">Related Hip Procedures:</span>
          <a href="/hip-replacement" class="font-bold text-[#1B4965] hover:underline">Total Hip Replacement &rarr;</a>
          <a href="/robotic-hip-replacement" class="font-bold text-[#1B4965] hover:underline">MAKO Robotic Hip Replacement &rarr;</a>
          <a href="/minimally-invasive-hip-replacement" class="font-bold text-[#1B4965] hover:underline">Minimally Invasive Hip Surgery &rarr;</a>
          <a href="/revision-hip-replacement" class="font-bold text-[#1B4965] hover:underline">Revision Hip Replacement &rarr;</a>
        </div>
      </section>

      <section class="mb-10 bg-rose-50/70 p-6 sm:p-8 rounded-2xl border border-rose-200 shadow-xs space-y-3">
        <h3 class="text-lg font-black text-rose-950">When to Contact the Clinical Team Immediately</h3>
        <p class="text-xs text-rose-900 leading-relaxed">
          While serious complications are uncommon, you must contact the hospital ward, <a href="/contact" class="font-bold underline">Mr Shankar's secretary</a>, or emergency services immediately if you experience:
        </p>
        <ul class="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-rose-900">
          <li>&bull; Sudden, severe pain or swelling in the calf of either leg (potential DVT).</li>
          <li>&bull; Sudden breathlessness, shortness of breath, or sharp chest pain (potential PE).</li>
          <li>&bull; Spreading redness, heat, worsening wound leakage, foul discharge, or high fever (&gt;38&deg;C).</li>
          <li>&bull; Sudden inability to bear weight through the operated leg or acute joint dislocation.</li>
        </ul>
      </section>
      `
    )
  },

  // 18. Knee Replacement Recovery
  {
    path: 'knee-replacement-recovery',
    title: 'Knee Replacement Recovery Timeline & Guide | Mr Shivakumar Shankar',
    description: 'Knee replacement recovery guide by Mr Shivakumar Shankar, covering rehabilitation milestones, swelling, knee movement, physiotherapy and returning to daily activities.',
    canonical: 'https://www.shivakumarshankar.co.uk/knee-replacement-recovery',
    customJsonLd: generateStandardPageJsonLd({
      canonical: 'https://www.shivakumarshankar.co.uk/knee-replacement-recovery',
      title: 'Knee Replacement Recovery Timeline & Guide | Mr Shivakumar Shankar',
      description: 'Knee replacement recovery guide by Mr Shivakumar Shankar, covering rehabilitation milestones, swelling, knee movement, physiotherapy and returning to daily activities.',
      breadcrumbs: [
        { name: 'Patient Information', href: '/patient-information' },
        { name: 'Knee Replacement Recovery Guide', href: '/knee-replacement-recovery' }
      ],
      faqs: KNEE_RECOVERY_FAQS
    }),
    bodyHtml: renderPageShell(
      'knee-replacement-recovery',
      'Recovery Pathway • Knee Arthroplasty',
      'Knee Replacement Rehabilitation &amp; Recovery Guide',
      'Detailed knee replacement rehabilitation pathway covering knee extension (0°), flexion milestones, swelling control, icing protocols, stair negotiation, and return to daily activities under Mr Shivakumar Shankar in London and Essex.',
      `
      <section class="mb-8 p-4 bg-[#FFFBEB] rounded-xl border border-[#FDE68A] text-xs text-amber-900 leading-relaxed">
        <strong>Important Clinical Notice:</strong> Recovery rates vary from person to person depending on general health, bone quality, muscular strength, and surgical approach. Always follow the explicit instructions and post-operative guidance given by your treating clinical and surgical team.
      </section>

      <section class="mb-10 bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-xs space-y-6">
        <h2 class="text-2xl font-black text-slate-900">Knee Replacement Rehabilitation &amp; Mobility Focus</h2>
        <p class="text-sm text-slate-600 leading-relaxed">
          Successful recovery after total or partial knee replacement relies on active patient participation in daily physiotherapy, disciplined swelling control, and progressive range-of-motion exercises. Unlike the hip, the knee joint requires dedicated daily work to prevent scar tissue stiffness and restore both full straightening (extension) and smooth bending (flexion).
        </p>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div class="p-4 bg-slate-50 rounded-xl border border-slate-100 space-y-2">
            <h3 class="font-bold text-slate-900 text-sm text-[#1B4965]">Restoring Extension (0&deg;)</h3>
            <p class="text-xs text-slate-600 leading-relaxed">
              Straightening the knee completely (0 degrees) is the critical early objective for an efficient, limp-free walking gait. Practise pressing the back of the knee firmly down into the mattress and resting your heel on a rolled towel with nothing supporting the back of the knee.
            </p>
          </div>
          <div class="p-4 bg-slate-50 rounded-xl border border-slate-100 space-y-2">
            <h3 class="font-bold text-slate-900 text-sm text-[#1B4965]">Swelling &amp; Ice Management</h3>
            <p class="text-xs text-slate-600 leading-relaxed">
              Post-operative swelling and mild warmth around the knee are normal physiological responses for 3 to 6 months. Regular cryotherapy (ice packs wrapped in a damp towel for 15–20 minutes, 4 times daily) and high leg elevation after exercise control joint effusion.
            </p>
          </div>
          <div class="p-4 bg-slate-50 rounded-xl border border-slate-100 space-y-2">
            <h3 class="font-bold text-slate-900 text-sm text-[#1B4965]">Achieving Flexion (90&deg; to 115&deg;+)</h3>
            <p class="text-xs text-slate-600 leading-relaxed">
              Aim for 90 degrees of knee bend before or shortly after week 2, progressing towards 110–120+ degrees over weeks 6 to 12. Seated heel slides and gentle upright stationary cycling (once flexion reaches ~95&deg;) safely build flexion and quadriceps endurance.
            </p>
          </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
          <div class="p-4 bg-slate-50 rounded-xl border border-slate-100 space-y-2">
            <h3 class="font-bold text-slate-900 text-sm text-[#1B4965]">Day 0 to Week 2</h3>
            <ul class="text-xs text-slate-600 space-y-1.5 leading-relaxed">
              <li>&bull; Same-day weight-bearing with crutches under physiotherapy guidance after spinal and adductor canal block analgesia.</li>
              <li>&bull; Regular scheduled pain relief taken 30 minutes before exercise sessions to permit comfortable knee bending.</li>
              <li>&bull; Wound clip or suture inspection at day 12 to 14; keep waterproof dressing dry until healed.</li>
            </ul>
          </div>
          <div class="p-4 bg-slate-50 rounded-xl border border-slate-100 space-y-2">
            <h3 class="font-bold text-slate-900 text-sm text-[#1B4965]">Weeks 2 to 6</h3>
            <ul class="text-xs text-slate-600 space-y-1.5 leading-relaxed">
              <li>&bull; Progression from two crutches to one walking stick indoors and outdoors as quadriceps control improves.</li>
              <li>&bull; Outpatient physiotherapy focusing on patellar mobility, step-ups, balance, and stationary bike revolutions.</li>
              <li>&bull; Return to driving around 4 to 6 weeks (or 2 to 4 weeks after partial knee replacement) once emergency braking is brisk and pain-free.</li>
            </ul>
          </div>
          <div class="p-4 bg-slate-50 rounded-xl border border-slate-100 space-y-2">
            <h3 class="font-bold text-slate-900 text-sm text-[#1B4965]">Weeks 6 to 12 &amp; Beyond</h3>
            <ul class="text-xs text-slate-600 space-y-1.5 leading-relaxed">
              <li>&bull; 6-week outpatient clinical and X-ray review with Mr Shankar.</li>
              <li>&bull; Return to sedentary work at 4 to 6 weeks; active or manual roles at 8 to 12 weeks.</li>
              <li>&bull; Continued soft-tissue remodelling, strength gains, and fading of residual warmth for up to 9 to 12 months.</li>
            </ul>
          </div>
        </div>

        <div class="p-5 bg-slate-50 rounded-xl border border-slate-100 space-y-2.5">
          <h3 class="font-bold text-slate-900 text-sm text-[#1B4965]">Private Hospital Knee Rehabilitation &amp; Follow-Up Locations</h3>
          <p class="text-xs text-slate-600 leading-relaxed">
            Your post-operative physiotherapy, wound review, and consultant follow-up are delivered across Mr Shankar’s two Brentwood private hospital centres:
          </p>
          <ul class="text-xs text-slate-600 space-y-1.5 leading-relaxed">
            <li>&bull; <a href="/nuffield-brentwood-hospital" class="font-bold text-[#1B4965] hover:underline">Nuffield Health Brentwood Hospital (CM15 8EH)</a> — Specialist inpatient and outpatient physiotherapy gym supporting patients after <strong>MAKO robotic-assisted total and partial knee replacement</strong> as well as conventional knee surgery.</li>
            <li>&bull; <a href="/spire-hartswood-hospital" class="font-bold text-[#1B4965] hover:underline">Spire Hartswood Hospital, Brentwood (CM13 3LE)</a> — Dedicated orthopaedic rehabilitation following <strong>conventional and computer-navigated total and partial knee replacement</strong> and day-case knee arthroscopy (MAKO robotic surgery is not available at Spire Hartswood).</li>
            <li>&bull; <a href="/contact" class="font-bold text-[#1B4965] hover:underline">Contact Practice Secretary</a> — Arrange a post-operative review, physiotherapy referral, or private knee consultation.</li>
          </ul>
        </div>

        <div class="pt-4 border-t border-slate-100 space-y-4">
          <h3 class="text-lg font-black text-slate-900">Frequently Asked Questions: Knee Replacement Recovery</h3>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            ${KNEE_RECOVERY_FAQS.map(faq => `
              <div class="p-4 bg-slate-50 rounded-xl border border-slate-100 space-y-1.5">
                <h4 class="font-bold text-slate-900 text-xs">${faq.question}</h4>
                <p class="text-xs text-slate-600 leading-relaxed">${faq.answer}</p>
              </div>
            `).join('')}
          </div>
        </div>

        <div class="pt-4 border-t border-slate-100 flex flex-wrap gap-3 text-xs">
          <span class="font-bold text-slate-700">Related Knee Procedures:</span>
          <a href="/knee-replacement" class="font-bold text-[#1B4965] hover:underline">Total Knee Replacement &rarr;</a>
          <a href="/robotic-knee-replacement" class="font-bold text-[#1B4965] hover:underline">MAKO Robotic Knee Replacement &rarr;</a>
          <a href="/partial-knee-replacement" class="font-bold text-[#1B4965] hover:underline">Partial Knee Replacement &rarr;</a>
          <a href="/computer-assisted-knee-replacement" class="font-bold text-[#1B4965] hover:underline">Computer-Navigated Knee Surgery &rarr;</a>
          <a href="/knee-arthroscopy" class="font-bold text-[#1B4965] hover:underline">Knee Arthroscopy &rarr;</a>
        </div>
      </section>

      <section class="mb-10 bg-rose-50/70 p-6 sm:p-8 rounded-2xl border border-rose-200 shadow-xs space-y-3">
        <h3 class="text-lg font-black text-rose-950">When to Contact the Clinical Team Immediately</h3>
        <p class="text-xs text-rose-900 leading-relaxed">
          While serious complications are uncommon, you must contact the hospital ward, <a href="/contact" class="font-bold underline">Mr Shankar's secretary</a>, or emergency services immediately if you experience:
        </p>
        <ul class="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-rose-900">
          <li>&bull; Sudden, severe pain or swelling in the calf of either leg (potential DVT).</li>
          <li>&bull; Sudden breathlessness, shortness of breath, or sharp chest pain (potential PE).</li>
          <li>&bull; Spreading redness, heat, worsening wound leakage, foul discharge, or high fever (&gt;38&deg;C).</li>
          <li>&bull; Sudden inability to bear weight through the operated leg.</li>
        </ul>
      </section>
      `
    )
  },

  // 19. Preparing for Surgery
  {
    path: 'preparing-for-surgery',
    title: 'Preparing for Joint Surgery | Pre-Assessment Checklist & Advice',
    description: 'Practical guidance on preparing for hip or knee surgery, pre-assessment clinic, medication management, and home preparation.',
    canonical: 'https://www.shivakumarshankar.co.uk/preparing-for-surgery',
    customJsonLd: generateStandardPageJsonLd({
      canonical: 'https://www.shivakumarshankar.co.uk/preparing-for-surgery',
      title: 'Preparing for Joint Surgery | Pre-Assessment Checklist & Advice',
      description: 'Practical guidance on preparing for hip or knee surgery, pre-assessment clinic, medication management, and home preparation.',
      breadcrumbs: [
        { name: 'Patient Information', href: '/patient-information' },
        { name: 'Preparing for Surgery', href: '/preparing-for-surgery' }
      ],
      faqs: []
    }),
    bodyHtml: renderPageShell(
      'preparing-for-surgery',
      'Pre-Operative Preparation',
      'Preparing for Joint Replacement Surgery',
      'Everything you need to know before coming to hospital: pre-assessment medical checks, medication management, home environment preparation, hospital packing list, and smoking cessation.',
      `
      <section class="mb-8 p-4 bg-[#FFFBEB] rounded-xl border border-[#FDE68A] text-xs text-amber-900 leading-relaxed">
        <strong>Important Clinical Notice:</strong> Recovery rates vary from person to person depending on general health, bone quality, muscular strength, and surgical approach. Always follow the explicit instructions and post-operative guidance given by your treating clinical and surgical team.
      </section>

      <nav aria-label="Patient Information Hub Sections" class="mb-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
        <a href="/hip-replacement-recovery" class="p-3.5 rounded-xl border text-center text-xs font-bold bg-white hover:bg-slate-50 text-slate-800 border-slate-200">Hip Recovery</a>
        <a href="/knee-replacement-recovery" class="p-3.5 rounded-xl border text-center text-xs font-bold bg-white hover:bg-slate-50 text-slate-800 border-slate-200">Knee Recovery</a>
        <a href="/preparing-for-surgery" class="p-3.5 rounded-xl border text-center text-xs font-bold bg-[#1B4965] text-white border-[#1B4965] shadow-xs">Preparing for Surgery</a>
        <a href="/frequently-asked-questions" class="p-3.5 rounded-xl border text-center text-xs font-bold bg-white hover:bg-slate-50 text-slate-800 border-slate-200">Patient FAQs</a>
        <a href="/physio-protocols" class="p-3.5 rounded-xl border text-center text-xs font-bold bg-white hover:bg-slate-50 text-slate-800 border-slate-200 col-span-2 sm:col-span-1">Physio Protocols</a>
      </nav>

      <section class="mb-10 bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-xs space-y-6">
        <h2 class="text-2xl font-black text-slate-900">Preparing for Joint Replacement: Checklist &amp; Advice</h2>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div class="p-5 bg-slate-50 rounded-xl border border-slate-100 space-y-3">
            <h3 class="font-bold text-slate-900 text-sm">What to Prepare at Home</h3>
            <ul class="text-xs text-slate-600 space-y-1.5 leading-relaxed">
              <li>&bull; Remove loose rugs, cables, and trip hazards from main walkways.</li>
              <li>&bull; Arrange non-slip mats in the bathroom and consider a stable shower stool.</li>
              <li>&bull; Stock up on easy-to-prepare meals and store essentials at waist height.</li>
              <li>&bull; Ensure a stable chair with arms and firm cushion is available.</li>
            </ul>
          </div>
          <div class="p-5 bg-slate-50 rounded-xl border border-slate-100 space-y-3">
            <h3 class="font-bold text-slate-900 text-sm">What to Bring to Hospital</h3>
            <ul class="text-xs text-slate-600 space-y-1.5 leading-relaxed">
              <li>&bull; All current medications in their original labelled pharmacy boxes.</li>
              <li>&bull; Supportive, flat walking shoes or slippers with firm non-slip rubber soles.</li>
              <li>&bull; Loose, comfortable day clothes that easily accommodate joint dressings.</li>
              <li>&bull; Personal toiletries, phone, and long charging lead.</li>
            </ul>
          </div>
        </div>
      </section>

      <section class="mb-10 bg-rose-50/70 p-6 sm:p-8 rounded-2xl border border-rose-200 shadow-xs space-y-4">
        <h3 class="text-lg font-black text-rose-950">When to Contact the Clinical Team Immediately</h3>
        <p class="text-xs text-rose-900 leading-relaxed">
          While serious complications are uncommon, you must contact the hospital ward, Mr Shankar's secretary, or emergency services immediately if you experience:
        </p>
        <ul class="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-rose-900">
          <li>&bull; Sudden, severe pain or swelling in the calf of either leg (potential DVT).</li>
          <li>&bull; Sudden breathlessness, shortness of breath, or sharp chest pain (potential PE).</li>
          <li>&bull; Spreading redness, heat, worsening wound leakage, foul discharge, or high fever (&gt;38&deg;C).</li>
          <li>&bull; Sudden inability to bear weight through the operated leg or acute joint dislocation.</li>
        </ul>
      </section>

      <section class="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-xs mb-10 space-y-3">
        <h2 class="text-xl font-bold text-slate-900">Hospital Pre-Admission Support in Brentwood</h2>
        <p class="text-xs sm:text-sm text-slate-700 leading-relaxed">
          Pre-operative nursing and anaesthetic assessments take place at <a href="/nuffield-brentwood-hospital" class="font-bold text-[#1B4965] hover:underline">Nuffield Health Brentwood Hospital</a> and <a href="/spire-hartswood-hospital" class="font-bold text-[#1B4965] hover:underline">Spire Hartswood Hospital</a>. If you have questions about your admission date or current medications, please <a href="/contact" class="font-bold text-[#1B4965] hover:underline">contact Mr Shankar’s medical secretary</a>.
        </p>
      </section>
      `
    )
  },

  // 20. Frequently Asked Questions
  {
    path: 'frequently-asked-questions',
    title: 'Orthopaedic FAQs | Hip & Knee Surgery Questions Answered',
    description: 'Answers to frequent patient questions on private health insurance, consultation fees, surgical recovery, anaesthesia, and implant durability.',
    canonical: 'https://www.shivakumarshankar.co.uk/frequently-asked-questions',
    customJsonLd: generateStandardPageJsonLd({
      canonical: 'https://www.shivakumarshankar.co.uk/frequently-asked-questions',
      title: 'Orthopaedic FAQs | Hip & Knee Surgery Questions Answered',
      description: 'Answers to frequent patient questions on private health insurance, consultation fees, surgical recovery, anaesthesia, and implant durability.',
      breadcrumbs: [
        { name: 'Patient Information', href: '/patient-information' },
        { name: 'Frequently Asked Questions', href: '/frequently-asked-questions' }
      ],
      faqs: HOMEPAGE_AND_HUB_FAQS
    }),
    bodyHtml: renderPageShell(
      'frequently-asked-questions',
      'Patient Questions',
      'Frequently Asked Questions (FAQs)',
      'Clear, expert answers to common questions regarding private consultations, fees, health insurance, surgical planning, hospital stays, and aftercare under Mr Shivakumar Shankar.',
      `
      <section class="mb-8 p-4 bg-[#FFFBEB] rounded-xl border border-[#FDE68A] text-xs text-amber-900 leading-relaxed">
        <strong>Important Clinical Notice:</strong> Recovery rates vary from person to person depending on general health, bone quality, muscular strength, and surgical approach. Always follow the explicit instructions and post-operative guidance given by your treating clinical and surgical team.
      </section>

      <nav aria-label="Patient Information Hub Sections" class="mb-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
        <a href="/hip-replacement-recovery" class="p-3.5 rounded-xl border text-center text-xs font-bold bg-white hover:bg-slate-50 text-slate-800 border-slate-200">Hip Recovery</a>
        <a href="/knee-replacement-recovery" class="p-3.5 rounded-xl border text-center text-xs font-bold bg-white hover:bg-slate-50 text-slate-800 border-slate-200">Knee Recovery</a>
        <a href="/preparing-for-surgery" class="p-3.5 rounded-xl border text-center text-xs font-bold bg-white hover:bg-slate-50 text-slate-800 border-slate-200">Preparing for Surgery</a>
        <a href="/frequently-asked-questions" class="p-3.5 rounded-xl border text-center text-xs font-bold bg-[#1B4965] text-white border-[#1B4965] shadow-xs">Patient FAQs</a>
        <a href="/physio-protocols" class="p-3.5 rounded-xl border text-center text-xs font-bold bg-white hover:bg-slate-50 text-slate-800 border-slate-200 col-span-2 sm:col-span-1">Physio Protocols</a>
      </nav>

      <section class="mb-10 bg-rose-50/70 p-6 sm:p-8 rounded-2xl border border-rose-200 shadow-xs space-y-4">
        <h3 class="text-lg font-black text-rose-950">When to Contact the Clinical Team Immediately</h3>
        <p class="text-xs text-rose-900 leading-relaxed">
          While serious complications are uncommon, you must contact the hospital ward, Mr Shankar's secretary, or emergency services immediately if you experience:
        </p>
        <ul class="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-rose-900">
          <li>&bull; Sudden, severe pain or swelling in the calf of either leg (potential DVT).</li>
          <li>&bull; Sudden breathlessness, shortness of breath, or sharp chest pain (potential PE).</li>
          <li>&bull; Spreading redness, heat, worsening wound leakage, foul discharge, or high fever (&gt;38&deg;C).</li>
          <li>&bull; Sudden inability to bear weight through the operated leg or acute joint dislocation.</li>
        </ul>
      </section>

      <section class="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-xs mb-10 space-y-6">
        <h2 class="text-2xl font-black text-slate-900">Patient FAQs</h2>
        <div class="space-y-4">
          <div class="p-4 bg-slate-50 rounded-xl border border-slate-100 space-y-2">
            <h3 class="font-bold text-slate-900 text-sm">Why should I consider private treatment?</h3>
            <p class="text-xs text-slate-600 leading-relaxed">Private appointments and treatment can usually be arranged with minimal delay at Spire Hartswood Hospital or Nuffield Health Brentwood Hospital. The consultant you choose—Mr Shankar—personally oversees every stage of your clinical pathway, including clinical assessment, detailed review of investigations (weight-bearing X-rays, MRI, CT), performing the surgery itself, and conducting all follow-up care. Where inpatient hospital care is required, private hospitals provide comfortable, en-suite private rooms with dedicated nursing and dedicated post-operative physiotherapy.</p>
          </div>
          <div class="p-4 bg-slate-50 rounded-xl border border-slate-100 space-y-2">
            <h3 class="font-bold text-slate-900 text-sm">What happens at my first visit?</h3>
            <p class="text-xs text-slate-600 leading-relaxed">During your initial consultation, Mr Shankar will take a full medical history, discuss your joint symptoms, mobility limitations, and lifestyle expectations, and perform a thorough clinical examination of your hip or knee. If imaging is required, weight-bearing digital X-rays can be arranged on the day of your consultation at the hospital; if an MRI scan is indicated, it might take place on the same day or be scheduled for another day depending on scanner availability and insurance authorisation. Mr Shankar will discuss your diagnosis in clear terms, outline both non-surgical and surgical options, and provide personalised recommendations with follow-up arranged as needed.</p>
          </div>
          <div class="p-4 bg-slate-50 rounded-xl border border-slate-100 space-y-2">
            <h3 class="font-bold text-slate-900 text-sm">Do I need a GP referral to book a private consultation?</h3>
            <p class="text-xs text-slate-600 leading-relaxed">If you have private medical insurance, most insurance policies require a GP referral letter prior to authorising your consultation. However, if you are self-funding your treatment, a GP referral is welcomed but not strictly essential—you can book directly with Mr Shankar's secretary. In all cases, Mr Shankar keeps your GP informed of all findings, investigations, and treatment plans with your consent.</p>
          </div>
          <div class="p-4 bg-slate-50 rounded-xl border border-slate-100 space-y-2">
            <h3 class="font-bold text-slate-900 text-sm">Where does Mr Shankar hold his private consultations and operating lists?</h3>
            <p class="text-xs text-slate-600 leading-relaxed">Mr Shankar conducts private consultations and surgery at Spire Hartswood Hospital and Nuffield Health Brentwood Hospital in Brentwood, Essex. Both hospitals offer rapid on-site diagnostic imaging (MRI, CT, ultrasound, digital X-ray), advanced laminar-flow ultra-clean operating theatres, dedicated joint replacement surgical teams, and private en-suite rooms.</p>
          </div>
          <div class="p-4 bg-slate-50 rounded-xl border border-slate-100 space-y-2">
            <h3 class="font-bold text-slate-900 text-sm">How much does a private self-funded consultation cost?</h3>
            <p class="text-xs text-slate-600 leading-relaxed">For patients self-funding their care without private medical insurance, Mr Shankar's outpatient consultation fees are transparent and capped: First Appointment (Initial Consultation) is &pound;250, and Follow-Up Appointment is &pound;200. If diagnostic investigations (such as weight-bearing X-rays or MRI) are indicated, or if surgical treatment is recommended, these are quoted transparently by the hospital (Spire Hartswood or Nuffield Health Brentwood) with no hidden fees.</p>
          </div>
          <div class="p-4 bg-slate-50 rounded-xl border border-slate-100 space-y-2">
            <h3 class="font-bold text-slate-900 text-sm">Will my private health insurance cover the cost of my treatment?</h3>
            <p class="text-xs text-slate-600 leading-relaxed">Often, yes—subject to the specific terms and excess of your policy. Mr Shankar is fee-assured and fully recognised by all major UK private medical insurance companies, including Bupa, AXA Health, Aviva, Vitality, WPA, Cigna, Healix, and Police Mutual. Please contact your insurer prior to your appointment to obtain pre-authorisation and confirm that Mr Shankar and your chosen hospital (Spire Hartswood or Nuffield Brentwood) are covered. Our practice team can assist with procedural codes and practical paperwork where needed.</p>
          </div>
          <div class="p-4 bg-slate-50 rounded-xl border border-slate-100 space-y-2">
            <h3 class="font-bold text-slate-900 text-sm">I do not have private medical insurance but would like private care (Self-funding options)?</h3>
            <p class="text-xs text-slate-600 leading-relaxed">Self-funded appointments and treatments are warmly welcomed. Outpatient consultations are fixed at &pound;250 for your first visit and &pound;200 for follow-up appointments. For surgical procedures—such as conventional and computer-navigated joint replacement at Spire Hartswood, or MAKO robotic-assisted joint replacement at Nuffield Brentwood, as well as partial knee replacement and knee arthroscopy—both hospitals provide transparent 'fixed-price packages'. These packages bundle the consultant surgeon fee, anaesthetist fee, hospital stay, implants, drugs, standard aftercare, and follow-up with no unexpected surprises. Both hospitals also offer flexible finance options to spread hospital charges over time (subject to status).</p>
          </div>
          <div class="p-4 bg-slate-50 rounded-xl border border-slate-100 space-y-2">
            <h3 class="font-bold text-slate-900 text-sm">How is my surgery planned?</h3>
            <p class="text-xs text-slate-600 leading-relaxed">After consultation and review of your diagnostic imaging, Mr Shankar will discuss all management options, from physiotherapy and targeted joint injections to surgical repair or replacement. If surgery is agreed, a convenient date is arranged with the hospital. A pre-operative assessment is completed by the hospital nursing and anaesthetic team to ensure medical readiness, check routine bloods, and review your health history. If robotic-assisted surgery is chosen, specialised 3D CT modelling is obtained prior to surgery to map your individual anatomy. You will also meet your consultant anaesthetist on the day of surgery.</p>
          </div>
          <div class="p-4 bg-slate-50 rounded-xl border border-slate-100 space-y-2">
            <h3 class="font-bold text-slate-900 text-sm">Who actually performs the surgery?</h3>
            <p class="text-xs text-slate-600 leading-relaxed">Your surgery is performed personally by your treating consultant, Mr Shivakumar Shankar, supported by an experienced hospital surgical team and consultant anaesthetist. In private care, your operation is never delegated to junior surgical trainees; Mr Shankar carries out the procedure himself and visits you on the ward to review your immediate progress.</p>
          </div>
          <div class="p-4 bg-slate-50 rounded-xl border border-slate-100 space-y-2">
            <h3 class="font-bold text-slate-900 text-sm">What shall I bring into hospital on the day of admission?</h3>
            <p class="text-xs text-slate-600 leading-relaxed">Please bring your current medications (in their original labelled pharmacy boxes, including inhalers and eye drops), comfortable nightwear, loose-fitting clothing that is easy to put on over dressings, toiletries, and supportive flat shoes or slippers with good non-slip rubber grip for walking practice. You may bring a mobile phone, tablet, and charger. Please avoid bringing valuable jewellery or large sums of cash. The hospital provides all essential towels, bedding, crutches, and mobility aids.</p>
          </div>
          <div class="p-4 bg-slate-50 rounded-xl border border-slate-100 space-y-2">
            <h3 class="font-bold text-slate-900 text-sm">Will I have scars after surgery?</h3>
            <p class="text-xs text-slate-600 leading-relaxed">Joint replacement and keyhole surgery do require skin incisions, but Mr Shankar utilises refined minimally invasive and muscle-sparing approaches designed to keep surgical incisions as neat and small as safely possible. Wounds are meticulously closed using subcuticular (under-the-skin) dissolvable sutures and modern surgical adhesives where appropriate, avoiding external clips or stitches that need painful removal. Waterproof dressings protect the incision while showering, and clear advice on wound care, scar massage, and healing is provided before discharge.</p>
          </div>
          <div class="p-4 bg-slate-50 rounded-xl border border-slate-100 space-y-2">
            <h3 class="font-bold text-slate-900 text-sm">What are the risks of surgery?</h3>
            <p class="text-xs text-slate-600 leading-relaxed">All surgical procedures carry potential risks, which Mr Shankar discusses thoroughly and candidly with you as part of informed consent. While modern joint replacement and arthroscopy are among the most successful, life-transforming operations in modern medicine, potential risks include infection, blood clots (deep vein thrombosis / pulmonary embolism), nerve or blood vessel injury, stiffness, bleeding, or component loosening over the longer term. Serious complications are uncommon, and rigorous protocols—including ultra-clean laminar airflow theatres, antibiotic prophylaxis, mechanical calf pumps, and chemical blood-thinners—are routinely implemented to minimise risk.</p>
          </div>
          <div class="p-4 bg-slate-50 rounded-xl border border-slate-100 space-y-2">
            <h3 class="font-bold text-slate-900 text-sm">What happens after surgery and during hospital recovery?</h3>
            <p class="text-xs text-slate-600 leading-relaxed">Immediately after your procedure, you will be cared for in the recovery suite before returning to your private room. Under modern Enhanced Recovery After Surgery (ERAS) protocols, early mobilisation is encouraged: our dedicated orthopaedic physiotherapist will help you stand and take your first steps—often on the day of surgery or early the following morning. You will be given clear written aftercare instructions, pain relief medication, and home exercise plans before discharge. If you have any questions after returning home, 24/7 ward telephone support is available directly from the hospital, alongside ongoing support from Mr Shankar's secretary.</p>
          </div>
          <div class="p-4 bg-slate-50 rounded-xl border border-slate-100 space-y-2">
            <h3 class="font-bold text-slate-900 text-sm">How much time do I need off work and driving?</h3>
            <p class="text-xs text-slate-600 leading-relaxed">Recovery timelines depend on your procedure and the physical nature of your occupation. For keyhole knee arthroscopy, patients in sedentary desk roles often return within 1 to 2 weeks. For hip or knee replacement, patients with desk-based or remote work frequently resume within 4 to 6 weeks, whereas those in physically demanding or manual jobs may require 8 to 12 weeks. Return to driving typically occurs around 4 to 6 weeks for joint replacement, once you have discontinued strong pain medications and can perform an emergency brake safely. Mr Shankar will provide tailored advice and medical fit certificates.</p>
          </div>
          <div class="p-4 bg-slate-50 rounded-xl border border-slate-100 space-y-2">
            <h3 class="font-bold text-slate-900 text-sm">How does smoking or vaping affect the operation and healing?</h3>
            <p class="text-xs text-slate-600 leading-relaxed">Smoking and nicotine (including e-cigarettes and nicotine patches) reduce blood flow, impair tissue oxygenation, slow wound healing, and significantly increase the risk of chest infections and deep wound complications. In joint replacement, nicotine also impairs the biological bonding of bone to the implant surface. Stopping smoking as early as possible prior to surgery—and remaining smoke-free during the healing phase—greatly reduces anaesthetic and surgical risks and improves long-term outcomes. Mr Shankar can advise on support and cessation resources.</p>
          </div>
          <div class="p-4 bg-slate-50 rounded-xl border border-slate-100 space-y-2">
            <h3 class="font-bold text-slate-900 text-sm">What is the difference between robotic-assisted surgery and conventional joint replacement?</h3>
            <p class="text-xs text-slate-600 leading-relaxed">Robotic technology does not replace the surgeon; rather, it serves as a precision navigational instrument guided by Mr Shankar. It uses pre-operative 3D CT modelling and intra-operative sensory mapping to support precise execution of the planned implant position, balance soft tissues throughout full movement, and preserve bone.</p>
          </div>
          <div class="p-4 bg-slate-50 rounded-xl border border-slate-100 space-y-2">
            <h3 class="font-bold text-slate-900 text-sm">Why was Mr Shankar's robotic hip surgery recognised as a regional first?</h3>
            <p class="text-xs text-slate-600 leading-relaxed">Mr Shankar was the first orthopaedic surgeon in the Essex and North East London region to perform computer-assisted and robotic total hip replacement. His international fellowship training at the Golden Jubilee National Hospital in Glasgow and European centres gave him dedicated expertise in computer navigation and robotic arthroplasty.</p>
          </div>
          <div class="p-4 bg-slate-50 rounded-xl border border-slate-100 space-y-2">
            <h3 class="font-bold text-slate-900 text-sm">What are the advantages of minimally invasive and muscle-sparing hip surgery?</h3>
            <p class="text-xs text-slate-600 leading-relaxed">Approaches like the Direct Anterior Approach (which Mr Shankar refined in Germany) and the Rottinger muscle-sparing approach (France) access the hip joint by working between natural muscular planes rather than detaching or cutting major muscles. This results in less soft tissue trauma, lower blood loss, reduced post-operative pain, greater joint stability, and quicker return to unassisted walking.</p>
          </div>
          <div class="p-4 bg-slate-50 rounded-xl border border-slate-100 space-y-2">
            <h3 class="font-bold text-slate-900 text-sm">How do I know if I need a Total Knee Replacement or a Partial Knee Replacement?</h3>
            <p class="text-xs text-slate-600 leading-relaxed">If arthritis is confined strictly to one compartment of your knee (such as the medial inside or patellofemoral kneecap) and your cruciate ligaments are healthy, you may be an excellent candidate for a partial (unicompartmental) knee replacement. If multiple compartments are arthritic, a total knee replacement provides the most reliable and durable pain relief. Mr Shankar conducts careful clinical examination and specialised weight-bearing imaging to recommend the ideal solution.</p>
          </div>
          ${HOMEPAGE_AND_HUB_FAQS.map(faq => `
            <div class="p-4 bg-slate-50 rounded-xl border border-slate-100 space-y-2">
              <h3 class="font-bold text-slate-900 text-sm">${faq.question}</h3>
              <p class="text-xs text-slate-600 leading-relaxed">${faq.answer}</p>
            </div>
          `).join('')}
        </div>
        <div class="pt-4 border-t border-slate-100 flex flex-wrap gap-3 text-xs">
          <a href="/nuffield-brentwood-hospital" class="font-bold text-[#1B4965] hover:underline">Nuffield Health Brentwood Hospital &rarr;</a>
          <a href="/spire-hartswood-hospital" class="font-bold text-[#1B4965] hover:underline">Spire Hartswood Hospital &rarr;</a>
          <a href="/contact" class="font-bold text-[#1B4965] hover:underline">Contact Practice Secretary &rarr;</a>
        </div>
      </section>
      `
    )
  },

  // 21. Physiotherapy Protocols
  {
    path: 'physio-protocols',
    title: 'Physiotherapy Protocols & PDFs | Mr Shivakumar Shankar',
    description: 'Downloadable clinical rehabilitation protocols and exercise guidelines for total hip, total knee, partial knee, and arthroscopy patients.',
    canonical: 'https://www.shivakumarshankar.co.uk/physio-protocols',
    customJsonLd: generateStandardPageJsonLd({
      canonical: 'https://www.shivakumarshankar.co.uk/physio-protocols',
      title: 'Physiotherapy Protocols & PDFs | Mr Shivakumar Shankar',
      description: 'Downloadable clinical rehabilitation protocols and exercise guidelines for total hip, total knee, partial knee, and arthroscopy patients.',
      breadcrumbs: [
        { name: 'Patient Information', href: '/patient-information' },
        { name: 'Physiotherapy Protocols', href: '/physio-protocols' }
      ],
      faqs: []
    }),
    bodyHtml: renderPageShell(
      'physio-protocols',
      'Physiotherapy &amp; Rehabilitation',
      'Physiotherapy Protocols &amp; Rehabilitation Guides',
      'Structured clinical physiotherapy pathways and downloadable patient PDF protocols for hip replacement, total knee replacement, partial knee replacement, and knee arthroscopy.',
      `
      <section class="mb-8 p-4 bg-[#FFFBEB] rounded-xl border border-[#FDE68A] text-xs text-amber-900 leading-relaxed">
        <strong>Important Clinical Notice:</strong> Recovery rates vary from person to person depending on general health, bone quality, muscular strength, and surgical approach. Always follow the explicit instructions and post-operative guidance given by your treating clinical and surgical team.
      </section>

      <nav aria-label="Patient Information Hub Sections" class="mb-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
        <a href="/hip-replacement-recovery" class="p-3.5 rounded-xl border text-center text-xs font-bold bg-white hover:bg-slate-50 text-slate-800 border-slate-200">Hip Recovery</a>
        <a href="/knee-replacement-recovery" class="p-3.5 rounded-xl border text-center text-xs font-bold bg-white hover:bg-slate-50 text-slate-800 border-slate-200">Knee Recovery</a>
        <a href="/preparing-for-surgery" class="p-3.5 rounded-xl border text-center text-xs font-bold bg-white hover:bg-slate-50 text-slate-800 border-slate-200">Preparing for Surgery</a>
        <a href="/frequently-asked-questions" class="p-3.5 rounded-xl border text-center text-xs font-bold bg-white hover:bg-slate-50 text-slate-800 border-slate-200">Patient FAQs</a>
        <a href="/physio-protocols" class="p-3.5 rounded-xl border text-center text-xs font-bold bg-[#1B4965] text-white border-[#1B4965] shadow-xs col-span-2 sm:col-span-1">Physio Protocols</a>
      </nav>

      <section class="mb-10 bg-rose-50/70 p-6 sm:p-8 rounded-2xl border border-rose-200 shadow-xs space-y-4">
        <h3 class="text-lg font-black text-rose-950">When to Contact the Clinical Team Immediately</h3>
        <p class="text-xs text-rose-900 leading-relaxed">
          While serious complications are uncommon, you must contact the hospital ward, Mr Shankar's secretary, or emergency services immediately if you experience:
        </p>
        <ul class="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-rose-900">
          <li>&bull; Sudden, severe pain or swelling in the calf of either leg (potential DVT).</li>
          <li>&bull; Sudden breathlessness, shortness of breath, or sharp chest pain (potential PE).</li>
          <li>&bull; Spreading redness, heat, worsening wound leakage, foul discharge, or high fever (&gt;38&deg;C).</li>
          <li>&bull; Sudden inability to bear weight through the operated leg or acute joint dislocation.</li>
        </ul>
      </section>

      <section class="mb-10 space-y-6">
        <div class="flex justify-between items-center">
          <h2 class="text-2xl font-black text-slate-900">Downloadable Clinical Rehabilitation Protocols</h2>
          <span class="text-xs text-slate-500 hidden sm:inline">PDF format &bull; Clinically approved</span>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div class="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-3">
            <div class="flex justify-between items-center">
              <span class="text-[10px] uppercase font-bold text-[#1B4965] bg-[#EAF1F6] px-2.5 py-0.5 rounded">Hip Joint</span>
              <span class="text-xs text-slate-400 font-semibold">Day 0 to Week 12</span>
            </div>
            <h3 class="font-bold text-slate-900 text-base">Total Hip Replacement Rehabilitation</h3>
            <p class="text-xs text-slate-600 leading-relaxed">Comprehensive day-by-day mobilisation guide, stair technique, sleeping postures, and safe hip precautions following anterior, posterior, or Rottinger approach.</p>
            <ul class="text-xs text-slate-600 space-y-1 pt-2 border-t border-slate-100">
              <li>&bull; Same-day bed-to-chair transfer and assisted walking with crutches</li>
              <li>&bull; Independent stair negotiation prior to hospital discharge</li>
              <li>&bull; Transition to single crutch/cane at 2 to 4 weeks</li>
              <li>&bull; Unrestricted gentle walking around 4 weeks and return to driving after 6 weeks</li>
            </ul>
          </div>
          <div class="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-3">
            <div class="flex justify-between items-center">
              <span class="text-[10px] uppercase font-bold text-[#1B4965] bg-[#EAF1F6] px-2.5 py-0.5 rounded">Knee Joint</span>
              <span class="text-xs text-slate-400 font-semibold">Day 0 to Week 12+</span>
            </div>
            <h3 class="font-bold text-slate-900 text-base">Total &amp; Robotic Knee Arthroplasty Protocol</h3>
            <p class="text-xs text-slate-600 leading-relaxed">Structured recovery pathway focusing on early extension restoration, swelling control, quad reactivation, and progressive flexion milestones.</p>
            <ul class="text-xs text-slate-600 space-y-1 pt-2 border-t border-slate-100">
              <li>&bull; Immediate full knee extension and passive flexion to 90 degrees</li>
              <li>&bull; Active straight leg raise without extensor lag by Day 3</li>
              <li>&bull; Static exercise bike cycling and return to driving after 6 weeks</li>
              <li>&bull; Return to recreational walking, swimming, and golf at 8 to 12 weeks</li>
            </ul>
          </div>
          <div class="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-3">
            <div class="flex justify-between items-center">
              <span class="text-[10px] uppercase font-bold text-[#1B4965] bg-[#EAF1F6] px-2.5 py-0.5 rounded">Knee Joint</span>
              <span class="text-xs text-slate-400 font-semibold">Day 0 to Week 8</span>
            </div>
            <h3 class="font-bold text-slate-900 text-base">Partial (Unicompartmental) Knee Protocol</h3>
            <p class="text-xs text-slate-600 leading-relaxed">Structured recovery programme taking advantage of preserved cruciate ligaments and minimal muscle disruption.</p>
            <ul class="text-xs text-slate-600 space-y-1 pt-2 border-t border-slate-100">
              <li>&bull; Weight-bearing as tolerated within hours of surgery</li>
              <li>&bull; Rapid quad firing with minimal post-operative bruising</li>
              <li>&bull; Weaning off crutches typically by Week 2 to 3</li>
              <li>&bull; Return to driving after 6 weeks and low-impact sports by Week 6 to 8</li>
            </ul>
          </div>
          <div class="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-3">
            <div class="flex justify-between items-center">
              <span class="text-[10px] uppercase font-bold text-[#1B4965] bg-[#EAF1F6] px-2.5 py-0.5 rounded">Knee Joint</span>
              <span class="text-xs text-slate-400 font-semibold">Day 0 to Week 6</span>
            </div>
            <h3 class="font-bold text-slate-900 text-base">Knee Arthroscopy &amp; Meniscal Repair Protocol</h3>
            <p class="text-xs text-slate-600 leading-relaxed">Post-operative guide following keyhole knee surgery, meniscal debridement or suture repair, and biological cartilage care.</p>
            <ul class="text-xs text-slate-600 space-y-1 pt-2 border-t border-slate-100">
              <li>&bull; Ice, elevation, and compression for initial 48-72 hours</li>
              <li>&bull; Immediate active range-of-motion exercises</li>
              <li>&bull; Normal gait restoration within 7 to 14 days</li>
              <li>&bull; Return to running and sports-specific drills at 4 to 8 weeks</li>
            </ul>
          </div>
        </div>
      </section>

      <section class="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-xs mb-10 space-y-3">
        <h2 class="text-xl font-bold text-slate-900">Related Recovery Guides &amp; Hospital Physiotherapy</h2>
        <div class="flex flex-wrap gap-3 text-xs">
          <a href="/hip-replacement-recovery" class="font-bold text-[#1B4965] hover:underline">Hip Replacement Recovery Guide &rarr;</a>
          <a href="/knee-replacement-recovery" class="font-bold text-[#1B4965] hover:underline">Knee Replacement Recovery Guide &rarr;</a>
          <a href="/nuffield-brentwood-hospital" class="font-bold text-[#1B4965] hover:underline">Nuffield Health Brentwood &rarr;</a>
          <a href="/spire-hartswood-hospital" class="font-bold text-[#1B4965] hover:underline">Spire Hartswood Hospital &rarr;</a>
          <a href="/contact" class="font-bold text-[#1B4965] hover:underline">Contact Practice Secretary &rarr;</a>
        </div>
      </section>
      `
    )
  },

  // 22. Hospitals & Locations Overview
  {
    path: 'hospitals-locations',
    title: 'Hospitals & Practice Locations | London & Essex Hip Knee Surgeon',
    description: 'Consulting and surgical locations across Essex and London: Spire Hartswood, Nuffield Health Brentwood, Queen\'s Hospital, and King George Hospital.',
    canonical: 'https://www.shivakumarshankar.co.uk/hospitals-locations',
    customJsonLd: generateStandardPageJsonLd({
      canonical: 'https://www.shivakumarshankar.co.uk/hospitals-locations',
      title: 'Hospitals & Practice Locations | London & Essex Hip Knee Surgeon',
      description: 'Consulting and surgical locations across Essex and London: Spire Hartswood, Nuffield Health Brentwood, Queen\'s Hospital, and King George Hospital.',
      breadcrumbs: [
        { name: 'Hospitals & Locations', href: '/hospitals-locations' }
      ],
      faqs: []
    }),
    bodyHtml: renderPageShell(
      'hospitals-overview',
      'Hospital Affiliations',
      'Hospitals &amp; Practice Locations in London &amp; Essex',
      'Clear overview of Mr Shivakumar Shankar\'s NHS and private hospital locations across London and Essex. Mr Shankar holds a substantive NHS consultant appointment at BHRUT and conducts private practice at Spire Hartswood and Nuffield Brentwood Hospitals.',
      `
      <section class="mb-12 p-6 bg-white rounded-2xl border border-slate-200 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <span class="text-xs uppercase font-extrabold text-[#1B4965] tracking-wider block mb-1">Clinical Practice Structure</span>
          <h2 class="text-xl font-black text-slate-900">Distinct NHS and Private Hospital Services</h2>
          <p class="text-xs text-slate-600 mt-1 max-w-2xl leading-relaxed">
            Patients can consult Mr Shankar privately at Spire Hartswood Hospital or Nuffield Health Brentwood Hospital in Brentwood, Essex. NHS patients are treated within Barking, Havering and Redbridge University Hospitals NHS Trust at Queen's and King George Hospitals via GP referral.
          </p>
        </div>
        <div class="flex items-center gap-2 shrink-0">
          <span class="px-3 py-1.5 rounded-lg bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-bold">Private Practice: Brentwood</span>
          <span class="px-3 py-1.5 rounded-lg bg-sky-50 text-sky-800 border border-sky-200 text-xs font-bold">NHS Trust: BHRUT</span>
        </div>
      </section>

      <div class="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
        <!-- PRIVATE HOSPITALS COLUMN -->
        <section id="private-practice-locations" class="space-y-6">
          <div class="border-b-2 border-[#1B4965] pb-2 flex items-center justify-between">
            <h3 class="text-xl font-black text-slate-900">Private Practice Locations</h3>
            <span class="text-xs uppercase font-bold text-[#1B4965] bg-[#EAF1F6] px-2.5 py-0.5 rounded">Insured &amp; Self-Paying</span>
          </div>

          <div class="bg-white p-6 sm:p-7 rounded-2xl border border-slate-200 shadow-xs space-y-4">
            <div class="flex justify-between items-start">
              <div>
                <h4 class="text-lg font-black text-slate-900"><a href="/spire-hartswood-hospital" class="hover:text-[#1B4965] hover:underline">Spire Hartswood Hospital</a></h4>
                <p class="text-xs text-slate-500 font-semibold mt-0.5">Brentwood, Essex &bull; CM13 3LE &bull; Tel: 01277 266 766</p>
              </div>
              <a href="/spire-hartswood-hospital" class="text-xs font-bold text-[#1B4965] hover:underline">View Full Details &rarr;</a>
            </div>
            <p class="text-xs text-slate-600 leading-relaxed">
              Eagle Way, Great Warley, Brentwood, Essex CM13 3LE. State-of-the-art laminar airflow theatres, conventional and optical computer-navigated hip and knee replacement (MAKO robotic-assisted surgery not currently available at Spire Hartswood), on-site MRI/CT diagnostics, dedicated inpatient physiotherapy, and en-suite private rooms. 5 minutes from Brentwood Station (Elizabeth Line).
            </p>
            <ul class="text-xs text-slate-600 space-y-1 list-disc pl-4">
              <li>Conventional and computer-navigated hip and knee replacement.</li>
              <li>Knee arthroscopy and other appropriate procedures.</li>
              <li>MAKO robotic surgery is not available at this hospital.</li>
            </ul>
            <div class="pt-3 border-t border-slate-100 flex flex-wrap items-center gap-2">
              <a href="https://appointments.spirehealthcare.com/?c=C6038414" target="_blank" rel="noopener noreferrer" class="bg-[#1B4965] hover:bg-[#13364B] text-white px-3.5 py-2 rounded-lg text-xs font-bold">Spire Online Portal</a>
              <a href="https://www.spirehealthcare.com/consultant-profiles/mr-shivakumar-shankar-c6038414/" target="_blank" rel="noopener noreferrer" class="bg-white hover:bg-slate-50 text-[#1B4965] border border-slate-300 px-3 py-2 rounded-lg text-xs font-bold">Official Spire Profile</a>
              <a href="https://www.google.com/maps/dir/?api=1&destination=Spire+Hartswood+Hospital,Eagle+Way,Great+Warley,Brentwood,Essex,CM13+3LE" target="_blank" rel="noopener noreferrer" class="bg-white hover:bg-slate-50 text-slate-800 border border-slate-300 px-3 py-2 rounded-lg text-xs font-bold">Google Maps</a>
              <a href="/book-consultation" class="bg-slate-100 hover:bg-slate-200 text-slate-800 px-3.5 py-2 rounded-lg text-xs font-bold">Request Consultation</a>
            </div>
          </div>

          <div class="bg-white p-6 sm:p-7 rounded-2xl border border-slate-200 shadow-xs space-y-4">
            <div class="flex justify-between items-start">
              <div>
                <h4 class="text-lg font-black text-slate-900"><a href="/nuffield-brentwood-hospital" class="hover:text-[#1B4965] hover:underline">Nuffield Health Brentwood Hospital</a></h4>
                <p class="text-xs text-slate-500 font-semibold mt-0.5">Brentwood, Essex &bull; CM15 8EH &bull; Tel: 01277 695 695</p>
              </div>
              <a href="/nuffield-brentwood-hospital" class="text-xs font-bold text-[#1B4965] hover:underline">View Full Details &rarr;</a>
            </div>
            <p class="text-xs text-slate-600 leading-relaxed">
              Shenfield Road, Brentwood, Essex CM15 8EH. Designated private robotic surgical suite for Stryker MAKO robotic-arm assisted total hip, total knee, and partial knee replacements, 3D CT pre-op planning, rehabilitation gym, and fixed-price packages. Easily accessible from Shenfield Station.
            </p>
            <ul class="text-xs text-slate-600 space-y-1 list-disc pl-4">
              <li>MAKO robotic-assisted hip and knee replacement.</li>
              <li>Conventional and other appropriate hip and knee procedures.</li>
            </ul>
            <div class="pt-3 border-t border-slate-100 flex flex-wrap items-center gap-2">
              <a href="https://www.nuffieldhealth.com/consultants/mr-shivakumar-shankar#book" target="_blank" rel="noopener noreferrer" class="bg-emerald-700 hover:bg-emerald-800 text-white px-3.5 py-2 rounded-lg text-xs font-bold">Nuffield Online Portal</a>
              <a href="https://www.nuffieldhealth.com/consultants/mr-shivakumar-shankar" target="_blank" rel="noopener noreferrer" class="bg-white hover:bg-slate-50 text-[#1B4965] border border-slate-300 px-3 py-2 rounded-lg text-xs font-bold">Official Nuffield Profile</a>
              <a href="https://www.google.com/maps/dir/?api=1&destination=Nuffield+Health+Brentwood+Hospital,Shenfield+Road,Brentwood,Essex,CM15+8EH" target="_blank" rel="noopener noreferrer" class="bg-white hover:bg-slate-50 text-slate-800 border border-slate-300 px-3 py-2 rounded-lg text-xs font-bold">Google Maps</a>
              <a href="/book-consultation" class="bg-slate-100 hover:bg-slate-200 text-slate-800 px-3.5 py-2 rounded-lg text-xs font-bold">Request Consultation</a>
            </div>
          </div>
        </section>

        <!-- NHS HOSPITALS COLUMN -->
        <section class="space-y-6">
          <div class="border-b-2 border-sky-600 pb-2 flex items-center justify-between">
            <h3 class="text-xl font-black text-slate-900">NHS Hospital Locations (BHRUT)</h3>
            <span class="text-xs uppercase font-bold text-sky-800 bg-sky-50 px-2.5 py-0.5 rounded">NHS Trust Practice</span>
          </div>

          <div class="bg-white p-6 sm:p-7 rounded-2xl border border-slate-200 shadow-xs space-y-4">
            <div class="flex justify-between items-start">
              <div>
                <h4 class="text-lg font-black text-slate-900"><a href="/queens-hospital-romford" class="hover:text-sky-600 hover:underline">Queen's Hospital, Romford</a></h4>
                <p class="text-xs text-slate-500 font-semibold mt-0.5">Romford, Greater London &bull; RM7 0AG</p>
              </div>
              <a href="/queens-hospital-romford" class="text-xs font-bold text-sky-600 hover:underline">View Details &rarr;</a>
            </div>
            <p class="text-xs text-slate-600 leading-relaxed">
              Barking, Havering and Redbridge University Hospitals NHS Trust. Major acute regional hospital and trauma centre where Mr Shankar was appointed Consultant Orthopaedic Surgeon in 2017 and has served in senior clinical leadership roles. Within his NHS hospital practice at BHRUT, Mr Shankar undertakes complex revision hip replacement surgery and complex hip reconstruction, with access to specialist multidisciplinary assessment, complex reconstruction resources and perioperative support across BHRUT facilities.
            </p>
            <div class="pt-3 border-t border-slate-100 text-xs text-slate-600">
              <p><strong>NHS Access:</strong> Referrals must be made via your NHS GP through the NHS e-Referral Service (e-RS) addressed to the Orthopaedic Department at Queen's Hospital.</p>
            </div>
          </div>

          <div class="bg-white p-6 sm:p-7 rounded-2xl border border-slate-200 shadow-xs space-y-4">
            <div class="flex justify-between items-start">
              <div>
                <h4 class="text-lg font-black text-slate-900"><a href="/king-george-hospital-goodmayes" class="hover:text-sky-600 hover:underline">King George Hospital, Goodmayes</a></h4>
                <p class="text-xs text-slate-500 font-semibold mt-0.5">Goodmayes, Ilford, Greater London &bull; IG3 8YB</p>
              </div>
              <a href="/king-george-hospital-goodmayes" class="text-xs font-bold text-sky-600 hover:underline">View Details &rarr;</a>
            </div>
            <p class="text-xs text-slate-600 leading-relaxed">
              Barley Lane, Goodmayes, Ilford IG3 8YB. Part of Barking, Havering and Redbridge University Hospitals NHS Trust, serving as the dedicated high-volume elective orthopaedic surgery hub with clean-air theatre suites and day-case surgery units. Planned elective hip and knee replacement and MAKO robotic-assisted joint replacement surgery (where Mr Shivakumar Shankar introduced the first MAKO robotic-assisted total hip replacement in 2020) are carried out at King George Hospital, with complex revision cases coordinated with specialist multidisciplinary perioperative resources across BHRUT.
            </p>
            <div class="pt-3 border-t border-slate-100 text-xs text-slate-600">
              <p><strong>NHS Access:</strong> Elective surgical procedures and routine orthopaedic clinics scheduled through BHRUT NHS booking coordination.</p>
            </div>
          </div>
        </section>
      </div>

      <section class="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-xs mb-10">
        <h3 class="text-lg font-black text-slate-900 mb-4">Explore Regional Services &amp; Hospital Profiles</h3>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
          <a href="/london-hip-knee-surgeon" class="p-3 bg-slate-50 hover:bg-[#EAF1F6] rounded-xl font-bold text-slate-800 hover:text-[#1B4965] border border-slate-200 transition-colors">London Hip &amp; Knee Surgeon</a>
          <a href="/essex-hip-knee-surgeon" class="p-3 bg-slate-50 hover:bg-[#EAF1F6] rounded-xl font-bold text-slate-800 hover:text-[#1B4965] border border-slate-200 transition-colors">Essex Hip &amp; Knee Surgeon</a>
          <a href="/spire-hartswood-hospital" class="p-3 bg-slate-50 hover:bg-[#EAF1F6] rounded-xl font-bold text-slate-800 hover:text-[#1B4965] border border-slate-200 transition-colors">Spire Hartswood Hospital</a>
          <a href="/nuffield-brentwood-hospital" class="p-3 bg-slate-50 hover:bg-[#EAF1F6] rounded-xl font-bold text-slate-800 hover:text-[#1B4965] border border-slate-200 transition-colors">Nuffield Health Brentwood</a>
          <a href="/queens-hospital-romford" class="p-3 bg-slate-50 hover:bg-[#EAF1F6] rounded-xl font-bold text-slate-800 hover:text-[#1B4965] border border-slate-200 transition-colors">Queen's Hospital, Romford (NHS)</a>
          <a href="/king-george-hospital-goodmayes" class="p-3 bg-slate-50 hover:bg-[#EAF1F6] rounded-xl font-bold text-slate-800 hover:text-[#1B4965] border border-slate-200 transition-colors">King George Hospital, Goodmayes (NHS)</a>
        </div>
      </section>
      `
    )
  },

  // 24. London Hip & Knee Surgeon
  {
    path: 'london-hip-knee-surgeon',
    title: 'London & North East London Hip, Knee & Revision Surgeon | Mr Shivakumar Shankar',
    description: 'Mr Shivakumar Shankar is a Consultant Orthopaedic Hip, Knee and Revision Hip Surgeon serving London and North East London, with NHS practice at BHRUT and private clinics in Brentwood, Essex.',
    canonical: 'https://www.shivakumarshankar.co.uk/london-hip-knee-surgeon',
    customJsonLd: generateRegionalPageJsonLd({
      path: 'london-hip-knee-surgeon',
      canonical: 'https://www.shivakumarshankar.co.uk/london-hip-knee-surgeon',
      title: 'London & North East London Hip, Knee & Revision Surgeon | Mr Shivakumar Shankar',
      description: 'Mr Shivakumar Shankar is a Consultant Orthopaedic Hip, Knee and Revision Hip Surgeon serving London and North East London, with NHS practice at BHRUT and private clinics in Brentwood, Essex.',
      regionName: 'London & North East London',
      faqs: LONDON_FAQS
    }),
    bodyHtml: renderRegionalPageShell(
      'london-hip-knee-surgeon',
      'Consultant Orthopaedic Care • London & North East London Practice',
      'Hip, Knee and Revision Hip Surgeon for London & North East London',
      'Mr Shivakumar Shankar provides consultant orthopaedic hip, knee and revision hip surgery for patients from London and North East London. Appointed substantive NHS Consultant at BHRUT (Queen\'s Hospital, Romford and King George Hospital, Goodmayes) and offering private surgical care at premier Brentwood hospitals easily accessible via the Elizabeth Line and M25.',
      renderLondonPageContent(),
      'London & North East London'
    )
  },

  // 25. Essex Hip & Knee Surgeon
  {
    path: 'essex-hip-knee-surgeon',
    title: 'Hip & Knee Surgeon Brentwood, Romford & Essex | Mr Shivakumar Shankar',
    description: 'Consultant Hip, Knee & Revision Hip Surgeon in Brentwood, Romford & Essex. MAKO robotic surgery at Nuffield Brentwood & navigated surgery at Spire Hartswood.',
    canonical: 'https://www.shivakumarshankar.co.uk/essex-hip-knee-surgeon',
    customJsonLd: generateRegionalPageJsonLd({
      path: 'essex-hip-knee-surgeon',
      canonical: 'https://www.shivakumarshankar.co.uk/essex-hip-knee-surgeon',
      title: 'Hip & Knee Surgeon Brentwood, Romford & Essex | Mr Shivakumar Shankar',
      description: 'Consultant Hip, Knee & Revision Hip Surgeon in Brentwood, Romford & Essex. MAKO robotic surgery at Nuffield Brentwood & navigated surgery at Spire Hartswood.',
      regionName: 'Essex',
      faqs: ESSEX_FAQS
    }),
    bodyHtml: renderRegionalPageShell(
      'essex-hip-knee-surgeon',
      'Consultant Orthopaedic Care • Essex Practice',
      'Hip, Knee and Revision Hip Surgeon in Essex — Mr Shivakumar Shankar',
      'Mr Shivakumar Shankar is a fellowship-trained Consultant Orthopaedic Surgeon providing specialist hip, knee and complex revision hip surgery for patients across Brentwood, Romford, Chelmsford, and throughout Essex. Offering robotic-assisted, computer-navigated, and muscle-sparing joint reconstruction at premier private hospitals in Brentwood.',
      renderEssexPageContent(),
      'Essex'
    )
  },

  // 26. Spire Hartswood Hospital
  {
    path: 'spire-hartswood-hospital',
    title: 'Spire Hartswood Hospital, Brentwood | Mr Shivakumar Shankar',
    description: 'Consult Mr Shivakumar Shankar at Spire Hartswood Hospital, Brentwood, for hip and knee replacement, computer-navigated surgery and knee arthroscopy.',
    canonical: 'https://www.shivakumarshankar.co.uk/spire-hartswood-hospital',
    customJsonLd: generateHospitalPageJsonLd({
      path: 'spire-hartswood-hospital',
      canonical: 'https://www.shivakumarshankar.co.uk/spire-hartswood-hospital',
      title: 'Spire Hartswood Hospital, Brentwood | Mr Shivakumar Shankar',
      description: 'Consult Mr Shivakumar Shankar at Spire Hartswood Hospital, Brentwood, for hip and knee replacement, computer-navigated surgery and knee arthroscopy.',
      hospital: SPIRE_HARTSWOOD_HOSPITAL_DATA,
      faqs: SPIRE_HARTSWOOD_FAQS
    }),
    bodyHtml: renderHospitalPageShell(
      'spire-hartswood-hospital',
      'Private Practice Location • Eagle Way, Great Warley, Brentwood',
      'Mr Shivakumar Shankar at Spire Hartswood Hospital',
      'Mr Shivakumar Shankar conducts established private orthopaedic consultations, conventional and computer-navigated hip and knee replacement surgery, and comprehensive joint reconstruction at Spire Hartswood Hospital in Brentwood, Essex. Spire Hartswood provides modern laminar-flow operating suites, advanced optical computer navigation, on-site MRI/CT diagnostics, dedicated inpatient physiotherapy, and comfortable en-suite private rooms in a tranquil parkland setting in Great Warley (MAKO robotic-assisted surgery is not currently available at Spire Hartswood).',
      renderSpireHartswoodContent(),
      'Spire Hartswood Hospital'
    )
  },

  // 27. Nuffield Health Brentwood Hospital
  {
    path: 'nuffield-brentwood-hospital',
    title: 'Nuffield Health Brentwood | Robotic Hip & Knee Surgery | Mr Shankar',
    description: 'Hip and knee replacement consultations with Mr Shivakumar Shankar at Nuffield Health Brentwood Hospital, Essex, including MAKO robotic-assisted surgery.',
    canonical: 'https://www.shivakumarshankar.co.uk/nuffield-brentwood-hospital',
    customJsonLd: generateHospitalPageJsonLd({
      path: 'nuffield-brentwood-hospital',
      canonical: 'https://www.shivakumarshankar.co.uk/nuffield-brentwood-hospital',
      title: 'Nuffield Health Brentwood | Robotic Hip & Knee Surgery | Mr Shankar',
      description: 'Hip and knee replacement consultations with Mr Shivakumar Shankar at Nuffield Health Brentwood Hospital, Essex, including MAKO robotic-assisted surgery.',
      hospital: NUFFIELD_BRENTWOOD_HOSPITAL_DATA,
      faqs: NUFFIELD_BRENTWOOD_FAQS
    }),
    bodyHtml: renderHospitalPageShell(
      'nuffield-brentwood-hospital',
      'Private Practice Location • Shenfield Road, Brentwood, Essex',
      'Mr Shivakumar Shankar at Nuffield Health Brentwood Hospital',
      'Mr Shivakumar Shankar provides specialist private orthopaedic consultations and advanced joint reconstruction at Nuffield Health Brentwood Hospital in Essex. Nuffield Brentwood serves as Mr Shankar\'s primary private surgical base for Stryker MAKO robotic-arm assisted hip and knee replacement, offering patient-specific 3D CT virtual planning, laminar-flow operating suites, dedicated orthopaedic physiotherapy, and comfortable en-suite private rooms.',
      renderNuffieldBrentwoodContent(),
      'Nuffield Health Brentwood Hospital'
    )
  },

  // 28. Queen's Hospital Romford (NHS)
  {
    path: 'queens-hospital-romford',
    title: "Hip & Knee Surgeon Romford | Queen's Hospital NHS | Mr Shivakumar Shankar",
    description: "Mr Shivakumar Shankar, substantive NHS Consultant Hip & Knee Surgeon at Queen's Hospital Romford (BHRUT). Acute trauma, fracture care & complex NHS revision hip surgery.",
    canonical: 'https://www.shivakumarshankar.co.uk/queens-hospital-romford',
    customJsonLd: generateHospitalPageJsonLd({
      path: 'queens-hospital-romford',
      canonical: 'https://www.shivakumarshankar.co.uk/queens-hospital-romford',
      title: "Hip & Knee Surgeon Romford | Queen's Hospital NHS | Mr Shivakumar Shankar",
      description: "Mr Shivakumar Shankar, substantive NHS Consultant Hip & Knee Surgeon at Queen's Hospital Romford (BHRUT). Acute trauma, fracture care & complex NHS revision hip surgery.",
      hospital: QUEENS_HOSPITAL_DATA,
      faqs: QUEENS_HOSPITAL_FAQS
    }),
    bodyHtml: renderHospitalPageShell(
      'queens-hospital-romford',
      'BHRUT NHS Trust • Major Acute Hospital & Trauma Centre',
      "Mr Shivakumar Shankar at Queen's Hospital, Romford",
      "Mr Shivakumar Shankar has served as a substantive NHS Consultant Orthopaedic Surgeon at Barking, Havering and Redbridge University Hospitals NHS Trust (BHRUT) since 2017. As former Clinical Director and NHS Clinical Lead for Trauma and Orthopaedics, Mr Shankar oversees acute trauma reconstruction, outpatient orthopaedic assessment, and complex NHS revision hip reconstruction across BHRUT at Queen's Hospital on Rom Valley Way in Romford (planned elective hip and knee replacements and MAKO robotic-assisted surgery are carried out at King George Hospital, Goodmayes).",
      renderQueensHospitalContent(),
      "Queen's Hospital, Romford"
    )
  },

  // 29. King George Hospital Goodmayes (NHS)
  {
    path: 'king-george-hospital-goodmayes',
    title: 'King George Hospital Goodmayes | Mr Shivakumar Shankar | Elective Surgical Centre',
    description: 'BHRUT Elective Surgical Centre at King George Hospital, Goodmayes. Protected clean-air joint replacement, high-volume hip and knee surgery, and elective recovery leadership with Mr Shivakumar Shankar.',
    canonical: 'https://www.shivakumarshankar.co.uk/king-george-hospital-goodmayes',
    customJsonLd: generateHospitalPageJsonLd({
      path: 'king-george-hospital-goodmayes',
      canonical: 'https://www.shivakumarshankar.co.uk/king-george-hospital-goodmayes',
      title: 'King George Hospital Goodmayes | Mr Shivakumar Shankar | Elective Surgical Centre',
      description: 'BHRUT Elective Surgical Centre at King George Hospital, Goodmayes. Protected clean-air joint replacement, high-volume hip and knee surgery, and elective recovery leadership with Mr Shivakumar Shankar.',
      hospital: KING_GEORGE_HOSPITAL_DATA,
      faqs: KING_GEORGE_HOSPITAL_FAQS
    }),
    bodyHtml: renderHospitalPageShell(
      'king-george-hospital-goodmayes',
      'BHRUT NHS Trust • Dedicated Elective Surgical Centre',
      'Mr Shivakumar Shankar at King George Hospital, Goodmayes',
      'King George Hospital in Goodmayes serves as the dedicated Elective Surgical Centre for Barking, Havering and Redbridge University Hospitals NHS Trust (BHRUT). Operating within ring-fenced clean-air laminar airflow theatre suites, Mr Shivakumar Shankar delivers high-volume planned elective hip and knee replacement, MAKO robotic-assisted joint replacement surgery (having introduced the first MAKO robotic-assisted total hip replacement at King George Hospital, Goodmayes, in 2020), complex revision hip reconstruction across BHRUT elective pathways, and award-winning elective recovery initiatives.',
      renderKingGeorgeHospitalContent(),
      'King George Hospital, Goodmayes'
    )
  },

  // 29. Reviews
  {
    path: 'reviews',
    title: 'Patient Reviews & Clinical Outcomes | Mr Shivakumar Shankar',
    description: 'Independently verified patient reviews from Doctify and iWantGreatCare for Mr Shivakumar Shankar, Consultant Hip & Knee Surgeon.',
    canonical: 'https://www.shivakumarshankar.co.uk/reviews',
    customJsonLd: generateStandardPageJsonLd({
      canonical: 'https://www.shivakumarshankar.co.uk/reviews',
      title: 'Patient Reviews & Clinical Outcomes | Mr Shivakumar Shankar',
      description: 'Independently verified patient reviews from Doctify and iWantGreatCare for Mr Shivakumar Shankar, Consultant Hip & Knee Surgeon.',
      breadcrumbs: [
        { name: 'Patient Reviews', href: '/reviews' }
      ],
      faqs: []
    }),
    bodyHtml: renderPageShell(
      'reviews',
      'Dual-Platform Patient Reviews',
      'Combined Patient Reviews',
      'Verified, unedited patient ratings gathered from both Doctify and iWantGreatCare for Consultant Orthopaedic Surgeon Mr Shivakumar Shankar.',
      `
      <section class="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mb-10">
        <div class="bg-white p-3.5 rounded-xl border border-slate-200 shadow-2xs text-center">
          <p class="text-xs font-extrabold text-slate-900">5.0 Star Average</p>
          <p class="text-[11px] text-slate-500">Dual platform rating</p>
        </div>
        <div class="bg-white p-3.5 rounded-xl border border-slate-200 shadow-2xs text-center">
          <p class="text-xs font-extrabold text-slate-900">Doctify Verified</p>
          <p class="text-[11px] text-slate-500">Independent moderation</p>
        </div>
        <div class="bg-white p-3.5 rounded-xl border border-slate-200 shadow-2xs text-center">
          <p class="text-xs font-extrabold text-slate-900">iWantGreatCare</p>
          <p class="text-[11px] text-slate-500">Trusted NHS &amp; Private</p>
        </div>
        <div class="bg-white p-3.5 rounded-xl border border-slate-200 shadow-2xs text-center">
          <p class="text-xs font-extrabold text-slate-900">GMC Specialist</p>
          <p class="text-[11px] text-slate-500">Reg: 6038414</p>
        </div>
      </section>

      <section class="bg-[#F8FAFC] border border-slate-200 rounded-2xl p-4 sm:p-6 mb-10 shadow-xs">
        <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <div class="flex flex-wrap items-center gap-2">
              <h3 class="font-extrabold text-base sm:text-lg text-slate-900">Dual-Source Verified Patient Feedback</h3>
              <span class="inline-flex items-center gap-1 text-xs font-bold px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-800">100% Independent</span>
            </div>
            <p class="text-xs text-slate-600 mt-0.5">
              Authentic, unedited patient reviews collected across both <strong class="text-[#1B4965]">Doctify</strong> and <strong class="text-emerald-800">iWantGreatCare</strong>.
            </p>
          </div>
          <div class="flex flex-wrap items-center gap-2">
            <a href="https://www.doctify.com/en-gb/specialist/shivakumar-shankar" target="_blank" rel="noopener noreferrer" class="px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-xs font-bold text-[#1B4965] hover:bg-slate-50">Doctify Profile</a>
            <a href="https://www.iwantgreatcare.org/doctors/mr-shivakumar-shankar" target="_blank" rel="noopener noreferrer" class="px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-xs font-bold text-emerald-700 hover:bg-slate-50">iWantGreatCare Profile</a>
            <a href="https://www.iwantgreatcare.org/doctors/mr-shivakumar-shankar/reviews/new" target="_blank" rel="noopener noreferrer" class="px-3 py-1.5 rounded-lg bg-[#EAF1F6] border border-slate-200 text-xs font-bold text-[#1B4965] hover:bg-[#1B4965] hover:text-white">Write a Review on iWantGreatCare</a>
          </div>
        </div>
      </section>

      <section class="bg-white rounded-2xl border border-slate-200 p-6 sm:p-10 shadow-xs mb-10">
        <span class="text-xs font-extrabold uppercase tracking-wider text-[#1B4965]">Patient Experiences</span>
        <h2 class="text-2xl sm:text-3xl font-bold text-slate-900 mt-1">Patient Feedback &amp; Reviews</h2>
        <p class="text-xs sm:text-sm text-slate-600 mt-1 mb-8">
          Read independently published patient feedback and reviews about Mr Shankar's care, including experiences of hip and knee surgery and recovery.
        </p>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div class="bg-[#F8FAFC] rounded-xl border border-slate-200 p-6 flex flex-col justify-between">
            <div>
              <div class="flex items-center justify-between gap-2 mb-3">
                <span class="text-xs font-bold text-[#E8A24C]">5.0 / 5 Stars</span>
                <span class="px-2 py-0.5 rounded text-[10px] font-bold bg-blue-50 text-[#1B4965] border border-blue-200">Doctify</span>
              </div>
              <p class="text-slate-700 text-xs sm:text-sm italic leading-relaxed mb-6">
                &ldquo;Mr Shankar performed my total hip replacement at Spire Hartswood. I was up and walking down the corridor the very afternoon of my surgery! After months of agonising groin pain, I am back gardening and walking without a limp. His explanation of the procedure put me completely at ease.&rdquo;
              </p>
            </div>
            <div class="pt-4 border-t border-slate-200 flex items-start justify-between">
              <div>
                <p class="font-bold text-xs sm:text-sm text-slate-900">David M.</p>
                <p class="text-xs font-semibold text-[#1B4965]">Total Hip Replacement</p>
              </div>
              <span class="text-[11px] text-slate-400 font-medium text-right">Spire Hartswood Hospital</span>
            </div>
          </div>

          <div class="bg-[#F8FAFC] rounded-xl border border-slate-200 p-6 flex flex-col justify-between">
            <div>
              <div class="flex items-center justify-between gap-2 mb-3">
                <span class="text-xs font-bold text-[#E8A24C]">5.0 / 5 Stars</span>
                <span class="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-50 text-emerald-800 border border-emerald-200">iWantGreatCare</span>
              </div>
              <p class="text-slate-700 text-xs sm:text-sm italic leading-relaxed mb-6">
                &ldquo;From my first consultation at Nuffield Brentwood through to my post-operative review, Mr Shankar demonstrated exceptional care, empathy, and surgical expertise. My robotic knee replacement has transformed my daily mobility. Truly a first-class surgeon.&rdquo;
              </p>
            </div>
            <div class="pt-4 border-t border-slate-200 flex items-start justify-between">
              <div>
                <p class="font-bold text-xs sm:text-sm text-slate-900">Patricia H.</p>
                <p class="text-xs font-semibold text-[#1B4965]">Robotic Knee Replacement</p>
              </div>
              <span class="text-[11px] text-slate-400 font-medium text-right">Nuffield Brentwood Hospital</span>
            </div>
          </div>

          <div class="bg-[#F8FAFC] rounded-xl border border-slate-200 p-6 flex flex-col justify-between">
            <div>
              <div class="flex items-center justify-between gap-2 mb-3">
                <span class="text-xs font-bold text-[#E8A24C]">5.0 / 5 Stars</span>
                <span class="px-2 py-0.5 rounded text-[10px] font-bold bg-blue-50 text-[#1B4965] border border-blue-200">Doctify</span>
              </div>
              <p class="text-slate-700 text-xs sm:text-sm italic leading-relaxed mb-6">
                &ldquo;Having had severe knee arthritis that stopped me from playing with my grandchildren, Mr Shankar recommended a partial knee replacement. The recovery was remarkably quick compared to friends who had standard replacements. Six months on, my knee feels completely natural.&rdquo;
              </p>
            </div>
            <div class="pt-4 border-t border-slate-200 flex items-start justify-between">
              <div>
                <p class="font-bold text-xs sm:text-sm text-slate-900">Margaret T.</p>
                <p class="text-xs font-semibold text-[#1B4965]">Partial Knee Replacement</p>
              </div>
              <span class="text-[11px] text-slate-400 font-medium text-right">Nuffield Brentwood Hospital</span>
            </div>
          </div>

          <div class="bg-[#F8FAFC] rounded-xl border border-slate-200 p-6 flex flex-col justify-between">
            <div>
              <div class="flex items-center justify-between gap-2 mb-3">
                <span class="text-xs font-bold text-[#E8A24C]">5.0 / 5 Stars</span>
                <span class="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-50 text-emerald-800 border border-emerald-200">iWantGreatCare</span>
              </div>
              <p class="text-slate-700 text-xs sm:text-sm italic leading-relaxed mb-6">
                &ldquo;I cannot praise Mr Shankar and his team enough. He explained every aspect of my minimally invasive hip surgery clearly. Hospital stay was brief, pain was managed beautifully, and I was back driving in weeks. Highly recommended on iWantGreatCare!&rdquo;
              </p>
            </div>
            <div class="pt-4 border-t border-slate-200 flex items-start justify-between">
              <div>
                <p class="font-bold text-xs sm:text-sm text-slate-900">Robert C.</p>
                <p class="text-xs font-semibold text-[#1B4965]">Minimally Invasive Hip Replacement</p>
              </div>
              <span class="text-[11px] text-slate-400 font-medium text-right">Spire Hartswood Hospital</span>
            </div>
          </div>

          <div class="bg-[#F8FAFC] rounded-xl border border-slate-200 p-6 flex flex-col justify-between">
            <div>
              <div class="flex items-center justify-between gap-2 mb-3">
                <span class="text-xs font-bold text-[#E8A24C]">5.0 / 5 Stars</span>
                <span class="px-2 py-0.5 rounded text-[10px] font-bold bg-blue-50 text-[#1B4965] border border-blue-200">Doctify</span>
              </div>
              <p class="text-slate-700 text-xs sm:text-sm italic leading-relaxed mb-6">
                &ldquo;I suffered a torn meniscus during squash. Mr Shankar repaired it arthroscopically at Nuffield Brentwood. His attention to detail, post-op physio instructions, and surgical skill were outstanding. Back on court with full confidence.&rdquo;
              </p>
            </div>
            <div class="pt-4 border-t border-slate-200 flex items-start justify-between">
              <div>
                <p class="font-bold text-xs sm:text-sm text-slate-900">Dr Jonathan R.</p>
                <p class="text-xs font-semibold text-[#1B4965]">Knee Arthroscopy &amp; Meniscal Repair</p>
              </div>
              <span class="text-[11px] text-slate-400 font-medium text-right">Nuffield Brentwood Hospital</span>
            </div>
          </div>

          <div class="bg-[#F8FAFC] rounded-xl border border-slate-200 p-6 flex flex-col justify-between">
            <div>
              <div class="flex items-center justify-between gap-2 mb-3">
                <span class="text-xs font-bold text-[#E8A24C]">5.0 / 5 Stars</span>
                <span class="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-50 text-emerald-800 border border-emerald-200">iWantGreatCare</span>
              </div>
              <p class="text-slate-700 text-xs sm:text-sm italic leading-relaxed mb-6">
                &ldquo;Mr Shankar is an outstanding orthopaedic consultant. Professional, approachable, and very reassuring. His surgical outcome for my bilateral knee arthritis has given me my life back. His secretary Remya was also wonderfully helpful throughout.&rdquo;
              </p>
            </div>
            <div class="pt-4 border-t border-slate-200 flex items-start justify-between">
              <div>
                <p class="font-bold text-xs sm:text-sm text-slate-900">Susan B.</p>
                <p class="text-xs font-semibold text-[#1B4965]">Total Knee Replacement</p>
              </div>
              <span class="text-[11px] text-slate-400 font-medium text-right">Spire Hartswood Hospital</span>
            </div>
          </div>
        </div>
      </section>

      <section class="bg-gradient-to-br from-[#1B4965] to-[#13364B] rounded-2xl text-white p-8 sm:p-12 shadow-md mb-10">
        <div class="max-w-3xl">
          <span class="text-[#E8A24C] font-bold uppercase tracking-wider text-xs">Commitment to Transparency</span>
          <h2 class="text-2xl sm:text-3xl font-extrabold mt-2 leading-tight">Why We Provide Reviews From Both Doctify &amp; iWantGreatCare</h2>
          <p class="text-slate-200 text-sm sm:text-base mt-3 leading-relaxed">
            Choosing an orthopaedic surgeon is an important personal decision. Mr Shankar believes in complete transparency, providing patients with access to reviews from both major independent medical review portals in the United Kingdom.
          </p>
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-8">
            <div class="bg-white/10 rounded-xl p-5 border border-white/15">
              <h3 class="font-bold text-sm text-white mb-1">Independent Moderation</h3>
              <p class="text-xs text-slate-300 leading-relaxed">Neither platform can be edited, altered, or deleted by clinicians, ensuring genuine patient viewpoints.</p>
            </div>
            <div class="bg-white/10 rounded-xl p-5 border border-white/15">
              <h3 class="font-bold text-sm text-white mb-1">Dual Verification</h3>
              <p class="text-xs text-slate-300 leading-relaxed">Doctify collects independent private patient feedback, while iWantGreatCare covers both NHS and independent hospital reviews.</p>
            </div>
            <div class="bg-white/10 rounded-xl p-5 border border-white/15">
              <h3 class="font-bold text-sm text-white mb-1">Informed Choice</h3>
              <p class="text-xs text-slate-300 leading-relaxed">Patients can read experiences of specific procedures including robotic arthroplasty, recovery times, and bedside manner.</p>
            </div>
          </div>
        </div>
      </section>

      <section class="bg-white rounded-2xl border border-slate-200 p-8 sm:p-10 shadow-xs mb-10">
        <div class="text-center max-w-2xl mx-auto mb-8">
          <span class="text-[#1B4965] font-bold uppercase tracking-wider text-xs">For Existing Patients</span>
          <h2 class="text-2xl sm:text-3xl font-bold text-slate-900 mt-1">Share Your Feedback</h2>
          <p class="text-slate-600 text-xs sm:text-sm mt-2">
            If you have recently had surgery or a consultation with Mr Shankar, your review helps future patients make informed decisions about their joint care.
          </p>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          <div class="bg-[#F8FAFC] border border-slate-200 rounded-xl p-6 flex flex-col justify-between">
            <div>
              <h3 class="font-bold text-sm text-slate-900">Review on Doctify</h3>
              <p class="text-[11px] text-slate-500 mb-3">Quick 2-minute verified review</p>
              <p class="text-xs text-slate-600 leading-relaxed mb-6">
                Doctify enables patients who have undergone outpatient consultations or surgery at Spire Hartswood or Nuffield Health Brentwood to rate their experience.
              </p>
            </div>
            <a href="https://www.doctify.com/en-gb/specialist/shivakumar-shankar" target="_blank" rel="noopener noreferrer" class="w-full inline-flex items-center justify-center py-2.5 px-4 rounded-lg bg-[#1B4965] text-white text-xs font-bold hover:bg-[#13364B]">Leave Review on Doctify</a>
          </div>
          <div class="bg-[#F8FAFC] border border-slate-200 rounded-xl p-6 flex flex-col justify-between">
            <div>
              <h3 class="font-bold text-sm text-slate-900">Review on iWantGreatCare</h3>
              <p class="text-[11px] text-slate-500 mb-3">UK's primary independent healthcare review</p>
              <p class="text-xs text-slate-600 leading-relaxed mb-6">
                iWantGreatCare welcomes reviews from private patients at Spire and Nuffield, as well as NHS patients from Queen's Hospital Romford.
              </p>
            </div>
            <a href="https://www.iwantgreatcare.org/doctors/mr-shivakumar-shankar/reviews/new" target="_blank" rel="noopener noreferrer" class="w-full inline-flex items-center justify-center py-2.5 px-4 rounded-lg bg-emerald-700 text-white text-xs font-bold hover:bg-emerald-800">Leave Review on iWantGreatCare</a>
          </div>
        </div>
      </section>

      <section class="bg-[#EAF1F6] border border-slate-200 rounded-2xl p-8 sm:p-10 text-center max-w-4xl mx-auto mb-10">
        <h2 class="text-2xl sm:text-3xl font-extrabold text-slate-900">Book an Initial Consultation With Mr Shankar</h2>
        <p class="text-slate-600 text-sm max-w-xl mx-auto mt-2 mb-6">
          Discuss your hip or knee symptoms directly with an experienced fellowship-trained consultant in Brentwood, Essex at <a href="/nuffield-brentwood-hospital" class="font-bold text-[#1B4965] hover:underline">Nuffield Health Brentwood Hospital</a> or <a href="/spire-hartswood-hospital" class="font-bold text-[#1B4965] hover:underline">Spire Hartswood Hospital</a>.
        </p>
        <div class="flex flex-wrap items-center justify-center gap-4">
          <a href="/book-consultation" class="bg-[#E8A24C] hover:bg-[#D99136] text-white px-6 py-3 rounded-lg text-xs font-bold uppercase tracking-wider">Book Private Consultation</a>
          <a href="tel:07587765888" class="bg-white border border-slate-200 hover:bg-slate-50 text-slate-800 px-6 py-3 rounded-lg text-xs font-bold">Call Secretary: 07587765888</a>
          <a href="/contact" class="bg-white border border-slate-200 hover:bg-slate-50 text-[#1B4965] px-6 py-3 rounded-lg text-xs font-bold">Contact Practice Secretary</a>
        </div>
      </section>
      `
    )
  },

  // 30. Contact
  {
    path: 'contact',
    title: 'Contact Practice Secretary | Mr Shivakumar Shankar',
    description: 'Contact practice secretary Remya Rexlin to book consultations at Spire Hartswood Hospital or Nuffield Health Brentwood Hospital.',
    canonical: 'https://www.shivakumarshankar.co.uk/contact',
    customJsonLd: generateStandardPageJsonLd({
      canonical: 'https://www.shivakumarshankar.co.uk/contact',
      title: 'Contact Practice Secretary | Mr Shivakumar Shankar',
      description: 'Contact practice secretary Remya Rexlin to book consultations at Spire Hartswood Hospital or Nuffield Health Brentwood Hospital.',
      breadcrumbs: [
        { name: 'Contact Practice', href: '/contact' }
      ],
      faqs: []
    }),
    bodyHtml: renderPageShell(
      'contact',
      'Fast-Track Appointments • Insured & Self-Pay',
      'Contact Mr Shivakumar Shankar\'s Practice',
      'Contact private practice medical secretary Remya Rexlin directly for fast-track consultation bookings, insurance pre-authorisations, and hospital appointments.',
      `
      <section class="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
        <div class="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200">
          <h2 class="text-xl font-bold text-slate-900 mb-4">Medical Secretary Contact</h2>
          <div class="space-y-3 text-xs sm:text-sm text-slate-700 leading-relaxed">
            <p><strong>Secretary Name:</strong> Remya Rexlin</p>
            <p><strong>Mobile Phone:</strong> <a href="tel:07587765888" class="text-[#1B4965] font-bold">07587 765888</a></p>
            <p><strong>Landline:</strong> <a href="tel:02035230621" class="text-[#1B4965] font-bold">020 3523 0621</a></p>
            <p><strong>Email:</strong> <a href="mailto:hip.knee_specialist@yahoo.com" class="text-[#1B4965] font-bold">hip.knee_specialist@yahoo.com</a></p>
          </div>
        </div>
        <div class="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200">
          <h2 class="text-xl font-bold text-slate-900 mb-4">Hospital Switchboards &amp; NHS Enquiries</h2>
          <div class="space-y-3 text-xs sm:text-sm text-slate-700 leading-relaxed">
            <p><strong>Nuffield Health Brentwood Hospital:</strong> 01277 695 695 (Shenfield Road, Brentwood, Essex CM15 8EH)</p>
            <p><strong>Spire Hartswood Hospital:</strong> 01277 266 766 (Eagle Way, Great Warley, Brentwood, Essex CM13 3LE)</p>
            <p><strong>NHS Enquiries:</strong> BHRUT Orthopaedic Lead Secretary (01708 435000)</p>
          </div>
        </div>
      </section>

      <section id="private-practice-locations" class="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 mb-12">
        <h2 class="text-2xl font-extrabold text-slate-900 mb-2">Private Practice Locations</h2>
        <p class="text-xs sm:text-sm text-slate-600 mb-6">
          Mr Shivakumar Shankar holds independent practising privileges for private outpatient consultations and surgery at two private hospitals in Brentwood, Essex:
        </p>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div class="p-6 rounded-2xl border border-slate-200 bg-slate-50/50 space-y-3">
            <h3 class="text-lg font-bold text-slate-900"><a href="/nuffield-brentwood-hospital" class="hover:text-[#1B4965] hover:underline">Nuffield Health Brentwood Hospital</a></h3>
            <p class="text-xs text-slate-700 font-semibold">Shenfield Road, Brentwood, Essex CM15 8EH &bull; Tel: 01277 695 695</p>
            <ul class="text-xs text-slate-600 space-y-1 list-disc pl-4">
              <li>MAKO robotic-assisted hip and knee replacement.</li>
              <li>Conventional and other appropriate hip and knee procedures.</li>
            </ul>
            <div class="flex flex-wrap gap-2 pt-2">
              <a href="https://www.nuffieldhealth.com/consultants/mr-shivakumar-shankar" target="_blank" rel="noopener noreferrer" class="bg-white border border-slate-300 text-[#1B4965] px-3 py-1.5 rounded-lg text-xs font-bold">Official Nuffield Profile &rarr;</a>
              <a href="https://www.google.com/maps/dir/?api=1&destination=Nuffield+Health+Brentwood+Hospital,Shenfield+Road,Brentwood,Essex,CM15+8EH" target="_blank" rel="noopener noreferrer" class="bg-white border border-slate-300 text-slate-800 px-3 py-1.5 rounded-lg text-xs font-bold">Google Maps Directions &rarr;</a>
              <a href="https://www.nuffieldhealth.com/consultants/mr-shivakumar-shankar#book" target="_blank" rel="noopener noreferrer" class="bg-[#00703C] text-white px-3 py-1.5 rounded-lg text-xs font-bold">Book Online at Nuffield &rarr;</a>
              <a href="/nuffield-brentwood-hospital" class="bg-slate-100 text-slate-800 px-3 py-1.5 rounded-lg text-xs font-bold">Hospital Guide &rarr;</a>
            </div>
          </div>
          <div class="p-6 rounded-2xl border border-slate-200 bg-slate-50/50 space-y-3">
            <h3 class="text-lg font-bold text-slate-900"><a href="/spire-hartswood-hospital" class="hover:text-[#1B4965] hover:underline">Spire Hartswood Hospital</a></h3>
            <p class="text-xs text-slate-700 font-semibold">Eagle Way, Great Warley, Brentwood, Essex CM13 3LE &bull; Tel: 01277 266 766</p>
            <ul class="text-xs text-slate-600 space-y-1 list-disc pl-4">
              <li>Conventional and computer-navigated hip and knee replacement.</li>
              <li>Knee arthroscopy and other appropriate procedures.</li>
              <li>MAKO robotic surgery is not available at this hospital.</li>
            </ul>
            <div class="flex flex-wrap gap-2 pt-2">
              <a href="https://www.spirehealthcare.com/consultant-profiles/mr-shivakumar-shankar-c6038414/" target="_blank" rel="noopener noreferrer" class="bg-white border border-slate-300 text-[#1B4965] px-3 py-1.5 rounded-lg text-xs font-bold">Official Spire Profile &rarr;</a>
              <a href="https://www.google.com/maps/dir/?api=1&destination=Spire+Hartswood+Hospital,Eagle+Way,Great+Warley,Brentwood,Essex,CM13+3LE" target="_blank" rel="noopener noreferrer" class="bg-white border border-slate-300 text-slate-800 px-3 py-1.5 rounded-lg text-xs font-bold">Google Maps Directions &rarr;</a>
              <a href="https://appointments.spirehealthcare.com/?c=C6038414" target="_blank" rel="noopener noreferrer" class="bg-[#1B4965] text-white px-3 py-1.5 rounded-lg text-xs font-bold">Book Online at Spire &rarr;</a>
              <a href="/spire-hartswood-hospital" class="bg-slate-100 text-slate-800 px-3 py-1.5 rounded-lg text-xs font-bold">Hospital Guide &rarr;</a>
            </div>
          </div>
        </div>
      </section>
      `
    )
  },

  // 31. Book Consultation
  {
    path: 'book-consultation',
    title: 'Book an Orthopaedic Consultation | Mr Shivakumar Shankar',
    description: 'Book a private hip or knee consultation online or access live hospital diary timeslots at Spire Hartswood and Nuffield Health Brentwood.',
    canonical: 'https://www.shivakumarshankar.co.uk/book-consultation',
    customJsonLd: generateStandardPageJsonLd({
      canonical: 'https://www.shivakumarshankar.co.uk/book-consultation',
      title: 'Book an Orthopaedic Consultation | Mr Shivakumar Shankar',
      description: 'Book a private hip or knee consultation online or access live hospital diary timeslots at Spire Hartswood and Nuffield Health Brentwood.',
      breadcrumbs: [
        { name: 'Contact Practice', href: '/contact' },
        { name: 'Book Consultation', href: '/book-consultation' }
      ],
      faqs: []
    }),
    bodyHtml: renderPageShell(
      'book-consultation',
      'Online Appointment Request • Spire & Nuffield',
      'Book an Orthopaedic Consultation',
      'Submit an online consultation enquiry for Mr Shivakumar Shankar or access live hospital diary booking systems for Spire Hartswood Hospital and Nuffield Health Brentwood Hospital.',
      `
      <section id="private-practice-locations" class="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
        <div class="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 space-y-3">
          <h2 class="text-xl font-bold text-slate-900"><a href="/nuffield-brentwood-hospital" class="hover:text-[#1B4965] hover:underline">Nuffield Health Brentwood Hospital</a></h2>
          <p class="text-xs text-slate-700 font-semibold">Shenfield Road, Brentwood, Essex CM15 8EH &bull; Tel: 01277 695 695</p>
          <p class="text-xs sm:text-sm text-slate-600">MAKO robotic-assisted hip and knee replacement, plus conventional and other appropriate hip and knee procedures.</p>
          <div class="flex flex-wrap gap-2 pt-2">
            <a href="https://www.nuffieldhealth.com/consultants/mr-shivakumar-shankar#book" target="_blank" rel="noopener noreferrer" class="inline-block bg-[#00703C] hover:bg-[#005a30] text-white px-4 py-2 rounded-lg text-xs font-bold transition-colors">
              View Booking on Nuffield Portal &rarr;
            </a>
            <a href="https://www.nuffieldhealth.com/consultants/mr-shivakumar-shankar" target="_blank" rel="noopener noreferrer" class="inline-block bg-white border border-slate-300 text-[#1B4965] px-4 py-2 rounded-lg text-xs font-bold transition-colors">
              Official Nuffield Profile &rarr;
            </a>
            <a href="https://www.google.com/maps/dir/?api=1&destination=Nuffield+Health+Brentwood+Hospital,Shenfield+Road,Brentwood,Essex,CM15+8EH" target="_blank" rel="noopener noreferrer" class="inline-block bg-white border border-slate-300 text-slate-800 px-4 py-2 rounded-lg text-xs font-bold transition-colors">
              Google Maps Directions &rarr;
            </a>
            <a href="/nuffield-brentwood-hospital" class="inline-block bg-slate-100 text-slate-800 px-4 py-2 rounded-lg text-xs font-bold transition-colors">
              Hospital Guide &rarr;
            </a>
          </div>
        </div>
        <div class="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 space-y-3">
          <h2 class="text-xl font-bold text-slate-900"><a href="/spire-hartswood-hospital" class="hover:text-[#1B4965] hover:underline">Spire Hartswood Hospital (Brentwood)</a></h2>
          <p class="text-xs text-slate-700 font-semibold">Eagle Way, Great Warley, Brentwood, Essex CM13 3LE &bull; Tel: 01277 266 766</p>
          <p class="text-xs sm:text-sm text-slate-600">Conventional and computer-navigated hip and knee replacement, knee arthroscopy and other appropriate procedures (MAKO robotic surgery is not available at this hospital).</p>
          <div class="flex flex-wrap gap-2 pt-2">
            <a href="https://appointments.spirehealthcare.com/?c=C6038414" target="_blank" rel="noopener noreferrer" class="inline-block bg-[#005EB8] hover:bg-[#004b93] text-white px-4 py-2 rounded-lg text-xs font-bold transition-colors">
              View Live Timeslots on Spire Portal &rarr;
            </a>
            <a href="https://www.spirehealthcare.com/consultant-profiles/mr-shivakumar-shankar-c6038414/" target="_blank" rel="noopener noreferrer" class="inline-block bg-white border border-slate-300 text-[#1B4965] px-4 py-2 rounded-lg text-xs font-bold transition-colors">
              Official Spire Profile &rarr;
            </a>
            <a href="https://www.google.com/maps/dir/?api=1&destination=Spire+Hartswood+Hospital,Eagle+Way,Great+Warley,Brentwood,Essex,CM13+3LE" target="_blank" rel="noopener noreferrer" class="inline-block bg-white border border-slate-300 text-slate-800 px-4 py-2 rounded-lg text-xs font-bold transition-colors">
              Google Maps Directions &rarr;
            </a>
            <a href="/spire-hartswood-hospital" class="inline-block bg-slate-100 text-slate-800 px-4 py-2 rounded-lg text-xs font-bold transition-colors">
              Hospital Guide &rarr;
            </a>
          </div>
        </div>
      </section>
      <section class="bg-white p-6 rounded-2xl border border-slate-200 mb-10 text-xs sm:text-sm text-slate-700">
        Need direct assistance with insurance pre-authorisation or appointment dates? <a href="/contact" class="font-bold text-[#1B4965] hover:underline">Contact Mr Shankar’s Medical Secretary (Remya Rexlin) &rarr;</a>
      </section>
      `
    )
  },

  // 32. Media & Social Complete Archive
  {
    path: 'media-social',
    title: 'Media & Social | Mr Shivakumar Shankar | Robotic Hip & Knee Surgeon',
    description: 'Latest professional news, BBC features, NHS surgical milestones, and clinical video updates from Mr Shivakumar Shankar.',
    canonical: 'https://www.shivakumarshankar.co.uk/media-social',
    customJsonLd: generateStandardPageJsonLd({
      canonical: 'https://www.shivakumarshankar.co.uk/media-social',
      title: 'Media & Social | Mr Shivakumar Shankar | Robotic Hip & Knee Surgeon',
      description: 'Latest professional news, BBC features, NHS surgical milestones, and clinical video updates from Mr Shivakumar Shankar.',
      breadcrumbs: [
        { name: 'Media & Social', href: '/media-social' }
      ],
      faqs: []
    }),
    bodyHtml: renderPageShell(
      'media-social',
      'Professional Media, Broadcasts &amp; Social Archive',
      'Media &amp; Social',
      'Follow Mr Shivakumar Shankar for professional updates, patient education, broadcast features, and clinical milestones in robotic hip and knee surgery across London and Essex.',
      `
      <!-- Official Social Channels Bar -->
      <section class="mb-10 bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-xs">
        <div class="flex flex-col lg:flex-row items-center justify-between gap-6">
          <div>
            <span class="text-[11px] font-bold uppercase tracking-wider text-[#1B4965] bg-[#EAF1F6] px-3 py-1 rounded-full inline-block mb-2">
              Official Social Channels
            </span>
            <h2 class="text-xl font-extrabold text-slate-900">Follow @ShankarHipKnee</h2>
            <p class="text-xs text-slate-600 mt-1 max-w-xl">
              Professional updates, surgical robotics milestones, patient recovery videos, and orthopaedic clinical education.
            </p>
          </div>
          <div class="flex items-center gap-2 flex-wrap">
            <a href="https://www.linkedin.com/in/shivakumar-shankar-25758026/recent-activity/all/" target="_blank" rel="noopener noreferrer" class="px-3.5 py-2 rounded-lg bg-white border border-slate-200 text-slate-700 hover:text-[#1B4965] hover:border-slate-300 text-xs font-semibold shadow-2xs transition-colors">LinkedIn</a>
            <a href="https://x.com/ShankarHipKnee" target="_blank" rel="noopener noreferrer" class="px-3.5 py-2 rounded-lg bg-white border border-slate-200 text-slate-700 hover:text-[#1B4965] hover:border-slate-300 text-xs font-semibold shadow-2xs transition-colors">X (@ShankarHipKnee)</a>
            <a href="https://www.youtube.com/@ShankarHipKnee" target="_blank" rel="noopener noreferrer" class="px-3.5 py-2 rounded-lg bg-white border border-slate-200 text-slate-700 hover:text-[#1B4965] hover:border-slate-300 text-xs font-semibold shadow-2xs transition-colors">YouTube</a>
            <a href="https://www.instagram.com/ShankarHipKnee" target="_blank" rel="noopener noreferrer" class="px-3.5 py-2 rounded-lg bg-white border border-slate-200 text-slate-700 hover:text-[#1B4965] hover:border-slate-300 text-xs font-semibold shadow-2xs transition-colors">Instagram</a>
            <a href="https://www.tiktok.com/@ShankarHipKnee" target="_blank" rel="noopener noreferrer" class="px-3.5 py-2 rounded-lg bg-white border border-slate-200 text-slate-700 hover:text-[#1B4965] hover:border-slate-300 text-xs font-semibold shadow-2xs transition-colors">TikTok</a>
            <a href="https://finder.bupa.co.uk/Consultant/mr-shivakumar-shankar-orthopaedic-surgery-brentwood-romford" target="_blank" rel="noopener noreferrer" class="px-3.5 py-2 rounded-lg bg-white border border-slate-200 text-slate-700 hover:text-[#1B4965] hover:border-slate-300 text-xs font-semibold shadow-2xs transition-colors">Bupa Finder</a>
          </div>
        </div>
      </section>

      <!-- Complete Media Archive Grid (all 19 items) -->
      <section class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
        ${mediaArchiveHtml}
      </section>
      `
    )
  },

  // 33. Patient Education Videos Library
  {
    path: 'patient-education-videos',
    title: 'Patient Education Videos | Hip & Knee Surgery Guides | Mr Shivakumar Shankar',
    description: 'Educational videos by Consultant Orthopaedic Surgeon Mr Shivakumar Shankar explaining hip osteoarthritis, avascular necrosis (AVN), symptoms, diagnosis, and hip and knee treatment options.',
    canonical: 'https://www.shivakumarshankar.co.uk/patient-education-videos',
    customJsonLd: generateStandardPageJsonLd({
      canonical: 'https://www.shivakumarshankar.co.uk/patient-education-videos',
      title: 'Patient Education Videos | Hip & Knee Surgery Guides | Mr Shivakumar Shankar',
      description: 'Educational videos by Consultant Orthopaedic Surgeon Mr Shivakumar Shankar explaining hip osteoarthritis, avascular necrosis (AVN), symptoms, diagnosis, and hip and knee treatment options.',
      breadcrumbs: [
        { name: 'Patient Information', href: '/patient-information' },
        { name: 'Patient Education Videos', href: '/patient-education-videos' }
      ],
      faqs: [],
      extraGraphEntities: PATIENT_EDUCATION_VIDEOS.map(v =>
        buildVideoObjectJsonLd(v, 'https://www.shivakumarshankar.co.uk/patient-education-videos')
      )
    }),
    bodyHtml: renderPageShell(
      'patient-education-videos',
      'Patient Education Videos',
      'Patient Education Videos &mdash; Hip &amp; Knee Surgery Guides',
      'Consultant-led educational videos by Mr Shivakumar Shankar explaining early hip osteoarthritis, avascular necrosis (AVN), symptoms, diagnostic investigations, non-surgical treatments, and hip and knee replacement pathways.',
      `
      <section class="mb-8 p-4 bg-[#FFFBEB] rounded-xl border border-[#FDE68A] text-xs text-amber-900 leading-relaxed">
        <strong>Important Clinical Notice:</strong> Recovery rates vary from person to person depending on general health, bone quality, muscular strength, and surgical approach. Always follow the explicit instructions and post-operative guidance given by your treating clinical and surgical team.
      </section>

      <nav aria-label="Patient Information Hub Sections" class="mb-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        <a href="/patient-education-videos" class="p-3.5 rounded-xl border text-center text-xs font-bold bg-[#1B4965] text-white border-[#1B4965]">Education Videos</a>
        <a href="/hip-replacement-recovery" class="p-3.5 rounded-xl border text-center text-xs font-bold bg-white hover:bg-slate-50 text-slate-800 border-slate-200">Hip Recovery</a>
        <a href="/knee-replacement-recovery" class="p-3.5 rounded-xl border text-center text-xs font-bold bg-white hover:bg-slate-50 text-slate-800 border-slate-200">Knee Recovery</a>
        <a href="/preparing-for-surgery" class="p-3.5 rounded-xl border text-center text-xs font-bold bg-white hover:bg-slate-50 text-slate-800 border-slate-200">Preparing for Surgery</a>
        <a href="/frequently-asked-questions" class="p-3.5 rounded-xl border text-center text-xs font-bold bg-white hover:bg-slate-50 text-slate-800 border-slate-200">Patient FAQs</a>
        <a href="/physio-protocols" class="p-3.5 rounded-xl border text-center text-xs font-bold bg-white hover:bg-slate-50 text-slate-800 border-slate-200">Physio Protocols</a>
      </nav>

      ${renderStaticVideoLibraryHtml('full')}

      <section class="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-xs mb-10">
        <h2 class="text-xl font-bold text-slate-900 mb-4">Related Patient Guides &amp; Procedure Pathways</h2>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
          <a href="/hip-replacement" class="p-3 bg-slate-50 hover:bg-[#EAF1F6] rounded-xl font-bold text-slate-800 hover:text-[#1B4965] border border-slate-200">Total Hip Replacement &rarr;</a>
          <a href="/robotic-hip-replacement" class="p-3 bg-slate-50 hover:bg-[#EAF1F6] rounded-xl font-bold text-slate-800 hover:text-[#1B4965] border border-slate-200">MAKO Robotic Hip Replacement &rarr;</a>
          <a href="/minimally-invasive-hip-replacement" class="p-3 bg-slate-50 hover:bg-[#EAF1F6] rounded-xl font-bold text-slate-800 hover:text-[#1B4965] border border-slate-200">Minimally Invasive Hip Replacement &rarr;</a>
          <a href="/hip-replacement-recovery" class="p-3 bg-slate-50 hover:bg-[#EAF1F6] rounded-xl font-bold text-slate-800 hover:text-[#1B4965] border border-slate-200">Hip Replacement Recovery Guide &rarr;</a>
          <a href="/patient-information" class="p-3 bg-slate-50 hover:bg-[#EAF1F6] rounded-xl font-bold text-slate-800 hover:text-[#1B4965] border border-slate-200">Patient Information Hub &rarr;</a>
          <a href="/nuffield-brentwood-hospital" class="p-3 bg-slate-50 hover:bg-[#EAF1F6] rounded-xl font-bold text-slate-800 hover:text-[#1B4965] border border-slate-200">Nuffield Health Brentwood &rarr;</a>
          <a href="/spire-hartswood-hospital" class="p-3 bg-slate-50 hover:bg-[#EAF1F6] rounded-xl font-bold text-slate-800 hover:text-[#1B4965] border border-slate-200">Spire Hartswood Hospital &rarr;</a>
          <a href="/book-consultation" class="p-3 bg-slate-50 hover:bg-[#EAF1F6] rounded-xl font-bold text-[#1B4965] border border-slate-200">Book Private Consultation &rarr;</a>
        </div>
      </section>
      `
    )
  }
];

// Ensure legacy alias directories/files are removed if present in distDir so 301 redirects handle them cleanly
['about', 'robotic-surgery', 'patient-guides', 'patient-reviews-outcomes', 'contact-consultation'].forEach(legacySlug => {
  const legacyDir = path.join(distDir, legacySlug);
  const legacyHtml = path.join(distDir, `${legacySlug}.html`);
  if (fs.existsSync(legacyDir)) {
    fs.rmSync(legacyDir, { recursive: true, force: true });
  }
  if (fs.existsSync(legacyHtml)) {
    fs.rmSync(legacyHtml, { force: true });
  }
});

console.log(`Generating pre-rendered static HTML routes for ${pageDefinitions.length} direct URLs...`);

pageDefinitions.forEach(page => {
  let html = baseIndexHtml;

  // Replace title
  html = html.replace(/<title>.*?<\/title>/i, `<title>${page.title}</title>`);

  // Replace meta description
  html = html.replace(
    /<meta\s+name="description"\s+content=".*?"\s*\/?>/i,
    `<meta name="description" content="${page.description}" />`
  );

  // Replace canonical link
  html = html.replace(
    /<link\s+rel="canonical"\s+href=".*?"\s*\/?>/i,
    `<link rel="canonical" href="${page.canonical}" />`
  );

  // Replace Open Graph title, description, url
  html = html.replace(
    /<meta\s+property="og:title"\s+content=".*?"\s*\/?>/i,
    `<meta property="og:title" content="${page.title}" />`
  );
  html = html.replace(
    /<meta\s+property="og:description"\s+content=".*?"\s*\/?>/i,
    `<meta property="og:description" content="${page.description}" />`
  );
  html = html.replace(
    /<meta\s+property="og:url"\s+content=".*?"\s*\/?>/i,
    `<meta property="og:url" content="${page.canonical}" />`
  );

  // Replace Twitter tags
  html = html.replace(
    /<meta\s+name="twitter:title"\s+content=".*?"\s*\/?>/i,
    `<meta name="twitter:title" content="${page.title}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:description"\s+content=".*?"\s*\/?>/i,
    `<meta name="twitter:description" content="${page.description}" />`
  );

  // Update MedicalWebPage in JSON-LD with page-specific URL and title
  html = html.replace(
    /"@type":\s*"MedicalWebPage",\s*"@id":\s*".*?",\s*"url":\s*".*?",\s*"name":\s*".*?",/g,
    `"@type": "MedicalWebPage",\n          "@id": "${page.canonical}#webpage",\n          "url": "${page.canonical}",\n          "name": "${page.title.replace(/"/g, '\\"')}",`
  );

  // Custom JSON-LD schema replacement if specified on page definition
  if (page.customJsonLd) {
    const jsonLdScriptRegex = /<script\s+type="application\/ld\+json">[\s\S]*?<\/script>/i;
    html = html.replace(
      jsonLdScriptRegex,
      `<script type="application/ld+json">\n${JSON.stringify(page.customJsonLd, null, 2)}\n    </script>`
    );
  }

  // Replace inner contents of <div id="root">
  const rootMarker = '<div id="root">';
  const rootStart = html.indexOf(rootMarker);
  const doctifyPos = html.indexOf('<!-- Doctify Widget Auto-resize Plugin -->');

  if (rootStart !== -1 && doctifyPos !== -1) {
    html = 
      html.substring(0, rootStart + rootMarker.length) +
      '\n' + page.bodyHtml.trim() + '\n    </div>\n    ' +
      html.substring(doctifyPos);
  } else {
    console.error('ERROR: Could not find #root or doctify marker in HTML template!');
    process.exit(1);
  }

  if (page.path === '') {
    fs.writeFileSync(path.join(distDir, 'index.html'), html, 'utf8');
    console.log('✓ Updated homepage: dist/index.html with rich page-specific content');
  } else {
    // 1. Output to dist/<page.path>/index.html
    const pageDir = path.join(distDir, page.path);
    if (!fs.existsSync(pageDir)) {
      fs.mkdirSync(pageDir, { recursive: true });
    }
    fs.writeFileSync(path.join(pageDir, 'index.html'), html, 'utf8');

    // 2. Output to dist/<page.path>.html for servers configured with cleanUrls
    fs.writeFileSync(path.join(distDir, `${page.path}.html`), html, 'utf8');

    console.log(`✓ Generated static page: /${page.path} (both /${page.path}/index.html and /${page.path}.html)`);
  }
});

console.log('All static pages successfully generated with unique crawlable HTML body content.');
