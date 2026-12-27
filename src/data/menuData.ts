export interface OrderLine {
  sku: string;
  label: string;
  subtitle?: string;
  weightGrams: number;
  unitPrice: number;
  qty: number;
  category: 'nigiri' | 'maki' | 'sashimi' | 'drinks' | 'combo' | 'tower' | 'offer';
  image?: string;
}

export interface HeroCombo {
  id: string;
  sku: string;
  title: string;
  displayWord: string;
  jpLabel: string;
  themeHex: string;
  accentHex: string;
  textHex: string;
  description: string;
  weightGrams: number;
  price: number;
  pieces: number;
  preset: 'sake' | 'dragon' | 'toro';
  image: string;
}

export interface StackLayer {
  id: string;
  name: string;
  jpName: string;
  weightGrams: number;
  note: string;
  color: string;
  kind: 'makisu' | 'nori' | 'rice' | 'avocado' | 'tempura' | 'salmon' | 'tobiko';
}

export interface MenuSpread {
  id: string;
  sku: string;
  chapter: string;
  jpChapter: string;
  title: string;
  description: string;
  weightGrams: number;
  price: number;
  category: OrderLine['category'];
  image: string;
  highlights: string[];
  accentHex: string;
}

export interface BentoItem {
  sku: string;
  name: string;
  jpName: string;
  desc: string;
  weightGrams: number;
  price: number;
  image: string;
  badge?: string;
  hero?: boolean;
}

export interface BentoCategory {
  id: 'nigiri' | 'maki' | 'sashimi' | 'drinks';
  label: string;
  jpLabel: string;
  themeHex: string;
  inkHex: string;
  items: BentoItem[];
}

export interface ScaleItem {
  id: string;
  sku: string;
  name: string;
  weightGrams: number;
  price: number;
  category: 'nigiri' | 'maki' | 'sashimi' | 'drinks';
  color: string;
  meshType: 'salmonNigiri' | 'tunaNigiri' | 'dragonMaki' | 'avoMaki' | 'sashimiSlice' | 'matchaCup';
}

export interface OfferPoster {
  id: string;
  sku: string;
  tag: string;
  headlineTop: string;
  headlineBottom: string;
  subline: string;
  price: number;
  oldPrice: number;
  weightGrams: number;
  bgHex: string;
  accentHex: string;
  inkHex: string;
  image: string;
}

export interface GalleryScene {
  id: string;
  title: string;
  caption: string;
  image: string;
}

export const HERO_COMBOS: HeroCombo[] = [
  {
    id: 'sake-nigiri',
    sku: 'HERO-SAKE-01',
    title: 'Sake Nigiri Set',
    displayWord: 'SAKE NIGIRI',
    jpLabel: 'é®­æ¡ã‚Š',
    themeHex: '#C93B2B',
    accentHex: '#F7E7C6',
    textHex: '#FFF6E8',
    description:
      'PÃ¼rmÃ¼zlenmiÅŸ NorveÃ§ somonu, Ä±lÄ±k sirke pirinci shari ve taze rendelenmiÅŸ wasabi ile 8 parÃ§alÄ±k imza tabak.',
    weightGrams: 260,
    price: 580,
    pieces: 8,
    preset: 'sake',
    image: './images/dish-nigiri.png'
  },
  {
    id: 'dragon-maki',
    sku: 'HERO-DRAGON-02',
    title: 'Dragon Maki',
    displayWord: 'DRAGON MAKI',
    jpLabel: 'ãƒ‰ãƒ©ã‚´ãƒ³å·»',
    themeHex: '#23513B',
    accentHex: '#F3B44D',
    textHex: '#F4F1E6',
    description:
      'Ã‡Ä±tÄ±r ebi tempura Ã¼stÃ¼ne ince dilimlenmiÅŸ Hass avokado, hafif kavrulmuÅŸ somon ve parlayan turuncu tobiko.',
    weightGrams: 315,
    price: 640,
    pieces: 8,
    preset: 'dragon',
    image: './images/dish-dragon-maki.png'
  },
  {
    id: 'toro-omakase',
    sku: 'HERO-TORO-03',
    title: 'Toro Omakase',
    displayWord: 'OMAKASE',
    jpLabel: 'å¤§ãƒˆãƒ­ãŠä»»ã›',
    themeHex: '#1B3050',
    accentHex: '#E86A4A',
    textHex: '#F2EFE9',
    description:
      'Åefin seÃ§tiÄŸi mavi yÃ¼zgeÃ§li ton balÄ±ÄŸÄ± toro, yaÄŸlÄ± somon gÃ¶beÄŸi ve hamachi sashimi kombinasyonu.',
    weightGrams: 380,
    price: 920,
    pieces: 12,
    preset: 'toro',
    image: './images/dish-sashimi.png'
  }
];

