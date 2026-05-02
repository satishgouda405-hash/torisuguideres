import { useState } from 'react';
import { CreditCard, Smartphone, Shield, Check, Lock, Users, Calendar } from 'lucide-react';

interface PricingPlan {
  name: string;
  price: number;
  originalPrice: number;
  duration: string;
  features: string[];
  popular?: boolean;
}

const plans: PricingPlan[] = [
  {
    name: 'Himalayan Trek',
    price: 8499,
    originalPrice: 11999,
    duration: '3 Days / 2 Nights',
    features: [
      'Professional Guide',
      'All Meals Included',
      'Camping Equipment',
      'Transport from Dehradun',
      'Safety Gear',
      'Travel Insurance',
    ],
    popular: true,
  },
  {
    name: 'Jeep Safari',
    price: 5499,
    originalPrice: 7499,
    duration: '2 Days / 1 Night',
    features: [
      '2 Game Drives',
      'Forest Permits',
      'Meals & Stay',
      'Expert Naturalist',
      'Wildlife Guidebook',
      'Photography Tips',
    ],
  },
  {
    name: 'River Rafting',
    price: 2499,
    originalPrice: 3499,
    duration: '1 Day',
    features: [
      '16km Rafting',
      'Safety Equipment',
      'Professional Instructor',
      'Cliff Jumping',
      'Body Surfing',
      'Photos & Videos',
    ],
  },
];

