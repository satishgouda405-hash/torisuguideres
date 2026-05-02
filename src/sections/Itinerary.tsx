import { useState } from 'react';
import { Clock, MapPin, Utensils, Tent, Car, ChevronDown, ChevronUp } from 'lucide-react';

interface Activity {
  time: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}

interface DayPlan {
  day: number;
  title: string;
  activities: Activity[];
}

const itineraries: Record<string, DayPlan[]> = {
  'Himalayan Trek': [
    {
      day: 1,
      title: 'Arrival & Acclimatization',
      activities: [
        {
          time: '06:00 AM',
          title: 'Pickup from Dehradun',
          description: 'Meet at the railway station. Board our luxury tempo traveller. Breakfast en route at Mussoorie.',
          icon: <Car size={18} />,
        },
        {
          time: '09:00 AM',
          title: 'Base Camp Arrival',
          description: 'Reach Sankri base camp (6,400 ft). Welcome drink and camp orientation. Tent allocation.',
          icon: <MapPin size={18} />,
        },
        {
          time: '01:00 PM',
          title: 'Lunch & Rest',
          description: 'Hot buffet lunch at the dining tent. Rest and acclimatization walk around camp.',
          icon: <Utensils size={18} />,
        },
        {
          time: '04:00 PM',
          title: 'Gear Check & Briefing',
          description: 'Equipment distribution. Trek briefing by certified guide. Safety protocol session.',
          icon: <Tent size={18} />,
        },
        {
          time: '07:00 PM',
          title: 'Dinner & Campfire',
          description: 'Bonfire with music. Star gazing session. Overnight in tents.',
          icon: <Clock size={18} />,
        },
      ],
    },
    {
      day: 2,
      title: 'Trek to Juda ka Talab',
      activities: [
        {
          time: '05:30 AM',
          title: 'Wake Up & Warm-up',
          description: 'Morning tea. Yoga and stretching session. Packed breakfast preparation.',
          icon: <Clock size={18} />,
        },
        {
          time: '07:00 AM',
          title: 'Start Trek',
          description: 'Begin 4km trek to Juda ka Talab (9,100 ft). Gradual ascent through pine forests.',
          icon: <MapPin size={18} />,
        },
        {
          time: '12:00 PM',
          title: 'Lakeside Camp',
          description: 'Reach the pristine glacial lake. Set up lakeside camp. Hot lunch served.',
          icon: <Tent size={18} />,
        },
        {
          time: '02:00 PM',
          title: 'Lake Exploration',
          description: 'Guided nature walk. Photography session. Legend storytelling by guide.',
          icon: <MapPin size={18} />,
        },
        {
          time: '06:00 PM',
          title: 'Sunset & Dinner',
          description: 'Watch the golden sunset over the lake. Sumptuous dinner. Overnight camping.',
          icon: <Utensils size={18} />,
        },
      ],
    },
    {
      day: 3,
      title: 'Summit Day - Kedarkantha Peak',
      activities: [
        {
          time: '03:00 AM',
          title: 'Midnight Start',
          description: 'Early start for summit attempt. Headlamps on. Hot tea and energy bars.',
          icon: <Clock size={18} />,
        },
        {
          time: '07:00 AM',
          title: 'Summit Achievement',
          description: 'Reach Kedarkantha peak (12,500 ft). 360° view of Himalayan peaks. Celebration photos.',
          icon: <MapPin size={18} />,
        },
        {
          time: '08:30 AM',
          title: 'Descend to Base',
          description: 'Careful descent. Breakfast stop en route. Return to Sankri base camp.',
          icon: <Car size={18} />,
        },
        {
          time: '01:00 PM',
          title: 'Victory Lunch',
          description: 'Celebratory lunch. Certificate distribution. Farewell to the mountains.',
          icon: <Utensils size={18} />,
        },
        {
          time: '03:00 PM',
          title: 'Departure',
          description: 'Board vehicle for Dehradun. Reach by 8 PM. Trip concludes with memories.',
          icon: <Car size={18} />,
        },
      ],
    },
  ],
  'Jeep Safari': [
    {
      day: 1,
      title: 'Into the Jungle',
      activities: [
        { time: '05:30 AM', title: 'Pickup from Resort', description: 'Early morning pickup. Hot tea/coffee in the jeep.', icon: <Car size={18} /> },
        { time: '06:00 AM', title: 'Enter National Park', description: 'Gate entry with permits. Begin game drive in core zone.', icon: <MapPin size={18} /> },
        { time: '08:00 AM', title: 'Wildlife Spotting', description: 'Track tiger pugmarks. Spot deer, elephants, and exotic birds.', icon: <MapPin size={18} /> },
        { time: '09:30 AM', title: 'Breakfast Break', description: 'Safari-style breakfast at a scenic spot. Continue the drive.', icon: <Utensils size={18} /> },
        { time: '11:30 AM', title: 'Return & Brunch', description: 'Exit park. Brunch at the forest lodge. Share wildlife stories.', icon: <Clock size={18} /> },
      ],
    },
    {
      day: 2,
      title: 'Buffer Zone Exploration',
      activities: [
        { time: '06:00 AM', title: 'Morning Safari', description: 'Explore buffer zone. Different terrain, different wildlife.', icon: <Car size={18} /> },
        { time: '09:00 AM', title: 'Nature Walk', description: 'Guided walk with naturalist. Learn about flora and tracking.', icon: <MapPin size={18} /> },
        { time: '12:00 PM', title: 'Village Visit', description: 'Visit nearby tribal village. Learn about human-wildlife coexistence.', icon: <MapPin size={18} /> },
        { time: '02:00 PM', title: 'Lunch & Checkout', description: 'Final meal. Souvenir shopping. Departure to railway station.', icon: <Utensils size={18} /> },
      ],
    },
  ],
  'River Rafting': [
    {
      day: 1,
      title: 'Rapids & Adventure',
      activities: [
        { time: '08:00 AM', title: 'Reporting at Shivpuri', description: 'Arrive at rafting base. Safety briefing and gear fitting.', icon: <MapPin size={18} /> },
        { time: '09:00 AM', title: 'Start Rafting', description: 'Begin 16km rafting journey. Navigate grade III-IV rapids.', icon: <Car size={18} /> },
        { time: '11:00 AM', title: 'Cliff Jumping', description: 'Stop at Neer waterfall. Cliff jumping from 20ft height.', icon: <MapPin size={18} /> },
        { time: '12:30 PM', title: 'Body Surfing', description: 'Experience body surfing in calm waters. Paddle to next rapid.', icon: <Clock size={18} /> },
        { time: '02:00 PM', title: 'Lakshman Jhula Finish', description: 'Raft ends at Lakshman Jhula. Change and hot lunch served.', icon: <Utensils size={18} /> },
      ],
    },
  ],
};

