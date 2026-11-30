import React, { useEffect, useId, useState } from "react";
import {
  motion,
  AnimatePresence,
  animate,
  useMotionValue,
  useTransform,
} from "framer-motion";
import {
  CalendarCheck2,
  Check,
  ArrowRight,
  RotateCcw,
  Sparkles,
  ShieldCheck,
  Send,
  Users,
  BarChart3,
  GitBranch,
  Inbox,
} from "lucide-react";

type TabKey = "Smart Inbox" | "Workflow" | "Leads" | "Analytics";

interface Prospect {
  id: string;
  name: string;
  initials: string;
  role: string;
  status: "Interested" | "Replied" | "Connected";
  sentMsg: string;
  replyMsg: string;
  time: string;
}

const PROSPECTS: Prospect[] = [
  {
    id: "arjun",
    name: "Arjun Mehta",
    initials: "AM",
    role: "VP Sales · CloudScale",
    status: "Interested",
    sentMsg:
      "Hey Arjun, saw you're scaling outbound at CloudScale. Open to seeing how founders automate LinkedIn within safe daily limits?",
    replyMsg: "Looks great—open to a quick demo Thursday?",
    time: "2m ago",
  },
  {
    id: "priya",
    name: "Priya Kapoor",
    initials: "PK",
    role: "Founder · Metricly",
    status: "Replied",
    sentMsg:
      "Hi Priya, loved your post on founder-led sales. Built a safe sequence tool for lean teams—worth a 5-min look?",
    replyMsg: "Yes! Send over your calendar link for tomorrow.",
    time: "14m ago",
  },
  {
    id: "rohan",
    name: "Rohan Verma",
    initials: "RV",
    role: "Head of Growth · Finly",
    status: "Connected",
    sentMsg:
      "Hey Rohan, connecting with fellow SaaS growth leads in Bengaluru. Happy to share our latest outbound benchmarks.",
    replyMsg: "Thanks for connecting—curious how your safe limits work.",
    time: "1h ago",
  },
];

