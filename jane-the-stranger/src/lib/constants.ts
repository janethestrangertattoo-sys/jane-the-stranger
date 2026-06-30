// Shared constants used across the flash waitlist, custom inquiry, and
// general booking forms. Pricing displayed here is a fallback only -
// the source of truth is the `settings` table (see admin settings page).

export const FLASH_STYLE_PREFS = [
  "Headless bodies with another element as a head",
  "Surrealism and the uncanny (swirling heads, faceless people, irrational juxtaposition, botanical elements used in unexpected ways)",
  "Classic paintings (Dali, Van Gogh, Magritte, normal or with a spin)",
  "Abstract qualities (objects interacting with geometric design behind them)",
  "Negative space (the space between, within, and surrounding an object)",
] as const;

export const FRONT_BODY_REGIONS = [
  "Head and neck",
  "Chest left",
  "Chest right",
  "Chest center sternum",
  "Ribs left",
  "Ribs right",
  "Upper arm outer left",
  "Upper arm outer right",
  "Upper arm inner left",
  "Upper arm inner right",
  "Forearm outer left",
  "Forearm outer right",
  "Forearm inner left",
  "Forearm inner right",
  "Hand left",
  "Hand right",
  "Stomach / abdomen",
  "Hip left",
  "Hip right",
  "Thigh front left",
  "Thigh front right",
  "Knee left",
  "Knee right",
  "Shin / lower leg front left",
  "Shin / lower leg front right",
  "Foot left",
  "Foot right",
] as const;

export const BACK_BODY_REGIONS = [
  "Back of neck",
  "Upper back left",
  "Upper back right",
  "Upper back center",
  "Mid back left",
  "Mid back right",
  "Mid back center",
  "Lower back",
  "Shoulder blade left",
  "Shoulder blade right",
  "Back of upper arm left",
  "Back of upper arm right",
  "Back of forearm left",
  "Back of forearm right",
  "Elbow left",
  "Elbow right",
  "Glutes left",
  "Glutes right",
  "Thigh back left",
  "Thigh back right",
  "Back of knee left",
  "Back of knee right",
  "Calf left",
  "Calf right",
  "Ankle left",
  "Ankle right",
] as const;

export const FALLBACK_PRICING = {
  fullDayRate: 1800,
  halfDayRate: 950,
  flashMinimum: 450,
  deposit: 250,
  upfrontDiscountPercent: 20,
};

export const FLASH_WAITLIST_FAQ = [
  "Flash designs are full day appointments. These are larger scale or detail-focused pieces. Designs will be 6 inches or larger. If you are interested in something smaller, please submit a custom inquiry instead.",
  "Flash designs are one time use. I never repeat designs. However I will make similar pieces on request through the custom inquiry form when books open.",
  "You will receive a link to view the flash book one hour before your appointment. The link expires after three hours. Designs are chosen from that link or at the appointment if the link expires.",
  "Designs are chosen day of. I am unable to accommodate those who would like to see designs prior to their appointment. If this process makes you nervous, please do not sign up for flash.",
  "Flash designs come as is. No changes will be made. If a design has color it will only be tattooed in color. If it is black and grey it will only be tattooed in black and grey.",
  "Pricing starts at $450 and goes up to $1,800 for a full day depending on the design chosen. Once a design is selected I will give you a price and time estimate before we begin.",
  "A $250 deposit is required to book. It goes toward the cost of your tattoo. No shows forfeit their deposit and will not be able to book again.",
  "Everyone on this waitlist will be contacted. I am booking quarterly, so keep an eye on your spam folder and add janethestranger@icloud.com to your contacts.",
] as const;

export const TRADE_CATEGORIES = [
  "Art / design services",
  "Skilled trade (contracting, electrical, etc.)",
  "Other professional service",
] as const;
