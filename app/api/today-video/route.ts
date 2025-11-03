import { NextResponse } from 'next/server'

const asmrVideos = [
  {
    title: "Satisfying Soap Cutting",
    description: "Watch perfectly cut soap pieces in mesmerizing patterns. Pure satisfaction guaranteed.",
    url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ"
  },
  {
    title: "Kinetic Sand Cutting",
    description: "Smooth kinetic sand being sliced with precision. Ultra relaxing and oddly satisfying.",
    url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ"
  },
  {
    title: "Slime Mixing Paradise",
    description: "Colorful slimes being mixed and stretched. ASMR sounds included for maximum relaxation.",
    url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ"
  },
  {
    title: "Perfect Paint Mixing",
    description: "Watch vibrant colors blend into perfect harmony. Hypnotic and calming.",
    url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ"
  },
  {
    title: "Bubble Wrap Popping",
    description: "The ultimate stress relief - systematic bubble wrap popping in HD quality.",
    url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ"
  },
  {
    title: "Satisfying Carpet Cleaning",
    description: "Deep carpet cleaning transformation. Watch the dirt disappear before your eyes.",
    url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ"
  },
  {
    title: "Hydraulic Press Crushing",
    description: "Various objects meeting the hydraulic press. Oddly satisfying destruction.",
    url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ"
  },
  {
    title: "Perfect Food Cutting",
    description: "Knife skills at their finest. Watch foods being cut with surgical precision.",
    url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ"
  },
  {
    title: "Magnetic Balls Arrangement",
    description: "Thousands of magnetic balls forming perfect geometric shapes. Pure zen.",
    url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ"
  },
  {
    title: "Calligraphy & Lettering",
    description: "Beautiful brush strokes forming elegant letters. Meditative and artistic.",
    url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ"
  },
  {
    title: "Ice Crushing Symphony",
    description: "Crispy ice being crushed and shaped. Cool, refreshing, and satisfying.",
    url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ"
  },
  {
    title: "Jelly Cutting Compilation",
    description: "Colorful jellies being sliced smoothly. Jiggly and mesmerizing.",
    url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ"
  },
  {
    title: "Power Washing Magic",
    description: "Dirty surfaces transformed instantly with pressure washing. So satisfying.",
    url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ"
  },
  {
    title: "Marble Run Perfection",
    description: "Marbles rolling through intricate tracks. Smooth, rhythmic, and hypnotic.",
    url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ"
  },
  {
    title: "Resin Art Creation",
    description: "Liquid resin forming stunning art pieces. Watch the magic happen in real-time.",
    url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ"
  }
]

export async function GET() {
  const today = new Date()
  const dayOfYear = Math.floor((today.getTime() - new Date(today.getFullYear(), 0, 0).getTime()) / 1000 / 60 / 60 / 24)
  const videoIndex = dayOfYear % asmrVideos.length

  return NextResponse.json(asmrVideos[videoIndex])
}