export const STACK_LAYERS: StackLayer[] = [
  {
    id: 'makisu',
    name: 'Bambu Makisu',
    jpName: 'å·»ãç°¾',
    weightGrams: 0,
    note: 'Her mÃ¼kemmel rulonun baÅŸladÄ±ÄŸÄ± el Ã¶rgÃ¼sÃ¼ bambu zemin. Tabii ki yemiyoruz, sadece saygÄ± duyuyoruz.',
    color: '#C79B59',
    kind: 'makisu'
  },
  {
    id: 'nori',
    name: 'KavrulmuÅŸ Yaki Nori',
    jpName: 'ç„¼ãæµ·è‹”',
    weightGrams: 12,
    note: 'Ariake Deniziâ€™nden gelen Ã§Ä±tÄ±r deniz yosunu. SipariÅŸ anÄ±nda kesilir ki gevrekliÄŸini kaybetmesin.',
    color: '#1E2A21',
    kind: 'nori'
  },
  {
    id: 'rice',
    name: 'IlÄ±k Shari Pirinci',
    jpName: 'ã‚·ãƒ£ãƒª',
    weightGrams: 95,
    note: 'VÃ¼cut sÄ±caklÄ±ÄŸÄ±nda (36Â°C), kÄ±rmÄ±zÄ± pirinÃ§ sirkesi ve Hokkaido kombu ile dinlendirilmiÅŸ kÄ±sa taneli pirinÃ§.',
    color: '#F5EFE2',
    kind: 'rice'
  },
  {
    id: 'avocado',
    name: 'KremalÄ± Hass Avokado',
    jpName: 'ã‚¢ãƒœã‚«ãƒ‰',
    weightGrams: 48,
    note: 'BÄ±Ã§ak deÄŸdiÄŸinde yaÄŸ gibi aÃ§Ä±lan olgunlukta. Rulonun ipeksi dengesini kurar.',
    color: '#7EA844',
    kind: 'avocado'
  },
  {
    id: 'tempura',
    name: 'Ã‡Ä±tÄ±r Ebi Tempura',
    jpName: 'æµ·è€å¤©ã·ã‚‰',
    weightGrams: 62,
    note: 'Buzlu soda hamuruyla altÄ±n rengi kÄ±zartÄ±lmÄ±ÅŸ jumbo karides. IsÄ±rdÄ±ÄŸÄ±nda duyulan o net Ã§Ä±tÄ±rtÄ±.',
    color: '#E59F47',
    kind: 'tempura'
  },
  {
    id: 'salmon',
    name: 'PÃ¼rmÃ¼zlenmiÅŸ Somon',
    jpName: 'ç‚™ã‚Šã‚µãƒ¼ãƒ¢ãƒ³',
    weightGrams: 78,
    note: 'Alevle sadece 3 saniye Ã¶pÃ¼lÃ¼r; yÃ¼zeyindeki doÄŸal yaÄŸ karamelize olur, iÃ§i ise serin kalÄ±r.',
    color: '#F0754E',
    kind: 'salmon'
  },
  {
    id: 'tobiko',
    name: 'Tobiko & Susam',
    jpName: 'ã¨ã³ã£ã“',
    weightGrams: 20,
    note: 'UÃ§an balÄ±k havyarÄ± ve kavrulmuÅŸ siyah-beyaz susam. Her lokmada kÃ¼Ã§Ã¼k bir deniz patlamasÄ±.',
    color: '#FF5A26',
    kind: 'tobiko'
  }
];

export const TOTAL_STACK_GRAMS = STACK_LAYERS.reduce((sum, l) => sum + l.weightGrams, 0);

