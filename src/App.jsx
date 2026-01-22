import { useEffect, useMemo, useState } from 'react';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import IntroSection from './components/IntroSection.jsx';

const frameNames = [
  'Property 1=Frame 1.jpg',
  'Property 1=Frame 2.jpg',
  'Property 1=Frame 3.jpg',
  'Property 1=Frame 4.jpg',
  'Property 1=Frame 5.jpg',
  'Property 1=Frame 6.jpg',
  'Property 1=Frame 7.jpg',
  'Property 1=Frame 8.jpg',
  'Property 1=Frame 9.jpg',
  'Property 1=Frame 10.jpg',
  'Property 1=Frame 11.jpg',
  'Property 1=Frame 12.jpg',
  'Property 1=Frame 13.jpg',
  'Property 1=Frame 14.jpg',
  'Property 1=Frame 15.jpg',
];

function App() {
  const [frameIndex, setFrameIndex] = useState(0);

  const frames = useMemo(
    () => frameNames.map((name) => `/steppe/${encodeURI(name)}`),
    [],
  );

  useEffect(() => {
    const interval = setInterval(() => {
      setFrameIndex((prev) => (prev + 1) % frames.length);
    }, 140);

    return () => clearInterval(interval);
  }, [frames.length]);

  return (
    <div className="min-h-screen bg-white text-black">
      <section
        className="flex min-h-screen w-full flex-col
    overflow-hidden
    rounded-b-[40px]
    bg-cover bg-center bg-no-repeat
"
        style={{ backgroundImage: `url(${frames[frameIndex]})` }}
      >
        <Header />
        <Hero />
      </section>

      {/* white background, no side padding, IntroSection is full-bleed */}
      <main className="bg-white pb-16 pt-5">
  <IntroSection />
</main>

    </div>
  );
}

export default App;
