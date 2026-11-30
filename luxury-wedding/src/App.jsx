import React, { useEffect, useRef, useState } from 'react';
import {
  Box,
  Typography,
  Container,
  ThemeProvider,
  createTheme,
  CssBaseline,
  Divider,
  Button,
  Slider,
} from '@mui/material';
import {
  LocationOn,
  CheckCircle,
  FavoriteBorder,
  KeyboardArrowDown,
  MusicNote,
  Pause,
  PlayArrow,
  VolumeUp,
} from '@mui/icons-material';
import { motion, AnimatePresence } from 'framer-motion';
import Tilt from 'react-parallax-tilt';

// ======================================================
// LUXURY CAMBODIAN WEDDING THEME
// ======================================================

const theme = createTheme({
  palette: {
    primary: { main: '#563B32' },
    secondary: { main: '#C5A880' },
    background: { default: '#211725', paper: 'rgba(255,255,255,0.85)' },
    text: { primary: '#2C1E16', secondary: '#5C4A3D' },
  },
  typography: {
    fontFamily: '"Battambang", sans-serif',
    h1: { fontFamily: '"Moul", serif', color: '#FDFBF7' },
    h2: { fontFamily: '"Moul", serif', color: '#FDFBF7' },
    h3: { fontFamily: '"Playfair Display", serif', fontStyle: 'italic' },
    body1: { fontWeight: 300, lineHeight: 1.8 },
  },
});

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut' } },
};

// ======================================================
// KHMER DECORATIVE ART
// ======================================================

const KhmerKbach = ({ size = 100, opacity = 0.7, animate = true }) => (
  <motion.svg
    initial={animate ? { opacity: 0, scale: 0.7 } : false}
    animate={animate ? { opacity, scale: 1 } : { opacity }}
    transition={{ duration: 1.5 }}
    width={size}
    height={size}
    viewBox="0 0 100 100"
    fill="none"
    aria-hidden="true"
  >
    <g stroke="#C5A880" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M50 95 C50 65 15 65 15 35 C15 15 35 5 50 25" />
      <path d="M50 95 C50 65 85 65 85 35 C85 15 65 5 50 25" />
      <path d="M50 95 C35 65 35 45 50 25 C65 45 65 65 50 95Z" />
      <path d="M15 35 Q35 35 40 55 M85 35 Q65 35 60 55" />
      <path d="M50 25 Q35 5 25 20 Q40 25 50 25 M50 25 Q65 5 75 20 Q60 25 50 25" />
      <path d="M50 45 Q35 35 30 45 Q40 55 50 45Z M50 45 Q65 35 70 45 Q60 55 50 45Z" />
      <circle cx="50" cy="25" r="3" fill="#C5A880" />
      <circle cx="50" cy="95" r="3" fill="#C5A880" />
    </g>
  </motion.svg>
);

const KhmerLotus = ({ size = 70, glow = false }) => (
  <motion.svg
    initial={{ opacity: 0, scale: 0.5 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ duration: 1.2 }}
    width={size}
    height={size}
    viewBox="0 0 100 100"
    fill="none"
    style={glow ? { filter: 'drop-shadow(0 0 12px rgba(197,168,128,0.6))' } : {}}
    aria-hidden="true"
  >
    <g stroke="#C5A880" strokeWidth="1.5">
      <path d="M50 85 Q15 65 10 40 Q40 45 50 85Z" fill="#8B6A83" />
      <path d="M50 85 Q85 65 90 40 Q60 45 50 85Z" fill="#8B6A83" />
      <path d="M50 80 Q15 55 30 25 Q45 40 50 80Z" fill="#C5A880" />
      <path d="M50 80 Q85 55 70 25 Q55 40 50 80Z" fill="#C5A880" />
      <path d="M50 80 Q30 35 50 10 Q70 35 50 80Z" fill="#E5C99A" />
      <path d="M50 80 Q40 50 50 10 M50 80 Q60 50 50 10" />
    </g>
  </motion.svg>
);

