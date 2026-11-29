
import React, { useEffect, useState, useId } from 'react';
import {
  Box,
  Typography,
  Container,
  Paper,
  ThemeProvider,
  createTheme,
  CssBaseline,
  Divider,
  Button
} from '@mui/material';

import {
  LocationOn,
  CheckCircle,
  FavoriteBorder,
  KeyboardArrowDown
} from '@mui/icons-material';

import { motion, AnimatePresence } from 'framer-motion';
import Tilt from 'react-parallax-tilt';

// ==========================================
// 1. LUXURY CAMBODIAN WEDDING THEME
// ==========================================

const theme = createTheme({
  palette: {
    primary: { main: '#4A3424' },
    secondary: { main: '#C5A880' },
    accent: { main: '#6B7A4D' },
    background: {
      default: '#1D1013',
      paper: 'rgba(255,255,255,0.85)'
    },
    text: {
      primary: '#2C1E16',
      secondary: '#5C4A3D'
    }
  },

  typography: {
    fontFamily: '"Battambang", sans-serif',

    h1: {
      fontFamily: '"Moul", serif',
      color: '#FDFBF7'
    },

    h2: {
      fontFamily: '"Moul", serif',
      color: '#FDFBF7'
    },

    h3: {
      fontFamily: '"Playfair Display", serif',
      fontStyle: 'italic'
    },

    script: {
      fontFamily: '"Great Vibes", cursive',
      color: '#C5A880'
    },

    body1: {
      fontWeight: 300,
      lineHeight: 1.8
    }
  }
});

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: 'easeOut' }
  }
};

// ==========================================
// 2. CAMBODIAN KHMER Kbach ORNAMENT
// ==========================================

const KhmerKbach = ({ size = 100, opacity = 0.7 }) => (
  <motion.svg
    initial={{ opacity: 0, scale: 0.7 }}
    animate={{ opacity, scale: 1 }}
    transition={{ duration: 1.5 }}
    width={size}
    height={size}
    viewBox="0 0 100 100"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <g
      stroke="#C5A880"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M50 95 C50 65 15 65 15 35 C15 15 35 5 50 25" />
      <path d="M50 95 C50 65 85 65 85 35 C85 15 65 5 50 25" />
      <path d="M50 95 C35 65 35 45 50 25 C65 45 65 65 50 95Z" />
      <path d="M15 35 Q35 35 40 55" />
      <path d="M85 35 Q65 35 60 55" />
      <path d="M50 25 Q35 5 25 20 Q40 25 50 25" />
      <path d="M50 25 Q65 5 75 20 Q60 25 50 25" />
      <path d="M50 45 Q35 35 30 45 Q40 55 50 45Z" />
      <path d="M50 45 Q65 35 70 45 Q60 55 50 45Z" />
      <circle cx="50" cy="25" r="3" fill="#C5A880" />
      <circle cx="50" cy="95" r="3" fill="#C5A880" />
    </g>
  </motion.svg>
);

// ==========================================
// 3. KHMER LOTUS FLOWER
// ==========================================

const KhmerLotus = ({ size = 70 }) => (
  <motion.svg
    initial={{ opacity: 0, scale: 0.5 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ duration: 1.5 }}
    width={size}
    height={size}
    viewBox="0 0 100 100"
    fill="none"
  >
    <g stroke="#C5A880" strokeWidth="1.5">
      <path d="M50 85 Q15 65 10 40 Q40 45 50 85Z" fill="#6B7A4D" />
      <path d="M50 85 Q85 65 90 40 Q60 45 50 85Z" fill="#6B7A4D" />
      <path d="M50 80 Q15 55 30 25 Q45 40 50 80Z" fill="#C5A880" />
      <path d="M50 80 Q85 55 70 25 Q55 40 50 80Z" fill="#C5A880" />
      <path d="M50 80 Q30 35 50 10 Q70 35 50 80Z" fill="#E5C99A" />
      <path d="M50 80 Q40 50 50 10" />
      <path d="M50 80 Q60 50 50 10" />
    </g>
  </motion.svg>
);

// ==========================================
// 4A. ANGKOR WAT KHMER HERITAGE ILLUSTRATION
// Decorative SVG silhouette inspired by the
// five central towers and surrounding galleries.
// ==========================================

