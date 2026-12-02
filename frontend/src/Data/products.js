
// FarmConnect - Native Traditional Produce Catalogue

export const categories = [
  {
    id: "vegetables",
    name: "Native Vegetables",
    tamilName: "நாட்டு காய்கறிகள்",
    description: "நம் மண்ணின் பாரம்பரிய காய்கறிகள்",
  },
  {
    id: "fruits",
    name: "Native Fruits",
    tamilName: "நாட்டு பழங்கள்",
    description: "இயற்கையான சுவையும் பாரம்பரியமும்",
  },
  {
    id: "grains",
    name: "Traditional Grains",
    tamilName: "பாரம்பரிய தானியங்கள்",
    description: "நம் முன்னோர்களின் பாரம்பரிய உணவு வகைகள்",
  },
  {
    id: "greens",
    name: "Native Greens",
    tamilName: "நாட்டு கீரைகள்",
    description: "பசுமையான உள்ளூர் கீரை வகைகள்",
  },
]

// All products begin as pending.
// Admin must verify the native/local variety before approval.

const createProduct = (
  id,
  name,
  tamilName,
  category,
  description
) => ({
  id,
  name,
  tamilName,
  category,
  description,

  varietyType: "Native / Traditional - Verification Pending",

  seedPolicy: "Native-local only",

  cultivationMethod: "Not yet provided",

  farmerName: "",
  village: "",
  district: "",

  price: null,
  unit: "kg",
  availableQuantity: 0,

  harvestDate: null,

  image: "",
  videos: [],

  verificationStatus: "pending",
  status: "pending",
})

