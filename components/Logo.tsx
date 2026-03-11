
import React from 'react';

export const YakstechLogo: React.FC<{ className?: string }> = ({ className = "w-10 h-10" }) => {
  return (
    <div className={`${className} relative flex items-center justify-center`}>
      <img 
        src="https://i.ibb.co/3YfcmXTM/logo.png" 
        alt="Yakstech Logo" 
        className="w-full h-full object-contain"
        referrerPolicy="no-referrer"
        onError={(e) => {
          // Fallback if the direct link guess is wrong
          const target = e.target as HTMLImageElement;
          if (target.src !== "https://picsum.photos/seed/yakstech/200/200") {
            target.src = "https://picsum.photos/seed/yakstech/200/200";
          }
        }}
      />
    </div>
  );
};
