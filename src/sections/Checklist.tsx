import { useState } from 'react';
import { Check, X, Backpack, Tent, Utensils, Shield, Clock, MapPin, Thermometer, Footprints } from 'lucide-react';

interface ChecklistItem {
  text: string;
  essential?: boolean;
}

const inclusions: ChecklistItem[] = [
  { text: 'Professional Certified Guide', essential: true },
  { text: 'All Meals (Breakfast, Lunch, Dinner)', essential: true },
  { text: 'High-Quality Camping Tents', essential: true },
  { text: 'Sleeping Bags & Mats', essential: true },
  { text: 'Safety Equipment & First Aid', essential: true },
  { text: 'Transportation (Pickup & Drop)', essential: true },
  { text: 'Forest Permits & Entry Fees', essential: true },
  { text: 'Bonfire & Evening Snacks', essential: false },
  { text: 'Photography Assistance', essential: false },
  { text: 'Achievement Certificate', essential: false },
  { text: 'Travel Insurance (up to ₹2 Lakh)', essential: true },
  { text: 'Emergency Evacuation Support', essential: true },
];

const carryItems: ChecklistItem[] = [
  { text: 'Trekking Shoes (Waterproof)', essential: true },
  { text: 'Backpack (40-60L with Rain Cover)', essential: true },
  { text: 'Warm Clothes & Thermal Wear', essential: true },
  { text: 'Raincoat or Poncho', essential: true },
  { text: 'Water Bottle (Minimum 2L)', essential: true },
  { text: 'Head Torch with Extra Batteries', essential: true },
  { text: 'Sun Cap & Sunglasses', essential: true },
  { text: 'Sunscreen (SPF 50+)', essential: true },
  { text: 'Personal Medicines', essential: true },
  { text: 'Trekking Pole', essential: false },
  { text: 'Power Bank', essential: false },
  { text: 'Identity Proof (Aadhar/PAN)', essential: true },
];

