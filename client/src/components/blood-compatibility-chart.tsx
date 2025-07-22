
import { BLOOD_TYPES } from "@/lib/constants";
import { getCompatibleRecipients, UNIVERSAL_DONOR, UNIVERSAL_RECIPIENT } from "@/lib/blood-compatibility";

export default function BloodCompatibilityChart() {
  return (
    <div className="card-modern p-8">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-3">Blood Type Compatibility</h2>
        <p className="text-lg text-gray-600">Understanding donation compatibility and saving lives</p>
      </div>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-6 mb-8">
          {BLOOD_TYPES.map((bloodType) => {
            const compatibleRecipients = getCompatibleRecipients(bloodType);
            const isUniversalDonor = bloodType === UNIVERSAL_DONOR;
            const isUniversalRecipient = bloodType === UNIVERSAL_RECIPIENT;
            
            return (
              <div key={bloodType} className="group relative">
                {/* Blood Type Circle */}
                <div className="relative mb-4">
                  <div className={`w-20 h-20 rounded-3xl flex items-center justify-center mx-auto font-bold text-xl text-white shadow-lg transform transition-all duration-300 group-hover:scale-110 group-hover:shadow-2xl ${
                    isUniversalDonor 
                      ? 'bg-gradient-to-br from-emerald-500 to-emerald-600' 
                      : isUniversalRecipient 
                      ? 'bg-gradient-to-br from-blue-500 to-blue-600' 
                      : 'bg-gradient-to-br from-red-500 to-red-600'
                  }`}>
                    {bloodType}
                  </div>
                  
                  {/* Special Badge */}
                  {(isUniversalDonor || isUniversalRecipient) && (
                    <div className={`absolute -top-2 -right-2 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold text-white shadow-md ${
                      isUniversalDonor ? 'bg-emerald-500' : 'bg-blue-500'
                    }`}>
                      ★
                    </div>
                  )}
                </div>

                {/* Information Card */}
                <div className="bg-gradient-to-br from-white to-gray-50 rounded-2xl p-4 shadow-sm border border-gray-100 transition-all duration-300 group-hover:shadow-md">
                  {/* Special Status */}
                  {isUniversalDonor && (
                    <div className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold text-emerald-700 bg-emerald-100 mb-3">
                      <div className="w-2 h-2 bg-emerald-500 rounded-full mr-2"></div>
                      Universal Donor
                    </div>
                  )}
                  {isUniversalRecipient && (
                    <div className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold text-blue-700 bg-blue-100 mb-3">
                      <div className="w-2 h-2 bg-blue-500 rounded-full mr-2"></div>
                      Universal Recipient
                    </div>
                  )}
                  
                  {/* Donation Info */}
                  <div className="space-y-2">
                    <div className="text-xs font-medium text-gray-600 uppercase tracking-wide">Can donate to:</div>
                    <div className="text-sm leading-tight">
                      {isUniversalDonor ? (
                        <span className="font-semibold text-emerald-600">All blood types</span>
                      ) : (
                        <div className="flex flex-wrap gap-1">
                          {compatibleRecipients.map((type) => (
                            <span 
                              key={type}
                              className="inline-flex items-center px-2 py-1 rounded-lg text-xs font-medium bg-red-100 text-red-700"
                            >
                              {type}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        
        <div className="text-center bg-gradient-to-r from-blue-50 to-red-50 rounded-2xl p-6">
          <p className="text-lg font-semibold text-gray-800 mb-2">
            💡 Know Your Blood Type, Save Lives
          </p>
          <p className="text-gray-600">
            Contact your doctor or visit a donation center for blood type testing
          </p>
        </div>
    </div>
  );
}
