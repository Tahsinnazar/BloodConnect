import { useState } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Heart, UserPlus, MapPin, Handshake, Shield, Clock, Users, Award, ArrowRight, Zap, Globe, Star } from "lucide-react";
import BloodCompatibilityChart from "@/components/blood-compatibility-chart";

export default function Landing() {
  const [stats] = useState({
    activeDonors: "12,847",
    livesSaved: "38,291",
    activeRequests: "247"
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-red-50/30">
      {/* Header */}
      <header className="glass-effect border-b border-white/20 sticky top-0 z-50">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-gradient-primary rounded-2xl flex items-center justify-center shadow-lg">
                <Heart className="text-white" size={24} />
              </div>
              <span className="text-2xl font-bold text-gradient">PulseBridge</span>
            </div>
            
            <div className="flex items-center space-x-4">
              <Link href="/auth">
                <Button variant="ghost" className="text-gray-700 hover:text-red-500 font-medium">
                  Sign In
                </Button>
              </Link>
              <Link href="/auth">
                <Button className="btn-primary px-6 py-3 rounded-xl">
                  Join Now
                  <ArrowRight className="ml-2" size={16} />
                </Button>
              </Link>
            </div>
          </div>
        </nav>
      </header>
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-secondary opacity-10"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 relative">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-10">
              <div className="space-y-6">
                <div className="flex items-center space-x-2 text-red-500 font-medium">
                  <Zap size={20} />
                  <span>Instant Blood Matching</span>
                </div>
                <h1 className="text-5xl md:text-7xl font-extrabold leading-tight">
                  <span className="text-gray-900">Save Lives</span>
                  <br />
                  <span className="text-gradient">Every Drop</span>
                  <br />
                  <span className="text-gray-900">Matters</span>
                </h1>
                <p className="text-xl text-gray-600 leading-relaxed max-w-lg">
                  Connect with compatible blood donors instantly. Our AI-powered platform makes blood donation faster, safer, and more reliable than ever before.
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/auth">
                  <Button size="lg" className="btn-primary px-8 py-4 rounded-xl text-lg">
                    <Heart className="mr-2" size={20} />
                    Become a Hero
                  </Button>
                </Link>
                <Link href="/auth">
                  <Button size="lg" variant="outline" className="border-2 border-gray-300 text-gray-700 hover:bg-gray-50 px-8 py-4 rounded-xl text-lg">
                    <MapPin className="mr-2" size={20} />
                    Find Donors
                  </Button>
                </Link>
              </div>
              
              <div className="flex items-center space-x-8 pt-6">
                <div className="flex items-center space-x-2">
                  <div className="flex -space-x-2">
                    <div className="w-10 h-10 bg-gradient-primary rounded-full border-2 border-white"></div>
                    <div className="w-10 h-10 bg-life-green rounded-full border-2 border-white"></div>
                    <div className="w-10 h-10 bg-urgent-orange rounded-full border-2 border-white"></div>
                  </div>
                  <span className="text-sm font-medium text-gray-600">12,847+ Active Donors</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Star className="text-yellow-500" size={16} />
                  <span className="text-sm font-medium text-gray-600">4.9/5 Rating</span>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <div className="relative z-10">
                <div className="card-modern p-8 text-center bg-gradient-to-br from-white to-gray-50">
                  <div className="w-40 h-40 mx-auto mb-8 bg-gradient-primary rounded-3xl flex items-center justify-center shadow-xl">
                    <Heart className="text-white" size={80} />
                  </div>
                  <div className="grid grid-cols-2 gap-6">
                    <div className="bg-life-green-light rounded-2xl p-6">
                      <div className="text-3xl font-bold text-life-green mb-2">{stats.activeDonors}</div>
                      <div className="text-sm font-medium text-gray-600">Active Donors</div>
                    </div>
                    <div className="bg-blood-red-light rounded-2xl p-6">
                      <div className="text-3xl font-bold text-blood-red mb-2">{stats.livesSaved}</div>
                      <div className="text-sm font-medium text-gray-600">Lives Saved</div>
                    </div>
                    <div className="bg-urgent-orange-light rounded-2xl p-6">
                      <div className="text-3xl font-bold text-urgent-orange mb-2">{stats.activeRequests}</div>
                      <div className="text-sm font-medium text-gray-600">Active Requests</div>
                    </div>
                    <div className="bg-sky-blue-light rounded-2xl p-6">
                      <div className="text-3xl font-bold text-sky-blue mb-2">24/7</div>
                      <div className="text-sm font-medium text-gray-600">Support</div>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Decorative elements */}
              <div className="absolute top-10 -right-10 w-20 h-20 bg-gradient-primary rounded-full opacity-20"></div>
              <div className="absolute bottom-10 -left-10 w-16 h-16 bg-life-green rounded-full opacity-20"></div>
            </div>
          </div>
        </div>
      </section>
      {/* Features Section */}
      <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center space-x-2 text-red-500 font-medium mb-4">
              <Globe size={20} />
              <span>How It Works</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Three Simple Steps to
              <span className="text-gradient"> Save Lives</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our advanced platform connects blood donors with those in need through intelligent matching and real-time coordination.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <div className="relative group">
              <div className="card-modern p-8 text-center hover:shadow-xl transition-all duration-300 group-hover:-translate-y-2">
                <div className="w-20 h-20 bg-gradient-primary rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-lg">
                  <UserPlus className="text-white" size={32} />
                </div>
                <div className="absolute -top-4 -right-4 w-12 h-12 rounded-full flex items-center justify-center text-white font-bold bg-[#c00d37]">
                  1
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Register Instantly</h3>
                <p className="text-gray-600 leading-relaxed">
                  Create your verified donor profile in under 2 minutes. Add your blood type, location, and availability preferences.
                </p>
              </div>
            </div>
            
            <div className="relative group">
              <div className="card-modern p-8 text-center hover:shadow-xl transition-all duration-300 group-hover:-translate-y-2">
                <div className="w-20 h-20 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-lg bg-[#3b3b3b]">
                  <Zap className="text-white" size={32} />
                </div>
                <div className="absolute -top-4 -right-4 w-12 h-12 rounded-full flex items-center justify-center text-white font-bold bg-[#b50d34]">
                  2
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Smart Matching</h3>
                <p className="text-gray-600 leading-relaxed">
                  Our AI instantly matches you with compatible donors or recipients based on blood type, location, and urgency.
                </p>
              </div>
            </div>
            
            <div className="relative group">
              <div className="card-modern p-8 text-center hover:shadow-xl transition-all duration-300 group-hover:-translate-y-2">
                <div className="w-20 h-20 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-lg bg-[#065210]">
                  <Heart className="text-white" size={32} />
                </div>
                <div className="absolute -top-4 -right-4 w-12 h-12 rounded-full flex items-center justify-center text-white font-bold bg-[#c00d37]">
                  3
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Save Lives</h3>
                <p className="text-gray-600 leading-relaxed">
                  Connect directly with hospitals and coordinate donations through our secure platform. Every donation saves up to 3 lives.
                </p>
              </div>
            </div>
          </div>

          {/* Trust Indicators */}
          <div className="grid md:grid-cols-4 gap-8 pt-16 border-t">
            <div className="text-center">
              <div className="w-16 h-16 bg-life-green-light rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Shield className="text-life-green" size={24} />
              </div>
              <h4 className="font-bold text-gray-900 mb-2">100% Secure</h4>
              <p className="text-gray-600 text-sm">Medical-grade encryption protects your data</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-urgent-orange-light rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Clock className="text-urgent-orange" size={24} />
              </div>
              <h4 className="font-bold text-gray-900 mb-2">Real-time</h4>
              <p className="text-gray-600 text-sm">Instant notifications for urgent requests</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-sky-blue-light rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Users className="text-sky-blue" size={24} />
              </div>
              <h4 className="font-bold text-gray-900 mb-2">Community</h4>
              <p className="text-gray-600 text-sm">Join thousands of verified donors</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-blood-red-light rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Award className="text-blood-red" size={24} />
              </div>
              <h4 className="font-bold text-gray-900 mb-2">Certified</h4>
              <p className="text-gray-600 text-sm">WHO guidelines compliant platform</p>
            </div>
          </div>
        </div>
      </section>
      {/* Blood Compatibility Chart */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <BloodCompatibilityChart />
        </div>
      </section>
      {/* Call to Action */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-primary"></div>
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to Be a
            <span className="text-yellow-300"> Life Saver?</span>
          </h2>
          <p className="text-xl text-red-100 mb-8 max-w-2xl mx-auto leading-relaxed">
            Join over 12,847 verified donors who've already saved 38,291 lives. Your donation could be someone's second chance at life.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/auth">
              <Button size="lg" className="bg-white text-red-500 hover:bg-gray-100 px-8 py-4 rounded-xl text-lg font-semibold">
                <Heart className="mr-2" size={20} />
                Start Saving Lives
              </Button>
            </Link>
            <Link href="/auth">
              <Button size="lg" variant="outline" className="border-2 border-white text-white hover:bg-white hover:text-red-500 px-8 py-4 rounded-xl text-lg font-semibold">
                Learn More
                <ArrowRight className="ml-2" size={20} />
              </Button>
            </Link>
          </div>
          
          <div className="mt-12 grid grid-cols-3 gap-8 max-w-2xl mx-auto">
            <div className="text-center">
              <div className="text-3xl font-bold text-white mb-2">2min</div>
              <div className="text-red-100 text-sm">Registration Time</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-white mb-2">24/7</div>
              <div className="text-red-100 text-sm">Support Available</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-white mb-2">100%</div>
              <div className="text-red-100 text-sm">Free to Use</div>
            </div>
          </div>
        </div>
        
        {/* Decorative elements */}
        <div className="absolute top-10 left-10 w-32 h-32 bg-white/10 rounded-full"></div>
        <div className="absolute bottom-10 right-10 w-24 h-24 bg-white/10 rounded-full"></div>
        <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-white/5 rounded-full"></div>
      </section>
      {/* Footer */}
      <footer className="bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid md:grid-cols-4 gap-12">
            <div className="space-y-6">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-gradient-primary rounded-2xl flex items-center justify-center ml-[3px] mr-[3px] mt-[4px] mb-[4px] pl-[15px] pr-[15px] pt-[16px] pb-[16px]">
                  <Heart className="text-white" size={20} />
                </div>
                <span className="text-2xl font-bold text-gradient">BloodConnection</span>
              </div>
              <p className="text-gray-300 leading-relaxed">
                Connecting blood donors with those in need through intelligent matching and real-time coordination. Every donation saves lives.
              </p>
              <div className="flex space-x-4">
                <div className="w-10 h-10 bg-gray-800 rounded-xl flex items-center justify-center hover:bg-gradient-primary transition-all cursor-pointer">
                  <Heart size={18} />
                </div>
                <div className="w-10 h-10 bg-gray-800 rounded-xl flex items-center justify-center hover:bg-gradient-primary transition-all cursor-pointer">
                  <Users size={18} />
                </div>
                <div className="w-10 h-10 bg-gray-800 rounded-xl flex items-center justify-center hover:bg-gradient-primary transition-all cursor-pointer">
                  <Globe size={18} />
                </div>
              </div>
            </div>
            
            <div>
              <h3 className="text-lg font-bold mb-6">For Donors</h3>
              <div className="space-y-4">
                <a href="#" className="block text-gray-300 hover:text-red-400 transition-colors">Register as Donor</a>
                <a href="#" className="block text-gray-300 hover:text-red-400 transition-colors">Find Urgent Requests</a>
                <a href="#" className="block text-gray-300 hover:text-red-400 transition-colors">Donation History</a>
                <a href="#" className="block text-gray-300 hover:text-red-400 transition-colors">Eligibility Checker</a>
              </div>
            </div>
            
            <div>
              <h3 className="text-lg font-bold mb-6">For Patients</h3>
              <div className="space-y-4">
                <a href="#" className="block text-gray-300 hover:text-red-400 transition-colors">Post Blood Request</a>
                <a href="#" className="block text-gray-300 hover:text-red-400 transition-colors">Find Compatible Donors</a>
                <a href="#" className="block text-gray-300 hover:text-red-400 transition-colors">Track Your Request</a>
                <a href="#" className="block text-gray-300 hover:text-red-400 transition-colors">Emergency Support</a>
              </div>
            </div>
            
            <div>
              <h3 className="text-lg font-bold mb-6">Resources</h3>
              <div className="space-y-4">
                <a href="#" className="block text-gray-300 hover:text-red-400 transition-colors">Blood Compatibility Guide</a>
                <a href="#" className="block text-gray-300 hover:text-red-400 transition-colors">Donation FAQ</a>
                <a href="#" className="block text-gray-300 hover:text-red-400 transition-colors">Safety Guidelines</a>
                <a href="#" className="block text-gray-300 hover:text-red-400 transition-colors">Contact Support</a>
              </div>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-12 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center">
              <div className="text-gray-400 mb-4 md:mb-0">
                <p>&copy; 2025 BloodConnect. All rights reserved. Saving lives through technology.</p>
              </div>
              <div className="flex items-center space-x-6 text-gray-400">
                <a href="#" className="hover:text-red-400 transition-colors">Privacy Policy</a>
                <a href="#" className="hover:text-red-400 transition-colors">Terms of Service</a>
                <a href="#" className="hover:text-red-400 transition-colors">Cookie Policy</a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
