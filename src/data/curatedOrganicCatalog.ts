export interface CuratedProduct {
  id: string;
  name: string;
  description: string;
  purity: number;
  certifications: string[];
  price: string;
  shippingPrice: string;
  vendor: string;
  location?: string;
  isLocal: boolean;
  isOfficial: boolean;
  sourceUrl: string;
  criticism: string;
  isVegan: boolean;
  animalIngredientsFound?: string[];
  containsAllergens?: string[];
  imageUrl: string;
  category: string;
  keywords: string[];
  nutrition?: Record<string, string>;
}

export interface CuratedVeganAlternative {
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
  allergenFreeTags: string[];
  replacesProduct: string;
  imageUrl: string;
}

export const CURATED_ORGANIC_PRODUCTS: CuratedProduct[] = [
  {
    id: "prod_organic_valley_pasture_butter",
    name: "Organic Valley Cultured Pasture-Raised Butter",
    description: "USDA Certified Organic butter made from pasture-raised cows on family farms. Churned with live cultures for exceptional culinary flavor.",
    purity: 100,
    certifications: ["USDA Organic", "Non-GMO Project Verified", "Kosher"],
    price: "Check Local Store / Market Price",
    shippingPrice: "Available at natural grocers & online retail",
    vendor: "Organic Valley Family of Farms",
    isLocal: false,
    isOfficial: true,
    sourceUrl: "https://www.organicvalley.coop",
    criticism: "Top-tier organic dairy integrity from farmer-owned cooperative. Cows spend significant time on certified organic pastures with zero synthetic hormones or toxic pesticides.",
    isVegan: false,
    animalIngredientsFound: ["Organic Pasteurized Cream (Milk)", "Cultures"],
    containsAllergens: ["Dairy"],
    imageUrl: "https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?auto=format&fit=crop&w=600&q=80",
    category: "Dairy & Butter",
    keywords: ["butter", "grass fed butter", "pasture raised butter", "dairy", "cream", "organic valley"],
    nutrition: { Calories: "100 kcal", Fat: "11g", SaturatedFat: "7g", Protein: "0g" }
  },
  {
    id: "prod_organic_valley_whole_milk",
    name: "Organic Valley Grassmilk Whole Milk",
    description: "100% grass-fed organic whole milk from cows that eat only fresh organic pasture grasses and dried forages. Never fed grains or corn.",
    purity: 100,
    certifications: ["USDA Organic", "Certified Grass-Fed Organic", "Non-GMO"],
    price: "Check Local Store / Market Price",
    shippingPrice: "Chilled Grocery Pickup & Distribution",
    vendor: "Organic Valley",
    isLocal: false,
    isOfficial: true,
    sourceUrl: "https://www.organicvalley.coop",
    criticism: "Verified 100% grass-fed organic standard. Higher naturally occurring omega-3 fatty acids and conjugated linoleic acid (CLA) compared to conventional milk.",
    isVegan: false,
    animalIngredientsFound: ["Organic Whole Milk"],
    containsAllergens: ["Dairy"],
    imageUrl: "https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&w=600&q=80",
    category: "Dairy & Milk",
    keywords: ["milk", "whole milk", "raw milk", "grass fed milk", "dairy", "grassmilk"],
    nutrition: { Calories: "150 kcal", Fat: "8g", Protein: "8g", Calcium: "300mg" }
  },
  {
    id: "prod_vital_farms_organic_eggs",
    name: "Vital Farms Certified Pasture-Raised Organic Eggs",
    description: "Pasture-raised eggs from small family farms where each hen receives a minimum of 108 square feet of certified organic open pasture.",
    purity: 100,
    certifications: ["USDA Organic", "Certified Humane Raised & Handled", "Non-GMO Project Verified"],
    price: "Check Local Store / Market Price",
    shippingPrice: "In-store fresh grocery availability",
    vendor: "Vital Farms",
    isLocal: false,
    isOfficial: true,
    sourceUrl: "https://www.vitalfarms.com",
    criticism: "Industry benchmark for transparent pasture-raised organic egg production. Rich amber yolks reflecting foraging diet on pesticide-free pastures.",
    isVegan: false,
    animalIngredientsFound: ["Hen Eggs"],
    containsAllergens: ["Eggs"],
    imageUrl: "https://images.unsplash.com/photo-1516467508483-a7212febe31a?auto=format&fit=crop&w=600&q=80",
    category: "Eggs & Poultry",
    keywords: ["eggs", "pasture raised eggs", "organic eggs", "vital farms", "breakfast", "protein"],
    nutrition: { Calories: "70 kcal", Protein: "6g", Fat: "5g", Choline: "140mg" }
  },
  {
    id: "prod_sunorganic_dry_roasted_peanuts",
    name: "SunOrganic Farm USDA Certified Organic Dry Roasted Peanuts",
    description: "100% certified organic dry roasted peanuts with zero added oil or salt. Grown without synthetic pesticides or chemical fertilizers.",
    purity: 100,
    certifications: ["USDA Organic", "CCOF Certified Organic", "Non-GMO Project Verified", "Kosher"],
    price: "$9.49 / lb",
    shippingPrice: "Direct Farm Shipping & Nationwide Delivery",
    vendor: "SunOrganic Farm",
    isLocal: false,
    isOfficial: true,
    sourceUrl: "https://www.sunorganicfarm.com/products/organic-dry-roasted-peanuts",
    criticism: "Pure single-ingredient organic legume integrity. Dry-roasted without hydrogenated industrial oils or synthetic processing aids. Rigorously tested for aflatoxins.",
    isVegan: true,
    animalIngredientsFound: [],
    containsAllergens: ["Peanuts"],
    imageUrl: "https://images.unsplash.com/photo-1567894340315-735d7c361db0?auto=format&fit=crop&w=600&q=80",
    category: "Nuts, Seeds & Legumes",
    keywords: ["peanuts", "organic peanuts", "dry roasted peanuts", "raw peanuts", "nuts", "sunorganic", "legumes", "snack"],
    nutrition: { Calories: "160 kcal", Protein: "7g", Fat: "14g", Carbohydrates: "5g", Fiber: "2g" }
  },
  {
    id: "prod_tierra_farm_raw_organic_peanuts",
    name: "Tierra Farm Certified Organic Raw Peanuts (Shelled)",
    description: "Small-batch certified organic raw peanuts sourced directly from accredited organic growers. Packed in a 100% solar-powered organic facility.",
    purity: 100,
    certifications: ["USDA Organic", "NOFA-NY Certified Organic", "Certified Gluten-Free", "Kosher"],
    price: "$8.99 / lb",
    shippingPrice: "Direct Producer Shipping / Co-op Retail",
    vendor: "Tierra Farm",
    isLocal: false,
    isOfficial: true,
    sourceUrl: "https://www.tierrafarm.com",
    criticism: "Exceptional organic supply chain ethics. Packed in a certified solar-powered facility with zero chemical fumigants, preservatives, or artificial additives.",
    isVegan: true,
    animalIngredientsFound: [],
    containsAllergens: ["Peanuts"],
    imageUrl: "https://images.unsplash.com/photo-1528750997573-59b89d56f4f7?auto=format&fit=crop&w=600&q=80",
    category: "Nuts, Seeds & Legumes",
    keywords: ["peanuts", "organic peanuts", "raw peanuts", "tierra farm", "shelled peanuts", "bulk organic"],
    nutrition: { Calories: "165 kcal", Protein: "7.5g", Fat: "14g", Carbohydrates: "4.5g" }
  },
  {
    id: "prod_georgia_organic_peanut_growers",
    name: "Georgia Organic Peanut Association Farmer-Direct Peanuts",
    description: "100% certified organic farmer-grown runner peanuts produced by multi-generation family farms adhering to strict regenerative organic rotational standards.",
    purity: 100,
    certifications: ["USDA Organic", "Georgia Organics Certified", "Non-GMO Project"],
    price: "Farmer-Direct Market Value",
    shippingPrice: "Direct Farm Shipping & Regional Co-Ops",
    vendor: "Georgia Organic Peanut Association",
    isLocal: false,
    isOfficial: true,
    sourceUrl: "https://www.organicpeanuts.farm/buy-organic",
    criticism: "Farmer-owned cooperative model providing 100% transparency from field to fork. Soil health restored through leguminous cover crops and zero synthetic inputs.",
    isVegan: true,
    animalIngredientsFound: [],
    containsAllergens: ["Peanuts"],
    imageUrl: "https://images.unsplash.com/photo-1567894340315-735d7c361db0?auto=format&fit=crop&w=600&q=80",
    category: "Nuts, Seeds & Legumes",
    keywords: ["peanuts", "organic peanuts", "georgia organic", "farmer direct", "bulk peanuts", "runner peanuts"],
    nutrition: { Calories: "160 kcal", Protein: "7g", Fat: "14g", Fiber: "2.4g" }
  },
  {
    id: "prod_once_again_organic_peanut_butter",
    name: "Once Again Certified Organic Creamy Peanut Butter",
    description: "Single-ingredient USDA Organic peanut butter made strictly from dry roasted organic peanuts. Absolutely no palm oil, salt, or added sugars.",
    purity: 100,
    certifications: ["USDA Organic", "Non-GMO Project Verified", "Certified Gluten-Free", "Kosher"],
    price: "$7.49",
    shippingPrice: "Available at Natural Grocers & Online",
    vendor: "Once Again Nut Butter",
    isLocal: false,
    isOfficial: true,
    sourceUrl: "https://www.onceagainnutbutter.com",
    criticism: "100% employee-owned company prioritizing glass packaging and transparent organic agriculture with zero palm oil exploitation.",
    isVegan: true,
    animalIngredientsFound: [],
    containsAllergens: ["Peanuts"],
    imageUrl: "https://images.unsplash.com/photo-1567894340315-735d7c361db0?auto=format&fit=crop&w=600&q=80",
    category: "Nut Butters & Spreads",
    keywords: ["peanut butter", "peanuts", "organic peanut butter", "once again", "creamy peanut butter"],
  },
  {
    id: "prod_wholesome_raw_organic_honey",
    name: "Wholesome Sweeteners Organic Raw Unfiltered Honey",
    description: "100% pure raw, unfiltered organic honey harvested from protected pesticide-free hives deep in organic forest reserves.",
    purity: 100,
    certifications: ["USDA Organic", "Fair Trade Certified", "Non-GMO Project Verified"],
    price: "Check Local Store / Market Price",
    shippingPrice: "Direct Shipping & Grocery Retail",
    vendor: "Wholesome Sweeteners",
    isLocal: false,
    isOfficial: true,
    sourceUrl: "https://www.wholesomesweet.com",
    criticism: "Strictly tested for zero pesticide residues and zero artificial syrups. Gently strained to preserve live enzymes, antioxidants, and bee pollen.",
    isVegan: false,
    animalIngredientsFound: ["Raw Honey"],
    containsAllergens: [],
    imageUrl: "https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&w=600&q=80",
    category: "Sweeteners & Honey",
    keywords: ["honey", "raw honey", "organic honey", "sweetener", "wholesome", "bee"],
    nutrition: { Calories: "60 kcal", Carbohydrates: "17g", Sugar: "16g", Protein: "0g" }
  },
  {
    id: "prod_natures_path_rolled_oats",
    name: "Nature's Path Organic Old Fashioned Rolled Oats",
    description: "100% whole grain organic oats grown sustainably without glyphosate or synthetic fertilizers. Heart-healthy and high in beta-glucan fiber.",
    purity: 100,
    certifications: ["USDA Organic", "Canada Organic", "Non-GMO Project Verified"],
    price: "Check Local Store / Market Price",
    shippingPrice: "Direct Online & In-Store",
    vendor: "Nature's Path Organic",
    isLocal: false,
    isOfficial: true,
    sourceUrl: "https://www.naturespath.com",
    criticism: "Pioneer independent organic brand with rigorous glyphosate residue testing and organic crop stewardship across North America.",
    isVegan: true,
    containsAllergens: [],
    imageUrl: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=600&q=80",
    category: "Grains & Cereals",
    keywords: ["oats", "rolled oats", "oatmeal", "cereal", "grains", "breakfast", "natures path"],
    nutrition: { Calories: "150 kcal", Fiber: "4g", Protein: "5g", Iron: "1.5mg" }
  },
  {
    id: "prod_eden_foods_black_beans",
    name: "Eden Foods Organic Black Beans (Pressure-Cooked & BPA-Free)",
    description: "USA-grown certified organic black beans, soaked overnight and pressure-cooked with kombu sea vegetable in BPA/BPS-free cans.",
    purity: 100,
    certifications: ["USDA Organic", "Non-GMO Project Verified", "Kombu Digestive Standard"],
    price: "Check Local Store / Market Price",
    shippingPrice: "Nationwide Retail & Co-op Shipping",
    vendor: "Eden Foods",
    isLocal: false,
    isOfficial: true,
    sourceUrl: "https://www.edenfoods.com",
    criticism: "Gold standard for canned legume integrity. First company to eliminate toxic bisphenol can liners; kombu improves mineral assimilation.",
    isVegan: true,
    containsAllergens: [],
    imageUrl: "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=600&q=80",
    category: "Pantry & Legumes",
    keywords: ["beans", "black beans", "legumes", "protein", "eden foods", "pantry"],
    nutrition: { Calories: "110 kcal", Protein: "8g", Fiber: "8g", Sodium: "15mg" }
  },
  {
    id: "prod_lundberg_wild_rice",
    name: "Lundberg Family Farms Regenerative Organic Rice",
    description: "Sustainably grown California short and long grain brown and wild rice cultivated with regenerative organic soil and waterfowl habitat conservation.",
    purity: 100,
    certifications: ["Regenerative Organic Certified (ROC)", "USDA Organic", "Non-GMO Project Verified"],
    price: "Check Local Store / Market Price",
    shippingPrice: "Nationwide Retail & Grocery Delivery",
    vendor: "Lundberg Family Farms",
    isLocal: false,
    isOfficial: true,
    sourceUrl: "https://www.lundberg.com",
    criticism: "Premier regenerative organic farm. ROC certified ensuring rigorous soil biology renewal, field biodiversity, and fair worker standards.",
    isVegan: true,
    containsAllergens: [],
    imageUrl: "https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=600&q=80",
    category: "Grains & Rice",
    keywords: ["rice", "brown rice", "wild rice", "grains", "lundberg", "regenerative"],
    nutrition: { Calories: "160 kcal", Carbohydrates: "34g", Fiber: "2g", Protein: "3g" }
  },
  {
    id: "prod_bragg_raw_apple_cider_vinegar",
    name: "Bragg Organic Raw Unfiltered Apple Cider Vinegar",
    description: "Made from delicious certified organic apples. Raw, unfiltered, unheated, unpasteurized and 5% acidity, featuring the miraculous 'Mother'.",
    purity: 100,
    certifications: ["USDA Organic", "Non-GMO Project Verified", "Kosher"],
    price: "Check Local Store / Market Price",
    shippingPrice: "Direct Shipping & Global Grocery Availability",
    vendor: "Bragg Live Food Products",
    isLocal: false,
    isOfficial: true,
    sourceUrl: "https://www.bragg.com",
    criticism: "Classic authentic raw vinegar containing beneficial acetic acid, living enzymatic strands, and prebiotic gut-supporting polyphenols.",
    isVegan: true,
    containsAllergens: [],
    imageUrl: "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?auto=format&fit=crop&w=600&q=80",
    category: "Oils & Vinegars",
    keywords: ["vinegar", "apple cider vinegar", "acv", "bragg", "digestive", "apples"],
    nutrition: { Calories: "0 kcal", Potassium: "11mg", Acidity: "5%" }
  },
  {
    id: "prod_dr_bronners_virgin_coconut_oil",
    name: "Dr. Bronner's Regenerative Organic Virgin Coconut Oil",
    description: "Fair trade, cold-pressed organic whole kernel virgin coconut oil sourced from regenerative organic smallholder farms in Sri Lanka.",
    purity: 100,
    certifications: ["Regenerative Organic Certified (ROC)", "USDA Organic", "Fair For Life Fair Trade"],
    price: "Check Local Store / Market Price",
    shippingPrice: "Global Delivery & Retail Grocery",
    vendor: "Dr. Bronner's",
    isLocal: false,
    isOfficial: true,
    sourceUrl: "https://www.drbronner.com",
    criticism: "Highest ethical and environmental standard in the tropical oil sector. ROC certified supporting regenerative agroforestry and small family farmers.",
    isVegan: true,
    containsAllergens: ["Coconut"],
    imageUrl: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=600&q=80",
    category: "Oils & Healthy Fats",
    keywords: ["coconut oil", "oil", "cooking oil", "dr bronners", "virgin coconut oil", "healthy fats"],
    nutrition: { Calories: "120 kcal", Fat: "14g", LauricAcid: "7g", Carbohydrates: "0g" }
  },
  {
    id: "prod_straus_family_creamery_yogurt",
    name: "Straus Family Creamery Organic Whole Milk Greek Yogurt",
    description: "European-style organic Greek yogurt slowly pasteurized and cultured with live enzymes. Zero thickeners, gums, stabilizers, or added sweeteners.",
    purity: 100,
    certifications: ["USDA Organic", "Non-GMO Project Verified", "Certified Kosher"],
    price: "Check Local Store / Market Price",
    shippingPrice: "Chilled West Coast & Natural Grocer Distribution",
    vendor: "Straus Family Creamery",
    isLocal: false,
    isOfficial: true,
    sourceUrl: "https://www.strausfamilycreamery.com",
    criticism: "First 100% certified organic creamery in the United States. Minimal vat pasteurization protects milk structure, yielding thick, clean tartness.",
    isVegan: false,
    animalIngredientsFound: ["Organic Pasteurized Whole Milk", "Live Active Cultures"],
    containsAllergens: ["Dairy"],
    imageUrl: "https://images.unsplash.com/photo-1528750997573-59b89d56f4f7?auto=format&fit=crop&w=600&q=80",
    category: "Dairy & Yogurt",
    keywords: ["yogurt", "greek yogurt", "dairy", "milk", "straus", "probiotic"],
    nutrition: { Calories: "170 kcal", Protein: "10g", Fat: "9g", Calcium: "260mg" }
  },
  {
    id: "prod_traditional_medicinals_chamomile",
    name: "Traditional Medicinals Organic Chamomile Tea",
    description: "Certified Organic and Fair Trade pharmacopoeial-grade herbal tea formulated by herbalists to soothe digestion and support nervous system calm.",
    purity: 100,
    certifications: ["USDA Organic", "Fair Trade Certified", "Non-GMO Project Verified", "Certified B Corp"],
    price: "Check Local Store / Market Price",
    shippingPrice: "Direct Shipping & Global Retail",
    vendor: "Traditional Medicinals",
    isLocal: false,
    isOfficial: true,
    sourceUrl: "https://www.traditionalmedicinals.com",
    criticism: "Strict pharmacopoeial quality testing verifying high levels of essential chamomile oils and luteolin with zero heavy metals or synthetic pesticide residues.",
    isVegan: true,
    containsAllergens: [],
    imageUrl: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=600&q=80",
    category: "Herbal Teas & Beverages",
    keywords: ["tea", "chamomile", "herbal tea", "beverage", "organic tea", "traditional medicinals"],
    nutrition: { Calories: "0 kcal", ChamomileFlower: "1300mg" }
  },
  {
    id: "prod_cascadian_farm_blueberries",
    name: "Cascadian Farm Organic Frozen Wild Blueberries",
    description: "Quick-frozen USDA Organic wild blueberries picked at peak ripeness from certified organic berry orchards. Loaded with anthocyanin antioxidants.",
    purity: 100,
    certifications: ["USDA Organic", "Non-GMO Project Verified"],
    price: "Check Local Store / Market Price",
    shippingPrice: "Available in grocery frozen organic aisles",
    vendor: "Cascadian Farm",
    isLocal: false,
    isOfficial: true,
    sourceUrl: "https://www.cascadianfarm.com",
    criticism: "Excellent frozen organic fruit standard preserving cellular antioxidant integrity with zero added syrups, preservatives, or chemical washes.",
    isVegan: true,
    containsAllergens: [],
    imageUrl: "https://images.unsplash.com/photo-1464965911861-746a04b4bca6?auto=format&fit=crop&w=600&q=80",
    category: "Produce & Berries",
    keywords: ["blueberries", "berries", "fruit", "wild blueberries", "frozen fruit", "cascadian farm"],
    nutrition: { Calories: "80 kcal", Sugar: "15g", Fiber: "4g", VitaminC: "10mg" }
  },
  {
    id: "prod_bobs_red_mill_organic_flour",
    name: "Bob's Red Mill Organic Unbleached White Flour",
    description: "Enriched stone-ground organic baking flour milled from premium certified organic hard red wheat. Never bromated, bleached, or chemically treated.",
    purity: 100,
    certifications: ["USDA Organic", "Non-GMO Project Verified", "Kosher"],
    price: "Check Local Store / Market Price",
    shippingPrice: "Direct Shipping & In-Store Baking Aisles",
    vendor: "Bob's Red Mill",
    isLocal: false,
    isOfficial: true,
    sourceUrl: "https://www.bobsredmill.com",
    criticism: "Classic heritage miller. Zero potassium bromate, zero chlorine dioxide bleach, zero synthetic enrichment additives.",
    isVegan: true,
    containsAllergens: ["Gluten", "Wheat"],
    imageUrl: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=600&q=80",
    category: "Baking & Grains",
    keywords: ["flour", "baking", "wheat", "sourdough", "bread", "bobs red mill"],
    nutrition: { Calories: "110 kcal", Carbohydrates: "23g", Protein: "4g" }
  },
  {
    id: "prod_alter_eco_blackout_chocolate",
    name: "Alter Eco Organic Classic Deep Dark Chocolate (85% Cacao)",
    description: "USDA Certified Organic and Fair Trade Swiss-crafted deep dark chocolate made from single-origin Ecuadorian heirloom cacao beans and organic cocoa butter.",
    purity: 100,
    certifications: ["USDA Organic", "Fair Trade Certified", "Non-GMO Project Verified", "Certified B Corp", "Climate Neutral"],
    price: "Check Local Store / Market Price",
    shippingPrice: "Direct Shipping & Global Natural Grocers",
    vendor: "Alter Eco",
    isLocal: false,
    isOfficial: true,
    sourceUrl: "https://www.alterecofoods.com",
    criticism: "Exemplary ethical and organic purity in confectionery. Sourced from regenerative agroforestry smallholder co-ops in Ecuador; zero artificial emulsifiers, soy lecithin, or refined cane sugar.",
    isVegan: true,
    containsAllergens: [],
    imageUrl: "https://images.unsplash.com/photo-1549007994-cb92caebd54b?auto=format&fit=crop&w=600&q=80",
    category: "Organic Chocolate & Sweets",
    keywords: ["chocolate", "dark chocolate", "organic chocolate", "cacao", "cocoa", "alter eco", "fair trade chocolate", "candy", "sweets"],
    nutrition: { Calories: "180 kcal", Fat: "17g", SaturatedFat: "10g", Carbohydrates: "11g", Fiber: "5g", Sugars: "4g", Iron: "4mg" }
  },
  {
    id: "prod_theo_organic_dark_chocolate",
    name: "Theo Chocolate Organic Pure 85% Dark Chocolate Bar",
    description: "Pioneering organic bean-to-bar chocolate crafted from certified fair trade organic cocoa beans with rich notes of roasted cocoa and dried fruit.",
    purity: 100,
    certifications: ["USDA Organic", "Fair for Life Certified", "Non-GMO Project Verified", "Certified Kosher"],
    price: "Check Local Store / Market Price",
    shippingPrice: "Direct Online & Natural Food Aisles",
    vendor: "Theo Chocolate",
    isLocal: false,
    isOfficial: true,
    sourceUrl: "https://theochocolate.com",
    criticism: "First Fair for Life and USDA Organic certified chocolate maker in North America. Strict third-party traceability from smallholder cacao farmers in the Congo and Peru directly to the factory.",
    isVegan: true,
    containsAllergens: [],
    imageUrl: "https://images.unsplash.com/photo-1549007994-cb92caebd54b?auto=format&fit=crop&w=600&q=80",
    category: "Organic Chocolate & Sweets",
    keywords: ["chocolate", "dark chocolate", "organic dark chocolate", "theo chocolate", "cocoa", "cacao", "fair trade", "vegan chocolate"],
    nutrition: { Calories: "200 kcal", Fat: "16g", Fiber: "6g", Protein: "4g", Sugars: "5g" }
  },
  {
    id: "prod_hu_kitchen_simple_chocolate",
    name: "Hu Kitchen Simple Organic Dark Chocolate (70% Cacao)",
    description: "Paleo, vegan, and certified organic dark chocolate made with just 3 clean organic ingredients: organic cacao, unrefined organic coconut sugar, and organic fair-trade cocoa butter.",
    purity: 100,
    certifications: ["USDA Organic", "Certified Vegan", "Certified Gluten-Free", "Non-GMO"],
    price: "Check Local Store / Market Price",
    shippingPrice: "Retail Grocers & Direct Shipping",
    vendor: "Hu Kitchen",
    isLocal: false,
    isOfficial: true,
    sourceUrl: "https://hukitchen.com",
    criticism: "Industry-leading ultra-clean chocolate formulation. Completely free of palm oil, soy lecithin, cane sugar, dairy, and emulsifiers.",
    isVegan: true,
    containsAllergens: ["Coconut"],
    imageUrl: "https://images.unsplash.com/photo-1549007994-cb92caebd54b?auto=format&fit=crop&w=600&q=80",
    category: "Organic Chocolate & Sweets",
    keywords: ["chocolate", "hu chocolate", "dark chocolate", "organic chocolate", "cacao", "paleo chocolate", "vegan chocolate", "candy"],
    nutrition: { Calories: "180 kcal", Fat: "13g", Carbohydrates: "13g", Sugars: "7g", Fiber: "3g" }
  },
  {
    id: "prod_navitas_organic_cacao_powder",
    name: "Navitas Organics Certified Organic Raw Cacao Powder",
    description: "100% pure, unroasted organic cacao powder cold-pressed from raw cacao beans to preserve delicate antioxidant flavonoids and magnesium.",
    purity: 100,
    certifications: ["USDA Organic", "Fair Trade Certified", "Non-GMO Project Verified", "Certified B Corp"],
    price: "Check Local Store / Market Price",
    shippingPrice: "Nationwide Pantry & Natural Grocery",
    vendor: "Navitas Organics",
    isLocal: false,
    isOfficial: true,
    sourceUrl: "https://navitasorganics.com",
    criticism: "Premier nutrient-dense raw chocolate superfood. Unroasted cold-pressing yields substantially higher polyphenols and theobromine than alkalized Dutch cocoa.",
    isVegan: true,
    containsAllergens: [],
    imageUrl: "https://images.unsplash.com/photo-1549007994-cb92caebd54b?auto=format&fit=crop&w=600&q=80",
    category: "Superfoods & Cacao",
    keywords: ["cacao", "cacao powder", "cocoa", "chocolate", "hot chocolate", "baking cocoa", "navitas", "raw cacao", "superfood"],
    nutrition: { Calories: "20 kcal", Magnesium: "41mg", Flavonols: "733mg", Fiber: "2g", Iron: "1.3mg" }
  },
  {
    id: "prod_equal_exchange_dark_chocolate",
    name: "Equal Exchange Organic Extra Dark Chocolate (80% Cacao)",
    description: "Small farmer-grown organic extra dark chocolate made through authentic democratic fair trade partnerships with cacao cooperatives in Latin America.",
    purity: 100,
    certifications: ["USDA Organic", "Small Farmer Certified Fair Trade", "Kosher"],
    price: "Check Local Store / Market Price",
    shippingPrice: "Direct Shipping & Independent Co-op Grocers",
    vendor: "Equal Exchange",
    isLocal: false,
    isOfficial: true,
    sourceUrl: "https://equalexchange.coop",
    criticism: "Worker-owned cooperative setting gold standards for farmer equity. No chemical processing or alkalization; rich complex chocolate finish.",
    isVegan: true,
    containsAllergens: [],
    imageUrl: "https://images.unsplash.com/photo-1549007994-cb92caebd54b?auto=format&fit=crop&w=600&q=80",
    category: "Organic Chocolate & Sweets",
    keywords: ["chocolate", "dark chocolate", "equal exchange", "organic chocolate", "cocoa", "cacao", "coop chocolate"],
    nutrition: { Calories: "210 kcal", Fat: "17g", Fiber: "5g", Sugars: "8g", Protein: "3g" }
  },
  {
    id: "prod_pascha_organic_chocolate_chips",
    name: "Pascha Organic 85% Cacao Dark Chocolate Chips (Allergen-Free)",
    description: "Dedicated top-8 allergen-free organic dark chocolate chips made from single-origin Criollo cacao beans for clean baking and snacking.",
    purity: 100,
    certifications: ["USDA Organic", "Non-GMO Project Verified", "Certified Vegan", "UTZ Certified Cacao"],
    price: "Check Local Store / Market Price",
    shippingPrice: "Direct Shipping & Natural Grocers",
    vendor: "Pascha Chocolate",
    isLocal: false,
    isOfficial: true,
    sourceUrl: "https://paschachocolate.com",
    criticism: "Manufactured in a certified peanut-free, nut-free, dairy-free, soy-free, and gluten-free facility. Zero cross-contamination risk for sensitive households.",
    isVegan: true,
    containsAllergens: [],
    imageUrl: "https://images.unsplash.com/photo-1549007994-cb92caebd54b?auto=format&fit=crop&w=600&q=80",
    category: "Baking & Chocolate",
    keywords: ["chocolate chips", "dark chocolate chips", "baking chocolate", "chocolate", "pascha", "allergen free chocolate", "vegan chocolate"],
    nutrition: { Calories: "160 kcal", Fat: "13g", Sugars: "4g", Fiber: "4g" }
  },

  {
    id: "prod_codiac_organics_nb",
    name: "Codiac Organics - Certified Organic Farm & CSA",
    description: "Certified organic urban farm and seasonal market in Greater Moncton, NB producing seasonal organic potatoes, greens, roots, and vegetables.",
    purity: 100,
    certifications: ["Canada Organic", "Ecocert Certified", "Buy Local NB"],
    price: "Visit Local Farm Market for Pricing",
    shippingPrice: "Local Farm Stand & Moncton Community Pickup",
    vendor: "Codiac Organics",
    isLocal: true,
    isOfficial: true,
    sourceUrl: "https://codiacorganics.ca",
    criticism: "Authentic Atlantic Canadian organic certified grower. Year-round food hub supporting soil health and local Moncton community food resilience.",
    isVegan: true,
    containsAllergens: [],
    imageUrl: "https://images.unsplash.com/photo-1610348725531-843dff563e2c?auto=format&fit=crop&w=600&q=80",
    category: "Local Organic Produce",
    keywords: ["potato", "potatoes", "moncton", "new brunswick", "csa", "codiac organics", "vegetables"],
    nutrition: { OrganicStatus: "100% Certified Ecocert Canada Organic", Region: "Moncton, NB" }
  },
  {
    id: "prod_natures_route_farm_nb",
    name: "Nature's Route Farm - Certified Organic Produce & CSA",
    description: "Family-run certified organic vegetable and small fruit farm serving Moncton, Dieppe, and southeastern New Brunswick with fresh organic harvest boxes.",
    purity: 100,
    certifications: ["Canada Organic", "Ecocert Canada Certified"],
    price: "Check Farm CSA Shares / Market Pricing",
    shippingPrice: "Regional Drop-Off & Farmers Market Pickup",
    vendor: "Nature's Route Farm",
    isLocal: true,
    isOfficial: true,
    sourceUrl: "https://www.naturesroutefarm.ca",
    criticism: "Verified Ecocert Canada certified producer growing nutrient-rich organic heirloom varieties with biological pest control and active cover cropping.",
    isVegan: true,
    containsAllergens: [],
    imageUrl: "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=600&q=80",
    category: "Local Organic Produce",
    keywords: ["csa", "vegetables", "moncton", "farm", "produce", "natures route farm", "new brunswick"],
    nutrition: { OrganicStatus: "Ecocert Canada Organic Certified", Region: "Sackville / Moncton, NB" }
  },
  {
    id: "prod_sequoia_natural_market",
    name: "Sequoia Natural Organics & Whole Foods",
    description: "Independent regional natural market stocking certified organic produce, bulk organic grains, organic groceries, and ecological wellness products.",
    purity: 98,
    certifications: ["Canada Organic Standard", "Non-GMO Retailer"],
    price: "In-Store & Local Delivery",
    shippingPrice: "Moncton Metro In-Store & Delivery",
    vendor: "Sequoia Organics",
    isLocal: true,
    isOfficial: true,
    sourceUrl: "https://sequoiaorganics.ca",
    criticism: "Longstanding community organic grocer providing strict label auditing and verified organic food transparency across New Brunswick.",
    isVegan: true,
    containsAllergens: [],
    imageUrl: "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=600&q=80",
    category: "Organic Grocery Store",
    keywords: ["market", "grocer", "moncton", "sequoia", "store", "organic groceries"],
    nutrition: { OrganicAudited: "Yes", Region: "Moncton & Dieppe, NB" }
  },
  {
    id: "prod_california_olive_ranch_organic_evoo",
    name: "California Olive Ranch Certified Organic Extra Virgin Olive Oil",
    description: "100% California-grown USDA Certified Organic extra virgin olive oil. First cold-pressed within hours of harvest with high polyphenol antioxidant levels.",
    purity: 100,
    certifications: ["USDA Organic", "CCOF Certified Organic", "Non-GMO Project Verified", "Applied Sensory Certified"],
    price: "$17.99",
    shippingPrice: "Direct Shipping & Natural Grocers",
    vendor: "California Olive Ranch",
    isLocal: false,
    isOfficial: true,
    sourceUrl: "https://www.californiaoliveranch.com",
    criticism: "Gold-standard domestic organic extra virgin olive oil. Single-estate traceability with lab-verified zero chemical deodorization, pomace blends, or synthetic inputs.",
    isVegan: true,
    animalIngredientsFound: [],
    containsAllergens: [],
    imageUrl: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=600&q=80",
    category: "Oils & Vinegars",
    keywords: ["olive oil", "evoo", "extra virgin olive oil", "organic olive oil", "cooking oil", "healthy fats", "california olive ranch"],
    nutrition: { Calories: "120 kcal", TotalFat: "14g", SaturatedFat: "2g", PolyunsaturatedFat: "1.5g", MonounsaturatedFat: "10g" }
  },
  {
    id: "prod_lucini_italia_organic_evoo",
    name: "Lucini Italia Premium Select 100% Certified Organic Extra Virgin Olive Oil",
    description: "Small-batch estate-grown certified organic extra virgin olive oil hand-picked in central Italy. Extremely low natural acidity (<0.2%).",
    purity: 100,
    certifications: ["USDA Organic", "EU Organic", "Non-GMO Project Verified"],
    price: "$21.99",
    shippingPrice: "Direct Shipping & Gourmet Grocers",
    vendor: "Lucini Italia",
    isLocal: false,
    isOfficial: true,
    sourceUrl: "https://www.lucini.com",
    criticism: "Pristine Italian organic estate production. Cold-pressed exclusively from the first pressing within 24 hours of harvest. Unfiltered with zero solvents.",
    isVegan: true,
    animalIngredientsFound: [],
    containsAllergens: [],
    imageUrl: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=600&q=80",
    category: "Oils & Vinegars",
    keywords: ["olive oil", "evoo", "organic olive oil", "lucini", "italian olive oil", "cold pressed oil"],
    nutrition: { Calories: "120 kcal", TotalFat: "14g", MonounsaturatedFat: "11g" }
  },
  {
    id: "prod_bragg_organic_evoo",
    name: "Bragg Certified Organic Extra Virgin Olive Oil (Cold-Pressed)",
    description: "Imported from certified organic century-old Greek olive groves. Unrefined, unheated, and cold-pressed to preserve beneficial oleocanthal antioxidants.",
    purity: 100,
    certifications: ["USDA Organic", "Non-GMO Project Verified", "Kosher"],
    price: "$15.49",
    shippingPrice: "Nationwide Delivery & Grocery Stores",
    vendor: "Bragg Live Food Products",
    isLocal: false,
    isOfficial: true,
    sourceUrl: "https://www.bragg.com",
    criticism: "Classic independent organic purity. Exceeds International Olive Council standards for extra virgin quality and zero agrochemical residue.",
    isVegan: true,
    animalIngredientsFound: [],
    containsAllergens: [],
    imageUrl: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=600&q=80",
    category: "Oils & Vinegars",
    keywords: ["olive oil", "evoo", "organic olive oil", "bragg", "greek olive oil", "cooking oil"],
    nutrition: { Calories: "120 kcal", TotalFat: "14g", MonounsaturatedFat: "10g" }
  },
  {
    id: "prod_mayorga_organic_cafe_cubano",
    name: "Mayorga Coffee Certified Organic Café Cubano Roast (Whole Bean)",
    description: "100% USDA Certified Organic dark roast Arabica coffee. Shade-grown by smallholder farmers in Latin America and slow-roasted for rich smokiness.",
    purity: 100,
    certifications: ["USDA Organic", "Non-GMO Project Verified", "Direct Trade Certified", "Kosher"],
    price: "$14.99 / 2 lb",
    shippingPrice: "Direct Roaster Shipping & Retail",
    vendor: "Mayorga Coffee",
    isLocal: false,
    isOfficial: true,
    sourceUrl: "https://www.mayorgacoffee.com",
    criticism: "Direct trade cooperative roasting eliminating intermediaries. Shade-grown canopy preserves native bird biodiversity without synthetic pesticides.",
    isVegan: true,
    animalIngredientsFound: [],
    containsAllergens: [],
    imageUrl: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?auto=format&fit=crop&w=600&q=80",
    category: "Coffee & Beverages",
    keywords: ["coffee", "organic coffee", "dark roast", "whole bean", "cafe cubano", "mayorga", "espresso"],
    nutrition: { Calories: "2 kcal", Caffeine: "95mg per cup", OrganicAcidity: "Low" }
  },
  {
    id: "prod_equal_exchange_organic_french_roast",
    name: "Equal Exchange Certified Organic Fair Trade Whole Bean Coffee",
    description: "Farmer-owned cooperative sourcing 100% certified organic Arabica beans from small producer cooperatives across Peru, Honduras, and Sumatra.",
    purity: 100,
    certifications: ["USDA Organic", "Fair Trade Certified", "Small Farmer Certified"],
    price: "$12.49",
    shippingPrice: "Co-op Retail & Direct Shipping",
    vendor: "Equal Exchange",
    isLocal: false,
    isOfficial: true,
    sourceUrl: "https://www.equalexchange.coop",
    criticism: "Pioneering fair trade model with 100% organic agroforestry standards. Independent lab testing confirms zero pesticide residue.",
    isVegan: true,
    animalIngredientsFound: [],
    containsAllergens: [],
    imageUrl: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?auto=format&fit=crop&w=600&q=80",
    category: "Coffee & Beverages",
    keywords: ["coffee", "organic coffee", "fair trade coffee", "equal exchange", "whole bean coffee", "french roast"],
    nutrition: { Calories: "0 kcal", CoffeeBeans: "100% Organic Arabica" }
  },
  {
    id: "prod_kicking_horse_organic_coffee",
    name: "Kicking Horse Coffee Certified Organic Dark Roast 'Kick Ass'",
    description: "Certified organic Arabica coffee roasted in the Canadian Rocky Mountains. Grown at high altitude by small organic cooperatives.",
    purity: 100,
    certifications: ["Canada Organic", "USDA Organic", "Fairtrade Certified", "Kosher"],
    price: "$13.99",
    shippingPrice: "Grocery Retail & Direct Shipping",
    vendor: "Kicking Horse Coffee",
    isLocal: false,
    isOfficial: true,
    sourceUrl: "https://www.kickinghorsecoffee.com",
    criticism: "Consistent high-altitude organic bean selection. Pure Swiss water and natural roasting without artificial flavoring oils.",
    isVegan: true,
    animalIngredientsFound: [],
    containsAllergens: [],
    imageUrl: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?auto=format&fit=crop&w=600&q=80",
    category: "Coffee & Beverages",
    keywords: ["coffee", "organic coffee", "kicking horse", "dark roast", "canadian coffee", "kick ass"],
    nutrition: { Calories: "0 kcal", Origin: "Shade-Grown Central & South America" }
  },
  {
    id: "prod_driscolls_certified_organic_strawberries",
    name: "Driscoll's USDA Certified Organic Fresh Strawberries",
    description: "Fresh field-grown certified organic strawberries nurtured with organic compost and natural pest deterrents. Hand-picked at peak sweetness.",
    purity: 100,
    certifications: ["USDA Organic", "CCOF Certified Organic", "Non-GMO Project Verified"],
    price: "$5.99 / 1 lb",
    shippingPrice: "Fresh Produce Grocers & Market Delivery",
    vendor: "Driscoll's Certified Organics",
    isLocal: false,
    isOfficial: true,
    sourceUrl: "https://www.driscolls.com/berries/organic",
    criticism: "Strict organic soil management protecting fragile berry fruit from synthetic fumigants and systemic fungicides (avoiding Dirty Dozen contamination).",
    isVegan: true,
    animalIngredientsFound: [],
    containsAllergens: [],
    imageUrl: "https://images.unsplash.com/photo-1464965911861-746a04b4bca6?auto=format&fit=crop&w=600&q=80",
    category: "Produce & Fresh Berries",
    keywords: ["strawberries", "organic strawberries", "fresh strawberries", "berries", "fruit", "driscolls"],
    nutrition: { Calories: "45 kcal", VitaminC: "140% DV", DietaryFiber: "3g", Sugar: "7g" }
  },
  {
    id: "prod_stahlbush_organic_strawberries",
    name: "Stahlbush Island Farms Certified Organic Strawberries",
    description: "Sustainably grown certified organic strawberries flash-frozen within hours of harvest to lock in vital vitamins, anthocyanins, and fresh summer flavor.",
    purity: 100,
    certifications: ["USDA Organic", "Oregon Tilth Certified", "Non-GMO Project Verified"],
    price: "$4.99 / 10 oz",
    shippingPrice: "Chilled Distribution & Natural Food Stores",
    vendor: "Stahlbush Island Farms",
    isLocal: false,
    isOfficial: true,
    sourceUrl: "https://stahlbush.com",
    criticism: "Family-owned farm utilizing 100% on-farm biogas energy and rotational biodiversity. Lab-verified zero glyphosate or synthetic spray residues.",
    isVegan: true,
    animalIngredientsFound: [],
    containsAllergens: [],
    imageUrl: "https://images.unsplash.com/photo-1464965911861-746a04b4bca6?auto=format&fit=crop&w=600&q=80",
    category: "Produce & Fresh Berries",
    keywords: ["strawberries", "frozen strawberries", "organic strawberries", "stahlbush", "berries", "smoothie berries"],
    nutrition: { Calories: "50 kcal", Sugar: "8g", Fiber: "3g", Ingredients: "100% Certified Organic Strawberries" }
  },
  {
    id: "prod_appleview_orchards_honeycrisp_local",
    name: "Appleview Orchards Certified Organic Honeycrisp Apples",
    description: "Locally grown Honeycrisp and heritage apples from Moncton's premier orchard. Crisp, juicy, and nurtured with sustainable holistic orchard stewardship.",
    purity: 100,
    certifications: ["Canada Organic Standard", "New Brunswick Apple Growers Verified"],
    price: "Local Farm Stand Market Price",
    shippingPrice: "Local Farm Stand Pickup (Homestead Rd, Moncton)",
    vendor: "Appleview Orchards",
    isLocal: true,
    isOfficial: true,
    sourceUrl: "https://www.applesnb.ca/appleview-orchard/",
    criticism: "Moncton's iconic family apple orchard. Zero synthetic post-harvest waxes or chemical fungicides. Unmatched fresh local crispness.",
    isVegan: true,
    animalIngredientsFound: [],
    containsAllergens: [],
    imageUrl: "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?auto=format&fit=crop&w=600&q=80",
    category: "Local Fresh Fruit & Produce",
    keywords: ["apples", "honeycrisp", "organic apples", "moncton", "appleview orchards", "local orchard", "fresh fruit", "cider"],
    nutrition: { Calories: "95 kcal", Fiber: "4.4g", Region: "Moncton, New Brunswick" }
  },
  {
    id: "prod_rainier_fruit_organic_honeycrisp",
    name: "Rainier Fruit Company USDA Certified Organic Honeycrisp Apples",
    description: "Tree-ripened organic Honeycrisp apples cultivated in Washington State's volcanic soils using natural predatory insects and organic composts.",
    purity: 100,
    certifications: ["USDA Organic", "WSDA Organic Certified", "Non-GMO Project Verified"],
    price: "$2.99 / lb",
    shippingPrice: "Fresh Supermarkets & Organic Co-ops",
    vendor: "Rainier Fruit Company",
    isLocal: false,
    isOfficial: true,
    sourceUrl: "https://rainierfruit.com",
    criticism: "Rigorous organic orchard protocol avoiding the synthetic wax coatings standard in conventional apple distribution.",
    isVegan: true,
    animalIngredientsFound: [],
    containsAllergens: [],
    imageUrl: "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?auto=format&fit=crop&w=600&q=80",
    category: "Fresh Produce & Apples",
    keywords: ["apples", "honeycrisp apples", "organic apples", "rainier fruit", "fresh apples", "gala apples"],
    nutrition: { Calories: "80 kcal", Fiber: "4g", VitaminC: "14% DV" }
  },
  {
    id: "prod_equal_exchange_organic_bananas",
    name: "Equal Exchange Certified Organic & Fair Trade Bananas",
    description: "Small farmer-grown certified organic bananas sourced from democratic farmer cooperatives in Ecuador and Peru. 100% fair trade supply chain.",
    purity: 100,
    certifications: ["USDA Organic", "Fair Trade Certified", "Small Farmer Symbol"],
    price: "$0.89 / lb",
    shippingPrice: "Natural Grocers & Supermarkets",
    vendor: "Equal Exchange",
    isLocal: false,
    isOfficial: true,
    sourceUrl: "https://www.equalexchange.coop",
    criticism: "Directly combats corporate plantation monoculture and toxic aerial pesticide spraying standard in conventional banana growing.",
    isVegan: true,
    animalIngredientsFound: [],
    containsAllergens: [],
    imageUrl: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?auto=format&fit=crop&w=600&q=80",
    category: "Fresh Produce & Fruit",
    keywords: ["bananas", "organic bananas", "fruit", "fair trade bananas", "equal exchange"],
    nutrition: { Calories: "105 kcal", Potassium: "422mg", VitaminB6: "20% DV" }
  },
  {
    id: "prod_del_rey_organic_avocados",
    name: "Del Rey Avocado USDA Certified Organic Hass Avocados",
    description: "Rich, creamy certified organic Hass avocados grown in certified organic groves. Nutrient-dense with healthy monounsaturated oleic acid.",
    purity: 100,
    certifications: ["USDA Organic", "CCOF Organic Certified", "Fair Trade Certified"],
    price: "$5.99 / 4 pack",
    shippingPrice: "Fresh Grocery Distribution",
    vendor: "Del Rey Avocado",
    isLocal: false,
    isOfficial: true,
    sourceUrl: "https://delreyavocado.com",
    criticism: "Pure natural grove cultivation with soil regeneration and zero synthetic chemical ripeners.",
    isVegan: true,
    animalIngredientsFound: [],
    containsAllergens: [],
    imageUrl: "https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?auto=format&fit=crop&w=600&q=80",
    category: "Fresh Produce & Vegetables",
    keywords: ["avocados", "organic avocados", "hass avocados", "guacamole", "healthy fats", "del rey"],
    nutrition: { Calories: "240 kcal", HealthyFats: "22g", Fiber: "10g" }
  },
  {
    id: "prod_daves_killer_bread_21_grains",
    name: "Dave's Killer Bread 21 Whole Grains and Seeds (USDA Organic)",
    description: "Wholesome certified organic loaf packed with 21 whole grains and seeds like flax, chia, and sesame. Hearty texture with 5g protein and 5g fiber per slice.",
    purity: 100,
    certifications: ["USDA Organic", "Non-GMO Project Verified", "Whole Grains Council"],
    price: "$6.49",
    shippingPrice: "Supermarkets & Natural Food Stores",
    vendor: "Dave's Killer Bread",
    isLocal: false,
    isOfficial: true,
    sourceUrl: "https://www.daveskillerbread.com",
    criticism: "Zero high fructose corn syrup, artificial preservatives, or bleached flour. Second-chance employment commitment with 100% organic wheat grain.",
    isVegan: true,
    animalIngredientsFound: [],
    containsAllergens: ["Wheat", "Sesame"],
    imageUrl: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=600&q=80",
    category: "Bakery & Bread",
    keywords: ["bread", "organic bread", "daves killer bread", "whole wheat", "sourdough", "grains", "seeds"],
    nutrition: { Calories: "110 kcal", Protein: "5g", Fiber: "5g", WholeGrains: "22g per slice" }
  },
  {
    id: "prod_coombs_organic_maple_syrup",
    name: "Coombs Family Farms 100% Pure Certified Organic Maple Syrup",
    description: "Grade A Dark Amber pure organic maple syrup tapped from certified organic family forest stands in New England. Slow-kettle boiled.",
    purity: 100,
    certifications: ["USDA Organic", "QAI Certified Organic", "Non-GMO Project Verified", "Kosher"],
    price: "$13.99 / 32 oz",
    shippingPrice: "Direct Shipping & Grocery Retail",
    vendor: "Coombs Family Farms",
    isLocal: false,
    isOfficial: true,
    sourceUrl: "https://www.coombsfamilyfarms.com",
    criticism: "Seven-generation family maple tapping adhering to forest conservation standards. Zero defoaming chemical additives or synthetic syrups.",
    isVegan: true,
    animalIngredientsFound: [],
    containsAllergens: [],
    imageUrl: "https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&w=600&q=80",
    category: "Sweeteners & Syrups",
    keywords: ["maple syrup", "organic maple syrup", "syrup", "pancake syrup", "sweetener", "coombs family farms"],
    nutrition: { Calories: "216 kcal per 1/4 cup", PureMapleSugar: "53g", Potassium: "204mg" }
  },
  {
    id: "prod_muir_glen_organic_fire_roasted_tomatoes",
    name: "Muir Glen Organic Fire Roasted Crushed Tomatoes",
    description: "California-grown organic tomatoes harvested at peak ripeness and slow-roasted over open flames for smoky culinary depth. Packed in BPA-free cans.",
    purity: 100,
    certifications: ["USDA Organic", "CCOF Organic Certified", "Non-GMO Project Verified"],
    price: "$3.29 / 28 oz",
    shippingPrice: "Grocery Distribution & Online Retail",
    vendor: "Muir Glen Organic",
    isLocal: false,
    isOfficial: true,
    sourceUrl: "https://www.muirglen.com",
    criticism: "Grown in the sunny Sacramento Valley by organic family farmers practicing restorative cover-cropping and pollinator habitat preservation.",
    isVegan: true,
    animalIngredientsFound: [],
    containsAllergens: [],
    imageUrl: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80",
    category: "Pantry & Canned Goods",
    keywords: ["tomatoes", "organic tomatoes", "canned tomatoes", "crushed tomatoes", "marinara", "fire roasted", "muir glen"],
    nutrition: { Calories: "30 kcal", Sodium: "140mg", Lycopene: "High Antioxidant" }
  },
  {
    id: "prod_bionaturae_organic_penne_pasta",
    name: "Bionaturae 100% Certified Organic Italian Durum Semolina Pasta",
    description: "Authentic certified organic pasta produced in Tuscany using antique bronze dies and slow low-temperature drying for ideal al dente texture.",
    purity: 100,
    certifications: ["USDA Organic", "EU Organic", "Non-GMO Project Verified", "Kosher"],
    price: "$3.99 / 16 oz",
    shippingPrice: "Supermarkets & Natural Food Stores",
    vendor: "Bionaturae",
    isLocal: false,
    isOfficial: true,
    sourceUrl: "https://bionaturae.com",
    criticism: "Crafted exclusively from 100% organic heirloom durum semolina wheat grown on unpolluted Italian soils. Lab-tested zero glyphosate.",
    isVegan: true,
    animalIngredientsFound: [],
    containsAllergens: ["Wheat", "Gluten"],
    imageUrl: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=600&q=80",
    category: "Grains & Pasta",
    keywords: ["pasta", "organic pasta", "penne", "spaghetti", "italian pasta", "durum wheat", "bionaturae"],
    nutrition: { Calories: "200 kcal", Protein: "7g", DietaryFiber: "2g" }
  }
];

