import { useState } from 'react';
import { X, ZoomIn, ChevronLeft, ChevronRight } from 'lucide-react';

interface GalleryImage {
  src: string;
  alt: string;
  category: string;
  location: string;
}

const galleryImages: GalleryImage[] = [
  {
    src: '/hero-trekking.jpg',
    alt: 'Himalayan Trek - Summit Ridge',
    category: 'Trekking',
    location: 'Himalayas, 15,000 ft',
  },
  {
    src: '/safari-jeep.jpg',
    alt: 'Jeep Safari - River Crossing',
    category: 'Safari',
    location: 'Jim Corbett National Park',
  },
  {
    src: '/rafting-action.jpg',
    alt: 'White Water Rafting',
    category: 'Rafting',
    location: 'Ganga, Rishikesh',
  },
  {
    src: '/camping-night.jpg',
    alt: 'Camping Under Stars',
    category: 'Camping',
    location: 'Kedarkantha Base',
  },
  {
    src: '/gallery-summit.jpg',
    alt: 'Summit Celebration',
    category: 'Trekking',
    location: 'Chandrashila Peak',
  },
  {
    src: '/gallery-wildlife.jpg',
    alt: 'Wildlife Encounter',
    category: 'Safari',
    location: 'Kanha Tiger Reserve',
  },
  {
    src: '/gallery-bridge.jpg',
    alt: 'Suspension Bridge Crossing',
    category: 'Trekking',
    location: 'Hampta Pass',
  },
  {
    src: '/gallery-gear.jpg',
    alt: 'Safety Equipment',
    category: 'Gear',
    location: 'Base Camp',
  },
  {
    src: '/gallery-cliff.jpg',
    alt: 'Cliff Jumping Adventure',
    category: 'Rafting',
    location: 'Neer Waterfall',
  },
  {
    src: '/gallery-food.jpg',
    alt: 'Campfire Dinner',
    category: 'Camping',
    location: 'Dayara Bugyal',
  },
  {
    src: '/gallery-trek-aerial.jpg',
    alt: 'Aerial Trek View',
    category: 'Trekking',
    location: 'Valley of Flowers',
  },
  {
    src: '/safety-gear.jpg',
    alt: 'Professional Safety Gear',
    category: 'Gear',
    location: 'Equipment Room',
  },
];

const categories = ['All', 'Trekking', 'Safari', 'Rafting', 'Camping', 'Gear'];

const Gallery = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredImages =
    activeCategory === 'All'
      ? galleryImages
      : galleryImages.filter((img) => img.category === activeCategory);

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
    document.body.style.overflow = 'auto';
  };

  const goToPrev = () => {
    if (lightboxIndex !== null) {
      setLightboxIndex(
        lightboxIndex === 0 ? filteredImages.length - 1 : lightboxIndex - 1
      );
    }
  };

  const goToNext = () => {
    if (lightboxIndex !== null) {
      setLightboxIndex(
        lightboxIndex === filteredImages.length - 1 ? 0 : lightboxIndex + 1
      );
    }
  };

  return (
    <section id="gallery" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="text-sm text-[#6F6F6F] mb-4 block">
            Adventure Gallery
          </span>
          <h2
            className="text-4xl sm:text-5xl md:text-6xl text-black mb-6"
            style={{
              fontFamily: "'Instrument Serif', serif",
              letterSpacing: '-1px',
            }}
          >
            Moments from the Wild
          </h2>
          <p className="text-[#6F6F6F] max-w-2xl mx-auto text-lg">
            Professional photography capturing the essence of every adventure —
            from summit sunrises to river rapids.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                activeCategory === cat
                  ? 'bg-black text-white'
                  : 'bg-white text-[#6F6F6F] hover:bg-gray-100 border border-gray-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Masonry Grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
          {filteredImages.map((image, index) => (
            <div
              key={`${image.src}-${activeCategory}`}
              className="break-inside-avoid group relative overflow-hidden rounded-2xl cursor-pointer"
              onClick={() => openLightbox(index)}
            >
              <div
                className={`relative overflow-hidden ${
                  index % 3 === 0
                    ? 'aspect-[4/3]'
                    : index % 3 === 1
                    ? 'aspect-[3/4]'
                    : 'aspect-square'
                }`}
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />
                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-500" />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500">
                  <ZoomIn size={32} className="text-white" />
                </div>
                {/* Info Badge */}
                <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                  <span className="inline-block px-3 py-1 rounded-full text-xs font-medium bg-white/90 text-black mb-2">
                    {image.category}
                  </span>
                  <p className="text-white text-sm font-medium">{image.alt}</p>
                  <p className="text-white/70 text-xs">{image.location}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center"
          onClick={closeLightbox}
        >
          {/* Close Button */}
          <button
            onClick={closeLightbox}
            className="absolute top-6 right-6 p-2 text-white/70 hover:text-white transition-colors z-10"
          >
            <X size={28} />
          </button>

          {/* Navigation */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              goToPrev();
            }}
            className="absolute left-6 top-1/2 -translate-y-1/2 p-3 text-white/70 hover:text-white transition-colors z-10"
          >
            <ChevronLeft size={32} />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              goToNext();
            }}
            className="absolute right-6 top-1/2 -translate-y-1/2 p-3 text-white/70 hover:text-white transition-colors z-10"
          >
            <ChevronRight size={32} />
          </button>

          {/* Image */}
          <div
            className="max-w-5xl max-h-[85vh] px-20"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={filteredImages[lightboxIndex].src}
              alt={filteredImages[lightboxIndex].alt}
              className="max-w-full max-h-[80vh] object-contain rounded-lg"
            />
            <div className="mt-4 text-center">
              <p className="text-white font-medium text-lg">
                {filteredImages[lightboxIndex].alt}
              </p>
              <p className="text-white/60 text-sm">
                {filteredImages[lightboxIndex].location} ·{' '}
                {filteredImages[lightboxIndex].category}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Gallery;
