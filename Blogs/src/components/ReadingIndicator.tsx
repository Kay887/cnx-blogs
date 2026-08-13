'use client';

import { useState, useEffect } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

export default function ReadingIndicator() {
    const [progress, setProgress] = useState(0);
    const { scrollYProgress } = useScroll();
    
    // Smooth the progress value
    const scaleY = useSpring(scrollYProgress, {
        stiffness: 100,
        damping: 30,
        restDelta: 0.001
    });

    useEffect(() => {
        return scrollYProgress.onChange(v => setProgress(Math.round(v * 100)));
    }, [scrollYProgress]);

    return (
        <div className="fixed z-[100] flex items-center transition-all duration-500 xl:flex-col xl:right-8 xl:top-1/2 xl:-translate-y-1/2 xl:gap-6 xl:bottom-auto xl:left-auto bottom-28 right-6 flex-row-reverse gap-6 bg-zinc-950/80 backdrop-blur-xl p-3 px-5 rounded-full border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.5)] xl:bg-transparent xl:p-0 xl:border-none xl:shadow-none">
            {/* Percentage Text */}
            <div className="text-purple-400 font-mono text-[10px] xl:text-sm font-black xl:rotate-90 xl:mb-12 whitespace-nowrap tracking-[0.2em] uppercase drop-shadow-[0_0_8px_rgba(168,85,247,0.4)]">
                {progress}% INTEL READ
            </div>
            
            {/* Progress Bar Track - Rotated on mobile to make scaleY look horizontal */}
            <div className="bg-zinc-800/50 relative rounded-full overflow-hidden backdrop-blur-md border border-white/5 xl:w-[2px] xl:h-64 w-[2px] h-8 mx-8 xl:mx-0 xl:rotate-0 -rotate-90">
                {/* Active Progress Fill */}
                <motion.div 
                    className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-purple-500 via-violet-500 to-cyan-500 origin-top shadow-[0_0_15px_rgba(168,85,247,0.5)]"
                    style={{ scaleY }}
                />
            </div>

            {/* Status indicator */}
            <div className={`w-2 h-2 xl:w-3 xl:h-3 rounded-full transition-all duration-500 ${progress > 98 ? 'bg-cyan-400 shadow-[0_0_20px_rgba(34,211,238,0.8)] scale-125' : 'bg-zinc-800 border border-white/10'}`} />
        </div>
    );
}