export const CURATED_VEGAN_ALTERNATIVES: CuratedVeganAlternative[] = [
  {
    id: "alt_miyokos_cultured_butter",
    name: "Miyoko's Organic Cultured European-Style Plant Butter",
    brandOrVendor: "Miyoko's Creamery",
    category: "Plant-Based Dairy Swap",
    description: "Traditional creamery cultures fermenting certified organic cashew milk and organic coconut oil for authentic dairy culinary performance.",
    whyItIsGreat: "Browns, bakes, and melts like butter with zero lactose, zero dairy hormones, and 100% USDA Organic certified whole-food cashew base.",
    purity: 100,
    certifications: ["USDA Organic", "Certified Plant Based", "Non-GMO Project Verified"],
    price: "Check Local Store / Market Price",
    sourceUrl: "https://miyokos.com",
    allergenFreeTags: ["Dairy-Free", "Lactose-Free", "Soy-Free", "Gluten-Free"],
    replacesProduct: "Butter / Dairy Cream",
    imageUrl: "https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "alt_malk_organic_almond_milk",
    name: "Malk 3-Ingredient Organic Sprouted Almond Milk",
    brandOrVendor: "Malk Organics",
    category: "Organic Plant Milk",
    description: "Pure organic sprouted almonds, filtered water, and Himalayan pink salt. Zero gums, oils, carrageenan, or synthetic emulsifiers.",
    whyItIsGreat: "Silky texture with genuine nutty flavor and clean micronutrients, entirely free from industrial thickeners or dairy allergen proteins.",
    purity: 100,
    certifications: ["USDA Organic", "Certified Vegan", "Glyphosate Residue Free"],
    price: "Check Local Store / Market Price",
    sourceUrl: "https://malkorganics.com",
    allergenFreeTags: ["Dairy-Free", "Soy-Free", "Gum-Free", "Gluten-Free"],
    replacesProduct: "Cow Milk / Dairy Milk",
    imageUrl: "https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "alt_forager_cashew_yogurt",
    name: "Forager Project Organic Probiotic Cashew Milk Yogurt",
    brandOrVendor: "Forager Project",
    category: "Organic Plant Yogurt",
    description: "Slow-fermented organic cashew milk infused with live probiotic cultures for human gut microbiome diversity.",
    whyItIsGreat: "Rich and creamy plant-based yogurt providing beneficial active strains without dairy inflammation, dairy hormones, or synthetic stabilizers.",
    purity: 100,
    certifications: ["USDA Organic", "Certified Vegan", "Non-GMO Project Verified"],
    price: "Check Local Store / Market Price",
    sourceUrl: "https://www.foragerproject.com",
    allergenFreeTags: ["Dairy-Free", "Soy-Free", "Gluten-Free"],
    replacesProduct: "Dairy Greek Yogurt / Sour Cream",
    imageUrl: "https://images.unsplash.com/photo-1528750997573-59b89d56f4f7?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "alt_wholesome_agave_nectar",
    name: "Wholesome Organic Fair Trade Blue Agave Nectar",
    brandOrVendor: "Wholesome Sweeteners",
    category: "Organic Plant Sweetener",
    description: "100% pure organic nectar cold-extracted from Mexican blue agave tequilana plants. Naturally low glycemic index.",
    whyItIsGreat: "Delicious natural 100% plant-based liquid sweetener that substitutes for honey without interfering with pollinator bee colonies.",
    purity: 100,
    certifications: ["USDA Organic", "Fair Trade Certified", "Certified Vegan", "Non-GMO"],
    price: "Check Local Store / Market Price",
    sourceUrl: "https://www.wholesomesweet.com",
    allergenFreeTags: ["Bee-Free", "Gluten-Free", "Soy-Free", "Nut-Free"],
    replacesProduct: "Raw Honey / Refined Sugar",
    imageUrl: "https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "alt_nutiva_organic_coconut_oil",
    name: "Nutiva Organic Cold-Pressed Virgin Coconut Oil",
    brandOrVendor: "Nutiva",
    category: "Plant Cooking Fat",
    description: "Freshly cold-pressed from organic coconuts within hours of harvest. Rich in medium chain triglycerides (MCTs).",
    whyItIsGreat: "Replaces lard, tallow, and butter in high-heat sautéing and baking with zero animal fats and high thermal stability.",
    purity: 100,
    certifications: ["USDA Organic", "Non-GMO Project Verified", "Fair Trade Certified"],
    price: "Check Local Store / Market Price",
    sourceUrl: "https://www.nutiva.com",
    allergenFreeTags: ["Dairy-Free", "Lard-Free", "Soy-Free"],
    replacesProduct: "Lard / Tallow / Ghee",
    imageUrl: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=600&q=80"
  }
];

