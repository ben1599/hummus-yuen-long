export type Language = 'zh' | 'en';
export type SetPeriod = 'lunch' | 'tea' | 'dinner';

export interface OptionChoice {
  id: string;
  labelZh: string;
  labelEn: string;
  priceOverride?: number;
}

export interface SetMenuItem {
  id: string;
  code: string;
  nameEn: string;
  nameZh: string;
  noteEn?: string;
  noteZh?: string;
  priceDineIn: number;
  altPosterPrice?: number;
  image?: string;
  dietTag?: 'veg' | 'veg_option';
  isSignature?: boolean;
  requiredOptions?: OptionChoice[];
}

export interface SetMenuGroup {
  id: SetPeriod;
  hours: string;
  titleEn: string;
  titleZh: string;
  subtitleEn: string;
  subtitleZh: string;
  drinkNoteEn: string;
  drinkNoteZh: string;
  pricingNoteEn: string;
  pricingNoteZh: string;
  featuredImage: string;
  items: SetMenuItem[];
}

export type MenuCategory =
  | 'dips'
  | 'salads'
  | 'shawarma'
  | 'big_plates'
  | 'pizza_pasta'
  | 'seafood_chicken'
  | 'mutton_paneer'
  | 'biryani_naan';

export interface AlaCarteItem {
  id: string;
  code?: string;
  category: MenuCategory;
  nameEn: string;
  nameZh: string;
  descEn: string;
  descZh: string;
  /** Verified Foodpanda delivery listing price (HKD) */
  priceDelivery: number;
  /** Verified dine-in menu / receipt price (HKD), omitted if unconfirmed */
  priceDineIn?: number;
  image?: string;
  isSignature?: boolean;
  dietTag?: 'veg' | 'veg_option';
  isSpicy?: boolean;
  requiredOptions?: OptionChoice[];
}

export interface DrinkItem {
  id: string;
  code?: string;
  nameEn: string;
  nameZh: string;
  descEn: string;
  descZh: string;
  priceLabelZh: string;
  priceLabelEn: string;
  /** Orderable price when adding standalone/upgrade on the Order page */
  unitPrice?: number;
}

export const RESTAURANT_INFO = {
  nameBrand: 'hummus',
  nameZh: '享廚館',
  addressZh: '香港新界元朗安駿里2號怡康大廈地下14號舖',
  addressLandmarkZh: '元朗公共圖書館對面、鄰近元朗劇院',
  addressEn: 'Shop 14, G/F, Yee Hong Building, 2 On Chun Lane, Yuen Long, NT',
  addressLandmarkEn: 'Opposite Yuen Long Public Library · Near Yuen Long Theatre',
  hoursZh: '星期一至日 11:00 – 22:00',
  hoursEn: 'Monday – Sunday, 11:00 – 22:00',
  phoneDisplay: '6462 1000',
  phoneTel: 'tel:64621000',
  whatsappUrl: 'https://wa.me/85264621000',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Hummus+%E4%BA%AB%E5%BB%9A%E9%A4%A8+2+On+Chun+Lane+Yuen+Long',
  paymentZh: '只收現金；堂食服務費及最新售價以店內為準',
  paymentEn: 'Cash only; dine-in service charge & final pricing subject to in-store menu',
} as const;