const AngkorWatArt = ({ width = '100%', height = 150, opacity = 0.82 }) => (
  <svg
    width={width}
    height={height}
    viewBox="0 0 420 150"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    style={{ display: 'block', overflow: 'visible' }}
  >
    <g stroke="#D9B875" strokeWidth="1.6" strokeLinejoin="round" opacity={opacity}>
      {/* Ground and reflection */}
      <path d="M12 128 H408" strokeWidth="2" />
      <path d="M35 133 Q210 144 385 133" strokeOpacity=".45" />
      {/* Outer gallery and entrance */}
      <path d="M38 126 V91 H382 V126 M28 126 H392" />
      <path d="M50 91 V82 H370 V91" />
      <path d="M66 82 V74 H354 V82" />
      {/* Gallery columns */}
      {Array.from({ length: 13 }, (_, i) => (
        <path key={`col-${i}`} d={`M${72 + i * 23} 94 V124`} strokeOpacity=".8" />
      ))}
      {/* Central sanctuary base */}
      <path d="M145 125 V82 H275 V125 M132 82 H288 V76 H132 Z" />
      <path d="M158 76 V68 H262 V76 M170 68 V61 H250 V68" />
      {/* Five lotus-bud towers */}
      <path d="M193 61 C190 49 193 39 210 14 C227 39 230 49 227 61 Z" />
      <path d="M199 48 Q210 39 221 48 M202 39 Q210 32 218 39 M206 28 Q210 24 214 28" />
      <path d="M145 76 C143 65 146 57 160 37 C174 57 177 65 175 76 Z" />
      <path d="M151 63 Q160 55 169 63 M154 54 Q160 48 166 54" />
      <path d="M245 76 C243 65 246 57 260 37 C274 57 277 65 275 76 Z" />
      <path d="M251 63 Q260 55 269 63 M254 54 Q260 48 266 54" />
      <path d="M93 91 C91 81 94 74 106 57 C118 74 121 81 119 91 Z" />
      <path d="M98 81 Q106 74 114 81 M101 72 Q106 67 111 72" />
      <path d="M301 91 C299 81 302 74 314 57 C326 74 329 81 327 91 Z" />
      <path d="M306 81 Q314 74 322 81 M309 72 Q314 67 319 72" />
      {/* Decorative doorway and lintels */}
      <path d="M195 125 V94 Q210 76 225 94 V125" />
      <path d="M201 125 V97 Q210 86 219 97 V125" />
      <path d="M180 88 H240 M185 83 H235" />
      {/* Water and lotus motifs */}
      <path d="M80 139 Q92 132 104 139 Q116 146 128 139 M292 139 Q304 132 316 139 Q328 146 340 139" strokeOpacity=".65" />
      <path d="M20 126 Q30 118 40 126 M380 126 Q390 118 400 126" />
    </g>
    <g fill="#D9B875" opacity={opacity * 0.72}>
      <circle cx="210" cy="14" r="2.3" />
      <circle cx="160" cy="37" r="1.8" />
      <circle cx="260" cy="37" r="1.8" />
      <circle cx="106" cy="57" r="1.5" />
      <circle cx="314" cy="57" r="1.5" />
    </g>
  </svg>
);

// ==========================================
// 5. KHMER SILK-INSPIRED BORDER
// ==========================================

const KhmerSilkBorder = () => (
  <Box
    sx={{
      width: '100%',
      height: 12,
      background: `
        repeating-linear-gradient(
          90deg,
          #C5A880 0px,
          #C5A880 3px,
          transparent 3px,
          transparent 9px
        )
      `,
      opacity: 0.7,
      borderTop: '1px solid rgba(197,168,128,0.5)',
      borderBottom: '1px solid rgba(197,168,128,0.5)'
    }}
  />
);

// ==========================================
// 6. CAMBODIAN CEREMONIAL SILK CURTAIN
// Inspired by Khmer silk, sampot patterns and
// traditional gold ornamental details.
// ==========================================