export const products = [
  // VEGETABLES
  createProduct(
    1,
    "Country Brinjal",
    "நாட்டு கத்திரிக்காய்",
    "vegetables",
    "பாரம்பரிய ரகத்தில் விளையும் சுவையான கத்திரிக்காய்."
  ),
  createProduct(
    2,
    "Country Tomato",
    "நாட்டு தக்காளி",
    "vegetables",
    "உள்ளூர் பாரம்பரிய ரகத் தக்காளி."
  ),
  createProduct(
    3,
    "Ladies Finger",
    "வெண்டைக்காய்",
    "vegetables",
    "உள்ளூர் விவசாய முறையில் விளையும் வெண்டைக்காய்."
  ),
  createProduct(
    4,
    "Country Cucumber",
    "நாட்டு வெள்ளரிக்காய்",
    "vegetables",
    "பாரம்பரிய உள்ளூர் வெள்ளரி வகை."
  ),
  createProduct(
    5,
    "Broad Beans",
    "அவரைக்காய்",
    "vegetables",
    "உள்ளூர் மண்ணில் விளையும் அவரைக்காய்."
  ),
  createProduct(
    6,
    "Cluster Beans",
    "கொத்தவரங்காய்",
    "vegetables",
    "உள்ளூர் விவசாயிகளிடமிருந்து கிடைக்கும் காய்."
  ),
  createProduct(
    7,
    "Snake Gourd",
    "புடலங்காய்",
    "vegetables",
    "பாரம்பரியமாகப் பயிரிடப்படும் புடலங்காய்."
  ),
  createProduct(
    8,
    "Ridge Gourd",
    "பீர்க்கங்காய்",
    "vegetables",
    "உள்ளூர் ரகப் பீர்க்கங்காய்."
  ),
  createProduct(
    9,
    "Bottle Gourd",
    "சுரைக்காய்",
    "vegetables",
    "உள்ளூர் விவசாயத்தில் விளையும் சுரைக்காய்."
  ),
  createProduct(
    10,
    "Drumstick",
    "முருங்கைக்காய்",
    "vegetables",
    "நம் ஊர் முருங்கை மரங்களில் விளையும் காய்."
  ),
  createProduct(
    11,
    "White Pumpkin",
    "வெள்ளைப் பூசணி",
    "vegetables",
    "பாரம்பரிய உள்ளூர் பூசணி வகை."
  ),
  createProduct(
    12,
    "Ash Gourd",
    "பரங்கிக்காய்",
    "vegetables",
    "உள்ளூர் பாரம்பரியப் பயிர் வகை."
  ),

  // FRUITS
  createProduct(
    13,
    "Native Banana",
    "நாட்டு வாழைப்பழம்",
    "fruits",
    "உள்ளூர் பாரம்பரிய வாழை ரகம்."
  ),
  createProduct(
    14,
    "Country Guava",
    "நாட்டு கொய்யாப்பழம்",
    "fruits",
    "உள்ளூர் கொய்யா மரங்களில் விளையும் பழம்."
  ),
  createProduct(
    15,
    "Native Mango",
    "நாட்டு மாம்பழம்",
    "fruits",
    "பாரம்பரிய உள்ளூர் மாம்பழ ரகம்."
  ),
  createProduct(
    16,
    "Papaya",
    "பப்பாளி",
    "fruits",
    "உள்ளூர் விவசாய முறையில் விளையும் பப்பாளி."
  ),
  createProduct(
    17,
    "Wood Apple",
    "விளாம்பழம்",
    "fruits",
    "பாரம்பரிய மரத்தில் விளையும் விளாம்பழம்."
  ),
  createProduct(
    18,
    "Indian Gooseberry",
    "நெல்லிக்காய்",
    "fruits",
    "உள்ளூர் நெல்லி மரங்களில் விளையும் கனி."
  ),

  // TRADITIONAL GRAINS
  createProduct(
    19,
    "Mapillai Samba Rice",
    "மாப்பிள்ளை சம்பா",
    "grains",
    "தமிழகத்தின் பாரம்பரிய நெல் வகை."
  ),
  createProduct(
    20,
    "Karuppu Kavuni Rice",
    "கருப்பு கவுனி",
    "grains",
    "பாரம்பரிய கருப்பு அரிசி வகை."
  ),
  createProduct(
    21,
    "Thooyamalli Rice",
    "தூயமல்லி",
    "grains",
    "பாரம்பரிய தமிழக நெல் வகை."
  ),
  createProduct(
    22,
    "Finger Millet",
    "கேழ்வரகு",
    "grains",
    "உள்ளூர் சிறுதானியப் பயிர்."
  ),
  createProduct(
    23,
    "Pearl Millet",
    "கம்பு",
    "grains",
    "பாரம்பரியமாகப் பயிரிடப்படும் சிறுதானியம்."
  ),
  createProduct(
    24,
    "Foxtail Millet",
    "தினை",
    "grains",
    "தமிழர் உணவுப் பாரம்பரியத்தில் இடம்பெறும் சிறுதானியம்."
  ),

  // GREENS
  createProduct(
    25,
    "Arai Keerai",
    "அரைக்கீரை",
    "greens",
    "உள்ளூர் விவசாயிகளிடமிருந்து கிடைக்கும் கீரை."
  ),
  createProduct(
    26,
    "Siru Keerai",
    "சிறுகீரை",
    "greens",
    "பாரம்பரியமாகப் பயிரிடப்படும் கீரை வகை."
  ),
  createProduct(
    27,
    "Drumstick Leaves",
    "முருங்கைக்கீரை",
    "greens",
    "உள்ளூர் முருங்கை மரங்களிலிருந்து கிடைக்கும் கீரை."
  ),
  createProduct(
    28,
    "Manathakkali Keerai",
    "மணத்தக்காளி கீரை",
    "greens",
    "தமிழகத்தில் அறியப்படும் பாரம்பரிய கீரை."
  ),
  createProduct(
    29,
    "Ponnanganni Keerai",
    "பொன்னாங்கண்ணி கீரை",
    "greens",
    "உள்ளூர் கீரை வகை."
  ),
  createProduct(
    30,
    "Vallarai Keerai",
    "வல்லாரை",
    "greens",
    "பாரம்பரியமாகப் பயன்படுத்தப்படும் உள்ளூர் கீரை."
  ),
  createProduct(
    31,
    "Agathi Keerai",
    "அகத்திக்கீரை",
    "greens",
    "அகத்தி மரத்திலிருந்து கிடைக்கும் கீரை."
  ),
  createProduct(
    32,
    "Spinach",
    "பசலைக்கீரை",
    "greens",
    "உள்ளூர் விவசாயத்தில் விளையும் பசலைக்கீரை."
  ),
]