const Checklist = () => {
  const [activeTab, setActiveTab] = useState<'inclusions' | 'carry'>('inclusions');
  const [checkedItems, setCheckedItems] = useState<Set<string>>(new Set());

  const toggleItem = (text: string) => {
    const newChecked = new Set(checkedItems);
    if (newChecked.has(text)) {
      newChecked.delete(text);
    } else {
      newChecked.add(text);
    }
    setCheckedItems(newChecked);
  };

  const items = activeTab === 'inclusions' ? inclusions : carryItems;
  const progress = Math.round((checkedItems.size / items.length) * 100);

  return (
    <section id="checklist" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-sm text-[#6F6F6F] mb-4 block">
            Preparation Guide
          </span>
          <h2
            className="text-4xl sm:text-5xl md:text-6xl text-black mb-6"
            style={{
              fontFamily: "'Instrument Serif', serif",
              letterSpacing: '-1px',
            }}
          >
            What to Expect & Prepare
          </h2>
          <p className="text-[#6F6F6F] max-w-2xl mx-auto text-lg">
            Everything you need to know before your adventure. We provide the essentials — you bring the spirit.
          </p>
        </div>

        {/* Info Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {[
            { icon: <Shield size={24} />, label: 'Safety First', desc: 'Certified guides' },
            { icon: <Utensils size={24} />, label: 'All Meals', desc: 'Nutritious food' },
            { icon: <Tent size={24} />, label: 'Camping', desc: 'Quality tents' },
            { icon: <Clock size={24} />, label: '24/7 Support', desc: 'Always connected' },
          ].map((item) => (
            <div
              key={item.label}
              className="bg-white rounded-2xl p-5 text-center border border-gray-100"
            >
              <div className="w-12 h-12 rounded-full bg-gray-50 flex items-center justify-center mx-auto mb-3 text-black">
                {item.icon}
              </div>
              <p className="font-medium text-sm">{item.label}</p>
              <p className="text-xs text-[#6F6F6F]">{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Left - Tab Content */}
          <div>
            {/* Tabs */}
            <div className="flex gap-4 mb-8">
              <button
                onClick={() => {
                  setActiveTab('inclusions');
                  setCheckedItems(new Set());
                }}
                className={`flex-1 py-4 rounded-2xl text-sm font-medium transition-all ${
                  activeTab === 'inclusions'
                    ? 'bg-black text-white'
                    : 'bg-white text-[#6F6F6F] border border-gray-200 hover:bg-gray-100'
                }`}
              >
                <span className="flex items-center justify-center gap-2">
                  <Tent size={16} />
                  What's Included
                </span>
              </button>
              <button
                onClick={() => {
                  setActiveTab('carry');
                  setCheckedItems(new Set());
                }}
                className={`flex-1 py-4 rounded-2xl text-sm font-medium transition-all ${
                  activeTab === 'carry'
                    ? 'bg-black text-white'
                    : 'bg-white text-[#6F6F6F] border border-gray-200 hover:bg-gray-100'
                }`}
              >
                <span className="flex items-center justify-center gap-2">
                  <Backpack size={16} />
                  What to Carry
                </span>
              </button>
            </div>

            {/* Progress */}
            <div className="mb-6">
              <div className="flex justify-between text-sm mb-2">
                <span className="text-[#6F6F6F]">
                  Your {activeTab === 'inclusions' ? 'inclusions' : 'packing'} checklist
                </span>
                <span className="font-medium">{progress}% checked</span>
              </div>
              <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-black rounded-full transition-all duration-500"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            {/* Checklist Items */}
            <div className="space-y-3">
              {items.map((item) => (
                <button
                  key={item.text}
                  onClick={() => toggleItem(item.text)}
                  className={`w-full flex items-center gap-4 p-4 rounded-xl text-left transition-all ${
                    checkedItems.has(item.text)
                      ? 'bg-green-50 border border-green-200'
                      : 'bg-white border border-gray-100 hover:border-gray-300'
                  }`}
                >
                  <div
                    className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 transition-all ${
                      checkedItems.has(item.text)
                        ? 'bg-green-500 text-white'
                        : 'bg-gray-100'
                    }`}
                  >
                    {checkedItems.has(item.text) ? (
                      <Check size={14} />
                    ) : (
                      <div className="w-3 h-3 rounded-full border-2 border-gray-300" />
                    )}
                  </div>
                  <div className="flex-1">
                    <span
                      className={`text-sm ${
                        checkedItems.has(item.text)
                          ? 'line-through text-[#6F6F6F]'
                          : 'text-black'
                      }`}
                    >
                      {item.text}
                    </span>
                  </div>
                  {item.essential && (
                    <span className="px-2 py-1 rounded-full text-xs font-medium bg-red-100 text-red-600 flex-shrink-0">
                      Essential
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Right - Visual Guide */}
          <div className="space-y-6">
            {/* Quick Tips Card */}
            <div className="bg-black text-white rounded-3xl p-8">
              <h3
                className="text-2xl mb-6"
                style={{ fontFamily: "'Instrument Serif', serif" }}
              >
                Quick Tips
              </h3>
              <div className="space-y-4">
                {[
                  {
                    icon: <Thermometer size={20} />,
                    title: 'Weather Check',
                    desc: 'Mountain weather changes rapidly. Always pack extra layers.',
                  },
                  {
                    icon: <Footprints size={20} />,
                    title: 'Break-in Shoes',
                    desc: 'Use your trekking shoes 2 weeks before to avoid blisters.',
                  },
                  {
                    icon: <MapPin size={20} />,
                    title: 'Physical Prep',
                    desc: 'Start jogging 30 mins daily, 2 weeks before the trek.',
                  },
                  {
                    icon: <Shield size={20} />,
                    title: 'Travel Light',
                    desc: 'Carry only essentials. Every gram matters at altitude.',
                  },
                ].map((tip) => (
                  <div key={tip.title} className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center flex-shrink-0">
                      {tip.icon}
                    </div>
                    <div>
                      <p className="font-medium text-sm">{tip.title}</p>
                      <p className="text-sm text-white/60">{tip.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Not Included Card */}
            <div className="bg-white rounded-3xl p-8 border border-gray-200">
              <h3
                className="text-xl mb-4"
                style={{ fontFamily: "'Instrument Serif', serif" }}
              >
                Not Included
              </h3>
              <div className="space-y-3">
                {[
                  'Personal expenses & tips',
                  'Alcoholic beverages',
                  'Additional snacks (beyond provided)',
                  'Camera/video charges (if any)',
                  'Anything not mentioned in inclusions',
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <X size={16} className="text-red-400 flex-shrink-0" />
                    <span className="text-sm text-[#6F6F6F]">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Checklist;
