export interface ColorInfo {
  name: string;
  hex: string;
}

export interface SocialHandle {
  platform: string;
  handle: string;
}

export interface HeroCopy {
  headline: string;
  subheadline: string;
}

export interface BrandProfile {
  brandName: string;
  tagline: string;
  shortDescription: string;
  longDescription: string;
  colorPalette: ColorInfo[];
  logoPrompts: string[];
  address: string;
  website: string;
  socialHandles: SocialHandle[];
  heroCopy: HeroCopy;
}