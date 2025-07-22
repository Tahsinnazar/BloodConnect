import { BloodRequest } from "@shared/schema";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MapPin, Clock, Phone, User } from "lucide-react";
import { URGENCY_LEVELS } from "@/lib/constants";
import { format } from "date-fns";

interface BloodRequestCardProps {
  request: BloodRequest;
  onRespond?: (requestId: number) => void;
  showActions?: boolean;
}

export default function BloodRequestCard({ 
  request, 
  onRespond, 
  showActions = true 
}: BloodRequestCardProps) {
  const urgencyLevel = URGENCY_LEVELS.find(level => level.value === request.urgency);
  
  const handleRespond = () => {
    if (onRespond) {
      onRespond(request.id);
    }
  };

  return (
    <Card className="hover:shadow-md transition-shadow duration-200">
      <CardContent className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
              <User className="text-red-600" size={20} />
            </div>
            <div>
              <h3 className="font-semibold neutral-dark">{request.patientName}</h3>
              <p className="text-sm neutral-medium">
                {format(new Date(request.createdAt!), 'PPpp')}
              </p>
            </div>
          </div>
          {urgencyLevel && (
            <Badge className={urgencyLevel.color}>
              {urgencyLevel.label.toUpperCase()}
            </Badge>
          )}
        </div>
        
        <div className="space-y-3 mb-6">
          <div className="flex items-center justify-between">
            <span className="text-sm neutral-medium">Blood Type Needed</span>
            <span className="font-semibold text-red-600 text-lg">{request.bloodType}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm neutral-medium">Quantity</span>
            <span className="font-semibold">{request.quantity} bag{request.quantity !== 1 ? 's' : ''}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm neutral-medium flex items-center gap-1">
              <MapPin size={14} />
              Location
            </span>
            <span className="font-semibold">{request.hospital}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm neutral-medium flex items-center gap-1">
              <Clock size={14} />
              Required By
            </span>
            <span className="font-semibold warning-amber">
              {format(new Date(request.requiredBy), 'PPpp')}
            </span>
          </div>
          {request.contactPhone && (
            <div className="flex items-center justify-between">
              <span className="text-sm neutral-medium flex items-center gap-1">
                <Phone size={14} />
                Contact
              </span>
              <span className="font-semibold">{request.contactPhone}</span>
            </div>
          )}
        </div>

        {request.description && (
          <div className="mb-4">
            <p className="text-sm neutral-medium">{request.description}</p>
          </div>
        )}

        {showActions && request.status === 'active' && (
          <Button 
            onClick={handleRespond}
            className="w-full bg-medical-red hover:bg-red-600 text-white"
          >
            I Can Help
          </Button>
        )}
      </CardContent>
    </Card>
  );
}
