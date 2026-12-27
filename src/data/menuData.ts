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
    jpLabel: '鮭握り',
    themeHex: '#C93B2B',
    accentHex: '#F7E7C6',
    textHex: '#FFF6E8',
    description:
      'Pürmüzlenmiş Norveç somonu, ılık sirke pirinci shari ve taze rendelenmiş wasabi ile 8 parçalık imza tabak.',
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
    jpLabel: 'ドラゴン巻',
    themeHex: '#23513B',
    accentHex: '#F3B44D',
    textHex: '#F4F1E6',
    description:
      'Çıtır ebi tempura üstüne ince dilimlenmiş Hass avokado, hafif kavrulmuş somon ve parlayan turuncu tobiko.',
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
    jpLabel: '大トロお任せ',
    themeHex: '#1B3050',
    accentHex: '#E86A4A',
    textHex: '#F2EFE9',
    description:
      'Şefin seçtiği mavi yüzgeçli ton balığı toro, yağlı somon göbeği ve hamachi sashimi kombinasyonu.',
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
    jpName: '巻き簾',
    weightGrams: 0,
    note: 'Her mükemmel rulonun başladığı el örgüsü bambu zemin. Tabii ki yemiyoruz, sadece saygı duyuyoruz.',
    color: '#C79B59',
    kind: 'makisu'
  },
  {
    id: 'nori',
    name: 'Kavrulmuş Yaki Nori',
    jpName: '焼き海苔',
    weightGrams: 12,
    note: 'Ariake Denizi’nden gelen çıtır deniz yosunu. Sipariş anında kesilir ki gevrekliğini kaybetmesin.',
    color: '#1E2A21',
    kind: 'nori'
  },
  {
    id: 'rice',
    name: 'Ilık Shari Pirinci',
    jpName: 'シャリ',
    weightGrams: 95,
    note: 'Vücut sıcaklığında (36°C), kırmızı pirinç sirkesi ve Hokkaido kombu ile dinlendirilmiş kısa taneli pirinç.',
    color: '#F5EFE2',
    kind: 'rice'
  },
  {
    id: 'avocado',
    name: 'Kremalı Hass Avokado',
    jpName: 'アボカド',
    weightGrams: 48,
    note: 'Bıçak değdiğinde yağ gibi açılan olgunlukta. Rulonun ipeksi dengesini kurar.',
    color: '#7EA844',
    kind: 'avocado'
  },
  {
    id: 'tempura',
    name: 'Çıtır Ebi Tempura',
    jpName: '海老天ぷら',
    weightGrams: 62,
    note: 'Buzlu soda hamuruyla altın rengi kızartılmış jumbo karides. Isırdığında duyulan o net çıtırtı.',
    color: '#E59F47',
    kind: 'tempura'
  },
  {
    id: 'salmon',
    name: 'Pürmüzlenmiş Somon',
    jpName: '炙りサーモン',
    weightGrams: 78,
    note: 'Alevle sadece 3 saniye öpülür; yüzeyindeki doğal yağ karamelize olur, içi ise serin kalır.',
    color: '#F0754E',
    kind: 'salmon'
  },
  {
    id: 'tobiko',
    name: 'Tobiko & Susam',
    jpName: 'とびっこ',
    weightGrams: 20,
    note: 'Uçan balık havyarı ve kavrulmuş siyah-beyaz susam. Her lokmada küçük bir deniz patlaması.',
    color: '#FF5A26',
    kind: 'tobiko'
  }
];

export const TOTAL_STACK_GRAMS = STACK_LAYERS.reduce((sum, l) => sum + l.weightGrams, 0);

