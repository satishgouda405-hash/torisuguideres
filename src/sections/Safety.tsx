import { Shield, HeartPulse, Phone, MapPin, Radio, Award, Users, Stethoscope, Siren } from 'lucide-react';

const safetyProtocols = [
  {
    icon: <Shield size={24} />,
    title: 'Certified Guides',
    description:
      'All our guides are certified by the Indian Mountaineering Foundation (IMF) with Wilderness First Responder (WFR) certification.',
  },
  {
    icon: <HeartPulse size={24} />,
    title: 'Medical Support',
    description:
      'Equipped with comprehensive first aid kits, portable oxygen cylinders, and pulse oximeters on every trek.',
  },
  {
    icon: <Radio size={24} />,
    title: 'Communication',
    description:
      'Satellite phones and walkie-talkies ensure connectivity even in no-signal zones. 24/7 base camp monitoring.',
  },
  {
    icon: <Siren size={24} />,
    title: 'Emergency Evacuation',
    description:
      'Tie-ups with local rescue teams and helicopter services for high-altitude emergencies. Evacuation within 2 hours.',
  },
  {
    icon: <Stethoscope size={24} />,
    title: 'Health Screening',
    description:
      'Pre-trek medical checkup mandatory. Daily health monitoring including BP, oxygen saturation, and heart rate.',
  },
  {
    icon: <Award size={24} />,
    title: 'Insurance Coverage',
    description:
      'Every participant gets ₹2 lakh adventure sports insurance covering evacuation, medical, and accidental expenses.',
  },
];

const certifications = [
  { name: 'IMF Certified', org: 'Indian Mountaineering Foundation' },
  { name: 'AIIMS First Aid', org: 'All India Institute' },
  { name: 'UTDB Registered', org: 'Uttarakhand Tourism' },
  { name: 'ISO 9001:2015', org: 'Quality Management' },
];

const emergencyContacts = [
  { label: 'Emergency Helpline', number: '+91 98765 43210', icon: <Phone size={18} /> },
  { label: 'Base Camp Manager', number: '+91 98765 43211', icon: <MapPin size={18} /> },
  { label: 'Medical Coordinator', number: '+91 98765 43212', icon: <Stethoscope size={18} /> },
  { label: 'Rescue Team', number: '+91 98765 43213', icon: <Siren size={18} /> },
];