const Curtain = () => (
  <Box
    sx={{
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      height: { xs: '390px', md: '500px' },
      zIndex: 2,
      pointerEvents: 'none',
      overflow: 'hidden',
      perspective: '900px'
    }}
  >
    {/* Deep red silk backdrop */}
    <Box
      sx={{
        position: 'absolute',
        inset: 0,
        background: 'linear-gradient(180deg, #321016 0%, #571D25 48%, rgba(55,20,24,0) 100%)',
        opacity: 0.96
      }}
    />

    {/* Left ceremonial silk panel */}
    <motion.div
      initial={{ x: 0 }}
      animate={{ x: '-7%' }}
      transition={{ duration: 2.2, ease: 'easeInOut' }}
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '53%',
        height: '100%',
        clipPath: 'polygon(0 0, 100% 0, 88% 100%, 0 88%)',
        background: `
          repeating-linear-gradient(135deg, transparent 0 18px, rgba(235,202,139,0.10) 19px 21px, transparent 22px 38px),
          repeating-linear-gradient(90deg,
            rgba(255,220,158,0.10) 0px,
            rgba(255,220,158,0.02) 9px,
            rgba(20,0,4,0.20) 20px,
            rgba(255,220,158,0.08) 31px),
          linear-gradient(105deg, #3C1019 0%, #7B2932 24%, #541923 58%, #2D0D15 100%)
        `,
        borderRight: '2px solid rgba(218,178,104,0.75)',
        boxShadow: 'inset -18px 0 28px rgba(12,0,2,0.35), 12px 0 35px rgba(0,0,0,0.35)'
      }}
    >
      <Box sx={{
        position: 'absolute', inset: '0 12px 0 12px',
        borderLeft: '1px solid rgba(231,197,128,0.35)',
        borderRight: '1px solid rgba(231,197,128,0.35)',
        background: 'repeating-linear-gradient(90deg, transparent 0 34px, rgba(231,197,128,0.10) 35px, transparent 37px)'
      }} />
      <Box sx={{ position: 'absolute', top: 18, left: 18, opacity: 0.92 }}>
        <KhmerKbach size={112} />
      </Box>
      <Box sx={{ position: 'absolute', bottom: 22, left: 18, opacity: 0.72, transform: 'rotate(12deg)' }}>
        <KhmerKbach size={95} />
      </Box>
      <Box sx={{
        position: 'absolute', bottom: 30, left: 0, width: '100%', height: 18,
        background: 'repeating-linear-gradient(90deg, transparent 0 13px, rgba(232,201,135,0.72) 14px 16px, transparent 17px 28px)',
        opacity: 0.7
      }} />
      <Box sx={{
        position: 'absolute', top: 0, right: 8, width: 9, height: '100%',
        background: 'repeating-linear-gradient(180deg, #E4C17C 0 5px, #7D542B 5px 8px, #F2D99D 8px 10px)',
        opacity: 0.9
      }} />
    </motion.div>

    {/* Right ceremonial silk panel */}
    <motion.div
      initial={{ x: 0 }}
      animate={{ x: '7%' }}
      transition={{ duration: 2.2, ease: 'easeInOut' }}
      style={{
        position: 'absolute',
        top: 0,
        right: 0,
        width: '53%',
        height: '100%',
        clipPath: 'polygon(0 0, 100% 0, 100% 88%, 12% 100%)',
        background: `
          repeating-linear-gradient(45deg, transparent 0 18px, rgba(235,202,139,0.10) 19px 21px, transparent 22px 38px),
          repeating-linear-gradient(90deg,
            rgba(255,220,158,0.08) 0px,
            rgba(255,220,158,0.02) 10px,
            rgba(20,0,4,0.20) 21px,
            rgba(255,220,158,0.08) 32px),
          linear-gradient(255deg, #3C1019 0%, #7B2932 24%, #541923 58%, #2D0D15 100%)
        `,
        borderLeft: '2px solid rgba(218,178,104,0.75)',
        boxShadow: 'inset 18px 0 28px rgba(12,0,2,0.35), -12px 0 35px rgba(0,0,0,0.35)'
      }}
    >
      <Box sx={{
        position: 'absolute', inset: '0 12px 0 12px',
        borderLeft: '1px solid rgba(231,197,128,0.35)',
        borderRight: '1px solid rgba(231,197,128,0.35)',
        background: 'repeating-linear-gradient(-90deg, transparent 0 34px, rgba(231,197,128,0.10) 35px, transparent 37px)'
      }} />
      <Box sx={{ position: 'absolute', top: 18, right: 18, opacity: 0.92, transform: 'scaleX(-1)' }}>
        <KhmerKbach size={112} />
      </Box>
      <Box sx={{ position: 'absolute', bottom: 22, right: 18, opacity: 0.72, transform: 'rotate(-12deg) scaleX(-1)' }}>
        <KhmerKbach size={95} />
      </Box>
      <Box sx={{
        position: 'absolute', bottom: 30, right: 0, width: '100%', height: 18,
        background: 'repeating-linear-gradient(90deg, transparent 0 13px, rgba(232,201,135,0.72) 14px 16px, transparent 17px 28px)',
        opacity: 0.7
      }} />
      <Box sx={{
        position: 'absolute', top: 0, left: 8, width: 9, height: '100%',
        background: 'repeating-linear-gradient(180deg, #E4C17C 0 5px, #7D542B 5px 8px, #F2D99D 8px 10px)',
        opacity: 0.9
      }} />
    </motion.div>

    {/* Traditional gold valance */}
    <Box
      sx={{
        position: 'absolute',
        top: 0,
        left: '4%',
        width: '92%',
        height: { xs: 42, md: 58 },
        zIndex: 3,
        borderBottom: '2px solid #E8C987',
        background: 'linear-gradient(180deg, #E9CF91 0%, #A97839 38%, #6D3D24 70%, #D9B66D 100%)',
        boxShadow: '0 8px 18px rgba(0,0,0,0.32)',
        clipPath: 'polygon(0 0, 100% 0, 100% 65%, 94% 100%, 88% 65%, 82% 100%, 76% 65%, 70% 100%, 64% 65%, 58% 100%, 52% 65%, 46% 100%, 40% 65%, 34% 100%, 28% 65%, 22% 100%, 16% 65%, 10% 100%, 4% 65%, 0 100%)'
      }}
    >
      <Box sx={{
        position: 'absolute', inset: '7px 0 auto', height: 2,
        background: 'rgba(255,245,207,0.85)'
      }} />
      <Box sx={{
        position: 'absolute', inset: '14px 0 auto', height: 1,
        background: 'rgba(75,35,20,0.45)'
      }} />
    </Box>

    {/* Angkor Wat heritage silhouette in the curtain opening */}
    <Box
      sx={{
        position: 'absolute',
        zIndex: 3,
        top: { xs: 104, md: 128 },
        left: '50%',
        transform: 'translateX(-50%)',
        width: { xs: '78%', md: '54%' },
        maxWidth: 520,
        opacity: 0.62,
        filter: 'drop-shadow(0 3px 10px rgba(0,0,0,0.42))'
      }}
    >
      <AngkorWatArt height={140} opacity={0.92} />
    </Box>

    {/* Center Khmer ornamental medallion */}
    <Box
      sx={{
        position: 'absolute',
        zIndex: 5,
        top: { xs: 34, md: 46 },
        left: '50%',
        transform: 'translateX(-50%)',
        width: { xs: 82, md: 108 },
        height: { xs: 82, md: 108 },
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: '50%',
        border: '2px solid #E8C987',
        background: 'radial-gradient(circle, #8B4B35 0%, #5B2027 62%, #321016 100%)',
        boxShadow: '0 5px 22px rgba(0,0,0,0.4), inset 0 0 0 4px rgba(232,201,135,0.18)'
      }}
    >
      <KhmerKbach size={72} opacity={0.95} />
    </Box>

    {/* Gold tie-backs with traditional textile bands */}
    <Box sx={{
      position: 'absolute',
      zIndex: 4,
      top: { xs: '62%', md: '65%' },
      left: 0,
      width: '100%',
      height: 13,
      background: 'linear-gradient(180deg, #F1D99B, #A97839 45%, #E8C987)',
      boxShadow: '0 3px 10px rgba(0,0,0,0.35)',
      opacity: 0.92
    }} />
  </Box>
);