const Itinerary = () => {
  const [selectedTrek, setSelectedTrek] = useState('Himalayan Trek');
  const [expandedDay, setExpandedDay] = useState<number | null>(1);

  const currentItinerary = itineraries[selectedTrek] || [];

  return (
    <section id="itinerary" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-sm text-[#6F6F6F] mb-4 block">
            Day-wise Itinerary
          </span>
          <h2
            className="text-4xl sm:text-5xl md:text-6xl text-black mb-6"
            style={{
              fontFamily: "'Instrument Serif', serif",
              letterSpacing: '-1px',
            }}
          >
            Your Adventure, Planned
          </h2>
          <p className="text-[#6F6F6F] max-w-2xl mx-auto text-lg">
            Every hour is curated for maximum experience. No surprises — just pure adventure.
          </p>
        </div>

        {/* Trek Selector */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {Object.keys(itineraries).map((trek) => (
            <button
              key={trek}
              onClick={() => {
                setSelectedTrek(trek);
                setExpandedDay(1);
              }}
              className={`px-6 py-3 rounded-full text-sm font-medium transition-all ${
                selectedTrek === trek
                  ? 'bg-black text-white'
                  : 'bg-gray-100 text-[#6F6F6F] hover:bg-gray-200'
              }`}
            >
              {trek}
            </button>
          ))}
        </div>

        {/* Timeline */}
        <div className="max-w-4xl mx-auto">
          {currentItinerary.map((dayPlan) => (
            <div key={dayPlan.day} className="mb-6">
              {/* Day Header */}
              <button
                onClick={() =>
                  setExpandedDay(
                    expandedDay === dayPlan.day ? null : dayPlan.day
                  )
                }
                className="w-full flex items-center justify-between p-6 bg-gray-50 rounded-2xl hover:bg-gray-100 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-black text-white flex items-center justify-center font-medium text-lg">
                    {dayPlan.day}
                  </div>
                  <div className="text-left">
                    <h3
                      className="text-xl"
                      style={{ fontFamily: "'Instrument Serif', serif" }}
                    >
                      Day {dayPlan.day}
                    </h3>
                    <p className="text-sm text-[#6F6F6F]">{dayPlan.title}</p>
                  </div>
                </div>
                {expandedDay === dayPlan.day ? (
                  <ChevronUp size={20} className="text-[#6F6F6F]" />
                ) : (
                  <ChevronDown size={20} className="text-[#6F6F6F]" />
                )}
              </button>

              {/* Activities */}
              {expandedDay === dayPlan.day && (
                <div className="mt-4 ml-6 pl-10 border-l-2 border-gray-200 space-y-6 animate-fade-rise">
                  {dayPlan.activities.map((activity, idx) => (
                    <div key={idx} className="relative pb-6">
                      {/* Timeline dot */}
                      <div className="absolute -left-[45px] w-8 h-8 rounded-full bg-white border-2 border-gray-300 flex items-center justify-center">
                        <span className="text-gray-500 scale-75">{activity.icon}</span>
                      </div>

                      <div className="bg-white border border-gray-100 rounded-xl p-5 hover:shadow-md transition-shadow">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="text-xs font-medium text-[#6F6F6F] bg-gray-100 px-2 py-1 rounded-full">
                            {activity.time}
                          </span>
                        </div>
                        <h4 className="font-medium text-black mb-1">
                          {activity.title}
                        </h4>
                        <p className="text-sm text-[#6F6F6F]">
                          {activity.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Itinerary;