const Payment = () => {
  const [selectedPlan, setSelectedPlan] = useState<PricingPlan | null>(null);
  const [guestCount, setGuestCount] = useState(1);
  const [paymentMethod, setPaymentMethod] = useState<'razorpay' | 'upi'>('razorpay');
  const [showBookingForm, setShowBookingForm] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [bookingSuccess, setBookingSuccess] = useState(false);

  const advanceAmount = selectedPlan
    ? Math.round(selectedPlan.price * guestCount * 0.5)
    : 0;
  const totalAmount = selectedPlan ? selectedPlan.price * guestCount : 0;

  const handleBookNow = (plan: PricingPlan) => {
    setSelectedPlan(plan);
    setShowBookingForm(true);
    setBookingSuccess(false);
  };

  const handlePayment = () => {
    setIsProcessing(true);
    // Simulate payment processing
    setTimeout(() => {
      setIsProcessing(false);
      setBookingSuccess(true);
    }, 2500);
  };

  const upiOptions = [
    { name: 'Google Pay', id: 'gpay' },
    { name: 'PhonePe', id: 'phonepe' },
    { name: 'Paytm', id: 'paytm' },
    { name: 'Any UPI App', id: 'upi' },
  ];

  return (
    <section id="booking" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-sm text-[#6F6F6F] mb-4 block">
            Book Your Adventure
          </span>
          <h2
            className="text-4xl sm:text-5xl md:text-6xl text-black mb-6"
            style={{
              fontFamily: "'Instrument Serif', serif",
              letterSpacing: '-1px',
            }}
          >
            Secure Your Spot
          </h2>
          <p className="text-[#6F6F6F] max-w-2xl mx-auto text-lg">
            50% advance payment to confirm your booking. Balance payable at base camp.
            Cancel anytime up to 7 days before for full refund.
          </p>
        </div>

        {/* Trust Badges */}
        <div className="flex flex-wrap justify-center gap-6 mb-16">
          {[
            { icon: <Shield size={20} />, text: 'Secure Payments' },
            { icon: <Lock size={20} />, text: 'SSL Encrypted' },
            { icon: <Check size={20} />, text: 'Instant Confirmation' },
            { icon: <Smartphone size={20} />, text: 'UPI Accepted' },
          ].map((badge) => (
            <div
              key={badge.text}
              className="flex items-center gap-2 text-sm text-[#6F6F6F]"
            >
              <span className="text-green-600">{badge.icon}</span>
              {badge.text}
            </div>
          ))}
        </div>

        {!showBookingForm ? (
          /* Pricing Plans */
          <div className="grid md:grid-cols-3 gap-8">
            {plans.map((plan) => (
              <div
                key={plan.name}
                className={`relative bg-white rounded-3xl p-8 transition-all hover:shadow-xl ${
                  plan.popular ? 'ring-2 ring-black shadow-lg' : 'border border-gray-100'
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <span className="bg-black text-white px-4 py-1.5 rounded-full text-xs font-medium">
                      Most Popular
                    </span>
                  </div>
                )}

                <div className="mb-6">
                  <h3
                    className="text-2xl mb-2"
                    style={{ fontFamily: "'Instrument Serif', serif" }}
                  >
                    {plan.name}
                  </h3>
                  <div className="flex items-baseline gap-2">
                    <span className="text-4xl font-medium">₹{plan.price.toLocaleString()}</span>
                    <span className="text-[#6F6F6F] line-through text-sm">
                      ₹{plan.originalPrice.toLocaleString()}
                    </span>
                  </div>
                  <span className="text-sm text-green-600 font-medium">
                    {Math.round(
                      ((plan.originalPrice - plan.price) / plan.originalPrice) * 100
                    )}
                    % OFF
                  </span>
                  <p className="text-sm text-[#6F6F6F] mt-2 flex items-center gap-1">
                    <Calendar size={14} />
                    {plan.duration}
                  </p>
                </div>

                <div className="space-y-3 mb-8">
                  {plan.features.map((feature) => (
                    <div key={feature} className="flex items-center gap-3">
                      <div className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center">
                        <Check size={12} className="text-green-600" />
                      </div>
                      <span className="text-sm">{feature}</span>
                    </div>
                  ))}
                </div>

                <button
                  onClick={() => handleBookNow(plan)}
                  className={`w-full py-4 rounded-full text-sm font-medium transition-all hover:scale-[1.02] active:scale-[0.98] ${
                    plan.popular
                      ? 'bg-black text-white'
                      : 'bg-gray-100 text-black hover:bg-gray-200'
                  }`}
                >
                  Book Now — 50% Advance
                </button>
              </div>
            ))}
          </div>
        ) : (
          /* Booking Form */
          <div className="max-w-2xl mx-auto">
            {!bookingSuccess ? (
              <div className="bg-white rounded-3xl p-8 border border-gray-100 animate-fade-rise">
                {/* Back Button */}
                <button
                  onClick={() => {
                    setShowBookingForm(false);
                    setSelectedPlan(null);
                  }}
                  className="text-sm text-[#6F6F6F] hover:text-black transition-colors mb-6"
                >
                  ← Back to plans
                </button>

                {/* Selected Plan Summary */}
                <div className="bg-gray-50 rounded-2xl p-6 mb-8">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h3
                        className="text-xl"
                        style={{ fontFamily: "'Instrument Serif', serif" }}
                      >
                        {selectedPlan?.name}
                      </h3>
                      <p className="text-sm text-[#6F6F6F]">
                        {selectedPlan?.duration}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-medium">
                        ₹{totalAmount.toLocaleString()}
                      </p>
                      <p className="text-sm text-[#6F6F6F]">per person</p>
                    </div>
                  </div>

                  {/* Guest Count */}
                  <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                    <div className="flex items-center gap-2">
                      <Users size={18} className="text-[#6F6F6F]" />
                      <span className="text-sm font-medium">Number of guests</span>
                    </div>
                    <div className="flex items-center gap-4">
                      <button
                        onClick={() => setGuestCount(Math.max(1, guestCount - 1))}
                        className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center hover:bg-gray-300 transition-colors"
                      >
                        -
                      </button>
                      <span className="font-medium w-6 text-center">
                        {guestCount}
                      </span>
                      <button
                        onClick={() => setGuestCount(Math.min(20, guestCount + 1))}
                        className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center hover:bg-gray-300 transition-colors"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>

                {/* Payment Breakdown */}
                <div className="mb-8">
                  <h4 className="font-medium mb-4">Payment Breakdown</h4>
                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between">
                      <span className="text-[#6F6F6F]">
                        ₹{selectedPlan?.price.toLocaleString()} × {guestCount} guests
                      </span>
                      <span>₹{totalAmount.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-green-600">
                      <span>Early bird discount</span>
                      <span>
                        -₹{
                          selectedPlan
                            ? (selectedPlan.originalPrice - selectedPlan.price) *
                              guestCount
                            : 0
                        }
                      </span>
                    </div>
                    <div className="pt-3 border-t border-gray-200">
                      <div className="flex justify-between font-medium text-lg">
                        <span>Total Amount</span>
                        <span>₹{totalAmount.toLocaleString()}</span>
                      </div>
                    </div>
                    <div className="bg-black text-white rounded-xl p-4 flex justify-between items-center">
                      <div>
                        <p className="text-xs text-white/60">Advance to pay now (50%)</p>
                        <p className="text-2xl font-medium">₹{advanceAmount.toLocaleString()}</p>
                      </div>
                      <Lock size={20} className="text-white/60" />
                    </div>
                  </div>
                </div>

                {/* Payment Method */}
                <div className="mb-8">
                  <h4 className="font-medium mb-4">Select Payment Method</h4>
                  <div className="space-y-3">
                    <button
                      onClick={() => setPaymentMethod('razorpay')}
                      className={`w-full flex items-center gap-4 p-4 rounded-xl border-2 transition-all ${
                        paymentMethod === 'razorpay'
                          ? 'border-black bg-gray-50'
                          : 'border-gray-100 hover:border-gray-300'
                      }`}
                    >
                      <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
                        <CreditCard size={20} className="text-blue-600" />
                      </div>
                      <div className="text-left">
                        <p className="font-medium text-sm">Credit/Debit Card</p>
                        <p className="text-xs text-[#6F6F6F]">
                          Visa, Mastercard, RuPay
                        </p>
                      </div>
                      {paymentMethod === 'razorpay' && (
                        <Check size={18} className="ml-auto text-black" />
                      )}
                    </button>

                    <button
                      onClick={() => setPaymentMethod('upi')}
                      className={`w-full flex items-center gap-4 p-4 rounded-xl border-2 transition-all ${
                        paymentMethod === 'upi'
                          ? 'border-black bg-gray-50'
                          : 'border-gray-100 hover:border-gray-300'
                      }`}
                    >
                      <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center">
                        <Smartphone size={20} className="text-purple-600" />
                      </div>
                      <div className="text-left">
                        <p className="font-medium text-sm">UPI / GPay / PhonePe</p>
                        <p className="text-xs text-[#6F6F6F]">
                          Instant bank transfer
                        </p>
                      </div>
                      {paymentMethod === 'upi' && (
                        <Check size={18} className="ml-auto text-black" />
                      )}
                    </button>

                    {paymentMethod === 'upi' && (
                      <div className="grid grid-cols-2 gap-2 mt-3 animate-fade-rise">
                        {upiOptions.map((upi) => (
                          <button
                            key={upi.id}
                            className="p-3 rounded-xl bg-gray-50 border border-gray-100 text-sm hover:bg-gray-100 transition-colors"
                          >
                            {upi.name}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {/* Pay Button */}
                <button
                  onClick={handlePayment}
                  disabled={isProcessing}
                  className="w-full bg-black text-white py-4 rounded-full text-sm font-medium transition-all hover:scale-[1.02] active:scale-[0.98] disabled:opacity-70 flex items-center justify-center gap-2"
                >
                  {isProcessing ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Processing...
                    </>
                  ) : (
                    <>
                      <Lock size={16} />
                      Pay ₹{advanceAmount.toLocaleString()} Advance
                    </>
                  )}
                </button>

                <p className="text-center text-xs text-[#6F6F6F] mt-4">
                  Your payment is secured with 256-bit SSL encryption
                </p>
              </div>
            ) : (
              /* Success State */
              <div className="bg-white rounded-3xl p-8 border border-gray-100 text-center animate-fade-rise">
                <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">
                  <Check size={40} className="text-green-600" />
                </div>
                <h3
                  className="text-3xl mb-3"
                  style={{ fontFamily: "'Instrument Serif', serif" }}
                >
                  Booking Confirmed!
                </h3>
                <p className="text-[#6F6F6F] mb-2">
                  Your adventure awaits. We've sent the confirmation to your email.
                </p>
                <div className="bg-gray-50 rounded-2xl p-6 my-8 text-left">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm text-[#6F6F6F]">Booking ID</span>
                    <span className="font-mono font-medium">AET-{Date.now().toString(36).toUpperCase()}</span>
                  </div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm text-[#6F6F6F]">Package</span>
                    <span className="font-medium">{selectedPlan?.name}</span>
                  </div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm text-[#6F6F6F]">Guests</span>
                    <span className="font-medium">{guestCount}</span>
                  </div>
                  <div className="flex items-center justify-between pt-3 border-t border-gray-200">
                    <span className="text-sm text-[#6F6F6F]">Amount Paid</span>
                    <span className="font-medium text-green-600">
                      ₹{advanceAmount.toLocaleString()}
                    </span>
                  </div>
                </div>
                <div className="flex flex-col gap-3">
                  <button
                    onClick={() => {
                      setShowBookingForm(false);
                      setBookingSuccess(false);
                      setSelectedPlan(null);
                    }}
                    className="w-full bg-black text-white py-4 rounded-full text-sm font-medium"
                  >
                    Book Another Adventure
                  </button>
                  <a
                    href="https://wa.me/919876543210?text=Hi! I just booked a trek. Can you share the detailed itinerary?"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-4 rounded-full text-sm font-medium border-2 border-[#25D366] text-[#25D366] hover:bg-[#25D366] hover:text-white transition-all"
                  >
                    Chat on WhatsApp for Details
                  </a>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
};

export default Payment;
