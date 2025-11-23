import { NextResponse } from "next/server";

interface Quote {
  text: string;
  author?: string;
}

// ...curated daily quotes...
const QUOTES: Quote[] = [
  { text: "The only bad workout is the one that didn't happen.", author: "Unknown" },
  { text: "Progress, not perfection.", author: "Unknown" },
  { text: "Do something today that your future self will thank you for.", author: "Sean Patrick" },
  { text: "It never gets easier, you just get stronger.", author: "Unknown" },
  { text: "Discipline is choosing between what you want now and what you want most.", author: "Unknown" },
  { text: "Small steps every day.", author: "Unknown" },
  { text: "Sweat is fat crying.", author: "Unknown" },
  { text: "Believe you can and you're halfway there.", author: "Theodore Roosevelt" },
  { text: "Don't limit your challenges. Challenge your limits.", author: "Unknown" },
  { text: "Success starts with self-discipline.", author: "Unknown" },
  { text: "You are stronger than you think.", author: "Unknown" },
  { text: "A little progress each day adds up to big results.", author: "Satya Nani" },
  { text: "Your body can stand almost anything. It’s your mind you have to convince.", author: "Unknown" },
  { text: "Action is the foundational key to all success.", author: "Pablo Picasso" },
  { text: "If it doesn’t challenge you, it won’t change you.", author: "Fred DeVito" },
  { text: "The pain you feel today will be the strength you feel tomorrow.", author: "Unknown" },
  { text: "Motivation gets you going. Habit keeps you going.", author: "Jim Ryun" },
  { text: "You don't have to be extreme, just consistent.", author: "Unknown" },
  { text: "The secret of getting ahead is getting started.", author: "Mark Twain" },
  { text: "Don't count the days. Make the days count.", author: "Muhammad Ali" },
];

export function GET() {
  // Use UTC day number so it changes once per UTC day for all users
  const now = new Date();
  const utcMidnight = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate());
  const dayNumber = Math.floor(utcMidnight / 86400000); // days since epoch
  const idx = dayNumber % QUOTES.length;
  const quote = QUOTES[idx];

  return NextResponse.json({ ...quote, index: idx, total: QUOTES.length });
}
