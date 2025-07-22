import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Navbar from "@/components/navbar";
import { useAuth } from "@/App";
import { Link } from "wouter";
import { Heart, MapPin, Phone, Clock, Plus, Zap, Users, Award, TrendingUp, Activity, Bell, Calendar, Star, ArrowRight } from "lucide-react";
import { BloodRequest, Donation } from "@shared/schema";
import { URGENCY_LEVELS } from "@/lib/constants";

export default function Dashboard() {
  const { user } = useAuth();

  const { data: myDonations = [], isLoading: donationsLoading } = useQuery<Donation[]>({
    queryKey: ["/api/donations", { donorId: user?.id }],
    enabled: !!user?.id,
  });

  const { data: nearbyRequests = [], isLoading: requestsLoading } = useQuery<BloodRequest[]>({
    queryKey: ["/api/blood-requests"],
  });

  const { data: compatibleDonors = [] } = useQuery({
    queryKey: ["/api/donors/compatible", { bloodType: user?.bloodType, location: user?.location }],
    enabled: !!user?.bloodType && !!user?.location,
  });

  // Filter nearby requests for donor's blood type compatibility
  const relevantRequests = nearbyRequests.filter(request => {
    const compatibilityMap: { [key: string]: string[] } = {
      'A+': ['A+', 'AB+'],
      'A-': ['A+', 'A-', 'AB+', 'AB-'],
      'B+': ['B+', 'AB+'],
      'B-': ['B+', 'B-', 'AB+', 'AB-'],
      'AB+': ['AB+'],
      'AB-': ['AB+', 'AB-'],
      'O+': ['A+', 'B+', 'AB+', 'O+'],
      'O-': ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'],
    };
    
    const compatibleRecipients = compatibilityMap[user?.bloodType || ''] || [];
    return compatibleRecipients.includes(request.bloodType) && request.status === 'active';
  }).slice(0, 3);

  const canDonate = () => {
    if (!user?.lastDonation) return true;
    const lastDonation = new Date(user.lastDonation);
    const eightWeeksAgo = new Date();
    eightWeeksAgo.setDate(eightWeeksAgo.getDate() - 56); // 8 weeks = 56 days
    return lastDonation < eightWeeksAgo;
  };

  const nextDonationDate = () => {
    if (!user?.lastDonation) return null;
    const lastDonation = new Date(user.lastDonation);
    const nextDate = new Date(lastDonation);
    nextDate.setDate(nextDate.getDate() + 56); // 8 weeks = 56 days
    return nextDate;
  };

  const totalDonations = myDonations.filter(d => d.status === 'completed').length;
  const livesSaved = totalDonations * 3; // Assuming each donation saves ~3 lives

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-red-50/30">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Hero Section */}
        <div className="mb-12">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
                Welcome back, 
                <span className="text-gradient"> {user?.firstName}!</span>
              </h1>
              <p className="text-xl text-gray-600 mt-4">Your impact dashboard - tracking lives saved through donation</p>
            </div>
            <div className="hidden md:block">
              <Link href="/create-request">
                <Button size="lg" className="btn-primary px-8 py-4 rounded-xl text-lg">
                  <Plus className="mr-2" size={20} />
                  Create Request
                </Button>
              </Link>
            </div>
          </div>
          
          {/* Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
            <div className="card-modern p-6 text-center bg-gradient-to-br from-red-500 to-pink-500 text-white">
              <div className="text-3xl font-bold mb-2">{totalDonations}</div>
              <div className="text-red-100 text-sm">Total Donations</div>
            </div>
            <div className="card-modern p-6 text-center bg-gradient-to-br from-green-500 to-emerald-500 text-white">
              <div className="text-3xl font-bold mb-2">{livesSaved}</div>
              <div className="text-green-100 text-sm">Lives Saved</div>
            </div>
            <div className="card-modern p-6 text-center bg-gradient-to-br from-blue-500 to-indigo-500 text-white">
              <div className="text-3xl font-bold mb-2">{compatibleDonors.length}</div>
              <div className="text-blue-100 text-sm">Compatible Donors</div>
            </div>
            <div className="card-modern p-6 text-center bg-gradient-to-br from-purple-500 to-violet-500 text-white">
              <div className="text-3xl font-bold mb-2">{relevantRequests.length}</div>
              <div className="text-purple-100 text-sm">Active Matches</div>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column - Donor Status & Actions */}
          <div className="lg:col-span-2 space-y-8">
            {/* Donation Eligibility */}
            <div className="card-modern p-8">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">Donation Status</h2>
                <div className={`px-4 py-2 rounded-full text-sm font-semibold ${canDonate() 
                  ? 'bg-life-green-light text-life-green' 
                  : 'bg-urgent-orange-light text-urgent-orange'
                }`}>
                  {canDonate() ? 'Ready to Donate' : 'Waiting Period'}
                </div>
              </div>

              {canDonate() ? (
                <div className="space-y-6">
                  <div className="flex items-center space-x-4">
                    <div className="w-16 h-16 bg-life-green-light rounded-2xl flex items-center justify-center">
                      <Heart className="text-life-green" size={24} />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900">You're Eligible!</h3>
                      <p className="text-gray-600">Your donation could save up to 3 lives today</p>
                    </div>
                  </div>
                  
                  <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-2xl p-6">
                    <div className="flex items-center space-x-3 mb-4">
                      <Activity className="text-life-green" size={20} />
                      <span className="font-semibold text-gray-900">Ready for Impact</span>
                    </div>
                    <p className="text-gray-600 mb-6">
                      Find urgent blood requests in your area and make a direct impact on someone's life.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4">
                      <Link href="/requests">
                        <Button className="btn-primary px-6 py-3 rounded-xl">
                          <Heart className="mr-2" size={18} />
                          Find Urgent Requests
                        </Button>
                      </Link>
                      <Button variant="outline" className="border-2 border-gray-300 text-gray-700 hover:bg-gray-50 px-6 py-3 rounded-xl">
                        <MapPin className="mr-2" size={18} />
                        Nearby Centers
                      </Button>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="space-y-6">
                  <div className="flex items-center space-x-4">
                    <div className="w-16 h-16 bg-urgent-orange-light rounded-2xl flex items-center justify-center">
                      <Clock className="text-urgent-orange" size={24} />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900">Waiting Period Active</h3>
                      <p className="text-gray-600">You can donate again soon</p>
                    </div>
                  </div>
                  
                  <div className="bg-gradient-to-r from-orange-50 to-yellow-50 rounded-2xl p-6">
                    <div className="flex items-center space-x-3 mb-4">
                      <Calendar className="text-urgent-orange" size={20} />
                      <span className="font-semibold text-gray-900">Next Donation Date</span>
                    </div>
                    <div className="text-2xl font-bold text-urgent-orange mb-2">
                      {nextDonationDate()?.toLocaleDateString('en-US', { 
                        weekday: 'long', 
                        year: 'numeric', 
                        month: 'long', 
                        day: 'numeric' 
                      })}
                    </div>
                    <p className="text-gray-600 text-sm">
                      Standard waiting period: 56 days (8 weeks) between whole blood donations
                    </p>
                  </div>
                </div>
              )}
            </div>
            
            {/* Nearby Requests */}
            <div className="card-modern p-8">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900 flex items-center space-x-3">
                  <MapPin className="text-red-500" size={24} />
                  <span>Nearby Requests</span>
                </h2>
                <Link href="/requests">
                  <Button variant="outline" className="border-2 border-gray-300 text-gray-700 hover:bg-gray-50 px-4 py-2 rounded-xl">
                    View All
                    <ArrowRight className="ml-2" size={16} />
                  </Button>
                </Link>
              </div>

              {requestsLoading ? (
                <div className="space-y-4">
                  {[1, 2, 3].map(i => (
                    <div key={i} className="animate-pulse bg-gray-200 rounded-2xl h-20" />
                  ))}
                </div>
              ) : relevantRequests.length === 0 ? (
                <div className="text-center py-12">
                  <div className="w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <MapPin className="text-gray-400" size={24} />
                  </div>
                  <p className="text-gray-600 text-lg">No matching requests in your area</p>
                  <p className="text-gray-400 text-sm mt-2">Check back later for new requests</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {relevantRequests.map((request) => {
                    const urgencyLevel = URGENCY_LEVELS.find(level => level.value === request.urgency);
                    return (
                      <div key={request.id} className="bg-gradient-to-r from-gray-50 to-white rounded-2xl p-6 border border-gray-200 hover:shadow-md transition-all">
                        <div className="flex justify-between items-start mb-4">
                          <div className="flex items-center space-x-3">
                            <div className="w-12 h-12 bg-gradient-primary rounded-xl flex items-center justify-center text-white font-bold">
                              {request.bloodType}
                            </div>
                            <div>
                              <h3 className="font-bold text-gray-900">{request.bloodType} Blood Needed</h3>
                              <p className="text-gray-600 text-sm">{request.quantity} bag{request.quantity !== 1 ? 's' : ''} required</p>
                            </div>
                          </div>
                          {urgencyLevel && (
                            <Badge className={`${urgencyLevel.color} px-3 py-1 rounded-full text-xs font-semibold`}>
                              {urgencyLevel.label}
                            </Badge>
                          )}
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-2 text-gray-600">
                            <MapPin size={16} />
                            <span>{request.hospital}</span>
                          </div>
                          <Button className="btn-primary px-6 py-2 rounded-xl">
                            I Can Help
                          </Button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          {/* Right Column - Profile & Actions */}
          <div className="space-y-8">
            {/* Profile Card */}
            <div className="card-modern p-8">
              <div className="text-center mb-6">
                <div className="w-24 h-24 bg-gradient-primary rounded-3xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                  <div className="text-2xl font-bold text-white">{user?.bloodType}</div>
                </div>
                <h3 className="text-xl font-bold text-gray-900">{user?.firstName} {user?.lastName}</h3>
                <p className="text-gray-600">{user?.location}</p>
              </div>
              
              <div className="space-y-4">
                <div className="bg-gradient-to-r from-red-50 to-pink-50 rounded-2xl p-4">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-gray-900">Donor Level</span>
                    <div className="flex items-center space-x-1">
                      <Star className="text-yellow-500" size={16} />
                      <span className="font-bold text-gray-900">
                        {totalDonations < 5 ? 'Bronze' : totalDonations < 15 ? 'Silver' : 'Gold'}
                      </span>
                    </div>
                  </div>
                </div>
                
                <div className="space-y-3">
                  <Link href="/create-request">
                    <Button className="w-full btn-primary px-4 py-3 rounded-xl text-lg">
                      <Plus className="mr-2" size={18} />
                      Create Request
                    </Button>
                  </Link>
                  
                  <Link href="/requests">
                    <Button variant="outline" className="w-full border-2 border-gray-300 text-gray-700 hover:bg-gray-50 px-4 py-3 rounded-xl">
                      <MapPin className="mr-2" size={18} />
                      Browse Requests
                    </Button>
                  </Link>
                </div>
              </div>
            </div>

            {/* Emergency Contacts */}
            <div className="card-modern p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center space-x-2">
                <Phone className="text-red-500" size={20} />
                <span>Emergency Contacts</span>
              </h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-red-50 rounded-xl">
                  <span className="font-medium text-red-700">Emergency</span>
                  <span className="font-bold text-red-600">911</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-blue-50 rounded-xl">
                  <span className="font-medium text-blue-700">Red Cross</span>
                  <span className="font-bold text-blue-600">1-800-RED-CROSS</span>
                </div>
              </div>
            </div>

            {/* Achievement Badge */}
            {totalDonations > 0 && (
              <div className="card-modern p-6 bg-gradient-to-br from-yellow-50 to-orange-50">
                <div className="text-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <Award className="text-white" size={24} />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">Life Saver!</h3>
                  <p className="text-gray-600 text-sm">
                    You've saved {livesSaved} lives through your {totalDonations} donations
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Recent Donations */}
        {myDonations.length > 0 && (
          <div className="card-modern p-8 mt-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Recent Donations</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {myDonations.slice(0, 6).map((donation) => (
                <div key={donation.id} className="bg-gradient-to-r from-gray-50 to-white rounded-2xl p-4 border border-gray-200">
                  <div className="flex items-center justify-between mb-3">
                    <div className="w-10 h-10 bg-gradient-primary rounded-xl flex items-center justify-center text-white font-bold text-sm">
                      {donation.bloodType}
                    </div>
                    <Badge className={donation.status === 'completed' 
                      ? 'bg-life-green-light text-life-green' 
                      : 'bg-sky-blue-light text-sky-blue'
                    }>
                      {donation.status}
                    </Badge>
                  </div>
                  <div className="space-y-2">
                    <p className="font-medium text-gray-900">{donation.hospital}</p>
                    <p className="text-gray-600 text-sm flex items-center">
                      <Clock size={14} className="mr-1" />
                      {new Date(donation.donationDate).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