export const SET_MENUS: SetMenuGroup[] = [
  {
    id: 'lunch',
    hours: '11:00 – 15:00',
    titleEn: 'Lunch Set',
    titleZh: '午市套餐',
    subtitleEn: 'Served daily · Includes canned soft drink',
    subtitleZh: '每日午市供應 · 奉送汽水一罐',
    drinkNoteEn: 'Includes soft drink · Upgrade to Masala Tea or Iced Chocolate +HK$5',
    drinkNoteZh: '跟餐奉送汽水 · 加 HK$5 可轉配印度香料奶茶或凍朱古力',
    pricingNoteEn: 'In-store lunch menu shows HK$55–65; newer seasonal poster lists HK$75–85.',
    pricingNoteZh: '店內舊餐牌為 HK$55–65，部分季節海報標示為 HK$75–85，實際以店內為準。',
    featuredImage: '/images/kebab-wrap.webp',
    items: [
      {
        id: 'set-lunch-A',
        code: 'A',
        nameEn: 'Any 9" Thin Crust Pizza on Menu',
        nameZh: '自選 9 吋意式薄餅',
        noteEn: 'Choice of Margherita, Multi-Veg, Wild Mushroom or Chicken Avocado',
        noteZh: '可選瑪格麗特、田園多素、野菌火箭菜或一口雞肉牛油果',
        priceDineIn: 55,
        altPosterPrice: 75,
        dietTag: 'veg_option',
        requiredOptions: [
          { id: 'margherita', labelZh: '瑪格麗特（素食）', labelEn: 'Margherita (Veg)' },
          { id: 'mushroom', labelZh: '菇先生野菌（素食）', labelEn: 'Wild Mushroom (Veg)' },
          { id: 'multiveg', labelZh: '多素派（素食）', labelEn: 'Multi-Veg (Veg)' },
          { id: 'chicken', labelZh: '一口雞肉牛油果', labelEn: 'Chicken Avocado' },
        ],
      },
      {
        id: 'set-lunch-B',
        code: 'B',
        nameEn: 'Chicken Kebab Wrap',
        nameZh: '地中海烤雞串卷',
        noteEn: 'Griddled wrap with spiced roasted chicken & crisp greens',
        noteZh: '香煎薄餅捲入香料烤雞肉與爽脆沙律菜',
        priceDineIn: 55,
        altPosterPrice: 75,
        image: '/images/kebab-wrap.webp',
        isSignature: true,
      },
      {
        id: 'set-lunch-C',
        code: 'C',
        nameEn: 'Mediterranean Chicken Kebab Bowl',
        nameZh: '地中海烤雞肉碗',
        noteEn: 'Choice of rice, French fries or salad',
        noteZh: '可配白飯、薯條或沙律',
        priceDineIn: 55,
        altPosterPrice: 75,
        requiredOptions: [
          { id: 'rice', labelZh: '配白飯', labelEn: 'With Rice' },
          { id: 'fries', labelZh: '配薯條', labelEn: 'With Fries' },
          { id: 'salad', labelZh: '配沙律', labelEn: 'With Salad' },
        ],
      },
      {
        id: 'set-lunch-D',
        code: 'D',
        nameEn: 'Chicken Tikka with Rice',
        nameZh: '印度香料烤雞配香飯',
        noteEn: 'Chargrilled boneless chicken marinated in chili & yoghurt',
        noteZh: '紅椒香料乳酪醃製炭烤無骨雞件配香飯',
        priceDineIn: 55,
        altPosterPrice: 75,
      },
      {
        id: 'set-lunch-E',
        code: 'E',
        nameEn: 'Mutton Curry with Rice or Plain Naan',
        nameZh: '羊肉咖喱配飯／原味烤餅',
        noteEn: 'Slow-braised New Zealand mutton in aromatic curry gravy',
        noteZh: '慢燉新西蘭羊肉配濃郁香料咖喱，可選白飯或原味烤餅',
        priceDineIn: 65,
        altPosterPrice: 85,
        image: '/images/diner-1.webp',
        isSignature: true,
        requiredOptions: [
          { id: 'rice', labelZh: '配白飯', labelEn: 'With Rice' },
          { id: 'naan', labelZh: '配原味烤餅', labelEn: 'With Plain Naan' },
        ],
      },
      {
        id: 'set-lunch-F',
        code: 'F',
        nameEn: 'Chicken Curry with Rice or Plain Naan',
        nameZh: '咖喱雞配飯／原味烤餅',
        noteEn: 'Boneless chicken simmered in warm tomato-spice curry',
        noteZh: '無骨雞肉配番茄香料咖喱，可選白飯或原味烤餅',
        priceDineIn: 55,
        altPosterPrice: 75,
        requiredOptions: [
          { id: 'rice', labelZh: '配白飯', labelEn: 'With Rice' },
          { id: 'naan', labelZh: '配原味烤餅', labelEn: 'With Plain Naan' },
        ],
      },
      {
        id: 'set-lunch-G',
        code: 'G',
        nameEn: 'Chicken Biryani',
        nameZh: '印度雞肉香飯',
        noteEn: 'Fragrant saffron basmati rice layered with spiced chicken',
        noteZh: '番紅花印度長米配香料雞肉焗製',
        priceDineIn: 55,
        altPosterPrice: 75,
        isSignature: true,
      },
    ],
  },
  {
    id: 'tea',
    hours: '15:00 – 17:00',
    titleEn: 'Afternoon Tea Set',
    titleZh: '下午茶套餐',
    subtitleEn: 'Light plates & crispy wraps · Includes canned soft drink',
    subtitleZh: '午後輕食及脆餅 · 奉送汽水一罐',
    drinkNoteEn: 'Includes soft drink · Upgrade to Masala Tea or Iced Chocolate +HK$5',
    drinkNoteZh: '跟餐奉送汽水 · 加 HK$5 可轉配印度香料奶茶或凍朱古力',
    pricingNoteEn: 'Served 15:00–17:00 daily. Cash only.',
    pricingNoteZh: '每日 15:00–17:00 供應 · 只收現金。',
    featuredImage: '/images/quesadilla.webp',
    items: [
      {
        id: 'set-tea-A',
        code: 'A',
        nameEn: 'Vegetarian Samosa',
        nameZh: '素菜印度咖喱角',
        noteEn: 'Crisp pastry filled with spiced potatoes & peas',
        noteZh: '香脆酥皮包裹香料薯仔青豆餡',
        priceDineIn: 45,
        dietTag: 'veg',
      },
      {
        id: 'set-tea-B',
        code: 'B',
        nameEn: 'Fish & Chips (with Fries or Rice)',
        nameZh: '炸魚柳配薯條／白飯',
        noteEn: 'Golden breaded sole fillet with fries or steamed rice',
        noteZh: '金黃炸魚柳配薯條或白飯',
        priceDineIn: 55,
        requiredOptions: [
          { id: 'fries', labelZh: '配薯條', labelEn: 'With Fries' },
          { id: 'rice', labelZh: '配白飯', labelEn: 'With Rice' },
        ],
      },
      {
        id: 'set-tea-C',
        code: 'C',
        nameEn: 'Chicken Tacos',
        nameZh: '墨西哥雞肉玉米餅',
        noteEn: 'Soft tacos with chicken, guacamole & mango salsa',
        noteZh: '雞肉玉米餅配牛油果醬、酸忌廉及芒果莎莎',
        priceDineIn: 55,
        image: '/images/openrice-1.webp',
        isSignature: true,
      },
      {
        id: 'set-tea-D',
        code: 'D',
        nameEn: 'Chicken Quesadilla',
        nameZh: '墨西哥雞肉芝士軟烤餅',
        noteEn: 'Melted cheese & seasoned chicken with trio of dips',
        noteZh: '香煎芝士雞肉夾餅配三色沾醬',
        priceDineIn: 55,
        image: '/images/quesadilla.webp',
        isSignature: true,
      },
      {
        id: 'set-tea-E',
        code: 'E',
        nameEn: 'Signature Nachos',
        nameZh: '自家製脆玉米片 Nachos',
        noteEn: 'Homemade tortilla chips with guacamole, sour cream & salsa',
        noteZh: '店內現炸脆玉米片配三式沾醬',
        priceDineIn: 55,
        dietTag: 'veg',
      },
      {
        id: 'set-tea-F',
        code: 'F',
        nameEn: 'Any 9" Thin Crust Pizza on Menu',
        nameZh: '自選 9 吋意式薄餅',
        noteEn: 'Baked to order on crisp thin dough',
        noteZh: '即叫即焗 9 吋薄脆批底，設素食或雞肉口味',
        priceDineIn: 55,
        dietTag: 'veg_option',
        requiredOptions: [
          { id: 'margherita', labelZh: '瑪格麗特（素食）', labelEn: 'Margherita (Veg)' },
          { id: 'mushroom', labelZh: '菇先生野菌（素食）', labelEn: 'Wild Mushroom (Veg)' },
          { id: 'multiveg', labelZh: '多素派（素食）', labelEn: 'Multi-Veg (Veg)' },
          { id: 'chicken', labelZh: '一口雞肉牛油果', labelEn: 'Chicken Avocado' },
        ],
      },
      {
        id: 'set-tea-G',
        code: 'G',
        nameEn: 'Penne Arrabbiata',
        nameZh: '香辣番茄長通粉',
        noteEn: 'Penne pasta in spicy garlic-tomato sauce',
        noteZh: '微辣蒜香番茄醬長通粉',
        priceDineIn: 55,
        dietTag: 'veg',
      },
    ],
  },
  {
    id: 'dinner',
    hours: '17:00 – 22:00',
    titleEn: 'Dinner Set',
    titleZh: '晚市套餐',
    subtitleEn: 'Evening main plates · Includes canned soft drink',
    subtitleZh: '晚市主食套餐 · 奉送汽水一罐',
    drinkNoteEn: 'Includes soft drink · Upgrade to Masala Tea or Iced Chocolate +HK$5',
    drinkNoteZh: '跟餐奉送汽水 · 加 HK$5 可轉配印度香料奶茶或凍朱古力',
    pricingNoteEn: 'Served 17:00–22:00 daily. Cash only.',
    pricingNoteZh: '每日 17:00–22:00 供應 · 只收現金。',
    featuredImage: '/images/diner-1.webp',
    items: [
      {
        id: 'set-dinner-A',
        code: 'A',
        nameEn: 'Any 9" Thin Crust Pizza on Menu',
        nameZh: '自選 9 吋意式薄餅',
        noteEn: 'Choice of Margherita, Multi-Veg, Wild Mushroom or Chicken Avocado',
        noteZh: '可選瑪格麗特、田園多素、野菌火箭菜或一口雞肉牛油果',
        priceDineIn: 75,
        dietTag: 'veg_option',
        requiredOptions: [
          { id: 'margherita', labelZh: '瑪格麗特（素食）', labelEn: 'Margherita (Veg)' },
          { id: 'mushroom', labelZh: '菇先生野菌（素食）', labelEn: 'Wild Mushroom (Veg)' },
          { id: 'multiveg', labelZh: '多素派（素食）', labelEn: 'Multi-Veg (Veg)' },
          { id: 'chicken', labelZh: '一口雞肉牛油果', labelEn: 'Chicken Avocado' },
        ],
      },
      {
        id: 'set-dinner-B',
        code: 'B',
        nameEn: 'Chicken Kebab Wrap',
        nameZh: '地中海烤雞串卷',
        noteEn: 'Crisp toasted wrap packed with spiced roasted chicken',
        noteZh: '外層微焦香脆，夾入香料烤雞肉',
        priceDineIn: 75,
        image: '/images/kebab-wrap.webp',
      },
      {
        id: 'set-dinner-C',
        code: 'C',
        nameEn: 'Mediterranean Chicken Kebab Bowl',
        nameZh: '地中海烤雞肉碗',
        noteEn: 'Choice of rice, French fries or fresh garden salad',
        noteZh: '可配白飯、薯條或沙律',
        priceDineIn: 75,
        requiredOptions: [
          { id: 'rice', labelZh: '配白飯', labelEn: 'With Rice' },
          { id: 'fries', labelZh: '配薯條', labelEn: 'With Fries' },
          { id: 'salad', labelZh: '配沙律', labelEn: 'With Salad' },
        ],
      },
      {
        id: 'set-dinner-D',
        code: 'D',
        nameEn: 'Chicken Tikka with Rice',
        nameZh: '印度香料烤雞配香飯',
        noteEn: 'Charred boneless tikka pieces over steamed rice',
        noteZh: '炭烤無骨香料雞件配白飯',
        priceDineIn: 75,
      },
      {
        id: 'set-dinner-E',
        code: 'E',
        nameEn: 'Mutton Curry with Rice or Plain Naan',
        nameZh: '羊肉咖喱配飯／原味烤餅',
        noteEn: 'Tender New Zealand mutton in rich spice gravy',
        noteZh: '新西蘭羊腩配濃郁咖喱，可選白飯或原味烤餅',
        priceDineIn: 85,
        image: '/images/diner-1.webp',
        isSignature: true,
        requiredOptions: [
          { id: 'rice', labelZh: '配白飯', labelEn: 'With Rice' },
          { id: 'naan', labelZh: '配原味烤餅', labelEn: 'With Plain Naan' },
        ],
      },
      {
        id: 'set-dinner-F',
        code: 'F',
        nameEn: 'Chicken Curry with Rice or Plain Naan',
        nameZh: '咖喱雞配飯／原味烤餅',
        noteEn: 'Rich North Indian style chicken gravy with rice or naan',
        noteZh: '印度風味咖喱雞，可選白飯或原味烤餅',
        priceDineIn: 75,
        requiredOptions: [
          { id: 'rice', labelZh: '配白飯', labelEn: 'With Rice' },
          { id: 'naan', labelZh: '配原味烤餅', labelEn: 'With Plain Naan' },
        ],
      },
      {
        id: 'set-dinner-G',
        code: 'G',
        nameEn: 'Chicken Biryani',
        nameZh: '印度雞肉香飯',
        noteEn: 'Basmati rice cooked with cardamom, cloves & spiced chicken',
        noteZh: '傳統香料焗印度雞肉香飯',
        priceDineIn: 75,
      },
    ],
  },
];