/* Animated Audio-Wave -> "pipeline" Word Reveal */
function PipelineWaveWord({ animKey }: { animKey: number }) {
  const bars = [12, 24, 34, 20, 32, 26, 16, 30, 22, 12];

  return (
    <span className="relative inline-flex items-center align-baseline">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-between px-0.5"
      >
        {bars.map((height, idx) => (
          <motion.span
            key={`${animKey}-bar-${idx}`}
            initial={{ scaleY: 0.2, opacity: 0.95 }}
            animate={{
              scaleY: [0.3, 1.15, 0.45, 0],
              opacity: [1, 1, 0.8, 0],
            }}
            transition={{
              duration: 0.85,
              delay: idx * 0.035,
              ease: "easeInOut",
            }}
            style={{ height }}
            className="w-[3px] rounded-full bg-gradient-to-t from-[#2E3EE5] to-sky-400 origin-center"
          />
        ))}
      </span>

      <motion.span
        key={`${animKey}-word`}
        initial={{ clipPath: "inset(0 100% 0 0)", opacity: 0.3 }}
        animate={{ clipPath: "inset(0 0% 0 0)", opacity: 1 }}
        transition={{ duration: 0.75, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
        className="text-[#2E3EE5] inline-block"
      >
        pipeline
      </motion.span>
    </span>
  );
}

/* Full-Bleed Mobile Backdrop: Sculptural Plane + Silky Atmospheric Air Wave + Enlarged Calendar */
function MobilePlaneBackdrop({ animKey }: { animKey: number }) {
  const uid = useId().replace(/:/g, "");
  const airOuterId = `m-airo-${uid}`;
  const airMidId = `m-airm-${uid}`;
  const airInnerId = `m-airi-${uid}`;
  const airCoreId = `m-airc-${uid}`;
  const airBlurOuterId = `m-abo-${uid}`;
  const airBlurMidId = `m-abm-${uid}`;
  const airBlurInnerId = `m-abi-${uid}`;
  const airBlurCoreId = `m-abc-${uid}`;
  const airConeClipId = `m-aclip-${uid}`;
  const wingTopId = `m-wtop-${uid}`;
  const wingBotId = `m-wbot-${uid}`;
  const foldLightId = `m-flight-${uid}`;
  const wingPulseGradId = `m-wpulse-${uid}`;
  const planeClipId = `m-pclip-${uid}`;
  const innerBloomId = `m-ibloom-${uid}`;
  const rimGlowId = `m-rglow-${uid}`;
  const softGlowId = `m-sglow-${uid}`;
  const crispGlowId = `m-cglow-${uid}`;

  return (
    <div
      aria-hidden="true"
      className="lg:hidden pointer-events-none absolute inset-0 z-0 overflow-hidden"
    >
      <svg
        viewBox="0 0 390 760"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full select-none"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          {/* Silky Atmospheric Air Wave Gradients (Softened & Tapered Outward) */}
          <linearGradient
            id={airOuterId}
            gradientUnits="userSpaceOnUse"
            x1="210"
            y1="340"
            x2="35"
            y2="790"
          >
            <stop offset="0%" stopColor="#7DD3FC" stopOpacity="0.48" />
            <stop offset="40%" stopColor="#38BDF8" stopOpacity="0.42" />
            <stop offset="75%" stopColor="#60A5FA" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
          </linearGradient>

          <linearGradient
            id={airMidId}
            gradientUnits="userSpaceOnUse"
            x1="210"
            y1="340"
            x2="35"
            y2="790"
          >
            <stop offset="0%" stopColor="#2E3EE5" stopOpacity="0.6" />
            <stop offset="45%" stopColor="#38BDF8" stopOpacity="0.52" />
            <stop offset="78%" stopColor="#2E3EE5" stopOpacity="0.24" />
            <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
          </linearGradient>

          <linearGradient
            id={airInnerId}
            gradientUnits="userSpaceOnUse"
            x1="210"
            y1="340"
            x2="35"
            y2="790"
          >
            <stop offset="0%" stopColor="#14207A" stopOpacity="0.68" />
            <stop offset="48%" stopColor="#2E3EE5" stopOpacity="0.56" />
            <stop offset="82%" stopColor="#3B82F6" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#2E3EE5" stopOpacity="0" />
          </linearGradient>

          <linearGradient
            id={airCoreId}
            gradientUnits="userSpaceOnUse"
            x1="210"
            y1="340"
            x2="35"
            y2="790"
          >
            <stop offset="0%" stopColor="#080D36" stopOpacity="0.78" />
            <stop offset="32%" stopColor="#0F185E" stopOpacity="0.66" />
            <stop offset="66%" stopColor="#1E2DB8" stopOpacity="0.36" />
            <stop offset="88%" stopColor="#2E3EE5" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#2E3EE5" stopOpacity="0" />
          </linearGradient>

          {/* Clip Path for Curved Tapered Triangle Cone */}
          <clipPath id={airConeClipId}>
            <path d="M 197 349 C 56 452, -34 600, -8 802 L 138 802 C 56 620, 108 472, 201 355 Z" />
          </clipPath>

          {/* Soft Atmospheric Gaussian Blur Filters */}
          <filter id={airBlurOuterId} x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="24" />
          </filter>

          <filter id={airBlurMidId} x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="14" />
          </filter>

          <filter id={airBlurInnerId} x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="7" />
          </filter>

          <filter id={airBlurCoreId} x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="3" />
          </filter>

          {/* Outward-Fading Wing Gradients (Darkest at Center Spine, Fading Outward into Brand Colors) */}
          <linearGradient
            id={wingTopId}
            gradientUnits="userSpaceOnUse"
            x1="226"
            y1="326"
            x2="194"
            y2="286"
          >
            <stop offset="0%" stopColor="#0D1554" stopOpacity="1" />
            <stop offset="22%" stopColor="#1E2DB8" stopOpacity="0.98" />
            <stop offset="50%" stopColor="#2E3EE5" stopOpacity="0.92" />
            <stop offset="78%" stopColor="#38BDF8" stopOpacity="0.72" />
            <stop offset="100%" stopColor="#BAE6FD" stopOpacity="0.32" />
          </linearGradient>

          <linearGradient
            id={wingBotId}
            gradientUnits="userSpaceOnUse"
            x1="236"
            y1="336"
            x2="269"
            y2="377"
          >
            <stop offset="0%" stopColor="#0D1554" stopOpacity="1" />
            <stop offset="24%" stopColor="#1E2DB8" stopOpacity="0.98" />
            <stop offset="52%" stopColor="#2E3EE5" stopOpacity="0.92" />
            <stop offset="80%" stopColor="#38BDF8" stopOpacity="0.72" />
            <stop offset="100%" stopColor="#BAE6FD" stopOpacity="0.32" />
          </linearGradient>

          <linearGradient
            id={foldLightId}
            gradientUnits="userSpaceOnUse"
            x1="196"
            y1="366"
            x2="276"
            y2="286"
          >
            <stop offset="0%" stopColor="#0A1042" stopOpacity="1" />
            <stop offset="55%" stopColor="#192796" stopOpacity="0.98" />
            <stop offset="100%" stopColor="#2E3EE5" stopOpacity="0.95" />
          </linearGradient>

          {/* Pure Outward-Fading Ambient Brand Aura */}
          <radialGradient id={wingPulseGradId} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#2E3EE5" stopOpacity="0.45" />
            <stop offset="45%" stopColor="#38BDF8" stopOpacity="0.32" />
            <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
          </radialGradient>

          {/* Clip Path Matching Exact Paper Plane Silhouette */}
          <clipPath id={planeClipId}>
            <polygon points="146,324 276,286 244,394 218,360 199,382 196,350" />
          </clipPath>

          <filter id={softGlowId} x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="14" />
          </filter>

          <filter id={innerBloomId} x="-35%" y="-35%" width="170%" height="170%">
            <feGaussianBlur stdDeviation="5.5" />
          </filter>

          <filter id={rimGlowId} x="-35%" y="-35%" width="170%" height="170%">
            <feGaussianBlur stdDeviation="3.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <filter id={crispGlowId} x="-35%" y="-35%" width="170%" height="170%">
            <feGaussianBlur stdDeviation="5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* 1. Soft Tapered Atmospheric Triangle Cone (Broad at Bottom, Tapering to a Point at Plane) */}
        <motion.path
          key={`${animKey}-air-outer`}
          d="M 198 348 C 52 448, -48 598, -28 805 L 165 805 C 68 625, 118 475, 202 356 Z"
          fill={`url(#${airOuterId})`}
          filter={`url(#${airBlurOuterId})`}
          initial={{ opacity: 0 }}
          animate={{ opacity: [0.24, 0.38, 0.24] }}
          transition={{ duration: 4.4, repeat: Infinity, ease: "easeInOut", delay: 0.45 }}
        />

        <motion.path
          key={`${animKey}-air-mid`}
          d="M 197 349 C 60 456, -24 602, 4 800 L 116 800 C 46 618, 98 470, 200 354 Z"
          fill={`url(#${airMidId})`}
          filter={`url(#${airBlurMidId})`}
          initial={{ opacity: 0 }}
          animate={{ opacity: [0.38, 0.56, 0.38] }}
          transition={{ duration: 4.0, repeat: Infinity, ease: "easeInOut", delay: 0.45 }}
        />

        <g clipPath={`url(#${airConeClipId})`}>
          <motion.path
            key={`${animKey}-air-flow-cyan`}
            d="M 196 351 C 64 462, -14 604, 54 798"
            stroke="#38BDF8"
            strokeWidth="48"
            strokeLinecap="round"
            strokeDasharray="200 380"
            filter={`url(#${airBlurMidId})`}
            initial={{ strokeDashoffset: 0, opacity: 0 }}
            animate={{ strokeDashoffset: [0, -580], opacity: 0.28 }}
            transition={{
              strokeDashoffset: { duration: 4.6, repeat: Infinity, ease: "linear", delay: 0.8 },
              opacity: { duration: 0.6, delay: 0.8 },
            }}
          />

          <motion.path
            key={`${animKey}-air-flow-royal`}
            d="M 196 350 C 68 460, -8 604, 52 795"
            stroke="#1E2DB8"
            strokeWidth="22"
            strokeLinecap="round"
            strokeDasharray="170 410"
            filter={`url(#${airBlurInnerId})`}
            initial={{ strokeDashoffset: 0, opacity: 0 }}
            animate={{ strokeDashoffset: [0, -580], opacity: 0.32 }}
            transition={{
              strokeDashoffset: { duration: 4.0, repeat: Infinity, ease: "linear", delay: 0.8 },
              opacity: { duration: 0.6, delay: 0.8 },
            }}
          />
        </g>

        <motion.path
          key={`${animKey}-air-inner`}
          d="M 196 350 C 66 460, -8 604, 28 796 L 78 796 C 24 612, 84 466, 198 352 Z"
          fill={`url(#${airInnerId})`}
          filter={`url(#${airBlurInnerId})`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.58 }}
          transition={{ duration: 0.9, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
        />

        <motion.path
          key={`${animKey}-air-core`}
          d="M 196 350 C 68 460, -2 604, 42 792 L 62 792 C 14 608, 76 464, 197 351 Z"
          fill={`url(#${airCoreId})`}
          filter={`url(#${airBlurCoreId})`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.68 }}
          transition={{ duration: 0.88, delay: 0.48, ease: [0.22, 1, 0.36, 1] }}
        />

        {/* 2. Enlarged Glowing Calendar Target (Hidden Until Plane Arrives, Then Pops In) */}
        <motion.g
          key={`${animKey}-cal`}
          initial={{ opacity: 0, scale: 0.35 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.12, type: "spring", stiffness: 380, damping: 16 }}
          style={{ transformOrigin: "310px 255px" }}
          filter={`url(#${crispGlowId})`}
        >
          <ellipse
            cx="310"
            cy="296"
            rx="42"
            ry="14"
            fill="#2E3EE5"
            opacity="0.28"
            filter={`url(#${softGlowId})`}
          />
          <rect
            x="264"
            y="212"
            width="92"
            height="86"
            rx="18"
            fill="#FFFFFF"
            fillOpacity="0.96"
            stroke="#2E3EE5"
            strokeWidth="2.8"
          />
          <line x1="264" y1="238" x2="356" y2="238" stroke="#2E3EE5" strokeWidth="2.8" />
          <line x1="289" y1="201" x2="289" y2="221" stroke="#2E3EE5" strokeWidth="4" strokeLinecap="round" />
          <line x1="331" y1="201" x2="331" y2="221" stroke="#2E3EE5" strokeWidth="4" strokeLinecap="round" />
          <motion.path
            key={`${animKey}-cal-check`}
            d="M 291 268 L 305 282 L 330 255"
            stroke="#2E3EE5"
            strokeWidth="4.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 0.35, delay: 1.26, ease: "easeOut" }}
          />
        </motion.g>

        {/* 3. Sculptural Paper Airplane: Darkest Center Spine Fading Outward into Brand Colors */}
        <motion.g
          key={`${animKey}-plane`}
          initial={{ opacity: 0, x: -110, y: 120, scale: 0.72 }}
          animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
          transition={{ duration: 0.85, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Pure Outward-Fading Brand Aura */}
          <motion.ellipse
            cx="212"
            cy="336"
            rx="68"
            ry="42"
            fill={`url(#${wingPulseGradId})`}
            filter={`url(#${softGlowId})`}
            animate={{ opacity: [0.4, 0.8, 0.4], scale: [0.96, 1.06, 0.96] }}
            transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut", delay: 1.0 }}
            style={{ transformOrigin: "212px 336px" }}
          />

          {/* Outward-Fading 3D Facets */}
          <polygon points="146,324 276,286 196,350" fill={`url(#${wingTopId})`} />
          <polygon points="196,350 276,286 199,382" fill="#090F3D" />
          <polygon points="199,382 218,360 276,286" fill={`url(#${foldLightId})`} />
          <polygon points="218,360 276,286 244,394" fill={`url(#${wingBotId})`} />

          {/* Soft Clipped Outward Edge Shimmer */}
          <g clipPath={`url(#${planeClipId})`}>
            <motion.polygon
              points="146,324 276,286 244,394 218,360 199,382 196,350"
              fill="none"
              stroke="#38BDF8"
              strokeWidth="6"
              strokeLinejoin="round"
              filter={`url(#${innerBloomId})`}
              animate={{ opacity: [0.22, 0.52, 0.22] }}
              transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut", delay: 1.0 }}
            />
          </g>

          {/* Softly Fading Outer Rim */}
          <motion.polygon
            points="146,324 276,286 244,394 218,360 199,382 196,350"
            fill="none"
            stroke="#7DD3FC"
            strokeWidth="1.1"
            strokeLinejoin="round"
            filter={`url(#${rimGlowId})`}
            animate={{ strokeOpacity: [0.35, 0.72, 0.35] }}
            transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut", delay: 1.0 }}
          />

          {/* Dark Center Spine Line (Focal Anchor) */}
          <line
            x1="196"
            y1="350"
            x2="276"
            y2="286"
            stroke="#0A1042"
            strokeWidth="4"
            strokeLinecap="round"
            opacity="0.55"
            filter={`url(#${innerBloomId})`}
          />
          <line
            x1="196"
            y1="350"
            x2="276"
            y2="286"
            stroke="#080D36"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <line
            x1="218"
            y1="360"
            x2="276"
            y2="286"
            stroke="#16238A"
            strokeWidth="1.2"
            strokeOpacity="0.85"
          />
        </motion.g>
      </svg>
    </div>
  );
}

/* Desktop Perfected Plane + Tapered Atmospheric Air Wave (0.0s-0.9s Flight -> Fades on Click) */
function DesktopFlightOverlay({
  animKey,
  fadingOut,
}: {
  animKey: number;
  fadingOut: boolean;
}) {
  const uid = useId().replace(/:/g, "");
  const airOuterId = `desk-airo-${uid}`;
  const airMidId = `desk-airm-${uid}`;
  const airInnerId = `desk-airi-${uid}`;
  const airCoreId = `desk-airc-${uid}`;
  const airBlurOuterId = `desk-abo-${uid}`;
  const airBlurMidId = `desk-abm-${uid}`;
  const airBlurInnerId = `desk-abi-${uid}`;
  const airBlurCoreId = `desk-abc-${uid}`;
  const airConeClipId = `desk-aclip-${uid}`;
  const trailMaskId = `desk-tmask-${uid}`;
  const wingTopId = `desk-wtop-${uid}`;
  const wingBotId = `desk-wbot-${uid}`;
  const foldLightId = `desk-flight-${uid}`;
  const wingPulseGradId = `desk-wpulse-${uid}`;
  const planeClipId = `desk-pclip-${uid}`;
  const innerBloomId = `desk-ibloom-${uid}`;
  const rimGlowId = `desk-rglow-${uid}`;
  const softGlowId = `desk-sglow-${uid}`;

  // Single continuous progress (0 -> 1) along M -170 545 C 8 520, 102 356, 212 268
  const progress = useMotionValue(0);

  useEffect(() => {
    progress.set(0);
    const controls = animate(progress, 1, {
      duration: 1.35,
      delay: 0.08,
      ease: [0.25, 0.85, 0.35, 1],
    });
    return () => controls.stop();
  }, [animKey, progress]);

  const evalBezier = (t: number) => {
    const mt = 1 - t;
    const x =
      mt * mt * mt * -170 +
      3 * mt * mt * t * 8 +
      3 * mt * t * t * 102 +
      t * t * t * 212;
    const y =
      mt * mt * mt * 545 +
      3 * mt * mt * t * 520 +
      3 * mt * t * t * 356 +
      t * t * t * 268;
    return { x, y };
  };

  const planeX = useTransform(progress, (t) => evalBezier(t).x - 212);
  const planeY = useTransform(progress, (t) => evalBezier(t).y - 268);
  const planeRotate = useTransform(progress, (t) => {
    const mt = 1 - t;
    const dx =
      3 * mt * mt * (8 - -170) +
      6 * mt * t * (102 - 8) +
      3 * t * t * (212 - 102);
    const dy =
      3 * mt * mt * (520 - 545) +
      6 * mt * t * (356 - 520) +
      3 * t * t * (268 - 356);
    return (Math.atan2(dy, dx) * 180) / Math.PI + 38.66;
  });
  const planeScale = useTransform(progress, (t) => 0.62 + 0.38 * t);
  const planeOpacity = useTransform(progress, (t) => Math.min(1, t / 0.14));

  return (
    <motion.div
      aria-hidden="true"
      initial={{ opacity: 1, scale: 1 }}
      animate={{ opacity: fadingOut ? 0 : 1, scale: fadingOut ? 0.96 : 1 }}
      transition={{ duration: 0.48, ease: "easeOut" }}
      className="pointer-events-none absolute inset-0 z-20 overflow-visible"
    >
      <svg
        viewBox="0 0 600 400"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full overflow-visible select-none"
        preserveAspectRatio="xMidYMid meet"
      >
        <defs>
          {/* Silky Atmospheric Air Wave Gradients (Along Curved Red Flight Path) */}
          <linearGradient
            id={airOuterId}
            gradientUnits="userSpaceOnUse"
            x1="212"
            y1="268"
            x2="-175"
            y2="545"
          >
            <stop offset="0%" stopColor="#7DD3FC" stopOpacity="0.48" />
            <stop offset="40%" stopColor="#38BDF8" stopOpacity="0.42" />
            <stop offset="75%" stopColor="#60A5FA" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
          </linearGradient>

          <linearGradient
            id={airMidId}
            gradientUnits="userSpaceOnUse"
            x1="212"
            y1="268"
            x2="-175"
            y2="545"
          >
            <stop offset="0%" stopColor="#2E3EE5" stopOpacity="0.6" />
            <stop offset="45%" stopColor="#38BDF8" stopOpacity="0.52" />
            <stop offset="78%" stopColor="#2E3EE5" stopOpacity="0.24" />
            <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
          </linearGradient>

          <linearGradient
            id={airInnerId}
            gradientUnits="userSpaceOnUse"
            x1="212"
            y1="268"
            x2="-175"
            y2="545"
          >
            <stop offset="0%" stopColor="#14207A" stopOpacity="0.68" />
            <stop offset="48%" stopColor="#2E3EE5" stopOpacity="0.56" />
            <stop offset="82%" stopColor="#3B82F6" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#2E3EE5" stopOpacity="0" />
          </linearGradient>

          <linearGradient
            id={airCoreId}
            gradientUnits="userSpaceOnUse"
            x1="212"
            y1="268"
            x2="-175"
            y2="545"
          >
            <stop offset="0%" stopColor="#080D36" stopOpacity="0.78" />
            <stop offset="32%" stopColor="#0F185E" stopOpacity="0.66" />
            <stop offset="66%" stopColor="#1E2DB8" stopOpacity="0.36" />
            <stop offset="88%" stopColor="#2E3EE5" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#2E3EE5" stopOpacity="0" />
          </linearGradient>

          {/* Clip Path for Curved Tapered Triangle Cone */}
          <clipPath id={airConeClipId}>
            <path d="M 212 267 C 98 350, -10 486, -200 520 L -140 592 C 36 548, 122 372, 214 272 Z" />
          </clipPath>

          {/* Progressive Mask Revealing Trail Strictly Behind the Plane Tail */}
          <mask
            id={trailMaskId}
            maskUnits="userSpaceOnUse"
            x="-260"
            y="180"
            width="560"
            height="480"
          >
            <motion.path
              key={`${animKey}-d-trail-mask`}
              d="M -170 545 C 8 520, 102 356, 212 268"
              stroke="#FFFFFF"
              strokeWidth="260"
              strokeLinecap="butt"
              style={{ pathLength: progress }}
            />
          </mask>

          {/* Soft Atmospheric Gaussian Blur Filters */}
          <filter id={airBlurOuterId} x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="24" />
          </filter>

          <filter id={airBlurMidId} x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="14" />
          </filter>

          <filter id={airBlurInnerId} x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="7" />
          </filter>

          <filter id={airBlurCoreId} x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="3" />
          </filter>

          {/* Outward-Fading Wing Gradients (Darkest at Center Spine, Fading Outward into Brand Colors) */}
          <linearGradient
            id={wingTopId}
            gradientUnits="userSpaceOnUse"
            x1="242"
            y1="244"
            x2="210"
            y2="204"
          >
            <stop offset="0%" stopColor="#0D1554" stopOpacity="1" />
            <stop offset="22%" stopColor="#1E2DB8" stopOpacity="0.98" />
            <stop offset="50%" stopColor="#2E3EE5" stopOpacity="0.92" />
            <stop offset="78%" stopColor="#38BDF8" stopOpacity="0.72" />
            <stop offset="100%" stopColor="#BAE6FD" stopOpacity="0.32" />
          </linearGradient>

          <linearGradient
            id={wingBotId}
            gradientUnits="userSpaceOnUse"
            x1="252"
            y1="254"
            x2="285"
            y2="295"
          >
            <stop offset="0%" stopColor="#0D1554" stopOpacity="1" />
            <stop offset="24%" stopColor="#1E2DB8" stopOpacity="0.98" />
            <stop offset="52%" stopColor="#2E3EE5" stopOpacity="0.92" />
            <stop offset="80%" stopColor="#38BDF8" stopOpacity="0.72" />
            <stop offset="100%" stopColor="#BAE6FD" stopOpacity="0.32" />
          </linearGradient>

          <linearGradient
            id={foldLightId}
            gradientUnits="userSpaceOnUse"
            x1="212"
            y1="284"
            x2="292"
            y2="204"
          >
            <stop offset="0%" stopColor="#0A1042" stopOpacity="1" />
            <stop offset="55%" stopColor="#192796" stopOpacity="0.98" />
            <stop offset="100%" stopColor="#2E3EE5" stopOpacity="0.95" />
          </linearGradient>

          {/* Pure Outward-Fading Ambient Brand Aura */}
          <radialGradient id={wingPulseGradId} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#2E3EE5" stopOpacity="0.45" />
            <stop offset="45%" stopColor="#38BDF8" stopOpacity="0.32" />
            <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
          </radialGradient>

          {/* Clip Path Matching Exact Paper Plane Silhouette */}
          <clipPath id={planeClipId}>
            <polygon points="162,242 292,204 260,312 234,278 215,300 212,268" />
          </clipPath>

          <filter id={softGlowId} x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="14" />
          </filter>

          <filter id={innerBloomId} x="-35%" y="-35%" width="170%" height="170%">
            <feGaussianBlur stdDeviation="5.5" />
          </filter>

          <filter id={rimGlowId} x="-35%" y="-35%" width="170%" height="170%">
            <feGaussianBlur stdDeviation="3.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* 1. Soft Tapered Atmospheric Triangle Cone Revealed Strictly Behind Plane Tail */}
        <g mask={`url(#${trailMaskId})`}>
          <path
            d="M 212 266 C 96 346, -18 470, -210 510 L -130 610 C 48 560, 128 380, 215 273 Z"
            fill={`url(#${airOuterId})`}
            filter={`url(#${airBlurOuterId})`}
            opacity={0.34}
          />

          <path
            d="M 212 267 C 98 350, -6 490, -195 526 L -145 586 C 32 544, 120 370, 214 271 Z"
            fill={`url(#${airMidId})`}
            filter={`url(#${airBlurMidId})`}
            opacity={0.5}
          />

          <g clipPath={`url(#${airConeClipId})`}>
            <motion.path
              key={`${animKey}-d-air-flow-cyan`}
              d="M 212 268 C 102 356, 8 520, -170 545"
              stroke="#38BDF8"
              strokeWidth="44"
              strokeLinecap="round"
              strokeDasharray="160 280"
              filter={`url(#${airBlurMidId})`}
              initial={{ strokeDashoffset: 0, opacity: 0.3 }}
              animate={{ strokeDashoffset: [0, -440], opacity: 0.3 }}
              transition={{
                strokeDashoffset: { duration: 3.6, repeat: Infinity, ease: "linear" },
                opacity: { duration: 0.3 },
              }}
            />

            <motion.path
              key={`${animKey}-d-air-flow-royal`}
              d="M 212 268 C 102 356, 8 520, -170 545"
              stroke="#1E2DB8"
              strokeWidth="20"
              strokeLinecap="round"
              strokeDasharray="130 310"
              filter={`url(#${airBlurInnerId})`}
              initial={{ strokeDashoffset: 0, opacity: 0.34 }}
              animate={{ strokeDashoffset: [0, -440], opacity: 0.34 }}
              transition={{
                strokeDashoffset: { duration: 3.2, repeat: Infinity, ease: "linear" },
                opacity: { duration: 0.3 },
              }}
            />
          </g>

          <path
            d="M 212 268 C 100 353, 2 506, -182 536 L -158 564 C 20 532, 112 364, 213 270 Z"
            fill={`url(#${airInnerId})`}
            filter={`url(#${airBlurInnerId})`}
            opacity={0.58}
          />

          <path
            d="M 212 268 C 101 355, 6 515, -174 542 L -166 551 C 12 524, 106 360, 213 269 Z"
            fill={`url(#${airCoreId})`}
            filter={`url(#${airBlurCoreId})`}
            opacity={0.68}
          />
        </g>

        {/* 2. Sculptural Paper Airplane Gliding Smoothly Along Curved Path Into Calendar Target */}
        <motion.g
          key={`${animKey}-d-plane`}
          style={{
            x: planeX,
            y: planeY,
            rotate: planeRotate,
            scale: planeScale,
            opacity: planeOpacity,
            transformOrigin: "212px 268px",
          }}
        >
          {/* Pure Outward-Fading Brand Aura */}
          <ellipse
            cx="228"
            cy="254"
            rx="68"
            ry="42"
            fill={`url(#${wingPulseGradId})`}
            filter={`url(#${softGlowId})`}
            opacity="0.72"
          />

          {/* Outward-Fading 3D Facets */}
          <polygon points="162,242 292,204 212,268" fill={`url(#${wingTopId})`} />
          <polygon points="212,268 292,204 215,300" fill="#090F3D" />
          <polygon points="215,300 234,278 292,204" fill={`url(#${foldLightId})`} />
          <polygon points="234,278 292,204 260,312" fill={`url(#${wingBotId})`} />

          {/* Soft Clipped Outward Edge Shimmer */}
          <g clipPath={`url(#${planeClipId})`}>
            <polygon
              points="162,242 292,204 260,312 234,278 215,300 212,268"
              fill="none"
              stroke="#38BDF8"
              strokeWidth="6"
              strokeLinejoin="round"
              filter={`url(#${innerBloomId})`}
              opacity="0.45"
            />
          </g>

          {/* Softly Fading Outer Rim */}
          <polygon
            points="162,242 292,204 260,312 234,278 215,300 212,268"
            fill="none"
            stroke="#7DD3FC"
            strokeWidth="1.1"
            strokeOpacity="0.65"
            strokeLinejoin="round"
            filter={`url(#${rimGlowId})`}
          />

          {/* Dark Center Spine Line (Focal Anchor) */}
          <line
            x1="212"
            y1="268"
            x2="292"
            y2="204"
            stroke="#0A1042"
            strokeWidth="4"
            strokeLinecap="round"
            opacity="0.55"
            filter={`url(#${innerBloomId})`}
          />
          <line
            x1="212"
            y1="268"
            x2="292"
            y2="204"
            stroke="#080D36"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <line
            x1="234"
            y1="278"
            x2="292"
            y2="204"
            stroke="#16238A"
            strokeWidth="1.2"
            strokeOpacity="0.85"
          />
        </motion.g>
      </svg>
    </motion.div>
  );
}

/* Desktop 3-Phase Hero Stage: Flight (0-0.9s) -> Click (0.9-1.15s) -> Morph into Smart Inbox (1.15-1.75s) */
function DesktopHeroStage({
  activeTab,
  setActiveTab,
  tabs,
  selectedProspect,
  setSelectedProspect,
  sequenceActive,
  setSequenceActive,
  animKey,
}: {
  activeTab: TabKey;
  setActiveTab: (t: TabKey) => void;
  tabs: { key: TabKey; mobileLabel: string; icon: React.ReactNode }[];
  selectedProspect: Prospect;
  setSelectedProspect: (p: Prospect) => void;
  sequenceActive: boolean;
  setSequenceActive: (v: boolean) => void;
  animKey: number;
}) {
  const [phase, setPhase] = useState<"flight" | "click" | "open">("flight");

  useEffect(() => {
    setPhase("flight");
    const clickTimer = window.setTimeout(() => setPhase("click"), 1450);
    const openTimer = window.setTimeout(() => setPhase("open"), 1900);
    return () => {
      window.clearTimeout(clickTimer);
      window.clearTimeout(openTimer);
    };
  }, [animKey]);

  return (
    <div
      id="preview"
      className="hidden lg:flex lg:col-span-6 relative z-10 min-h-[460px] items-center justify-center"
    >
      {phase !== "open" ? (
        <>
          {/* Centered Glowing Royal-Blue Calendar Target */}
          <div className="relative flex items-center justify-center">
            {/* Ambient Royal-Blue Glow Halo Behind Target */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-6 rounded-full bg-[#2E3EE5]/18 blur-2xl"
            />

            {/* Crisp Expanding Ripple Ring on Click (1.55s-2.0s) */}
            {phase === "click" && (
              <motion.span
                key={`${animKey}-click-ripple`}
                aria-hidden="true"
                initial={{ scale: 0.8, opacity: 0.8 }}
                animate={{ scale: 2.25, opacity: 0 }}
                transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
                className="pointer-events-none absolute inset-0 rounded-3xl border-2 border-[#2E3EE5] shadow-[0_0_24px_rgba(46,62,229,0.45)]"
              />
            )}

            <motion.div
              layoutId="desktop-hero-card"
              animate={
                phase === "click"
                  ? { scale: [1, 0.9, 1.05, 1] }
                  : { scale: 1 }
              }
              transition={{
                scale: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
                layout: { duration: 1.05, ease: [0.16, 1, 0.3, 1] },
              }}
              className="relative flex flex-col items-center justify-center gap-2.5 w-32 h-32 rounded-3xl bg-white border border-[#2E3EE5]/35 shadow-[0_18px_46px_rgba(46,62,229,0.24)]"
            >
              <div className="h-14 w-14 rounded-2xl bg-[#2E3EE5] text-white flex items-center justify-center shadow-lg shadow-[#2E3EE5]/35">
                <CalendarCheck2 className="w-7 h-7" />
              </div>
              <span className="text-[11px] font-semibold tracking-tight text-slate-800">
                Meeting Booked
              </span>
            </motion.div>
          </div>

          {/* Perfected Glowing Plane + Silky Tapered Air Wave (Fades Out on Click) */}
          <DesktopFlightOverlay
            key={`${animKey}-flight-overlay`}
            animKey={animKey}
            fadingOut={phase !== "flight"}
          />
        </>
      ) : (
        <motion.div
          layoutId="desktop-hero-card"
          transition={{ layout: { duration: 1.05, ease: [0.16, 1, 0.3, 1] } }}
          className="relative w-full"
        >
          {/* Floating "Meeting Booked" Badge */}
          <motion.div
            key={`${animKey}-desktop-cal`}
            initial={{ scale: 0.82, opacity: 0, y: 12 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            transition={{
              delay: 0.65,
              duration: 0.75,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="flex items-center gap-2.5 absolute -right-4 top-14 z-30 rounded-2xl bg-white border border-[#2E3EE5]/30 px-4 py-3 shadow-[0_12px_32px_rgba(46,62,229,0.24)]"
          >
            <div className="h-10 w-10 rounded-xl bg-[#2E3EE5] text-white flex items-center justify-center shadow-md shadow-[#2E3EE5]/30">
              <CalendarCheck2 className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-950">
                Meeting Booked
              </p>
              <p className="text-[11px] font-medium text-[#2E3EE5]">
                Arjun Mehta · Thu 2:30 PM
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
          >
            <ProductShowcaseCard
              activeTab={activeTab}
              setActiveTab={setActiveTab}
              tabs={tabs}
              selectedProspect={selectedProspect}
              setSelectedProspect={setSelectedProspect}
              sequenceActive={sequenceActive}
              setSequenceActive={setSequenceActive}
              animKey={animKey}
              tabLayoutId="desktopActiveTabUnderline"
            />
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}

export default function App() {
  const [activeTab, setActiveTab] = useState<TabKey>("Smart Inbox");
  const [selectedProspect, setSelectedProspect] = useState<Prospect>(PROSPECTS[0]);
  const [sequenceActive, setSequenceActive] = useState(true);
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [animKey, setAnimKey] = useState(0);

  const tabs: { key: TabKey; mobileLabel: string; icon: React.ReactNode }[] = [
    { key: "Smart Inbox", mobileLabel: "Inbox", icon: <Inbox className="w-3.5 h-3.5" /> },
    { key: "Workflow", mobileLabel: "Workflow", icon: <GitBranch className="w-3.5 h-3.5" /> },
    { key: "Leads", mobileLabel: "Leads", icon: <Users className="w-3.5 h-3.5" /> },
    { key: "Analytics", mobileLabel: "Analytics", icon: <BarChart3 className="w-3.5 h-3.5" /> },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-white text-slate-950 font-sans selection:bg-[#2E3EE5]/15 selection:text-[#2E3EE5] overflow-x-hidden">
      {/* FULL-SCREEN FIRST FOLD ON MOBILE (100dvh = Navbar + Hero) */}
      <div className="min-h-[100dvh] lg:min-h-0 flex flex-col">
        {/* 1. Clean Top Navigation Bar */}
        <header className="sticky top-0 z-30 bg-white/90 backdrop-blur-md border-b border-slate-100 shrink-0">
          <div className="max-w-6xl lg:max-w-[1380px] xl:max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 h-14 sm:h-16 flex items-center justify-between">
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                setAnimKey((k) => k + 1);
              }}
              className="flex items-center gap-2.5 group"
            >
              <div className="flex items-end gap-[2.5px] h-5">
                <span className="w-[3px] h-2.5 bg-[#2E3EE5] rounded-full transition-all group-hover:h-4" />
                <span className="w-[3px] h-5 bg-[#2E3EE5] rounded-full" />
                <span className="w-[3px] h-3.5 bg-[#2E3EE5] rounded-full transition-all group-hover:h-5" />
                <span className="w-[3px] h-4 bg-[#2E3EE5] rounded-full" />
              </div>
              <span className="text-lg sm:text-xl font-bold tracking-tight text-[#2E3EE5]">
                ampliflow
              </span>
            </a>

            <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
              <a href="#preview" className="hover:text-slate-950 transition">
                Product
              </a>
              <a href="#preview" className="hover:text-slate-950 transition">
                Workflow
              </a>
              <a href="#preview" className="hover:text-slate-950 transition">
                Pricing
              </a>
            </nav>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setAnimKey((k) => k + 1)}
                title="Replay hero choreography"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-[#2E3EE5] px-2.5 py-1.5 rounded-lg hover:bg-slate-50 transition cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Replay</span>
              </button>

              <button
                type="button"
                className="text-xs font-mono font-semibold text-slate-700 hover:text-[#2E3EE5] hover:border-[#2E3EE5]/40 px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-lg border border-slate-200 bg-white transition cursor-pointer"
              >
                [ SIGN IN ]
              </button>
            </div>
          </div>
        </header>

        {/* 2. Hero First-Fold (Fills Remaining Mobile Viewport Cleanly) */}
        <section className="relative flex-1 flex flex-col justify-between max-w-6xl lg:max-w-[1380px] xl:max-w-[1440px] w-full mx-auto px-5 sm:px-8 lg:px-12 pt-4 pb-5 lg:min-h-[calc(100dvh-4rem)] lg:flex lg:items-center lg:pt-6 lg:pb-24">
          {/* Mobile Full-Bleed Plane + Trail + Calendar Backdrop */}
          <MobilePlaneBackdrop animKey={animKey} />

          <div className="flex-1 flex flex-col justify-between lg:grid lg:grid-cols-12 lg:gap-12 xl:gap-16 lg:items-center lg:w-full">
            {/* LEFT / MOBILE FULL-VIEWPORT COLUMN */}
            <div className="lg:col-span-6 flex-1 flex flex-col justify-between lg:justify-center items-center text-center lg:items-start lg:text-left relative z-10">
              {/* Top Copy Block */}
              <div className="flex flex-col items-center lg:items-start shrink-0">
                {/* Circular-Orbit Glowing Pill */}
                <div className="relative inline-flex rounded-full p-[1.5px]">
                  {/* Soft Outer Luminous Halo */}
                  <span
                    aria-hidden="true"
                    className="pill-orbit-border pointer-events-none absolute -inset-[2px] rounded-full blur-[5px] opacity-75"
                  />
                  {/* Crisp Circular-Orbit Border Beam */}
                  <span
                    aria-hidden="true"
                    className="pill-orbit-border pointer-events-none absolute inset-0 rounded-full"
                  />
                  <div className="relative inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 lg:px-5 lg:py-2 text-xs sm:text-[13px] lg:text-sm shadow-xs">
                    <span className="inline-flex items-center gap-1.5 font-bold text-[#2E3EE5]">
                      <span className="h-2 w-2 rounded-full bg-[#2E3EE5] animate-pulse" />
                      LIVE
                    </span>
                    <span className="text-slate-300">·</span>
                    <span className="font-medium text-slate-800">
                      Founding member offer
                    </span>
                  </div>
                </div>

                {/* Headline with Audio-Wave -> "pipeline" Reveal */}
                <h1 className="mt-7 sm:mt-8 text-[32px] sm:text-5xl lg:text-[62px] xl:text-[72px] font-bold tracking-tight lg:tracking-[-0.03em] leading-[1.12] lg:leading-[1.06] text-slate-950">
                  Turn LinkedIn outreach into{" "}
                  <PipelineWaveWord animKey={animKey} />
                </h1>

                {/* Tight Subtext */}
                <p className="mt-2.5 sm:mt-3.5 lg:mt-5 text-[13px] sm:text-base lg:text-xl xl:text-[21px] text-slate-500 leading-relaxed max-w-[330px] sm:max-w-md lg:max-w-xl">
                  Safe, automated LinkedIn sequences that help founders and
                  sales teams{" "}
                  <span className="font-semibold text-slate-800">
                    book more meetings
                  </span>
                  .
                </p>
              </div>

              {/* Middle Open Stage Over Full-Bleed Mobile Backdrop */}
              <div className="lg:hidden flex-1 min-h-[180px]" aria-hidden="true" />

              {/* Bottom Action Zone (Anchored Cleanly Above Bottom of Screen) */}
              <div className="w-full max-w-md lg:max-w-xl xl:max-w-[600px] shrink-0 lg:mt-9">
                <form
                  onSubmit={handleSubmit}
                  className="w-full rounded-2xl bg-slate-50 border border-slate-200/90 p-2 lg:p-2.5 shadow-sm lg:shadow-md flex flex-col sm:flex-row gap-2 lg:gap-2.5"
                >
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (submitted) setSubmitted(false);
                    }}
                    placeholder="you@company.com"
                    aria-label="Work email"
                    className="w-full sm:flex-1 h-11 sm:h-12 lg:h-14 xl:h-[60px] px-4 lg:px-5 rounded-xl bg-white border border-slate-300 text-sm lg:text-base text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#2E3EE5] focus:ring-2 focus:ring-[#2E3EE5]/20 transition"
                  />
                  <button
                    type="submit"
                    className="w-full sm:w-auto h-11 sm:h-12 lg:h-14 xl:h-[60px] px-5 lg:px-8 rounded-xl bg-[#2E3EE5] hover:bg-[#2432C7] active:scale-[0.99] text-sm lg:text-base font-semibold lg:font-bold text-white shadow-lg shadow-[#2E3EE5]/25 transition inline-flex items-center justify-center gap-2 lg:gap-2.5 shrink-0 cursor-pointer"
                  >
                    {submitted ? (
                      <>
                        <Check className="w-4 h-4 lg:w-5 lg:h-5" />
                        Invite Sent
                      </>
                    ) : (
                      <>
                        Get 7 days free
                        <ArrowRight className="w-4 h-4 lg:w-5 lg:h-5" />
                      </>
                    )}
                  </button>
                </form>

                <p className="mt-2 lg:mt-3.5 text-center lg:text-left text-[11px] sm:text-xs lg:text-sm text-slate-400 flex items-center justify-center lg:justify-start gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 lg:w-4 lg:h-4 text-emerald-500 shrink-0" />
                  {submitted
                    ? "Check your inbox to activate your 7-day founding trial."
                    : "No credit card required · Safe LinkedIn limits built in"}
                </p>
              </div>
            </div>

            {/* DESKTOP RIGHT COLUMN: 3-Phase Flight -> Click -> Open Smart Inbox */}
            <DesktopHeroStage
              activeTab={activeTab}
              setActiveTab={setActiveTab}
              tabs={tabs}
              selectedProspect={selectedProspect}
              setSelectedProspect={setSelectedProspect}
              sequenceActive={sequenceActive}
              setSequenceActive={setSequenceActive}
              animKey={animKey}
            />
          </div>
        </section>
      </div>

      {/* MOBILE BELOW-THE-FOLD: Tabbed Product Showcase (Revealed on Scroll) */}
      <section className="lg:hidden px-5 pt-2 pb-14 max-w-md mx-auto">
        <div className="mb-3 flex items-center justify-between">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
            Live Product Preview
          </span>
          <span className="text-[11px] font-medium text-[#2E3EE5]">
            Tap tabs to explore
          </span>
        </div>
        <ProductShowcaseCard
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          tabs={tabs}
          selectedProspect={selectedProspect}
          setSelectedProspect={setSelectedProspect}
          sequenceActive={sequenceActive}
          setSequenceActive={setSequenceActive}
          animKey={animKey}
        />
      </section>
    </div>
  );
}

/* Shared Interactive Tabbed Product Showcase */
function ProductShowcaseCard({
  activeTab,
  setActiveTab,
  tabs,
  selectedProspect,
  setSelectedProspect,
  sequenceActive,
  setSequenceActive,
  animKey,
  tabLayoutId = "activeTabUnderline",
}: {
  activeTab: TabKey;
  setActiveTab: (t: TabKey) => void;
  tabs: { key: TabKey; mobileLabel: string; icon: React.ReactNode }[];
  selectedProspect: Prospect;
  setSelectedProspect: (p: Prospect) => void;
  sequenceActive: boolean;
  setSequenceActive: (v: boolean) => void;
  animKey: number;
  tabLayoutId?: string;
}) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white shadow-[0_20px_50px_rgba(15,23,42,0.08)] overflow-hidden">
      {/* Full-Width Segmented Tab Bar */}
      <div
        role="tablist"
        className="grid grid-cols-4 border-b border-slate-200 bg-slate-50/80"
      >
        {tabs.map((tab) => {
          const isActive = activeTab === tab.key;
          return (
            <button
              key={tab.key}
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveTab(tab.key)}
              className={`relative py-3.5 px-2 text-xs sm:text-[13px] font-medium transition flex items-center justify-center gap-1.5 cursor-pointer ${
                isActive
                  ? "bg-white text-[#2E3EE5] font-semibold"
                  : "text-slate-500 hover:text-slate-900"
              }`}
            >
              {tab.icon}
              <span className="sm:hidden">{tab.mobileLabel}</span>
              <span className="hidden sm:inline">{tab.key}</span>

              {isActive && (
                <motion.span
                  layoutId={tabLayoutId}
                  className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-[#2E3EE5]"
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Tab Body */}
      <div className="p-4 sm:p-6 min-h-[320px] bg-white">
        <AnimatePresence mode="wait">
          {activeTab === "Smart Inbox" && (
            <motion.div
              key="tab-inbox"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="grid grid-cols-1 md:grid-cols-12 gap-4"
            >
              <div className="md:col-span-5 space-y-2">
                <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-wider text-slate-400 px-1">
                  <span>Active Prospects</span>
                  <span className="text-[#2E3EE5]">3 Hot</span>
                </div>
                {PROSPECTS.map((p) => {
                  const selected = selectedProspect.id === p.id;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setSelectedProspect(p)}
                      className={`w-full text-left rounded-xl p-2.5 border transition flex items-center justify-between gap-2 cursor-pointer ${
                        selected
                          ? "border-[#2E3EE5]/40 bg-[#2E3EE5]/[0.04] shadow-xs"
                          : "border-slate-100 hover:border-slate-200 bg-slate-50/50"
                      }`}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <div className="h-8 w-8 rounded-full bg-[#2E3EE5]/10 text-[#2E3EE5] text-xs font-bold flex items-center justify-center shrink-0">
                          {p.initials}
                        </div>
                        <div className="min-w-0">
                          <p className="text-xs font-semibold text-slate-900 truncate">
                            {p.name}
                          </p>
                          <p className="text-[11px] text-slate-500 truncate">
                            {p.role}
                          </p>
                        </div>
                      </div>
                      <span
                        className={`text-[10px] font-semibold px-2 py-0.5 rounded-full shrink-0 ${
                          p.status === "Interested"
                            ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                            : p.status === "Replied"
                            ? "bg-sky-50 text-sky-700 border border-sky-200"
                            : "bg-slate-100 text-slate-600"
                        }`}
                      >
                        {p.status}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="md:col-span-7 rounded-xl border border-slate-200/80 bg-slate-50/50 p-3.5 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between pb-2.5 border-b border-slate-200/70">
                    <div>
                      <p className="text-xs font-bold text-slate-900">
                        {selectedProspect.name}
                      </p>
                      <p className="text-[11px] text-slate-500">
                        {selectedProspect.role}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full">
                      <Sparkles className="w-3 h-3" />
                      Auto-paused on reply
                    </span>
                  </div>

                  <div className="mt-3 space-y-2.5 text-xs">
                    <div className="ml-5 rounded-2xl rounded-tr-sm bg-[#2E3EE5] text-white px-3.5 py-2.5 leading-relaxed shadow-xs">
                      {selectedProspect.sentMsg}
                    </div>

                    <motion.div
                      key={`${animKey}-${selectedProspect.id}-reply`}
                      initial={{ opacity: 0, y: 8, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      transition={{ duration: 0.35, delay: 0.15 }}
                      className="mr-5 rounded-2xl rounded-tl-sm bg-white border border-slate-200 text-slate-800 px-3.5 py-2.5 leading-relaxed shadow-xs"
                    >
                      <span className="block text-[10px] font-medium text-slate-400 mb-0.5">
                        Prospect reply · {selectedProspect.time}
                      </span>
                      {selectedProspect.replyMsg}
                    </motion.div>
                  </div>
                </div>

                <div className="mt-3 pt-2.5 border-t border-slate-200/70 flex items-center justify-between text-[11px]">
                  <span className="text-slate-500">
                    Sequence stopped automatically
                  </span>
                  <span className="font-semibold text-[#2E3EE5] inline-flex items-center gap-1">
                    <Send className="w-3 h-3" />
                    Send calendar link
                  </span>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === "Workflow" && (
            <motion.div
              key="tab-workflow"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="space-y-3"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-bold text-slate-900">
                    Founder-Led Outbound Sequence
                  </p>
                  <p className="text-xs text-slate-500">
                    Smart rate limiting · 18 / 25 daily actions used
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSequenceActive(!sequenceActive)}
                  className={`px-3 py-1.5 rounded-full text-xs font-semibold transition cursor-pointer ${
                    sequenceActive
                      ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                      : "bg-slate-100 text-slate-600 border border-slate-200"
                  }`}
                >
                  {sequenceActive ? "● Active" : "Paused"}
                </button>
              </div>

              <div className="space-y-2.5 pt-1">
                {[
                  {
                    step: "Step 1 · Profile View & Warmup",
                    desc: "Visits target LinkedIn profile naturally before outreach",
                    badge: "142 completed",
                    done: true,
                  },
                  {
                    step: "Step 2 · Safe-Limit Connection Request",
                    desc: "Waits 24h · Sends personalized note (capped at 25/day)",
                    badge: "44.2% accepted",
                    done: true,
                  },
                  {
                    step: "Step 3 · Context-Aware Follow-Up",
                    desc: "Triggers 2 days after acceptance · Auto-halts on reply",
                    badge: "21.8% reply rate",
                    done: false,
                  },
                ].map((item) => (
                  <div
                    key={item.step}
                    className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50/70 p-3.5"
                  >
                    <div>
                      <p className="text-xs sm:text-sm font-semibold text-slate-900">
                        {item.step}
                      </p>
                      <p className="text-xs text-slate-500 mt-0.5">
                        {item.desc}
                      </p>
                    </div>
                    <span
                      className={`text-[11px] font-semibold px-2.5 py-1 rounded-lg shrink-0 ${
                        item.done
                          ? "bg-emerald-50 text-emerald-700"
                          : "bg-[#2E3EE5]/10 text-[#2E3EE5]"
                      }`}
                    >
                      {item.badge}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === "Leads" && (
            <motion.div
              key="tab-leads"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="space-y-2.5"
            >
              <div className="flex items-center justify-between text-xs text-slate-500 pb-1">
                <span>Verified LinkedIn ICP Leads</span>
                <span className="font-semibold text-slate-800">
                  312 in active campaign
                </span>
              </div>
              {[
                {
                  name: "Arjun Mehta",
                  company: "CloudScale · VP Sales",
                  stage: "Meeting Booked",
                  tone: "bg-emerald-50 text-emerald-700 border-emerald-200",
                },
                {
                  name: "Priya Kapoor",
                  company: "Metricly · Co-Founder",
                  stage: "Replied",
                  tone: "bg-sky-50 text-sky-700 border-sky-200",
                },
                {
                  name: "Rohan Verma",
                  company: "Finly · Head of Growth",
                  stage: "Connected",
                  tone: "bg-[#2E3EE5]/10 text-[#2E3EE5] border-[#2E3EE5]/20",
                },
                {
                  name: "Sneha Nair",
                  company: "StackPulse · CEO",
                  stage: "Profile Visited",
                  tone: "bg-slate-100 text-slate-600 border-slate-200",
                },
              ].map((lead) => (
                <div
                  key={lead.name}
                  className="flex items-center justify-between rounded-xl border border-slate-200/80 bg-slate-50/50 px-3.5 py-2.5"
                >
                  <div>
                    <p className="text-xs sm:text-sm font-semibold text-slate-900">
                      {lead.name}
                    </p>
                    <p className="text-xs text-slate-500">{lead.company}</p>
                  </div>
                  <span
                    className={`text-[11px] font-semibold px-2.5 py-1 rounded-full border ${lead.tone}`}
                  >
                    {lead.stage}
                  </span>
                </div>
              ))}
            </motion.div>
          )}

          {activeTab === "Analytics" && (
            <motion.div
              key="tab-analytics"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="grid grid-cols-2 gap-3"
            >
              {[
                {
                  label: "Connection Acceptance",
                  value: "44.2%",
                  sub: "+8.4% vs manual cold DMs",
                  bar: "w-[74%]",
                },
                {
                  label: "Positive Reply Rate",
                  value: "21.8%",
                  sub: "+5.1% this week",
                  bar: "w-[62%]",
                },
                {
                  label: "Meetings Booked",
                  value: "14",
                  sub: "Qualified founder calls",
                  bar: "w-[82%]",
                },
                {
                  label: "LinkedIn Safety Score",
                  value: "100%",
                  sub: "18/25 safe daily limit",
                  bar: "w-full",
                },
              ].map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-xl border border-slate-200 bg-slate-50/70 p-4"
                >
                  <p className="text-xs text-slate-500">{metric.label}</p>
                  <p className="mt-1 text-2xl font-bold text-slate-950">
                    {metric.value}
                  </p>
                  <div className="mt-2.5 h-1.5 w-full rounded-full bg-slate-200 overflow-hidden">
                    <div
                      className={`h-full rounded-full bg-[#2E3EE5] ${metric.bar}`}
                    />
                  </div>
                  <p className="mt-2 text-[11px] font-medium text-emerald-600">
                    {metric.sub}
                  </p>
                </div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