/**
 * Advanced Search Engine Relevance & SEO Ranking Calculator
 * Evaluates exact match, token completeness, semantic categories, and eliminates false positives.
 */
export function calculateProductSeoRelevance(
  product: { name: string; description: string; category: string; vendor: string; keywords: string[] },
  query: string
): { isMatch: boolean; score: number; matchReasons: string[] } {
  const qClean = (query || '').toLowerCase().trim();
  const qWords = qClean.split(/\s+/).filter(w => w.length > 2);
  const stopWords = new Set(["organic", "certified", "pure", "best", "shop", "buy", "natural", "fresh", "the", "and", "for", "with", "all", "good", "local"]);
  const substantiveWords = qWords.filter(w => !stopWords.has(w));
  const targetWords = substantiveWords.length > 0 ? substantiveWords : qWords;

  if (targetWords.length === 0) {
    return { isMatch: true, score: 50, matchReasons: ["General Organic Search"] };
  }

  const nameLower = (product.name || '').toLowerCase();
  const catLower = (product.category || '').toLowerCase();
  const vendorLower = (product.vendor || '').toLowerCase();
  const descLower = (product.description || '').toLowerCase();
  const kwLower = (product.keywords || []).map(k => k.toLowerCase());

  // Strict anti-junk filter
  if (
    nameLower.includes('test') ||
    nameLower.includes('lorem') ||
    nameLower.includes('foo') ||
    nameLower.includes('bar') ||
    nameLower.includes('placeholder') ||
    nameLower.length < 3 ||
    /^\d+$/.test(nameLower) ||
    descLower.includes('lorem ipsum') ||
    descLower.includes('test result')
  ) {
    return { isMatch: false, score: 0, matchReasons: [] };
  }

  let score = 0;
  const matchReasons: string[] = [];

  // 1. Exact phrase match in Title (+100)
  if (nameLower.includes(qClean)) {
    score += 100;
    matchReasons.push("Exact Title Match");
  } else if (targetWords.length > 1 && nameLower.includes(targetWords.join(" "))) {
    score += 90;
    matchReasons.push("Target Phrase Match");
  }

  // 2. Exact phrase in Keywords (+60)
  if (kwLower.some(k => k === qClean || k.includes(qClean))) {
    score += 60;
    matchReasons.push("Keyword Tag Match");
  }

  // 3. Exact phrase in Category (+50)
  if (catLower.includes(qClean)) {
    score += 50;
    matchReasons.push("Category Match");
  }

  // 4. Token match across title
  let nameTokenMatches = 0;
  targetWords.forEach(w => {
    if (nameLower.includes(w)) nameTokenMatches++;
  });
  if (nameTokenMatches === targetWords.length) {
    score += 50;
    matchReasons.push("All Search Words in Title");
  } else if (nameTokenMatches > 0) {
    score += nameTokenMatches * 25;
  }

  // 5. Distinctive head word check (prevents "oil" matching peanuts when searching "olive oil")
  if (targetWords.length > 1) {
    const primaryWord = targetWords[0]; // e.g. "olive" in "olive oil", "peanut" in "peanut butter", "apple" in "apple cider"
    const hasPrimaryWord = nameLower.includes(primaryWord) || 
                           catLower.includes(primaryWord) || 
                           kwLower.some(k => k.includes(primaryWord));
    if (!hasPrimaryWord) {
      // If primary distinct word is completely absent, reject this irrelevant product
      return { isMatch: false, score: 0, matchReasons: [] };
    }
  }

  // 6. Keywords token match
  let kwMatches = 0;
  targetWords.forEach(w => {
    if (kwLower.some(k => k.includes(w))) kwMatches++;
  });
  score += kwMatches * 15;

  // 7. Vendor match
  if (targetWords.some(w => vendorLower.includes(w))) {
    score += 20;
    matchReasons.push("Brand / Farm Match");
  }

  // 8. Description match (only adds score if already partially matching)
  if (score > 0 && targetWords.some(w => descLower.includes(w))) {
    score += 10;
  }

  const isMatch = score >= 30;
  return { isMatch, score, matchReasons };
}