// ==========================================
// 7. KHMER FLORAL CORNERS
// ==========================================

const FloralCornerTopLeft = () => (
  <Box
    sx={{
      position: 'absolute',
      top: 0,
      left: 0,
      zIndex: 0,
      pointerEvents: 'none'
    }}
  >
    <KhmerKbach size={230} />
  </Box>
);

const FloralCornerBottomRight = () => (
  <Box
    sx={{
      position: 'absolute',
      bottom: 0,
      right: 0,
      zIndex: 0,
      pointerEvents: 'none',
      transform: 'rotate(180deg)'
    }}
  >
    <KhmerKbach size={250} />
  </Box>
);

// ==========================================
// 8. FLORAL DIVIDER
// ==========================================

const SmallFloralDivider = () => (
  <Box
    sx={{
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      gap: 1,
      my: 2
    }}
  >
    <svg width="40" height="20" viewBox="0 0 40 20">
      <path
        d="M0 10 Q10 0 20 10 Q30 20 40 10"
        stroke="#C5A880"
        fill="none"
      />
    </svg>

    <KhmerLotus size={30} />

    <svg width="40" height="20" viewBox="0 0 40 20">
      <path
        d="M0 10 Q10 20 20 10 Q30 0 40 10"
        stroke="#C5A880"
        fill="none"
      />
    </svg>
  </Box>
);

// ==========================================
// 9. REUSABLE 3D CARD
// ==========================================

const LuxuryCard = ({ children, color }) => (
  <motion.div
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, amount: 0.2 }}
    variants={fadeUp}
  >
    <Tilt
      tiltMaxAngleX={5}
      tiltMaxAngleY={5}
      scale={1.02}
      transitionSpeed={2000}
      glareEnable
      glareMaxOpacity={0.15}
      glareColor="#ffffff"
      glarePosition="all"
      style={{ marginBottom: 40 }}
    >
      <Box
        sx={{
          backdropFilter: 'blur(16px)',
          bgcolor: color || 'rgba(255,255,255,0.08)',
          border: '1px solid rgba(197,168,128,0.4)',
          borderRadius: 6,
          p: { xs: 4, md: 5 },
          textAlign: 'center',
          boxShadow: '0 8px 32px rgba(0,0,0,0.5)',
          position: 'relative',
          overflow: 'hidden'
        }}
      >
        {children}
      </Box>
    </Tilt>
  </motion.div>
);


