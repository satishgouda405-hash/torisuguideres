import { useState } from 'react';
import { ChevronLeft, ChevronRight, Calendar, Users, Check, AlertCircle } from 'lucide-react';

interface DaySlot {
  date: number;
  status: 'available' | 'limited' | 'full' | 'unavailable';
  slots: number;
  trekName: string;
}

const trekSchedules: Record<string, DaySlot[]> = {
  'Himalayan Trek': [
    { date: 3, status: 'available', slots: 12, trekName: 'Himalayan Trek' },
    { date: 5, status: 'available', slots: 8, trekName: 'Himalayan Trek' },
    { date: 7, status: 'limited', slots: 3, trekName: 'Himalayan Trek' },
    { date: 10, status: 'available', slots: 15, trekName: 'Himalayan Trek' },
    { date: 12, status: 'available', slots: 10, trekName: 'Himalayan Trek' },
    { date: 14, status: 'full', slots: 0, trekName: 'Himalayan Trek' },
    { date: 17, status: 'available', slots: 20, trekName: 'Himalayan Trek' },
    { date: 19, status: 'limited', slots: 2, trekName: 'Himalayan Trek' },
    { date: 21, status: 'available', slots: 14, trekName: 'Himalayan Trek' },
    { date: 24, status: 'available', slots: 18, trekName: 'Himalayan Trek' },
    { date: 26, status: 'limited', slots: 4, trekName: 'Himalayan Trek' },
    { date: 28, status: 'available', slots: 16, trekName: 'Himalayan Trek' },
    { date: 31, status: 'available', slots: 22, trekName: 'Himalayan Trek' },
  ],
  'Jeep Safari': [
    { date: 2, status: 'available', slots: 8, trekName: 'Jeep Safari' },
    { date: 4, status: 'available', slots: 10, trekName: 'Jeep Safari' },
    { date: 6, status: 'available', slots: 6, trekName: 'Jeep Safari' },
    { date: 9, status: 'limited', slots: 2, trekName: 'Jeep Safari' },
    { date: 11, status: 'available', slots: 12, trekName: 'Jeep Safari' },
    { date: 13, status: 'available', slots: 8, trekName: 'Jeep Safari' },
    { date: 16, status: 'full', slots: 0, trekName: 'Jeep Safari' },
    { date: 18, status: 'available', slots: 10, trekName: 'Jeep Safari' },
    { date: 20, status: 'available', slots: 14, trekName: 'Jeep Safari' },
    { date: 23, status: 'limited', slots: 3, trekName: 'Jeep Safari' },
    { date: 25, status: 'available', slots: 16, trekName: 'Jeep Safari' },
    { date: 27, status: 'available', slots: 12, trekName: 'Jeep Safari' },
    { date: 30, status: 'available', slots: 20, trekName: 'Jeep Safari' },
  ],
  'River Rafting': [
    { date: 1, status: 'available', slots: 6, trekName: 'River Rafting' },
    { date: 3, status: 'available', slots: 8, trekName: 'River Rafting' },
    { date: 5, status: 'limited', slots: 2, trekName: 'River Rafting' },
    { date: 8, status: 'available', slots: 10, trekName: 'River Rafting' },
    { date: 10, status: 'available', slots: 12, trekName: 'River Rafting' },
    { date: 12, status: 'full', slots: 0, trekName: 'River Rafting' },
    { date: 15, status: 'available', slots: 8, trekName: 'River Rafting' },
    { date: 17, status: 'available', slots: 6, trekName: 'River Rafting' },
    { date: 19, status: 'limited', slots: 1, trekName: 'River Rafting' },
    { date: 22, status: 'available', slots: 14, trekName: 'River Rafting' },
    { date: 24, status: 'available', slots: 10, trekName: 'River Rafting' },
    { date: 26, status: 'available', slots: 8, trekName: 'River Rafting' },
    { date: 29, status: 'limited', slots: 3, trekName: 'River Rafting' },
    { date: 31, status: 'available', slots: 12, trekName: 'River Rafting' },
  ],
};

