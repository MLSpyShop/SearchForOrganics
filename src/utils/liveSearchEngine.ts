import { searchProgrammatically } from './programmaticSearchEngine';
import { GoogleSearchData, Product, UserLocation } from '../../types';
import { compileGoogleSearchData, getGoogleProductUrls } from './googleSearchEngine';
import { CURATED_VEGAN_ALTERNATIVES } from '../data/curatedOrganicCatalog';

export interface LiveProduct extends Product {
  seoScore?: number;
  seoMatchReasons?: string[];
  liveAudited?: boolean;
  auditedAt?: string;
  livePrice?: string;
  liveTitle?: string;
}

export interface LiveVeganAlternative {
  id: string;
  name: string;
  brandOrVendor: string;
  category: string;
  description: string;
  whyItIsGreat: string;
  purity: number;
  certifications: string[];
  price: string;
  sourceUrl: string;
  googleSearchUrl?: string;
  googleShoppingUrl?: string;
  allergenFreeTags: string[];
  replacesProduct: string;
  imageUrl: string;
}

export interface LiveSearchResult {
  products: LiveProduct[];
  veganAlternatives: LiveVeganAlternative[];
  isNonVeganSearch: boolean;
  nonVeganReason: string;
  sources: { title: string; uri: string; type: 'web' | 'maps' }[];
  googleSearchData?: GoogleSearchData;
}

/**
 * 100% Deterministic and Programmatic Organic Search Engine
 */
export async function generateLiveOrganicSearchResults(
  query: string,
  userLocation: UserLocation | null,
  isVeganUser: boolean = false,
  userAllergies: string[] = []
): Promise<LiveSearchResult> {
  const rawQ = (query || '').trim();

  // Execute programmatic deterministic search
  const result = await searchProgrammatically(rawQ, userLocation, isVeganUser, userAllergies);

  const products: LiveProduct[] = result.products.map(p => ({
    ...p,
    seoScore: 100,
    seoMatchReasons: ["Deterministic Programmatic Organic Match"]
  }));

  const veganAlternatives: LiveVeganAlternative[] = CURATED_VEGAN_ALTERNATIVES.slice(0, 3).map(alt => {
    const altGoogle = getGoogleProductUrls(alt.name, alt.brandOrVendor);
    return {
      id: alt.id,
      name: alt.name,
      brandOrVendor: alt.brandOrVendor,
      category: alt.category,
      description: alt.description,
      whyItIsGreat: alt.whyItIsGreat,
      purity: alt.purity,
      certifications: alt.certifications,
      price: alt.price,
      sourceUrl: alt.sourceUrl,
      googleSearchUrl: altGoogle.googleSearchUrl,
      googleShoppingUrl: altGoogle.googleShoppingUrl,
      allergenFreeTags: alt.allergenFreeTags,
      replacesProduct: alt.replacesProduct,
      imageUrl: alt.imageUrl
    };
  });

  const compiledGoogleSearch = await compileGoogleSearchData(
    rawQ,
    userLocation ? "Moncton, New Brunswick" : undefined,
    result.sources
  );

  return {
    products,
    veganAlternatives,
    isNonVeganSearch: result.isNonVeganSearch,
    nonVeganReason: result.nonVeganReason,
    sources: result.sources,
    googleSearchData: compiledGoogleSearch
  };
}