export const CATEGORY_LABELS: Array<{
  id: 'all' | MenuCategory;
  labelEn: string;
  labelZh: string;
}> = [
  { id: 'all', labelEn: 'All Dishes', labelZh: '全部菜式' },
  { id: 'dips', labelEn: 'Mezze & Dips', labelZh: '中東沾醬與麵包' },
  { id: 'salads', labelEn: 'Salads', labelZh: '地中海沙律' },
  { id: 'shawarma', labelEn: 'Shawarma & Small Plates', labelZh: '烤肉卷與小食' },
  { id: 'big_plates', labelEn: 'Big Plates', labelZh: '招牌大盤主菜' },
  { id: 'pizza_pasta', labelEn: 'Pizza & Pasta', labelZh: '薄餅與意粉' },
  { id: 'seafood_chicken', labelEn: 'Seafood & Chicken Curry', labelZh: '海鮮與雞肉咖喱' },
  { id: 'mutton_paneer', labelEn: 'Mutton & Paneer', labelZh: '羊肉與茅屋芝士' },
  { id: 'biryani_naan', labelEn: 'Biryani & Naan', labelZh: '印度香飯與烤餅' },
];

export const ALA_CARTE_ITEMS: AlaCarteItem[] = [
  // Dips & Breads
  {
    id: 'dip-platter',
    code: '010',
    category: 'dips',
    nameEn: 'Mediterranean Dips Platter',
    nameZh: '地中海四式沾醬拼盤',
    descEn: 'Baba ganoush, hummus, muhammara & tahini dips served with warm Mediterranean bread basket.',
    descZh: '包含中東茄子醬、鷹嘴豆泥、紅椒核桃醬及芝麻醬，配三式地中海麵包籃。',
    priceDineIn: 98,
    priceDelivery: 118,
    isSignature: true,
    dietTag: 'veg',
  },
  {
    id: 'hummus-dip',
    code: '006',
    category: 'dips',
    nameEn: 'Hummus',
    nameZh: '招牌鷹嘴豆泥 Hummus',
    descEn: 'Chickpeas, tahini & lemon juice; served with choice of homemade sage, Turkish or pita bread.',
    descZh: '鷹嘴豆、中東芝麻醬及檸檬汁，配自選自家製鼠尾草包、土耳其包或口袋包。',
    priceDelivery: 82,
    isSignature: true,
    dietTag: 'veg',
    requiredOptions: [
      { id: 'sage', labelZh: '鼠尾草包', labelEn: 'Sage Bread' },
      { id: 'pita', labelZh: '口袋包 Pita', labelEn: 'Pita Bread' },
      { id: 'turkish', labelZh: '土耳其包', labelEn: 'Turkish Bread' },
    ],
  },
  {
    id: 'baba-ganoush',
    code: '007',
    category: 'dips',
    nameEn: 'Baba Ganoush',
    nameZh: '煙燻中東茄子醬',
    descEn: 'Smoked aubergine, tahini & molasses; served with homemade sage, Turkish or pita bread.',
    descZh: '煙燻茄子拌芝麻醬及糖蜜，配自選麵包。',
    priceDelivery: 82,
    dietTag: 'veg',
    requiredOptions: [
      { id: 'sage', labelZh: '鼠尾草包', labelEn: 'Sage Bread' },
      { id: 'pita', labelZh: '口袋包 Pita', labelEn: 'Pita Bread' },
      { id: 'turkish', labelZh: '土耳其包', labelEn: 'Turkish Bread' },
    ],
  },
  {
    id: 'muhammara',
    code: '008',
    category: 'dips',
    nameEn: 'Muhammara',
    nameZh: '紅椒核桃沾醬',
    descEn: 'Red bell peppers, walnuts & extra-virgin olive oil; served with flatbread.',
    descZh: '紅燈籠椒、核桃仁及初榨橄欖油，配自選麵包。',
    priceDineIn: 68,
    priceDelivery: 82,
    dietTag: 'veg',
    requiredOptions: [
      { id: 'sage', labelZh: '鼠尾草包', labelEn: 'Sage Bread' },
      { id: 'pita', labelZh: '口袋包 Pita', labelEn: 'Pita Bread' },
      { id: 'turkish', labelZh: '土耳其包', labelEn: 'Turkish Bread' },
    ],
  },
  {
    id: 'tahini-dip',
    code: '009',
    category: 'dips',
    nameEn: 'Tahini Dip',
    nameZh: '中東芝麻醬',
    descEn: 'Sesame & extra-virgin olive oil; served with homemade sage, Turkish or pita bread.',
    descZh: '中東芝麻醬配初榨橄欖油，附自選麵包。',
    priceDineIn: 68,
    priceDelivery: 82,
    dietTag: 'veg',
    requiredOptions: [
      { id: 'sage', labelZh: '鼠尾草包', labelEn: 'Sage Bread' },
      { id: 'pita', labelZh: '口袋包 Pita', labelEn: 'Pita Bread' },
      { id: 'turkish', labelZh: '土耳其包', labelEn: 'Turkish Bread' },
    ],
  },
  {
    id: 'bread-basket',
    category: 'dips',
    nameEn: 'Mezze Bread Basket',
    nameZh: '三式地中海麵包籃',
    descEn: 'Homemade sage bread, pita bread and Turkish bread.',
    descZh: '自家製中東鼠尾草包、中東口袋包及土耳其包。',
    priceDelivery: 46,
    dietTag: 'veg',
  },

  // Salads
  {
    id: 'halloumi-salad',
    code: '001',
    category: 'salads',
    nameEn: 'Grilled Halloumi Cheese Salad',
    nameZh: '希臘哈羅米芝士沙律',
    descEn: 'Grilled halloumi cheese with rocca & cherry tomatoes.',
    descZh: '香煎哈羅米芝士配火箭菜及車厘茄。',
    priceDineIn: 68,
    priceDelivery: 82,
    image: '/images/diner-5.webp',
    isSignature: true,
    dietTag: 'veg',
  },
  {
    id: 'fattoush-salad',
    code: '002',
    category: 'salads',
    nameEn: 'Fattoush Salad',
    nameZh: '阿拉伯混合綠色沙律',
    descEn: 'Arabian mixed green salad with crispy pita shards & pomegranate molasses.',
    descZh: '阿拉伯混合蔬菜沙律配脆烤餅片、石榴籽及石榴糖蜜。',
    priceDineIn: 68,
    priceDelivery: 82,
    image: '/images/fattoush-salad.webp',
    isSignature: true,
    dietTag: 'veg',
  },
  {
    id: 'greek-salad',
    code: '003',
    category: 'salads',
    nameEn: 'Traditional Greek Salad',
    nameZh: '傳統希臘沙律',
    descEn: 'Black olives, feta cheese, cherry tomatoes & extra-virgin olive oil.',
    descZh: '黑橄欖、菲達芝士、車厘茄及初榨橄欖油。',
    priceDineIn: 68,
    priceDelivery: 82,
    dietTag: 'veg',
  },
  {
    id: 'nicoise-salad',
    code: '004',
    category: 'salads',
    nameEn: 'Niçoise Salad',
    nameZh: '尼斯沙律',
    descEn: 'Anchovies, tuna, avocado & imported garden vegetables in extra-virgin olive oil.',
    descZh: '銀魚柳、吞拿魚、牛油果及進口田園沙律菜。',
    priceDineIn: 90,
    priceDelivery: 108,
  },

  // Shawarma & Small Plates
  {
    id: 'chicken-kebab-roll',
    category: 'shawarma',
    nameEn: 'Chicken Kebab Roll',
    nameZh: '烤雞肉串卷',
    descEn: 'Griddled wrap with spiced chicken kebab; optional combo with French fries & drink.',
    descZh: '烤雞肉卷（單點 HK$82 外賣價／配薯條及飲品套餐 HK$112）。',
    priceDelivery: 82,
    image: '/images/kebab-wrap.webp',
    isSignature: true,
    requiredOptions: [
      { id: 'alacarte', labelZh: '單點雞肉卷', labelEn: 'Wrap Only', priceOverride: 82 },
      { id: 'combo', labelZh: '配薯條及汽水套餐', labelEn: 'Combo w/ Fries & Drink', priceOverride: 112 },
    ],
  },
  {
    id: 'kebab-bowl',
    category: 'shawarma',
    nameEn: 'Mediterranean Chicken Kebab Bowl',
    nameZh: '地中海烤雞肉沙律碗',
    descEn: 'Served with choice of rice, French fries or salad.',
    descZh: '可配白飯、薯條或沙律。',
    priceDelivery: 90,
    requiredOptions: [
      { id: 'rice', labelZh: '配白飯', labelEn: 'With Rice' },
      { id: 'fries', labelZh: '配薯條', labelEn: 'With Fries' },
      { id: 'salad', labelZh: '配沙律', labelEn: 'With Salad' },
    ],
  },
  {
    id: 'chicken-tacos',
    category: 'shawarma',
    nameEn: 'Chicken Tacos (3 Pcs)',
    nameZh: '墨西哥雞肉玉米餅 (3件)',
    descEn: 'Chicken, black beans, guacamole, sour cream & parsley.',
    descZh: '香煎雞肉、黑豆、牛油果醬、酸忌廉及歐芹。',
    priceDelivery: 82,
    image: '/images/openrice-1.webp',
    isSignature: true,
  },
  {
    id: 'chicken-quesadilla',
    category: 'shawarma',
    nameEn: 'Chicken Quesadilla',
    nameZh: '墨西哥雞肉芝士軟烤餅',
    descEn: 'Melted cheese & seasoned chicken in lightly crisped tortillas with dips.',
    descZh: '雙面煎烤餅夾滿芝士與雞肉，配牛油果醬、莎莎及酸忌廉。',
    priceDelivery: 82,
    image: '/images/quesadilla.webp',
    isSignature: true,
  },
  {
    id: 'signature-nachos',
    category: 'shawarma',
    nameEn: 'Hummus Signature Nachos',
    nameZh: '招牌自家製脆玉米片',
    descEn: 'Homemade tortilla chips served with guacamole, sour cream & mango salsa.',
    descZh: '自家炸玉米脆片配牛油果醬、酸忌廉及芒果莎莎。',
    priceDelivery: 82,
    dietTag: 'veg',
  },
  {
    id: 'fish-and-chips',
    category: 'shawarma',
    nameEn: 'Fish And Chips',
    nameZh: '炸魚柳配薯條／白飯',
    descEn: 'Deep-fried breaded fish fillets served with French fries or rice.',
    descZh: '酥炸魚柳配薯條或白飯。',
    priceDelivery: 82,
    requiredOptions: [
      { id: 'fries', labelZh: '配薯條', labelEn: 'With Fries' },
      { id: 'rice', labelZh: '配白飯', labelEn: 'With Rice' },
    ],
  },
  {
    id: 'french-fries',
    category: 'shawarma',
    nameEn: 'French Fries',
    nameZh: '香脆薯條',
    descEn: 'Crisp crinkle-cut golden fries.',
    descZh: '即炸金黃粗薯條。',
    priceDelivery: 36,
    dietTag: 'veg',
  },
  {
    id: 'tandoori-chicken',
    category: 'shawarma',
    nameEn: 'Tandoori Chargrilled Chicken',
    nameZh: '天多里香料烤雞',
    descEn: 'Chargrilled chicken marinated in homemade Indian spices and yoghurt.',
    descZh: '乳酪及印度香料醃製炭烤雞，可選半隻（HK$84）或全隻（HK$168）。',
    priceDelivery: 84,
    isSignature: true,
    isSpicy: true,
    requiredOptions: [
      { id: 'half', labelZh: '半隻 Half', labelEn: 'Half', priceOverride: 84 },
      { id: 'whole', labelZh: '全隻 Whole', labelEn: 'Whole', priceOverride: 168 },
    ],
  },
  {
    id: 'chicken-tikka-5pcs',
    category: 'shawarma',
    nameEn: 'Chicken Tikka (5 Pcs)',
    nameZh: '印度紅椒烤雞塊 (5件)',
    descEn: 'Chargrilled chicken marinated in red chili flakes & Indian spices.',
    descZh: '辣椒碎及傳統香料醃製炭烤雞肉。',
    priceDelivery: 114,
    isSpicy: true,
  },
  {
    id: 'lamb-seekh-kebab',
    category: 'shawarma',
    nameEn: 'Lamb Seekh Kebab',
    nameZh: '印式羊肉串燒',
    descEn: 'Spiced minced lamb skewers cooked in the tandoor.',
    descZh: '香料手打羊肉串烤製。',
    priceDelivery: 118,
    isSpicy: true,
  },

  // Big Plates
  {
    id: 'lamb-shank',
    category: 'big_plates',
    nameEn: 'Roasted New Zealand Lamb Shank',
    nameZh: '香烤新西蘭羊膝',
    descEn: 'Served on a sizzling plate with Mediterranean dips.',
    descZh: '鐵板慢烤新西蘭羊膝配地中海沾醬。',
    priceDelivery: 192,
    isSignature: true,
  },
  {
    id: 'moroccan-lamb-lollipops',
    category: 'big_plates',
    nameEn: 'Grilled Moroccan Lamb Lollipops',
    nameZh: '摩洛哥香料烤羊架',
    descEn: 'Served with mashed potato, rainbow carrots & pomegranate sauce.',
    descZh: '配幼滑薯蓉、七彩甘筍及石榴汁。',
    priceDelivery: 192,
    isSignature: true,
  },
  {
    id: 'chicken-cordon-bleu',
    category: 'big_plates',
    nameEn: 'Chicken Cordon Bleu',
    nameZh: '芝士釀雞扒配迷迭香汁',
    descEn: 'Chicken breast stuffed with cheese & rosemary sauce; served with fries & seasonal vegetables.',
    descZh: '芝士釀雞胸配迷迭香汁、薯條及時蔬。',
    priceDelivery: 94,
  },

  // Pizza & Pasta
  {
    id: 'thin-crust-pizza',
    category: 'pizza_pasta',
    nameEn: '9" Thin Crust Pizza',
    nameZh: '9 吋意式薄脆薄餅',
    descEn: 'Choice of Margherita, Multi-Veg, Wild Mushroom & Rocket, or Chicken & Avocado.',
    descZh: '可選瑪格麗特、多素派、菇先生野菌火箭菜或一口雞肉牛油果。',
    priceDelivery: 78,
    dietTag: 'veg_option',
    requiredOptions: [
      { id: 'margherita', labelZh: '瑪格麗特（素食）', labelEn: 'Margherita (Veg)' },
      { id: 'mushroom', labelZh: '菇先生野菌（素食）', labelEn: 'Wild Mushroom (Veg)' },
      { id: 'multiveg', labelZh: '多素派（素食）', labelEn: 'Multi-Veg (Veg)' },
      { id: 'chicken', labelZh: '一口雞肉牛油果', labelEn: 'Chicken Avocado' },
    ],
  },
  {
    id: 'penne-arrabbiata',
    category: 'pizza_pasta',
    nameEn: 'Penne Arrabbiata',
    nameZh: '香辣蒜香番茄長通粉',
    descEn: 'Penne pasta with a spicy garlic tomato sauce.',
    descZh: '微辣蒜蓉番茄醬拌長通粉。',
    priceDelivery: 82,
    dietTag: 'veg',
    isSpicy: true,
  },
  {
    id: 'spaghetti-marinara',
    category: 'pizza_pasta',
    nameEn: 'Spaghetti Marinara',
    nameZh: '海鮮番茄意粉',
    descEn: 'Seafood pasta with tomato sauce & shaved Parmesan.',
    descZh: '海鮮配番茄醬及巴馬臣芝士。',
    priceDelivery: 106,
    image: '/images/seafood-platter.webp',
  },
  {
    id: 'chicken-alfredo',
    category: 'pizza_pasta',
    nameEn: 'Chicken Alfredo',
    nameZh: '奶油野菌雞肉意粉',
    descEn: 'Cream pasta with chicken, mixed mushrooms & shaved Parmesan.',
    descZh: '忌廉汁配雞肉、雜菌及巴馬臣芝士。',
    priceDelivery: 106,
  },

  // Seafood & Chicken Curries
  {
    id: 'butter-chicken',
    category: 'seafood_chicken',
    nameEn: 'Hummus Butter Chicken',
    nameZh: '牛油番茄咖喱雞',
    descEn: 'Roasted boneless chicken in a mild tomato butter gravy.',
    descZh: '炭烤無骨雞肉配香滑牛油番茄咖喱。',
    priceDelivery: 118,
    isSignature: true,
  },
  {
    id: 'chicken-tikka-masala',
    category: 'seafood_chicken',
    nameEn: 'Chicken Tikka Masala',
    nameZh: '馬薩拉烤雞咖喱',
    descEn: 'BBQ chicken blended in fresh Indian spices & thick masala gravy.',
    descZh: '炭烤雞肉配現磨印度香料馬薩拉濃汁。',
    priceDelivery: 131,
    isSpicy: true,
  },
  {
    id: 'chicken-kadai',
    category: 'seafood_chicken',
    nameEn: 'Chicken Kadai',
    nameZh: '鐵鍋香料炒雞',
    descEn: 'Cooked with freshly ground masala, onion & tomatoes.',
    descZh: '現磨香料拌炒洋蔥、番茄及雞肉。',
    priceDelivery: 118,
    isSpicy: true,
  },
  {
    id: 'shrimp-masala',
    category: 'seafood_chicken',
    nameEn: 'Shrimp Masala',
    nameZh: '印度香料大蝦咖喱',
    descEn: 'Shrimp cooked in a rich onion & tomato gravy.',
    descZh: '大蝦配洋蔥及番茄香料咖喱。',
    priceDelivery: 108,
    image: '/images/grilled-prawns.webp',
    isSpicy: true,
  },
  {
    id: 'shrimp-kadai',
    category: 'seafood_chicken',
    nameEn: 'Shrimp Kadai',
    nameZh: '香辣甜椒炒大蝦',
    descEn: 'Stir-fried shrimp with capsicum & tomatoes spiced with green chili and black pepper.',
    descZh: '大蝦配燈籠椒、番茄、青辣椒及黑椒炒製。',
    priceDelivery: 108,
    isSpicy: true,
  },
  {
    id: 'goan-fish-curry',
    category: 'seafood_chicken',
    nameEn: 'Goan Fish Curry',
    nameZh: '果阿椰香咖喱魚柳',
    descEn: 'Sole fillets cooked in a creamy coconut sauce with Indian spices.',
    descZh: '龍脷魚柳配香滑椰奶及印度香料。',
    priceDelivery: 96,
    image: '/images/grilled-fish.webp',
  },
  {
    id: 'fish-masala',
    category: 'seafood_chicken',
    nameEn: 'Fish Masala',
    nameZh: '番茄香料咖喱魚柳',
    descEn: 'Sole fillet cooked in tomatoes & Indian spices.',
    descZh: '龍脷魚柳配番茄及印度香料烹調。',
    priceDelivery: 96,
  },

  // Mutton & Paneer
  {
    id: 'mutton-curry',
    code: '034',
    category: 'mutton_paneer',
    nameEn: 'Mutton Curry',
    nameZh: '招牌羊肉咖喱',
    descEn: 'Mutton cooked with cashew nuts, cloves, bay leaf & cardamom.',
    descZh: '腰果、丁香、月桂葉及豆蔻慢燉新西蘭羊肉。',
    priceDineIn: 90,
    priceDelivery: 108,
    image: '/images/diner-1.webp',
    isSignature: true,
    isSpicy: true,
  },
  {
    id: 'mutton-korma',
    code: '035',
    category: 'mutton_paneer',
    nameEn: 'Mutton Korma',
    nameZh: '腰果忌廉羊肉咖喱',
    descEn: 'New Zealand mutton in creamy cashew nut curry with cardamom flavor.',
    descZh: '腰果蓉及豆蔻忌廉咖喱慢煮新西蘭羊肉。',
    priceDineIn: 90,
    priceDelivery: 108,
  },
  {
    id: 'rogan-josh',
    code: '036',
    category: 'mutton_paneer',
    nameEn: 'Rogan Josh',
    nameZh: '克什米爾香料燉羊肉',
    descEn: 'New Zealand mutton in an aromatic Kashmiri-style curry.',
    descZh: '克什米爾風味香料燉新西蘭羊肉。',
    priceDineIn: 95,
    priceDelivery: 114,
    isSpicy: true,
  },
  {
    id: 'lamb-kadai',
    code: '037',
    category: 'mutton_paneer',
    nameEn: 'Lamb Kadai',
    nameZh: '生薑甜椒炒羔羊',
    descEn: 'Tender New Zealand lamb cubes cooked with bell pepper, ginger & garlic.',
    descZh: '新西蘭羔羊粒配燈籠椒、薑絲及蒜香炒製。',
    priceDineIn: 95,
    priceDelivery: 114,
    isSpicy: true,
  },
  {
    id: 'paneer-makhani',
    category: 'mutton_paneer',
    nameEn: 'Paneer Makhani',
    nameZh: '自家製茅屋芝士番茄咖喱',
    descEn: 'Homemade cottage cheese cooked in a creamy tomato gravy.',
    descZh: '自家製茅屋芝士球配濃香番茄奶油咖喱。',
    priceDelivery: 107,
    dietTag: 'veg',
  },
  {
    id: 'paneer-kadai',
    category: 'mutton_paneer',
    nameEn: 'Stuffed Paneer Curry',
    nameZh: '乾果釀茅屋芝士咖喱',
    descEn: 'Homemade cottage cheese stuffed with dried fruits in tomato & cashew curry.',
    descZh: '茅屋芝士球釀乾果配番茄腰果蓉奶油咖喱。',
    priceDelivery: 107,
    dietTag: 'veg',
  },
  {
    id: 'dal-hummus',
    category: 'mutton_paneer',
    nameEn: 'Dal Hummus',
    nameZh: '慢燉黑扁豆咖喱',
    descEn: 'Black lentils simmered overnight with tomatoes & Indian spices.',
    descZh: '黑扁豆通宵慢燉，配番茄及印度香料。',
    priceDelivery: 60,
    dietTag: 'veg',
  },

  // Biryani & Naan
  {
    id: 'saffron-pulao',
    category: 'biryani_naan',
    nameEn: 'Saffron Pulao',
    nameZh: '番紅花印度香飯',
    descEn: 'Basmati rice flavored with saffron & herbs.',
    descZh: '番紅花及香草煮印度長米。',
    priceDelivery: 48,
    dietTag: 'veg',
  },
  {
    id: 'veg-biryani',
    category: 'biryani_naan',
    nameEn: 'Lucknow Vegetable Biryani',
    nameZh: '拉格納素菜印度香飯',
    descEn: 'Seasonal vegetables & basmati rice slow-cooked with saffron; served with raita & Mirchi ka salan.',
    descZh: '時蔬配番紅花印度香飯慢焗，附乳酪汁及香料配汁。',
    priceDelivery: 60,
    dietTag: 'veg',
  },
  {
    id: 'chicken-biryani',
    category: 'biryani_naan',
    nameEn: 'Chicken Biryani',
    nameZh: '印度雞肉香飯',
    descEn: 'Fragrant Indian spiced chicken and basmati rice.',
    descZh: '印度香料雞肉配番紅花長米焗製。',
    priceDelivery: 90,
    isSignature: true,
  },
  {
    id: 'prawn-biryani',
    category: 'biryani_naan',
    nameEn: 'Prawn Biryani',
    nameZh: '印度大蝦香飯',
    descEn: 'Basmati rice dum-cooked with prawns & herbs, served with Mirchi ka salan.',
    descZh: '鮮蝦配香料印度長米慢焗。',
    priceDelivery: 96,
  },
  {
    id: 'gosht-biryani',
    category: 'biryani_naan',
    nameEn: 'Gosht Mutton Biryani',
    nameZh: '新西蘭羊肉香飯',
    descEn: 'New Zealand mutton, basmati rice, yoghurt, mint & saffron.',
    descZh: '新西蘭羊肉配薄荷、乳酪及番紅花香飯。',
    priceDelivery: 102,
    isSignature: true,
  },
  {
    id: 'garlic-naan',
    category: 'biryani_naan',
    nameEn: 'Garlic Naan w/ Cilantro',
    nameZh: '蒜蓉香菜烤餅',
    descEn: 'Hand-stretched dough blistered in the tandoor with garlic & fresh coriander.',
    descZh: '即叫即拍烤餅掃上蒜蓉及新鮮芫荽。',
    priceDelivery: 30,
    image: '/images/garlic-naan.webp',
    isSignature: true,
    dietTag: 'veg',
  },
  {
    id: 'butter-naan',
    category: 'biryani_naan',
    nameEn: 'Butter Naan',
    nameZh: '牛油烤餅',
    descEn: 'Warm tandoori naan brushed with melted butter.',
    descZh: '香軟牛油印度烤餅。',
    priceDelivery: 30,
    dietTag: 'veg',
  },
  {
    id: 'plain-naan',
    code: '048',
    category: 'biryani_naan',
    nameEn: 'Plain Naan',
    nameZh: '原味烤餅',
    descEn: 'Classic oven-baked flatbread for scooping curries and dips.',
    descZh: '經典炭烤原味烤餅（堂食單據確認價 HK$20）。',
    priceDineIn: 20,
    priceDelivery: 24,
    dietTag: 'veg',
  },
  {
    id: 'tandoor-roti',
    category: 'biryani_naan',
    nameEn: 'Tandoor Roti',
    nameZh: '印度全麥薄餅 Roti',
    descEn: 'Crisp whole-wheat flatbread baked in the tandoor.',
    descZh: '炭爐烤製全麥薄餅。',
    priceDelivery: 18,
    dietTag: 'veg',
  },
  {
    id: 'aloo-paratha',
    category: 'biryani_naan',
    nameEn: 'Aloo Paratha',
    nameZh: '香料薯仔餡煎餅',
    descEn: 'Flaky griddle flatbread stuffed with spiced mashed potato.',
    descZh: '印度香料薯蓉夾餡煎餅。',
    priceDelivery: 36,
    dietTag: 'veg',
  },
];