export function searchCuratedProducts(
  query: string,
  userLocation: { latitude: number; longitude: number } | null = null,
  isVeganUser: boolean = false,
  userAllergies: string[] = []
): {
  products: CuratedProduct[];
  veganAlternatives: CuratedVeganAlternative[];
  isNonVeganSearch: boolean;
  nonVeganReason: string;
} {
  const q = (query || '').toLowerCase().trim();
  const rawWords = q.split(/\s+/).filter(w => w.length > 2);
  const stopWords = new Set(["organic", "certified", "pure", "best", "shop", "buy", "natural", "fresh", "the", "and", "for", "with", "all", "good", "local"]);
  const substantiveWords = rawWords.filter(w => !stopWords.has(w));
  const searchWords = substantiveWords.length > 0 ? substantiveWords : rawWords;

  // Check if search contains animal keywords
  const animalKeywords = ["meat", "beef", "chicken", "pork", "steak", "butter", "milk", "cheese", "ghee", "egg", "eggs", "honey", "dairy", "whey", "collagen", "bone broth", "tallow", "leather", "fish", "salmon"];
  const isNonVeganQuery = animalKeywords.some(ak => q.includes(ak));

  const scoredProducts: { product: CuratedProduct; score: number }[] = [];

  CURATED_ORGANIC_PRODUCTS.forEach(p => {
    if (isVeganUser && !p.isVegan) return;
    
    // Check allergy exclusions
    if (userAllergies && userAllergies.length > 0 && p.containsAllergens) {
      const hasConflict = userAllergies.some(allergen => 
        p.containsAllergens?.some(ca => ca.toLowerCase() === allergen.toLowerCase())
      );
      if (hasConflict) return;
    }

    // Evaluate SEO relevance
    const relevance = calculateProductSeoRelevance(p, q);
    if (!relevance.isMatch) return;

    let finalScore = relevance.score;
    // Boost location if user coordinates near Moncton or product is local
    if (p.isLocal) finalScore += 50;
    // Boost purity
    finalScore += p.purity * 0.2;

    scoredProducts.push({ product: p, score: finalScore });
  });

  // Sort by SEO relevance & location & purity
  scoredProducts.sort((a, b) => {
    if (a.product.isLocal && !b.product.isLocal) return -1;
    if (!a.product.isLocal && b.product.isLocal) return 1;
    if (b.score !== a.score) return b.score - a.score;
    return b.product.purity - a.product.purity;
  });

  const matched = scoredProducts.map(sp => sp.product);

  // Select suitable vegan alternatives
  let relevantAlts = CURATED_VEGAN_ALTERNATIVES.filter(alt => {
    if (isNonVeganQuery) {
      return searchWords.some(w => alt.replacesProduct.toLowerCase().includes(w) || alt.category.toLowerCase().includes(w));
    }
    return true;
  });

  if (relevantAlts.length < 3) {
    relevantAlts = CURATED_VEGAN_ALTERNATIVES.slice(0, 3);
  } else {
    relevantAlts = relevantAlts.slice(0, 3);
  }

  const isNonVeganSearch = isNonVeganQuery || matched.some(p => !p.isVegan);
  const nonVeganReason = isNonVeganSearch ? "Query or results include animal-derived items (dairy, honey, eggs, or meat). See 100% plant-based organic swaps below." : "";

  return {
    products: matched,
    veganAlternatives: relevantAlts,
    isNonVeganSearch,
    nonVeganReason
  };
}
