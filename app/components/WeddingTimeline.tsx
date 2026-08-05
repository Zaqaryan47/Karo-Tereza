"use client";

import React from "react";
import Link from "next/link";
import { config } from "@/lib/config";

interface TimelineItem {
  time: string;
  title: string;
  place: string;
  address: string;
  mapLink: string;
  icon: string;
  iconSize?: number;
  iconSizeMobile?: number;
  iconColor?: string;
  iconGap?: number;
}

interface TimelineStyle {
  desktopItemGap?: number;
  mobileItemGap?: number;
}

interface WeddingTimelineProps {
  timelineData: TimelineItem[];
  timelineStyle?: TimelineStyle;
}

const TimelineIcon = ({
  item,
  size,
  className,
  style,
}: {
  item: TimelineItem;
  size: number;
  className?: string;
  style?: React.CSSProperties;
}) => {
  const color = (item.iconColor || "#ffffff").trim();

  if (color.toLowerCase() === "original") {
    return (
      <img
        src={item.icon}
        alt={item.title}
        style={{
          width: `${size}px`,
          height: `${size}px`,
          ...style,
        }}
        className={className}
      />
    );
  }

  return (
    <span
      aria-hidden="true"
      style={{
        width: `${130}px`,
        height: `${130}px`,
        backgroundColor: color,
        WebkitMaskImage: `url("${item.icon}")`,
        WebkitMaskPosition: "center",
        WebkitMaskRepeat: "no-repeat",
        WebkitMaskSize: "contain",
        maskImage: `url("${item.icon}")`,
        maskPosition: "center",
        maskRepeat: "no-repeat",
        maskSize: "contain",
        ...style,
      }}
      className={className}
    />
  );
};

