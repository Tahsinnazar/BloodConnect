import { useState } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Heart, UserPlus, MapPin, Handshake } from "lucide-react";
import BloodCompatibilityChart from "@/components/blood-compatibility-chart";

export default function Landing() {
  const [stats] = useState({
    activeDonors: "12,847",
    livesSaved: "38,291",
    activeRequests: "247"
  });

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-medical-red rounded-lg flex items-center justify-center">
                <Heart className="text-white" size={20} />
              </div>
              <span className="text-xl font-bold neutral-dark">LifeBridge</span>
            </div>
            
            <div className="flex items-center space-x-3">
              <Link href="/auth">
                <Button variant="outline" className="text-gray-600 hover:text-red-500 border-gray-300">
                  Log In
                </Button>
              </Link>
              <Link href="/auth">
                <Button className="bg-medical-red hover:bg-red-600 text-white">
                  Get Started
                </Button>
              </Link>
            </div>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-red-500 to-red-400 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <h1 className="text-4xl md:text-6xl font-bold leading-tight">
                Save Lives Through
                <span className="text-yellow-200"> Blood Donation</span>
              </h1>
              <p className="text-xl text-red-100 leading-relaxed">
                Connect blood donors with those in urgent need. LifeBridge makes finding compatible donors near you quick, safe, and reliable.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/auth">
                  <Button size="lg" className="bg-white text-red-500 hover:bg-gray-100 px-8 py-4">
                    <Heart className="mr-2" size={20} />
                    Become a Donor
                  </Button>
                </Link>
                <Link href="/auth">
                  <Button size="lg" variant="outline" className="border-2 border-white text-white hover:bg-white hover:text-red-500 px-8 py-4">
                    <MapPin className="mr-2" size={20} />
                    Find Blood
                  </Button>
                </Link>
              </div>
            </div>
            
            <div className="relative">
              <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 text-center">
                <div className="w-32 h-32 mx-auto mb-6 bg-white/20 rounded-full flex items-center justify-center">
                  <Heart className="text-white" size={60} />
                </div>
                <div className="space-y-4">
                  <div className="bg-white/20 rounded-lg p-4">
                    <div className="flex items-center justify-between text-sm">
                      <span>Active Donors</span>
                      <span className="font-semibold">{stats.activeDonors}</span>
                    </div>
                  </div>
                  <div className="bg-white/20 rounded-lg p-4">
                    <div className="flex items-center justify-between text-sm">
                      <span>Lives Saved</span>
                      <span className="font-semibold">{stats.livesSaved}</span>
                    </div>
                  </div>
                  <div className="bg-white/20 rounded-lg p-4">
                    <div className="flex items-center justify-between text-sm">
                      <span>Active Requests</span>
                      <span className="font-semibold">{stats.activeRequests}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-neutral-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold neutral-dark mb-4">How LifeBridge Works</h2>
            <p className="neutral-medium">Simple steps to save lives through blood donation</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-medical-red rounded-full flex items-center justify-center mx-auto mb-6">
                <UserPlus className="text-white" size={28} />
              </div>
              <h3 className="text-xl font-semibold neutral-dark mb-4">Register</h3>
              <p className="neutral-medium">Create your profile with blood type, location, and availability to become a verified donor.</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-medical-red rounded-full flex items-center justify-center mx-auto mb-6">
                <MapPin className="text-white" size={28} />
              </div>
              <h3 className="text-xl font-semibold neutral-dark mb-4">Find Matches</h3>
              <p className="neutral-medium">Get notified when someone near you needs your blood type or find donors instantly.</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-medical-red rounded-full flex items-center justify-center mx-auto mb-6">
                <Handshake className="text-white" size={28} />
              </div>
              <h3 className="text-xl font-semibold neutral-dark mb-4">Connect & Save</h3>
              <p className="neutral-medium">Connect directly with hospitals and donors to coordinate life-saving donations.</p>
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
      <section className="py-16 bg-gradient-to-br from-red-50 to-red-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold neutral-dark mb-4">Ready to Save Lives?</h2>
          <p className="text-xl neutral-medium mb-8">
            Join thousands of donors and seekers who trust LifeBridge to connect them when it matters most.
          </p>
          <Link href="/auth">
            <Button size="lg" className="bg-medical-red hover:bg-red-600 text-white px-8 py-4">
              Get Started Today
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-neutral-dark text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-medical-red rounded-lg flex items-center justify-center">
                  <Heart className="text-white" size={16} />
                </div>
                <span className="text-xl font-bold">LifeBridge</span>
              </div>
              <p className="text-gray-400">Connecting blood donors with those in need, saving lives through technology and compassion.</p>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4">For Donors</h3>
              <div className="space-y-2 text-gray-400">
                <div>Register as Donor</div>
                <div>Find Requests</div>
                <div>Donation History</div>
                <div>Eligibility Check</div>
              </div>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4">For Seekers</h3>
              <div className="space-y-2 text-gray-400">
                <div>Post Request</div>
                <div>Find Donors</div>
                <div>Track Requests</div>
                <div>Emergency Support</div>
              </div>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4">Support</h3>
              <div className="space-y-2 text-gray-400">
                <div>Help Center</div>
                <div>Contact Us</div>
                <div>Privacy Policy</div>
                <div>Terms of Service</div>
              </div>
            </div>
          </div>
          
          <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2025 LifeBridge. All rights reserved. Saving lives through technology.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
