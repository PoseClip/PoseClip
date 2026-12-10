/** Music and content rules (docs/PRODUCT_RULES.md). */
import { Region } from './account';

export type SoundSource = 'library' | 'own' | 'other';

export interface SoundRules {
  canSponsor: boolean;
  canBrandDeal: boolean;
  canAttachListing: boolean;
  muted: boolean;
}

/**
 * Sounds come only from POSECLIP's licensed library or music you made or have rights to.
 * Clips with other commercial music can't be sponsored, used in brand deals or
 * attached to Seller Hub listings, and may be muted. In the EU, flagged music is muted.
 */
export function soundRules(source: SoundSource, region: Region, flagged = false): SoundRules {
  if (source === 'other') {
    return { canSponsor: false, canBrandDeal: false, canAttachListing: false, muted: flagged && region === 'eu' ? true : flagged };
  }
  return { canSponsor: true, canBrandDeal: true, canAttachListing: true, muted: false };
}

/** Sponsored occasion guides are labeled "Presented by". */
export const presentedBy = (brand: string) => `Presented by ${brand}`;
