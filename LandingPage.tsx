import React, { useState } from 'react';
import { 
  Wind, 
  AlertTriangle, 
  TrendingDown, 
  Activity, 
  CheckCircle, 
  ArrowRight, 
  Menu, 
  X, 
  Thermometer, 
  Zap, 
  BarChart3,
  Settings
} from 'lucide-react';

const LandingPage = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Custom colors based on design config
  const colors = {
    primary: '#0056D2',
    secondary: '#F59E0B',
    background: '#F9FAFB',
    text: '#111827',
  };

  return (
    <div 
      className="min-h-screen font-sans selection:bg-[#0056D2] selection:text-white"
      style={{ backgroundColor: colors.background, color: colors.text, fontFamily: '"Roboto", sans-serif' }}
    >
      {/* Inject Fonts */}
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&family=Roboto:wght@400;500;700&display=swap');
          h1, h2, h3, h4, h5, h6 { font-family: 'Inter', sans-serif; }
        `}
      </style>

      {/* Navigation */}
      <nav className="fixed w-full z-50 bg-white/80 backdrop-blur-md border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center gap-2">
              <div className="bg-[#0056D2] p-2 rounded-lg">
                <Wind className="h-6 w-6 text-white" />
              </div>
              <span className="font-bold text-xl tracking-tight" style={{ color: colors.text }}>EcoDamper</span>
            </div>
            
            <div className="hidden md:flex items-center space-x-8">
              <a href="#features" className="text-gray-600 hover:text-[#0056D2] transition font-medium">Features</a>
              <a href="#how-it-works" className="text-gray-600 hover:text-[#0056D2] transition font-medium">How it Works</a>
              <a href="#roi" className="text-gray-600 hover:text-[#0056D2] transition font-medium">ROI</a>
              <button 
                className="px-5 py-2.5 rounded-lg text-white font-semibold transition shadow-sm hover:shadow-md transform hover:-translate-y-0.5"
                style={{ backgroundColor: colors.primary }}
              >
                Get a Demo
              </button>
            </div>

            <div className="md:hidden">
              <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
                {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-100 absolute w-full">
            <div className="px-4 pt-2 pb-6 space-y-2">
              <a href="#features" className="block px-3 py-2 text-base font-medium text-gray-700 hover:bg-gray-50 rounded-md">Features</a>
              <a href="#how-it-works" className="block px-3 py-2 text-base font-medium text-gray-700 hover:bg-gray-50 rounded-md">How it Works</a>
              <a href="#roi" className="block px-3 py-2 text-base font-medium text-gray-700 hover:bg-gray-50 rounded-md">ROI</a>
              <button 
                className="w-full mt-4 px-5 py-3 rounded-lg text-white font-semibold"
                style={{ backgroundColor: colors.primary }}
              >
                Get a Demo
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 lg:pt-40 lg:pb-28 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-2 lg:gap-16 items-center">
            
            {/* Hero Text */}
            <div className="mb-12 lg:mb-0">
              <div className="inline-flex items-center px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-[#0056D2] text-sm font-semibold mb-6">
                <span className="flex h-2 w-2 rounded-full bg-[#0056D2] mr-2"></span>
                Stop Energy Drift Instantly
              </div>
              <h1 className="text-4xl lg:text-6xl font-bold leading-tight mb-6 text-[#111827]">
                Stop wasting HVAC energy on <span className="text-[#0056D2]">faulty dampers.</span>
              </h1>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed max-w-lg">
                Get actionable alerts on economizer calibration drift before your utility bills spike. Automated diagnostics for facility managers.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button 
                  className="px-8 py-4 rounded-lg text-white font-bold text-lg shadow-lg hover:shadow-xl transition transform hover:-translate-y-1 flex items-center justify-center gap-2"
                  style={{ backgroundColor: colors.primary }}
                >
                  Start Monitoring <ArrowRight className="h-5 w-5" />
                </button>
                <button className="px-8 py-4 rounded-lg bg-white border border-gray-200 text-gray-700 font-bold text-lg hover:bg-gray-50 transition">
                  Calculate Savings
                </button>
              </div>
              <p className="mt-6 text-sm text-gray-500 flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-[#0056D2]" /> No hardware retrofit required for BMS integrated systems.
              </p>
            </div>

            {/* Hero Visual - Dashboard Preview */}
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-blue-100 to-amber-100 rounded-2xl blur-2xl opacity-50"></div>
              <div className="relative bg-white rounded-xl shadow-2xl border border-gray-100 overflow-hidden">
                {/* Mock Header */}
                <div className="bg-gray-50 px-4 py-3 border-b border-gray-200 flex justify-between items-center">
                  <div className="flex space-x-2">
                    <div className="h-3 w-3 rounded-full bg-red-400"></div>
                    <div className="h-3 w-3 rounded-full bg-yellow-400"></div>
                    <div className="h-3 w-3 rounded-full bg-green-400"></div>
                  </div>
                  <div className="text-xs font-mono text-gray-400">live_feed_ahu_04.json</div>
                </div>
                
                {/* Mock Content */}
                <div className="p-6 grid gap-6">
                  {/* Alert Card */}
                  <div className="bg-red-50 border border-red-100 rounded-lg p-4 flex items-start gap-4">
                    <div className="bg-red-100 p-2 rounded-full text-red-600 shrink-0">
                      <AlertTriangle className="h-6 w-6" />
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900">Critical: Calibration Drift Detected</h4>
                      <p className="text-sm text-gray-600 mt-1">AHU-04 Economizer is stuck at 100% open while outdoor enthalpy is high.</p>
                      <div className="mt-3 text-xs font-bold text-red-700 uppercase tracking-wide">
                        Estimated Waste: $42.00 / hour
                      </div>
                    </div>
                  </div>

                  {/* Stats Grid */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="border border-gray-100 rounded-lg p-4 bg-gray-50">
                      <div className="text-sm text-gray-500 mb-1 flex items-center gap-1">
                        <Thermometer className="h-4 w-4" /> Outdoor Air
                      </div>
                      <div className="text-2xl font-bold text-gray-900">88°F</div>
                    </div>
                    <div className="border border-gray-100 rounded-lg p-4 bg-gray-50">
                      <div className="text-sm text-gray-500 mb-1 flex items-center gap-1">
                        <Wind className="h-4 w-4" /> Damper Pos.
                      </div>
                      <div className="text-2xl font-bold text-red-600">100% <span className="text-xs text-gray-400 font-normal">(Target: 10%)</span></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-bold mb-4">The Invisible Cost of "Good Enough"</h2>
            <p className="text-lg text-gray-600">
              Economizer dampers are the most prone-to-failure component in commercial HVAC. 
              Manual checks once a quarter miss months of energy waste.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <Settings className="h-8 w-8 text-[#0056D2]" />,
                title: "Mechanical Binding",
                desc: "Linkages rust and seize, leaving dampers stuck open during peak cooling loads."
              },
              {
                icon: <Activity className="h-8 w-8 text-[#F59E0B]" />,
                title: "Sensor Drift",
                desc: "MAT (Mixed Air Temp) sensors drift over time, causing the controller to make bad decisions."
              },
              {
                icon: <Zap className="h-8 w-8 text-[#0056D2]" />,
                title: "Silent Waste",
                desc: "A stuck damper doesn't trigger a comfort complaint, so it runs unnoticed for years."
              }
            ].map((item, idx) => (
              <div key={idx} className="p-6 rounded-2xl bg-gray-50 hover:bg-blue-50 transition duration-300 border border-transparent hover:border-blue-100">
                <div className="mb-4">{item.icon}</div>
                <h3 className="text-xl font-bold mb-2 text-gray-900">{item.title}</h3>
                <p className="text-gray-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Feature / Solution */}
      <section id="features" className="py-20" style={{ backgroundColor: colors.background }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            
            {/* Left: UI Representation */}
            <div className="lg:col-span-7">
               <div className="bg-white rounded-xl shadow-xl overflow-hidden border border-gray-200">
                 <div className="flex h-96">
                   {/* Sidebar */}
                   <div className="w-20 bg-gray-900 flex flex-col items-center py-6 space-y-6 shrink-0">
                      <div className="p-2 bg-blue-600 rounded-md"><Wind className="h-5 w-5 text-white" /></div>
                      <div className="p-2 text-gray-400 hover:text-white"><BarChart3 className="h-5 w-5" /></div>
                      <div className="p-2 text-gray-400 hover:text-white"><AlertTriangle className="h-5 w-5" /></div>
                   </div>
                   {/* Main Dash */}
                   <div className="flex-1 p-6 bg-gray-50 overflow-hidden">
                      <div className="flex justify-between items-center mb-6">
                        <h3 className="font-bold text-lg">Building 3 - RTU Status</h3>
                        <span className="bg-green-100 text-green-700 text-xs px-2 py-1 rounded-full font-bold">System Online</span>
                      </div>
                      <div className="space-y-3">
                        {/* Row 1 */}
                        <div className="bg-white p-4 rounded-lg border border-gray-100 shadow-sm flex justify-between items-center">
                          <div className="flex items-center gap-3">
                             <div className="h-2 w-2 rounded-full bg-green-500"></div>
                             <span className="font-medium text-sm">RTU-01 East</span>
                          </div>
                          <span className="text-sm text-gray-500">Eff: 98%</span>
                        </div>
                        {/* Row 2 - Alert */}
                        <div className="bg-white p-4 rounded-lg border-l-4 border-l-[#F59E0B] shadow-sm flex justify-between items-center">
                          <div className="flex items-center gap-3">
                             <div className="h-2 w-2 rounded-full bg-[#F59E0B]"></div>
                             <span className="font-medium text-sm">RTU-02 West</span>
                          </div>
                          <span className="text-xs font-bold text-[#F59E0B] bg-yellow-50 px-2 py-1 rounded">Check Damper</span>
                        </div>
                         {/* Row 3 */}
                         <div className="bg-white p-4 rounded-lg border border-gray-100 shadow-sm flex justify-between items-center">
                          <div className="flex items-center gap-3">
                             <div className="h-2 w-2 rounded-full bg-green-500"></div>
                             <span className="font-medium text-sm">RTU-03 Lobby</span>
                          </div>
                          <span className="text-sm text-gray-500">Eff: 99%</span>
                        </div>
                      </div>
                   </div>
                 </div>
               </div>
            </div>

            {/* Right: Content */}
            <div className="lg:col-span-5 space-y-8">
              <h2 className="text-3xl font-bold text-gray-900">Real-time diagnosis without the site visit.</h2>
              <p className="text-gray-600 text-lg">
                Our algorithm constantly compares outdoor air enthalpy, return air temperature, and commanded damper position to detect physical discrepancies.
              </p>
              
              <ul className="space-y-4">
                {[
                  "Instant alert when damper position != command",
                  "Prioritized queue based on calculated energy cost",
                  "Historical trend logs for warranty claims"
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle className="h-6 w-6 text-[#0056D2] shrink-0" />
                    <span className="text-gray-700 font-medium">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ROI / CTA Section */}
      <section id="roi" className="py-20 bg-[#0056D2]">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            A single stuck economizer can cost $4,000/year.
          </h2>
          <p className="text-blue-100 text-xl mb-10">
            Stop the bleed. Connect your system today and get your first diagnostic report in under 24 hours.
          </p>
          
          <div className="bg-white rounded-2xl p-8 shadow-2xl mx-auto max-w-lg">
            <h3 className="text-gray-900 font-bold text-lg mb-4">Request Your Audit</h3>
            <form className="space-y-4">
              <div>
                <input 
                  type="email" 
                  placeholder="Enter your work email" 
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
                />
              </div>
              <button className="w-full py-3 rounded-lg bg-[#F59E0B] hover:bg-amber-600 text-white font-bold transition shadow-md">
                Get Started for Free
              </button>
            </form>
            <p className="text-xs text-gray-400 mt-4">
              Compatible with most BACnet/IP enabled BMS systems.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white py-12 border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="bg-[#0056D2] p-1.5 rounded-lg">
              <Wind className="h-5 w-5 text-white" />
            </div>
            <span className="font-bold text-lg text-gray-900">EcoDamper</span>
          </div>
          
          <div className="flex gap-8 text-sm text-gray-600">
            <a href="#" className="hover:text-[#0056D2]">Privacy</a>
            <a href="#" className="hover:text-[#0056D2]">Terms</a>
            <a href="#" className="hover:text-[#0056D2]">Support</a>
          </div>

          <div className="text-sm text-gray-400">
            © 2024 EcoDamper Analytics.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;