const AvailabilityCalendar = () => {
  const [selectedTrek, setSelectedTrek] = useState('Himalayan Trek');
  const [currentMonth, setCurrentMonth] = useState(new Date().getMonth());
  const [currentYear, setCurrentYear] = useState(new Date().getFullYear());
  const [selectedDate, setSelectedDate] = useState<number | null>(null);

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December',
  ];

  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  const firstDayOfMonth = new Date(currentYear, currentMonth, 1).getDay();

  const prevMonth = () => {
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear(currentYear - 1);
    } else {
      setCurrentMonth(currentMonth - 1);
    }
  };

  const nextMonth = () => {
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear(currentYear + 1);
    } else {
      setCurrentMonth(currentMonth + 1);
    }
  };

  const getSlotForDay = (day: number): DaySlot | undefined => {
    return trekSchedules[selectedTrek]?.find((slot) => slot.date === day);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'available':
        return 'border-green-500 hover:bg-green-50';
      case 'limited':
        return 'border-amber-500 hover:bg-amber-50';
      case 'full':
        return 'border-red-400 opacity-50 cursor-not-allowed';
      default:
        return 'border-transparent hover:bg-gray-50';
    }
  };

  const selectedSlot = selectedDate ? getSlotForDay(selectedDate) : null;

  return (
    <section id="treks" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-flex items-center gap-2 text-sm text-[#6F6F6F] mb-4">
            <Calendar size={16} />
            Live Availability
          </span>
          <h2
            className="text-4xl sm:text-5xl md:text-6xl text-black mb-6"
            style={{
              fontFamily: "'Instrument Serif', serif",
              letterSpacing: '-1px',
            }}
          >
            Check Available Slots
          </h2>
          <p className="text-[#6F6F6F] max-w-2xl mx-auto text-lg">
            Real-time availability for all our adventures. Book instantly — no more back-and-forth on WhatsApp.
          </p>
        </div>

        {/* Trek Selector */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {Object.keys(trekSchedules).map((trek) => (
            <button
              key={trek}
              onClick={() => {
                setSelectedTrek(trek);
                setSelectedDate(null);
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

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Calendar */}
          <div className="bg-gray-50 rounded-3xl p-8">
            {/* Month Navigation */}
            <div className="flex items-center justify-between mb-8">
              <button
                onClick={prevMonth}
                className="p-2 rounded-full hover:bg-gray-200 transition-colors"
              >
                <ChevronLeft size={20} />
              </button>
              <h3
                className="text-xl"
                style={{ fontFamily: "'Instrument Serif', serif" }}
              >
                {monthNames[currentMonth]} {currentYear}
              </h3>
              <button
                onClick={nextMonth}
                className="p-2 rounded-full hover:bg-gray-200 transition-colors"
              >
                <ChevronRight size={20} />
              </button>
            </div>

            {/* Day Headers */}
            <div className="grid grid-cols-7 gap-2 mb-4">
              {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
                <div
                  key={day}
                  className="text-center text-xs font-medium text-[#6F6F6F] py-2"
                >
                  {day}
                </div>
              ))}
            </div>

            {/* Calendar Grid */}
            <div className="grid grid-cols-7 gap-2">
              {Array.from({ length: firstDayOfMonth }).map((_, i) => (
                <div key={`empty-${i}`} className="w-10 h-10" />
              ))}
              {Array.from({ length: daysInMonth }).map((_, i) => {
                const day = i + 1;
                const slot = getSlotForDay(day);
                const isSelected = selectedDate === day;

                return (
                  <button
                    key={day}
                    onClick={() => {
                      if (slot && slot.status !== 'full') {
                        setSelectedDate(day);
                      }
                    }}
                    disabled={!slot || slot.status === 'full'}
                    className={`w-10 h-10 rounded-lg text-sm font-medium transition-all border-2 flex items-center justify-center ${
                      isSelected
                        ? 'bg-black text-white border-black'
                        : slot
                        ? getStatusColor(slot.status)
                        : 'border-transparent text-gray-300'
                    }`}
                  >
                    {day}
                  </button>
                );
              })}
            </div>

            {/* Legend */}
            <div className="flex flex-wrap gap-4 mt-8 pt-6 border-t border-gray-200">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded border-2 border-green-500 bg-green-50" />
                <span className="text-xs text-[#6F6F6F]">Available</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded border-2 border-amber-500 bg-amber-50" />
                <span className="text-xs text-[#6F6F6F]">Limited</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded border-2 border-red-400 opacity-50" />
                <span className="text-xs text-[#6F6F6F]">Full</span>
              </div>
            </div>
          </div>

          {/* Selected Slot Details */}
          <div className="bg-gray-50 rounded-3xl p-8">
            {selectedSlot ? (
              <div className="animate-fade-rise">
                <div className="flex items-center justify-between mb-6">
                  <h3
                    className="text-2xl"
                    style={{ fontFamily: "'Instrument Serif', serif" }}
                  >
                    {selectedTrek}
                  </h3>
                  <span
                    className={`inline-flex items-center gap-1 px-4 py-2 rounded-full text-sm font-medium ${
                      selectedSlot.status === 'available'
                        ? 'bg-green-100 text-green-700'
                        : selectedSlot.status === 'limited'
                        ? 'bg-amber-100 text-amber-700'
                        : 'bg-red-100 text-red-700'
                    }`}
                  >
                    {selectedSlot.status === 'available' && <Check size={14} />}
                    {selectedSlot.status === 'limited' && <AlertCircle size={14} />}
                    {selectedSlot.status === 'full' && <AlertCircle size={14} />}
                    {selectedSlot.status === 'available'
                      ? 'Available'
                      : selectedSlot.status === 'limited'
                      ? 'Limited Seats'
                      : 'Fully Booked'}
                  </span>
                </div>

                <div className="mb-8">
                  <div className="flex items-center gap-3 mb-4">
                    <Calendar size={20} className="text-[#6F6F6F]" />
                    <div>
                      <p className="text-sm text-[#6F6F6F]">Date</p>
                      <p className="font-medium">
                        {monthNames[currentMonth]} {selectedDate}, {currentYear}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Users size={20} className="text-[#6F6F6F]" />
                    <div>
                      <p className="text-sm text-[#6F6F6F]">Available Slots</p>
                      <p className="font-medium text-2xl">
                        {selectedSlot.slots}{' '}
                        <span className="text-sm text-[#6F6F6F] font-normal">
                          seats remaining
                        </span>
                      </p>
                    </div>
                  </div>
                </div>

                {/* Progress bar */}
                <div className="mb-8">
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-[#6F6F6F]">Booking Progress</span>
                    <span className="font-medium">
                      {Math.round(
                        ((25 - selectedSlot.slots) / 25) * 100
                      )}
                      % booked
                    </span>
                  </div>
                  <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${
                        selectedSlot.status === 'available'
                          ? 'bg-green-500'
                          : selectedSlot.status === 'limited'
                          ? 'bg-amber-500'
                          : 'bg-red-500'
                      }`}
                      style={{
                        width: `${((25 - selectedSlot.slots) / 25) * 100}%`,
                      }}
                    />
                  </div>
                </div>

                <button
                  onClick={() => {
                    const el = document.querySelector('#booking');
                    el?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  disabled={selectedSlot.status === 'full'}
                  className="w-full bg-black text-white rounded-full py-4 text-sm font-medium transition-all hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {selectedSlot.status === 'full'
                    ? 'Fully Booked'
                    : 'Book This Slot'}
                </button>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center h-full text-center py-12">
                <Calendar size={48} className="text-gray-300 mb-4" />
                <h3
                  className="text-xl text-[#6F6F6F] mb-2"
                  style={{ fontFamily: "'Instrument Serif', serif" }}
                >
                  Select a Date
                </h3>
                <p className="text-sm text-[#6F6F6F]">
                  Click on a highlighted date to see availability details
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AvailabilityCalendar;
