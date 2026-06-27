import { CropInfo } from "../types";

export const CROPS_DATABASE: CropInfo[] = [
  {
    id: "rice",
    name: "Rice (Paddy)",
    category: "Grain",
    scientificName: "Oryza sativa",
    season: "Kharif",
    states: ["West Bengal", "Punjab", "Uttar Pradesh", "Andhra Pradesh", "Tamil Nadu", "Bihar"],
    soilType: "Clayey loam, alluvial soil with water retention capability",
    soilPh: "5.5 - 6.5",
    temperature: "21°C - 37°C",
    rainfall: "100 - 150 cm",
    duration: "120 - 150 days",
    waterRequirement: "High (needs standing water of 5-10 cm during vegetative phase)",
    fertilizerSchedule: "N:P:K @ 40:20:20 kg/acre. Split Nitrogen into 3 doses: basal, active tillering, and panicle initiation.",
    manureRecommendations: [
      "Apply 8-10 tons of well-decomposed Cow dung per acre 3 weeks before sowing.",
      "Incorporate Green Manure crops like Dhaincha or Sunnhemp into the soil during field preparation.",
      "Apply Vermicompost @ 1.5 tons/acre during secondary land preparation."
    ],
    irrigationMethods: ["Continuous Flooding (Flood Irrigation)", "Alternate Wetting and Drying (AWD)", "System of Rice Intensification (SRI)"],
    harvestingTime: "October - November",
    yieldEstimation: "2.0 - 2.8 tons/acre",
    pestsAndDiseases: [
      { name: "Rice Blast", symptoms: "Spindle-shaped lesions on leaves with white/grey centers.", treatment: "Spray Tricyclazole 75% WP @ 120g/acre or Organic Neem oil formulation (3%)." },
      { name: "Stem Borer", symptoms: "Dead hearts in vegetative stage and whiteheads in reproductive stage.", treatment: "Apply Cartap Hydrochloride 4G granules @ 10kg/acre or release Trichogramma wasps." }
    ],
    preventionMethods: [
      "Use certified disease-resistant varieties (e.g., Swarna Sub1).",
      "Ensure recommended planting density to maintain wind ventilation.",
      "Avoid excessive applications of chemical Nitrogen."
    ],
    storageMethods: "Dry grains to 12-14% moisture level. Store in clean, airtight gunny bags inside well-ventilated raised warehouses.",
    marketDemand: "High",
    imageUrl: "🌾"
  },
  {
    id: "wheat",
    name: "Wheat",
    category: "Grain",
    scientificName: "Triticum aestivum",
    season: "Rabi",
    states: ["Uttar Pradesh", "Punjab", "Haryana", "Madhya Pradesh", "Rajasthan", "Bihar"],
    soilType: "Well-drained clayey loam or sandy loam",
    soilPh: "6.0 - 7.5",
    temperature: "10°C - 25°C",
    rainfall: "50 - 75 cm",
    duration: "110 - 130 days",
    waterRequirement: "Moderate (needs 4-6 irrigations at critical growth stages)",
    fertilizerSchedule: "N:P:K @ 50:25:15 kg/acre. Apply 1/2 Nitrogen and full P & K as basal dose.",
    manureRecommendations: [
      "Apply 6-8 tons/acre of Farmyard Manure (Cow dung) during initial ploughing.",
      "Apply Vermicompost @ 1 ton/acre mixed with Azotobacter bio-fertilizer to fix soil Nitrogen."
    ],
    irrigationMethods: ["Check Basin Irrigation", "Sprinkler Irrigation"],
    harvestingTime: "March - April",
    yieldEstimation: "1.8 - 2.4 tons/acre",
    pestsAndDiseases: [
      { name: "Yellow Rust", symptoms: "Yellow powdery stripes on leaves parallel to the veins.", treatment: "Spray Propiconazole 25% EC @ 200 ml/acre or Organic Trichoderma viride." },
      { name: "Aphids", symptoms: "Sticky honey-dew on leaves; curling of leaf tips.", treatment: "Spray Dimethoate 30% EC @ 300 ml/acre or Organic Garlic-Chilli extract." }
    ],
    preventionMethods: [
      "Sow during the optimum winter window (Nov 1 - Nov 25).",
      "Treat seeds with Azotobacter and Trichoderma before sowing.",
      "Practice crop rotation with legumes like gram or mustard."
    ],
    storageMethods: "Dry grains to 10-12% moisture. Store in dry metal bins or silos, treated with neem leaves to ward off weevils.",
    marketDemand: "High",
    imageUrl: "🌾"
  },
  {
    id: "maize",
    name: "Maize (Corn)",
    category: "Grain",
    scientificName: "Zea mays",
    season: "Kharif",
    states: ["Karnataka", "Madhya Pradesh", "Bihar", "Rajasthan", "Andhra Pradesh"],
    soilType: "Deep, fertile alluvial or red loam soils with good drainage",
    soilPh: "5.8 - 7.0",
    temperature: "22°C - 30°C",
    rainfall: "60 - 100 cm",
    duration: "90 - 110 days",
    waterRequirement: "Moderate (highly sensitive to both waterlogging and drought during silking stage)",
    fertilizerSchedule: "N:P:K @ 48:24:16 kg/acre. Apply N in 3 splits: 1/4 basal, 1/2 knee-high, and 1/4 tasseling stage.",
    manureRecommendations: [
      "Incorporate 6 tons/acre of compost or poultry manure.",
      "Apply Neem cake @ 100 kg/acre during sowing to prevent white grubs."
    ],
    irrigationMethods: ["Furrow Irrigation", "Drip Irrigation"],
    harvestingTime: "September - October",
    yieldEstimation: "2.0 - 2.5 tons/acre",
    pestsAndDiseases: [
      { name: "Fall Armyworm", symptoms: "Ragged holes in leaves, thick sawdust-like excreta in the leaf whorl.", treatment: "Spray Spinetoram 11.7% SC @ 100 ml/acre or apply sand + ash (9:1) inside the leaf whorls." },
      { name: "Turcicum Leaf Blight", symptoms: "Long elliptical, grayish-green or tan lesions on leaves.", treatment: "Spray Mancozeb @ 600g/acre or apply Trichoderma foliar spray." }
    ],
    preventionMethods: [
      "Clean cultivation and hand picking of egg masses.",
      "Grow intercrops like cowpea or black gram to enhance predator population.",
      "Deep summer ploughing to expose hibernating pupae to heat and birds."
    ],
    storageMethods: "Keep grain moisture below 12%. Store in dry bags or bins, raising containers on wooden pallets off the floor.",
    marketDemand: "High",
    imageUrl: "🌽"
  },
  {
    id: "ragi",
    name: "Ragi (Finger Millet)",
    category: "Grain",
    scientificName: "Eleusine coracana",
    season: "Kharif",
    states: ["Karnataka", "Tamil Nadu", "Uttarakhand", "Maharashtra", "Andhra Pradesh"],
    soilType: "Red loam, sandy loam, gravelly well-drained soils",
    soilPh: "5.0 - 8.2",
    temperature: "18°C - 34°C",
    rainfall: "50 - 80 cm (highly drought tolerant)",
    duration: "100 - 120 days",
    waterRequirement: "Low (thrives in semi-arid zones; needs minimal rain/watering)",
    fertilizerSchedule: "N:P:K @ 24:12:12 kg/acre. Apply 50% N and full P & K at transplanting.",
    manureRecommendations: [
      "Apply 4 tons of well-decomposed Cow dung or sheep manure per acre.",
      "Apply Goat manure @ 1.5 tons/acre to provide natural soil warming and organic matter."
    ],
    irrigationMethods: ["Border Strip Irrigation", "Rain-fed"],
    harvestingTime: "November - December",
    yieldEstimation: "1.2 - 1.6 tons/acre",
    pestsAndDiseases: [
      { name: "Finger Millet Blast", symptoms: "Spindle-shaped spots on leaves, gray center; neck-breaking rot of flower heads.", treatment: "Spray Carbendazim @ 200g/acre or use Trichoderma-enriched cow dung extract." }
    ],
    preventionMethods: [
      "Treat seeds with Pseudomonas fluorescens @ 10g/kg of seed.",
      "Maintain crop density and practice line-sowing.",
      "Rotate with legume crops (e.g., groundnut or field bean)."
    ],
    storageMethods: "Dry finger millet seeds to less than 10% moisture. Finger millet has exceptional storage qualities and is naturally resistant to storage insect pests.",
    marketDemand: "High",
    imageUrl: "🌾"
  },
  {
    id: "sugarcane",
    name: "Sugarcane",
    category: "Cash Crop",
    scientificName: "Saccharum officinarum",
    season: "Year-round",
    states: ["Uttar Pradesh", "Maharashtra", "Karnataka", "Tamil Nadu", "Gujarat", "Bihar"],
    soilType: "Deep rich loamy soils, heavy black cotton clay with good drainage",
    soilPh: "6.5 - 7.5",
    temperature: "20°C - 35°C",
    rainfall: "110 - 150 cm",
    duration: "10 - 12 months",
    waterRequirement: "Very High (regular water supply needed; especially in formative phases)",
    fertilizerSchedule: "N:P:K @ 100:30:30 kg/acre. Apply Nitrogen in 3 splits: 30 days, 60 days, and 90 days after planting.",
    manureRecommendations: [
      "Apply 10-12 tons of Farmyard Manure (Cow dung) per acre.",
      "Apply press-mud (sugar factory byproduct) @ 4 tons/acre or Compost.",
      "Incorporate biofertilizers Azospirillum and Phosphobacteria @ 4 kg/acre mixed with dung."
    ],
    irrigationMethods: ["Furrow Irrigation", "Sub-surface Drip Irrigation (highly recommended for 40% water saving)"],
    harvestingTime: "December - April (after 10-12 months)",
    yieldEstimation: "30 - 45 tons/acre",
    pestsAndDiseases: [
      { name: "Red Rot", symptoms: "Reddening of internal pith tissue with white cross-wise patches; sour alcoholic odor when split.", treatment: "Uproot infected clumps. Use disease-free seed sets. Soak sets in Carbendazim 0.1% before planting." },
      { name: "Early Shoot Borer", symptoms: "Dead hearts in young shoots which can be easily pulled out, releasing bad odor.", treatment: "Install pheromone traps @ 10/acre. Spray Chlorantraniliprole 18.5% SC @ 150 ml/acre." }
    ],
    preventionMethods: [
      "Do not take ratoon crops from infected fields.",
      "Sow healthy certified disease-free sets.",
      "Adopt trash mulching (dry sugarcane leaves) to conserve moisture and suppress early borers."
    ],
    storageMethods: "Process immediately after harvesting (within 24 hours) at sugar mills to avoid sugar inversion and weight loss. Can be covered with trash if temporary stack is needed.",
    marketDemand: "High",
    imageUrl: "🎋"
  },
  {
    id: "cotton",
    name: "Cotton",
    category: "Cash Crop",
    scientificName: "Gossypium hirsutum",
    season: "Kharif",
    states: ["Gujarat", "Maharashtra", "Telangana", "Andhra Pradesh", "Rajasthan", "Punjab"],
    soilType: "Deep black cotton soil (regur), alluvial, red soil with excellent drainage",
    soilPh: "6.0 - 8.0",
    temperature: "21°C - 32°C",
    rainfall: "60 - 110 cm",
    duration: "150 - 180 days",
    waterRequirement: "High (needs regular moisture during flowering and boll formation, dry weather during boll bursting)",
    fertilizerSchedule: "N:P:K @ 32:16:16 kg/acre. Divide Nitrogen into basal and two top dressings.",
    manureRecommendations: [
      "Incorporate 5 tons of Cow dung or Vermicompost per acre.",
      "Apply Neem Cake @ 150 kg/acre during secondary tillage to protect young roots from nematodes."
    ],
    irrigationMethods: ["Drip Irrigation", "Alternate Furrow Irrigation"],
    harvestingTime: "November - January (picked in 3-4 pickings)",
    yieldEstimation: "0.8 - 1.2 tons/acre (kapas lint + seed)",
    pestsAndDiseases: [
      { name: "Pink Bollworm", symptoms: "Rosette flowers; entry holes in bolls plugged with excreta; stained fiber.", treatment: "Install pheromone traps @ 5/acre. Spray Profenophos 50% EC @ 400 ml/acre or apply Neem Seed Kernel Extract (5%)." },
      { name: "Sucking Pests (Jassids, Thrips)", symptoms: "Leaves curl downwards, turn brown/red at margins (hopper burn).", treatment: "Spray Imidacloprid 17.8% SL @ 60 ml/acre or release green lacewings." }
    ],
    preventionMethods: [
      "Sow Bt-cotton hybrid seeds for built-in resistance to American bollworms.",
      "Maintain a 45-day cotton-free window in winter to break bollworm cycle.",
      "Grow refuge crops (non-Bt cotton) on borders."
    ],
    storageMethods: "Store harvested seed cotton in clean, dry, covered rooms. Prevent moisture exposure as it stains the lint and sparks mold growth.",
    marketDemand: "High",
    imageUrl: "🌱"
  },
  {
    id: "coconut",
    name: "Coconut",
    category: "Horticulture",
    scientificName: "Cocos nucifera",
    season: "Year-round",
    states: ["Kerala", "Tamil Nadu", "Karnataka", "Andhra Pradesh", "Odisha", "Goa"],
    soilType: "Sandy loams, alluvial, lateritic, and marine clayey soils with drainage",
    soilPh: "5.2 - 8.0",
    temperature: "22°C - 32°C",
    rainfall: "150 - 250 cm",
    duration: "Perennial (yields for 60 - 80 years; starts bearing in 5-7 years)",
    waterRequirement: "High (needs 50 - 100 liters per tree daily depending on age)",
    fertilizerSchedule: "N:P:K @ 500:320:1200 g per bearing tree per year in two equal splits (May-June and September-October).",
    manureRecommendations: [
      "Apply 50 kg of well-composted Cow dung or Vermicompost per tree annually.",
      "Apply 5 kg of Poultry manure or green manure leaves (Glyricidia) inside the palm basin.",
      "Incorporate Neem cake @ 5 kg per palm basin to suppress soil fungi and pests."
    ],
    irrigationMethods: ["Basin Irrigation", "Drip Irrigation (4 drippers per palm placed 1 meter from trunk)"],
    harvestingTime: "Harvested at 45-day intervals throughout the year (11-12 months old nuts for copra)",
    yieldEstimation: "80 - 120 nuts per palm per year",
    pestsAndDiseases: [
      { name: "Rhinoceros Beetle", symptoms: "V-shaped geometric cuts on leaves; holes bored at the base of growing spears.", treatment: "Extract beetle using an iron hook. Fill leaf axils with a mix of sand + Neem Seed powder (1:1)." },
      { name: "Basal Stem Rot (Ganoderma)", symptoms: "Reddish-brown fluid oozes from trunk base; lower leaves droop, wither, and shed.", treatment: "Drench basin with Hexaconazole (1% solution) or apply Trichoderma viride biological culture @ 500g/tree." }
    ],
    preventionMethods: [
      "Grow green manure cover crops (e.g. Calopogonium) in the coconut garden.",
      "Practice clean garden husbandry; destroy rotting logs where Rhinoceros beetle breeds.",
      "Apply 1 kg of common salt per palm basin annually to improve soil texture and health."
    ],
    storageMethods: "De-husk nuts and store in dry, elevated ventilated racks. Copra should be dried to below 6% moisture before oil milling.",
    marketDemand: "High",
    imageUrl: "🥥"
  },
  {
    id: "banana",
    name: "Banana",
    category: "Horticulture",
    scientificName: "Musa acuminata",
    season: "Year-round",
    states: ["Tamil Nadu", "Maharashtra", "Gujarat", "Andhra Pradesh", "Karnataka", "Bihar"],
    soilType: "Rich alluvial, clayey loam, fertile soils with rich organic matter and superb drainage",
    soilPh: "6.0 - 7.5",
    temperature: "20°C - 35°C",
    rainfall: "100 - 150 cm",
    duration: "11 - 14 months",
    waterRequirement: "High (needs 20-30 liters of water per plant daily; very sensitive to water stress)",
    fertilizerSchedule: "N:P:K @ 200:50:300 g per plant in 4 split doses: 30, 60, 90, and 120 days after planting.",
    manureRecommendations: [
      "Apply 10 kg of well-composted Cow dung or Poultry manure per pit before planting.",
      "Apply Vermicompost @ 3 kg per plant at 3 months.",
      "Incorporate Bone meal @ 250g per plant during planting."
    ],
    irrigationMethods: ["Drip Fertigation (highly recommended to save 50% water and apply dissolved fertilizer)", "Basin Irrigation"],
    harvestingTime: "11-14 months after planting (when fingers lose angularity and turn light green)",
    yieldEstimation: "15 - 24 tons/acre (depending on variety like Grand Naine)",
    pestsAndDiseases: [
      { name: "Panama Wilt (Fusarium)", symptoms: "Yellowing of lower leaf margins, buckling of leaves near petiole, splitting of pseudostem base.", treatment: "Uproot and destroy infected plants. Drench soil around with Carbendazim 0.2% or inject Pseudomonas." },
      { name: "Banana Bunchy Top Virus", symptoms: "Dwarfed bunchy appearance of leaves with dark green 'J-stripping' on veins.", treatment: "Destroy infected plants. Control vector aphids by spraying Dimethoate @ 2ml/liter." }
    ],
    preventionMethods: [
      "Use tissue-culture plants which are certified disease-free.",
      "Practice crop rotation with rice or sugarcane to sterilize wilt fungi.",
      "Avoid planting banana in waterlogged clay fields."
    ],
    storageMethods: "Keep harvested bunches in shade. For transportation, wrap bunches in dry banana leaves or foam sheets. Store in temperature-controlled rooms at 13-15°C to delay ripening.",
    marketDemand: "High",
    imageUrl: "🍌"
  },
  {
    id: "mango",
    name: "Mango",
    category: "Horticulture",
    scientificName: "Mangifera indica",
    season: "Year-round",
    states: ["Uttar Pradesh", "Andhra Pradesh", "Karnataka", "Bihar", "Gujarat", "Maharashtra"],
    soilType: "Deep, rich alluvial, well-drained loamy soil with no hard pan",
    soilPh: "5.5 - 7.5",
    temperature: "24°C - 38°C",
    rainfall: "75 - 100 cm",
    duration: "Perennial (yields for over 50 years; bears fruit 3-5 years after grafting)",
    waterRequirement: "Moderate (needs regular watering in young stage; watering stopped 2 months before flowering to induce flower bud formation)",
    fertilizerSchedule: "For a 10-year-old tree: N:P:K @ 1.0:0.5:1.0 kg per tree annually in two splits (post-harvest in July, and fruit-set in October).",
    manureRecommendations: [
      "Apply 50 kg of Farmyard Manure (Cow dung) per mature tree.",
      "Apply Poultry manure @ 10 kg or Vermicompost @ 15 kg per tree basin.",
      "Incorporate Bone meal @ 2 kg and Neem cake @ 3 kg to promote root uptake and ward off fungi."
    ],
    irrigationMethods: ["Ring Basin Irrigation", "Drip Irrigation (for efficient orchard management)"],
    harvestingTime: "April - July (when fruit skin changes from dark green to olive green/yellowish)",
    yieldEstimation: "4 - 8 tons/acre (500-1000 fruits per mature tree)",
    pestsAndDiseases: [
      { name: "Mango Hopper", symptoms: "Tiny wedge-shaped insects suck sap from inflorescence causing flowers to dry and drop; sooty mold develops.", treatment: "Spray Buprofezin 25% SC @ 1.5 ml/liter or apply Organic Fish Oil Rosin Soap." },
      { name: "Anthracnose", symptoms: "Dark brown/black spots on leaves, twigs, and fruits; causes blossom blight.", treatment: "Spray Copper Oxychloride @ 3g/liter or Carbendazim @ 1g/liter." }
    ],
    preventionMethods: [
      "Prune congested center branches in winter to allow sunlight penetration.",
      "Plough orchards in summer to destroy hopper eggs in soil.",
      "Harvest fruits with 2-3 cm stem attached to prevent sap burn blemishes."
    ],
    storageMethods: "Sort and wash in lukewarm water (with 0.1% carbendazim) to prevent rot. Store in ventilated crates at 12-13°C. Avoid keeping mature mangoes in cold storage below 10°C to prevent chilling injury.",
    marketDemand: "Export-oriented",
    imageUrl: "🥭"
  },
  {
    id: "potato",
    name: "Potato",
    category: "Horticulture",
    scientificName: "Solanum tuberosum",
    season: "Rabi",
    states: ["Uttar Pradesh", "West Bengal", "Bihar", "Gujarat", "Madhya Pradesh", "Punjab"],
    soilType: "Well-drained sandy loam or alluvial soil rich in organic matter",
    soilPh: "5.2 - 6.4 (needs slightly acidic soil to prevent common scab)",
    temperature: "15°C - 24°C (needs cool nights for tuberization)",
    rainfall: "50 - 70 cm",
    duration: "90 - 120 days",
    waterRequirement: "Moderate (requires frequent light irrigations; waterlogged soil rots tubers)",
    fertilizerSchedule: "N:P:K @ 60:40:40 kg/acre. Apply 50% N and full P & K as basal dose; top dress remaining N at earthing up.",
    manureRecommendations: [
      "Apply 10 tons of well-rotted Cow dung or Compost per acre during soil preparation.",
      "Incorporate Poultry manure @ 2 tons/acre.",
      "Incorporate Neem cake @ 120 kg/acre to control nematodes and wireworms."
    ],
    irrigationMethods: ["Furrow Irrigation (highly common on ridges)", "Sprinkler Irrigation"],
    harvestingTime: "January - March (when plants turn yellow and vines dry)",
    yieldEstimation: "8 - 12 tons/acre",
    pestsAndDiseases: [
      { name: "Late Blight of Potato", symptoms: "Water-soaked lesions on leaf margins; white cottony growth on leaf undersides in cold humid weather.", treatment: "Spray Ridomil Gold (Metalaxyl + Mancozeb) @ 2g/liter or apply organic Copper fungicide." },
      { name: "Potato Tuber Moth (PTM)", symptoms: "Mines in leaves and shoots; caterpillars bore into tubers forming galleries.", treatment: "Adopt proper earthing up to cover tubers by 5 cm. Release parasitoid Copidosoma wasps." }
    ],
    preventionMethods: [
      "Plant only certified disease-free seed tubers.",
      "Earthing up (forming high soil ridges around plants) 30-40 days after sowing.",
      "Adopt crop rotation; do not plant after tomato, chilli, or brinjal."
    ],
    storageMethods: "Cure harvested tubers at 15°C for 10-14 days to thicken skin. Store in cold storage facilities at 2-4°C with 90% humidity for table use, or 8-10°C for processing chips.",
    marketDemand: "High",
    imageUrl: "🥔"
  },
  {
    id: "onion",
    name: "Onion",
    category: "Horticulture",
    scientificName: "Allium cepa",
    season: "Rabi",
    states: ["Maharashtra", "Karnataka", "Madhya Pradesh", "Gujarat", "Bihar", "Rajasthan"],
    soilType: "Deep, rich sandy loam or alluvial soil with high organic carbon and excellent drainage",
    soilPh: "6.0 - 7.0",
    temperature: "15°C - 30°C",
    rainfall: "65 - 85 cm",
    duration: "110 - 130 days (after transplanting)",
    waterRequirement: "Moderate (requires regular shallow irrigations; water stopped 15 days before harvesting)",
    fertilizerSchedule: "N:P:K @ 40:20:20 kg/acre. Apply 50% N, full P, and full K at planting. Top-dress remaining N at 30 days.",
    manureRecommendations: [
      "Apply 8 tons of Farmyard manure or Vermicompost @ 2 tons per acre.",
      "Apply Poultry manure @ 1.5 tons/acre.",
      "Apply bio-fertilizer Azotobacter @ 2 kg/acre mixed with dung to boost bulb size."
    ],
    irrigationMethods: ["Micro-sprinkler Irrigation", "Drip Irrigation", "Basin / Flood Irrigation"],
    harvestingTime: "March - May (when 50% of the crop foliage tops fall/bend over)",
    yieldEstimation: "10 - 14 tons/acre",
    pestsAndDiseases: [
      { name: "Onion Thrips", symptoms: "Silvery patches on leaves; foliage curls and dries up from tips.", treatment: "Spray Fipronil 5% SC @ 2ml/liter or apply Organic Neem Seed Kernel Extract (5%)." },
      { name: "Purple Blotch", symptoms: "Purplish oval lesions with concentric rings on leaves and seed stalks.", treatment: "Spray Mancozeb @ 2.5g/liter or Copper Oxychloride @ 3g/liter." }
    ],
    preventionMethods: [
      "Avoid close transplanting; maintain 15x10 cm spacing.",
      "Incorporate neem cake in soil during transplanting.",
      "Thoroughly dry/cure bulbs in shade for 4-5 days to harden the neck skin."
    ],
    storageMethods: "Store cured onions in well-ventilated bamboo structures called 'Chawls'. Do not store in cold storage with high humidity, or airtight plastic bags which triggers rot.",
    marketDemand: "High",
    imageUrl: "🧅"
  },
  {
    id: "tomato",
    name: "Tomato",
    category: "Horticulture",
    scientificName: "Solanum lycopersicum",
    season: "Kharif",
    states: ["Andhra Pradesh", "Karnataka", "Madhya Pradesh", "Odisha", "Maharashtra", "Gujarat"],
    soilType: "Well-drained sandy loam or clayey loam rich in organic matter",
    soilPh: "6.0 - 6.8",
    temperature: "18°C - 30°C",
    rainfall: "60 - 90 cm",
    duration: "110 - 130 days",
    waterRequirement: "Moderate (needs regular soil moisture; water stress followed by heavy watering causes fruit splitting)",
    fertilizerSchedule: "N:P:K @ 30:40:30 kg/acre. Apply 50% N, full P and K at transplanting. Top dress remaining N at flowering and fruit set.",
    manureRecommendations: [
      "Apply 8 tons of Cow dung or Vermicompost @ 1.5 tons/acre.",
      "Apply Goat manure @ 1 ton/acre during tilling.",
      "Incorporate Neem cake @ 100 kg/acre to control root-knot nematodes."
    ],
    irrigationMethods: ["Drip Irrigation (highly recommended to avoid leaf wetness and fungal blights)", "Furrow Irrigation"],
    harvestingTime: "Starts 65-75 days after transplanting; harvested in multiple pickings",
    yieldEstimation: "12 - 18 tons/acre (higher in hybrid varieties under drip)",
    pestsAndDiseases: [
      { name: "Early Blight", symptoms: "Target-board like concentric rings on older leaves which dry up.", treatment: "Spray Mancozeb @ 2g/liter or Copper Oxychloride @ 3g/liter." },
      { name: "Tomato Fruit Borer", symptoms: "Caterpillar bores circular holes in fruits, feeding on internal pulp.", treatment: "Spray Chlorantraniliprole 18.5% SC @ 60 ml/acre or apply BT (Bacillus thuringiensis) @ 2g/liter." }
    ],
    preventionMethods: [
      "Stake tomato vines with wooden stakes to keep fruits off the ground.",
      "Grow marigold as a trap crop (1 row of marigold for every 16 rows of tomato).",
      "Treat nursery soil with Trichoderma viride to prevent damping-off."
    ],
    storageMethods: "Store green-wrap tomatoes at 13-15°C to ripen slowly. Store fully ripe red tomatoes at 8-10°C for up to a week. Do not store below 5°C as it damages flavor and texture.",
    marketDemand: "High",
    imageUrl: "🍅"
  },
  {
    id: "chilli",
    name: "Chilli",
    category: "Horticulture",
    scientificName: "Capsicum annuum",
    season: "Kharif",
    states: ["Andhra Pradesh", "Telangana", "Karnataka", "Tamil Nadu", "Madhya Pradesh"],
    soilType: "Well-drained sandy loam, black clayey soil rich in organic carbon",
    soilPh: "6.0 - 7.5",
    temperature: "20°C - 32°C",
    rainfall: "60 - 100 cm",
    duration: "140 - 160 days",
    waterRequirement: "Moderate (highly sensitive to waterlogging which triggers wilting; needs moderate moisture during flowering)",
    fertilizerSchedule: "N:P:K @ 30:30:30 kg/acre basal. Top-dress 30 kg Nitrogen in two equal splits at 30 and 60 days.",
    manureRecommendations: [
      "Apply 6 tons/acre of Farmyard Manure (Cow dung) during field preparation.",
      "Apply Vermicompost @ 1 ton/acre.",
      "Apply Neem cake @ 100 kg/acre to reduce nematode soil infestation."
    ],
    irrigationMethods: ["Drip Irrigation", "Furrow Irrigation"],
    harvestingTime: "Harvested green for vegetable use (after 75 days) or fully ripe red for dry chilli (after 110 days)",
    yieldEstimation: "1.0 - 1.5 tons/acre (dry chillies) or 6 - 8 tons/acre (green chillies)",
    pestsAndDiseases: [
      { name: "Chilli Leaf Curl (Murda disease)", symptoms: "Leaves curl upwards, crumble, and become small; caused by thrips/mites vectors.", treatment: "Spray Imidacloprid @ 60 ml/acre or organic Neem oil + soap spray. Destroy weed hosts." },
      { name: "Fruit Rot / Anthracnose", symptoms: "Circular black sunken spots on fruits; dry rotting of pods.", treatment: "Spray Azoxystrobin 23% SC @ 120 ml/acre or Copper Oxychloride @ 3g/liter." }
    ],
    preventionMethods: [
      "Grow 3-4 rows of sorghum or maize around chilli fields as a windbreak/vector barrier.",
      "Deep summer tilling of soil to destroy pest pupae.",
      "Avoid growing chilli after potato or brinjal."
    ],
    storageMethods: "Sun-dry red chillies on clean tarpaulins until moisture falls to 10% (pods rustle when shaken). Store in gunny bags in cool, dry rooms protected from rodents.",
    marketDemand: "Export-oriented",
    imageUrl: "🌶️"
  },
  {
    id: "groundnut",
    name: "Groundnut (Peanut)",
    category: "Pulse & Oilseed",
    scientificName: "Arachis hypogaea",
    season: "Kharif",
    states: ["Gujarat", "Rajasthan", "Tamil Nadu", "Andhra Pradesh", "Karnataka"],
    soilType: "Well-drained sandy loam, loamy soils with high calcium (needed for pod shell development)",
    soilPh: "6.0 - 7.0",
    temperature: "22°C - 30°C",
    rainfall: "50 - 70 cm",
    duration: "105 - 120 days",
    waterRequirement: "Moderate (needs moisture at pegging and pod development stages; dry soil during harvesting)",
    fertilizerSchedule: "N:P:K @ 10:20:30 kg/acre. Gypsum @ 200 kg/acre must be applied at 45th day (pegging stage) to enhance calcium content.",
    manureRecommendations: [
      "Apply 4-5 tons of compost or Cow dung per acre.",
      "Treat seeds with Rhizobium culture to fix natural soil Nitrogen.",
      "Apply Bone meal @ 100 kg/acre to boost natural phosphorus."
    ],
    irrigationMethods: ["Sprinkler Irrigation (highly suitable for sandy soils)", "Furrow Irrigation", "Rain-fed"],
    harvestingTime: "September - October (when leaves turn yellow and inner shell of pods turns blackish-brown)",
    yieldEstimation: "0.8 - 1.2 tons/acre",
    pestsAndDiseases: [
      { name: "Tikka Leaf Spot", symptoms: "Circular dark spots on leaves surrounded by yellow halos.", treatment: "Spray Carbendazim + Mancozeb (Saaf) @ 2g/liter or apply Organic Pseudomonas spray." },
      { name: "White Grub", symptoms: "Young plants wilt and dry up in patches; roots are eaten away by white grubs in soil.", treatment: "Apply Metarhizium anisopliae bio-pesticide to soil or drench with Imidacloprid." }
    ],
    preventionMethods: [
      "Deep summer ploughing to expose white grub larvae to sun and birds.",
      "Treat seeds with Trichoderma @ 4g/kg seed before sowing.",
      "Ensure proper crop rotation with cereals like Pearl millet (Bajra)."
    ],
    storageMethods: "Dry harvested pods in the sun to less than 8% moisture. Store in dry, rodent-free gunny bags. High moisture causes Aspergillus fungus which produces toxic aflatoxins.",
    marketDemand: "High",
    imageUrl: "🥜"
  },
  {
    id: "arecanut",
    name: "Arecanut (Betel Nut)",
    category: "Horticulture",
    scientificName: "Areca catechu",
    season: "Year-round",
    states: ["Karnataka", "Kerala", "Assam", "West Bengal", "Meghalaya"],
    soilType: "Deep, well-drained gravelly laterite, red loamy soils",
    soilPh: "5.0 - 6.5",
    temperature: "15°C - 35°C",
    rainfall: "200 - 350 cm (highly sensitive to moisture stress)",
    duration: "Perennial (yields for 30 - 40 years; starts bearing in 5-6 years)",
    waterRequirement: "Very High (requires regular year-round watering during dry months)",
    fertilizerSchedule: "N:P:K @ 100:40:140 g per bearing palm per year in two split doses (September-October and May-June).",
    manureRecommendations: [
      "Apply 12 kg of well-composted Farmyard Manure or forest mulch per palm basin.",
      "Apply Vermicompost @ 5 kg per palm basin.",
      "Apply Neem cake @ 1 kg per palm basin annually."
    ],
    irrigationMethods: ["Drip Irrigation", "Basin Flood Irrigation (furrows between palm rows)"],
    harvestingTime: "November - April (harvested green for 'Scented supari' or fully ripe orange for 'Chali')",
    yieldEstimation: "0.8 - 1.2 tons/acre of processed nuts (approx. 1.5 - 2 kg dry chali per palm)",
    pestsAndDiseases: [
      { name: "Koleroga / Mahali (Fruit Rot)", symptoms: "Water-soaked lesions on nuts causing severe nut shedding; rotting of calyx.", treatment: "Spray 1% Bordeaux Mixture (Copper sulfate + Lime) preventively before monsoon onset. Clear fallen infected nuts." },
      { name: "Yellow Leaf Disease (YLD)", symptoms: "Severe yellowing starting from lower leaves, leading to reduced nut size and crown drying.", treatment: "No cure. Provide high-quality balanced nutrients, apply Trichoderma viride and organic compost to sustain vigor." }
    ],
    preventionMethods: [
      "Maintain outstanding drainage to avoid water stagnation during heavy monsoons.",
      "Grow intercrops like cocoa, pepper, or banana to reduce direct soil heat.",
      "Incorporate agricultural lime @ 1 kg per palm basin every 2 years to regulate soil pH."
    ],
    storageMethods: "Sun-dry harvested nuts for 40 days on clean yards until the shell is completely dry and kernels rattle inside. De-husk and store in a ventilated dry space.",
    marketDemand: "High",
    imageUrl: "🌴"
  },
  {
    id: "tea",
    name: "Tea",
    category: "Horticulture",
    scientificName: "Camellia sinensis",
    season: "Year-round",
    states: ["Assam", "West Bengal (Darjeeling)", "Tamil Nadu (Nilgiris)", "Kerala", "Himachal Pradesh"],
    soilType: "Deep, fertile, well-drained acidic soils on mountain slopes",
    soilPh: "4.5 - 5.5 (strictly requires acidic soil)",
    temperature: "15°C - 30°C",
    rainfall: "150 - 300 cm (needs well-distributed rains; water stagnation kills roots)",
    duration: "Perennial (yields for over 100 years; plucking begins after 3 years)",
    waterRequirement: "High (needs constant soil moisture but zero water stagnation; slope cultivation is crucial)",
    fertilizerSchedule: "N:P:K @ 60:30:30 kg/acre applied in splits depending on rainfall. Higher Nitrogen promotes young leaf flushes.",
    manureRecommendations: [
      "Apply well-decomposed cattle manure or leaf mold @ 5 tons/acre.",
      "Apply Green manure mulch of Crotalaria or Tephrosia leaves.",
      "Incorporate bio-fertilizers like Azospirillum to enhance organic nitrogen assimilation."
    ],
    irrigationMethods: ["Overhead Sprinkler Irrigation (simulates fine mist/rain during dry months)", "Drip Irrigation"],
    harvestingTime: "Harvested in multiple 'flushes' (plucking two leaves and a bud) throughout the growing season",
    yieldEstimation: "0.8 - 1.2 tons/acre (of processed dry tea leaves)",
    pestsAndDiseases: [
      { name: "Tea Mosquito Bug", symptoms: "Brown water-soaked spots on young leaves which curl and dry up.", treatment: "Spray Thiamethoxam 25% WG @ 40g/acre or spray Organic Fish Oil Soap." },
      { name: "Red Rust (Algal disease)", symptoms: "Orange-red velvety spots on leaves and young stems; defoliation.", treatment: "Spray Copper Oxychloride @ 3g/liter. Prune congested branches to improve air flow." }
    ],
    preventionMethods: [
      "Plant shade trees (e.g. Albizia) to filter sunlight intensity and check bugs.",
      "Adopt rigorous pruning schedules in winter to renew productive shoots.",
      "Maintain deep drainage trenches between tea blocks."
    ],
    storageMethods: "Process (wither, roll, ferment, dry, grade) immediately after plucking. Store processed tea in foil-lined, airtight boxes or multi-layer paper bags in dry, odor-free, moisture-proof warehouses.",
    marketDemand: "Export-oriented",
    imageUrl: "🌿"
  }
];
