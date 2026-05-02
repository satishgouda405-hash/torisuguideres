import { useEffect, useRef } from 'react';

const Hero = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handleTimeUpdate = () => {
      const currentTime = video.currentTime;
      const duration = video.duration;
      if (!duration) return;

      if (currentTime < 0.5) {
        const opacity = currentTime / 0.5;
        video.style.opacity = String(opacity);
      } else if (currentTime > duration - 0.5) {
        const opacity = (duration - currentTime) / 0.5;
        video.style.opacity = String(opacity);
      } else {
        video.style.opacity = '1';
      }
    };

    const handleEnded = () => {
      video.style.opacity = '0';
      setTimeout(() => {
        video.currentTime = 0;
        video.play().catch(() => {});
      }, 100);
    };

    video.addEventListener('timeupdate', handleTimeUpdate);
    video.addEventListener('ended', handleEnded);

    return () => {
      video.removeEventListener('timeupdate', handleTimeUpdate);
      video.removeEventListener('ended', handleEnded);
    };
  }, []);

  const scrollToBooking = () => {
    const element = document.querySelector('#booking');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative min-h-screen w-full overflow-hidden bg-white"
    >
      {/* Video Background Layer */}
      <div className="absolute inset-0 z-0">
        <video
          ref={videoRef}
          autoPlay
          muted
          playsInline
          className="absolute w-full h-full object-cover"
          style={{ top: '300px', left: 0, right: 0, bottom: 0, position: 'absolute' }}
        >
          <source
            src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260328_083109_283f3553-e28f-428b-a723-d639c617eb2b.mp4"
            type="video/mp4"
          />
        </video>
        {/* Gradient Overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-white via-transparent to-white z-10" />
        <div className="absolute inset-0 bg-gradient-to-r from-white/60 via-transparent to-white/60 z-10" />
      </div>

      {/* Content Layer */}
      <div className="relative z-10 flex flex-col items-center justify-center text-center px-6 min-h-screen">
        <div
          className="pt-32 pb-40 flex flex-col items-center"
          style={{ paddingTop: 'calc(8rem - 75px)' }}
        >
          {/* Headline */}
          <h1
            className="animate-fade-rise text-5xl sm:text-7xl md:text-8xl max-w-7xl font-normal text-black"
            style={{
              fontFamily: "'Instrument Serif', serif",
              lineHeight: 0.95,
              letterSpacing: '-2.46px',
            }}
          >
            Beyond <em className="text-[#6F6F6F]">silence,</em> we build{' '}
            <em className="text-[#6F6F6F]">the eternal.</em>
          </h1>

          {/* Description */}
          <p
            className="animate-fade-rise-delay text-base sm:text-lg max-w-2xl mt-8 leading-relaxed text-[#6F6F6F]"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Crafting unforgettable adventures for fearless explorers and nature
            enthusiasts. Through the wilderness, we create transformative
            experiences — trekking peaks, rafting rapids, and discovering the
            untamed beauty of the wild.
          </p>

          {/* CTA Button */}
          <button
            onClick={scrollToBooking}
            className="animate-fade-rise-delay-2 rounded-full px-14 py-5 text-base mt-12 bg-black text-white font-medium transition-transform hover:scale-[1.03] active:scale-[0.98]"
          >
            Begin Journey
          </button>
        </div>
      </div>

      {/* Adventure Cards - Floating below hero */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 -mt-20 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              image: '/hero-trekking.jpg',
              title: 'Himalayan Treks',
              desc: 'Summit breathtaking peaks with expert guides',
              slots: 8,
            },
            {
              image: '/safari-jeep.jpg',
              title: 'Jeep Safaris',
              desc: 'Explore wildlife in their natural habitat',
              slots: 12,
            },
            {
              image: '/rafting-action.jpg',
              title: 'River Rafting',
              desc: 'Conquer thrilling white-water rapids',
              slots: 6,
            },
          ].map((item, index) => (
            <div
              key={item.title}
              className="group relative overflow-hidden rounded-2xl bg-white shadow-lg hover:shadow-xl transition-all duration-500 cursor-pointer"
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover img-zoom"
                  loading="lazy"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <h3
                  className="text-2xl font-normal mb-1"
                  style={{ fontFamily: "'Instrument Serif', serif" }}
                >
                  {item.title}
                </h3>
                <p className="text-sm text-white/80 mb-3">{item.desc}</p>
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-green-500 text-white">
                    {item.slots} slots left
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
