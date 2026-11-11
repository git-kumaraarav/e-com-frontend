import {cn} from '@/lib/utils';
import React from 'react';

interface InstagramReelProps {
  reelId: string; // The ID from the URL (e.g., C3k-XXXXXXX from instagram.com/reel/C3k-XXXXXXX/)
}
const InstaEmbed = ({className, children}:{className?: string, children?: React.ReactNode}) => {
    const reelId = "DfPHOrCRiN8"
    return (
        <div className="w-full max-w-[320px] mx-auto aspect-[9/16] overflow-hidden rounded-xl shadow-md border border-gray-200 bg-white">
        <iframe
            src={`https://www.instagram.com/reel/${reelId}/embed`}
            className="w-full h-full"
            frameBorder="0"
            scrolling="no"
            allow="encrypted-media"
        />
        </div>
    );
}
export default InstaEmbed;