import { useState } from 'react';
import { Star, Quote, ChevronLeft, ChevronRight, ThumbsUp, Verified, BadgeCheck } from 'lucide-react';

interface Review {
  name: string;
  avatar: string;
  rating: number;
  date: string;
  text: string;
  trek: string;
  verified: boolean;
  likes: number;
}

const reviews: Review[] = [
  {
    name: 'Priya Sharma',
    avatar: 'PS',
    rating: 5,
    date: '2 weeks ago',
    text: 'Absolutely life-changing experience! The guides were so professional and caring. As a solo female traveler, I felt completely safe. The summit view at Kedarkantha was worth every step. Already planning my next trek with Aethera!',
    trek: 'Himalayan Trek',
    verified: true,
    likes: 24,
  },
  {
    name: 'Rohan Mehta',
    avatar: 'RM',
    rating: 5,
    date: '1 month ago',
    text: 'Booked the corporate package for our team of 30 from Infosys. Everything was impeccably organized — from transport to food to safety. The management was professional and responsive. Highly recommended for corporate offsites.',
    trek: 'Jeep Safari',
    verified: true,
    likes: 18,
  },
  {
    name: 'Ananya Gupta',
    avatar: 'AG',
    rating: 5,
    date: '3 weeks ago',
    text: 'The rafting experience was thrilling yet felt very safe. The instructors explained everything clearly and the equipment was top-notch. The cliff jumping was the highlight! Must-do for adventure seekers.',
    trek: 'River Rafting',
    verified: true,
    likes: 31,
  },
  {
    name: 'Vikram Singh',
    avatar: 'VS',
    rating: 5,
    date: '1 week ago',
    text: 'Fourth trek with Aethera and they never disappoint. The attention to detail — hot water bags in tents, nutritious meals, medical kit — shows they genuinely care. The booking process is seamless too.',
    trek: 'Himalayan Trek',
    verified: true,
    likes: 15,
  },
  {
    name: 'Sneha Patel',
    avatar: 'SP',
    rating: 4,
    date: '2 months ago',
    text: 'Great safari experience! We spotted a tiger and two leopards. The naturalist was incredibly knowledgeable. The only reason for 4 stars is I wish the safari was longer. Will definitely return!',
    trek: 'Jeep Safari',
    verified: true,
    likes: 12,
  },
  {
    name: 'Arjun Reddy',
    avatar: 'AR',
    rating: 5,
    date: '3 days ago',
    text: 'Took my parents (ages 58 & 55) on the easy trek. The guides were patient and accommodating. The look on their faces at the summit was priceless. Thank you Aethera for this memory!',
    trek: 'Himalayan Trek',
    verified: true,
    likes: 42,
  },
];

const stats = [
  { label: 'Happy Trekkers', value: '12,000+', icon: <ThumbsUp size={20} /> },
  { label: 'Google Rating', value: '4.9/5', icon: <Star size={20} /> },
  { label: 'Trips Conducted', value: '850+', icon: <BadgeCheck size={20} /> },
  { label: 'Safety Record', value: '100%', icon: <Verified size={20} /> },
];

const Reviews = () => {
  const [currentPage, setCurrentPage] = useState(0);
  const reviewsPerPage = 3;
  const totalPages = Math.ceil(reviews.length / reviewsPerPage);

  const currentReviews = reviews.slice(
    currentPage * reviewsPerPage,
    (currentPage + 1) * reviewsPerPage
  );

  return (
    <section id="reviews" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="text-sm text-[#6F6F6F] mb-4 block">
            Reviews & Trust Signals
          </span>
          <h2
            className="text-4xl sm:text-5xl md:text-6xl text-black mb-6"
            style={{
              fontFamily: "'Instrument Serif', serif",
              letterSpacing: '-1px',
            }}
          >
            Trusted by Thousands
          </h2>
          <p className="text-[#6F6F6F] max-w-2xl mx-auto text-lg">
            Real experiences from real adventurers. Read what our community has to say.
          </p>
        </div>

        {/* Stats Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="bg-gray-50 rounded-2xl p-6 text-center"
            >
              <div className="w-10 h-10 rounded-full bg-black text-white flex items-center justify-center mx-auto mb-3">
                {stat.icon}
              </div>
              <p className="text-2xl font-medium mb-1">{stat.value}</p>
              <p className="text-sm text-[#6F6F6F]">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Reviews Grid */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          {currentReviews.map((review, index) => (
            <div
              key={index}
              className="bg-gray-50 rounded-2xl p-6 hover:shadow-md transition-shadow"
            >
              {/* Quote Icon */}
              <Quote
                size={24}
                className="text-gray-300 mb-4"
                style={{ transform: 'rotate(180deg)' }}
              />

              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    size={16}
                    className={
                      i < review.rating
                        ? 'text-amber-400 fill-amber-400'
                        : 'text-gray-300'
                    }
                  />
                ))}
              </div>

              {/* Review Text */}
              <p className="text-sm text-[#6F6F6F] mb-6 leading-relaxed">
                "{review.text}"
              </p>

              {/* Reviewer Info */}
              <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-black text-white flex items-center justify-center text-sm font-medium">
                    {review.avatar}
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5">
                      <p className="text-sm font-medium">{review.name}</p>
                      {review.verified && (
                        <Verified
                          size={14}
                          className="text-blue-500 fill-blue-500"
                        />
                      )}
                    </div>
                    <p className="text-xs text-[#6F6F6F]">{review.date}</p>
                  </div>
                </div>
                <div className="text-right">
                  <span className="inline-block px-2 py-1 rounded-full text-xs bg-gray-100 text-[#6F6F6F]">
                    {review.trek}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-center gap-4">
          <button
            onClick={() => setCurrentPage(Math.max(0, currentPage - 1))}
            disabled={currentPage === 0}
            className="p-2 rounded-full hover:bg-gray-100 transition-colors disabled:opacity-30"
          >
            <ChevronLeft size={20} />
          </button>
          <div className="flex gap-2">
            {Array.from({ length: totalPages }).map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentPage(i)}
                className={`w-2.5 h-2.5 rounded-full transition-all ${
                  currentPage === i ? 'bg-black w-6' : 'bg-gray-300'
                }`}
              />
            ))}
          </div>
          <button
            onClick={() =>
              setCurrentPage(Math.min(totalPages - 1, currentPage + 1))
            }
            disabled={currentPage === totalPages - 1}
            className="p-2 rounded-full hover:bg-gray-100 transition-colors disabled:opacity-30"
          >
            <ChevronRight size={20} />
          </button>
        </div>

        {/* Platform Badges */}
        <div className="flex flex-wrap justify-center gap-6 mt-12 pt-12 border-t border-gray-100">
          {[
            { name: 'Google Reviews', rating: '4.9', reviews: '2,400+' },
            { name: 'TripAdvisor', rating: '5.0', reviews: '800+' },
            { name: 'Facebook', rating: '4.8', reviews: '1,200+' },
          ].map((platform) => (
            <div
              key={platform.name}
              className="flex items-center gap-3 bg-gray-50 rounded-full px-5 py-3"
            >
              <div className="flex items-center gap-1">
                <Star size={14} className="text-amber-400 fill-amber-400" />
                <span className="text-sm font-medium">{platform.rating}</span>
              </div>
              <div className="text-left">
                <p className="text-xs font-medium">{platform.name}</p>
                <p className="text-xs text-[#6F6F6F]">{platform.reviews} reviews</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Reviews;