export const DRINK_ITEMS: DrinkItem[] = [
  {
    id: 'drink-soft',
    nameEn: 'Canned Soft Drink',
    nameZh: '罐裝汽水',
    descEn: 'Included with Lunch, Afternoon Tea & Dinner Sets.',
    descZh: '已包含於午市、下午茶及晚市套餐內。',
    priceLabelEn: 'Included w/ Set',
    priceLabelZh: '跟餐奉送',
  },
  {
    id: 'drink-masala-tea',
    nameEn: 'Masala Tea (Hot / Iced)',
    nameZh: '印度香料奶茶（熱／凍）',
    descEn: 'Spiced black tea brewed with milk and aromatic Indian spices.',
    descZh: '傳統印度香料奶茶，套餐可加 HK$5 轉配。',
    priceLabelEn: '+HK$5 w/ Set',
    priceLabelZh: '套餐加 HK$5 轉配',
    unitPrice: 5,
  },
  {
    id: 'drink-iced-chocolate',
    code: '086',
    nameEn: 'Iced Chocolate',
    nameZh: '凍朱古力',
    descEn: 'Verified set-upgrade drink on dine-in receipt.',
    descZh: '堂食單據確認品項，套餐可加 HK$5 轉配。',
    priceLabelEn: '+HK$5 w/ Set',
    priceLabelZh: '套餐加 HK$5 轉配',
    unitPrice: 5,
  },
];

