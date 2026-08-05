"use client";

import React from "react";
import { FaHeart } from "react-icons/fa";

interface CalendarProps {
  dateString: string;
}

const Calendar: React.FC<CalendarProps> = ({ dateString }) => {
  // Parse date and highlight day safely supporting full date strings or just day numbers
  const parseConfiguredDate = (dateStr: string) => {
    let year = 2026;
    let month = 7; // 0-indexed, August
    let highlightDay = 27;

    if (dateStr) {
      const trimmed = dateStr.trim();
      // Check if it is just a day number (e.g., "27" or "15")
      if (/^\d+$/.test(trimmed)) {
        const parsedDay = parseInt(trimmed, 10);
        if (parsedDay >= 1 && parsedDay <= 31) {
          highlightDay = parsedDay;
        }
      } else {
        // Try parsing as full date
        const parsedDate = new Date(trimmed);
        if (!isNaN(parsedDate.getTime())) {
          year = parsedDate.getFullYear();
          month = parsedDate.getMonth();
          highlightDay = parsedDate.getDate();
        }
      }
    }
    return { year, month, highlightDay };
  };

  const { year, month, highlightDay } = parseConfiguredDate(dateString);

  // Armenian Month names
  const armenianMonths = [
    "ՀՈՒՆՎԱՐ",     // January
    "ՓԵՏՐՎԱՐ",    // February
    "ՄԱՐՏ",        // March
    "ԱՊՐԻԼ",       // April
    "ՄԱՅԻՍ",       // May
    "ՀՈՒՆԻՍ",      // June
    "ՀՈՒԼԻՍ",      // July
    "ՕԳՈՍՏՈՍ",     // August
    "ՍԵՊՏԵՄԲԵՐ",   // September
    "ՀՈԿՏԵՄԲԵՐ",   // October
    "ՆՈՅԵՄԲԵՐ",    // November
    "ԴԵԿՏԵՄԲԵՐ"    // December
  ];

  const monthName = armenianMonths[month] || armenianMonths[7];

  // Get days in month
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  // Get first day of the week for the 1st of the month
  const firstDayIndex = new Date(year, month, 1).getDay(); // 0 = Sunday, 1 = Monday, etc.

  // Weekdays headers in Armenian (Sunday-first layout to align with standard grid)
  const weekdays = ["Կի", "Եր", "Եք", "Չո", "Հի", "Ու", "Շա"];

  // Generate days array
  const dayCells = [];
  // Fill empty cells before the 1st day of the month
  for (let i = 0; i < firstDayIndex; i++) {
    dayCells.push(null);
  }
  // Fill day numbers
  for (let d = 1; d <= daysInMonth; d++) {
    dayCells.push(d);
  }

  return (
    <div
      className="w-full max-w-[280px] mx-auto bg-black/40 backdrop-blur-md border border-white/20 rounded-2xl p-4 my-4 text-white font-ovo shadow-xl select-none"
      style={{
        WebkitBackdropFilter: "blur(16px)",
        backdropFilter: "blur(16px)",
        backgroundColor: "rgba(0, 0, 0, 0.45)",
      }}
    >
      {/* Month & Year Header */}
      <div className="text-center text-sm tracking-[3px] font-bold mb-3 uppercase">
        {monthName} {year}
      </div>

      {/* Weekdays Grid */}
      <div className="grid grid-cols-7 gap-1 text-center font-legan text-[10px] text-white/50 mb-2 border-b border-white/10 pb-1">
        {weekdays.map((day, idx) => (
          <div key={idx} className="w-full py-0.5">
            {day}
          </div>
        ))}
      </div>

      {/* Days Grid */}
      <div className="grid grid-cols-7 gap-y-1.5 gap-x-1 text-center items-center">
        {dayCells.map((day, idx) => {
          if (day === null) {
            return <div key={`empty-${idx}`} className="w-8 h-8 aspect-square" />;
          }

          const isWeddingDay = day === highlightDay;

          return (
            <div key={`day-${day}`} className="flex justify-center items-center w-8 h-8 aspect-square relative">
              {isWeddingDay ? (
                <div className="relative flex items-center justify-center w-8 h-8 aspect-square animate-heartbeat scale-110">
                  <FaHeart className="text-white w-8 h-8 aspect-square drop-shadow-[0_0_6px_rgba(255,255,255,0.5)]" />
                  <span className="absolute text-black text-[10px] font-bold font-ovo pb-0.5 select-none">
                    {day}
                  </span>
                </div>
              ) : (
                <span className="text-xs font-ovo text-white/80">{day}</span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Calendar;
