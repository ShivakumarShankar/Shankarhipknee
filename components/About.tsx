import React, { useState, useEffect } from 'react';
import { 
  Award, GraduationCap, ChevronRight, 
  Shield, CheckCircle, 
  BookOpen, Building, FileCheck, Microscope,
  ExternalLink, ShieldCheck, HelpCircle, ChevronDown, ChevronUp
} from 'lucide-react';
import { 
  SURGEON_NAME, 
  SURGEON_ROLE, 
  QUALIFICATIONS, 
  ADDITIONAL_DIPLOMA, 
  GMC_NUMBER,
  SURGICAL_STATS, 
  FELLOWSHIPS, 
  LEADERSHIP_ROLES, 
  WHY_CHOOSE_POINTS,
  SLOGAN,
  BUPA_PROFILE_URL,
  LINKEDIN_URL,
  X_URL,
  X_HANDLE,
  ABOUT_PAGE_FAQS
} from '../constants';
import { SurgeonPortraitCard } from './SurgeonPortrait';

interface AboutProps {
  onBook?: () => void;
  onNavigateHome?: () => void;
}

const About: React.FC<AboutProps> = ({ onBook, onNavigateHome }) => {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  useEffect(() => {
    if (window.location.hash) {
      const targetId = window.location.hash.replace(/^#/, '');
      setTimeout(() => {
        const el = document.getElementById(targetId);
        el?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    }
  }, []);

  const toggleFaq = (index: number) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  return (
    <div className="pt-28 md:pt-36 font-sans text-slate-800 animate-fade-in">
      
      {/* 1. HERO PROFILE SECTION */}
      <section className="relative bg-slate-50 text-slate-800 py-16 lg:py-24 overflow-hidden border-b border-slate-200">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#1B4965]/5 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#E8A24C]/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          {/* Breadcrumb / Back */}
          <div className="mb-6 flex items-center gap-2 text-xs font-semibold text-slate-600">
            <button 
              onClick={onNavigateHome} 
              className="hover:text-[#1B4965] transition-colors cursor-pointer"
            >
              Home
            </button>
            <span>/</span>
            <span className="text-[#1B4965] font-bold">About Mr Shivakumar Shankar</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-7 space-y-6">
              {/* Slogan with Logo Icon */}
              <div className="flex items-center gap-3.5 sm:gap-4">
                <img 
                  src="./logo_icon.png" 
                  alt="Mr Shivakumar Shankar - London and Essex Hip and Knee Surgeon Logo Icon" 
                  className="w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20 object-contain bg-white p-1 rounded-xl shadow-md flex-shrink-0 border border-slate-200"
                />
                <h2 className="font-serif text-[28px] sm:text-[34px] text-[#1B4965] font-semibold tracking-tight leading-tight">
                  {SLOGAN}
                </h2>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-normal font-['Times_New_Roman'] text-slate-900 leading-tight tracking-tight">
                {SURGEON_NAME}
              </h1>

              <p className="text-xl sm:text-2xl font-serif italic text-[#1B4965] font-normal">
                {SURGEON_ROLE}
              </p>

              <div className="p-4 rounded-xl bg-white border border-slate-200 shadow-xs">
                <p className="text-xs uppercase font-mono tracking-wider text-slate-500 mb-1 font-semibold">
                  Accreditations &amp; Credentials
                </p>
                <p className="text-sm font-semibold text-slate-900">
                  {QUALIFICATIONS}
                </p>
                <p className="text-xs text-[#1B4965] mt-1 font-semibold">
                  {ADDITIONAL_DIPLOMA}
                </p>
                <p className="text-xs text-slate-500 mt-1">
                  {GMC_NUMBER} • CCT Awarded October 2016
                </p>
              </div>

              <p className="text-base sm:text-lg text-slate-700 leading-relaxed border-l-4 border-[#1B4965] pl-4">
                Mr Shivakumar Shankar is a <strong>Consultant Orthopaedic Surgeon</strong> specialising in 
                <strong> hip and knee surgery</strong>, with particular expertise in <strong>hip replacement, knee replacement, 
                robotic-assisted surgery and computer-assisted joint replacement</strong>. His clinical practice is characterised as 
                <strong> high-volume, minimally invasive, robotic and computer-assisted hip and knee surgery</strong> in London and Essex.
              </p>

              <div className="flex flex-wrap gap-4 pt-2">
                <button 
                  onClick={onBook} 
                  className="bg-[#E8A24C] hover:bg-[#D99136] text-white px-7 py-3.5 rounded-lg font-bold transition-all shadow-md text-sm tracking-wide"
                >
                  Book Private Consultation
                </button>
                <a 
                  href="#fellowships"
                  className="px-6 py-3.5 rounded-lg font-bold text-[#1B4965] bg-white border border-slate-200 hover:bg-slate-50 transition-all text-sm flex items-center gap-2 shadow-xs"
                >
                  View Fellowships &amp; Leadership <ChevronRight size={16} />
                </a>
              </div>
            </div>

            {/* Surgeon Portrait and Key Milestones */}
            <div className="lg:col-span-5 flex flex-col items-center">
              <SurgeonPortraitCard 
                className="w-full max-w-md shadow-xl"
                imageMaxHeight="max-h-[520px]"
                alt="Mr Shivakumar Shankar, Consultant Orthopaedic Hip and Knee Surgeon in London and Essex"
              />

              {/* Regional Pioneer Accolade Card */}
              <div className="w-full max-w-md mt-4 p-4 rounded-xl bg-white border border-slate-200 shadow-xs">
                <div className="flex items-center gap-2 text-xs font-bold text-[#1B4965] uppercase tracking-widest mb-1">
                  <Award size={14} /> Regional Pioneer
                </div>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Mr Shivakumar Shankar introduced the first MAKO robotic-assisted total hip replacement at King George Hospital, Goodmayes, in 2020, and introduced MAKO robotic-assisted joint replacement to his private practice at Nuffield Health Brentwood Hospital in September 2026.
                </p>
                <div className="mt-2.5 pt-2.5 border-t border-slate-200 flex justify-between items-center text-xs text-slate-500">
                  <span>NHS: Queen's &amp; King George Hospitals</span>
                  <span className="text-slate-900 font-semibold">BHRUT NHS Trust</span>
                </div>
              </div>
            </div>

          </div>

          {/* 4 Stats Cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12 pt-12 border-t border-slate-200">
            {SURGICAL_STATS.map((stat, idx) => (
              <div key={idx} className="bg-white border border-slate-200 p-5 rounded-xl shadow-xs hover:border-[#1B4965] transition-all">
                <p className="text-2xl sm:text-3xl font-extrabold text-[#1B4965] mb-1">
                  {stat.value}
                </p>
                <p className="text-xs font-bold uppercase tracking-wider text-[#E8A24C] mb-2">
                  {stat.label}
                </p>
                <p className="text-xs text-slate-600 leading-normal">
                  {stat.detail}
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 2. CLINICAL PROFILE & PHILOSOPHY */}
      <section className="py-20 bg-white border-b border-slate-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-[#1B4965] font-bold uppercase tracking-wider text-xs">Consultant Profile</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-2">
              Extensive Experience &amp; Surgical Innovation
            </h2>
            <div className="w-16 h-1 bg-[#1B4965] mx-auto mt-4 rounded"></div>
          </div>

          <div className="space-y-6 text-base sm:text-lg text-slate-700 leading-relaxed">
            <p>
              Mr Shivakumar Shankar is a Consultant Orthopaedic Surgeon specialising in hip and knee surgery, with particular expertise 
              in <a href="/hip-replacement" className="text-[#1B4965] font-bold underline hover:text-[#0A192F]">hip replacement</a>, <a href="/knee-replacement" className="text-[#1B4965] font-bold underline hover:text-[#0A192F]">knee replacement</a>, robotic-assisted surgery and computer-assisted joint replacement. He has performed 
              manual and computer-assisted hip and knee replacement surgery for approximately 9 years in consultant and senior arthroplasty practice, 
              establishing an extensive foundation in joint reconstruction before more recently adopting MAKO robotic-assisted surgery into his practice.
            </p>
            <p>
              His higher surgical training in Trauma &amp; Orthopaedics was completed through the North East Thames and London Deanery, 
              including rotation through the Royal National Orthopaedic Hospital (RNOH), Stanmore. His training experience includes premier 
              institutions including the <strong>Royal National Orthopaedic Hospital (RNOH), Stanmore</strong>, 
              <strong> Great Ormond Street Hospital</strong>, and the <strong>Royal London Hospital</strong>, followed by a specialist 
              <strong> RNOH lower limb arthroplasty fellowship at Stanmore</strong> and advanced <strong>Rottinger approach training at CABPS, Centre Hospitalier Haguenau, France</strong>. 
              Drawing on his Stanmore tertiary training, Mr Shankar provides dedicated assessment and reconstruction for patients with failing or painful previous joint replacements (<a href="/revision-hip-replacement" className="text-[#1B4965] font-bold underline hover:text-[#0A192F]">learn about revision hip replacement</a>).
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-8">
              <div className="p-6 bg-[#F8FAFC] rounded-xl border border-slate-200 flex flex-col justify-between">
                <div>
                  <h3 className="font-bold text-base sm:text-lg text-slate-900 mb-2 flex items-center gap-2">
                    <Shield size={20} className="text-[#1B4965] shrink-0" />
                    Regional Surgical Innovation &amp; Robotic Experience
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    Mr Shivakumar Shankar introduced the first MAKO robotic-assisted total hip replacement at King George Hospital, Goodmayes, in 2020, and introduced MAKO robotic-assisted joint replacement to his private practice at Nuffield Health Brentwood Hospital in September 2026. Building upon his Golden Jubilee Glasgow fellowship, Postgraduate Diploma in Computer-Assisted and Robotic Orthopaedic Surgery, and longstanding conventional and computer-navigated surgical background, he has personally performed over 100 MAKO robotic-assisted joint replacements—a personal milestone achieved through his individual surgical series, rather than the total performed by BHRUT NHS Trust.
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-slate-200/80">
                  <a
                    href="/robotic-computer-assisted-surgery"
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#1B4965] hover:underline"
                  >
                    <span>Explore Robotic &amp; Computer-Assisted Surgery</span>
                    <ChevronRight size={14} />
                  </a>
                </div>
              </div>

              <div className="p-6 bg-[#F8FAFC] rounded-xl border border-slate-200 flex flex-col justify-between">
                <div>
                  <h3 className="font-bold text-base sm:text-lg text-slate-900 mb-2 flex items-center gap-2">
                    <Award size={20} className="text-[#1B4965] shrink-0" />
                    Minimally Invasive Hip Replacement Training
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    Mr Shankar completed specialist European fellowship training in muscle-sparing hip arthroplasty, including the true muscle-sparing Rottinger anterolateral approach at the CABPS Centre, Centre Hospitalier de Haguenau in France, and the Direct Anterior Approach (DAA) at Rummelsberg Hospital in Germany. These techniques work through natural inter-muscular planes to preserve key abductor muscles.
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-slate-200/80">
                  <a
                    href="/minimally-invasive-hip-replacement"
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#1B4965] hover:underline"
                  >
                    <span>Explore Minimally Invasive Hip Replacement</span>
                    <ChevronRight size={14} />
                  </a>
                </div>
              </div>
            </div>

            <div className="p-6 bg-slate-50 rounded-xl border border-slate-200 my-6">
              <h3 className="font-bold text-base sm:text-lg text-slate-900 mb-2 flex items-center gap-2">
                <Shield size={18} className="text-[#1B4965] shrink-0" />
                Revision Hip Replacement — Private and NHS Practice
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed mb-4">
                Mr Shankar undertakes suitable revision hip replacement procedures in private hospitals following individual clinical assessment and consideration of available facilities and perioperative support. Complex revision hip replacement and reconstruction requiring specialist multidisciplinary resources are undertaken within his NHS practice at BHRUT.
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-2 border-t border-slate-200/80 text-xs">
                <a
                  href="/revision-hip-replacement"
                  className="font-bold text-[#1B4965] hover:underline inline-flex items-center gap-1"
                >
                  <span>Revision Hip Replacement Guide</span>
                  <ChevronRight size={14} />
                </a>
                <a
                  href="/king-george-hospital-goodmayes"
                  className="font-bold text-slate-700 hover:text-[#1B4965] hover:underline inline-flex items-center gap-1"
                >
                  <span>King George Hospital, Goodmayes (NHS Elective Hub)</span>
                  <ChevronRight size={14} />
                </a>
                <a
                  href="/queens-hospital-romford"
                  className="font-bold text-slate-700 hover:text-[#1B4965] hover:underline inline-flex items-center gap-1"
                >
                  <span>Queen's Hospital, Romford (NHS BHRUT)</span>
                  <ChevronRight size={14} />
                </a>
              </div>
            </div>

            <p>
              Every patient is unique, and surgical approaches are strictly tailored to individual clinical requirements. 
              For patients considering joint replacement, Mr Shankar thoroughly discusses the available options — including 
              conventional manual, minimally invasive, computer-navigated, and robotic-assisted techniques where appropriate — 
              empowering patients to make informed decisions about their care without unsupported clinical claims.
            </p>
          </div>
        </div>
      </section>

      {/* 3. FELLOWSHIPS & SPECIALIST TRAINING */}
      <section id="fellowships" className="py-20 bg-[#F8FAFC] border-b border-slate-200 scroll-mt-32">
        <div id="credentials" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-[#1B4965] font-bold uppercase tracking-wider text-xs">UK &amp; International Excellence</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-2">
              Fellowship &amp; Subspecialist Training
            </h2>
            <p className="text-slate-600 text-sm mt-3">
              Rigorous, world-renowned subspecialty fellowships in lower limb arthroplasty, robotic navigation, and muscle-sparing approaches.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {FELLOWSHIPS.map((f, idx) => (
              <div 
                key={idx} 
                className="bg-white p-8 rounded-xl border border-slate-200 hover:border-[#1B4965] hover:shadow-md transition-all flex flex-col justify-between group"
              >
                <div>
                  <div className="flex justify-between items-start gap-4 mb-4">
                    <span className="text-xs font-bold text-[#1B4965] bg-[#EAF1F6] border border-slate-200 px-3 py-1 rounded-full uppercase tracking-wider">
                      {f.highlight || "Fellowship"}
                    </span>
                    <span className="text-xs text-slate-400 font-medium">{f.location}</span>
                  </div>

                  <h3 className="text-xl font-bold text-slate-900 group-hover:text-[#1B4965] transition-colors mb-1">
                    {f.title}
                  </h3>

                  <p className="text-sm font-semibold text-slate-700 mb-4 flex items-center gap-1.5">
                    <Building size={14} className="text-slate-400" />
                    {f.institution}
                  </p>

                  <p className="text-sm text-slate-600 leading-relaxed">
                    {f.focus}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                  <span className="flex items-center gap-1">
                    <FileCheck size={14} className="text-emerald-600" /> Verified Subspecialty Training
                  </span>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 4. NHS LEADERSHIP & MEDICAL EDUCATION */}
      <section id="leadership" className="py-20 bg-white border-b border-slate-100 scroll-mt-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            {/* Leadership Roles */}
            <div className="lg:col-span-6 space-y-6">
              <div>
                <span className="text-[#1B4965] font-bold uppercase tracking-wider text-xs">Clinical Governance</span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
                  Senior NHS Leadership Roles
                </h2>
                <p className="text-sm text-slate-600 mt-2">
                  Alongside his clinical practice, Mr Shankar has held prominent senior leadership roles within Trauma and Orthopaedics.
                </p>
              </div>

              <div className="space-y-4">
                {LEADERSHIP_ROLES.map((lr, idx) => (
                  <div key={idx} className="p-4 rounded-lg bg-[#F8FAFC] border border-slate-200">
                    <h4 className="font-bold text-slate-900 text-sm flex items-center gap-2">
                      <Award size={16} className="text-[#1B4965] flex-shrink-0" />
                      {lr.role}
                    </h4>
                    <p className="text-xs text-slate-500 font-medium ml-6 mt-0.5">{lr.institution}</p>
                    {lr.description && (
                      <p className="text-xs text-slate-600 ml-6 mt-1 leading-relaxed">
                        {lr.description}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Research & Teaching */}
            <div className="lg:col-span-6 space-y-6">
              <div>
                <span className="text-[#1B4965] font-bold uppercase tracking-wider text-xs">Education &amp; Evidence</span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
                  Research &amp; Academic Interests
                </h2>
                <p className="text-sm text-slate-600 mt-2">
                  Actively committed to advancing orthopaedic practice, surgical peer review, and training the next generation of surgeons.
                </p>
              </div>

              <div className="space-y-4">
                <div className="p-5 rounded-xl bg-slate-50 text-slate-800 border border-slate-200 shadow-2xs">
                  <div className="flex items-center gap-3 mb-2">
                    <BookOpen size={20} className="text-[#1B4965]" />
                    <h4 className="font-bold text-base text-slate-900">Journal Peer Reviewer</h4>
                  </div>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    Appointed reviewer of original clinical and scientific research articles for the <strong>Indian Journal of Orthopaedics</strong>.
                  </p>
                </div>

                <div className="p-5 rounded-xl bg-[#F8FAFC] border border-slate-200">
                  <div className="flex items-center gap-3 mb-2">
                    <GraduationCap size={20} className="text-[#1B4965]" />
                    <h4 className="font-bold text-base text-slate-900">Medical Student &amp; Trainee Education</h4>
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed mb-3">
                    Regularly instructs medical students from <strong>Queen Mary University of London (QMUL)</strong>, post-graduate orthopaedic surgical trainees, and primary care general practitioners.
                  </p>
                  <ul className="text-xs text-slate-600 space-y-1.5 list-disc list-inside">
                    <li>Essential Orthopaedics for Primary Care</li>
                    <li>Trauma and Essential Surgical Skills courses</li>
                    <li>Computer-navigated hip and knee arthroplasty cadaveric teaching</li>
                    <li>Manual and Navigated Total Knee Replacement practical workshops</li>
                  </ul>
                </div>

                <div className="p-5 rounded-xl bg-[#EAF1F6] border border-slate-200">
                  <div className="flex items-center gap-3 mb-2">
                    <Microscope size={20} className="text-[#1B4965]" />
                    <h4 className="font-bold text-base text-slate-900">Academic Focus Areas</h4>
                  </div>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    Primary &amp; revision hip replacement • Complex revision hip surgery &amp; reconstruction (NHS) • Robotic-assisted knee arthroplasty • Computer navigation kinetics • Minimally invasive tissue-sparing approaches • Meniscal and biological knee preservation.
                  </p>
                </div>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* 5. PRACTICE BRAND & PHILOSOPHY */}
      <section className="py-16 bg-white border-b border-slate-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="p-8 sm:p-10 rounded-2xl bg-slate-50 text-slate-800 border border-slate-200 shadow-sm flex flex-col md:flex-row items-center gap-8">
            <div className="bg-white p-4 rounded-2xl shadow-2xs border border-slate-200 flex-shrink-0">
              <img 
                src="./logo.png" 
                alt="London Essex Hip and Knee Surgeon" 
                className="h-20 sm:h-24 w-auto object-contain" 
              />
            </div>

            <div className="space-y-3 text-center md:text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-[#EAF1F6] text-[#1B4965] text-xs font-bold uppercase tracking-wider border border-slate-200">
                Practice Identity &amp; Mission
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                London Essex Hip and Knee Surgeon
              </h3>
              <p className="font-script text-2xl text-[#1B4965] font-bold">
                "Restoring your active lifestyle"
              </p>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-2xl">
                Founded and directed by Mr Shivakumar Shankar, London Essex Hip &amp; Knee Surgeon is dedicated to a singular objective: returning each patient to their active, pain-free daily life through technical excellence, minimally invasive tissue preservation, and patient-specific joint reconstruction.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5B. VERIFIED ACCREDITED PROFILES & SOCIAL CHANNELS */}
      <section className="py-12 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-slate-900 via-[#102A43] to-[#0A192F] text-white rounded-3xl p-6 sm:p-8 border border-slate-700/80 shadow-lg">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6 pb-4 border-b border-white/15">
              <div>
                <span className="text-[10px] font-black uppercase tracking-wider bg-white/15 text-cyan-300 px-2.5 py-1 rounded-full inline-block mb-1.5">
                  Verified Online Profiles &amp; Insurer Credentials
                </span>
                <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight">
                  Connect &amp; Verify Mr Shankar Across Official Platforms
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-2xl">
                  Review direct fee-assured insurance recognition, clinical operative posts, recent academic updates, and patient recovery milestones.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              
              {/* Bupa Profile */}
              <div className="bg-white/10 rounded-2xl p-5 border border-white/15 hover:border-[#0079C8] transition-all flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="bg-[#0079C8] text-white text-[10px] font-extrabold px-2 py-0.5 rounded flex items-center gap-1 shadow-2xs">
                      <ShieldCheck size={11} /> Bupa Finder
                    </span>
                    <span className="text-[10px] font-mono text-emerald-300">Fee-Assured</span>
                  </div>
                  <h4 className="text-sm font-bold text-white mb-1">Official Bupa Specialist Profile</h4>
                  <p className="text-xs text-slate-200 leading-relaxed mb-3">
                    Recognised consultant orthopaedic surgeon with direct insurer billing for consultations and surgical procedures at Spire Hartswood and Nuffield Health Brentwood Hospitals.
                  </p>
                </div>
                <a
                  href={BUPA_PROFILE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#0079C8] hover:bg-[#005a96] text-white text-xs font-bold py-2 px-3 rounded-xl flex items-center justify-center gap-1.5 transition-colors"
                >
                  <span>Verify on Bupa Finder</span>
                  <ExternalLink size={12} />
                </a>
              </div>

              {/* LinkedIn Recent Activity */}
              <div className="bg-white/10 rounded-2xl p-5 border border-white/15 hover:border-[#0A66C2] transition-all flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="bg-[#0A66C2] text-white text-[10px] font-extrabold px-2 py-0.5 rounded flex items-center gap-1 shadow-2xs">
                      LinkedIn
                    </span>
                    <span className="text-[10px] font-mono text-cyan-300">Clinical Network</span>
                  </div>
                  <h4 className="text-sm font-bold text-white mb-1">LinkedIn Professional Activity</h4>
                  <p className="text-xs text-slate-200 leading-relaxed mb-3">
                    Follow discussions on Mako surgical robotics, clinical governance in elective surgery, zero-infection theatre protocols, and orthopaedic registrar training.
                  </p>
                </div>
                <a
                  href={LINKEDIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#0A66C2] hover:bg-[#004182] text-white text-xs font-bold py-2 px-3 rounded-xl flex items-center justify-center gap-1.5 transition-colors"
                >
                  <span>View Recent Activity</span>
                  <ExternalLink size={12} />
                </a>
              </div>

              {/* X Profile */}
              <div className="bg-white/10 rounded-2xl p-5 border border-white/15 hover:border-slate-500 transition-all flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="bg-black text-white text-[10px] font-extrabold px-2 py-0.5 rounded flex items-center gap-1 shadow-2xs border border-slate-700">
                      X ({X_HANDLE})
                    </span>
                    <span className="text-[10px] font-mono text-amber-300">Live Updates</span>
                  </div>
                  <h4 className="text-sm font-bold text-white mb-1">Official Feed ({X_HANDLE})</h4>
                  <p className="text-xs text-slate-200 leading-relaxed mb-3">
                    Real-time clinical insights, day-1 post-operative mobilisation outcomes, surgical masterclasses, and orthopaedic recovery pearls.
                  </p>
                </div>
                <a
                  href={X_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-black hover:bg-slate-800 text-white text-xs font-bold py-2 px-3 rounded-xl flex items-center justify-center gap-1.5 transition-colors border border-slate-700"
                >
                  <span>Follow {X_HANDLE} on X</span>
                  <ExternalLink size={12} />
                </a>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* 6. WHY CHOOSE MR SHANKAR */}
      <section className="py-20 bg-[#F8FAFC] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-[#1B4965] font-bold uppercase tracking-wider text-xs">Excellence in Care</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-2">
              Why Choose Mr. Shankar?
            </h2>
            <p className="text-slate-600 text-sm mt-3">
              Combining world-class technical precision with compassionate, individualised patient care.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {WHY_CHOOSE_POINTS.map((item, idx) => (
              <div 
                key={idx} 
                className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs hover:shadow-md transition-shadow"
              >
                <div className="w-10 h-10 rounded-lg bg-[#EAF1F6] text-[#1B4965] flex items-center justify-center font-bold mb-4">
                  <CheckCircle size={22} className="text-[#1B4965]" />
                </div>
                <h3 className="font-bold text-slate-900 text-base mb-2">
                  {item.title}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 6B. PATIENT FREQUENTLY ASKED QUESTIONS */}
      <section className="py-20 bg-white border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-[#1B4965] font-bold uppercase tracking-wider text-xs inline-flex items-center gap-1.5">
              <HelpCircle size={14} /> Patient FAQs
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-2">
              Frequently Asked Questions
            </h2>
            <p className="text-slate-600 text-sm mt-3">
              Clear, evidence-grounded answers to common questions about Mr Shankar's credentials, surgical practice, and hospital technologies.
            </p>
          </div>

          <div className="space-y-4">
            {ABOUT_PAGE_FAQS.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div 
                  key={idx}
                  className="rounded-2xl border border-slate-200 bg-slate-50/70 overflow-hidden transition-all duration-200 hover:border-[#1B4965]/40"
                >
                  <button
                    onClick={() => toggleFaq(idx)}
                    className="w-full text-left p-5 sm:p-6 flex items-center justify-between gap-4 font-bold text-slate-900 text-base sm:text-lg cursor-pointer focus:outline-hidden"
                    aria-expanded={isOpen}
                  >
                    <span>{faq.question}</span>
                    <span className="text-[#1B4965] flex-shrink-0">
                      {isOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                    </span>
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-6 sm:px-6 text-sm sm:text-base text-slate-700 leading-relaxed border-t border-slate-200/80 pt-4 bg-white">
                      <p>{faq.answer}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. HOSPITAL GATEWAY SECTION */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-xs">
            <span className="text-[#1B4965] font-bold uppercase tracking-wider text-xs bg-[#EAF1F6] px-3 py-1 rounded-full inline-block mb-3">
              Hospital Practice &amp; Locations
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-5">
              Where Mr Shankar Practises
            </h2>

            <div className="space-y-4 text-sm sm:text-base text-slate-700 leading-relaxed mb-8">
              <p>
                Mr Shivakumar Shankar provides private hip and knee consultations and surgery at Nuffield Health Brentwood Hospital and Spire Hartswood Hospital in Essex.
              </p>
              <p>
                Nuffield Health Brentwood offers MAKO robotic-assisted hip and knee replacement, while Spire Hartswood offers conventional and computer-navigated joint replacement surgery.
              </p>
              <p>
                He also holds a substantive NHS Consultant appointment at Barking, Havering and Redbridge University Hospitals NHS Trust, practising at Queen's Hospital, Romford, and King George Hospital, Goodmayes.
              </p>
              <p>
                For hospital facilities, available treatments, locations and appointment information, visit the <a href="/hospitals-locations" className="font-bold text-[#1B4965] underline hover:text-[#0A192F]">Hospitals &amp; Locations</a> page.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
              <a
                href="/hospitals-locations"
                className="p-4 rounded-xl bg-slate-50 hover:bg-[#EAF1F6] border border-slate-200 hover:border-[#1B4965] transition-colors flex flex-col justify-between group"
              >
                <span className="font-bold text-slate-900 group-hover:text-[#1B4965] flex items-center justify-between">
                  <span>Hospitals &amp; Locations</span>
                  <ChevronRight size={14} className="text-slate-400 group-hover:text-[#1B4965]" />
                </span>
                <span className="text-[11px] text-slate-500 mt-1">Compare all private and NHS hospitals</span>
              </a>

              <a
                href="/nuffield-brentwood-hospital"
                className="p-4 rounded-xl bg-slate-50 hover:bg-[#EAF1F6] border border-slate-200 hover:border-[#1B4965] transition-colors flex flex-col justify-between group"
              >
                <span className="font-bold text-slate-900 group-hover:text-[#1B4965] flex items-center justify-between">
                  <span>Nuffield Health Brentwood</span>
                  <ChevronRight size={14} className="text-slate-400 group-hover:text-[#1B4965]" />
                </span>
                <span className="text-[11px] text-slate-500 mt-1">Private MAKO robotic &amp; conventional surgery</span>
              </a>

              <a
                href="/spire-hartswood-hospital"
                className="p-4 rounded-xl bg-slate-50 hover:bg-[#EAF1F6] border border-slate-200 hover:border-[#1B4965] transition-colors flex flex-col justify-between group"
              >
                <span className="font-bold text-slate-900 group-hover:text-[#1B4965] flex items-center justify-between">
                  <span>Spire Hartswood Hospital</span>
                  <ChevronRight size={14} className="text-slate-400 group-hover:text-[#1B4965]" />
                </span>
                <span className="text-[11px] text-slate-500 mt-1">Private optical navigation &amp; joint surgery</span>
              </a>

              <a
                href="/queens-hospital-romford"
                className="p-4 rounded-xl bg-slate-50 hover:bg-[#EAF1F6] border border-slate-200 hover:border-[#1B4965] transition-colors flex flex-col justify-between group"
              >
                <span className="font-bold text-slate-900 group-hover:text-[#1B4965] flex items-center justify-between">
                  <span>Queen's Hospital, Romford</span>
                  <ChevronRight size={14} className="text-slate-400 group-hover:text-[#1B4965]" />
                </span>
                <span className="text-[11px] text-slate-500 mt-1">BHRUT NHS trauma &amp; complex reconstruction</span>
              </a>

              <a
                href="/king-george-hospital-goodmayes"
                className="p-4 rounded-xl bg-slate-50 hover:bg-[#EAF1F6] border border-slate-200 hover:border-[#1B4965] transition-colors flex flex-col justify-between group"
              >
                <span className="font-bold text-slate-900 group-hover:text-[#1B4965] flex items-center justify-between">
                  <span>King George Hospital, Goodmayes</span>
                  <ChevronRight size={14} className="text-slate-400 group-hover:text-[#1B4965]" />
                </span>
                <span className="text-[11px] text-slate-500 mt-1">BHRUT NHS elective surgical hub</span>
              </a>

              <a
                href="/book-consultation"
                className="p-4 rounded-xl bg-[#EAF1F6] hover:bg-[#1B4965] border border-[#1B4965]/20 hover:border-[#1B4965] transition-colors flex flex-col justify-between group"
              >
                <span className="font-bold text-[#1B4965] group-hover:text-white flex items-center justify-between">
                  <span>Book Consultation</span>
                  <ChevronRight size={14} className="text-[#1B4965] group-hover:text-white" />
                </span>
                <span className="text-[11px] text-slate-600 group-hover:text-slate-200 mt-1">Arrange a private appointment in Brentwood</span>
              </a>
            </div>
          </div>

          <div className="mt-12 text-center">
            <button 
              onClick={onNavigateHome}
              className="text-slate-700 font-bold hover:text-[#1B4965] inline-flex items-center gap-2 text-sm cursor-pointer"
            >
              Back to Home &amp; Treatments <ChevronRight size={16} />
            </button>
          </div>

        </div>
      </section>

    </div>
  );
};

export default About;