export const MENU_SPREADS: MenuSpread[] = [
  {
    id: 'spread-nigiri',
    sku: 'BOOK-NIGIRI-01',
    chapter: '01 Â· NÄ°GÄ°RÄ°',
    jpChapter: 'æ¡ã‚Šå¯¿å¸',
    title: 'Aburi Somon & Toro Nigiri',
    description:
      'Geleneksel Edomae tekniÄŸiyle elle ÅŸekillendirilmiÅŸ 6â€™lÄ± imza nigiri seÃ§kisi. YÄ±llanmÄ±ÅŸ nikiri soya cilasÄ± sÃ¼rÃ¼lerek servis edilir.',
    weightGrams: 220,
    price: 540,
    category: 'nigiri',
    image: './images/dish-nigiri.png',
    highlights: ['3x Aburi NorveÃ§ Somonu', '2x Bluefin Tuna Toro', 'Taze RendelenmiÅŸ Wasabi'],
    accentHex: '#C93B2B'
  },
  {
    id: 'spread-maki',
    sku: 'BOOK-MAKI-02',
    chapter: '02 Â· Ä°MZA MAKÄ°',
    jpChapter: 'ç‰¹é¸å·»ç‰©',
    title: 'Yuzu Dragon Roll',
    description:
      'DÄ±ÅŸÄ± ipek gibi avokado ve turuncu tobiko ile sarÄ±lÄ±, iÃ§i Ã§Ä±tÄ±r ebi tempura ve yuzu-trÃ¼f mayonezli 8 parÃ§a rulo.',
    weightGrams: 310,
    price: 620,
    category: 'maki',
    image: './images/dish-dragon-maki.png',
    highlights: ['8 ParÃ§a Uramaki', 'Yuzu-TrÃ¼f EmÃ¼lsiyon', 'KavrulmuÅŸ Siyah Susam'],
    accentHex: '#23513B'
  },
  {
    id: 'spread-sashimi',
    sku: 'BOOK-SASHIMI-03',
    chapter: '03 Â· SASHÄ°MÄ°',
    jpChapter: 'ãŠåˆºèº«ç››ã‚Š',
    title: 'Kumo Buz ÃœstÃ¼ Sashimi',
    description:
      'KÄ±rÄ±k buz yataÄŸÄ±nda sunulan ÅŸef kesimi 9 kalÄ±n dilim: somon gÃ¶beÄŸi, yakut ton balÄ±ÄŸÄ± ve sarÄ± kuyruk hamachi.',
    weightGrams: 260,
    price: 780,
    category: 'sashimi',
    image: './images/dish-sashimi.png',
    highlights: ['3x Somon GÃ¶beÄŸi', '3x Bluefin Tuna', '3x Hamachi & Shiso'],
    accentHex: '#1B3050'
  },
  {
    id: 'spread-matcha',
    sku: 'BOOK-MATCHA-04',
    chapter: '04 Â· MATCHA & TATLI',
    jpChapter: 'æŠ¹èŒ¶ã¨å¤§ç¦',
    title: 'Uji Matcha & Daifuku Mochi',
    description:
      'Uji bÃ¶lgesinden seremoniyel derece kÃ¶pÃ¼klÃ¼ yeÅŸil Ã§ay yanÄ±nda el yapÄ±mÄ± Ã§ilekli ve matchalÄ± yumuÅŸacÄ±k mochi ikilisi.',
    weightGrams: 290,
    price: 340,
    category: 'drinks',
    image: './images/dish-matcha-mochi.png',
    highlights: ['Seremoniyel Uji Matcha', 'Ã‡ilekli Daifuku Mochi', 'Matcha KremalÄ± Mochi'],
    accentHex: '#52734D'
  }
];