export const MENU_SPREADS: MenuSpread[] = [
  {
    id: 'spread-nigiri',
    sku: 'BOOK-NIGIRI-01',
    chapter: '01 · NİGİRİ',
    jpChapter: '握り寿司',
    title: 'Aburi Somon & Toro Nigiri',
    description:
      'Geleneksel Edomae tekniğiyle elle şekillendirilmiş 6’lı imza nigiri seçkisi. Yıllanmış nikiri soya cilası sürülerek servis edilir.',
    weightGrams: 220,
    price: 540,
    category: 'nigiri',
    image: './images/dish-nigiri.png',
    highlights: ['3x Aburi Norveç Somonu', '2x Bluefin Tuna Toro', 'Taze Rendelenmiş Wasabi'],
    accentHex: '#C93B2B'
  },
  {
    id: 'spread-maki',
    sku: 'BOOK-MAKI-02',
    chapter: '02 · İMZA MAKİ',
    jpChapter: '特選巻物',
    title: 'Yuzu Dragon Roll',
    description:
      'Dışı ipek gibi avokado ve turuncu tobiko ile sarılı, içi çıtır ebi tempura ve yuzu-trüf mayonezli 8 parça rulo.',
    weightGrams: 310,
    price: 620,
    category: 'maki',
    image: './images/dish-dragon-maki.png',
    highlights: ['8 Parça Uramaki', 'Yuzu-Trüf Emülsiyon', 'Kavrulmuş Siyah Susam'],
    accentHex: '#23513B'
  },
  {
    id: 'spread-sashimi',
    sku: 'BOOK-SASHIMI-03',
    chapter: '03 · SASHİMİ',
    jpChapter: 'お刺身盛り',
    title: 'Kumo Buz Üstü Sashimi',
    description:
      'Kırık buz yatağında sunulan şef kesimi 9 kalın dilim: somon göbeği, yakut ton balığı ve sarı kuyruk hamachi.',
    weightGrams: 260,
    price: 780,
    category: 'sashimi',
    image: './images/dish-sashimi.png',
    highlights: ['3x Somon Göbeği', '3x Bluefin Tuna', '3x Hamachi & Shiso'],
    accentHex: '#1B3050'
  },
  {
    id: 'spread-matcha',
    sku: 'BOOK-MATCHA-04',
    chapter: '04 · MATCHA & TATLI',
    jpChapter: '抹茶と大福',
    title: 'Uji Matcha & Daifuku Mochi',
    description:
      'Uji bölgesinden seremoniyel derece köpüklü yeşil çay yanında el yapımı çilekli ve matchalı yumuşacık mochi ikilisi.',
    weightGrams: 290,
    price: 340,
    category: 'drinks',
    image: './images/dish-matcha-mochi.png',
    highlights: ['Seremoniyel Uji Matcha', 'Çilekli Daifuku Mochi', 'Matcha Kremalı Mochi'],
    accentHex: '#52734D'
  }
];

