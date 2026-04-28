"use client";

import { useState, useEffect, useRef } from "react";
import { Libre_Baskerville, EB_Garamond } from "next/font/google";

type Poem = {
  title: string;
  text: React.ReactNode;
  humanAudio: string;
  aiAudio: string;
  humanVisuals: string[];
  aiVisuals: string[];
  credits: {
    poem: string;
    humanMusic: string;
    aiMusic: string;
    humanArt: string;
    aiArt: string;
  };
};

const libre = Libre_Baskerville({
  subsets: ["latin"],
  weight: ["400", "700"],
});
const garamond = EB_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

export default function Home() {
  const [screen, setScreen] = useState<"home" | "houses" | "human" | "ai">("home");
  const [currentPoemIndex, setCurrentPoemIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
const audioPlayerRef = useRef<HTMLAudioElement | null>(null);
  const [transitioning, setTransitioning] = useState(false);
  const [aiBgIndex, setAiBgIndex] = useState(0);
const [humanBgIndex, setHumanBgIndex] = useState(0);
const [showCredits, setShowCredits] = useState(false);
const [sparkles, setSparkles] = useState<
  { x: number; y: number; id: number }[]
>([]);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
     setMouse({ x: e.clientX, y: e.clientY });

setSparkles((prev) => [
  ...prev.slice(-12),
  { x: e.clientX, y: e.clientY, id: Date.now() + Math.random() },
]);

document.documentElement.style.setProperty("--x", `${e.clientX}px`);
document.documentElement.style.setProperty("--y", `${e.clientY}px`);
    };
    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, []);
  
  useEffect(() => {
  if (screen !== "ai") return;

  const interval = setInterval(() => {
    setAiBgIndex((prev) => {
      const total = poems[currentPoemIndex].aiVisuals.length;
      return (prev + 1) % total;
    });
  }, 7000);

  return () => clearInterval(interval);
}, [screen, currentPoemIndex]);