const AngkorWatArt = ({ width = '100%', height = 150, opacity = 0.82 }) => (
  <svg width={width} height={height} viewBox="0 0 420 150" fill="none"
    xmlns="http://www.w3.org/2000/svg" style={{ display: 'block', overflow: 'visible' }}>
    <g stroke="#D9B875" strokeWidth="1.6" strokeLinejoin="round" opacity={opacity}>
      <path d="M12 128 H408 M35 133 Q210 144 385 133" />
      <path d="M38 126 V91 H382 V126 M28 126 H392 M50 91 V82 H370 V91 M66 82 V74 H354 V82" />
      {Array.from({ length: 13 }, (_, i) => <path key={i} d={`M${72 + i * 23} 94 V124`} />)}
      <path d="M145 125 V82 H275 V125 M132 82 H288 V76 H132 Z M158 76 V68 H262 V76 M170 68 V61 H250 V68" />
      <path d="M193 61 C190 49 193 39 210 14 C227 39 230 49 227 61 Z" />
      <path d="M199 48 Q210 39 221 48 M202 39 Q210 32 218 39 M206 28 Q210 24 214 28" />
      <path d="M145 76 C143 65 146 57 160 37 C174 57 177 65 175 76 Z M151 63 Q160 55 169 63" />
      <path d="M245 76 C243 65 246 57 260 37 C274 57 277 65 275 76 Z M251 63 Q260 55 269 63" />
      <path d="M93 91 C91 81 94 74 106 57 C118 74 121 81 119 91 Z M301 91 C299 81 302 74 314 57 C326 74 329 81 327 91 Z" />
      <path d="M195 125 V94 Q210 76 225 94 V125 M201 125 V97 Q210 86 219 97 V125" />
      <path d="M180 88 H240 M185 83 H235 M80 139 Q92 132 104 139 Q116 146 128 139 M292 139 Q304 132 316 139 Q328 146 340 139" />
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

const KhmerSilkBorder = () => (
  <Box sx={{
    width: '100%', height: 12,
    background: 'repeating-linear-gradient(90deg,#C5A880 0 3px,transparent 3px 9px)',
    opacity: 0.7, borderTop: '1px solid rgba(197,168,128,.5)',
    borderBottom: '1px solid rgba(197,168,128,.5)',
  }} />
);

const KhmerPatternBackground = () => {
  const patternSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 200 200">
  <defs><linearGradient id="gold" x1="0%" y1="0%" x2="100%" y2="100%">
  <stop offset="0%" stop-color="#FFF1B8"/><stop offset="25%" stop-color="#D4AF37"/>
  <stop offset="50%" stop-color="#B8860B"/><stop offset="75%" stop-color="#D4AF37"/>
  <stop offset="100%" stop-color="#FFF1B8"/></linearGradient>
  <g id="motif">
  <path d="M100 15L185 100L100 185L15 100Z M100 25L175 100L100 175L25 100Z" fill="none" stroke="url(#gold)" stroke-width="1.4"/>
  <path d="M90 25Q100 10 110 25Q100 40 90 25ZM90 175Q100 190 110 175Q100 160 90 175Z M25 90Q10 100 25 110Q40 100 25 90ZM175 90Q190 100 175 110Q160 100 175 90Z" fill="none" stroke="url(#gold)" stroke-width="1.4"/>
  <path d="M75 100L100 75L125 100L100 125Z" fill="none" stroke="url(#gold)" stroke-width="1.5"/>
  <path d="M85 100L100 85L115 100L100 115Z" fill="url(#gold)"/>
  <path d="M120 80Q140 70 150 60M140 75Q155 75 160 60M150 60Q160 50 140 45M80 80Q60 70 50 60M60 75Q45 75 40 60M50 60Q40 50 60 45M120 120Q140 130 150 140M140 125Q155 125 160 140M150 140Q160 150 140 155M80 120Q60 130 50 140M60 125Q45 125 40 140M50 140Q40 150 60 155" fill="none" stroke="url(#gold)" stroke-width="1.2"/>
  </g></defs><use href="#motif"/><use href="#motif" x="100" y="100"/></svg>`;

  return <Box sx={{
    position: 'absolute', inset: 0, zIndex: 1, pointerEvents: 'none',
    opacity: 0.24,
    backgroundImage: `url("data:image/svg+xml,${encodeURIComponent(patternSvg)}")`,
    backgroundSize: '200px 200px',
    animation: 'khmerPatternDrift 120s linear infinite',
    '@keyframes khmerPatternDrift': {
      '0%': { backgroundPosition: '0 0' },
      '100%': { backgroundPosition: '200px 200px' },
    },
  }} />;
};

const KhmerArtFrame = () => {
  const cornerStyle = {
    position: 'absolute', width: { xs: 58, sm: 76, md: 96 },
    height: { xs: 58, sm: 76, md: 96 }, color: '#D9B875',
    filter: 'drop-shadow(0 0 5px rgba(217,184,117,.28))',
  };
  const cornerArt = (
    <svg viewBox="0 0 100 100" width="100%" height="100%" fill="none" aria-hidden="true">
      <g stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M5 95V42Q5 8 40 8H95 M15 85V44Q15 18 42 18H85" />
        <path d="M7 58Q26 58 28 38Q30 20 49 22Q64 24 60 39Q57 50 45 46Q37 43 42 35" />
        <path d="M18 72Q38 72 40 54Q42 40 56 40Q70 40 67 53Q65 62 55 58" />
        <path d="M30 18Q32 4 48 5Q62 6 61 18Q59 28 49 25Q43 23 47 16" />
        <path d="M18 88Q8 78 5 66M32 88Q24 80 24 68M5 95Q24 91 30 78Q35 68 46 70Q56 72 51 82Q47 90 39 85" />
        <circle cx="15" cy="15" r="2" fill="currentColor" />
        <circle cx="85" cy="85" r="2" fill="currentColor" />
      </g>
    </svg>
  );

  return (
    <Box aria-hidden="true" sx={{
      position: 'absolute', inset: { xs: '8px', sm: '12px', md: '16px' },
      zIndex: 30, pointerEvents: 'none',
      border: '1px solid rgba(217,184,117,.82)',
      boxShadow: 'inset 0 0 0 4px rgba(217,184,117,.10)',
    }}>
      <Box sx={{ position: 'absolute', inset: 5, border: '1px solid rgba(217,184,117,.42)' }} />
      <Box sx={{ ...cornerStyle, top: -2, left: -2 }}>{cornerArt}</Box>
      <Box sx={{ ...cornerStyle, top: -2, right: -2, transform: 'scaleX(-1)' }}>{cornerArt}</Box>
      <Box sx={{ ...cornerStyle, bottom: -2, left: -2, transform: 'scaleY(-1)' }}>{cornerArt}</Box>
      <Box sx={{ ...cornerStyle, bottom: -2, right: -2, transform: 'scale(-1)' }}>{cornerArt}</Box>
      <Box sx={{ position: 'absolute', top: 12, bottom: 12, left: 7, width: 3, opacity: .55, background: 'repeating-linear-gradient(180deg,#D9B875 0 3px,transparent 3px 10px)' }} />
      <Box sx={{ position: 'absolute', top: 12, bottom: 12, right: 7, width: 3, opacity: .55, background: 'repeating-linear-gradient(180deg,#D9B875 0 3px,transparent 3px 10px)' }} />
    </Box>
  );
};

// ======================================================
// MULTIMEDIA: VIDEO BACKGROUND
// ======================================================

const WeddingVideoBackground = () => (
  <Box sx={{
    position: 'absolute', inset: 0, zIndex: 0,
    overflow: 'hidden', pointerEvents: 'none',
  }}>
    <Box
      component="video"
      autoPlay
      muted
      loop
      playsInline
      preload="metadata"
      aria-hidden="true"
      sx={{
        position: 'absolute', inset: 0, width: '100%', height: '100%',
        objectFit: 'cover', opacity: 0.20,
      }}
    >
      <source src="/media/wedding-background.mp4" type="video/mp4" />
    </Box>
    <Box sx={{
      position: 'absolute', inset: 0,
      background: 'linear-gradient(180deg,rgba(33,23,37,.72),rgba(33,23,37,.88))',
    }} />
  </Box>
);

// ======================================================
// MULTIMEDIA: BACKGROUND MUSIC PLAYER
// ======================================================


const WeddingMusicPlayer = () => {
  const audioRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [volume, setVolume] = useState(0.45);

  // Keep volume updated
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  // Listen for OPEN INVITATION button
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handleStartMusic = async () => {
      try {
        await audio.play();
        setPlaying(true);
      } catch (error) {
        console.error('Unable to play wedding music:', error);
        setPlaying(false);
      }
    };

    window.addEventListener('start-wedding-music', handleStartMusic);

    return () => {
      window.removeEventListener('start-wedding-music', handleStartMusic);
    };
  }, []);

  // Play / Pause
  const toggleMusic = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (!audio.paused) {
      audio.pause();
      setPlaying(false);
    } else {
      try {
        await audio.play();
        setPlaying(true);
      } catch (error) {
        console.error('Unable to play wedding music:', error);
        setPlaying(false);
      }
    }
  };

  return (
    <Box sx={{
      position: 'fixed',
      top: { xs: 70, md: 25 },
      right: { xs: 14, md: 28 },
      zIndex: 60,
      display: 'flex',
      alignItems: 'center',
      gap: 1,
      p: 1,
      pr: 1.8,
      border: '1px solid rgba(197,168,128,.7)',
      borderRadius: 50,
      background: 'rgba(33,23,37,.94)',
      backdropFilter: 'blur(15px)',
      boxShadow: '0 5px 25px rgba(0,0,0,.4)',
    }}>
      <audio
        ref={audioRef}
        src="/media/khmer-wedding-music.mp3"
        loop
        preload="auto"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />

      <Button
        onClick={toggleMusic}
        aria-label={playing ? 'Pause wedding music' : 'Play wedding music'}
        sx={{
          minWidth: 42,
          width: 42,
          height: 42,
          p: 0,
          borderRadius: '50%',
          color: '#F2D99D',
          border: '1px solid #C5A880',
        }}
      >
        {playing ? <Pause /> : <PlayArrow />}
      </Button>

      <Box sx={{ width: { xs: 78, sm: 105 } }}>
        <Typography sx={{
          color: '#F2D99D',
          fontSize: '.62rem',
          letterSpacing: 1,
          mb: .2,
        }}>
          {playing ? 'NOW PLAYING' : 'WEDDING MUSIC'}
        </Typography>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: .6 }}>
          <VolumeUp sx={{ color: '#C5A880', fontSize: 16 }} />

          <Slider
            size="small"
            min={0}
            max={1}
            step={0.05}
            value={volume}
            onChange={(_, value) => setVolume(value)}
            aria-label="Music volume"
            sx={{
              color: '#D9B875',
              py: 0,
              '& .MuiSlider-thumb': {
                width: 10,
                height: 10,
              },
            }}
          />
        </Box>
      </Box>
    </Box>
  );
};


// ======================================================
// 3D ANIMATED KHMER CEREMONIAL CURTAIN
// ======================================================


const Curtain = () => {
  const [isOpen, setIsOpen] = useState(false);

  const panelTransition = {
    duration: 2.1,
    ease: [0.76, 0, 0.24, 1],
  };

  const leftPanelVariants = {
    closed: { x: '0%', rotateY: 0, scaleX: 1 },
    open: {
      x: '-108%',
      rotateY: 16,
      scaleX: .92,
      transition: panelTransition,
    },
  };

  const rightPanelVariants = {
    closed: { x: '0%', rotateY: 0, scaleX: 1 },
    open: {
      x: '108%',
      rotateY: -16,
      scaleX: .92,
      transition: panelTransition,
    },
  };

  // Open invitation and start music together
  const handleCurtainClick = () => {
    if (!isOpen) {
      setIsOpen(true);

      window.dispatchEvent(
        new Event('start-wedding-music')
      );
    } else {
      setIsOpen(false);
    }
  };

  const panelTexture = (reverse = false) => `
    repeating-linear-gradient(
      ${reverse ? '45deg' : '135deg'},
      transparent 0 22px,
      rgba(242,217,157,.12) 23px 25px,
      transparent 26px 46px
    ),
    repeating-linear-gradient(
      90deg,
      rgba(255,226,177,.13) 0,
      rgba(255,226,177,.02) 10px,
      rgba(31,15,27,.28) 22px,
      rgba(255,226,177,.08) 34px
    ),
    linear-gradient(
      ${reverse ? '255deg' : '105deg'},
      #281A25 0%,
      #65445D 24%,
      #493044 58%,
      #211725 100%
    )`;

  const panelDecor = (right = false) => (
    <>
      <Box sx={{
        position: 'absolute',
        inset: '0 14px',
        borderLeft: '1px solid rgba(242,217,157,.38)',
        borderRight: '1px solid rgba(242,217,157,.38)',
        background: 'repeating-linear-gradient(90deg,transparent 0 28px,rgba(242,217,157,.10) 29px,transparent 34px)',
      }} />

      <Box sx={{
        position: 'absolute',
        top: 22,
        [right ? 'right' : 'left']: 18,
        transform: right ? 'scaleX(-1)' : 'none',
      }}>
        <KhmerKbach size={112} animate={false} />
      </Box>

      <Box sx={{
        position: 'absolute',
        bottom: 22,
        [right ? 'right' : 'left']: 20,
        transform: right ? 'scaleX(-1)' : 'rotate(180deg)',
        opacity: .8,
      }}>
        <KhmerKbach size={90} animate={false} />
      </Box>

      <Box sx={{
        position: 'absolute',
        bottom: 28,
        left: 0,
        width: '100%',
        height: 18,
        background: 'repeating-linear-gradient(90deg,transparent 0 12px,rgba(232,201,135,.8) 13px 15px,transparent 16px 27px)',
      }} />
    </>
  );

  return (
    <Box sx={{
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      height: { xs: 420, md: 560 },
      zIndex: 8,
      pointerEvents: 'none',
      perspective: '1600px',
      overflow: 'visible',
    }}>

      <motion.div
        animate={{ opacity: isOpen ? 0 : .96 }}
        transition={{ duration: 1.2 }}
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(ellipse at 50% 38%,rgba(197,168,128,.20),transparent 48%),linear-gradient(180deg,#211725,#100D13)',
          pointerEvents: 'none',
        }}
      />

      {[...Array(18)].map((_, i) => (
        <motion.div
          key={i}
          animate={{ y: [0, -90, -160], opacity: [0, .7, 0] }}
          transition={{
            duration: 5 + (i % 4),
            repeat: Infinity,
            delay: i * .35,
            ease: 'easeOut',
          }}
          style={{
            position: 'absolute',
            left: `${5 + (i * 17) % 90}%`,
            top: `${35 + (i * 11) % 55}%`,
            width: 3,
            height: 3,
            borderRadius: '50%',
            background: '#F2D99D',
            boxShadow: '0 0 9px rgba(242,217,157,.9)',
          }}
        />
      ))}

      {/* Left curtain */}
      <motion.div
        variants={leftPanelVariants}
        initial="closed"
        animate={isOpen ? 'open' : 'closed'}
        style={{
          position: 'absolute',
          inset: '0 auto 0 0',
          width: '54%',
          transformOrigin: 'left center',
          transformStyle: 'preserve-3d',
          clipPath: 'polygon(0 0,100% 0,94% 100%,0 94%)',
          background: panelTexture(false),
          borderRight: '3px solid rgba(220,184,112,.85)',
          boxShadow: 'inset -24px 0 32px rgba(12,7,13,.55),16px 0 40px rgba(0,0,0,.42)',
          pointerEvents: 'none',
        }}
      >
        {panelDecor(false)}

        <Box sx={{
          position: 'absolute',
          top: 0,
          right: 8,
          width: 10,
          height: '100%',
          background: 'repeating-linear-gradient(180deg,#F2D99D 0 5px,#8B6A83 5px 8px,#D4AF70 8px 11px)',
        }} />
      </motion.div>

      {/* Right curtain */}
      <motion.div
        variants={rightPanelVariants}
        initial="closed"
        animate={isOpen ? 'open' : 'closed'}
        style={{
          position: 'absolute',
          inset: '0 0 0 auto',
          width: '54%',
          transformOrigin: 'right center',
          transformStyle: 'preserve-3d',
          clipPath: 'polygon(0 0,100% 0,100% 94%,6% 100%)',
          background: panelTexture(true),
          borderLeft: '3px solid rgba(220,184,112,.85)',
          boxShadow: 'inset 24px 0 32px rgba(12,7,13,.55),-16px 0 40px rgba(0,0,0,.42)',
          pointerEvents: 'none',
        }}
      >
        {panelDecor(true)}

        <Box sx={{
          position: 'absolute',
          top: 0,
          left: 8,
          width: 10,
          height: '100%',
          background: 'repeating-linear-gradient(180deg,#F2D99D 0 5px,#8B6A83 5px 8px,#D4AF70 8px 11px)',
        }} />
      </motion.div>

      {/* Top curtain decoration */}
      <motion.div
        animate={{ y: isOpen ? -90 : 0, opacity: isOpen ? 0 : 1 }}
        transition={{ duration: 1.2, delay: isOpen ? .25 : 0 }}
        style={{
          position: 'absolute',
          top: 0,
          left: '3%',
          width: '94%',
          height: 54,
          zIndex: 2,
          borderBottom: '2px solid #F2D99D',
          background: 'linear-gradient(180deg,#F4DCA7 0%,#A87943 42%,#4A3046 75%,#D8B777 100%)',
          boxShadow: '0 9px 22px rgba(0,0,0,.4)',
          clipPath: 'polygon(0 0,100% 0,100% 68%,94% 100%,88% 68%,82% 100%,76% 68%,70% 100%,64% 68%,58% 100%,52% 68%,46% 100%,40% 68%,34% 100%,28% 68%,22% 100%,16% 68%,10% 100%,4% 68%,0 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* Center decoration */}
      <motion.div
        animate={{
          opacity: isOpen ? 0 : 1,
          scale: isOpen ? .7 : 1,
          y: isOpen ? -12 : 0,
        }}
        transition={{ duration: .55 }}
        style={{
          position: 'absolute',
          top: '34%',
          left: '50%',
          x: '-50%',
          zIndex: 4,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 8,
          pointerEvents: 'none',
          filter: 'drop-shadow(0 4px 14px rgba(0,0,0,.55))',
        }}
      >
        <KhmerLotus size={76} glow />

        <div style={{
          color: '#F2D99D',
          fontFamily: 'serif',
          fontSize: 'clamp(12px,2vw,16px)',
          letterSpacing: '.22em',
          whiteSpace: 'nowrap',
        }}>
          A CELEBRATION OF LOVE
        </div>

        <KhmerKbach size={58} animate={false} />
      </motion.div>

      {/* Open / Close button */}
      <motion.div
        animate={{
          top: isOpen ? 14 : 'auto',
          bottom: isOpen ? 'auto' : 22,
          left: isOpen ? 'auto' : '50%',
          right: isOpen ? 16 : 'auto',
          x: isOpen ? 0 : '-50%',
        }}
        transition={{ duration: .55, ease: 'easeInOut' }}
        style={{
          position: 'absolute',
          zIndex: 20,
          pointerEvents: 'auto',
        }}
      >
        <Button
          onClick={handleCurtainClick}
          variant="contained"
          aria-label={isOpen ? 'Close wedding curtains' : 'Open wedding curtains'}
          sx={{
            px: { xs: 3, md: 4 },
            py: 1.25,
            borderRadius: '999px',
            color: '#241725',
            fontWeight: 700,
            letterSpacing: '.12em',
            fontSize: { xs: '.68rem', md: '.78rem' },
            background: 'linear-gradient(135deg,#F8E8BC,#C5A16A 55%,#F2D99D)',
            border: '1px solid rgba(255,239,197,.9)',
            boxShadow: '0 5px 24px rgba(0,0,0,.42),inset 0 1px 0 rgba(255,255,255,.8)',
            whiteSpace: 'nowrap',
            '&:hover': {
              background: 'linear-gradient(135deg,#FFF1CC,#D6B77F 55%,#F8E5B2)',
            },
          }}
        >
          {isOpen ? 'CLOSE CURTAIN' : 'OPEN INVITATION'}
        </Button>
      </motion.div>

    </Box>
  );
};


// ======================================================
// FLORAL DETAILS AND REUSABLE CARD
// ======================================================

const SmallFloralDivider = () => (
  <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 1, my: 2 }}>
    <svg width="40" height="20" viewBox="0 0 40 20"><path d="M0 10Q10 0 20 10Q30 20 40 10" stroke="#C5A880" fill="none" /></svg>
    <KhmerLotus size={30} />
    <svg width="40" height="20" viewBox="0 0 40 20"><path d="M0 10Q10 20 20 10Q30 0 40 10" stroke="#C5A880" fill="none" /></svg>
  </Box>
);

const FloralCornerTopLeft = () => (
  <Box sx={{ position: 'absolute', top: 0, left: 0, zIndex: 2, pointerEvents: 'none' }}>
    <KhmerKbach size={230} />
  </Box>
);
const FloralCornerBottomRight = () => (
  <Box sx={{ position: 'absolute', bottom: 0, right: 0, zIndex: 2, pointerEvents: 'none', transform: 'rotate(180deg)' }}>
    <KhmerKbach size={250} />
  </Box>
);

const LuxuryCard = ({ children, color }) => (
  <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: .2 }} variants={fadeUp}>
    <Tilt tiltMaxAngleX={5} tiltMaxAngleY={5} scale={1.02} transitionSpeed={2000}
      glareEnable glareMaxOpacity={.15} glareColor="#fff" glarePosition="all"
      style={{ marginBottom: 40 }}>
      <Box sx={{
        backdropFilter: 'blur(16px)', bgcolor: color || 'rgba(255,255,255,.08)',
        border: '1px solid rgba(197,168,128,.4)', borderRadius: 6,
        p: { xs: 3, sm: 4, md: 5 }, textAlign: 'center',
        boxShadow: '0 8px 32px rgba(0,0,0,.5)', position: 'relative', overflow: 'hidden',
      }}>
        {children}
      </Box>
    </Tilt>
  </motion.div>
);

// ======================================================
// WEDDING PHOTO GALLERY
// Replace these four image files with your own photographs.
// ======================================================

const WeddingGallery = () => {
  const photos = [
    { src: '/images/couple-1.jpg', title: 'Our Love Story' },
    { src: '/images/couple-2.jpg', title: 'Forever Together' },
    { src: '/images/couple-3.jpg', title: 'Beautiful Memories' },
    { src: '/images/couple-4.jpg', title: 'Our Happiness' },
  ];

  return (
    <Box sx={{ my: 8, textAlign: 'center', position: 'relative' }}>
      <KhmerLotus size={70} glow />
      <Typography sx={{ color: 'secondary.main', fontFamily: '"Moul",serif', fontSize: { xs: '1rem', md: '1.3rem' }, mt: 2, mb: 1 }}>
        អនុស្សាវរីយ៍នៃសេចក្តីស្រឡាញ់
      </Typography>
      <Typography sx={{ color: '#FDFBF7', fontFamily: '"Playfair Display",serif', fontSize: { xs: '1.5rem', md: '2rem' }, mb: 2 }}>
        OUR LOVE STORY
      </Typography>
      <Typography sx={{ color: '#E8D8BD', mb: 5 }}>
        Every picture tells a beautiful story of love.
      </Typography>
      <Box sx={{
        display: 'grid',
        gridTemplateColumns: { xs: 'repeat(2,minmax(0,1fr))', md: 'repeat(4,minmax(0,1fr))' },
        gap: { xs: 2, md: 3 },
      }}>
        {photos.map((photo, index) => (
          <motion.div key={photo.src}
            initial={{ opacity: 0, y: 35, scale: .94 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: .7, delay: index * .12 }}
            whileHover={{ y: -9, scale: 1.035 }}>
            <Box sx={{
              p: 1, border: '2px solid #C5A880', borderRadius: '12px',
              background: 'linear-gradient(145deg,#D9B875,#493044)',
              boxShadow: '0 12px 30px rgba(0,0,0,.5)',
            }}>
              <Box component="img" src={photo.src} alt={photo.title} loading="lazy"
                onError={(event) => { event.currentTarget.style.visibility = 'hidden'; }}
                sx={{
                  display: 'block', width: '100%', aspectRatio: '3 / 4',
                  objectFit: 'cover', borderRadius: '7px', background: '#493044',
                }} />
              <Typography sx={{ color: '#F8E8BC', fontFamily: '"Playfair Display",serif', fontSize: { xs: '.75rem', md: '.95rem' }, py: 1.5 }}>
                {photo.title}
              </Typography>
            </Box>
          </motion.div>
        ))}
      </Box>
      <SmallFloralDivider />
    </Box>
  );
};

// ======================================================
// WEDDING COUNTDOWN
// ======================================================

const WEDDING_DATE = new Date('2028-07-21T17:00:00+07:00');

const getCountdown = () => {
  const difference = Math.max(0, WEDDING_DATE.getTime() - Date.now());
  return {
    days: Math.floor(difference / 86400000),
    hours: Math.floor((difference / 3600000) % 24),
    minutes: Math.floor((difference / 60000) % 60),
    seconds: Math.floor((difference / 1000) % 60),
    completed: difference === 0,
  };
};

const CountdownUnit = ({ value, label }) => (
  <Box sx={{
    flex: '1 1 105px', minWidth: { xs: 65, sm: 95 }, maxWidth: 130,
    p: { xs: 1.5, sm: 2 }, border: '1px solid rgba(197,168,128,.75)',
    borderRadius: 2,
    background: 'linear-gradient(145deg,rgba(91,61,67,.96),rgba(35,25,34,.97))',
    boxShadow: 'inset 0 0 18px rgba(197,168,128,.08),0 8px 24px rgba(0,0,0,.25)',
  }}>
    <AnimatePresence mode="wait">
      <motion.div key={value}
        initial={{ opacity: 0, rotateX: -80, y: -8 }}
        animate={{ opacity: 1, rotateX: 0, y: 0 }}
        exit={{ opacity: 0, rotateX: 80, y: 8 }}
        transition={{ duration: .22 }}>
        <Typography sx={{
          color: '#FDF3D8', fontFamily: '"Playfair Display",serif',
          fontSize: { xs: '2rem', sm: '2.8rem' }, fontWeight: 700,
          lineHeight: 1.15, fontVariantNumeric: 'tabular-nums',
        }}>{String(value).padStart(2, '0')}</Typography>
      </motion.div>
    </AnimatePresence>
    <Typography sx={{ color: '#C5A880', fontSize: { xs: '.62rem', sm: '.75rem' }, letterSpacing: { xs: 1, sm: 2 }, textTransform: 'uppercase', mt: 1 }}>
      {label}
    </Typography>
  </Box>
);

const WeddingCountdown = () => {
  const [timeLeft, setTimeLeft] = useState(getCountdown);
  useEffect(() => {
    const intervalId = window.setInterval(() => setTimeLeft(getCountdown()), 1000);
    return () => window.clearInterval(intervalId);
  }, []);

  return (
    <LuxuryCard color="rgba(35,25,34,.88)">
      <KhmerLotus size={65} glow />
      <Typography sx={{ color: 'secondary.main', fontFamily: '"Moul",serif', fontSize: { xs: '1rem', sm: '1.2rem' }, mt: 2, mb: 1 }}>
        រាប់ថយក្រោយទៅកាន់ថ្ងៃមង្គលការ
      </Typography>
      <Typography sx={{ color: '#FDFBF7', fontFamily: '"Playfair Display",serif', fontSize: { xs: '1.5rem', sm: '2rem' }, letterSpacing: { xs: 2, sm: 4 }, mb: 1 }}>
        ROYAL KHMER COUNTDOWN
      </Typography>
      <Typography sx={{ color: '#E8D8BD', mb: 4 }}>The countdown to our forever begins</Typography>
      {timeLeft.completed ? (
        <Box sx={{ py: 2 }}>
          <motion.div initial={{ opacity: 0, scale: .85 }} animate={{ opacity: 1, scale: 1 }}>
            <Typography sx={{ color: '#F5DFA8', fontFamily: '"Playfair Display",serif', fontWeight: 700, fontSize: { xs: '1.8rem', sm: '2.5rem' } }}>
              IT'S OUR WEDDING DAY!
            </Typography>
            <Typography sx={{ color: '#E8D8BD', fontFamily: '"Moul",serif', mt: 2, lineHeight: 2 }}>
              សូមអបអរសាទរថ្ងៃមង្គលការរបស់យើង
            </Typography>
          </motion.div>
        </Box>
      ) : (
        <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', flexWrap: 'wrap', gap: { xs: 1, sm: 2 } }}>
          <CountdownUnit value={timeLeft.days} label="Days" />
          <CountdownUnit value={timeLeft.hours} label="Hours" />
          <CountdownUnit value={timeLeft.minutes} label="Minutes" />
          <CountdownUnit value={timeLeft.seconds} label="Seconds" />
        </Box>
      )}
      <Divider sx={{ borderColor: 'rgba(197,168,128,.3)', my: 3 }} />
      <Typography sx={{ color: 'secondary.main', letterSpacing: 1 }}>២១ កក្កដា ២០២៨ • ៥:០០ ល្ងាច</Typography>
      <Typography sx={{ color: 'rgba(255,255,255,.65)', fontSize: '.8rem', mt: 1 }}>Cambodia Standard Time (UTC+7)</Typography>
      <SmallFloralDivider />
    </LuxuryCard>
  );
};

// ======================================================
// MAIN WEDDING INVITATION
// ======================================================

export default function LuxuryWeddingInvitation() {
  const mapUrl = 'https://www.google.com/maps/search/?api=1&query=Koh+Pich+Convention+and+Exhibition+Center+Phnom+Penh+Cambodia';

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{
        minHeight: '100vh', minHeight: '100svh', width: '100%', maxWidth: '100%',
        position: 'relative',
        background: `
          radial-gradient(ellipse at 50% 5%,rgba(183,139,88,.24),transparent 38%),
          radial-gradient(ellipse at 50% 30%,rgba(121,82,111,.22),transparent 55%),
          radial-gradient(circle at 8% 78%,rgba(82,48,75,.30),transparent 38%),
          radial-gradient(circle at 92% 88%,rgba(197,168,128,.14),transparent 42%),
          linear-gradient(145deg,#211725 0%,#493044 42%,#38262F 72%,#1A141D 100%)
        `,
        overflowX: 'hidden', display: 'flex', flexDirection: 'column', alignItems: 'center',
        '&::before': {
          content: '""', position: 'absolute', inset: 0,
          background: 'radial-gradient(circle at center,rgba(255,255,255,.03),transparent 80%)',
          zIndex: 0, pointerEvents: 'none',
        },
      }}>
        {/* Background video is decorative and sits behind the invitation content. */}
        <WeddingVideoBackground />
        <KhmerPatternBackground />
        <FloralCornerTopLeft />
        <FloralCornerBottomRight />
        <KhmerArtFrame />
        <WeddingMusicPlayer />
        <Curtain />

        <Container maxWidth={false} disableGutters sx={{
          position: 'relative', zIndex: 5, width: '100%', maxWidth: '100%',
          px: { xs: 2, sm: 3, md: 5, lg: 8 },
          py: { xs: 8, md: 12 }, pt: { xs: 26, md: 32 },
          boxSizing: 'border-box',
        }}>
          {/* SECTION 1: HERO */}
          <Box sx={{ textAlign: 'center', mb: 8, perspective: '1000px' }}>
            <motion.div initial="hidden" animate="visible" variants={fadeUp}>
              <Typography variant="body2" sx={{ color: 'secondary.main', letterSpacing: 5, textTransform: 'uppercase', mb: 2, textShadow: '1px 1px 3px black' }}>
                Royal Khmer Wedding Invitation
              </Typography>
              <Typography variant="h4" sx={{ mb: 1, fontFamily: '"Moul",serif', fontSize: { xs: '1.5rem', md: '2rem' }, textShadow: '2px 2px 8px rgba(0,0,0,.8)' }}>
                សិរីមង្គលអាពាហ៍ពិពាហ៍
              </Typography>
              <Typography sx={{ color: 'secondary.main', fontFamily: '"Moul",serif', fontSize: { xs: '.9rem', md: '1.1rem' }, mt: 2 }}>
                តាមប្រពៃណីជាតិខ្មែរ
              </Typography>
              <SmallFloralDivider />

              <Typography
                sx={{
                  fontFamily: '"Moul", serif',
                  color: '#C5A880',
                  fontSize: {
                    xs: '1.15rem',
                    sm: '1.55rem',
                    md: '2rem',
                  },
                  lineHeight: 1.8,
                  mb: 3,
                  display: 'block',
                  textAlign: 'center',
                  whiteSpace: 'nowrap',
                  textShadow: '2px 2px 10px rgba(0,0,0,.8)',
                }}
              >
                ម៉ុក កុលសម្បត្តិ &amp; ឡេង ស្រីនីត
              </Typography>

              <Typography sx={{ color: '#E8D8BD', fontSize: { xs: '.9rem', md: '1rem' }, lineHeight: 2.2, mb: 4 }}>
                សូមគោរពអញ្ជើញ<br />
                ឯកឧត្តម លោកជំទាវ លោក លោកស្រី<br />
                អញ្ជើញចូលរួមជាភ្ញៀវកិត្តិយស<br />
                ក្នុងពិធីសិរីមង្គលអាពាហ៍ពិពាហ៍<br />
                របស់យើងខ្ញុំទាំងពីរ។
              </Typography>
              <KhmerSilkBorder />
              <Box sx={{ maxWidth: 390, mx: 'auto', mt: 3, mb: 1, opacity: .82 }}>
                <AngkorWatArt height={112} opacity={.95} />
              </Box>
              <Box sx={{ position: 'relative', display: 'inline-block', mt: 4 }}>
                <motion.div
                  animate={{ y: [0, -15, 0], rotateX: [0, 5, 0], rotateY: [0, -5, 0] }}
                  transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                  style={{ transformStyle: 'preserve-3d' }}>
                  <Box sx={{
                    position: 'relative', width: { xs: 280, md: 320 }, height: { xs: 380, md: 420 },
                    mx: 'auto', mb: 4, border: '4px solid #C5A880',
                    borderRadius: '160px 160px 16px 16px', overflow: 'hidden',
                    boxShadow: '0 20px 50px rgba(0,0,0,.9)',
                    bgcolor: 'rgba(255,255,255,.05)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>
                    <Box component="img" src="/images/couple-1.jpg" alt="ម៉ុក​ កុលសម្បត្តិ & ឡេង​ ស្រីនីត"
                      onError={(event) => { event.currentTarget.style.display = 'none'; }}
                      sx={{ width: '100%', height: '100%', objectFit: 'cover', position: 'absolute', inset: 0 }} />
                    <Typography sx={{ color: 'rgba(255,255,255,.65)', position: 'relative', zIndex: 1, textShadow: '0 2px 5px #000', pointerEvents: 'none' }}>
                      រូបថតគូស្វាមីភរិយា
                    </Typography>
                  </Box>
                </motion.div>
                <Box sx={{ position: 'absolute', top: -30, right: -25 }}>
                  <KhmerLotus size={60} glow />
                </Box>
              </Box>
            </motion.div>
          </Box>

          {/* SECTION 2: PHOTO GALLERY */}
          <WeddingGallery />

          <Box sx={{ textAlign: 'center', color: 'secondary.main', mb: 8, opacity: .7 }}>
            <KeyboardArrowDown sx={{ fontSize: 40 }} />
          </Box>

          {/* SECTION 3: DATE & TIME */}
          <LuxuryCard>
            <Box sx={{ position: 'absolute', top: -10, right: -10, opacity: .4 }}>
              <KhmerKbach size={100} animate={false} />
            </Box>
            <KhmerLotus size={65} />
            <Typography variant="h6" sx={{ color: 'secondary.main', mb: 3, fontFamily: '"Moul",serif' }}>
              កាលបរិច្ឆេទ និង ពេលវេលា
            </Typography>
            <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 3, mb: 3 }}>
              <Typography sx={{ color: '#FFF', fontFamily: '"Playfair Display",serif', fontSize: { xs: '4rem', md: '5rem' } }}>21</Typography>
              <Box sx={{ textAlign: 'left', borderLeft: '2px solid #C5A880', pl: 3 }}>
                <Typography variant="h4" sx={{ color: '#FFF', fontFamily: '"Moul",serif' }}>កក្កដា</Typography>
                <Typography variant="h6" sx={{ color: 'secondary.main' }}>ឆ្នាំ ២០២៨</Typography>
              </Box>
            </Box>
            <Divider sx={{ borderColor: 'rgba(255,255,255,.2)', my: 3 }} />
            <Typography sx={{ color: '#FFF', mb: 1 }}>ថ្ងៃសុក្រ ទី២១ ខែកក្កដា ឆ្នាំ២០២៨</Typography>
            <Typography variant="h6" sx={{ color: 'secondary.main', fontWeight: 'bold' }}>វេលាម៉ោង ៥:០០ ល្ងាច</Typography>
          </LuxuryCard>

          {/* SECTION 4: COUNTDOWN */}
          <WeddingCountdown />

          {/* SECTION 5: LOCATION */}
          <LuxuryCard color="rgba(74,52,36,.5)">
            <Box sx={{ position: 'absolute', bottom: -10, left: -10, opacity: .4 }}>
              <KhmerKbach size={100} animate={false} />
            </Box>
            <LocationOn sx={{ color: '#8FA674', fontSize: 50, mb: 2 }} />
            <Typography variant="h5" sx={{ color: '#FFF', mb: 2, fontFamily: '"Moul",serif' }}>ទីតាំងរៀបចំពិធី</Typography>
            <Typography variant="h6" sx={{ color: 'secondary.main', mb: 1, fontWeight: 'bold' }}>
              មជ្ឈមណ្ឌលសន្និបាត និងពិព័រណ៍កោះពេជ្រ
            </Typography>
            <Typography sx={{ color: 'rgba(255,255,255,.8)', mb: 3 }}>
              (អគារ G)<br />Koh Pich Convention &amp; Exhibition Center
            </Typography>
            <Button component="a" href={mapUrl} target="_blank" rel="noopener noreferrer"
              variant="outlined" size="large"
              sx={{ borderColor: 'secondary.main', color: 'secondary.main', borderRadius: 50, px: 5, py: 1.5, '&:hover': { bgcolor: 'rgba(197,168,128,.1)', borderColor: '#E5C99A' } }}>
              មើលផែនទី
            </Button>
          </LuxuryCard>

          {/* SECTION 6: BLESSING */}
          <LuxuryCard>
            <KhmerLotus size={75} glow />
            <Typography variant="h5" sx={{ color: 'secondary.main', mb: 3, fontFamily: '"Moul",serif' }}>ពាក្យជូនពរ</Typography>
            <Typography sx={{ color: '#FFF', lineHeight: 2.3, fontSize: { xs: '.9rem', md: '1rem' } }}>
              សូមឱ្យគូស្វាមីភរិយាថ្មី<br />
              មានសុភមង្គល សេចក្តីស្រឡាញ់<br />
              និងភាពចម្រុងចម្រើនជារៀងរហូត។<br />
              សូមឱ្យសុភមង្គល និងសំណាងល្អ<br />
              នៅជាមួយអ្នកទាំងពីរជានិច្ច។
            </Typography>
            <SmallFloralDivider />
            <Typography sx={{ fontFamily: '"Great Vibes",cursive', color: '#C5A880', fontSize: '2.5rem' }}>Best Wishes</Typography>
          </LuxuryCard>

          {/* SECTION 7: RSVP */}
          <LuxuryCard color="rgba(255,255,255,.95)">
            <CheckCircle sx={{ fontSize: 60, color: 'secondary.main', mb: 2 }} />
            <Typography variant="h5" sx={{ mb: 2, fontFamily: '"Moul",serif', color: 'primary.main' }}>សូមអរគុណ!</Typography>
            <Typography sx={{ color: 'text.secondary', mb: 3, lineHeight: 2 }}>
              ការចូលរួមរបស់លោកអ្នក គឺជាកិត្តិយសដ៏ធំធេងសម្រាប់យើងខ្ញុំ។
              យើងខ្ញុំរង់ចាំទទួលស្វាគមន៍ លោកអ្នកដោយសេចក្តីរីករាយ។
            </Typography>
            <FavoriteBorder sx={{ color: 'secondary.main', fontSize: 30 }} />
          </LuxuryCard>

          {/* SECTION 8: FOOTER */}
          <Box sx={{ textAlign: 'center', pb: 8 }}>
            <KhmerKbach size={100} />
            <SmallFloralDivider />

            <Typography sx={{ color: 'secondary.main', fontFamily: '"Moul",serif', fontSize: '.85rem', mb: 2 }}>
              សិរីសួស្តី និងសុភមង្គល
            </Typography>
            <KhmerSilkBorder />
            <Typography variant="body2" sx={{ color: 'rgba(255,255,255,.5)', letterSpacing: 4, mt: 3 }}>
              THANK YOU
            </Typography>
          </Box>
        </Container>
      </Box>
    </ThemeProvider>
  );
}