export const BENTO_CATEGORIES: BentoCategory[] = [
  {
    id: 'nigiri',
    label: 'Nigiri',
    jpLabel: 'æ¡ã‚Š',
    themeHex: '#B83629',
    inkHex: '#FFF6EA',
    items: [
      {
        sku: 'NG-ABURI-SAKE',
        name: 'Aburi Sake Set (6â€™lÄ±)',
        jpName: 'ç‚™ã‚Šã‚µãƒ¼ãƒ¢ãƒ³',
        desc: 'PÃ¼rmÃ¼zlenmiÅŸ NorveÃ§ somonu, hafif nikiri cilasÄ± ve ince frenk soÄŸanÄ±.',
        weightGrams: 195,
        price: 460,
        image: './images/dish-nigiri.png',
        badge: 'ÅEFÄ°N FAVORÄ°SÄ°',
        hero: true
      },
      {
        sku: 'NG-TORO',
        name: 'Bluefin Toro (2â€™li)',
        jpName: 'å¤§ãƒˆãƒ­',
        desc: 'AÄŸÄ±zda eriyen yaÄŸlÄ± ton balÄ±ÄŸÄ± gÃ¶beÄŸi.',
        weightGrams: 70,
        price: 290,
        image: './images/dish-sashimi.png'
      },
      {
        sku: 'NG-SAKE',
        name: 'Klasik Somon (2â€™li)',
        jpName: 'ã‚µãƒ¼ãƒ¢ãƒ³',
        desc: 'SoÄŸuk deniz somonu ve taze wasabi dokunuÅŸu.',
        weightGrams: 65,
        price: 175,
        image: './images/dish-nigiri.png'
      },
      {
        sku: 'NG-HAMACHI',
        name: 'Yuzu Hamachi (2â€™li)',
        jpName: 'ãƒãƒãƒ',
        desc: 'SarÄ± kuyruk balÄ±ÄŸÄ± ve rendelenmiÅŸ yuzu kabuÄŸu.',
        weightGrams: 68,
        price: 240,
        image: './images/dish-sashimi.png'
      },
      {
        sku: 'NG-UNAGI',
        name: 'Kabayaki Unagi (2â€™li)',
        jpName: 'ã†ãªã',
        desc: 'FÃ¼me yÄ±lan balÄ±ÄŸÄ±, sÄ±cak tatlÄ± tare sos ve susam.',
        weightGrams: 72,
        price: 265,
        image: './images/scene-tokyo-table.png'
      }
    ]
  },
  {
    id: 'maki',
    label: 'Maki',
    jpLabel: 'å·»ç‰©',
    themeHex: '#1F4B38',
    inkHex: '#F3EFE4',
    items: [
      {
        sku: 'MK-DRAGON',
        name: 'Dragon Roll (8 ParÃ§a)',
        jpName: 'ãƒ‰ãƒ©ã‚´ãƒ³å·»',
        desc: 'Ã‡Ä±tÄ±r ebi tempura, avokado taÃ§, torched somon ve parlayan tobiko.',
        weightGrams: 315,
        price: 620,
        image: './images/dish-dragon-maki.png',
        badge: 'EN Ã‡OK SATAN',
        hero: true
      },
      {
        sku: 'MK-SPICY-TUNA',
        name: 'Spicy Tuna Crispy',
        jpName: 'ã‚¹ãƒ‘ã‚¤ã‚·ãƒ¼ãƒ„ãƒŠ',
        desc: 'AcÄ± miso soslu ton balÄ±ÄŸÄ± ve Ã§Ä±tÄ±r tempura kÄ±rÄ±ntÄ±sÄ±.',
        weightGrams: 240,
        price: 510,
        image: './images/dish-nigiri.png'
      },
      {
        sku: 'MK-CALIFORNIA',
        name: 'Kumo California',
        jpName: 'ã‚«ãƒªãƒ•ã‚©ãƒ«ãƒ‹ã‚¢',
        desc: 'GerÃ§ek yengeÃ§, avokado, salatalÄ±k ve portakal tobiko.',
        weightGrams: 230,
        price: 440,
        image: './images/scene-tokyo-table.png'
      },
      {
        sku: 'MK-AVO-TRUFFLE',
        name: 'Avokado TrÃ¼f Maki',
        jpName: 'ã‚¢ãƒœã‚«ãƒ‰å·»',
        desc: 'Vegan favori: kremalÄ± Hass avokado ve siyah trÃ¼f yaÄŸÄ±.',
        weightGrams: 185,
        price: 360,
        image: './images/dish-dragon-maki.png'
      },
      {
        sku: 'MK-SALMON-PHIL',
        name: 'Sake Philadelphia',
        jpName: 'ãƒ•ã‚£ãƒ©ãƒ‡ãƒ«ãƒ•ã‚£ã‚¢',
        desc: 'Ä°nce somon sarÄ±lÄ±, taze krem peynirli ve dereotlu rulo.',
        weightGrams: 250,
        price: 480,
        image: './images/dish-nigiri.png'
      }
    ]
  },
  {
    id: 'sashimi',
    label: 'Sashimi',
    jpLabel: 'åˆºèº«',
    themeHex: '#182C4A',
    inkHex: '#F0ECE3',
    items: [
      {
        sku: 'SH-OMAKASE-9',
        name: 'Buz ÃœstÃ¼ Omakase (9â€™lu)',
        jpName: 'ç‰¹é¸åˆºèº«',
        desc: 'Somon gÃ¶beÄŸi, yakut ton balÄ±ÄŸÄ± ve hamachi; shiso yapraÄŸÄ± ile.',
        weightGrams: 270,
        price: 780,
        image: './images/dish-sashimi.png',
        badge: 'GÃœNLÃœK KESÄ°M',
        hero: true
      },
      {
        sku: 'SH-SAKE-5',
        name: 'Somon Sashimi (5â€™li)',
        jpName: 'ã‚µãƒ¼ãƒ¢ãƒ³åˆºèº«',
        desc: 'KalÄ±n kesim NorveÃ§ somonu ve daikon turp.',
        weightGrams: 135,
        price: 390,
        image: './images/dish-sashimi.png'
      },
      {
        sku: 'SH-MAGURO-5',
        name: 'Maguro Sashimi (5â€™li)',
        jpName: 'ãƒã‚°ãƒ­åˆºèº«',
        desc: 'Derin kÄ±rmÄ±zÄ± mavi yÃ¼zgeÃ§li ton balÄ±ÄŸÄ±.',
        weightGrams: 140,
        price: 460,
        image: './images/dish-nigiri.png'
      },
      {
        sku: 'SH-TATAKI',
        name: 'Somon Yuzu Tataki',
        jpName: 'ã‚¿ã‚¿ã‚­',
        desc: 'KenarlarÄ± mÃ¼hÃ¼rlenmiÅŸ somon, ponzu ve acÄ± yeÅŸil biber.',
        weightGrams: 155,
        price: 430,
        image: './images/dish-dragon-maki.png'
      },
      {
        sku: 'SH-DUO',
        name: 'Ä°kili Åef TabaÄŸÄ±',
        jpName: 'äºŒç¨®ç››ã‚Š',
        desc: '2 somon, 2 ton balÄ±ÄŸÄ± sashimi ve taze wasabi.',
        weightGrams: 120,
        price: 370,
        image: './images/scene-tokyo-table.png'
      }
    ]
  },
  {
    id: 'drinks',
    label: 'Matcha & Ä°Ã§ecek',
    jpLabel: 'èŒ¶ãƒ»ç”˜å‘³',
    themeHex: '#4B6B46',
    inkHex: '#F7F4EA',
    items: [
      {
        sku: 'DR-MATCHA-SET',
        name: 'Uji Matcha & Mochi Set',
        jpName: 'æŠ¹èŒ¶ã‚»ãƒƒãƒˆ',
        desc: 'Seremoniyel derece kÃ¶pÃ¼klÃ¼ matcha ve 2 adet taze daifuku mochi.',
        weightGrams: 290,
        price: 340,
        image: './images/dish-matcha-mochi.png',
        badge: 'TAZE Ã‡IRPILMIÅ',
        hero: true
      },
      {
        sku: 'DR-ICED-MATCHA',
        name: 'Buzlu Yuzu Matcha',
        jpName: 'ã‚¢ã‚¤ã‚¹æŠ¹èŒ¶',
        desc: 'FerahlaticÄ± yuzu Ã¶zÃ¼ katmanlÄ± soÄŸuk yeÅŸil Ã§ay.',
        weightGrams: 220,
        price: 190,
        image: './images/dish-matcha-mochi.png'
      },
      {
        sku: 'DR-MOCHI-DUO',
        name: 'Daifuku Mochi Ä°kili',
        jpName: 'å¤§ç¦é¤…',
        desc: 'Ã‡ilekli ve matcha kremalÄ± el yapÄ±mÄ± pirinÃ§ tatlÄ±sÄ±.',
        weightGrams: 110,
        price: 210,
        image: './images/dish-matcha-mochi.png'
      },
      {
        sku: 'DR-RAMUNE',
        name: 'Ramune Japon Gazozu',
        jpName: 'ãƒ©ãƒ ãƒ',
        desc: 'Klasik bilyeli cam ÅŸiÅŸede soÄŸuk yuzu aromalÄ± gazoz.',
        weightGrams: 200,
        price: 145,
        image: './images/scene-omakase-counter.png'
      },
      {
        sku: 'DR-HOJICHA',
        name: 'KavrulmuÅŸ Hojicha Ã‡ay',
        jpName: 'ã»ã†ã˜èŒ¶',
        desc: 'DÃ¼ÅŸÃ¼k kafeinli, karamel notalÄ± sÄ±cak Japon Ã§ayÄ±.',
        weightGrams: 240,
        price: 130,
        image: './images/scene-omakase-counter.png'
      }
    ]
  }
];