// ==========================================
// 10. ROYAL KHMER WEDDING COUNTDOWN
// Cambodia time: 21 July 2028, 5:00 PM (UTC+7)
// ==========================================

const WEDDING_DATE = new Date('2028-07-21T17:00:00+07:00');

const getCountdown = () => {
  const difference = Math.max(0, WEDDING_DATE.getTime() - Date.now());

  return {
    days: Math.floor(difference / (1000 * 60 * 60 * 24)),
    hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((difference / (1000 * 60)) % 60),
    seconds: Math.floor((difference / 1000) % 60),
    completed: difference === 0,
  };
};

const CountdownUnit = ({ value, label }) => (
  <Box
    sx={{
      flex: '1 1 105px',
      minWidth: { xs: 65, sm: 95 },
      maxWidth: 130,
      p: { xs: 1.5, sm: 2 },
      border: '1px solid rgba(197,168,128,0.75)',
      borderRadius: 2,
      background: 'linear-gradient(145deg, rgba(74,52,36,0.95), rgba(26,21,18,0.95))',
      boxShadow: 'inset 0 0 18px rgba(197,168,128,0.08), 0 8px 24px rgba(0,0,0,0.25)',
    }}
  >
    <AnimatePresence mode="wait">
      <motion.div
        key={value}
        initial={{ opacity: 0, rotateX: -80, y: -8 }}
        animate={{ opacity: 1, rotateX: 0, y: 0 }}
        exit={{ opacity: 0, rotateX: 80, y: 8 }}
        transition={{ duration: 0.22 }}
      >
        <Typography
          sx={{
            color: '#FDF3D8',
            fontFamily: '"Playfair Display", serif',
            fontSize: { xs: '2rem', sm: '2.8rem' },
            fontWeight: 700,
            lineHeight: 1.15,
            fontVariantNumeric: 'tabular-nums',
          }}
        >
          {String(value).padStart(2, '0')}
        </Typography>
      </motion.div>
    </AnimatePresence>
    <Typography
      sx={{
        color: '#C5A880',
        fontSize: { xs: '0.62rem', sm: '0.75rem' },
        letterSpacing: { xs: 1, sm: 2 },
        textTransform: 'uppercase',
        mt: 1,
      }}
    >
      {label}
    </Typography>
  </Box>
);

const WeddingCountdown = () => {
  const [timeLeft, setTimeLeft] = useState(getCountdown);

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setTimeLeft(getCountdown());
    }, 1000);

    return () => window.clearInterval(intervalId);
  }, []);

  return (
    <LuxuryCard color="rgba(30,22,17,0.82)">
      <KhmerLotus size={65} />

      <Typography
        sx={{
          color: 'secondary.main',
          fontFamily: '"Moul", serif',
          fontSize: { xs: '1rem', sm: '1.2rem' },
          mt: 2,
          mb: 1,
        }}
      >
        រាប់ថយក្រោយទៅកាន់ថ្ងៃមង្គលការ
      </Typography>

      <Typography
        sx={{
          color: '#FDFBF7',
          fontFamily: '"Playfair Display", serif',
          fontSize: { xs: '1.5rem', sm: '2rem' },
          letterSpacing: { xs: 2, sm: 4 },
          mb: 1,
        }}
      >
        ROYAL KHMER COUNTDOWN
      </Typography>

      <Typography sx={{ color: '#E8D8BD', mb: 4 }}>
        The countdown to our forever begins
      </Typography>

      {timeLeft.completed ? (
        <Box sx={{ py: 2 }}>
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
          >
            <Typography
              sx={{
                color: '#F5DFA8',
                fontFamily: '"Playfair Display", serif',
                fontWeight: 700,
                fontSize: { xs: '1.8rem', sm: '2.5rem' },
                textShadow: '0 0 22px rgba(197,168,128,0.45)',
              }}
            >
              IT'S OUR WEDDING DAY!
            </Typography>
            <Typography
              sx={{
                color: '#E8D8BD',
                fontFamily: '"Moul", serif',
                mt: 2,
                lineHeight: 2,
              }}
            >
              សូមអបអរសាទរថ្ងៃមង្គលការរបស់យើង
            </Typography>
          </motion.div>
        </Box>
      ) : (
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: { xs: 1, sm: 2 },
          }}
        >
          <CountdownUnit value={timeLeft.days} label="Days" />
          <CountdownUnit value={timeLeft.hours} label="Hours" />
          <CountdownUnit value={timeLeft.minutes} label="Minutes" />
          <CountdownUnit value={timeLeft.seconds} label="Seconds" />
        </Box>
      )}

      <Divider sx={{ borderColor: 'rgba(197,168,128,0.3)', my: 3 }} />

      <Typography sx={{ color: 'secondary.main', letterSpacing: 1 }}>
        ២១ កក្កដា ២០២៨ • ៥:០០ ល្ងាច
      </Typography>
      <Typography sx={{ color: 'rgba(255,255,255,0.65)', fontSize: '0.8rem', mt: 1 }}>
        Cambodia Standard Time (UTC+7)
      </Typography>
      <SmallFloralDivider />
    </LuxuryCard>
  );
};


