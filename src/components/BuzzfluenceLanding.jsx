import { useState, useEffect, useRef } from "react";


const NAV_LINKS = ["Home", "About", "How It Works", "Campaigns", "Partners", "Team", "Contact"];

const STATS = [
  { value: "500+", label: "Influencers" },
  { value: "200+", label: "Brands" },
  { value: "50M+", label: "Reach" },
  { value: "98%", label: "Satisfaction" },
];

const PARTNERS = [
  { name: "Samiksha Sharma", role: "Content Creator", followers: "1.2M", niche: "Fashion & Lifestyle", image: "https://randomuser.me/api/portraits/women/1.jpg", channel: "https://youtube.com/@samikshasharma" },
  { name: "Aakanksha Singh", role: "Brand Ambassador", followers: "890K", niche: "Beauty & Wellness", image: "https://randomuser.me/api/portraits/women/2.jpg", channel: "https://youtube.com/@aakankshasingh" },
  { name: "Rohan Mehta", role: "Tech Influencer", followers: "2.1M", niche: "Tech & Gaming", image: "https://randomuser.me/api/portraits/men/3.jpg", channel: "https://youtube.com/@rohanmehta" },
  { name: "Priya Sharma", role: "Celebrity Partner", followers: "5.4M", niche: "Entertainment", image: "https://randomuser.me/api/portraits/women/4.jpg", channel: "https://youtube.com/@priyasharma" },
  { name: "Vikram Das", role: "Micro-Influencer", followers: "320K", niche: "Food & Travel", image: "https://randomuser.me/api/portraits/men/5.jpg", channel: "https://youtube.com/@vikramdas" },
  { name: "Neha Gupta", role: "Brand Creator", followers: "680K", niche: "Fitness & Health", image: "https://randomuser.me/api/portraits/women/6.jpg", channel: "https://youtube.com/@nehagupta" },
];

const YOUTUBE_CREATORS = [
  {
    name: "CarryMinati",
    subscribers: "40M+",
    niche: "Gaming & Comedy",
    image: "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=400&h=400&fit=crop",
    channel: "https://youtube.com/@CarryMinati",
    video: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    description: "India's biggest gaming creator with viral roast videos"
  },
  {
    name: "BB Ki Vines",
    subscribers: "26M+",
    niche: "Comedy & Entertainment",
    image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=400&h=400&fit=crop",
    channel: "https://youtube.com/@BBKiVines",
    video: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    description: "Multi-character comedy sketches that broke the internet"
  },
  {
    name: "Technical Guruji",
    subscribers: "23M+",
    niche: "Tech Reviews",
    image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=400&h=400&fit=crop",
    channel: "https://youtube.com/@TechnicalGuruji",
    video: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    description: "Honest tech reviews in Hindi reaching millions daily"
  },
  {
    name: "Ashish Chanchlani",
    subscribers: "29M+",
    niche: "Comedy Sketches",
    image: "https://images.unsplash.com/photo-1603575448878-868a20723f5d?w=400&h=400&fit=crop",
    channel: "https://youtube.com/@AshishChanchlaniVines",
    video: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    description: "Relatable comedy that connects with every Indian youth"
  },
];