export const SCALE_ITEMS: ScaleItem[] = [
  {
    id: 'sc-sake',
    sku: 'SC-SAKE-NIGIRI',
    name: 'Somon Nigiri',
    weightGrams: 65,
    price: 175,
    category: 'nigiri',
    color: '#EE714B',
    meshType: 'salmonNigiri'
  },
  {
    id: 'sc-tuna',
    sku: 'SC-TUNA-NIGIRI',
    name: 'Ton Nigiri',
    weightGrams: 70,
    price: 240,
    category: 'nigiri',
    color: '#A81E2D',
    meshType: 'tunaNigiri'
  },
  {
    id: 'sc-dragon',
    sku: 'SC-DRAGON-MAKI',
    name: 'Dragon Maki',
    weightGrams: 180,
    price: 390,
    category: 'maki',
    color: '#6C9B3E',
    meshType: 'dragonMaki'
  },
  {
    id: 'sc-avo',
    sku: 'SC-AVO-MAKI',
    name: 'Avokado Maki',
    weightGrams: 130,
    price: 240,
    category: 'maki',
    color: '#8BB456',
    meshType: 'avoMaki'
  },
  {
    id: 'sc-sashimi',
    sku: 'SC-SAKE-SASHIMI',
    name: 'Somon Sashimi',
    weightGrams: 110,
    price: 320,
    category: 'sashimi',
    color: '#F28B6B',
    meshType: 'sashimiSlice'
  },
  {
    id: 'sc-matcha',
    sku: 'SC-ICED-MATCHA',
    name: 'Buzlu Matcha',
    weightGrams: 220,
    price: 190,
    category: 'drinks',
    color: '#648F55',
    meshType: 'matchaCup'
  }
];

