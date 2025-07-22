import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BLOOD_TYPES } from "@/lib/constants";
import { getCompatibleRecipients, UNIVERSAL_DONOR, UNIVERSAL_RECIPIENT } from "@/lib/blood-compatibility";

export default function BloodCompatibilityChart() {
  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="text-center">Blood Type Compatibility Chart</CardTitle>
        <p className="text-center neutral-medium">Understanding who can donate to whom</p>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4 mb-8">
          {BLOOD_TYPES.map((bloodType) => {
            const compatibleRecipients = getCompatibleRecipients(bloodType);
            const isUniversalDonor = bloodType === UNIVERSAL_DONOR;
            const isUniversalRecipient = bloodType === UNIVERSAL_RECIPIENT;
            
            return (
              <div key={bloodType} className="text-center">
                <div className={`w-16 h-16 ${bloodType.includes('+') ? 'bg-medical-red' : 'bg-coral'} text-white rounded-xl flex items-center justify-center mx-auto mb-2 font-bold text-lg`}>
                  {bloodType}
                </div>
                <div className="text-xs neutral-medium">
                  {isUniversalDonor && <div className="font-semibold text-green-600 mb-1">Universal Donor</div>}
                  {isUniversalRecipient && <div className="font-semibold text-blue-600 mb-1">Universal Recipient</div>}
                  <div>Can donate to:</div>
                  <div className="font-medium">
                    {isUniversalDonor ? 'All blood types' : compatibleRecipients.join(', ')}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        
        <div className="text-center">
          <p className="text-sm neutral-medium">
            Know your blood type and help save lives. Contact your doctor or visit a donation center for testing.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