useEffect(() => {
  if (screen !== "human") return;

  const interval = setInterval(() => {
    setHumanBgIndex((prev) => {
      const total = poems[currentPoemIndex].humanVisuals.length;
      return (prev + 1) % total;
    });
  }, 7000);

  return () => clearInterval(interval);
}, [screen, currentPoemIndex]);


  const poems: Poem[] = [
    {
      title: "reminiscence",
      text: `The shore eulogizes the asymmetry
that the western sand dunes engrave
succeeding the whirring wind whirlpool
Resisting the meandering mirage oasis.

Hanging above her mulberry silk shawl
twinkle in gray, pristine skin histories
candle-lit, auspicious turmeric arora
We pray as to the deities on passing by an image.

Ochre wet foreshore, fettered footprints, salted oxygen
and if you run away from waves
Does it seek your touch
or the howling haven behind?

Every night we walk under the same moon,
reminiscent recollection of the light we shared.
This numinous nascent night, star-lit sand blinding,
do you look at it again?`,
      humanAudio: "/audio/human1.mp3",
      aiAudio: "/audio/ai1.mp3",
      humanVisuals: [
  "/images/human-poem1-1.jpg",
  "/images/human-poem1-2.jpg",
  "/images/human-poem1-3.jpg"
],
      aiVisuals: [
  "/images/ai-poem1-1.jpg",
  "/images/ai-poem1-2.jpg",
  "/images/ai-poem1-3.jpg",
  "/images/ai-poem1-4.jpg"
],
credits: {
  poem: "ruchika bhuyan",
  humanMusic: "eric jiang",
  aiMusic: "gemini",
  humanArt: "aarav kumar | ananya mukerji",
  aiArt: "chatgpt 4o | gemini"
}
    },
    {
      title: "dissonant harmony",
      text: `I rest in silence.

I am observing
the settlement of creation
as the creation ensues. I am
writing a poem and being
a reader being read.

Here I am
by my grandmother’s tombstone
bathed in her turmeric marrow.

We open what we shut most adamantly.

White emerges from the seven colors
that trickle through the prism.
How the hues waltz against the zephyr
and tombés beside the raindrops,
yet white cannot see what white is.

Then, at the bottom, I am struck
by verses of waves and
waves of shawls she
embraced me with and said:
fireflies are everywhere, just look
for the light
where it is dark.

The end is where it begins.`,
      humanAudio: "/audio/human2.mp3",
      aiAudio: "/audio/ai2.mp3",
      humanVisuals: [
  "/images/human-poem2-1.jpg",
  "/images/human-poem2-2.jpg",
  "/images/human-poem2-3.jpg",
  "/images/human-poem2-4.jpg"
],
      aiVisuals: [
  "/images/ai-poem2-1.jpg",
  "/images/ai-poem2-2.jpg",
  "/images/ai-poem2-3.jpg"
],
credits: {
  poem: "ruchika bhuyan",
  humanMusic: "lyons wang",
  aiMusic: "gemini",
  humanArt: "aarav kumar | naisha didwania",
  aiArt: "chatgpt 4o | anthropic | gemini"
}
    },
    {
      title: "border bound",
      text: (
        <div className="relative w-full h-[900px]">
          <p className="text-center mt-10">
            mother,<br />i
          </p>

          <p className="absolute right-0 top-40 text-right">
            crossed the line<br />
            or so they say;<br />
            covert turpitude
          </p>

          <p className="absolute left-0 top-52">
            behind the judgement.
          </p>

          <p className="absolute left-0 top-72">
            rails aflame<br />
            on stolen land
          </p>

          <p className="absolute left-1/4 top-96">
            what’s<br />and
          </p>

          <p className="absolute right-1/4 top-96 text-right">
            yours<br />
            what’s mine?
          </p>

          <p className="absolute left-1/3 top-[520px]">
            compelled catastrophic<br />
            segregation
          </p>

          <p className="absolute right-1/3 top-[560px] text-right">
            all for<br />our
          </p>

          <p className="text-center absolute bottom-10 w-full">
            false<br />god.
          </p>
        </div>
      ),
      humanAudio: "/audio/human3.mp3",
      aiAudio: "/audio/ai3.mp3",
      humanVisuals: [
  "/images/human-poem3-1.jpg",
  "/images/human-poem3-2.jpg",
  "/images/human-poem3-3.jpg"
],
      aiVisuals: [
  "/images/ai-poem3-1.jpg",
  "/images/ai-poem3-2.jpg",
  "/images/ai-poem3-3.jpg"
],
credits: {
  poem: "ruchika bhuyan",
  humanMusic: "mahi agarwal",
  aiMusic: "suno ai",
  humanArt: "aarav kumar | naisha didwania",
  aiArt: "chatgpt 4o | anthropic | & gemini"
}
    },
    {
      title: "poem for a blue page",
      text: `I wait for the words to trickle from my cerebrum
and slide helically down to my fingers.

On an inclement morning, as winter breaks into budding spring,
snow interlaces with ice as the firmament weeps.

I sit with my legs stretched out, shaking one in fret;
I fear I have stopped knowing you.

Is all of you, all I remember of you? 
You hail upon me.

I wish I could call you and tell you how much I miss you
But I feel too small 
Against this grand downpour.

Are they watching me? I wonder as I stroll, ignorant escapism
from the absence of your touch.

Would they kiss my tears as you did that tropical winter evening back home?
Now they mingle with the raindrops, my sheltered facade.

I implore the sky to stop; 
Your name ripples in the puddles.

And if you’re no longer who I knew,
would you still remember me the same?

But the words would never appear that way;
I had been dissecting the wrong organ.
`,
      humanAudio: "/audio/human4.mp3",
      aiAudio: "/audio/ai4.mp3",
      humanVisuals: [
  "/images/human-poem4-1.jpg",
  "/images/human-poem4-2.jpg",
  "/images/human-poem4-3.jpg"
],
      aiVisuals: [
  "/images/ai-poem4-1.jpg",
  "/images/ai-poem4-2.jpg",
  "/images/ai-poem4-3.jpg",
  "/images/ai-poem4-4.jpg"
],
credits: {
  poem: "ruchika bhuyan",
  humanMusic: "mahi agarwal",
  aiMusic: "gemini",
  humanArt: "aarav kumar | naisha didwania",
  aiArt: "chatgpt 4o | anthropic | gemini"
}
    },
  ];

  const currentPoem = poems[currentPoemIndex];

  const enterHouse = (type: "human" | "ai") => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    setCurrentPoemIndex(0);
    setScreen(type);
  };

  const changePoem = (direction: -1 | 1) => {
  setTransitioning(true);

  setTimeout(() => {
    setCurrentPoemIndex((prev) => prev + direction);
    setAiBgIndex(0);
setHumanBgIndex(0);
    setTransitioning(false);
  }, 500);
};

  const startMusic = () => {
    audioRef.current?.play().catch(() => {});
  };

  return (
    <div
      className={`${libre.className} min-h-screen bg-black text-white wand-cursor ${transitioning ? "cube-screen" : ""}`}
      style={{
  background: `radial-gradient(circle at ${mouse.x}px ${mouse.y}px, rgba(255,215,160,0.18) 0px, rgba(255,215,160,0.10) 80px, rgba(255,215,160,0.04) 160px, transparent 320px)`
}}

    >
     <div
  className={`pointer-events-none fixed inset-0 z-50 ${
    screen === "human" || screen === "ai" ? "grain-room" : "grain"
  }`}
/>
<div
  className="pointer-events-none fixed z-50 cursor-glow"
  style={{
    left: mouse.x,
    top: mouse.y,
    transform: "translate(-50%, -50%)",
  }}
/>
{sparkles.map((s) => (
  <div
    key={s.id}
    className="sparkle"
    style={{
      left: s.x,
      top: s.y,
    }}
  />
))}

      {(screen === "home" || screen === "houses") && (
        <audio ref={audioRef} loop>
          <source src="/audio/home-music.mp3" type="audio/mpeg" />
        </audio>
      )}

      {screen === "home" && (
        <section className="relative h-screen flex flex-col items-center justify-center text-center px-6 overflow-hidden">
          <video autoPlay muted loop playsInline className="absolute inset-0 w-full h-full object-cover cinematic">
            <source src="/video/home-bg.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-black/50"></div>
          

          <div className="relative z-10">
            <h1 className="text-7xl md:text-8xl font-bold italic mb-6 animate-glimmer">
              To Have a Heart
            </h1>
            <p className="text-xl md:text-1.5xl font italic text-zinc-200 mb-8 max-w-3xl leading-relaxed animate-glimmer-soft float-title">
              an immersive artistic exhibition where poetry becomes a mirror, revealing the emotional divide between human expression and artificial intelligence
            </p>
            <button
              onClick={() => {
                startMusic();
                setScreen("houses");
              }}
              className="px-8 py-4 rounded-2xl bg-white text-black text-lg glow-button"
            >
              Enter Exhibition
            </button>
          </div>
          <p className="absolute bottom-6 text-sm italic text-zinc-300">
  a creative project by ruchika bhuyan
</p>
        </section>
      )}

      {screen === "houses" && (
        <section className="h-screen grid md:grid-cols-2 relative overflow-hidden">
          <video autoPlay muted loop playsInline className="absolute inset-0 w-full h-full object-cover cinematic">
            <source src="/video/split-bg.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-black/50"></div>
<button
  onClick={() => setScreen("home")}
  className="absolute top-6 left-6 px-4 py-2 bg-white text-black rounded-lg z-20 backdrop-blur-md glow-button"
>
  ← Home
</button>
          <div className="relative flex flex-col items-center justify-center z-10 fade-in">
  <h2 className="text-5xl mb-4 animate-glimmer glow">
    El Arte Humano
  </h2>
  <button
    onClick={() => enterHouse("human")}
    className="px-6 py-3 bg-white text-black rounded-xl glow-buttonl"
  >
    Enter Human House
  </button>
</div>

          <div className="relative flex flex-col items-center justify-center z-10 fade-in">
  <h2 className="text-5xl mb-4 animate-glimmer glow">
    El Arte Artificial
  </h2>
  <button
    onClick={() => enterHouse("ai")}
    className="px-6 py-3 bg-white text-black rounded-xl glow-button"
  >
    Enter AI House
  </button>
</div>
        </section>
      )}

      {(screen === "human" || screen === "ai") && currentPoem && (
        <section className="relative min-h-screen flex flex-col items-center pt-20 px-6 overflow-hidden">
          <>
  {/* Current image */}
  <div
    className="absolute inset-0 bg-cover bg-center opacity-80 cinematic"
    style={{
      backgroundImage:
        screen === "ai"
          ? `url(${currentPoem.aiVisuals[aiBgIndex]})`
          : `url(${currentPoem.humanVisuals[humanBgIndex]})`,
    }}
  />

  {/* Next image fading in */}
  <div
    key={`${screen}-${currentPoemIndex}-${screen === "ai" ? aiBgIndex : humanBgIndex}`}
    className="absolute inset-0 bg-cover bg-center opacity-80 cinematic fade-layer"
    style={{
      backgroundImage:
        screen === "ai"
          ? `url(${currentPoem.aiVisuals[(aiBgIndex + 1) % currentPoem.aiVisuals.length]})`
          : `url(${currentPoem.humanVisuals[(humanBgIndex + 1) % currentPoem.humanVisuals.length]})`,
    }}
  />
</>
          <div className="absolute inset-0 bg-black/40"></div>
          <button
  onClick={() => {
    setScreen("houses");
    setTimeout(() => {
      audioRef.current?.play().catch(() => {});
    }, 100);
  }}
  className="absolute top-6 left-6 px-4 py-2 bg-white text-black rounded-lg z-20 backdrop-blur-md glow-button"
>
  ← Gallery
</button>

          <div className="relative z-10 flex flex-col items-center max-w-3xl w-full">
            <h2 className="text-4xl mb-4 animate-glimmer">
              {`Poem ${currentPoemIndex + 1}: ${currentPoem.title}`}
            </h2>

            <div className="mb-8 flex flex-col items-center gap-4">

  <audio
  ref={audioPlayerRef}
  key={`${screen}-${currentPoemIndex}`}
>
  <source
    src={
      screen === "human"
        ? currentPoem.humanAudio
        : currentPoem.aiAudio
    }
    type="audio/mpeg"
  />
</audio>

  {/* Custom Play Button */}
  <button
    onClick={() => {
      if (!audioPlayerRef.current) return;

      if (isPlaying) {
        audioPlayerRef.current.pause();
      } else {
        audioPlayerRef.current.play();
      }

      setIsPlaying(!isPlaying);
    }}
    className="play-button"
  >
    {isPlaying ? "❚❚" : "▶"}
  </button>

</div>
            <div
  key={currentPoemIndex}
  className={`${garamond.className} text-lg text-center mb-16 w-full poem-fade poem-glow poem-shimmer`}
>
              {typeof currentPoem.text === "string" ? (
                <p className="whitespace-pre">{currentPoem.text}</p>
              ) : (
                currentPoem.text
              )}
            </div>

            <div className="flex justify-between w-full mb-20">
              <button
                disabled={currentPoemIndex === 0}
                onClick={() => changePoem(-1)}
                className="px-4 py-2 bg-white text-black rounded-lg disabled:opacity-30 glow-button"
              >
                ← Previous
              </button>
              <button
                disabled={currentPoemIndex === poems.length - 1}
                onClick={() => changePoem(1)}
                className="px-4 py-2 bg-white text-black rounded-lg disabled:opacity-30 glow-button"
              >
                Next →
              </button>
            </div>
          </div>
          {/* 🎬 Bottom scrolling credits — ONLY in rooms */}
<div className="fixed bottom-4 left-0 w-full overflow-hidden pointer-events-none z-20">
  <div className="credits-line text-xs italic text-zinc-400 tracking-widest">
    {screen === "human" ? (
      <>
        Poem: {currentPoem.credits.poem} • 
        Music: {currentPoem.credits.humanMusic} • 
        Art: {currentPoem.credits.humanArt}
      </>
    ) : (
      <>
        Poem: {currentPoem.credits.poem} • 
        Music: {currentPoem.credits.aiMusic} • 
        Art: {currentPoem.credits.aiArt}
      </>
    )}
  </div>
</div>
        </section>
      )}
      {/* Toggle Credits Button */}


{/* Credits (only show when toggled) */}


      <style jsx>{`
        .grain {
  background-image: url("/images/grain.jpg");
  opacity: 0.08;
}
.cursor-glow {
  width: 120px;
  height: 120px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(255, 215, 140, 0.35), rgba(255, 215, 140, 0.15), transparent 70%);
  filter: blur(12px);
  mix-blend-mode: screen;
  pointer-events: none;
}
  .audio-dot {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: rgba(255,255,255,0.3);
  transition: all 0.3s ease;
}
  .float-title {
  animation: floatTitle 6s ease-in-out infinite;
}

@keyframes floatTitle {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-6px); }
}

.audio-dot.active {
  background: white;
  box-shadow: 0 0 10px rgba(255,255,255,0.8);
}
.animate-glimmer-soft {
  animation: glimmerSoft 7s ease-in-out infinite;
}

@keyframes glimmerSoft {
  0% {
    color: #d4d4d4;
    text-shadow: 0 0 3px rgba(255,255,255,0.1);
  }
  50% {
    color: #ffffff;
    text-shadow: 0 0 10px rgba(255,255,255,0.35);
  }
  100% {
    color: #d4d4d4;
    text-shadow: 0 0 3px rgba(255,255,255,0.1);
  }
}
.grain-room {
  background-image: url("/images/grain.jpg");
  opacity: 0.03;
}

        .cinematic {
          animation: slowZoom 20s ease-in-out infinite alternate;
        }

        @keyframes slowZoom {
          from { transform: scale(1); }
          to { transform: scale(1.05); }
        }

        .animate-glimmer {
          animation: glimmer 7s ease-in-out infinite;
        }
@keyframes glimmer {
  0% {
    color: #cfcfcf;
    text-shadow: 0 0 6px rgba(255,255,255,0.2);
  }
  50% {
    color: #ffffff;
    text-shadow: 0 0 22px rgba(255,255,255,0.85);
  }
  100% {
    color: #cfcfcf;
    text-shadow: 0 0 6px rgba(255,255,255,0.2);
  }
}
      .poem-fade {
  animation: poemFade 1.2s ease;
}

.poem-fade {
  animation: poemFade 1.2s ease;
}

.poem-glow {
  animation: poemGlow 6s ease-in-out infinite;
}

@keyframes poemFade {
  from {
    opacity: 0;
    transform: translateY(12px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
.fade-layer {
  animation: crossfade 7s linear forwards;
}

@keyframes crossfade {
  0% { opacity: 0; }
  40% { opacity: 0; }   /* stays on current image */
  100% { opacity: 0.8; }
}

.wand-cursor {
  cursor: none;
}
.sparkle {
  position: fixed;
  width: 6px;
  height: 6px;
  border-radius: 999px;
  pointer-events: none;
  background: rgba(255,255,255,0.9);
  box-shadow: 0 0 8px rgba(255,255,255,0.8);
  animation: sparkleFade 0.8s ease-out forwards;
  z-index: 40;
}

@keyframes sparkleFade {
  0% {
    opacity: 0.9;
    transform: scale(1);
  }
  100% {
    opacity: 0;
    transform: scale(0.2);
  }
}
.wand-cursor::after {
  content: "";
  position: fixed;
  left: var(--x);
  top: var(--y);
  width: 12px;
  height: 12px;
  border-radius: 999px;
  background: white;
  pointer-events: none;
  transform: translate(-50%, -50%);
  box-shadow: 0 0 12px white, 0 0 24px rgba(255,255,255,0.6);
}
  .play-button {
  width: 70px;
  height: 70px;
  border-radius: 50%;
  font-size: 28px;
  color: white;
  background: radial-gradient(circle, rgba(255,255,255,0.15), rgba(255,255,255,0.05));
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255,255,255,0.2);
  transition: all 0.3s ease;
}
  .poem-shimmer {
  position: relative;
  overflow: hidden;
}

.poem-shimmer::after {
  content: "";
  position: absolute;
  top: 0;
  left: -100%;
  width: 200%;
  height: 100%;
  background: linear-gradient(
    120deg,
    transparent,
    rgba(255,255,255,0.08),
    transparent
  );
  animation: shimmerMove 8s linear infinite;
}

@keyframes shimmerMove {
  0% { left: -100%; }
  100% { left: 100%; }
}

.play-button:hover {
  transform: scale(1.1);
  box-shadow: 0 0 25px rgba(255,255,255,0.4);
}

.glow-button {
  box-shadow: 0 0 20px rgba(255,255,255,0.08);
  transition: all 0.4s ease;
}

.glow-button:hover {
  box-shadow: 0 0 30px rgba(255,255,255,0.22);
  transform: scale(1.05);
}

@keyframes crossfade {
  0% { opacity: 0; }
  100% { opacity: 0.8; }
}
  .credits-scroll {
  white-space: nowrap;
  animation: scrollCredits 18s linear infinite;
}

@keyframes scrollCredits {
  0% {
    transform: translateX(100%);
  }
  100% {
    transform: translateX(-100%);
  }
}
  .credits-line {
  white-space: nowrap;
  animation: creditsScroll 20s linear infinite;
}

@keyframes creditsScroll {
  0% {
    transform: translateX(100%);
  }
  100% {
    transform: translateX(-100%);
  }
}

@keyframes poemGlow {
  0% { text-shadow: 0 0 0px rgba(255,255,255,0); }
  50% { text-shadow: 0 0 6px rgba(255,255,255,0.08); }
  100% { text-shadow: 0 0 0px rgba(255,255,255,0); }
}
      `}</style>
    </div>
  );
}