const CAMPAIGNS = [
  { title: "Summer Glow", brand: "LuxeBeauty", reach: "12M", engagement: "8.4%", tag: "Beauty", color: "#FF6B35", image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=400&h=300&fit=crop", video: "https://www.youtube.com/embed/dQw4w9WgXcQ" },
  { title: "Tech Forward", brand: "NovaTech", reach: "22M", engagement: "6.1%", tag: "Technology", color: "#FFB800", image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=400&h=300&fit=crop", video: "https://www.youtube.com/embed/dQw4w9WgXcQ" },
  { title: "Urban Moves", brand: "StreetWear Co.", reach: "9M", engagement: "11.2%", tag: "Fashion", color: "#FF6B35", image: "https://images.unsplash.com/photo-1445205170230-053b83016050?w=400&h=300&fit=crop", video: "https://www.youtube.com/embed/dQw4w9WgXcQ" },
  { title: "Pure Living", brand: "GreenEarth", reach: "7M", engagement: "9.7%", tag: "Lifestyle", color: "#FFB800", image: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=400&h=300&fit=crop", video: "https://www.youtube.com/embed/dQw4w9WgXcQ" },
];

const TESTIMONIALS = [
  { text: "Buzzfluence transformed our brand visibility. The ROI was extraordinary — we saw 300% growth in engagement in just 2 months.", name: "Arjun Kapoor", company: "CEO, StyleHouse India", image: "https://randomuser.me/api/portraits/men/11.jpg", rating: 5 },
  { text: "Working with Buzzfluence is seamless. Their network of creators is unmatched and they truly understand the Indian market.", name: "Meera Nair", company: "CMO, TechBolt", image: "https://randomuser.me/api/portraits/women/12.jpg", rating: 5 },
  { text: "From micro to mega influencers, Buzzfluence connects brands with the right voices. Best marketing decision we ever made.", name: "Rahul Joshi", company: "Founder, EcoWear", image: "https://randomuser.me/api/portraits/men/13.jpg", rating: 5 },
];

const TEAM = [
  { name: "Dhruv Malhotra", role: "Founder & CEO", image: "https://randomuser.me/api/portraits/men/21.jpg", bio: "10+ years in digital marketing" },
  { name: "Prerna Singh", role: "Head of Talent", image: "https://randomuser.me/api/portraits/women/22.jpg", bio: "Ex-Meta talent manager" },
  { name: "Karan Bhatt", role: "Creative Director", image: "https://randomuser.me/api/portraits/men/23.jpg", bio: "Award-winning creative strategist" },
  { name: "Ananya Reddy", role: "Brand Strategy", image: "https://randomuser.me/api/portraits/women/24.jpg", bio: "IIM alumni, brand expert" },
];

const HOW_IT_WORKS_BRAND = [
  { step: "01", title: "Share Your Brief", desc: "Tell us your brand goals, target audience, budget, and campaign timeline.", color: "#FFB800", iconType: "brief" },
  { step: "02", title: "We Match You", desc: "Our expert team handpicks creators whose audience perfectly aligns with your brand.", color: "#FF6B35", iconType: "match" },
  { step: "03", title: "Content Creation", desc: "Selected influencers craft authentic, engaging content — all brand-approved.", color: "#FFB800", iconType: "create" },
  { step: "04", title: "Go Live & Track", desc: "Content goes live. You get real-time analytics tracking reach and conversions.", color: "#FF6B35", iconType: "launch" },
  { step: "05", title: "Scale & Repeat", desc: "We analyze results, optimize strategy, and scale what works.", color: "#FFB800", iconType: "scale" },
];

const HOW_IT_WORKS_CREATOR = [
  { step: "01", icon: "👤", title: "Apply & Get Listed", desc: "Sign up with your social profiles. Our team reviews your content, audience quality, and engagement rates.", color: "#FFB800" },
  { step: "02", icon: "🤝", title: "Brand Matching", desc: "We match you with brands that align with your niche, values, and audience demographics — no irrelevant collabs.", color: "#FF6B35" },
  { step: "03", icon: "💼", title: "Receive Briefs", desc: "Get detailed campaign briefs with clear deliverables, timelines, and creative freedom guidance.", color: "#FFB800" },
  { step: "04", icon: "🎬", title: "Create & Publish", desc: "Create your content with full creative control. Post on agreed dates. We handle brand approvals smoothly.", color: "#FF6B35" },
  { step: "05", icon: "💰", title: "Get Paid On Time", desc: "Receive your payment within agreed timelines. No chasing, no delays. We handle all brand payment coordination.", color: "#FFB800" },
];

const SOCIAL_LINKS = [
  { name: "Instagram", icon: "IG", href: "https://instagram.com/buzzfluencein", gradient: "linear-gradient(45deg, #f09433, #e6683c, #dc2743, #cc2366, #bc1888)", label: "@buzzfluencein" },
  { name: "Facebook", icon: "FB", href: "https://facebook.com/buzzfluence", gradient: "linear-gradient(135deg, #1877f2, #0d5bb5)", label: "Buzzfluence" },
  { name: "Threads", icon: "⊕", href: "https://threads.net/@buzzfluencein", gradient: "linear-gradient(135deg, #222, #555)", label: "@buzzfluencein" },
  { name: "Twitter/X", icon: "𝕏", href: "https://twitter.com/buzzfluencein", gradient: "linear-gradient(135deg, #14171a, #657786)", label: "@buzzfluencein" },
  { name: "LinkedIn", icon: "in", href: "https://linkedin.com/company/buzzfluence", gradient: "linear-gradient(135deg, #0077b5, #00a0dc)", label: "Buzzfluence" },
];


const FAQS = [
  { q: "What is Buzzfluence and how does it work?", a: "Buzzfluence is India's #1 influencer marketing agency based in Indore. We connect brands with authentic creators — from micro-influencers to mega celebrities. Brands share a brief, we match them with the right creators, manage the campaign end-to-end, and deliver measurable results." },
  { q: "How do I get my brand listed or start a campaign?", a: "Simply fill out the contact form or DM us on Instagram @buzzfluencein. Our team will schedule a call to understand your goals, budget, and target audience — and present a tailored influencer strategy within 48 hours." },
  { q: "I'm a content creator. How do I join Buzzfluence?", a: "Great! We welcome creators across all niches — fashion, tech, food, fitness, lifestyle, and more. Apply through our contact form selecting 'I'm a Creator'. We review your profile, audience quality, and engagement. If it's a good fit, we'll onboard you to our talent pool and start matching you with brands." },
  { q: "What platforms do you work with?", a: "We primarily work across Instagram, YouTube, and emerging short-form platforms. From Reels and Shorts to long-form videos, blog posts, and Stories — we design campaigns based on where your audience actually lives." },
  { q: "How much does a campaign cost?", a: "Campaign pricing depends on the scope, creator tier (nano/micro/macro/mega), platform, and duration. We work with budgets ranging from ₹25,000 for micro-influencer campaigns to multi-crore celebrity campaigns. Contact us for a custom quote." },
  { q: "How do you measure campaign success?", a: "We track reach, impressions, engagement rate, click-throughs, conversions, and ROI. After every campaign, you receive a detailed performance report with insights and recommendations for future campaigns." },
  { q: "Do you work with international brands?", a: "Yes! While we are based in India, we work with global brands targeting Indian audiences as well as Indian brands expanding internationally. Our creator network spans across Instagram, YouTube, and regional platforms." },
  { q: "How long does a typical campaign take?", a: "From brief to go-live, most campaigns are executed within 7–21 days depending on scale. Rush campaigns can be turned around in 3–5 days for an expedited fee." },
];
const HERO_WORDS = ["Brands", "Businesses", "Startups", "Products", "Campaigns"];

function AnimatedIcon({ type, color, size = 28 }) {
  const s = size;
  const icons = {
    brief: (
      <svg width={s} height={s} viewBox="0 0 48 48" fill="none">
        <style>{`
          @keyframes writeAnim { 0%,100%{stroke-dashoffset:60} 50%{stroke-dashoffset:0} }
          @keyframes blinkCursor { 0%,100%{opacity:1} 50%{opacity:0} }
          .write-line { stroke-dasharray:60; animation: writeAnim 2.5s ease-in-out infinite; }
          .cursor { animation: blinkCursor 1s infinite; }
        `}</style>
        <rect x="8" y="6" width="32" height="36" rx="4" stroke={color} strokeWidth="2.5" fill="none" />
        <line className="write-line" x1="15" y1="17" x2="33" y2="17" stroke={color} strokeWidth="2" strokeLinecap="round" />
        <line className="write-line" x1="15" y1="24" x2="33" y2="24" stroke={color} strokeWidth="2" strokeLinecap="round" style={{ animationDelay: "0.3s" }} />
        <line className="write-line" x1="15" y1="31" x2="26" y2="31" stroke={color} strokeWidth="2" strokeLinecap="round" style={{ animationDelay: "0.6s" }} />
        <circle className="cursor" cx="29" cy="31" r="1.5" fill={color} />
      </svg>
    ),
    match: (
      <svg width={s} height={s} viewBox="0 0 48 48" fill="none">
        <style>{`
          @keyframes pulseHeart { 0%,100%{transform:scale(1)} 50%{transform:scale(1.2)} }
          @keyframes orbitDot { 0%{transform:rotate(0deg) translateX(14px)} 100%{transform:rotate(360deg) translateX(14px)} }
          .heart-pulse { animation: pulseHeart 1.5s ease-in-out infinite; transform-origin: 24px 24px; }
          .orbit-dot { animation: orbitDot 3s linear infinite; transform-origin: 24px 24px; }
        `}</style>
        <g className="heart-pulse">
          <path d="M24 34s-12-7.5-12-15a8 8 0 0116 0 8 8 0 0116 0c0 7.5-12 15-12 15z" stroke={color} strokeWidth="2.5" fill="none" strokeLinejoin="round" />
        </g>
        <circle className="orbit-dot" cx="24" cy="10" r="2.5" fill={color} />
      </svg>
    ),
    create: (
      <svg width={s} height={s} viewBox="0 0 48 48" fill="none">
        <style>{`
          @keyframes sparkle { 0%,100%{opacity:0;transform:scale(0)} 50%{opacity:1;transform:scale(1)} }
          .sp1 { animation: sparkle 2s infinite; }
          .sp2 { animation: sparkle 2s infinite 0.4s; }
          .sp3 { animation: sparkle 2s infinite 0.8s; }
          @keyframes penMove { 0%,100%{transform:rotate(-10deg)} 50%{transform:rotate(10deg)} }
          .pen { animation: penMove 2s ease-in-out infinite; transform-origin: 32px 32px; }
        `}</style>
        <g className="pen">
          <path d="M14 38l4-4L36 16l-4-4L14 30l-2 10 2-2z" stroke={color} strokeWidth="2.5" fill="none" strokeLinejoin="round" />
          <path d="M32 12l4 4" stroke={color} strokeWidth="2.5" strokeLinecap="round" />
        </g>
        <circle className="sp1" cx="10" cy="12" r="2" fill={color} />
        <circle className="sp2" cx="40" cy="20" r="2" fill={color} />
        <circle className="sp3" cx="38" cy="38" r="2" fill={color} />
      </svg>
    ),
    launch: (
      <svg width={s} height={s} viewBox="0 0 48 48" fill="none">
        <style>{`
          @keyframes rocketUp { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-5px)} }
          @keyframes flameFlicker { 0%,100%{opacity:1;transform:scaleY(1)} 50%{opacity:0.6;transform:scaleY(0.7)} }
          .rocket { animation: rocketUp 2s ease-in-out infinite; transform-origin: 24px 24px; }
          .flame { animation: flameFlicker 0.6s ease-in-out infinite; transform-origin: 24px 34px; }
        `}</style>
        <g className="rocket">
          <path d="M24 8c0 0-10 10-10 20h6l-2 8h12l-2-8h6c0-10-10-20-10-20z" stroke={color} strokeWidth="2.5" fill="none" strokeLinejoin="round" />
          <circle cx="24" cy="22" r="3" stroke={color} strokeWidth="2" />
        </g>
        <g className="flame">
          <path d="M20 36c1 3 2.5 5 4 5s3-2 4-5" stroke={color} strokeWidth="2" strokeLinecap="round" fill="none" />
        </g>
      </svg>
    ),
    scale: (
      <svg width={s} height={s} viewBox="0 0 48 48" fill="none">
        <style>{`
          @keyframes barGrow { 0%{height:0;y:36} 100%{height:var(--h);y:var(--y)} }
          @keyframes arrowBounce { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-4px)} }
          .arrow-up { animation: arrowBounce 1.5s ease-in-out infinite; }
        `}</style>
        <rect x="8" y="28" width="8" height="12" rx="2" fill={color} opacity="0.6" />
        <rect x="20" y="20" width="8" height="20" rx="2" fill={color} opacity="0.8" />
        <rect x="32" y="10" width="8" height="30" rx="2" fill={color} />
        <g className="arrow-up">
          <polyline points="24,6 28,10 32,6" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <line x1="28" y1="6" x2="28" y2="10" stroke={color} strokeWidth="2.5" strokeLinecap="round" />
        </g>
      </svg>
    ),
    profile: (
      <svg width={s} height={s} viewBox="0 0 48 48" fill="none">
        <style>{`
          @keyframes profilePop { 0%,100%{transform:scale(1)} 50%{transform:scale(1.08)} }
          @keyframes checkDraw { 0%{stroke-dashoffset:20} 100%{stroke-dashoffset:0} }
          .pfp { animation: profilePop 2s ease-in-out infinite; transform-origin: 24px 18px; }
          .check { stroke-dasharray:20; animation: checkDraw 0.8s ease forwards 0.5s; }
        `}</style>
        <g className="pfp">
          <circle cx="24" cy="18" r="9" stroke={color} strokeWidth="2.5" fill="none" />
        </g>
        <path d="M8 42c0-8.8 7.2-16 16-16s16 7.2 16 16" stroke={color} strokeWidth="2.5" strokeLinecap="round" fill="none" />
        <circle cx="36" cy="12" r="7" fill="#0a0a0a" stroke={color} strokeWidth="1.5" />
        <polyline className="check" points="32,12 35,15 40,9" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </svg>
    ),
    pay: (
      <svg width={s} height={s} viewBox="0 0 48 48" fill="none">
        <style>{`
          @keyframes coinFloat { 0%,100%{transform:translateY(0) rotate(0deg)} 50%{transform:translateY(-6px) rotate(180deg)} }
          @keyframes shine { 0%,100%{opacity:0.3} 50%{opacity:1} }
          .coin { animation: coinFloat 2s ease-in-out infinite; transform-origin: 24px 24px; }
          .shine { animation: shine 1.5s ease-in-out infinite; }
        `}</style>
        <g className="coin">
          <circle cx="24" cy="24" r="14" stroke={color} strokeWidth="2.5" fill="none" />
          <text x="24" y="29" textAnchor="middle" fontSize="14" fontWeight="bold" fill={color} fontFamily="Montserrat">₹</text>
        </g>
        <line className="shine" x1="34" y1="10" x2="38" y2="6" stroke={color} strokeWidth="2" strokeLinecap="round" />
        <line className="shine" x1="38" y1="14" x2="42" y2="14" stroke={color} strokeWidth="2" strokeLinecap="round" style={{ animationDelay: "0.3s" }} />
        <line className="shine" x1="36" y1="18" x2="42" y2="20" stroke={color} strokeWidth="2" strokeLinecap="round" style={{ animationDelay: "0.6s" }} />
      </svg>
    ),
  };
  return icons[type] || icons.brief;
}


export default function BuzzfluenceLanding() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [contactForm, setContactForm] = useState({ name: "", email: "", message: "", type: "brand" });
  const [formSent, setFormSent] = useState(false);
  const [videoLoaded, setVideoLoaded] = useState(false);
  const [aboutVideoPlaying, setAboutVideoPlaying] = useState(false);
  const [activeTab, setActiveTab] = useState("brand");
  const [heroWordIdx, setHeroWordIdx] = useState(0);
  const [wordVisible, setWordVisible] = useState(true);
  const [selectedCreator, setSelectedCreator] = useState(null);
  const [openFaq, setOpenFaq] = useState(null);
  const videoRef = useRef(null);
  const aboutVideoRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveTestimonial((p) => (p + 1) % TESTIMONIALS.length);
    }, 4500);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const cycle = setInterval(() => {
      setWordVisible(false);
      setTimeout(() => {
        setHeroWordIdx(p => (p + 1) % HERO_WORDS.length);
        setWordVisible(true);
      }, 350);
    }, 2200);
    return () => clearInterval(cycle);
  }, []);

  const scrollTo = (id) => {
    const slug = id.toLowerCase().replace(/\s+/g, "-");
    document.getElementById(slug)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  const handleContact = (e) => {
    e.preventDefault();
    setFormSent(true);
    setTimeout(() => setFormSent(false), 4000);
  };

  const toggleAboutVideo = () => {
    if (aboutVideoRef.current) {
      if (aboutVideoPlaying) { aboutVideoRef.current.pause(); }
      else { aboutVideoRef.current.play(); }
      setAboutVideoPlaying(!aboutVideoPlaying);
    }
  };

  return (
    <div style={{ fontFamily: "'Clash Display', 'Cabinet Grotesk', 'Inter', sans-serif", background: "#0a0a0a", color: "#fff", overflowX: "hidden" }}>
      <style>{`
        @import url('https://api.fontshare.com/v2/css?f[]=clash-display@200,300,400,500,600,700,800&f[]=cabinet-grotesk@400,500,700,800&f[]=satoshi@400,500,700&display=swap');
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Space+Grotesk:wght@300;400;500;600;700&display=swap');
        
        *, *::before, *::after { margin: 0; padding: 0; box-sizing: border-box; }
        html { scroll-behavior: smooth; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: #0a0a0a; }
        ::-webkit-scrollbar-thumb { background: linear-gradient(180deg, #FFB800, #FF6B35); border-radius: 4px; }

        @keyframes fadeUp { from { opacity: 0; transform: translateY(40px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes slideDown { from { opacity: 0; transform: translateY(-20px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes wordIn { from { opacity: 0; transform: translateY(30px) rotateX(90deg); } to { opacity: 1; transform: translateY(0) rotateX(0); } }
        @keyframes wordOut { from { opacity: 1; transform: translateY(0) scale(1); } to { opacity: 0; transform: translateY(-30px) scale(0.9); } }
        @keyframes marquee { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }
        @keyframes pulseRing { 0% { transform: scale(1); opacity: 0.5; } 100% { transform: scale(2); opacity: 0; } }
        @keyframes floatAnim { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-15px); } }
        @keyframes glowPulse { 0%,100% { box-shadow: 0 0 20px rgba(255,184,0,0.2); } 50% { box-shadow: 0 0 60px rgba(255,184,0,0.6), 0 0 100px rgba(255,107,53,0.3); } }
        @keyframes shimmer { 0% { background-position: -200% center; } 100% { background-position: 200% center; } }
        @keyframes pingAnim { 0% { transform: scale(1); opacity: 0.8; } 100% { transform: scale(2.5); opacity: 0; } }
        @keyframes waBounce { 0%,100% { transform: translateY(0) scale(1); } 50% { transform: translateY(-10px) scale(1.05); } }
        @keyframes stepReveal { from { opacity: 0; transform: translateX(-40px); } to { opacity: 1; transform: translateX(0); } }
        @keyframes scaleIn { from { transform: scale(0.8); opacity: 0; } to { transform: scale(1); opacity: 1; } }
        @keyframes gradientShift { 0%,100% { background-position: 0% 50%; } 50% { background-position: 100% 50%; } }
        @keyframes textReveal { from { clip-path: inset(0 100% 0 0); } to { clip-path: inset(0 0 0 0); } }
        @keyframes borderGlow { 0%,100% { border-color: rgba(255,184,0,0.2); } 50% { border-color: rgba(255,184,0,0.6); } }

        .fade-up { animation: fadeUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
        .d1 { animation-delay: 0.1s; opacity: 0; }
        .d2 { animation-delay: 0.2s; opacity: 0; }
        .d3 { animation-delay: 0.35s; opacity: 0; }
        .d4 { animation-delay: 0.5s; opacity: 0; }
        .d5 { animation-delay: 0.65s; opacity: 0; }

        .marquee-wrap { overflow: hidden; white-space: nowrap; }
        .marquee-track { animation: marquee 25s linear infinite; display: inline-flex; gap: 0; }
        .marquee-track:hover { animation-play-state: paused; }

        .word-in { animation: wordIn 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) forwards; display: inline-block; perspective: 1000px; }
        .word-out { animation: wordOut 0.3s ease forwards; display: inline-block; }

        .btn-primary {
          background: linear-gradient(135deg, #FFB800 0%, #FF6B35 100%);
          color: #000; border: none; padding: 16px 36px;
          font-weight: 700; font-size: 16px; cursor: pointer; border-radius: 12px;
          letter-spacing: -0.02em; transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
          font-family: 'Clash Display', sans-serif;
          display: inline-flex; align-items: center; gap: 10px;
          position: relative; overflow: hidden;
          background-size: 200% auto;
        }
        .btn-primary:hover { 
          transform: translateY(-3px); 
          box-shadow: 0 20px 50px rgba(255,184,0,0.4);
          background-position: right center;
        }
        .btn-primary:active { transform: translateY(0); }

        .btn-ghost {
          background: transparent; color: #fff; 
          border: 2px solid rgba(255,255,255,0.2);
          padding: 15px 36px; font-weight: 600; font-size: 16px; cursor: pointer; 
          border-radius: 12px; transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
          font-family: 'Clash Display', sans-serif;
          display: inline-flex; align-items: center; gap: 10px;
          backdrop-filter: blur(10px);
        }
        .btn-ghost:hover { 
          border-color: #FFB800; color: #FFB800; 
          background: rgba(255,184,0,0.08);
          transform: translateY(-2px);
        }

        .nav-link {
          background: none; border: none; color: rgba(255,255,255,0.6); cursor: pointer;
          font-size: 14px; font-weight: 500; letter-spacing: -0.01em; 
          transition: all 0.3s; padding: 6px 0;
          font-family: 'Satoshi', sans-serif;
          position: relative;
        }
        .nav-link::after {
          content: '';
          position: absolute;
          bottom: 0; left: 0; width: 0; height: 2px;
          background: linear-gradient(90deg, #FFB800, #FF6B35);
          transition: width 0.3s ease;
        }
        .nav-link:hover { color: #FFB800; }
        .nav-link:hover::after { width: 100%; }

        input, textarea, select {
          background: rgba(255,255,255,0.03); 
          border: 2px solid rgba(255,255,255,0.08);
          color: #fff; padding: 16px 20px; border-radius: 12px;
          font-family: 'Satoshi', sans-serif; font-size: 15px; width: 100%;
          outline: none; transition: all 0.3s;
        }
        input:focus, textarea:focus, select:focus { 
          border-color: #FFB800; 
          box-shadow: 0 0 0 4px rgba(255,184,0,0.1);
          background: rgba(255,255,255,0.05);
        }
        input::placeholder, textarea::placeholder { color: rgba(255,255,255,0.25); }
        select option { background: #111; }

        .float { animation: floatAnim 5s ease-in-out infinite; }
        .glow-pulse { animation: glowPulse 3.5s ease-in-out infinite; }

        .partner-card { 
          transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1); 
          cursor: pointer;
        }
        .partner-card:hover { 
          transform: translateY(-12px); 
          border-color: #FFB800 !important; 
          box-shadow: 0 30px 60px rgba(255,184,0,0.15);
          background: rgba(255,184,0,0.05) !important;
        }

        .campaign-card { transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1); }
        .campaign-card:hover { 
          transform: translateY(-8px); 
          box-shadow: 0 30px 70px rgba(255,184,0,0.2) !important; 
        }
        .campaign-card:hover .c-img { transform: scale(1.1); }
        .c-img { transition: transform 0.5s cubic-bezier(0.16, 1, 0.3, 1); }

        .shimmer-text {
          background: linear-gradient(90deg, #FFB800 0%, #FF6B35 20%, #fff 40%, #FFB800 60%, #FF6B35 80%);
          background-size: 200% auto;
          -webkit-background-clip: text; -webkit-text-fill-color: transparent;
          background-clip: text;
          animation: shimmer 4s linear infinite;
        }

        .gradient-text {
          background: linear-gradient(135deg, #FFB800, #FF6B35);
          -webkit-background-clip: text; -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .social-icon-btn { transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1); text-decoration: none; }
        .social-icon-btn:hover { transform: translateY(-6px) scale(1.08); }

        .wa-float { animation: waBounce 3s ease-in-out infinite; }
        .wa-float:hover { animation: none !important; transform: scale(1.15) !important; }

        .step-item { 
          animation: stepReveal 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards; 
          opacity: 0; transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1); 
        }
        .step-item:hover { transform: translateY(-8px) translateX(4px); }

        .tab-pill { 
          font-family: 'Clash Display', sans-serif; font-weight: 700; 
          border: none; cursor: pointer; 
          transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1); 
        }

        .youtube-card {
          transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
          cursor: pointer;
        }
        .youtube-card:hover {
          transform: translateY(-10px);
          box-shadow: 0 40px 80px rgba(255,0,0,0.2);
          border-color: #ff0000 !important;
        }

        .modal-overlay {
          animation: fadeIn 0.3s ease;
        }
        .modal-content {
          animation: scaleIn 0.4s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .section-badge {
          display: inline-flex; align-items: center; gap: 8px;
          padding: 8px 20px; border-radius: 100px;
          background: rgba(255,184,0,0.08);
          border: 1px solid rgba(255,184,0,0.2);
          font-size: 12px; color: #FFB800;
          font-weight: 600; letter-spacing: 0.05em;
          text-transform: uppercase;
          margin-bottom: 1.5rem;
        }

        /* Mobile Responsive */
        .desktop-nav, .desktop-cta { display: flex; }
        .mob-menu-btn { display: none; }

        @media (max-width: 900px) {
          .desktop-nav { display: none !important; }
          .desktop-cta { display: none !important; }
          .mob-menu-btn { display: flex !important; }
        }
        @media (max-width: 860px) {
          .about-grid { grid-template-columns: 1fr !important; gap: 3rem !important; }
          .footer-grid { grid-template-columns: 1fr 1fr !important; gap: 2rem !important; }
          .footer-brand-col { grid-column: 1 / -1 !important; }
          .youtube-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 768px) {
         .hero-content-wrap { padding: 5.5rem 5% 20% !important; }
          .hero-h1 { font-size: clamp(36px, 9vw, 60px) !important; }
          .hero-stats { gap: 1.5rem !important; }
          .hero-btns { flex-direction: column !important; }
          .hero-btns .btn-primary,
          .hero-btns .btn-ghost { width: 100% !important; justify-content: center !important; }
          .partners-grid { grid-template-columns: repeat(2, 1fr) !important; }
          .campaigns-grid { grid-template-columns: 1fr !important; }
          .steps-grid { grid-template-columns: 1fr !important; }
          .team-grid { grid-template-columns: repeat(2, 1fr) !important; }
          .social-icons-grid { grid-template-columns: repeat(3, 1fr) !important; gap: 0.75rem !important; }
          .contact-name-email { grid-template-columns: 1fr !important; }
          .how-top { flex-direction: column !important; align-items: flex-start !important; gap: 1rem !important; }
          .section-pad { padding-left: 5% !important; padding-right: 5% !important; }
          .youtube-grid { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 520px) {
          .partners-grid { grid-template-columns: 1fr !important; }
          .team-grid { grid-template-columns: 1fr !important; }
          .social-icons-grid { grid-template-columns: repeat(2, 1fr) !important; }
          .footer-grid { grid-template-columns: 1fr !important; }
          .youtube-grid { grid-template-columns: 1fr !important; }
        }

        .mob-fullscreen {
          display: none; position: fixed; top: 0; left: 0; right: 0; bottom: 0;
          background: rgba(6,6,6,0.98); z-index: 300; backdrop-filter: blur(20px);
          flex-direction: column; align-items: center; justify-content: center; gap: 2rem;
          animation: slideDown 0.4s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .mob-fullscreen.open { display: flex; }
        .mob-nav-link {
          font-size: 28px; font-weight: 800; color: rgba(255,255,255,0.8);
          background: none; border: none; cursor: pointer; 
          font-family: 'Clash Display', sans-serif;
          letter-spacing: -0.02em; transition: all 0.3s;
        }
        .mob-nav-link:hover { color: #FFB800; transform: scale(1.05); }
      `}</style>

      {/* Floating WhatsApp */}
      <a
        href="https://wa.me/919876543210?text=Hi%20Buzzfluence!%20I%27d%20like%20to%20discuss%20a%20collaboration."
        target="_blank" rel="noopener noreferrer"
        className="wa-float"
        style={{
          position: "fixed", bottom: 30, right: 30, zIndex: 999,
          width: 60, height: 60, borderRadius: "50%",
          background: "linear-gradient(135deg, #25D366, #128C7E)",
          display: "flex", alignItems: "center", justifyContent: "center",
          boxShadow: "0 10px 40px rgba(37,211,102,0.5)", textDecoration: "none",
        }}
        title="Chat on WhatsApp"
      >
        <div style={{ position: "absolute", inset: -6, borderRadius: "50%", border: "3px solid rgba(37,211,102,0.4)", animation: "pingAnim 2.5s ease-out infinite" }} />
        <svg width="30" height="30" viewBox="0 0 24 24" fill="white">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
        </svg>
      </a>

      {/* Video Modal */}
      {selectedCreator && (
        <div className="modal-overlay" style={{
          position: "fixed", inset: 0, zIndex: 1000,
          background: "rgba(0,0,0,0.95)", backdropFilter: "blur(10px)",
          display: "flex", alignItems: "center", justifyContent: "center",
          padding: "5%"
        }} onClick={() => setSelectedCreator(null)}>
          <div className="modal-content" style={{
            width: "100%", maxWidth: 900, aspectRatio: "16/9",
            background: "#000", borderRadius: 16, overflow: "hidden",
            border: "2px solid rgba(255,0,0,0.3)"
          }} onClick={e => e.stopPropagation()}>
            <div style={{ position: "absolute", top: 20, right: 20, zIndex: 10 }}>
              <button onClick={() => setSelectedCreator(null)} style={{
                background: "rgba(0,0,0,0.8)", border: "2px solid rgba(255,255,255,0.3)",
                color: "#fff", width: 40, height: 40, borderRadius: "50%",
                cursor: "pointer", fontSize: 20, display: "flex",
                alignItems: "center", justifyContent: "center",
                transition: "all 0.3s"
              }}
                onMouseEnter={e => { e.currentTarget.style.background = "#ff0000"; e.currentTarget.style.borderColor = "#ff0000"; }}
                onMouseLeave={e => { e.currentTarget.style.background = "rgba(0,0,0,0.8)"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.3)"; }}
              >✕</button>
            </div>
            <iframe
              src={`${selectedCreator.video}?autoplay=1`}
              style={{ width: "100%", height: "100%" }}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </div>
      )}

      {/* Mobile Full Menu */}
      <div className={`mob-fullscreen ${menuOpen ? "open" : ""}`}>
        <button onClick={() => setMenuOpen(false)} style={{
          position: "absolute", top: 25, right: 25,
          background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)",
          cursor: "pointer", color: "rgba(255,255,255,0.6)", fontSize: 28,
          width: 50, height: 50, borderRadius: "50%",
          display: "flex", alignItems: "center", justifyContent: "center"
        }}>✕</button>
        {NAV_LINKS.map(link => (
          <button key={link} className="mob-nav-link" onClick={() => scrollTo(link)}>{link}</button>
        ))}
        <button className="btn-primary" style={{ marginTop: "1rem" }} onClick={() => scrollTo("contact")}>
          Get Started →
        </button>
      </div>

      {/* Navigation */}
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        padding: scrolled ? "14px 5%" : "24px 5%",
        background: scrolled ? "rgba(10,10,10,0.9)" : "transparent",
        backdropFilter: scrolled ? "blur(30px) saturate(180%)" : "none",
        borderBottom: scrolled ? "1px solid rgba(255,255,255,0.06)" : "none",
        display: "flex", alignItems: "center", justifyContent: "space-between",
        transition: "all 0.4s cubic-bezier(0.16, 1, 0.3, 1)",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, cursor: "pointer" }} onClick={() => scrollTo("home")}>
          <div style={{
            width: 42,
            height: 42,
            background: "linear-gradient(135deg, #FFB800, #FF6B35)",
            borderRadius: "12px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: "0 8px 25px rgba(255,184,0,0.3)"
          }}>
            {/* Clean, Scaled SVG Logo referencing your public folder asset */}
            <img
              src="/agency-logo.svg"
              alt="Buzzfluence Logo"
              style={{ width: "40px", height: "40px" }}
            />
          </div>
          <span style={{ fontWeight: 500, fontSize: 22, letterSpacing: "-0.01em", fontFamily: "'Clash Display', sans-serif" }}>
            Buzz<span className="gradient-text">fluence</span>
          </span>
        </div>
        <div className="desktop-nav" style={{ gap: "2rem", alignItems: "center" }}>
          {NAV_LINKS.map(link => (
            <button key={link} className="nav-link" onClick={() => scrollTo(link)}>{link}</button>
          ))}
        </div>
        <button className="btn-primary desktop-cta" style={{ padding: "12px 28px", fontSize: 14 }} onClick={() => scrollTo("contact")}>
          Get Started →
        </button>
        <button className="mob-menu-btn" onClick={() => setMenuOpen(true)} style={{
          background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)",
          cursor: "pointer", padding: 10, borderRadius: 10
        }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
            <div style={{ width: 26, height: 2.5, background: "#fff", borderRadius: 2 }} />
            <div style={{ width: 18, height: 2.5, background: "#FFB800", borderRadius: 2 }} />
            <div style={{ width: 26, height: 2.5, background: "#fff", borderRadius: 2 }} />
          </div>
        </button>
      </nav>

      {/* Hero Section */}
      <section id="home" style={{ position: "relative", minHeight: "100vh", display: "flex", alignItems: "flex-end" }}>
        <div style={{ position: "absolute", inset: 0, zIndex: 0, background: "#0a0a0a" }}>
          <video ref={videoRef} autoPlay muted loop playsInline onCanPlay={() => setVideoLoaded(true)}
            style={{ width: "100%", height: "100%", objectFit: "cover", opacity: videoLoaded ? 0.4 : 0, transition: "opacity 2s ease" }}>
            <source src="https://videos.pexels.com/video-files/7578545/7578545-hd_1920_1080_30fps.mp4" type="video/mp4" />
          </video>
          {!videoLoaded && <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg, #1a0a00, #0a0a0a 50%, #0f0800)" }} />}
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, #0a0a0a 0%, rgba(10,10,10,0.7) 40%, rgba(10,10,10,0.2) 100%)" }} />
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to right, rgba(10,10,10,0.9) 0%, transparent 60%)" }} />
          <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at 80% 30%, rgba(255,184,0,0.1) 0%, transparent 50%)" }} />
        </div>

        <div className="hero-content-wrap" style={{ position: "relative", zIndex: 1, padding: "0 5% 10%", width: "100%" }}>
          <div className="fade-up" style={{ display: "inline-flex", alignItems: "center", gap: 10, background: "rgba(255,184,0,0.1)", border: "1px solid rgba(255,184,0,0.3)", borderRadius: 100, padding: "8px 20px", marginBottom: "1rem" }}>
            <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#FFB800", display: "inline-block", animation: "glowPulse 2.5s infinite" }} />
            <span style={{ fontSize: 14, color: "#FFB800", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", fontFamily: "'Clash Display', sans-serif", }}>Central India's #1 Influencer Marketing Agency</span>
          </div>

          <h1 className="hero-h1 fade-up d1" style={{
            fontSize: "clamp(48px, 8vw, 96px)", fontWeight: 600, lineHeight: 0.95,
            letterSpacing: "-0.01em", marginBottom: "1.5rem", maxWidth: 900,
            fontFamily: "'Clash Display', sans-serif"
          }}>
            Amplify Your<br />
            <span style={{ color: "#FFB800", display: "inline-block", minWidth: "3.5ch", position: "relative" }}>
              <span className={wordVisible ? "word-in" : "word-out"} style={{ fontStyle: "italic" }}>{HERO_WORDS[heroWordIdx]}</span>
            </span>
            <br />
            <span style={{ color: "rgba(255,255,255,0.9)" }}>With Top Creators</span>
          </h1>

          <p className="fade-up d2" style={{
            fontSize: "clamp(16px, 2.2vw, 18px)", color: "rgba(255,255,255,0.5)",
            maxWidth: 500, lineHeight: 1.7, marginBottom: "2.5rem",
            fontFamily: "'Satoshi', sans-serif", fontWeight: 400
          }}>
            Buzzfluence connects brands with India's most authentic voices — from micro-creators to mega celebrities. Real reach. Real results. Zero guesswork.
          </p>

          <div className="hero-btns fade-up d3" style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
            <button className="btn-primary" onClick={() => scrollTo("contact")}>
              🚀 Boost Your Brand
            </button>
            <button className="btn-ghost" onClick={() => scrollTo("how-it-works")}>
              ▶ How It Works
            </button>
          </div>

          <div className="hero-stats fade-up d4" style={{ display: "flex", gap: "3rem", marginTop: "4rem", flexWrap: "wrap" }}>
            {STATS.map(s => (
              <div key={s.label}>
                <div style={{ fontSize: "clamp(24px, 4vw, 34px)", fontWeight: 800, color: "#FFB800", letterSpacing: "-0.03em", fontFamily: "'Clash Display', sans-serif" }}>{s.value}</div>
                <div style={{ fontSize: 12, color: "rgba(255,255,255,0.35)", textTransform: "uppercase", letterSpacing: "0.08em", marginTop: 4 }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Marquee */}
      <div style={{ background: "linear-gradient(90deg, #FFB800, #FF6B35, #FFB800)", padding: "15px 0", backgroundSize: "200% auto", animation: "gradientShift 3s ease infinite" }}>
        <div className="marquee-wrap">
          <div className="marquee-track">
            {[...Array(16)].map((_, i) => (
              <span key={i} style={{ fontSize: 13, fontWeight: 700, color: "#000", letterSpacing: "0.08em", textTransform: "uppercase", fontFamily: "'Clash Display', sans-serif", paddingRight: "4rem", fontStyle: "italic" }}>
                ⚡ Influencer Marketing &nbsp;•&nbsp; Brand Promotions &nbsp;•&nbsp; Celebrity Management &nbsp;•&nbsp; Talent Management &nbsp;•&nbsp; Reels & Shorts &nbsp;•&nbsp;
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* About Section */}
      <section id="about" className="section-pad" style={{ padding: "100px 5%", maxWidth: 1300, margin: "0 auto" }}>
        <div className="about-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "6rem", alignItems: "center" }}>
          <div>
            <div className="section-badge">About Us</div>
            <h2 style={{ fontSize: "clamp(36px, 5vw, 56px)", fontWeight: 500, letterSpacing: "-0.01em", lineHeight: 1.05, marginBottom: "1.8rem", fontFamily: "'Clash Display', sans-serif" }}>
              We're More Than<br /><span className="shimmer-text">an Agency</span>
            </h2>
            <p style={{ color: "rgba(255,255,255,0.5)", lineHeight: 1.8, fontSize: 16, marginBottom: "1.5rem", fontFamily: "'Satoshi', sans-serif" }}>
              Buzzfluence is a full-service influencer marketing agency based in <strong style={{ color: "#FFB800" }}>Indore, India</strong>. We specialize in connecting brands with creators who genuinely resonate with their target audience — driving awareness, engagement, and conversions.
            </p>
            <p style={{ color: "rgba(255,255,255,0.5)", lineHeight: 1.8, fontSize: 16, marginBottom: "2.5rem", fontFamily: "'Satoshi', sans-serif" }}>
              From promotional activities and brand campaigns to celebrity management and talent representation — we handle <em style={{ color: "rgba(255,255,255,0.8)" }}>every aspect</em> of your influencer marketing journey.
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", marginBottom: "2.5rem" }}>
              {["Influencer Marketing", "Brand Campaigns", "Celebrity Mgmt", "Talent Mgmt", "Reels & Shorts"].map(s => (
                <span key={s} style={{ fontSize: 13, background: "rgba(255,184,0,0.08)", border: "1px solid rgba(255,184,0,0.2)", color: "#FFB800", padding: "7px 16px", borderRadius: 100, fontWeight: 600, fontFamily: "'Satoshi', sans-serif", backdropFilter: "blur(10px)" }}>{s}</span>
              ))}
            </div>
            <button className="btn-primary" onClick={() => scrollTo("contact")}>Work With Us →</button>
          </div>

          <div style={{ position: "relative", borderRadius: 20, overflow: "hidden", background: "rgba(255,255,255,0.02)", border: "2px solid rgba(255,255,255,0.06)", aspectRatio: "16/9", cursor: "pointer" }} className="float" onClick={toggleAboutVideo}>
            <video ref={aboutVideoRef} style={{ width: "100%", height: "100%", objectFit: "cover" }} poster="https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=800&h=450&fit=crop">
              <source src="https://videos.pexels.com/video-files/4317712/4317712-uhd_2560_1440_25fps.mp4" type="video/mp4" />
            </video>
            {!aboutVideoPlaying && (
              <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.5)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <div className="glow-pulse" style={{ width: 80, height: 80, borderRadius: "50%", background: "rgba(255,184,0,0.12)", border: "3px solid #FFB800", display: "flex", alignItems: "center", justifyContent: "center", position: "relative" }}>
                  <div style={{ position: "absolute", inset: -6, borderRadius: "50%", border: "2px solid rgba(255,184,0,0.3)", animation: "pulseRing 2.5s ease-out infinite" }} />
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="#FFB800"><path d="M8 5v14l11-7z" /></svg>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="section-pad" style={{ padding: "100px 5%", background: "rgba(255,255,255,0.015)", borderTop: "1px solid rgba(255,255,255,0.04)" }}>
        <div style={{ maxWidth: 1300, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "3rem" }}>
            <div className="section-badge" style={{ marginBottom: "1.5rem" }}>Our Process</div>
            <h2 style={{ fontSize: "clamp(32px, 5vw, 52px)", fontWeight: 600, letterSpacing: "-0.01em", marginBottom: "1rem", fontFamily: "'Clash Display', sans-serif" }}>
              How Collaboration &amp;<br /><span className="shimmer-text">Promotion Works</span>
            </h2>
            <p style={{ color: "rgba(255,255,255,0.4)", fontSize: 16, maxWidth: 560, margin: "0 auto 2.5rem", fontFamily: "'Satoshi', sans-serif" }}>
              Whether you're a brand looking to scale or a creator ready to monetize — here's exactly how we make it happen.
            </p>
            <div style={{ display: "inline-flex", background: "rgba(255,255,255,0.03)", borderRadius: 14, padding: 5, border: "1px solid rgba(255,255,255,0.08)", backdropFilter: "blur(10px)" }}>
              {["brand", "creator"].map(tab => (
                <button key={tab} className="tab-pill" onClick={() => setActiveTab(tab)} style={{
                  padding: "12px 32px", borderRadius: 10, fontSize: 15,
                  color: activeTab === tab ? "#000" : "rgba(255,255,255,0.5)",
                  background: activeTab === tab ? "linear-gradient(135deg, #FFB800, #FF6B35)" : "transparent"
                }}>
                  {tab === "brand" ? "🏢 For Brands" : "🎬 For Creators"}
                </button>
              ))}
            </div>
          </div>

          <div className="steps-grid" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(230px, 1fr))", gap: "1.5rem" }}>
            {(activeTab === "brand" ? HOW_IT_WORKS_BRAND : HOW_IT_WORKS_CREATOR).map((step, i) => (
              <div key={`${activeTab}-${step.step}`} className="step-item" style={{ background: "rgba(255,255,255,0.02)", border: `2px solid ${step.color}15`, borderRadius: 16, padding: "2rem 1.5rem", position: "relative" }}
                onMouseEnter={e => { e.currentTarget.style.background = `${step.color}08`; e.currentTarget.style.borderColor = `${step.color}40`; e.currentTarget.style.transform = "translateY(-10px) translateX(5px)"; }}
                onMouseLeave={e => { e.currentTarget.style.background = "rgba(255,255,255,0.02)"; e.currentTarget.style.borderColor = `${step.color}15`; e.currentTarget.style.transform = "translateY(0)"; }}
              >
                <div style={{ position: "absolute", top: 18, right: 18, fontSize: 11, color: "rgba(255,255,255,0.12)", fontWeight: 800, letterSpacing: "0.05em" }}>{step.step}</div>
                <div style={{ width: 64, height: 64, borderRadius: 16, marginBottom: "1.2rem", background: `${step.color}12`, border: `2px solid ${step.color}25`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <AnimatedIcon type={step.iconType} color={step.color} size={32} />
                </div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 8, color: "#fff", letterSpacing: "-0.01em" }}>{step.title}</h3>
                <p style={{ fontSize: 13, color: "rgba(255,255,255,0.45)", lineHeight: 1.7 }}>{step.desc}</p>
              </div>
            ))}
          </div>

          <div style={{ textAlign: "center", marginTop: "3rem" }}>
            <button className="btn-primary" onClick={() => scrollTo("contact")}>
              {activeTab === "brand" ? "I'm a Brand — Let's Talk" : "I'm a Creator — Join Now"}
            </button>
          </div>
        </div>
      </section>

      {/* YouTube Creators Showcase */}
      <section className="section-pad" style={{ padding: "100px 5%", borderTop: "1px solid rgba(255,0,0,0.1)", background: "linear-gradient(180deg, rgba(255,0,0,0.03) 0%, transparent 100%)" }}>
        <div style={{ maxWidth: 1400, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "4rem" }}>
            <div className="section-badge" style={{ background: "rgba(255,0,0,0.1)", border: "1px solid rgba(255,0,0,0.3)", color: "#ff4444" }}>
              <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#ff0000", display: "inline-block", animation: "glowPulse 2s infinite" }} />
              YouTube Creators
            </div>
            <h2 style={{ fontSize: "clamp(32px, 5vw, 52px)", fontWeight: 500, letterSpacing: "-0.01em", marginBottom: "1rem", fontFamily: "'Clash Display', sans-serif" }}>
              India's Biggest <span className="gradient-text" style={{ WebkitTextFillColor: "#ff0000" }}>YouTube</span> Stars
            </h2>
            <p style={{ color: "rgba(255,255,255,0.4)", fontSize: 16, maxWidth: 600, margin: "0 auto", fontFamily: "'Satoshi', sans-serif" }}>
              Collaborating with the creators who define India's digital culture. Click to watch their content.
            </p>
          </div>

          <div className="youtube-grid" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "2rem" }}>
            {YOUTUBE_CREATORS.map(creator => (
              <div
                key={creator.name}
                className="youtube-card"
                onClick={() => setSelectedCreator(creator)}
                style={{
                  background: "rgba(255,255,255,0.02)",
                  border: "2px solid rgba(255,0,0,0.15)",
                  borderRadius: 20,
                  padding: "2rem",
                  cursor: "pointer",
                  position: "relative",
                  overflow: "hidden"
                }}
              >
                {/* Red glow effect */}
                <div style={{
                  position: "absolute", top: 0, left: 0, right: 0, height: 3,
                  background: "linear-gradient(90deg, transparent, #ff0000, #ff4444, #ff0000, transparent)",
                  opacity: 0.5
                }} />

                <div style={{ display: "flex", alignItems: "center", gap: 20, marginBottom: "1.5rem" }}>
                  <div style={{
                    width: 80, height: 80, borderRadius: "50%",
                    background: "linear-gradient(135deg, #ff0000, #ff4444)",
                    padding: 3, position: "relative"
                  }}>
                    <img
                      src={creator.image}
                      alt={creator.name}
                      style={{ width: "100%", height: "100%", borderRadius: "50%", objectFit: "cover" }}
                    />
                    <div style={{
                      position: "absolute", bottom: -2, right: -2,
                      width: 28, height: 28, borderRadius: "50%",
                      background: "#ff0000", display: "flex",
                      alignItems: "center", justifyContent: "center",
                      border: "2px solid #0a0a0a"
                    }}>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="white">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </div>
                  </div>
                  <div>
                    <h3 style={{ fontSize: 20, fontWeight: 800, marginBottom: 4, fontFamily: "'Clash Display', sans-serif", letterSpacing: "-0.02em" }}>
                      {creator.name}
                    </h3>
                    <p style={{ fontSize: 14, color: "#ff4444", fontWeight: 600, fontFamily: "'Satoshi', sans-serif" }}>
                      {creator.subscribers} Subscribers
                    </p>
                  </div>
                </div>

                <div style={{ marginBottom: "1.2rem" }}>
                  <span style={{
                    fontSize: 12, background: "rgba(255,0,0,0.1)",
                    border: "1px solid rgba(255,0,0,0.3)", color: "#ff6666",
                    padding: "5px 14px", borderRadius: 100, fontWeight: 600,
                    fontFamily: "'Satoshi', sans-serif"
                  }}>
                    {creator.niche}
                  </span>
                </div>

                <p style={{ fontSize: 14, color: "rgba(255,255,255,0.4)", lineHeight: 1.6, fontFamily: "'Satoshi', sans-serif", marginBottom: "1.5rem" }}>
                  {creator.description}
                </p>

                <div style={{ display: "flex", gap: 12 }}>
                  <a
                    href={creator.channel}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={e => e.stopPropagation()}
                    style={{
                      flex: 1, textDecoration: "none",
                      padding: "12px", borderRadius: 10,
                      background: "linear-gradient(135deg, #ff0000, #cc0000)",
                      color: "#fff", textAlign: "center",
                      fontWeight: 700, fontSize: 14,
                      fontFamily: "'Satoshi', sans-serif",
                      transition: "all 0.3s",
                      display: "flex", alignItems: "center",
                      justifyContent: "center", gap: 8
                    }}
                    onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 10px 30px rgba(255,0,0,0.3)"; }}
                    onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "none"; }}
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z" />
                    </svg>
                    YouTube
                  </a>
                  <button
                    onClick={e => { e.stopPropagation(); setSelectedCreator(creator); }}
                    style={{
                      padding: "12px 20px", borderRadius: 10,
                      background: "rgba(255,255,255,0.05)",
                      border: "2px solid rgba(255,255,255,0.1)",
                      color: "#fff", cursor: "pointer",
                      fontWeight: 600, fontSize: 14,
                      fontFamily: "'Satoshi', sans-serif",
                      transition: "all 0.3s"
                    }}
                    onMouseEnter={e => { e.currentTarget.style.borderColor = "#ff0000"; e.currentTarget.style.background = "rgba(255,0,0,0.1)"; }}
                    onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)"; e.currentTarget.style.background = "rgba(255,255,255,0.05)"; }}
                  >
                    ▶ Watch
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partners Section */}
      <section id="partners" className="section-pad" style={{ padding: "100px 5%", borderTop: "1px solid rgba(255,255,255,0.04)" }}>
        <div style={{ maxWidth: 1300, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "4rem" }}>
            <div className="section-badge">Our Network</div>
            <h2 style={{ fontSize: "clamp(32px, 5vw, 50px)", fontWeight: 500, letterSpacing: "-0.01em", marginBottom: "1rem", fontFamily: "'Clash Display', sans-serif" }}>
              Creators &amp; Partners
            </h2>
            <p style={{ color: "rgba(255,255,255,0.35)", fontSize: 16, fontFamily: "'Satoshi', sans-serif" }}>
              Collaborating with India's finest voices across every niche
            </p>
          </div>
          <div className="partners-grid" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: "1.5rem" }}>
            {PARTNERS.map(p => (
              <a key={p.name} href={p.channel} target="_blank" rel="noopener noreferrer" style={{ textDecoration: "none" }}>
                <div className="partner-card" style={{
                  background: "rgba(255,255,255,0.03)",
                  border: "2px solid rgba(255,255,255,0.06)",
                  borderRadius: 16, padding: "2rem 1.5rem",
                  textAlign: "center", cursor: "pointer"
                }}>
                  <div style={{ width: 88, height: 88, borderRadius: "50%", margin: "0 auto 1.2rem", padding: 3, background: "linear-gradient(135deg, #FFB800, #FF6B35)", overflow: "hidden", position: "relative" }}>
                    <img src={p.image} alt={p.name} style={{ width: "100%", height: "100%", borderRadius: "50%", objectFit: "cover" }} />
                    <div style={{
                      position: "absolute", bottom: 0, right: 0,
                      width: 24, height: 24, borderRadius: "50%",
                      background: "#ff0000", display: "flex",
                      alignItems: "center", justifyContent: "center",
                      border: "2px solid #0a0a0a"
                    }}>
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="white"><path d="M8 5v14l11-7z" /></svg>
                    </div>
                  </div>
                  <p style={{ fontWeight: 700, fontSize: 17, marginBottom: 5, color: "#fff", fontFamily: "'Clash Display', sans-serif" }}>{p.name}</p>
                  <p style={{ fontSize: 13, color: "#FFB800", marginBottom: 6, fontWeight: 600, fontFamily: "'Satoshi', sans-serif" }}>{p.role}</p>
                  <p style={{ fontSize: 12, color: "rgba(255,255,255,0.32)", marginBottom: 10, fontFamily: "'Satoshi', sans-serif" }}>{p.niche}</p>
                  <p style={{ fontSize: 14, color: "rgba(255,255,255,0.55)", fontWeight: 700, fontFamily: "'Clash Display', sans-serif" }}>{p.followers}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Campaigns Section */}
      <section id="campaigns" className="section-pad" style={{ padding: "100px 5%", background: "rgba(255,255,255,0.015)", borderTop: "1px solid rgba(255,255,255,0.04)" }}>
        <div style={{ maxWidth: 1300, margin: "0 auto" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "3rem", flexWrap: "wrap", gap: "1.5rem" }}>
            <div>
              <div className="section-badge">Latest Work</div>
              <h2 style={{ fontSize: "clamp(32px, 5vw, 50px)", fontWeight: 500, letterSpacing: "-0.01em", fontFamily: "'Clash Display', sans-serif" }}>
                Ongoing Campaigns
              </h2>
            </div>
            <button className="btn-ghost" style={{ fontSize: 14, padding: "12px 28px" }}>View All →</button>
          </div>
          <div className="campaigns-grid" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "2rem" }}>
            {CAMPAIGNS.map(c => (
              <div key={c.title} className="campaign-card" style={{
                background: "rgba(255,255,255,0.03)",
                border: "2px solid rgba(255,255,255,0.06)",
                borderRadius: 18, overflow: "hidden",
                cursor: "pointer"
              }} onClick={() => setSelectedCreator({ video: c.video })}>
                <div style={{ position: "relative", overflow: "hidden", height: 200 }}>
                  <img src={c.image} alt={c.title} className="c-img" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                  <div style={{ position: "absolute", top: 14, right: 14, background: "rgba(0,0,0,0.8)", borderRadius: 100, padding: "6px 14px", backdropFilter: "blur(10px)" }}>
                    <span style={{ fontSize: 12, color: c.color, fontWeight: 700, fontFamily: "'Satoshi', sans-serif" }}>{c.tag}</span>
                  </div>
                  <div style={{ position: "absolute", top: 14, left: 14, background: "rgba(0,200,80,0.15)", border: "1px solid rgba(0,255,100,0.3)", borderRadius: 100, padding: "5px 14px", backdropFilter: "blur(10px)" }}>
                    <span style={{ fontSize: 11, color: "#4eff91", fontWeight: 700, fontFamily: "'Satoshi', sans-serif" }}>● ACTIVE</span>
                  </div>
                </div>
                <div style={{ padding: "1.8rem" }}>
                  <h3 style={{ fontSize: 20, fontWeight: 800, marginBottom: 5, fontFamily: "'Clash Display', sans-serif" }}>{c.title}</h3>
                  <p style={{ fontSize: 13, color: "rgba(255,255,255,0.35)", marginBottom: "1.5rem", fontFamily: "'Satoshi', sans-serif" }}>by {c.brand}</p>
                  <div style={{ display: "flex", gap: "2rem" }}>
                    <div>
                      <p style={{ fontSize: 20, fontWeight: 800, color: "#FFB800", fontFamily: "'Clash Display', sans-serif" }}>{c.reach}</p>
                      <p style={{ fontSize: 11, color: "rgba(255,255,255,0.3)", textTransform: "uppercase", letterSpacing: "0.06em", marginTop: 2 }}>Reach</p>
                    </div>
                    <div>
                      <p style={{ fontSize: 20, fontWeight: 800, color: "#FF6B35", fontFamily: "'Clash Display', sans-serif" }}>{c.engagement}</p>
                      <p style={{ fontSize: 11, color: "rgba(255,255,255,0.3)", textTransform: "uppercase", letterSpacing: "0.06em", marginTop: 2 }}>Engagement</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section style={{ padding: "100px 5%", background: "rgba(255,184,0,0.03)", borderTop: "1px solid rgba(255,184,0,0.08)" }}>
        <div style={{ maxWidth: 900, margin: "0 auto", textAlign: "center" }}>
          <div className="section-badge" style={{ marginBottom: "3rem" }}>What Clients Say</div>
          <div style={{ position: "relative", minHeight: 300 }}>
            {TESTIMONIALS.map((t, i) => (
              <div key={i} style={{
                position: i === activeTestimonial ? "relative" : "absolute",
                top: 0, left: 0, right: 0,
                opacity: i === activeTestimonial ? 1 : 0,
                transition: "opacity 0.6s ease",
                pointerEvents: i === activeTestimonial ? "auto" : "none"
              }}>
                <div style={{ marginBottom: "1.5rem" }}>
                  {[...Array(t.rating)].map((_, idx) => <span key={idx} style={{ color: "#FFB800", fontSize: 20 }}>★</span>)}
                </div>
                <p style={{ fontSize: "clamp(17px, 3vw, 22px)", lineHeight: 1.6, color: "rgba(255,255,255,0.75)", fontStyle: "italic", marginBottom: "2.5rem", fontFamily: "'Satoshi', sans-serif" }}>
                  "{t.text}"
                </p>
                <div style={{ display: "flex", alignItems: "center", gap: 16, justifyContent: "center" }}>
                  <img src={t.image} alt={t.name} style={{ width: 60, height: 60, borderRadius: "50%", objectFit: "cover", border: "3px solid #FFB800" }} />
                  <div style={{ textAlign: "left" }}>
                    <p style={{ fontWeight: 700, fontSize: 17, fontFamily: "'Clash Display', sans-serif" }}>{t.name}</p>
                    <p style={{ fontSize: 13, color: "rgba(255,255,255,0.35)", marginTop: 4 }}>{t.company}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div style={{ display: "flex", gap: 10, justifyContent: "center", marginTop: "3rem" }}>
            {TESTIMONIALS.map((_, i) => (
              <button
                key={i}
                onClick={() => setActiveTestimonial(i)}
                style={{
                  width: i === activeTestimonial ? 32 : 10,
                  height: 10, borderRadius: 100, border: "none",
                  cursor: "pointer",
                  background: i === activeTestimonial ? "#FFB800" : "rgba(255,255,255,0.15)",
                  transition: "all 0.4s cubic-bezier(0.16, 1, 0.3, 1)"
                }}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section id="team" className="section-pad" style={{ padding: "100px 5%" }}>
        <div style={{ maxWidth: 1300, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "4rem" }}>
            <div className="section-badge">The Team</div>
            <h2 style={{ fontSize: "clamp(32px, 5vw, 50px)", fontWeight: 500, letterSpacing: "-0.01em", fontFamily: "'Clash Display', sans-serif" }}>
              Meet Our Leaders
            </h2>
          </div>
          <div className="team-grid" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))", gap: "2.5rem" }}>
            {TEAM.map(m => (
              <div key={m.name} style={{
                background: "rgba(255,255,255,0.02)",
                border: "2px solid rgba(255,255,255,0.06)",
                borderRadius: 18, padding: "2.5rem 2rem",
                textAlign: "center", transition: "all 0.4s cubic-bezier(0.16, 1, 0.3, 1)"
              }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(255,184,0,0.4)"; e.currentTarget.style.transform = "translateY(-10px)"; e.currentTarget.style.background = "rgba(255,184,0,0.03)"; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.06)"; e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.background = "rgba(255,255,255,0.02)"; }}
              >
                <div style={{ width: 100, height: 100, borderRadius: "50%", margin: "0 auto 1.5rem", padding: 3, background: "linear-gradient(135deg, #FFB800, #FF6B35)", overflow: "hidden" }}>
                  <img src={m.image} alt={m.name} style={{ width: "100%", height: "100%", borderRadius: "50%", objectFit: "cover" }} />
                </div>
                <p style={{ fontWeight: 800, fontSize: 19, marginBottom: 6, fontFamily: "'Clash Display', sans-serif" }}>{m.name}</p>
                <p style={{ fontSize: 14, color: "#FFB800", marginBottom: 10, fontWeight: 600, fontFamily: "'Satoshi', sans-serif" }}>{m.role}</p>
                <p style={{ fontSize: 13, color: "rgba(255,255,255,0.35)", lineHeight: 1.6, fontFamily: "'Satoshi', sans-serif" }}>{m.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Social Media Section */}
      <section className="section-pad" style={{ padding: "80px 5%", background: "rgba(255,255,255,0.015)", borderTop: "1px solid rgba(255,255,255,0.04)" }}>
        <div style={{ maxWidth: 900, margin: "0 auto", textAlign: "center" }}>
          <div className="section-badge">Follow Us</div>
          <h2 style={{ fontSize: "clamp(28px, 4vw, 44px)", fontWeight: 600, letterSpacing: "2px", marginBottom: "1rem", fontFamily: "'Clash Display', sans-serif" }}>
            Connect With <span className="shimmer-text">Buzzfluence</span>
          </h2>
          <p style={{ color: "rgba(255,255,255,0.35)", fontSize: 16, marginBottom: "3rem", fontFamily: "'Satoshi', sans-serif" }}>
            Stay updated with campaigns, creator spotlights &amp; industry insights
          </p>

          <div className="social-icons-grid" style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: "1.2rem", marginBottom: "3rem" }}>
            {SOCIAL_LINKS.map(s => (
              <a key={s.name} href={s.href} target="_blank" rel="noopener noreferrer" className="social-icon-btn">
                <div style={{
                  borderRadius: 16, padding: "1.5rem 0.5rem",
                  background: "rgba(255,255,255,0.03)",
                  border: "2px solid rgba(255,255,255,0.06)",
                  display: "flex", flexDirection: "column",
                  alignItems: "center", gap: 10,
                  transition: "all 0.3s cubic-bezier(0.16, 1, 0.3, 1)"
                }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(255,184,0,0.4)"; e.currentTarget.style.background = "rgba(255,255,255,0.06)"; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.06)"; e.currentTarget.style.background = "rgba(255,255,255,0.03)"; }}
                >
                  <div style={{ width: 52, height: 52, borderRadius: "50%", background: s.gradient, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: 18, color: "#fff", fontFamily: "'Clash Display', sans-serif", boxShadow: "0 8px 25px rgba(0,0,0,0.3)" }}>
                    {s.icon}
                  </div>
                  <p style={{ fontSize: 13, fontWeight: 700, color: "#fff", fontFamily: "'Clash Display', sans-serif" }}>{s.name}</p>
                  <p style={{ fontSize: 11, color: "rgba(255,255,255,0.3)", fontFamily: "'Satoshi', sans-serif" }}>{s.label}</p>
                </div>
              </a>
            ))}
          </div>

          <a href="https://wa.me/919876543210?text=Hi%20Buzzfluence!%20I%27d%20like%20to%20discuss%20a%20collaboration." target="_blank" rel="noopener noreferrer" style={{ textDecoration: "none", display: "inline-block" }}>
            <div style={{
              display: "inline-flex", alignItems: "center", gap: 16,
              background: "linear-gradient(135deg, #25D366, #128C7E)",
              borderRadius: 14, padding: "16px 32px",
              boxShadow: "0 10px 40px rgba(37,211,102,0.3)",
              cursor: "pointer", transition: "all 0.3s cubic-bezier(0.16, 1, 0.3, 1)"
            }}
              onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = "0 20px 60px rgba(37,211,102,0.5)"; }}
              onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 10px 40px rgba(37,211,102,0.3)"; }}
            >
              <svg width="26" height="26" viewBox="0 0 24 24" fill="white">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              <div style={{ textAlign: "left" }}>
                <p style={{ fontWeight: 800, fontSize: 16, color: "#fff", fontFamily: "'Clash Display', sans-serif" }}>Chat on WhatsApp</p>
                <p style={{ fontSize: 12, color: "rgba(255,255,255,0.75)", fontFamily: "'Satoshi', sans-serif" }}>We reply within minutes!</p>
              </div>
            </div>
          </a>
        </div>
      </section>

      {/* ─── FAQ SECTION ──────────────────────────────────────────────────────── */}
      <section id="faq" className="section-pad" style={{ padding: "100px 5%", borderTop: "1px solid rgba(255,255,255,0.04)" }}>
        <div style={{ maxWidth: 860, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "4rem" }}>
            <div className="section-badge">FAQs</div>
            <h2 style={{ fontSize: "clamp(28px, 5vw, 48px)", fontWeight: 500, letterSpacing: "2px", marginBottom: "1rem" }}>
              Frequently Asked <span className="shimmer-text">Questions</span>
            </h2>
            <p style={{ color: "rgba(255,255,255,0.4)", fontSize: 15, lineHeight: 1.8 }}>
              Everything you need to know about working with Buzzfluence.
            </p>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
            {FAQS.map((faq, i) => {
              const isOpen = openFaq === i;
              return (
                <div key={i} className={`faq-item ${isOpen ? "open" : ""}`} style={{ borderRadius: 14, overflow: "hidden", background: isOpen ? "rgba(255,184,0,0.03)" : "rgba(255,255,255,0.02)" }}
                  onClick={() => setOpenFaq(isOpen ? null : i)}>
                  <div style={{ padding: "1.4rem 1.8rem", display: "flex", justifyContent: "space-between", alignItems: "center", cursor: "pointer", gap: 16 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                      <div style={{ width: 32, height: 32, borderRadius: "50%", background: isOpen ? "linear-gradient(135deg, #FFB800, #FF6B35)" : "rgba(255,255,255,0.05)", border: `1px solid ${isOpen ? "transparent" : "rgba(255,255,255,0.1)"}`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, transition: "all 0.3s", fontSize: 12, fontWeight: 800, color: isOpen ? "#000" : "rgba(255,255,255,0.4)" }}>
                        {String(i + 1).padStart(2, "0")}
                      </div>
                      <p style={{ fontWeight: 600, fontSize: 15, color: isOpen ? "#FFB800" : "#fff", transition: "color 0.3s", lineHeight: 1.5 }}>{faq.q}</p>
                    </div>
                    <svg className={`faq-chevron ${isOpen ? "open" : ""}`} width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={isOpen ? "#FFB800" : "rgba(255,255,255,0.3)"} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
                      <polyline points="6 9 12 15 18 9" />
                    </svg>
                  </div>
                  {isOpen && (
                    <div className="faq-answer" style={{ padding: "0 1.8rem 1.6rem 5rem" }}>
                      <p style={{ color: "rgba(255,255,255,0.55)", fontSize: 14, lineHeight: 1.9 }}>{faq.a}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div style={{ textAlign: "center", marginTop: "3rem" }}>
            <p style={{ color: "rgba(255,255,255,0.35)", fontSize: 14, marginBottom: "1.5rem" }}>
              Still have questions? We're happy to help.
            </p>
            <button className="btn-primary" onClick={() => scrollTo("contact")}>Ask Us Directly →</button>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="section-pad" style={{ padding: "100px 5%", borderTop: "1px solid rgba(255,255,255,0.04)" }}>
        <div style={{ maxWidth: 700, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "3.5rem" }}>
            <div className="section-badge">Get In Touch</div>
            <h2 style={{ fontSize: "clamp(32px, 5vw, 50px)", fontWeight: 800, letterSpacing: "-0.04em", marginBottom: "1rem", fontFamily: "'Clash Display', sans-serif" }}>
              Let's Work<br /><span className="shimmer-text">Together</span>
            </h2>
            <p style={{ color: "rgba(255,255,255,0.35)", fontSize: 16, fontFamily: "'Satoshi', sans-serif" }}>Brand or creator — we'd love to hear from you.</p>
          </div>

          {formSent ? (
            <div style={{
              background: "rgba(255,184,0,0.06)", border: "2px solid rgba(255,184,0,0.25)",
              borderRadius: 18, padding: "4rem 2rem", textAlign: "center",
              animation: "scaleIn 0.5s cubic-bezier(0.16, 1, 0.3, 1)"
            }}>
              <div style={{ fontSize: 60, marginBottom: "1.5rem" }}>🐝</div>
              <h3 style={{ fontSize: 24, fontWeight: 800, marginBottom: "0.8rem", fontFamily: "'Clash Display', sans-serif" }}>Message Sent!</h3>
              <p style={{ color: "rgba(255,255,255,0.4)", fontSize: 15, fontFamily: "'Satoshi', sans-serif" }}>Our team will get back to you within 24 hours.</p>
            </div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: "1.2rem" }}>
              <div className="contact-name-email" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.2rem" }}>
                <input placeholder="Your Name" value={contactForm.name} onChange={e => setContactForm({ ...contactForm, name: e.target.value })} />
                <input type="email" placeholder="Email Address" value={contactForm.email} onChange={e => setContactForm({ ...contactForm, email: e.target.value })} />
              </div>
              <select value={contactForm.type} onChange={e => setContactForm({ ...contactForm, type: e.target.value })}>
                <option value="brand">🏢 I'm a Brand</option>
                <option value="creator">🎬 I'm a Creator / Influencer</option>
                <option value="collab">🤝 Collaboration Inquiry</option>
                <option value="other">💬 Other</option>
              </select>
              <textarea rows={5} placeholder="Tell us about your project, campaign idea, or how you'd like to collaborate..." value={contactForm.message} onChange={e => setContactForm({ ...contactForm, message: e.target.value })} />
              <button className="btn-primary" style={{ width: "100%", padding: "18px", fontSize: 16, justifyContent: "center" }} onClick={handleContact}>
                Send Message →
              </button>
              <p style={{ textAlign: "center", fontSize: 14, color: "rgba(255,255,255,0.25)", marginTop: 8, fontFamily: "'Satoshi', sans-serif" }}>
                Or DM us at{" "}
                <a href="https://instagram.com/buzzfluencein" style={{ color: "#FFB800", textDecoration: "none", fontWeight: 600 }}>@buzzfluencein</a>{" "}on Instagram
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="section-pad" style={{ padding: "70px 5% 40px", borderTop: "1px solid rgba(255,255,255,0.06)", background: "#080808" }}>
        <div style={{ maxWidth: 1300, margin: "0 auto" }}>
          <div className="footer-grid" style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: "4rem", marginBottom: "3.5rem" }}>
            <div className="footer-brand-col">
              <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: "1.2rem" }}>
                <div style={{ width: 38, height: 38, background: "linear-gradient(135deg, #FFB800, #FF6B35)", borderRadius: "10px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>🐝</div>
                <span style={{ fontWeight: 800, fontSize: 20, fontFamily: "'Clash Display', sans-serif" }}>
                  Buzz<span className="gradient-text">fluence</span>
                </span>
              </div>
              <p style={{ color: "rgba(255,255,255,0.28)", fontSize: 14, lineHeight: 1.8, maxWidth: 280, marginBottom: "1.8rem", fontFamily: "'Satoshi', sans-serif" }}>
                India's leading influencer marketing agency. Connecting brands with authentic creators since 2021.
              </p>
              <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                {SOCIAL_LINKS.map(s => (
                  <a key={s.name} href={s.href} target="_blank" rel="noopener noreferrer" className="social-icon-btn" style={{ textDecoration: "none" }}>
                    <div style={{
                      width: 38, height: 38, borderRadius: 10,
                      background: "rgba(255,255,255,0.05)",
                      border: "1px solid rgba(255,255,255,0.08)",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      fontSize: 14, fontWeight: 800,
                      color: "rgba(255,255,255,0.5)",
                      fontFamily: "'Clash Display', sans-serif",
                      transition: "all 0.3s"
                    }}
                      onMouseEnter={e => { e.currentTarget.style.background = s.gradient; e.currentTarget.style.color = "#fff"; e.currentTarget.style.borderColor = "transparent"; }}
                      onMouseLeave={e => { e.currentTarget.style.background = "rgba(255,255,255,0.05)"; e.currentTarget.style.color = "rgba(255,255,255,0.5)"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)"; }}
                    >{s.icon}</div>
                  </a>
                ))}
              </div>
            </div>
            {[
              { title: "Services", items: ["Influencer Marketing", "Brand Promotions", "Celebrity Management", "Talent Management", "Reels & Shorts"] },
              { title: "Company", items: ["About Us", "Our Team", "Campaigns", "Blog"] },
              { title: "Contact", items: ["buzzfluence.in", "DM on Instagram", "@buzzfluencein", "Indore, India"] },
            ].map(col => (
              <div key={col.title}>
                <p style={{ fontWeight: 500, fontSize: 15, marginBottom: "1.2rem", letterSpacing: "-0.02em", fontFamily: "'Clash Display', sans-serif" }}>{col.title}</p>
                {col.items.map(item => (
                  <p key={item} style={{
                    fontSize: 14, color: "rgba(255,255,255,0.28)", hover: { color: "#FFB800" }, lineHeight: 1.2, marginBottom: "0.7rem",
                    cursor: "pointer", transition: "all 0.3s", fontFamily: "'Satoshi', sans-serif"
                  }}
                    onMouseEnter={e => { e.target.style.color = "#FFB800"; e.target.style.transform = "translateX(5px)"; }}
                    onMouseLeave={e => { e.target.style.color = "rgba(255,255,255,0.28)"; e.target.style.transform = "translateX(0)"; }}
                  >{item}</p>
                ))}
              </div>
            ))}
          </div>
          <div style={{ borderTop: "1px solid rgba(255,255,255,0.05)", paddingTop: "2rem", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "1rem" }}>
            <p style={{ fontSize: 13, color: "rgba(255,255,255,0.18)", fontFamily: "'Satoshi', sans-serif" }}>© 2025 Buzzfluence. All rights reserved.</p>
            <p style={{ fontSize: 13, color: "rgba(255,255,255,0.18)", fontFamily: "'Satoshi', sans-serif" }}>Made with 🐝 in Indore, India</p>
          </div>
        </div>
      </footer>
    </div>
  );
}