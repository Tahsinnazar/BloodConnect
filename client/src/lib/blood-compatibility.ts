export const BLOOD_COMPATIBILITY: { [key: string]: string[] } = {
  'A+': ['A+', 'AB+'],
  'A-': ['A+', 'A-', 'AB+', 'AB-'],
  'B+': ['B+', 'AB+'],
  'B-': ['B+', 'B-', 'AB+', 'AB-'],
  'AB+': ['AB+'],
  'AB-': ['AB+', 'AB-'],
  'O+': ['A+', 'B+', 'AB+', 'O+'],
  'O-': ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'],
};

export const UNIVERSAL_DONOR = 'O-';
export const UNIVERSAL_RECIPIENT = 'AB+';

export function getCompatibleRecipients(donorBloodType: string): string[] {
  return BLOOD_COMPATIBILITY[donorBloodType] || [];
}

export function canDonateTo(donorBloodType: string, recipientBloodType: string): boolean {
  const compatibleRecipients = getCompatibleRecipients(donorBloodType);
  return compatibleRecipients.includes(recipientBloodType);
}

export function getCompatibleDonors(recipientBloodType: string): string[] {
  return Object.keys(BLOOD_COMPATIBILITY).filter(donorType =>
    BLOOD_COMPATIBILITY[donorType].includes(recipientBloodType)
  );
}
