export const UserStatus = {
  INACTIVE: 'INACTIVE',
  ACTIVE: 'ACTIVE',
  BLOCKED: 'BLOCKED',
} as const;
export type UserStatus = (typeof UserStatus)[keyof typeof UserStatus];

export const VerificationTokenPurpose = {
  EMAIL_VERIFY: 'EMAIL_VERIFY',
  PASSWORD_RESET: 'PASSWORD_RESET',
} as const;
export type VerificationTokenPurpose =
  (typeof VerificationTokenPurpose)[keyof typeof VerificationTokenPurpose];

export const DistributeAidFormStatus = {
  SCHEDULED: 'SCHEDULED',
  DONE: 'DONE',
  CANCELED: 'CANCELED',
} as const;
export type DistributeAidFormStatus =
  (typeof DistributeAidFormStatus)[keyof typeof DistributeAidFormStatus];

export const PlaceType = {
  SHELTER: 'SHELTER',
  MEDICAL: 'MEDICAL',
  WATER_POINT: 'WATER_POINT',
  FOOD_SUPPORT_CENTER: 'FOOD_SUPPORT_CENTER',
} as const;
export type PlaceType = (typeof PlaceType)[keyof typeof PlaceType];

export const PlaceStatus = {
  AVAILABLE: 'AVAILABLE',
  FULL: 'FULL',
  UNAVAILABLE: 'UNAVAILABLE',
} as const;
export type PlaceStatus = (typeof PlaceStatus)[keyof typeof PlaceStatus];

export const BeneficiaryPriority = {
  NORMAL: 'NORMAL',
  IMPORTANT: 'IMPORTANT',
  URGENT: 'URGENT',
} as const;
export type BeneficiaryPriority =
  (typeof BeneficiaryPriority)[keyof typeof BeneficiaryPriority];

export const PresenceStatus = {
  AVAILABLE: 'AVAILABLE',
  UNAVAILABLE: 'UNAVAILABLE',
} as const;
export type PresenceStatus = (typeof PresenceStatus)[keyof typeof PresenceStatus];