// ==========================================
// 11. MAIN WEDDING INVITATION
// ==========================================

export default function LuxuryWeddingInvitation() {

  const mapUrl =
    'https://www.google.com/maps/search/?api=1&query=Koh+Pich+Convention+and+Exhibition+Center+Phnom+Penh+Cambodia';

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />

      <Box
        sx={{
          minHeight: '100vh',
          width: '100%',
          position: 'relative',
          background: `
            radial-gradient(ellipse at 50% 5%, rgba(190,130,78,0.25), transparent 38%),
            radial-gradient(ellipse at 50% 30%, rgba(104,49,39,0.18), transparent 55%),
            radial-gradient(circle at 8% 78%, rgba(112,35,43,0.28), transparent 38%),
            radial-gradient(circle at 92% 88%, rgba(197,168,128,0.12), transparent 42%),
            linear-gradient(145deg, #1D1013 0%, #3B171D 42%, #2A1718 72%, #171012 100%)
          `,
          overflowX: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',

          '&::before': {
            content: '""',
            position: 'absolute',
            inset: 0,
            background:
              'radial-gradient(circle at center, rgba(255,255,255,0.03), transparent 80%)',
            zIndex: 0,
            pointerEvents: 'none'
          }
        }}
      >

        <Curtain />
        <FloralCornerTopLeft />
        <FloralCornerBottomRight />

        <Container
          maxWidth="sm"
          sx={{
            position: 'relative',
            zIndex: 5,
            py: { xs: 8, md: 12 },
            pt: { xs: 22, md: 28 }
          }}
        >

          {/* =====================================
              SECTION 1: HERO
          ===================================== */}

          <Box
            sx={{
              textAlign: 'center',
              mb: 8,
              perspective: '1000px'
            }}
          >
            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeUp}
            >

              <Typography
                variant="body2"
                sx={{
                  color: 'secondary.main',
                  letterSpacing: 5,
                  textTransform: 'uppercase',
                  mb: 2,
                  textShadow: '1px 1px 3px black'
                }}
              >
                Royal Khmer Wedding Invitation
              </Typography>

              <Typography
                variant="h4"
                sx={{
                  mb: 1,
                  fontFamily: '"Moul", serif',
                  fontSize: { xs: '1.5rem', md: '2rem' },
                  textShadow: '2px 2px 8px rgba(0,0,0,0.8)'
                }}
              >
                សិរីមង្គលអាពាហ៍ពិពាហ៍
              </Typography>

              <Typography
                sx={{
                  color: 'secondary.main',
                  fontFamily: '"Moul", serif',
                  fontSize: { xs: '0.9rem', md: '1.1rem' },
                  mt: 2
                }}
              >
                តាមប្រពៃណីជាតិខ្មែរ
              </Typography>

              <SmallFloralDivider />

              <Typography
                variant="script"
                sx={{
                  fontSize: { xs: '3rem', md: '4.5rem' },
                  lineHeight: 1.2,
                  mb: 3,
                  display: 'block',
                  textShadow: '2px 2px 10px rgba(0,0,0,0.8)'
                }}
              >
                Naro & Muygech
              </Typography>

              {/* Khmer Invitation Message */}

              <Typography
                sx={{
                  color: '#E8D8BD',
                  fontSize: { xs: '0.9rem', md: '1rem' },
                  lineHeight: 2.2,
                  mb: 4
                }}
              >
                សូមគោរពអញ្ជើញ
                <br />
                ឯកឧត្តម លោកជំទាវ លោក លោកស្រី
                <br />
                អញ្ជើញចូលរួមជាភ្ញៀវកិត្តិយស
                <br />
                ក្នុងពិធីសិរីមង្គលអាពាហ៍ពិពាហ៍
                <br />
                របស់យើងខ្ញុំទាំងពីរ។
              </Typography>

              <KhmerSilkBorder />

              {/* Angkor Wat heritage detail */}
              <Box sx={{ maxWidth: 390, mx: 'auto', mt: 3, mb: 1, opacity: 0.82 }}>
                <AngkorWatArt height={112} opacity={0.95} />
              </Box>

              {/* Couple Photo */}

              <Box
                sx={{
                  position: 'relative',
                  display: 'inline-block',
                  mt: 4
                }}
              >

                <motion.div
                  animate={{
                    y: [0, -15, 0],
                    rotateX: [0, 5, 0],
                    rotateY: [0, -5, 0]
                  }}
                  transition={{
                    duration: 6,
                    repeat: Infinity,
                    ease: 'easeInOut'
                  }}
                  style={{ transformStyle: 'preserve-3d' }}
                >

                  <Box
                    sx={{
                      position: 'relative',
                      width: { xs: 280, md: 320 },
                      height: { xs: 380, md: 420 },
                      mx: 'auto',
                      mb: 4,
                      border: '4px solid #C5A880',
                      borderRadius: '160px 160px 16px 16px',
                      overflow: 'hidden',
                      boxShadow: '0 20px 50px rgba(0,0,0,0.9)',
                      bgcolor: 'rgba(255,255,255,0.05)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}
                  >
                    {/* Replace with your real couple photo */}

                    {/* 
                    <Box
                      component="img"
                      src="/your-couple-photo.jpg"
                      alt="Naro and Muygech"
                      sx={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover'
                      }}
                    />
                    */}

                    <Typography
                      sx={{ color: 'rgba(255,255,255,0.4)' }}
                    >
                      រូបថតគូស្វាមីភរិយា
                    </Typography>

                  </Box>

                </motion.div>
<Box
                  sx={{
                    position: 'absolute',
                    top: -30,
                    right: -25
                  }}
                >
                  <KhmerLotus size={60} />
                </Box>

              </Box>

            </motion.div>
          </Box>

          {/* Scroll Indicator */}

          <Box
            sx={{
              textAlign: 'center',
              color: 'secondary.main',
              mb: 8,
              opacity: 0.7
            }}
          >
            <KeyboardArrowDown sx={{ fontSize: 40 }} />
          </Box>

          {/* =====================================
              SECTION 2: DATE & TIME
          ===================================== */}

          <LuxuryCard>

            <Box
              sx={{
                position: 'absolute',
                top: -10,
                right: -10,
                opacity: 0.4
              }}
            >
              <KhmerKbach size={100} />
            </Box>

            <KhmerLotus size={65} />

            <Typography
              variant="h6"
              sx={{
                color: 'secondary.main',
                mb: 3,
                fontFamily: '"Moul", serif'
              }}
            >
              កាលបរិច្ឆេទ និង ពេលវេលា
            </Typography>

            <Box
              sx={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                gap: 3,
                mb: 3
              }}
            >

              <Typography
                sx={{
                  color: '#FFF',
                  fontFamily: '"Playfair Display"',
                  fontSize: { xs: '4rem', md: '5rem' }
                }}
              >
                21
              </Typography>

              <Box
                sx={{
                  textAlign: 'left',
                  borderLeft: '2px solid #C5A880',
                  pl: 3
                }}
              >
                <Typography
                  variant="h4"
                  sx={{
                    color: '#FFF',
                    fontFamily: '"Moul", serif'
                  }}
                >
                  កក្កដា
                </Typography>

                <Typography
                  variant="h6"
                  sx={{ color: 'secondary.main' }}
                >
                  ឆ្នាំ ២០២៨
                </Typography>
              </Box>

            </Box>

            <Divider
              sx={{
                borderColor: 'rgba(255,255,255,0.2)',
                my: 3
              }}
            />

            <Typography
              sx={{ color: '#FFF', mb: 1 }}
            >
              ថ្ងៃសុក្រ ទី២១ ខែកក្កដា ឆ្នាំ២០២៨
            </Typography>

            <Typography
              variant="h6"
              sx={{
                color: 'secondary.main',
                fontWeight: 'bold'
              }}
            >
              វេលាម៉ោង ៥:០០ ល្ងាច
            </Typography>

          </LuxuryCard>

          {/* =====================================
              SECTION 3: ROYAL KHMER COUNTDOWN
          ===================================== */}

          <WeddingCountdown />

          {/* =====================================
              SECTION 4: LOCATION
          ===================================== */}

          <LuxuryCard color="rgba(74,52,36,0.5)">

            <Box
              sx={{
                position: 'absolute',
                bottom: -10,
                left: -10,
                opacity: 0.4
              }}
            >
              <KhmerKbach size={100} />
            </Box>

            <LocationOn
              sx={{
                color: '#8FA674',
                fontSize: 50,
                mb: 2
              }}
            />

            <Typography
              variant="h5"
              sx={{
                color: '#FFF',
                mb: 2,
                fontFamily: '"Moul", serif'
              }}
            >
              ទីតាំងរៀបចំពិធី
            </Typography>

            <Typography
              variant="h6"
              sx={{
                color: 'secondary.main',
                mb: 1,
                fontWeight: 'bold'
              }}
            >
              មជ្ឈមណ្ឌលសន្និបាត និងពិព័រណ៍កោះពេជ្រ
            </Typography>

            <Typography
              sx={{
                color: 'rgba(255,255,255,0.8)',
                mb: 3
              }}
            >
              (អគារ G)
              <br />
              Koh Pich Convention & Exhibition Center
            </Typography>

            <Button
              component="a"
              href={mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="outlined"
              size="large"
              sx={{
                borderColor: 'secondary.main',
                color: 'secondary.main',
                borderRadius: 50,
                px: 5,
                py: 1.5,
                '&:hover': {
                  bgcolor: 'rgba(197,168,128,0.1)',
                  borderColor: '#E5C99A'
                }
              }}
            >
              មើលផែនទី
            </Button>

          </LuxuryCard>

          {/* =====================================
              SECTION 5: CAMBODIAN WEDDING BLESSING
          ===================================== */}

          <LuxuryCard>

            <KhmerLotus size={75} />

            <Typography
              variant="h5"
              sx={{
                color: 'secondary.main',
                mb: 3,
                fontFamily: '"Moul", serif'
              }}
            >
              ពាក្យជូនពរ
            </Typography>

            <Typography
              sx={{
                color: '#FFF',
                lineHeight: 2.3,
                fontSize: { xs: '0.9rem', md: '1rem' }
              }}
            >
              សូមឱ្យគូស្វាមីភរិយាថ្មី
              <br />
              មានសុភមង្គល សេចក្តីស្រឡាញ់
              <br />
              និងភាពចម្រុងចម្រើនជារៀងរហូត។
              <br />
              សូមឱ្យសុភមង្គល និងសំណាងល្អ
              <br />
              នៅជាមួយអ្នកទាំងពីរជានិច្ច។
            </Typography>

            <SmallFloralDivider />

            <Typography
              variant="script"
              sx={{ fontSize: '2.5rem' }}
            >
              Best Wishes
            </Typography>

          </LuxuryCard>

          {/* =====================================
              SECTION 6: RSVP
          ===================================== */}

          <LuxuryCard color="rgba(255,255,255,0.95)">

            <CheckCircle
              sx={{
                fontSize: 60,
                color: 'accent.main',
                mb: 2
              }}
            />

            <Typography
              variant="h5"
              sx={{
                mb: 2,
                fontFamily: '"Moul", serif',
                color: 'primary.main'
              }}
            >
              សូមអរគុណ!
            </Typography>

            <Typography
              sx={{
                color: 'text.secondary',
                mb: 3,
                lineHeight: 2
              }}
            >
              ការចូលរួមរបស់លោកអ្នក
              គឺជាកិត្តិយសដ៏ធំធេងសម្រាប់យើងខ្ញុំ។
              យើងខ្ញុំរង់ចាំទទួលស្វាគមន៍
              លោកអ្នកដោយសេចក្តីរីករាយ។
            </Typography>

            <FavoriteBorder
              sx={{
                color: 'secondary.main',
                fontSize: 30
              }}
            />

          </LuxuryCard>

          {/* =====================================
              SECTION 7: FOOTER
          ===================================== */}

          <Box
            sx={{
              textAlign: 'center',
              pb: 8
            }}
          >

            <KhmerKbach size={100} />

            <SmallFloralDivider />

            <Typography
              variant="script"
              sx={{
                fontSize: {
                  xs: '2.5rem',
                  md: '3.5rem'
                },
                display: 'block',
                mb: 1
              }}
            >
              Naro & Muygech
            </Typography>

            <Typography
              sx={{
                color: 'secondary.main',
                fontFamily: '"Moul", serif',
                fontSize: '0.85rem',
                mb: 2
              }}
            >
              សិរីសួស្តី និងសុភមង្គល
            </Typography>

            <KhmerSilkBorder />

            <Typography
              variant="body2"
              sx={{
                color: 'rgba(255,255,255,0.5)',
                letterSpacing: 4,
                mt: 3
              }}
            >
              THANK YOU
            </Typography>

          </Box>

        </Container>
      </Box>
    </ThemeProvider>
  );
}
