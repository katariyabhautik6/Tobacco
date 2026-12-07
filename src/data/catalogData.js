import heroLeavesImg from '../assets/images/hero-leaves.jpg';
import royalTinImg from '../assets/images/royal-blend-tin.jpg';
import darkRoastImg from '../assets/images/dark-roast.jpg';
import amberBlendImg from '../assets/images/amber-blend.jpg';
import goldenVirginiaImg from '../assets/images/golden-virginia.jpg';
import royalPouchImg from '../assets/images/royal-blend-pouch.jpg';
import pipeTinReserveImg from '../assets/images/pipe-tin-reserve.jpg';

import cigarsCategoryImg from '../assets/images/cigars-category.jpg';
import cigarRobustoImg from '../assets/images/cigar-robusto.jpg';
import cigarChurchillImg from '../assets/images/cigar-churchill.jpg';
import cigarCoronaImg from '../assets/images/cigar-corona.jpg';
import cigarPigtailCoronaImg from '../assets/images/cigar-pigtail-corona.jpg';
import cigarTorpedoImg from '../assets/images/cigar-torpedo.jpg';
import cigarToroImg from '../assets/images/cigar-toro.jpg';
import cigarPetitPackImg from '../assets/images/cigar-petit-pack.jpg';

import burleyLeafImg from '../assets/images/burley-leaf.jpg';
import cigRedPhoto from '../assets/images/cigarettes-red.jpg';
import cigRedAngledImg from '../assets/images/cig-pack-red-angled.jpg';
import cigMintPhoto from '../assets/images/cigarettes-mint.jpg';
import cigGoldCreamImg from '../assets/images/cig-pack-gold-cream.jpg';
import cigTurquoiseCraftImg from '../assets/images/cig-pack-turquoise-craft.jpg';
import cigCobaltBlueImg from '../assets/images/cig-pack-cobalt-blue.jpg';
import cigWhiteRecessedImg from '../assets/images/cig-pack-white-recessed.jpg';
import cigYellowNaturalImg from '../assets/images/cig-pack-yellow-natural.jpg';
import cigCharcoalBlackImg from '../assets/images/cig-pack-charcoal-black.jpg';
import cigEmeraldMentholImg from '../assets/images/cig-pack-emerald-menthol.jpg';
import cigBurgundyReserveImg from '../assets/images/cig-pack-burgundy-reserve.jpg';

import cigarillosPhoto from '../assets/images/cigarillos.jpg';
import smokelessTinPhoto from '../assets/images/smokeless-tin.jpg';
import nicotinePouchesPhoto from '../assets/images/nicotine-pouches.jpg';
import pouchCanMintTealImg from '../assets/images/pouch-can-mint-teal.jpg';
import pouchBoxCinnamonRectImg from '../assets/images/pouch-box-cinnamon-rect.jpg';
import pouchCanCitrusGoldImg from '../assets/images/pouch-can-citrus-gold.jpg';
import pouchCanWhiteTowerImg from '../assets/images/pouch-can-white-tower.jpg';

import hookahShishaPhoto from '../assets/images/hookah-shisha.jpg';
import vapeDevicesPhoto from '../assets/images/vape-devices.jpg';
import tobaccoWrapsPhoto from '../assets/images/tobacco-wraps.jpg';

export const BRAND_INFO = {
  name: 'FLAVOR & LEAF',
  tagline: 'ESTD 1881 • US Express Tobacco Storefront',
  ageNotice: 'FOR ADULTS 21+ ONLY. US Age-Verified Express Dispatch & Doorstep ID Check.',
  regulatoryNotice:
    'SURGEON GENERAL WARNING: Tobacco & nicotine products contain nicotine. Nicotine is an addictive chemical.',
  representativeNotice: 'Adult Signature Required upon US delivery.'
};

export const HERO_DATA = {
  eyebrow: 'US EXPRESS • 25–40 MIN DELIVERY',
  title: 'Artisan Cigars, Cigarettes & Smoke',
  subtitle: 'All 10 US tobacco & smoke collections (328 brands) — fast doorstep dispatch.',
  ctaLabel: 'Shop All 328 Brands',
  image: heroLeavesImg
};

export const HIGHLIGHT_CATALOG_CARD = {
  badge: 'RESERVE',
  eyebrow: 'HOUSE FAVORITE',
  title: 'Cohiba',
  subtitle: '$28.50 • Quick Add',
  counter: '25m',
  image: cigarRobustoImg
};

export const FEATURED_PRODUCT = {
  id: 'cigar-cohiba',
  categoryId: 'cigars',
  categoryLabel: 'Cigars',
  name: 'Cohiba',
  price: '$28.50',
  packSize: '5×49 Stick',
  strength: 'Medium-Full',
  deliveryTag: '25m Express',
  category: 'Cigars',
  description:
    'Signature Dominican long-filler draped in rich West African Cameroon wrapper for balanced spice and oak depth.',
  packaging: 'Humidor Sleeve / Box',
  cureMethod: 'Triple-Aged Cameroon',
  formatSpec: '5.0" × 49 Robusto',
  curingSpec: 'Cameroon Shade Wrapper',
  origin: 'Dominican Republic',
  flavorNotes: 'Roasted Espresso, Leather & Cedar',
  manufacturer: 'Cohiba USA',
  image: cigarRobustoImg
};

