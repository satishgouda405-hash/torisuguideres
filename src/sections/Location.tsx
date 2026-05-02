import { MapPin, Navigation, Train, Plane, Car, Clock, Phone } from 'lucide-react';

const locations = [
  {
    name: 'Sankri Base Camp',
    address: 'Village Sankri, Uttarkashi, Uttarakhand 249128',
    coordinates: '31.0833° N, 78.4167° E',
    altitude: '6,400 ft',
    type: 'Trekking Hub',
  },
  {
    name: 'Jim Corbett National Park',
    address: 'Nainital District, Ramnagar, Uttarakhand 244715',
    coordinates: '29.5196° N, 78.7753° E',
    altitude: '1,200 ft',
    type: 'Safari Zone',
  },
  {
    name: 'Shivpuri Rafting Point',
    address: 'Shivpuri, Rishikesh, Uttarakhand 249192',
    coordinates: '30.1234° N, 78.3333° E',
    altitude: '1,500 ft',
    type: 'Rafting Base',
  },
];

const routes = [
  {
    mode: 'By Air',
    icon: <Plane size={20} />,
    steps: [
      'Fly to Jolly Grant Airport (Dehradun)',
      'Nearest airport to all locations',
      'Direct flights from Delhi (45 mins)',
    ],
  },
  {
    mode: 'By Train',
    icon: <Train size={20} />,
    steps: [
      'Dehradun Railway Station',
      'Well connected to major cities',
      'Overnight trains from Delhi available',
    ],
  },
  {
    mode: 'By Road',
    icon: <Car size={20} />,
    steps: [
      'Delhi to Dehradun: 5-6 hours',
      'Scenic mountain drives',
      'Pickup included from Dehradun',
    ],
  },
];

const Location = () => {
  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-sm text-[#6F6F6F] mb-4 block">
            How to Reach
          </span>
          <h2
            className="text-4xl sm:text-5xl md:text-6xl text-black mb-6"
            style={{
              fontFamily: "'Instrument Serif', serif",
              letterSpacing: '-1px',
            }}
          >
            Find Your Way to Adventure
          </h2>
          <p className="text-[#6F6F6F] max-w-2xl mx-auto text-lg">
            Detailed directions to all our base camps. Never get lost in the wilderness.
          </p>
        </div>

        {/* Location Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {locations.map((loc) => (
            <div
              key={loc.name}
              className="bg-gray-50 rounded-2xl p-6 hover:shadow-lg transition-shadow"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-black text-white flex items-center justify-center">
                  <MapPin size={18} />
                </div>
                <div>
                  <h3
                    className="font-medium"
                    style={{ fontFamily: "'Instrument Serif', serif" }}
                  >
                    {loc.name}
                  </h3>
                  <span className="text-xs text-[#6F6F6F]">{loc.type}</span>
                </div>
              </div>
              <div className="space-y-2 text-sm">
                <p className="text-[#6F6F6F]">{loc.address}</p>
                <div className="flex items-center justify-between text-xs text-[#6F6F6F]">
                  <span>{loc.coordinates}</span>
                  <span className="px-2 py-1 bg-white rounded-full">
                    {loc.altitude}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Google Map Embed */}
          <div className="rounded-3xl overflow-hidden border border-gray-200 h-[450px] relative">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d55156.16346669383!2d78.3561!3d31.0735!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3908f8c0a6c6e1c9%3A0x1f0e02d5e6c0b0b0!2sSankri%2C%20Uttarakhand!5e0!3m2!1sen!2sin!4v1699999999999!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0, filter: 'grayscale(0.2)' }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Aethera Adventures Locations"
            />
            <div className="absolute bottom-4 left-4 right-4 bg-white rounded-xl p-4 shadow-lg">
              <div className="flex items-center gap-2 mb-2">
                <Navigation size={16} className="text-black" />
                <span className="font-medium text-sm">Navigate to Base Camp</span>
              </div>
              <a
                href="https://maps.google.com/?q=Sankri+Uttarakhand"
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full bg-black text-white text-center py-2.5 rounded-full text-sm font-medium hover:scale-[1.02] transition-transform"
              >
                Open in Google Maps
              </a>
            </div>
          </div>

          {/* Route Options */}
          <div>
            <h3
              className="text-2xl mb-6"
              style={{ fontFamily: "'Instrument Serif', serif" }}
            >
              Getting Here
            </h3>
            <div className="space-y-6">
              {routes.map((route) => (
                <div
                  key={route.mode}
                  className="bg-gray-50 rounded-2xl p-6"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-full bg-black text-white flex items-center justify-center">
                      {route.icon}
                    </div>
                    <h4 className="font-medium">{route.mode}</h4>
                  </div>
                  <div className="space-y-2">
                    {route.steps.map((step, idx) => (
                      <div key={idx} className="flex items-start gap-3">
                        <div className="w-5 h-5 rounded-full bg-gray-200 flex items-center justify-center flex-shrink-0 mt-0.5">
                          <span className="text-xs font-medium text-gray-600">
                            {idx + 1}
                          </span>
                        </div>
                        <span className="text-sm text-[#6F6F6F]">{step}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Contact Quick Info */}
            <div className="mt-6 bg-black text-white rounded-2xl p-6">
              <h4 className="font-medium mb-4">Need Help with Directions?</h4>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <Phone size={16} />
                  <span className="text-sm">+91 98765 43210</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock size={16} />
                  <span className="text-sm">24/7 Support</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Location;