const WeddingTimeline: React.FC<WeddingTimelineProps> = ({ timelineData, timelineStyle }) => {
  const desktopItemGap = timelineStyle?.desktopItemGap ?? 8;
  const mobileItemGap = timelineStyle?.mobileItemGap ?? 16;

  // Retrieve configurations from config
  const {
    showTime,
    showTitle,
    showPlace,
    showAddress,
    textColor,
    timeColor,
    timeSize,
    titleSize,
    placeSize,
    addressSize,
    iconBgColor,
    iconBorderColor,
  } = config.dayTimelineConfig;

  return (
    <div className="relative w-full font-ovo select-none">
      {/* Desktop View (md and up) - Alternating vertically */}
      <div className="hidden md:block relative w-full max-w-2xl mx-auto">
        {/* Central Wavy Line */}
        

        {/* Rows */}
        <div className="flex flex-col" style={{ gap: `${desktopItemGap}px` }}>
          {timelineData.map((item, index) => {
            const isLeft = index % 2 === 0;
            const size = item.iconSize || 80;
            const iconGap = item.iconGap ?? 4;

            return (
              <div key={index} className="grid grid-cols-2 gap-x-14 items-center min-h-[105px]">
                {/* Left Side */}
                {isLeft ? (
                  <div className="text-right flex flex-col items-end pr-6">
                    <TimelineIcon
                      item={item}
                      size={size}
                      style={{
                        marginBottom: `${iconGap}px`,
                      }}
                      className="object-contain"
                    />
                    {showTime && (
                      <span 
                        style={{ color: timeColor, fontSize: timeSize }} 
                        className="font-bold tracking-widest leading-none"
                      >
                        {item.time}
                      </span>
                    )}
                    {showTitle && (
                      <h4 
                        style={{ color: textColor, fontSize: titleSize }} 
                        className="font-ovo font-bold mt-1 leading-tight"
                      >
                        {item.title}
                      </h4>
                    )}
                    {showPlace && (
                      <p 
                        style={{ color: textColor, fontSize: placeSize }} 
                        className="font-legan mt-0.5 leading-tight opacity-90"
                      >
                        {item.place}
                      </p>
                    )}
                    {showAddress && (
                      <p 
                        style={{ color: textColor, fontSize: addressSize }} 
                        className="font-legan mt-0.5 leading-tight opacity-60 max-w-[200px]"
                      >
                        {item.address}
                      </p>
                    )}
                    {item.mapLink && item.mapLink !== "#" && (
                      <Link
                        href={item.mapLink}
                        target="_blank"
                        className="text-[9px] uppercase font-legan text-white hover:text-black mt-1.5 border border-white/40 rounded-full px-3 py-0.5 transition bg-white/10 hover:bg-white"
                      >
                        Քարտեզ
                      </Link>
                    )}
                  </div>
                ) : (
                  <div />
                )}

                {/* Right Side */}
                {!isLeft ? (
                  <div className="text-left flex flex-col items-start pl-6">
                    <TimelineIcon
                      item={item}
                      size={size}
                      style={{
                        marginBottom: `${iconGap}px`,
                      }}
                      className="object-contain"
                    />
                    {showTime && (
                      <span 
                        style={{ color: timeColor, fontSize: timeSize }} 
                        className="font-bold tracking-widest leading-none"
                      >
                        {item.time}
                      </span>
                    )}
                    {showTitle && (
                      <h4 
                        style={{ color: textColor, fontSize: titleSize }} 
                        className="font-ovo font-bold mt-1 leading-tight"
                      >
                        {item.title}
                      </h4>
                    )}
                    {showPlace && (
                      <p 
                        style={{ color: textColor, fontSize: placeSize }} 
                        className="font-legan mt-0.5 leading-tight opacity-90"
                      >
                        {item.place}
                      </p>
                    )}
                    {showAddress && (
                      <p 
                        style={{ color: textColor, fontSize: addressSize }} 
                        className="font-legan mt-0.5 leading-tight opacity-60 max-w-[200px]"
                      >
                        {item.address}
                      </p>
                    )}
                    {item.mapLink && item.mapLink !== "#" && (
                      <Link
                        href={item.mapLink}
                        target="_blank"
                        className="text-[9px] uppercase font-legan text-white hover:text-black mt-1.5 border border-white/40 rounded-full px-3 py-0.5 transition bg-white/10 hover:bg-white"
                      >
                        Քարտեզ
                      </Link>
                    )}
                  </div>
                ) : (
                  <div />
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Mobile View (sm and down) - Stacked vertically */}
      <div className="md:hidden relative flex flex-col items-center w-full max-w-[320px] mx-auto px-4">
        {/* Wavy Line on Left */}
    

        {/* Stacked Items */}
        <div className="w-full flex flex-col" style={{ gap: `${mobileItemGap}px` }}>
          {timelineData.map((item, index) => {
            const size = item.iconSize || 80;
            const mobileContainerSize = item.iconSizeMobile || Math.round(size * 0.55);
            const mobileIconSize = mobileContainerSize;
            
            const lineCenter = 32;
            const leftOffset = lineCenter - (mobileContainerSize / 2);
            const paddingLeft = lineCenter + (mobileContainerSize / 2) + 99;

            return (
              <div 
                key={index} 
                style={{ paddingLeft: `${paddingLeft}px` }}
                className="flex flex-col items-start text-left relative min-h-[90px] w-full justify-center"
              >
                {/* Event Icon with configurable background & border */}
                <div
                  style={{
                    width: `${130}px`,
                    height: `${130}px`,
                    left: `${leftOffset}px`,
                    backgroundColor: iconBgColor,
                    borderColor: iconBorderColor,
                  }}
                  className="absolute top-1/2 -translate-y-1/2 border flex items-center justify-center shadow-lg rounded-full overflow-hidden"
                >
                  <TimelineIcon
                    item={item}
                    size={mobileIconSize}
                    className="object-contain"
                  />
                </div>

                {showTime && (
                  <span 
                    style={{ color: timeColor, fontSize: timeSize }} 
                    className="font-bold tracking-wider leading-none"
                  >
                    {item.time}
                  </span>
                )}
                {showTitle && (
                  <h4 
                    style={{ color: textColor, fontSize: titleSize }} 
                    className="font-ovo font-bold mt-0.5 text-white leading-tight"
                  >
                    {item.title}
                  </h4>
                )}
                {showPlace && (
                  <p 
                    style={{ color: textColor, fontSize: placeSize }} 
                    className="font-legan mt-0.5 leading-tight opacity-90"
                  >
                    {item.place}
                  </p>
                )}
                {showAddress && (
                  <p 
                    style={{ color: textColor, fontSize: addressSize }} 
                    className="font-legan mt-0.5 leading-tight opacity-60"
                  >
                    {item.address}
                  </p>
                )}
                {item.mapLink && item.mapLink !== "#" && (
                  <Link
                    href={item.mapLink}
                    target="_blank"
                    className="text-[8px] uppercase font-legan text-white hover:text-black mt-1.5 border border-white/40 rounded-full px-2.5 py-0.5 transition bg-white/10 hover:bg-white"
                  >
                    Քարտեզ
                  </Link>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default WeddingTimeline;