export const HOME_SIGNATURES = [
  {
    id: 'sig-mutton',
    nameZh: '招牌羊肉咖喱',
    nameEn: 'Mutton Curry',
    descZh: '新西蘭羊肉以腰果、丁香及豆蔻慢燉，可配白飯或原味烤餅。',
    descEn: 'Slow-braised New Zealand mutton with cashew nuts and cardamom, served with rice or plain naan.',
    image: '/images/diner-1.webp',
    priceNoteZh: '單點堂食 HK$90 · 晚市套餐 HK$85',
    priceNoteEn: 'À la carte HK$90 · Dinner Set HK$85',
  },
  {
    id: 'sig-kebab',
    nameZh: '地中海烤雞串卷',
    nameEn: 'Chicken Kebab Wrap',
    descZh: '香煎薄餅捲入香料烤雞肉與爽脆生菜，份量紮實。',
    descEn: 'Griddled flatbread filled with spiced roasted chicken and crisp greens.',
    image: '/images/kebab-wrap.webp',
    priceNoteZh: '單點外賣 HK$82 · 午市 HK$55 / 晚市 HK$75',
    priceNoteEn: 'Delivery HK$82 · Lunch HK$55 / Dinner HK$75',
  },
  {
    id: 'sig-fattoush',
    nameZh: '阿拉伯混合綠色沙律',
    nameEn: 'Fattoush Salad',
    descZh: '酥脆中東薄餅片配鮮石榴籽、時蔬及濃郁石榴糖蜜。',
    descEn: 'Crisp fried pita shards tossed with pomegranate seeds, greens and molasses.',
    image: '/images/fattoush-salad.webp',
    priceNoteZh: '單點堂食 HK$68（外賣 HK$82）',
    priceNoteEn: 'Dine-in HK$68 (Delivery HK$82)',
  },
] as const;

export const RESTAURANT_PHOTOS = [
  {
    src: '/images/openrice-2.jpg',
    altZh: 'hummus 享廚館元朗安駿里店面與花磚露天座位',
    altEn: 'hummus 享廚館 storefront and mosaic outdoor tables on On Chun Lane',
    captionZh: '安駿里地舖與花磚露天座位',
    captionEn: 'On Chun Lane storefront & tile tables',
  },
  {
    src: '/images/interior-lamps.webp',
    altZh: '店內彩色馬賽克吊燈及花磚天花',
    altEn: 'Stained-glass mosaic pendant lamp and patterned ceiling tiles',
    captionZh: '店內彩繪玻璃吊燈',
    captionEn: 'Mosaic pendant lamps inside',
  },
] as const;