export const CATEGORY_CARDS = [
  {
    id: 'cigar-cohiba',
    categoryId: 'cigars',
    categoryLabel: 'Cigars',
    name: 'Cohiba',
    price: '$28.50',
    packSize: '5×49 Stick',
    strength: 'Medium-Full',
    classification: 'Cameroon Wrapper',
    shortDesc: 'Signature Robusto handmade with aged Dominican filler.',
    formatSpec: '5.0" × 49 Robusto',
    curingSpec: 'Aged Cameroon Leaf',
    packagingSpec: 'Cedar Humidor Sleeve',
    origin: 'Dominican Republic',
    flavorNotes: 'Roasted Oak, Espresso & Cedar',
    manufacturer: 'Cohiba USA',
    image: cigarRobustoImg,
    profile: { notes: 'Dark Cedar, Espresso & Creamy Spice', moistureIndex: 69, body: 4, density: 4, aroma: 5 }
  },
  {
    id: 'cig-marlboro',
    categoryId: 'cigarettes',
    categoryLabel: 'Cigarettes',
    name: 'Marlboro',
    price: '$11.45',
    packSize: '20-Ct Box',
    strength: 'Full Flavor',
    classification: 'King Size 84mm',
    shortDesc: 'Classic American full-flavor blend in a rigid 20-count box.',
    formatSpec: '84mm Cork Filter',
    curingSpec: 'Flue & Burley Blend',
    packagingSpec: '20-Ct Flip Box',
    origin: 'Richmond, Virginia, USA',
    flavorNotes: 'Toasted Virginia & Robust Finish',
    manufacturer: 'Philip Morris USA',
    image: cigRedPhoto,
    profile: { notes: 'Bold Virginia Leaf & Crisp Cork Draw', moistureIndex: 44, body: 4, density: 4, aroma: 3 }
  },
  {
    id: 'pipe-captain-black',
    categoryId: 'pipe-tobacco',
    categoryLabel: 'Pipe Tobacco',
    name: 'Captain Black',
    price: '$14.50',
    packSize: '42g Vacuum Tin',
    strength: 'Mild-Medium',
    classification: 'Aromatic Cavendish',
    shortDesc: 'America’s classic Black Cavendish, Burley & Golden Virginia mix.',
    formatSpec: 'Coarse Ribbon Blend',
    curingSpec: 'Steamed Cavendish & Flue',
    packagingSpec: '42g Vacuum Tin',
    origin: 'Virginia, USA',
    flavorNotes: 'Vanilla Bean, Caramel & Honey',
    manufacturer: 'Scandinavian Tobacco US',
    image: royalTinImg,
    profile: { notes: 'Warm Vanilla, Smooth Honey & Sweet Leaf', moistureIndex: 52, body: 3, density: 3, aroma: 5 }
  },
  {
    id: 'pouch-zyn',
    categoryId: 'nicotine-pouches',
    categoryLabel: 'Pouches',
    name: 'ZYN',
    price: '$5.99',
    packSize: '15-Pouch Can',
    strength: '6mg Crisp Mint',
    classification: 'Tobacco-Leaf Free',
    shortDesc: 'Dry crisp white nicotine pouches crafted for discrete freshness.',
    formatSpec: '15 Portion Pouches',
    curingSpec: 'Food-Grade Nicotine Salt',
    packagingSpec: '15-Ct Fresh Seal Can',
    origin: 'Owensboro, Kentucky, USA',
    flavorNotes: 'Icy Menthol & Peppermint',
    manufacturer: 'Swedish Match North America',
    image: pouchCanMintTealImg,
    profile: { notes: 'Crisp Glacier Peppermint & Clean Finish', moistureIndex: 34, body: 3, density: 2, aroma: 4 }
  }
];