const Safety = () => {
  return (
    <section id="safety" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-sm text-[#6F6F6F] mb-4 block">
            Emergency & Safety
          </span>
          <h2
            className="text-4xl sm:text-5xl md:text-6xl text-black mb-6"
            style={{
              fontFamily: "'Instrument Serif', serif",
              letterSpacing: '-1px',
            }}
          >
            Your Safety, Our Priority
          </h2>
          <p className="text-[#6F6F6F] max-w-2xl mx-auto text-lg">
            Corporate clients like Infosys and Wipro trust us because of our
            industry-leading safety protocols. No compromises, ever.
          </p>
        </div>

        {/* Safety Hero Image */}
        <div className="relative rounded-3xl overflow-hidden mb-16 aspect-[21/9]">
          <img
            src="/safety-gear.jpg"
            alt="Professional Safety Equipment"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />
          <div className="absolute inset-0 flex items-center p-8 md:p-16">
            <div className="max-w-lg">
              <div className="flex items-center gap-2 mb-4">
                <Shield size={20} className="text-green-400" />
                <span className="text-green-400 text-sm font-medium">
                  Zero-Incident Record Since 2018
                </span>
              </div>
              <h3
                className="text-3xl md:text-4xl text-white mb-4"
                style={{ fontFamily: "'Instrument Serif', serif" }}
              >
                Industry-Leading Safety Standards
              </h3>
              <p className="text-white/80 text-sm md:text-base">
                We invest 20% of our budget into safety equipment and training.
                Every guide undergoes 120+ hours of annual safety certification.
              </p>
            </div>
          </div>
        </div>

        {/* Safety Protocols Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {safetyProtocols.map((protocol) => (
            <div
              key={protocol.title}
              className="bg-white rounded-2xl p-6 hover:shadow-lg transition-shadow border border-gray-100"
            >
              <div className="w-12 h-12 rounded-full bg-black text-white flex items-center justify-center mb-4">
                {protocol.icon}
              </div>
              <h3 className="font-medium text-lg mb-2">{protocol.title}</h3>
              <p className="text-sm text-[#6F6F6F] leading-relaxed">
                {protocol.description}
              </p>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Certifications */}
          <div className="bg-white rounded-3xl p-8 border border-gray-100">
            <h3
              className="text-2xl mb-6"
              style={{ fontFamily: "'Instrument Serif', serif" }}
            >
              Our Certifications
            </h3>
            <div className="space-y-4">
              {certifications.map((cert) => (
                <div
                  key={cert.name}
                  className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl"
                >
                  <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
                    <Award size={18} className="text-green-600" />
                  </div>
                  <div>
                    <p className="font-medium text-sm">{cert.name}</p>
                    <p className="text-xs text-[#6F6F6F]">{cert.org}</p>
                  </div>
                  <VerifiedBadge className="ml-auto" />
                </div>
              ))}
            </div>

            {/* Corporate Clients */}
            <div className="mt-8 pt-6 border-t border-gray-100">
              <h4 className="font-medium mb-4 flex items-center gap-2">
                <Users size={18} />
                Trusted by Corporate Clients
              </h4>
              <div className="flex flex-wrap gap-3">
                {['Infosys', 'Wipro', 'TCS', 'Accenture', 'Google', 'Microsoft'].map(
                  (company) => (
                    <span
                      key={company}
                      className="px-4 py-2 bg-gray-100 rounded-full text-sm font-medium text-[#6F6F6F]"
                    >
                      {company}
                    </span>
                  )
                )}
              </div>
            </div>
          </div>

          {/* Emergency Contacts */}
          <div className="bg-black text-white rounded-3xl p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-full bg-red-500 flex items-center justify-center animate-pulse">
                <Siren size={24} />
              </div>
              <div>
                <h3
                  className="text-2xl"
                  style={{ fontFamily: "'Instrument Serif', serif" }}
                >
                  Emergency Contacts
                </h3>
                <p className="text-sm text-white/60">
                  Available 24/7 during treks
                </p>
              </div>
            </div>

            <div className="space-y-4 mb-8">
              {emergencyContacts.map((contact) => (
                <a
                  key={contact.label}
                  href={`tel:${contact.number.replace(/\s/g, '')}`}
                  className="flex items-center gap-4 p-4 bg-white/10 rounded-xl hover:bg-white/15 transition-colors group"
                >
                  <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
                    {contact.icon}
                  </div>
                  <div>
                    <p className="text-xs text-white/60">{contact.label}</p>
                    <p className="font-medium">{contact.number}</p>
                  </div>
                  <Phone
                    size={16}
                    className="ml-auto text-white/40 group-hover:text-white transition-colors"
                  />
                </a>
              ))}
            </div>

            {/* Quick SOS */}
            <div className="bg-red-500/20 border border-red-500/30 rounded-2xl p-6 text-center">
              <p className="text-sm text-red-300 mb-2">In case of emergency</p>
              <a
                href="tel:9876543210"
                className="inline-flex items-center gap-2 bg-red-500 text-white px-8 py-4 rounded-full font-medium text-lg hover:bg-red-600 transition-colors"
              >
                <Siren size={20} />
                Tap to Call SOS
              </a>
              <p className="text-xs text-white/40 mt-3">
                Direct line to our rescue coordinator
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// Verified Badge Component
const VerifiedBadge = ({ className = '' }: { className?: string }) => (
  <div className={`flex items-center gap-1 ${className}`}>
    <div className="w-5 h-5 rounded-full bg-blue-500 flex items-center justify-center">
      <Award size={12} className="text-white" />
    </div>
    <span className="text-xs text-blue-600 font-medium hidden sm:inline">Verified</span>
  </div>
);

export default Safety;
