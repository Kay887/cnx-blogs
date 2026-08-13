'use client';

import { useEffect } from 'react';

export default function ReadingIndicator() {
    useEffect(() => {
        const desktopFill = document.getElementById('readingIndicatorFill');
        const mobileFill = document.getElementById('readingIndicatorFillMobile');
        const text = document.getElementById('readingIndicatorText');
        const status = document.getElementById('readingIndicatorStatus');

        const update = () => {
            const winScroll = window.pageYOffset || document.documentElement.scrollTop;
            const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            const scrolled = height > 0 ? winScroll / height : 0;
            const percent = Math.min(100, Math.max(0, Math.round(scrolled * 100)));

            if (desktopFill) desktopFill.style.transform = `scaleY(${scrolled})`;
            if (mobileFill) mobileFill.style.transform = `scaleX(${scrolled})`;
            if (text) text.innerText = `${percent}% INTEL READ`;
            if (status) {
                if (percent === 100) {
                    status.style.background = 'rgb(168,85,247)';
                    status.style.boxShadow = '0 0 10px rgba(168,85,247,0.8)';
                } else {
                    status.style.background = '';
                    status.style.boxShadow = '';
                }
            }
        };

        window.addEventListener('scroll', update, { passive: true });
        update();
        return () => window.removeEventListener('scroll', update);
    }, []);

    return (
        <>
            {/* MOBILE: horizontal bar pinned just below the top header */}
            <div className="xl:hidden fixed left-0 right-0 z-[9997]" style={{ top: '72px' }}>
                <div className="flex justify-end pr-3 pb-1">
                    <span
                        id="readingIndicatorText"
                        className="text-[9px] font-black tracking-[0.2em] text-zinc-400 uppercase"
                    >
                        0% INTEL READ
                    </span>
                </div>
                <div className="relative w-full h-[2px] bg-zinc-800/50">
                    <div
                        id="readingIndicatorFillMobile"
                        className="absolute top-0 left-0 h-full bg-gradient-to-r from-purple-500 via-violet-500 to-cyan-500 origin-left transition-transform duration-100 ease-out"
                        style={{ transform: 'scaleX(0)', width: '100%', boxShadow: '0 0 8px rgba(168,85,247,0.8)' }}
                    />
                </div>
            </div>

            {/* DESKTOP: vertical bar on the right side */}
            <div className="hidden xl:flex fixed right-4 top-1/2 -translate-y-1/2 z-[9998] flex-col items-center gap-2">
                <span
                    className="text-[9px] font-black tracking-[0.2em] text-zinc-400 uppercase whitespace-nowrap"
                    style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
                >
                    0% INTEL READ
                </span>
                <div className="bg-zinc-800/50 relative rounded-full overflow-hidden backdrop-blur-md border border-white/20 w-[2px] h-64">
                    <div
                        id="readingIndicatorFill"
                        className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-purple-500 via-violet-500 to-cyan-500 origin-top transition-transform duration-100 ease-out"
                        style={{ transform: 'scaleY(0)', boxShadow: '0 0 20px rgba(168,85,247,0.8)' }}
                    />
                </div>
                <div
                    id="readingIndicatorStatus"
                    className="w-3 h-3 rounded-full transition-all duration-500 bg-zinc-800 border border-white/30"
                    style={{ boxShadow: '0 0 10px rgba(255,255,255,0.1)' }}
                />
            </div>
        </>
    );
}
