import { Video, Megaphone, Mail, Users, TrendingUp, Award } from 'lucide-react';
import Spline from '@splinetool/react-spline';

interface HomePageProps {
  onGetStarted: () => void;
}

export default function HomePage({ onGetStarted }: HomePageProps) {
  return (
    <div className="min-h-screen bg-gray-950">
      <nav className="bg-gray-950 sticky top-0 z-50 border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="text-2xl font-bold text-white">KBA Scales</div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#home" className="text-gray-400 hover:text-white transition">Home</a>
            <a href="#services" className="text-gray-400 hover:text-white transition">Services</a>
            <a href="#case-studies" className="text-gray-400 hover:text-white transition">Case Studies</a>
            <a href="#contact" className="text-gray-400 hover:text-white transition">Contact</a>
            <a href="#blog" className="text-gray-400 hover:text-white transition">Blog</a>
            <button
              onClick={onGetStarted}
              className="bg-[#F64A4A] text-white px-6 py-2.5 rounded-lg hover:bg-red-500 transition"
            >
              Get Started
            </button>
          </div>
        </div>
      </nav>

      <section id="home" className="min-h-[70vh] flex items-center justify-center px-6 py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-65 flex items-center justify-center scale-75 origin-center">
          <div className="w-full h-full">
            <Spline scene="https://prod.spline.design/9QjlyZIH4o8CqcRF/scene.splinecode" />
          </div>
        </div>
        <div className="max-w-3xl mx-auto text-center animate-fade-in relative z-10">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
            Smart Websites and Marketing Systems That Drive Real Business Growth
          </h1>
          <p className="text-xl font-semibold text-gray-300 mb-6">
            From high-performing websites to targeted ad campaigns, we help you attract better clients and scale predictably.
          </p>
          <p className="text-lg text-gray-400 mb-10 leading-relaxed">
            Stop relying on referrals. We help service-based businesses get consistent appointments from ads that actually convert.
          </p>
          <button
            onClick={onGetStarted}
            className="bg-[#F64A4A] text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-red-500 transition shadow-lg"
          >
            Get Started
          </button>
        </div>
      </section>

      <section id="services" className="bg-gray-950 py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20 animate-fade-in-delay">
            <h2 className="text-5xl md:text-6xl font-bold text-white mb-4">Our Marketing Channels</h2>
            <p className="text-xl text-gray-400 mb-6 max-w-3xl mx-auto">All the tools you need to grow your business.</p>
            <p className="text-lg text-gray-400 max-w-3xl mx-auto">
              From strategy to analytics, we offer everything you need to boost engagement, drive conversions, and expand your brand's reach.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-8 rounded-2xl text-center hover:transform hover:scale-105 transition">
              <div className="w-20 h-20 bg-[#F64A4A] rounded-2xl flex items-center justify-center mb-6 mx-auto">
                <Video className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Google Ads</h3>
              <p className="text-gray-400 leading-relaxed">
                Run high-performance Google Search & Display campaigns designed to generate high-quality inbound leads and maximize ROI.
              </p>
            </div>

            <div className="p-8 rounded-2xl text-center hover:transform hover:scale-105 transition">
              <div className="w-20 h-20 bg-[#F64A4A] rounded-2xl flex items-center justify-center mb-6 mx-auto">
                <Megaphone className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Facebook Campaigns</h3>
              <p className="text-gray-400 leading-relaxed">
                Create targeted campaigns on Facebook that connect with the right audience, increasing engagement and driving measurable results for your brand.
              </p>
            </div>

            <div className="p-8 rounded-2xl text-center hover:transform hover:scale-105 transition">
              <div className="w-20 h-20 bg-[#F64A4A] rounded-2xl flex items-center justify-center mb-6 mx-auto">
                <Mail className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Website Creation</h3>
              <p className="text-gray-400 leading-relaxed">
                Professional, conversion-focused websites built to attract clients, strengthen branding, and support long-term business growth.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-gray-900 py-24">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center text-white mb-4">Who We Work With</h2>
          <p className="text-center text-gray-400 mb-16 text-lg">Service-based businesses ready to scale</p>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gray-800 p-8 rounded-2xl hover:bg-gray-750 transition border border-gray-700">
              <div className="w-16 h-16 bg-[#F64A4A] rounded-full flex items-center justify-center mb-6">
                <Users className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Local Service Businesses</h3>
              <p className="text-gray-400 leading-relaxed">
                Clinics, coaches, real estate agents, fitness studios, and consultants looking for consistent client flow.
              </p>
            </div>

            <div className="bg-gray-800 p-8 rounded-2xl hover:bg-gray-750 transition border border-gray-700">
              <div className="w-16 h-16 bg-[#F64A4A] rounded-full flex items-center justify-center mb-6">
                <TrendingUp className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Agencies & Consultants</h3>
              <p className="text-gray-400 leading-relaxed">
                Marketing agencies and consultants who need a reliable system to attract high-value clients.
              </p>
            </div>

            <div className="bg-gray-800 p-8 rounded-2xl hover:bg-gray-750 transition border border-gray-700">
              <div className="w-16 h-16 bg-[#F64A4A] rounded-full flex items-center justify-center mb-6">
                <Award className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Personal Brands</h3>
              <p className="text-gray-400 leading-relaxed">
                Experts and thought leaders ready to monetize their expertise with automated lead generation.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="case-studies" className="bg-gray-950 py-24">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center text-white mb-4">Success Stories</h2>
          <p className="text-center text-gray-400 mb-16 text-lg">Real results from real clients</p>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div className="bg-gray-800 p-8 rounded-2xl border border-gray-700">
              <div className="w-20 h-20 bg-[#F64A4A] rounded-full flex items-center justify-center mb-6 mx-auto">
                <span className="text-white text-2xl font-bold">JD</span>
              </div>
              <p className="text-gray-300 italic mb-6 text-center">
                "KBA Scales completely transformed our lead generation. We went from feast or famine to consistent bookings every week."
              </p>
              <p className="text-3xl font-bold text-white text-center mb-2">+37 Appointments</p>
              <p className="text-gray-400 text-center">in 30 Days</p>
            </div>

            <div className="bg-gray-800 p-8 rounded-2xl border border-gray-700">
              <div className="w-20 h-20 bg-[#F64A4A] rounded-full flex items-center justify-center mb-6 mx-auto">
                <span className="text-white text-2xl font-bold">SM</span>
              </div>
              <p className="text-gray-300 italic mb-6 text-center">
                "The quality of leads is incredible. We're closing more deals with less effort thanks to their targeting system."
              </p>
              <p className="text-3xl font-bold text-white text-center mb-2">+52 Appointments</p>
              <p className="text-gray-400 text-center">in 45 Days</p>
            </div>

            <div className="bg-gray-800 p-8 rounded-2xl border border-gray-700">
              <div className="w-20 h-20 bg-[#F64A4A] rounded-full flex items-center justify-center mb-6 mx-auto">
                <span className="text-white text-2xl font-bold">RK</span>
              </div>
              <p className="text-gray-300 italic mb-6 text-center">
                "Finally, a marketing partner that delivers. Our calendar is booked solid and revenue has doubled."
              </p>
              <p className="text-3xl font-bold text-white text-center mb-2">+64 Appointments</p>
              <p className="text-gray-400 text-center">in 60 Days</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-gray-900 py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-4xl font-bold text-white mb-6 text-center">About KBA Scales</h2>
            <div className="space-y-4 text-lg text-gray-400 leading-relaxed text-center mb-8">
              <p>KBA Scales helps service-based businesses grow with data-driven ad campaigns and automated lead systems.</p>
              <p className="font-semibold text-gray-300">Our mission is simple: scale your calendar, not your stress.</p>
              <p>We combine proven marketing strategies with modern automation to deliver predictable, sustainable growth for ambitious entrepreneurs.</p>
            </div>
            <div className="aspect-video rounded-2xl overflow-hidden border border-gray-700">
              <img
                src="https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=1200"
                alt="Team collaboration"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-gray-950 text-white py-24">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-5xl font-bold mb-6">Ready to See Predictable Growth?</h2>
          <p className="text-xl text-gray-400 mb-10">
            Book your free 15-minute consultation and discover how we can fill your pipeline with qualified clients.
          </p>
          <button
            onClick={onGetStarted}
            className="bg-[#F64A4A] text-white px-10 py-4 rounded-lg text-lg font-semibold hover:bg-red-500 transition shadow-xl"
          >
            Get Started
          </button>
        </div>
      </section>

      <footer className="bg-gray-900 border-t border-gray-800 py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="text-xl font-bold text-white mb-4">KBA Scales</h3>
              <p className="text-gray-400">Scaling service businesses with predictable lead generation.</p>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Quick Links</h4>
              <ul className="space-y-2">
                <li><a href="#home" className="text-gray-400 hover:text-white transition">Home</a></li>
                <li><a href="#services" className="text-gray-400 hover:text-white transition">Services</a></li>
                <li><a href="#case-studies" className="text-gray-400 hover:text-white transition">Case Studies</a></li>
                <li><a href="#contact" className="text-gray-400 hover:text-white transition">Contact</a></li>
                <li><a href="#blog" className="text-gray-400 hover:text-white transition">Blog</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Contact Information</h4>
              <ul className="space-y-2 text-gray-400">
                <li>info@kbascales.com</li>
                <li>+383 45 713 789</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-gray-500">
            <p>&copy; 2025 KBA Scales. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