function slugify(str) {
  return String(str)
    .toLowerCase()
    .replace(/['’&]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

function buildFromBrandList(prefix, categoryId, categoryLabel, defaults, imagePool, items) {
  return items.map((entry, idx) => {
    const isArray = Array.isArray(entry);
    const name = isArray ? entry[0] : entry;
    const explicitId = isArray && entry[1] ? entry[1] : `${prefix}-${slugify(name)}`;
    const price = isArray && entry[2] ? entry[2] : defaults.prices[idx % defaults.prices.length];
    const packSize = isArray && entry[3] ? entry[3] : defaults.packs[idx % defaults.packs.length];
    const strength = isArray && entry[4] ? entry[4] : defaults.strengths[idx % defaults.strengths.length];
    const formatSpec = isArray && entry[5] ? entry[5] : defaults.formats[idx % defaults.formats.length];
    const flavorNotes = isArray && entry[6] ? entry[6] : defaults.notes[idx % defaults.notes.length];
    const img = isArray && entry[7] ? entry[7] : imagePool[idx % imagePool.length];

    return {
      id: explicitId,
      categoryId,
      categoryLabel,
      name,
      price,
      packSize,
      strength,
      deliveryTag: idx % 3 === 0 ? '20m Express' : '25m Express',
      classification: `${categoryLabel} • ${strength}`,
      shortDesc: `${flavorNotes} in ${packSize}.`,
      description: `${name} crafted for US express retail dispatch — packaged in ${packSize} featuring ${flavorNotes.toLowerCase()}.`,
      formatSpec,
      curingSpec: defaults.curing,
      packagingSpec: packSize,
      origin: defaults.origin,
      flavorNotes,
      manufacturer: name,
      regulatoryContext: defaults.reg,
      image: img
    };
  });
}

// 1. Cigarettes (59 brands exact)
const CIGARETTE_ITEMS = buildFromBrandList(
  'cig',
  'cigarettes',
  'Cigarettes',
  {
    curing: 'US Flue, Oriental & Burley Leaf',
    origin: 'Virginia & North Carolina, USA',
    reg: 'US Surgeon General health warning compliant.',
    prices: ['$11.45', '$12.25', '$11.10', '$9.85', '$10.60', '$9.90', '$12.80', '$13.40', '$8.95', '$9.40'],
    packs: ['20-Ct Box', '20-Ct 100s', '20-Ct Soft Pack', '20-Ct Gold Box', '20-Ct Slims'],
    strengths: ['Full Flavor', 'Crisp Menthol', 'Smooth Gold', 'Lights 100s', 'Mellow Blend'],
    formats: ['84mm Cork Filter', '100mm Filtered', '84mm Cooling Tip', '84mm Recessed Filter', '100mm Slim Draw'],
    notes: [
      'Classic Toasted Virginia',
      'Brisk Icy Menthol Leaf',
      'Turkish & Domestic Blend',
      'Smooth Bright Flue-Cured',
      'Slow-Burn American Burley'
    ]
  },
  [
    cigRedPhoto,
    cigEmeraldMentholImg,
    cigCobaltBlueImg,
    cigGoldCreamImg,
    cigRedAngledImg,
    cigBurgundyReserveImg,
    cigYellowNaturalImg,
    cigWhiteRecessedImg,
    cigTurquoiseCraftImg,
    cigMintPhoto,
    cigCharcoalBlackImg
  ],
  [
    ['Marlboro', 'cig-marlboro', '$11.45', '20-Ct Box', 'Full Flavor', '84mm Cork Filter', 'Classic Toasted Virginia', cigRedPhoto],
    ['Newport', 'cig-newport', '$12.25', '20-Ct Box', 'Crisp Menthol', '84mm Cooling Filter', 'Brisk Icy Menthol', cigEmeraldMentholImg],
    ['Camel', 'cig-camel', '$11.60', '20-Ct Box', 'Medium Rich', '84mm Turkish Blend', 'Turkish & Domestic Leaf', cigCobaltBlueImg],
    ['Pall Mall', 'cig-pall-mall', '$9.85', '20-Ct 100s', 'Slow Burn', '100mm Filtered', 'Long-Draw Classic Blend', cigGoldCreamImg],
    ['Winston', 'cig-winston', '$10.60', '20-Ct Box', 'Additive-Free', '84mm Hard Pack', '100% Pure American Tobacco', cigRedAngledImg],
    ['L&M', 'cig-lm', '$9.90', '20-Ct Box', 'Full Flavor', '84mm Filter', 'Balanced Domestic Blend', cigBurgundyReserveImg],
    ['Basic', 'cig-basic', '$9.50', '20-Ct 100s', 'Mellow Gold', '100mm Box', 'Smooth Everyday Virginia', cigYellowNaturalImg],
    'Chesterfield',
    ['Parliament', 'cig-parliament', '$12.80', '20-Ct Box', 'Smooth Lights', '84mm Recessed Filter', 'Clean Recessed Charcoal Draw', cigWhiteRecessedImg],
    ['Virginia Slims', 'cig-virginia-slims', '$12.60', '20-Ct 120s', 'Ultra Slim', '120mm Luxury Slim', 'Delicate Bright Virginia', cigWhiteRecessedImg],
    ['Kool', 'cig-kool', '$11.30', '20-Ct Box', 'Full Menthol', '84mm Cooling Box', 'Rich Peppermint Leaf', cigMintPhoto],
    ['Salem', 'cig-salem', '$11.40', '20-Ct Box', 'Fresh Menthol', '84mm Menthol', 'Crisp Smooth Spearmint', cigEmeraldMentholImg],
    ['Lucky Strike', 'cig-lucky-strike', '$9.95', '20-Ct Box', 'Toasted Rich', '84mm Cork Filter', 'Signature Heat-Toasted Reserve', cigBurgundyReserveImg],
    'Kent',
    'Doral',
    'USA Gold',
    'Maverick',
    'Sonoma',
    'Merit',
    ['Benson & Hedges', 'cig-benson-hedges', '$13.20', '20-Ct 100s', 'Deluxe Gold', '100mm Gold Box', 'Refined Virginia Aromatic', cigGoldCreamImg],
    ['Natural American Spirit', 'cig-american-spirit', '$13.40', '20-Ct Box', '100% Organic', '84mm Craft Leaf', 'Pure Additive-Free Whole Leaf', cigTurquoiseCraftImg],
    'Montego',
    'Pyramid',
    'Liggett Select',
    'Grand Prix',
    'Eve',
    'Capri',
    'Misty',
    'Tareyton',
    'Vantage',
    'True',
    'GPC',
    'Old Gold',
    'Now',
    'More',
    'Carlton',
    'Eclipse',
    'Cheyenne',
    'Decade',
    'Aura',
    'Seneca',
    'Opal',
    'King Mountain',
    'Native',
    'Mohawk',
    'Great Country',
    'Signal',
    'Wings',
    'Export A',
    'LD',
    'Crowns',
    'Fortuna',
    'Montclair',
    'Rave',
    'VLN',
    'Wildhorse',
    'Traffic',
    '1839',
    'Ultra Buy'
  ]
);

// 2. Cigars (62 brands exact)
const PREMIUM_CIGAR_ITEMS = buildFromBrandList(
  'cigar',
  'cigars',
  'Cigars',
  {
    curing: 'Aged Long-Filler & Natural Leaf',
    origin: 'Dominican / Nicaragua / US Wrapper',
    reg: 'US FDA cigar warning & adult signature delivery.',
    prices: ['$14.80', '$16.90', '$18.50', '$21.40', '$15.90', '$24.50', '$8.90', '$12.40'],
    packs: ['5×50 Robusto', '6×52 Toro', '7×48 Churchill', '5.5×54 Torpedo', '5-Ct Tin/Pouch'],
    strengths: ['Medium-Full', 'Full Bodied', 'Medium Smooth', 'Mild Connecticut', 'Dark Maduro'],
    formats: ['Hand-Rolled Toro', 'Box-Pressed Robusto', 'Tapered Torpedo', 'Wood-Tip / Foil', 'Classic Corona'],
    notes: [
      'Roasted Espresso & Cedar',
      'Dark Cocoa & Baking Spice',
      'Sweet Cedar & Almond',
      'Honeyed Cream & Oak',
      'Earthy Molasses & Pepper'
    ]
  },
  [
    cigarPetitPackImg,
    cigarCoronaImg,
    cigarPigtailCoronaImg,
    cigarChurchillImg,
    cigarToroImg,
    cigarTorpedoImg,
    cigarsCategoryImg,
    cigarRobustoImg
  ],
  [
    ['Backwoods', 'cigar-backwoods', '$7.99', '5-Ct Broadleaf', 'Rustic Medium', 'Natural Broadleaf', 'Wild Honey & Aged Leaf', cigarPetitPackImg],
    ['Black & Mild', 'cigar-black-mild', '$5.49', '5-Ct Pack', 'Smooth Mild', 'Wood Tip Pipe Blend', 'Sweet Vanilla Cavendish', cigarCoronaImg],
    'Swisher Sweets',
    'Dutch Masters',
    'White Owl',
    'Phillies',
    'Garcia y Vega',
    'Game',
    'Good Times',
    'Al Capone',
    'Antonio y Cleopatra',
    'Blackstone',
    'Captain Black',
    'Cheyenne',
    'Djarum',
    'El Producto',
    'King Edward',
    'Optimo',
    'Pom Pom',
    'Prime Time',
    'Jackpot',
    'Hav-A-Tampa',
    'Muriel',
    "Middleton's",
    "305's",
    'Acid',
    ['Arturo Fuente', 'cigar-fuente', '$19.50', '7×48 Stick', 'Medium', 'Hemingway Classic', 'Aged Cedar & Baking Spice', cigarChurchillImg],
    ['Davidoff', 'cigar-davidoff', '$32.00', '6×38 Stick', 'Mild-Medium', 'Signature Panetela', 'Silk Floral & White Pepper', cigarPigtailCoronaImg],
    ['Ashton', 'cigar-ashton', '$21.40', '6×52 Stick', 'Medium-Full', 'Aged Maduro No. 40', 'Dark Cocoa & Molasses', cigarToroImg],
    ['Padron', 'cigar-padron', '$24.50', '6×52 Stick', 'Full Bodied', '1964 Anniversary', 'Rich Espresso & Earth', cigarToroImg],
    ['Oliva', 'cigar-oliva', '$16.90', '5.5×52 Stick', 'Full Bodied', 'Serie V Melanio', 'Dark Chocolate & Coffee', cigarTorpedoImg],
    ['Rocky Patel', 'cigar-rocky-patel', '$17.40', '6.5×52 Stick', 'Medium-Full', 'Decade Reserve', 'Black Cherry & Espresso', cigarChurchillImg],
    ['My Father', 'cigar-my-father', '$18.25', '6.1×52 Stick', 'Full Bold', 'Le Bijou 1922', 'Pepper, Raisin & Cocoa', cigarsCategoryImg],
    ['Montecristo', 'cigar-montecristo', '$22.00', '6.1×52 Stick', 'Medium', 'Classic No. 2 Torpedo', 'Sweet Cedar & Almond', cigarTorpedoImg],
    ['Romeo y Julieta', 'cigar-romeo', '$18.75', '5×50 Stick', 'Medium', '1875 Bully Corona', 'Toasted Nut & Warm Cream', cigarCoronaImg],
    ['Cohiba', 'cigar-cohiba', '$28.50', '5×49 Stick', 'Medium-Full', 'Red Dot Robusto', 'Roasted Espresso & Oak', cigarRobustoImg],
    ['Partagas', 'cigar-partagas', '$29.90', '5-Ct Tin Pack', 'Full Bodied', 'Black Label Tin', 'Dark Mocha & Black Pepper', cigarPetitPackImg],
    'Perdomo',
    'Drew Estate',
    'CAO',
    'Macanudo',
    'Gurkha',
    'Alec Bradley',
    'La Gloria Cubana',
    'La Flor Dominicana',
    'Joya de Nicaragua',
    'Tatuaje',
    'Kristoff',
    'Punch',
    'Hoyo de Monterrey',
    'Brick House',
    'Nub',
    'E.P. Carrillo',
    'Plasencia',
    'Aganorsa Leaf',
    'Espinosa',
    'Gran Habano',
    'Foundation Cigar Company',
    'Casa Carrillo',
    'Viaje',
    'Micallef',
    'West Tampa Tobacco Company'
  ]
);

// 3. Pouches (18 brands exact)
const NICOTINE_POUCH_ITEMS = buildFromBrandList(
  'pouch',
  'nicotine-pouches',
  'Pouches',
  {
    curing: 'Tobacco-Leaf-Free Pharmaceutical Nicotine',
    origin: 'US & Nordic Clean Formulation',
    reg: 'Adult oral nicotine product. Contains addictive nicotine.',
    prices: ['$5.99', '$6.49', '$4.79', '$5.49', '$4.99', '$5.69'],
    packs: ['15-Pouch Can', '20-Pouch Can', '20-Pouch Pocket Box', '15-Ct Slim Can'],
    strengths: ['6mg Cool Mint', '9mg Citrus Chill', '4mg Cinnamon', '8mg Wintergreen', '12mg Strong'],
    formats: ['Dry White Portions', 'Moist Slim Pouches', 'Compact Mini Box', 'Capsule Burst'],
    notes: [
      'Crisp Glacier Peppermint',
      'Long-Lasting Wintergreen',
      'Warm Spiced Cinnamon',
      'Zesty Citrus & Ice',
      'Clean Espresso Berry Burst'
    ]
  },
  [
    pouchCanMintTealImg,
    pouchBoxCinnamonRectImg,
    pouchCanCitrusGoldImg,
    pouchCanWhiteTowerImg,
    nicotinePouchesPhoto
  ],
  [
    ['ZYN', 'pouch-zyn', '$5.99', '15-Pouch Can', '6mg Cool Mint', 'Dry White Portions', 'Crisp Peppermint & Menthol', pouchCanMintTealImg],
    'ZYN ULTRA',
    ['on!', 'pouch-on', '$4.79', '20-Pouch Box', '4mg Cinnamon', 'Compact Mini Box', 'Warm Spiced Cinnamon', pouchBoxCinnamonRectImg],
    'on! PLUS',
    ['VELO', 'pouch-velo', '$5.49', '20-Pouch Can', '7mg Peppermint', 'Sleek White Slim', 'Cool Pure Peppermint', pouchCanCitrusGoldImg],
    ['Rogue', 'pouch-rogue', '$5.49', '20-Pouch Can', '6mg Wintergreen', 'Moist Soft Pouches', 'Long-Lasting Wintergreen', nicotinePouchesPhoto],
    'Lucy',
    ['FRE', 'pouch-fre', '$5.69', '20-Pouch Can', '12mg Sweet', 'Tall Fresh Seal Can', 'Clean Smooth Sweetness', pouchCanWhiteTowerImg],
    'ALP',
    'Sesh',
    'Zone',
    'Grizzly',
    'Black Buffalo',
    'CLEW',
    'Juice Head',
    'Dryft',
    'NIIN',
    'Nic Nac'
  ]
);

// 4. Pipe Tobacco (19 brands exact)
const PIPE_TOBACCO_ITEMS = buildFromBrandList(
  'pipe',
  'pipe-tobacco',
  'Pipe Tobacco',
  {
    curing: 'Flue, Cavendish, Virginia & Latakia Cured',
    origin: 'Virginia / Denmark / UK / USA',
    reg: 'US 21 CFR Part 1140 pipe tobacco standards.',
    prices: ['$14.50', '$18.90', '$15.95', '$21.50', '$14.20', '$16.80', '$22.90'],
    packs: ['42g Vacuum Tin', '50g Collector Tin', '50g Sealed Pouch', '57g Vintage Tin'],
    strengths: ['Mild Aromatic', 'Medium Flake', 'English Mild', 'Full Virginia', 'Classic Burley'],
    formats: ['Cavendish & Virginia', 'Ribbon Cut', 'Pressed Flake', 'Crumble Plug'],
    notes: [
      'Rich Vanilla Bean & Honey',
      'Creamy Bourbon Caramel',
      'Smoky Latakia & Oriental',
      'Aged Virginia & Perique Fig',
      'Warm Nutty Burley & Cocoa'
    ]
  },
  [royalTinImg, amberBlendImg, pipeTinReserveImg, darkRoastImg, royalPouchImg],
  [
    ['Captain Black', 'pipe-captain-black', '$14.50', '42g Tin', 'Mild Aromatic', 'Cavendish & Virginia', 'Rich Vanilla & Honey', royalTinImg],
    ['Lane Limited', 'pipe-lane-limited', '$15.95', '50g Tin', 'Mild Classic', 'Golden Cavendish Reserve', 'Toasted Caramel & Vanilla', pipeTinReserveImg],
    ['Mac Baren', 'pipe-mac-baren', '$18.90', '50g Tin', 'Medium Flake', 'Vanilla Cream Loose', 'Creamy Bourbon Vanilla', amberBlendImg],
    'Sutliff',
    'Cornell & Diehl',
    'G. L. Pease',
    ['Peterson', 'pipe-peterson', '$21.50', '50g Tin', 'English Mild', 'Early Morning Ribbon', 'Bright Oriental & Latakia', darkRoastImg],
    ['Amphora', 'pipe-amphora', '$15.40', '50g Pouch', 'Cavendish', 'Original Sealed Pouch', 'Warm Cocoa & Dried Fruit', royalPouchImg],
    'Carter Hall',
    'Prince Albert',
    'Half and Half',
    'Sir Walter Raleigh',
    'Seattle Pipe Club',
    'Hearth & Home',
    'Erinmore',
    'Davidoff',
    'Dunhill',
    'Escudo',
    'McClelland'
  ]
);

// 5. Cigarillos (31 brands exact)
const CIGARILLO_ITEMS = buildFromBrandList(
  'cigarillo',
  'cigarillos',
  'Cigarillos',
  {
    curing: 'Natural & Sweet Leaf Wrapper',
    origin: 'US Blended & Flavored',
    reg: 'US cigarillo packaging & adult delivery check.',
    prices: ['$2.49', '$2.29', '$2.59', '$4.49', '$7.99', '$9.49'],
    packs: ['2-Ct Foil Pouch', '5-Ct Broadleaf', '10-Ct Tin', 'Single / 2-Pk Wood Tip'],
    strengths: ['Mild Sweet', 'Smooth Natural', 'Aromatic', 'Medium Leaf', 'Honey Bourbon'],
    formats: ['Sweet Tip Cigarillo', 'Natural Broadleaf', 'Wood-Tip Pipe Cut', 'Filtered Little Cigar'],
    notes: [
      'Sweet Honey & Berry Leaf',
      'Aromatic Cavendish Pipe Aroma',
      'Rustic Natural Broadleaf',
      'Cognac & Vanilla Cream'
    ]
  },
  [cigarillosPhoto, cigarPetitPackImg, cigarCoronaImg, burleyLeafImg, cigCharcoalBlackImg],
  [
    ['Swisher Sweets', 'cigarillo-swisher', '$2.49', '2-Ct Foil', 'Mild Sweet', 'Original Sweet Tip', 'Sweet Honey & Cherry Notes', cigarillosPhoto],
    'Black & Mild',
    'Game',
    'Dutch Masters',
    'Backwoods',
    'White Owl',
    'Phillies',
    'Garcia y Vega',
    'Good Times',
    'Optimo',
    'Al Capone',
    '4 Kings',
    'Jackpot',
    'City Life',
    'Swisher BLK',
    'Swisher Leaf',
    'Zig-Zag',
    'Djarum',
    'Prime Time',
    "305's",
    'Cheyenne',
    'Fronto King',
    'Acid',
    'Java',
    'Drew Estate',
    'Tatiana',
    'CAO',
    'Cohiba',
    'Arturo Fuente',
    'Romeo y Julieta',
    'Montecristo'
  ]
);

// 6. Smokeless Tobacco (25 brands exact)
const SMOKELESS_ITEMS = buildFromBrandList(
  'smokeless',
  'smokeless-tobacco',
  'Smokeless Tobacco',
  {
    curing: 'Fire-Cured & Fermented Oral Cut',
    origin: 'Kentucky, Tennessee & Sweden',
    reg: 'US Smokeless Health Education Act warning compliant.',
    prices: ['$8.95', '$7.45', '$8.65', '$6.49', '$11.90', '$9.20'],
    packs: ['34g Tin Can', '3oz Loose Pouch', '24-Portion Snus Tin', '15-Pouch Frost Tin'],
    strengths: ['Full Straight', 'Wintergreen LC', 'Classic Mint', 'Loose Leaf Chew', 'Swedish Snus'],
    formats: ['Long Cut Moist', 'Fine Cut Snuff', 'Sweet Loose Leaf', 'Portion Snus'],
    notes: [
      'Rich Fire-Cured & Molasses',
      'Bold Crisp Wintergreen',
      'Sweet Raisin & Honey Leaf',
      'Bergamot, Tea & Frost Mint'
    ]
  },
  [smokelessTinPhoto, burleyLeafImg, royalPouchImg, pouchCanWhiteTowerImg, pouchCanMintTealImg],
  [
    ['Copenhagen', 'smokeless-copenhagen', '$8.95', '34g Copper Can', 'Full Straight', 'Long Cut Straight', 'Rich Fire-Cured & Molasses', smokelessTinPhoto],
    'Skoal',
    'Grizzly',
    'Kodiak',
    'Longhorn',
    'Red Man',
    'Red Seal',
    "Stoker's",
    'Husky',
    'Levi Garrett',
    'Beech-Nut',
    'Timber Wolf',
    'Kayak',
    'Silver Creek',
    'Klondike',
    'Rooster',
    'Bruton',
    'Carhart',
    'Silver Dollar',
    'Garrett',
    'General Snus',
    'Camel Snus',
    'Skoal Snus',
    'Triumph',
    'Oliver Twist'
  ]
);

// 7. RYO (Roll Your Own) (23 brands exact)
const RYO_ITEMS = buildFromBrandList(
  'ryo',
  'rolling-tobacco',
  'RYO (Roll Your Own)',
  {
    curing: 'Precision Shag & Bright Virginia',
    origin: 'North Carolina, Kentucky & EU',
    reg: 'US Roll-Your-Own (RYO) federal excise stamped.',
    prices: ['$9.95', '$15.40', '$16.95', '$14.80', '$15.99', '$4.95'],
    packs: ['20g Pouch', '40g Tin/Pouch', '16oz Value Bag', 'Rolling & Tube Kit'],
    strengths: ['100% Organic', 'Halfzware Dark', 'Classic Turkish', 'Smooth Gold', 'Crisp Menthol'],
    formats: ['Fine Shag Cut', 'Golden Ribbon Bag', 'King Filter Papers', 'Injector Machine Ready'],
    notes: [
      'Clean Additive-Free Bright Leaf',
      'Rich Smoky Halfzware Shag',
      'Toasted Turkish & Domestic',
      'Smooth Honeyed Gold Blend'
    ]
  },
  [goldenVirginiaImg, royalPouchImg, tobaccoWrapsPhoto, burleyLeafImg, amberBlendImg],
  [
    'Bugler',
    'Drum',
    'Bali Shag',
    'Gambler',
    'Top',
    'Premier',
    "Kentucky's Best",
    ['Natural American Spirit', 'ryo-american-spirit', '$16.95', '40g Tin', '100% Organic', 'Fine Shag Cut', 'Clean Additive-Free Bright Leaf', goldenVirginiaImg],
    'Peter Stokkebye',
    '1839',
    'Our Advertiser',
    'Kite',
    'Midnight Special',
    'Manitou',
    'Ace',
    'Shield',
    'Traffic',
    'Ultra Buy',
    'Wildhorse',
    'Zig-Zag',
    'RAW',
    'OCB',
    'Top-O-Matic'
  ]
);

// 8. Shisha (40 brands exact)
const HOOKAH_ITEMS = buildFromBrandList(
  'shisha',
  'hookah-shisha',
  'Shisha',
  {
    curing: 'Honey & Glycerin Washed / Dark Burley',
    origin: 'UAE, Turkey, US & Craft Blends',
    reg: 'Adult hookah shisha molasses product.',
    prices: ['$18.50', '$23.90', '$21.50', '$25.90', '$19.50', '$22.80'],
    packs: ['250g Glass Jar', '250g Foil Tub', '200g Craft Tin', '125g Dark Leaf Jar'],
    strengths: ['Blonde Classic', 'Dark Burley', 'Arctic Ice', 'Exotic Fruit', 'Spiced Herb'],
    formats: ['Washed Virginia', 'Unwashed Dark Leaf', 'Heat-Tolerant Molasses', 'Juicy Cloud Cut'],
    notes: [
      'Sweet Two Apples & Anise',
      'Cool Blueberry & Glacier Mint',
      'Watermelon, Melon & Citrus Ice',
      'Rich Dark-Leaf Peppermint'
    ]
  },
  [hookahShishaPhoto, darkRoastImg, amberBlendImg, pipeTinReserveImg],
  [
    ['Al Fakher', 'shisha-al-fakher', '$19.50', '250g Glass Jar', 'Blonde Classic', 'Washed Virginia', 'Sweet Two Apples & Honey Mist', hookahShishaPhoto],
    'Starbuzz',
    'Adalya',
    'Fumari',
    'Tangiers',
    'Social Smoke',
    'Azure',
    'Trifecta',
    'Haze',
    'Fantasia',
    'Afzal',
    'Mazaya',
    'Nakhla',
    'Eternal Smoke',
    'Darkside',
    'MustHave',
    'Blackburn',
    'Serbetli',
    'Element',
    'Bonche',
    'Sebero',
    'Kraken',
    'Banger',
    'Sapphire Crown',
    'Starline',
    'Al-Waha',
    'Amaren',
    'Chabacco',
    'Deus',
    'Hookain',
    'Kismet Noir',
    'Jibiar',
    'Overdozz',
    'Nura',
    'Majalis',
    'Uncut',
    'Shisha Kartel',
    "Trofimoff's",
    'Satyr',
    'Severniy'
  ]
);

// 9. Vapes (24 brands exact)
const VAPE_ITEMS = buildFromBrandList(
  'vape',
  'vapes',
  'Vapes',
  {
    curing: 'Precision Nicotine Salt / Mesh Coil System',
    origin: 'US Compliant Adult Hardware & Pods',
    reg: 'WARNING: Contains nicotine. US adult electronic delivery.',
    prices: ['$19.99', '$16.99', '$21.99', '$22.50', '$32.50', '$14.99'],
    packs: ['Device Kit + Pod', 'High-Cap Disposable', 'Dual-Mesh Kit', 'Refillable Pod Mod'],
    strengths: ['5% Smooth Nic', '5% Dual Mesh', '2.7% Menthol', '2.4% Classic', 'Adjustable Watt'],
    formats: ['Magnetic Closed Pod', 'LED Screen Bar', 'Pocket Stick', 'Top-Fill Mesh Pod'],
    notes: [
      'Smooth Golden Tobacco Vapor',
      'Crisp Blue Razz & Miami Mint',
      'Fresh Virginia & Menthol Chill',
      'Rich Tropical & Watermelon Ice'
    ]
  },
  [vapeDevicesPhoto],
  [
    'Glas',
    'JUUL',
    'Logic',
    'NJOY',
    ['Vuse', 'vape-vuse', '$24.99', 'Multi-Device Kit', '5% Golden Leaf', 'Anodized Closed Pod', 'Smooth Golden Tobacco Vapor', vapeDevicesPhoto],
    'blu',
    'RAZ',
    'Geek Bar',
    'Lost Mary',
    'Elf Bar',
    'Flum',
    'Breeze',
    'Fume',
    'Hyde',
    'Mr Fog',
    'Esco Bars',
    'Lost Vape',
    'Vaporesso',
    'SMOK',
    'Uwell',
    'Voopoo',
    'Suorin',
    'PAX',
    'MYLE'
  ]
);

// 10. Wraps (27 brands exact)
const WRAPS_ITEMS = buildFromBrandList(
  'wrap',
  'other-tobacco',
  'Wraps',
  {
    curing: 'Whole Broadleaf, Natural & Hemp Wraps',
    origin: 'US / Natural Leaf Craft',
    reg: 'Adult Leaf Wraps & Smoking Accessories.',
    prices: ['$2.49', '$2.99', '$4.95', '$6.99', '$3.49', '$5.49'],
    packs: ['2-Wrap Foil', '5-Ct Leaf Pack', 'Whole Fronto Leaf', '6-Cone Kit'],
    strengths: ['Natural Leaf', 'Honey Sweet', 'Slow Burn Hemp', 'Whole Broadleaf', 'Russian Cream'],
    formats: ['Natural Leaf Wrap', 'Whole Cured Fronto', 'King Unbleached Cone', 'Flat Foil Cigar Wrap'],
    notes: [
      'Earthy Fire-Cured Broadleaf',
      'Sweet Honey Bourbon & Vanilla',
      'Zero-Bleach Smooth Slow Burn',
      'Rich Dark Kentucky Wrapper'
    ]
  },
  [tobaccoWrapsPhoto, burleyLeafImg, cigarillosPhoto, goldenVirginiaImg],
  [
    ['Swisher Sweets', 'wrap-swisher-sweets', '$2.49', '2-Wrap Foil', 'Sweet Natural', 'Flat Leaf Wrap', 'Sweet Honey & Cream Notes', tobaccoWrapsPhoto],
    ['Backwoods', 'wrap-backwoods', '$6.99', '5-Ct Leaf', 'Whole Broadleaf', 'Natural Broadleaf', 'Earthy Bourbon & Honey', burleyLeafImg],
    'Dutch Masters',
    'Game',
    'White Owl',
    'Zig-Zag',
    'Blunt Master',
    'Royal Blunts',
    'Good Times',
    'Fronto Leaf',
    'Grabba',
    'Loose Leaf',
    'Esko Leaf',
    'Havana Leaf',
    'Double Platinum',
    '4 Kings',
    'Billionaire',
    'Blazy Susan',
    'Bud Master',
    'Death Row',
    'Lil Leaf',
    'Runtz',
    'Slapwoods',
    'Soul Leaf',
    'Wild Hemp',
    'Tyson',
    'Al Capone'
  ]
);

export const BROWSE_CATEGORIES = [
  {
    id: 'cigarettes',
    name: 'Cigarettes',
    shortName: 'Cigarettes',
    count: CIGARETTE_ITEMS.length,
    description: `${CIGARETTE_ITEMS.length} US & heritage cigarette brands from Marlboro & Camel to Native & 1839.`,
    regulatoryContext: 'US Surgeon General compliant 20-ct boxes.',
    image: cigRedPhoto
  },
  {
    id: 'cigars',
    name: 'Cigars',
    shortName: 'Cigars',
    count: PREMIUM_CIGAR_ITEMS.length,
    description: `${PREMIUM_CIGAR_ITEMS.length} iconic cigar houses from Cohiba, Davidoff & Padron to Backwoods & Swisher.`,
    regulatoryContext: 'Humidor-kept US FDA regulated vitolas.',
    image: cigarsCategoryImg
  },
  {
    id: 'nicotine-pouches',
    name: 'Pouches',
    shortName: 'Pouches',
    count: NICOTINE_POUCH_ITEMS.length,
    description: `${NICOTINE_POUCH_ITEMS.length} oral pouches — ZYN, ZYN ULTRA, on!, VELO, Rogue, Lucy, FRE, ALP & Black Buffalo.`,
    regulatoryContext: 'Tobacco-leaf-free synthetic/salt nicotine pouches.',
    image: pouchCanMintTealImg
  },
  {
    id: 'pipe-tobacco',
    name: 'Pipe Tobacco',
    shortName: 'Pipe',
    count: PIPE_TOBACCO_ITEMS.length,
    description: `${PIPE_TOBACCO_ITEMS.length} collector tins & aromatics — Captain Black, Mac Baren, Peterson & Dunhill.`,
    regulatoryContext: 'US 21 CFR Part 1140 sealed pipe tins & flakes.',
    image: royalTinImg
  },
  {
    id: 'cigarillos',
    name: 'Cigarillos',
    shortName: 'Cigarillos',
    count: CIGARILLO_ITEMS.length,
    description: `${CIGARILLO_ITEMS.length} foil & wood-tip cigarillos — Swisher, Black & Mild, Game, Backwoods & Acid.`,
    regulatoryContext: 'Foil fresh-sealed cigarillos & filtered little cigars.',
    image: cigarillosPhoto
  },
  {
    id: 'smokeless-tobacco',
    name: 'Smokeless Tobacco',
    shortName: 'Smokeless',
    count: SMOKELESS_ITEMS.length,
    description: `${SMOKELESS_ITEMS.length} moist snuff, chews & snus — Copenhagen, Skoal, Grizzly, Kodiak & Red Man.`,
    regulatoryContext: 'US Smokeless Health Education Act warning compliant.',
    image: smokelessTinPhoto
  },
  {
    id: 'rolling-tobacco',
    name: 'RYO (Roll Your Own)',
    shortName: 'RYO',
    count: RYO_ITEMS.length,
    description: `${RYO_ITEMS.length} RYO shags, bags & papers — Bugler, Drum, Bali Shag, American Spirit & RAW.`,
    regulatoryContext: 'US federal excise stamped RYO tobacco.',
    image: goldenVirginiaImg
  },
  {
    id: 'hookah-shisha',
    name: 'Shisha',
    shortName: 'Shisha',
    count: HOOKAH_ITEMS.length,
    description: `${HOOKAH_ITEMS.length} blonde & dark-leaf shishas — Al Fakher, Starbuzz, Adalya, Tangiers & Darkside.`,
    regulatoryContext: 'Moisture-locked adult shisha molasses jars.',
    image: hookahShishaPhoto
  },
  {
    id: 'vapes',
    name: 'Vapes',
    shortName: 'Vapes',
    count: VAPE_ITEMS.length,
    description: `${VAPE_ITEMS.length} pods, disposables & mods — JUUL, Vuse, Geek Bar, RAZ, Lost Mary & Vaporesso.`,
    regulatoryContext: 'Electronic nicotine delivery systems & closed pods.',
    image: vapeDevicesPhoto
  },
  {
    id: 'other-tobacco',
    name: 'Wraps',
    shortName: 'Wraps',
    count: WRAPS_ITEMS.length,
    description: `${WRAPS_ITEMS.length} natural leaves, fronto & wraps — Swisher, Backwoods, Loose Leaf, Fronto & Wild Hemp.`,
    regulatoryContext: 'Natural leaf wraps, cones & specialty adult formats.',
    image: tobaccoWrapsPhoto
  }
];

export const CATALOGUE_ITEMS = [
  ...CIGARETTE_ITEMS,
  ...PREMIUM_CIGAR_ITEMS,
  ...NICOTINE_POUCH_ITEMS,
  ...PIPE_TOBACCO_ITEMS,
  ...CIGARILLO_ITEMS,
  ...SMOKELESS_ITEMS,
  ...RYO_ITEMS,
  ...HOOKAH_ITEMS,
  ...VAPE_ITEMS,
  ...WRAPS_ITEMS
];

export const LOWER_INFO_PANEL = {
  badge: 'EXPRESS DISPATCH',
  title: 'Freshness & US Courier Guarantee',
  subtitle: 'Climate-controlled vaults • Discreet doorstep verification',
  description:
    'Every order dispatches fresh from US humidified fulfillment with adult ID check upon delivery. Free express courier over $35.',
  ctaLabel: 'Store Policies',
  image: royalPouchImg,
  badges: [
    { id: 'age', label: 'Adult Verified' },
    { id: 'fda', label: 'US Express Dispatch' }
  ]
};
