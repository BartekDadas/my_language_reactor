import React, { useEffect, useState } from 'react';
import { subtitleObserver, SubtitleEvent } from '../lib/subtitleObserver';

export const Overlay: React.FC = () => {
    const [subtitle, setSubtitle] = useState<string>('');
    const [isActive, setIsActive] = useState<boolean>(false);

    // Mock translation for Phase 1
    const mockTranslation = subtitle ? `[Mock Native Translation]: ${subtitle}` : '';

    useEffect(() => {
        // Subscribe to subtitle changes
        const unsubscribe = subtitleObserver.subscribe((event: SubtitleEvent) => {
            setSubtitle(event.text);
            setIsActive(event.isActive);
        });

        return () => {
            unsubscribe();
        };
    }, []);

    if (!isActive || !subtitle) return null;

    return (
        <div className="absolute bottom-[10%] left-0 w-full flex flex-col items-center justify-center pointer-events-none z-[99999]">
            <div className="flex flex-col items-center text-center max-w-4xl px-8 py-2 bg-black/60 rounded backdrop-blur-sm pointer-events-auto shadow-lg">
                {/* Target Language Subtitle */}
                <div className="text-3xl font-bold text-white drop-shadow-md mb-2">
                    {subtitle.split(' ').map((word, i) => (
                        <span
                            key={i}
                            className="inline-block mr-2 hover:text-red-400 hover:scale-110 cursor-pointer transition-transform duration-150"
                            title="Click for dictionary"
                        >
                            {word}
                        </span>
                    ))}
                </div>

                {/* Native Language Translation */}
                <div className="text-xl text-yellow-300 font-medium drop-shadow-md">
                    {mockTranslation}
                </div>
            </div>
        </div>
    );
};