export const BENTO_CATEGORIES: BentoCategory[] = [
  {
    id: 'nigiri',
    label: 'Nigiri',
    jpLabel: '握り',
    themeHex: '#B83629',
    inkHex: '#FFF6EA',
    items: [
      {
        sku: 'NG-ABURI-SAKE',
        name: 'Aburi Sake Set (6’lı)',
        jpName: '炙りサーモン',
        desc: 'Pürmüzlenmiş Norveç somonu, hafif nikiri cilası ve ince frenk soğanı.',
        weightGrams: 195,
        price: 460,
        image: './images/dish-nigiri.png',
        badge: 'ŞEFİN FAVORİSİ',
        hero: true
      },
      {
        sku: 'NG-TORO',
        name: 'Bluefin Toro (2’li)',
        jpName: '大トロ',
        desc: 'Ağızda eriyen yağlı ton balığı göbeği.',
        weightGrams: 70,
        price: 290,
        image: './images/dish-sashimi.png'
      },
      {
        sku: 'NG-SAKE',
        name: 'Klasik Somon (2’li)',
        jpName: 'サーモン',
        desc: 'Soğuk deniz somonu ve taze wasabi dokunuşu.',
        weightGrams: 65,
        price: 175,
        image: './images/dish-nigiri.png'
      },
      {
        sku: 'NG-HAMACHI',
        name: 'Yuzu Hamachi (2’li)',
        jpName: 'ハマチ',
        desc: 'Sarı kuyruk balığı ve rendelenmiş yuzu kabuğu.',
        weightGrams: 68,
        price: 240,
        image: './images/dish-sashimi.png'
      },
      {
        sku: 'NG-UNAGI',
        name: 'Kabayaki Unagi (2’li)',
        jpName: 'うなぎ',
        desc: 'Füme yılan balığı, sıcak tatlı tare sos ve susam.',
        weightGrams: 72,
        price: 265,
        image: './images/scene-tokyo-table.png'
      }
    ]
  },
  {
    id: 'maki',
    label: 'Maki',
    jpLabel: '巻物',
    themeHex: '#1F4B38',
    inkHex: '#F3EFE4',
    items: [
      {
        sku: 'MK-DRAGON',
        name: 'Dragon Roll (8 Parça)',
        jpName: 'ドラゴン巻',
        desc: 'Çıtır ebi tempura, avokado taç, torched somon ve parlayan tobiko.',
        weightGrams: 315,
        price: 620,
        image: './images/dish-dragon-maki.png',
        badge: 'EN ÇOK SATAN',
        hero: true
      },
      {
        sku: 'MK-SPICY-TUNA',
        name: 'Spicy Tuna Crispy',
        jpName: 'スパイシーツナ',
        desc: 'Acı miso soslu ton balığı ve çıtır tempura kırıntısı.',
        weightGrams: 240,
        price: 510,
        image: './images/dish-nigiri.png'
      },
      {
        sku: 'MK-CALIFORNIA',
        name: 'Kumo California',
        jpName: 'カリフォルニア',
        desc: 'Gerçek yengeç, avokado, salatalık ve portakal tobiko.',
        weightGrams: 230,
        price: 440,
        image: './images/scene-tokyo-table.png'
      },
      {
        sku: 'MK-AVO-TRUFFLE',
        name: 'Avokado Trüf Maki',
        jpName: 'アボカド巻',
        desc: 'Vegan favori: kremalı Hass avokado ve siyah trüf yağı.',
        weightGrams: 185,
        price: 360,
        image: './images/dish-dragon-maki.png'
      },
      {
        sku: 'MK-SALMON-PHIL',
        name: 'Sake Philadelphia',
        jpName: 'フィラデルフィア',
        desc: 'İnce somon sarılı, taze krem peynirli ve dereotlu rulo.',
        weightGrams: 250,
        price: 480,
        image: './images/dish-nigiri.png'
      }
    ]
  },
  {
    id: 'sashimi',
    label: 'Sashimi',
    jpLabel: '刺身',
    themeHex: '#182C4A',
    inkHex: '#F0ECE3',
    items: [
      {
        sku: 'SH-OMAKASE-9',
        name: 'Buz Üstü Omakase (9’lu)',
        jpName: '特選刺身',
        desc: 'Somon göbeği, yakut ton balığı ve hamachi; shiso yaprağı ile.',
        weightGrams: 270,
        price: 780,
        image: './images/dish-sashimi.png',
        badge: 'GÜNLÜK KESİM',
        hero: true
      },
      {
        sku: 'SH-SAKE-5',
        name: 'Somon Sashimi (5’li)',
        jpName: 'サーモン刺身',
        desc: 'Kalın kesim Norveç somonu ve daikon turp.',
        weightGrams: 135,
        price: 390,
        image: './images/dish-sashimi.png'
      },
      {
        sku: 'SH-MAGURO-5',
        name: 'Maguro Sashimi (5’li)',
        jpName: 'マグロ刺身',
        desc: 'Derin kırmızı mavi yüzgeçli ton balığı.',
        weightGrams: 140,
        price: 460,
        image: './images/dish-nigiri.png'
      },
      {
        sku: 'SH-TATAKI',
        name: 'Somon Yuzu Tataki',
        jpName: 'タタキ',
        desc: 'Kenarları mühürlenmiş somon, ponzu ve acı yeşil biber.',
        weightGrams: 155,
        price: 430,
        image: './images/dish-dragon-maki.png'
      },
      {
        sku: 'SH-DUO',
        name: 'İkili Şef Tabağı',
        jpName: '二種盛り',
        desc: '2 somon, 2 ton balığı sashimi ve taze wasabi.',
        weightGrams: 120,
        price: 370,
        image: './images/scene-tokyo-table.png'
      }
    ]
  },
  {
    id: 'drinks',
    label: 'Matcha & İçecek',
    jpLabel: '茶・甘味',
    themeHex: '#4B6B46',
    inkHex: '#F7F4EA',
    items: [
      {
        sku: 'DR-MATCHA-SET',
        name: 'Uji Matcha & Mochi Set',
        jpName: '抹茶セット',
        desc: 'Seremoniyel derece köpüklü matcha ve 2 adet taze daifuku mochi.',
        weightGrams: 290,
        price: 340,
        image: './images/dish-matcha-mochi.png',
        badge: 'TAZE ÇIRPILMIŞ',
        hero: true
      },
      {
        sku: 'DR-ICED-MATCHA',
        name: 'Buzlu Yuzu Matcha',
        jpName: 'アイス抹茶',
        desc: 'Ferahlatıcı yuzu özü katmanlı soğuk yeşil çay.',
        weightGrams: 220,
        price: 190,
        image: './images/dish-matcha-mochi.png'
      },
      {
        sku: 'DR-MOCHI-DUO',
        name: 'Daifuku Mochi İkili',
        jpName: '大福餅',
        desc: 'Çilekli ve matcha kremalı el yapımı pirinç tatlısı.',
        weightGrams: 110,
        price: 210,
        image: './images/dish-matcha-mochi.png'
      },
      {
        sku: 'DR-RAMUNE',
        name: 'Ramune Japon Gazozu',
        jpName: 'ラムネ',
        desc: 'Klasik bilyeli cam şişede soğuk yuzu aromalı gazoz.',
        weightGrams: 200,
        price: 145,
        image: './images/scene-omakase-counter.png'
      },
      {
        sku: 'DR-HOJICHA',
        name: 'Kavrulmuş Hojicha Çay',
        jpName: 'ほうじ茶',
        desc: 'Düşük kafeinli, karamel notalı sıcak Japon çayı.',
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
    tag: 'ÖĞLE RİTÜELİ · 12:00–16:00',
    headlineTop: 'İKİ RULO',
    headlineBottom: 'BİR BENTO',
    subline: 'Dragon Maki + Aburi Somon Nigiri + Buzlu Matcha aynı lake kutuda.',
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
    tag: 'GECE OMAKASE · İKİ KİŞİLİK',
    headlineTop: 'GECE',
    headlineBottom: 'TEZGAHI',
    subline: '9 parça buz üstü sashimi, 8 parça Dragon Roll ve 2 sıcak hojicha.',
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
    tag: 'TATLI MOLASI · HER GÜN',
    headlineTop: 'MATCHA',
    headlineBottom: 'VE MOCHI',
    subline: '2 seremoniyel Uji Matcha çırpması + 4 adet taze çilek ve matcha mochi.',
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
    title: 'Gece Şöleni',
    caption: 'Lake bento kutuları, sıcak shari ve taze wasabi.',
    image: './images/scene-tokyo-table.png'
  },
  {
    id: 'gal-counter',
    title: 'Hinoki Tezgahı',
    caption: 'Moda’da 12 kişilik sakin Tokyo omakase barı.',
    image: './images/scene-omakase-counter.png'
  },
  {
    id: 'gal-sashimi',
    title: 'Buz Üstü Kesim',
    caption: 'Günlük balık halinden sabah seçilen parçalar.',
    image: './images/dish-sashimi.png'
  }
];
