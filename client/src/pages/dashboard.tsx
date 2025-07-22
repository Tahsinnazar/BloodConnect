import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Navbar from "@/components/navbar";
import { useAuth } from "@/App";
import { Link } from "wouter";
import { Heart, MapPin, Phone, Clock, Plus } from "lucide-react";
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
    eightWeeksAgo.setWeeks(eightWeeksAgo.getWeek() - 8);
    return lastDonation < eightWeeksAgo;
  };

  const nextDonationDate = () => {
    if (!user?.lastDonation) return null;
    const lastDonation = new Date(user.lastDonation);
    const nextDate = new Date(lastDonation);
    nextDate.setWeeks(nextDate.getWeek() + 8);
    return nextDate;
  };

  const totalDonations = myDonations.filter(d => d.status === 'completed').length;
  const livesSaved = totalDonations * 3; // Assuming each donation saves ~3 lives

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold neutral-dark">Welcome back, {user?.firstName}!</h1>
          <p className="neutral-medium mt-2">Your personal dashboard for managing donations and requests</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Donor Status */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Heart className="text-red-500" size={20} />
                Donor Status
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className={`border rounded-lg p-4 ${canDonate() ? 'bg-green-50 border-green-200' : 'bg-yellow-50 border-yellow-200'}`}>
                <div className="flex items-center justify-between">
                  <span className={`text-sm font-medium ${canDonate() ? 'text-green-700' : 'text-yellow-700'}`}>
                    {canDonate() ? 'Eligible to Donate' : 'Not Eligible Yet'}
                  </span>
                  <Heart className={canDonate() ? 'text-green-500' : 'text-yellow-500'} size={16} />
                </div>
                {!canDonate() && nextDonationDate() && (
                  <p className="text-xs text-yellow-600 mt-1">
                    Next donation available: {nextDonationDate()?.toLocaleDateString()}
                  </p>
                )}
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-red-500">{totalDonations}</div>
                  <div className="text-xs neutral-medium">Total Donations</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-red-500">{livesSaved}</div>
                  <div className="text-xs neutral-medium">Lives Saved</div>
                </div>
              </div>

              <div className="space-y-2">
                <h4 className="font-medium neutral-dark">Your Blood Type</h4>
                <div className="text-center">
                  <div className="w-16 h-16 bg-red-500 text-white rounded-xl flex items-center justify-center mx-auto font-bold text-lg">
                    {user?.bloodType}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Nearby Requests */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span className="flex items-center gap-2">
                  <MapPin className="text-red-500" size={20} />
                  Nearby Requests
                </span>
                <Link href="/requests">
                  <Button variant="outline" size="sm">View All</Button>
                </Link>
              </CardTitle>
            </CardHeader>
            <CardContent>
              {requestsLoading ? (
                <div className="space-y-2">
                  {[1, 2, 3].map(i => (
                    <div key={i} className="animate-pulse bg-gray-200 rounded h-16" />
                  ))}
                </div>
              ) : relevantRequests.length === 0 ? (
                <p className="text-center neutral-medium py-4">No matching requests in your area</p>
              ) : (
                <div className="space-y-3">
                  {relevantRequests.map((request) => {
                    const urgencyLevel = URGENCY_LEVELS.find(level => level.value === request.urgency);
                    return (
                      <div key={request.id} className="border border-gray-200 rounded-lg p-3">
                        <div className="flex justify-between items-start mb-2">
                          <span className="font-medium neutral-dark">{request.bloodType} needed</span>
                          {urgencyLevel && (
                            <Badge className={urgencyLevel.color} variant="secondary">
                              {urgencyLevel.label}
                            </Badge>
                          )}
                        </div>
                        <div className="text-sm neutral-medium space-y-1">
                          <div className="flex items-center gap-1">
                            <MapPin size={12} />
                            {request.hospital}
                          </div>
                          <div>{request.quantity} bag{request.quantity !== 1 ? 's' : ''} needed</div>
                        </div>
                        <Button size="sm" className="w-full mt-2 bg-red-500 hover:bg-red-600 text-white">
                          I Can Help
                        </Button>
                      </div>
                    );
                  })}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Plus className="text-red-500" size={20} />
                Quick Actions
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Link href="/create-request">
                <Button className="w-full bg-red-500 hover:bg-red-600 text-white">
                  Create Blood Request
                </Button>
              </Link>
              
              <Link href="/requests">
                <Button variant="outline" className="w-full">
                  Browse All Requests
                </Button>
              </Link>

              <div className="pt-4 border-t">
                <h4 className="font-medium neutral-dark mb-3">Emergency Contacts</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2">
                    <Phone size={14} className="text-red-500" />
                    <span>Emergency: 911</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone size={14} className="text-red-500" />
                    <span>Red Cross: 1-800-RED-CROSS</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Recent Donations */}
        {myDonations.length > 0 && (
          <Card className="mt-8">
            <CardHeader>
              <CardTitle>Recent Donations</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {myDonations.slice(0, 5).map((donation) => (
                  <div key={donation.id} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                    <div>
                      <div className="font-medium neutral-dark">
                        {donation.bloodType} donation at {donation.hospital}
                      </div>
                      <div className="text-sm neutral-medium flex items-center gap-1">
                        <Clock size={12} />
                        {new Date(donation.donationDate).toLocaleDateString()}
                      </div>
                    </div>
                    <Badge className={donation.status === 'completed' ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'}>
                      {donation.status}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
