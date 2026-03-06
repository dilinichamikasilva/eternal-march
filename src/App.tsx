import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';

function App() {
  const [isOpen, setIsOpen] = useState(false);

  const handleOpen = () => {
    setIsOpen(true);
    const count = 200;
    const defaults = { origin: { y: 0.7 }, colors: ['#7d1d2e', '#C5A059', '#fce4ec'] };

    function fire(particleRatio: number, opts: any) {
      confetti({ ...defaults, ...opts, particleCount: Math.floor(count * particleRatio) });
    }

    fire(0.25, { spread: 26, startVelocity: 55 });
    fire(0.2, { spread: 60 });
    fire(0.35, { spread: 100, decay: 0.91, scalar: 0.8 });
    fire(0.1, { spread: 120, startVelocity: 25, decay: 0.92, scalar: 1.2 });
    fire(0.1, { spread: 120, startVelocity: 45 });
  };

  return (
    <div className="relative min-h-screen w-full bg-romantic-black flex items-center justify-center py-6 px-4 md:py-10 md:px-6 font-display overflow-x-hidden">
      
      {/* BACKGROUND LAYER: Optimized for mobile performance */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <motion.div 
          animate={{ scale: [1, 1.1, 1], opacity: [0.2, 0.3, 0.2] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[-5%] left-[-5%] w-[80%] h-[60%] bg-velvet-rose rounded-full blur-[80px] md:blur-[120px]" 
        />
        <motion.div 
          animate={{ scale: [1.1, 1, 1.1], opacity: [0.15, 0.25, 0.15] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-[-5%] right-[-5%] w-[70%] h-[50%] bg-gold-leaf rounded-full blur-[80px] md:blur-[100px]" 
        />
      </div>

      <AnimatePresence mode="wait">
        {!isOpen ? (
          <motion.div
            key="intro"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8, filter: "blur(10px)" }}
            className="relative z-10 flex flex-col items-center text-center px-4"
          >
            <motion.span 
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="text-gold-leaf text-[10px] md:text-xs tracking-[0.5em] md:tracking-[0.8em] uppercase mb-4"
            >
              A special message for you
            </motion.span>
            <h1 className="text-white text-5xl sm:text-7xl md:text-9xl font-handwriting mb-10 drop-shadow-2xl leading-tight">
              Dearest...
            </h1>
            
            <button
              onClick={handleOpen}
              className="group relative px-8 py-4 md:px-12 md:py-5 overflow-hidden rounded-full border border-gold-leaf/40 backdrop-blur-md transition-all active:scale-95"
            >
              <div className="absolute inset-0 bg-gold-leaf/10 opacity-0 group-hover:opacity-100 transition-opacity" />
              <span className="relative text-white tracking-[0.2em] md:tracking-[0.3em] uppercase text-[10px] md:text-xs font-bold transition-colors">
                Unveil the Magic
              </span>
            </button>
          </motion.div>
        ) : (
          <motion.div
            key="card"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="relative z-10 w-full max-w-lg md:max-w-xl"
          >
            {/* The Glass Card Container */}
            <div className="relative bg-white/[0.04] backdrop-blur-2xl border border-white/10 rounded-[30px] md:rounded-[40px] shadow-2xl p-1 overflow-hidden">
              
              <div className="border border-gold-leaf/20 rounded-[28px] md:rounded-[38px] p-6 sm:p-8 md:p-12 flex flex-col items-center text-center">
                
                {/* 25th Badge */}
                <motion.div 
                  initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.3 }}
                  className="mb-4 md:mb-6 px-3 py-1 border border-gold-leaf/40 rounded-full"
                >
                  <span className="text-gold-leaf text-[9px] md:text-[10px] tracking-[0.2em] font-bold uppercase">Celebrating 25 Years</span>
                </motion.div>

                <h3 className="text-white text-4xl sm:text-5xl md:text-7xl font-handwriting mb-6 md:mb-8 leading-tight">
                  To the one who <br/> <span className="text-gold-leaf">holds my heart</span>
                </h3>

                <div className="w-12 md:w-16 h-[1px] bg-gradient-to-r from-transparent via-gold-leaf/50 to-transparent mb-6 md:mb-8" />

                {/* Responsive Message Area */}
                <div className="space-y-4 md:space-y-6 text-white/90 text-sm sm:text-base md:text-lg leading-relaxed font-light px-2">
                  <p className="italic font-serif opacity-80 leading-snug">
                    "I don’t have a perfect gift to give you, but I hope this small surprise brings a smile to your face."
                  </p>
                  
                  <p className="px-1">
                    I invite you to come and celebrate your 
                    <span className="text-gold-leaf font-semibold mx-1 text-lg md:text-xl block sm:inline">25th Birthday</span> 
                    tomorrow with me.
                  </p>
                  
                  {/* Event Details Box - More compact on mobile */}
                  <div className="bg-white/5 rounded-2xl md:rounded-3xl p-4 md:p-6 border border-white/10 mt-6 md:mt-8 backdrop-blur-sm shadow-inner">
                    <p className="text-gold-leaf font-bold text-3xl md:text-4xl tracking-tighter mb-1">TOMORROW</p>
                    <p className="text-[9px] md:text-[10px] uppercase tracking-[0.3em] md:tracking-[0.5em] opacity-70 text-white">March 07 • 7:00 PM</p>
                  </div>
                </div>

                <motion.a
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  href="https://maps.app.goo.gl/J4yFE6eetnX5eQSGA" 
                  target="_blank"
                  className="mt-8 md:mt-12 w-full sm:w-auto px-8 md:px-10 py-4 bg-gold-leaf text-black rounded-full transition-all uppercase tracking-[0.2em] md:tracking-[0.3em] text-[10px] font-black shadow-lg shadow-gold-leaf/20"
                >
                  Reveal Secret Location
                </motion.a>
              </div>
            </div>

            <p className="text-center mt-6 md:mt-8 text-white/30 text-[8px] md:text-[9px] uppercase tracking-[0.3em] md:tracking-[0.4em]">
              Handcrafted for you with love
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;