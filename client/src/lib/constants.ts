export const BLOOD_TYPES = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'] as const;

export const URGENCY_LEVELS = [
  { value: 'URGENT', label: 'Urgent', color: 'bg-red-100 text-red-800' },
  { value: 'HIGH', label: 'High', color: 'bg-orange-100 text-orange-800' },
  { value: 'MEDIUM', label: 'Medium', color: 'bg-yellow-100 text-yellow-800' },
  { value: 'LOW', label: 'Low', color: 'bg-green-100 text-green-800' },
] as const;

export const REQUEST_STATUS = [
  { value: 'active', label: 'Active', color: 'bg-blue-100 text-blue-800' },
  { value: 'fulfilled', label: 'Fulfilled', color: 'bg-green-100 text-green-800' },
  { value: 'expired', label: 'Expired', color: 'bg-gray-100 text-gray-800' },
] as const;