export const OFFER_POSTERS: OfferPoster[] = [
  {
    id: 'poster-lunch',
    sku: 'OFFER-LUNCH-BENTO',
    tag: 'Ã–ÄLE RITÃœELÄ° Â· 12:00â€“16:00',
    headlineTop: 'Ä°KÄ° RULO',
    headlineBottom: 'BÄ°R BENTO',
    subline: 'Dragon Maki + Aburi Somon Nigiri + Buzlu Matcha aynÄ± lake kutuda.',
    price: 690,
    oldPrice: 890,
    weightGrams: 540,
    bgHex: '#E04D2E',
    accentHex: '#F7E39B',
    inkHex: '#181410',
    image: './images/scene-tokyo-table.png'
  },
  {
    id: 'poster-night',
    sku: 'OFFER-OMAKASE-DUO',
    tag: 'GECE OMAKASE Â· Ä°KÄ° KÄ°ÅÄ°LÄ°K',
    headlineTop: 'GECE',
    headlineBottom: 'TEZGAHI',
    subline: '9 parÃ§a buz Ã¼stÃ¼ sashimi, 8 parÃ§a Dragon Roll ve 2 sÄ±cak hojicha.',
    price: 1380,
    oldPrice: 1720,
    weightGrams: 820,
    bgHex: '#1B3050',
    accentHex: '#FF6B4A',
    inkHex: '#F6F1E6',
    image: './images/scene-omakase-counter.png'
  },
  {
    id: 'poster-matcha',
    sku: 'OFFER-MATCHA-BREAK',
    tag: 'TATLI MOLASI Â· HER GÃœN',
    headlineTop: 'MATCHA',
    headlineBottom: 'VE MOCHI',
    subline: '2 seremoniyel Uji Matcha Ã§Ä±rpmasÄ± + 4 adet taze Ã§ilek ve matcha mochi.',
    price: 490,
    oldPrice: 640,
    weightGrams: 460,
    bgHex: '#355E44',
    accentHex: '#F8C5C8',
    inkHex: '#F8F5EC',
    image: './images/dish-matcha-mochi.png'
  }
];

export const GALLERY_SCENES: GalleryScene[] = [
  {
    id: 'gal-table',
    title: 'Gece ÅÃ¶leni',
    caption: 'Lake bento kutularÄ±, sÄ±cak shari ve taze wasabi.',
    image: './images/scene-tokyo-table.png'
  },
  {
    id: 'gal-counter',
    title: 'Hinoki TezgahÄ±',
    caption: 'Modaâ€™da 12 kiÅŸilik sakin Tokyo omakase barÄ±.',
    image: './images/scene-omakase-counter.png'
  },
  {
    id: 'gal-sashimi',
    title: 'Buz ÃœstÃ¼ Kesim',
    caption: 'GÃ¼nlÃ¼k balÄ±k halinden sabah seÃ§ilen parÃ§alar.',
    image: './images/dish-sashimi.png'
  }
];
