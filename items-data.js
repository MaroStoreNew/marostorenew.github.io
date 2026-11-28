// منتجات شحن الألعاب (السعر = التكلفة + هامش 10/15/20 ج.م) — تم استبعاد أي كارت فوق 7100
const NEW_ITEMS=[
{
"game": "PlayStation",
"name": "PlayStation — CAD",
"desc": "كارت رقمي",
"image": "playstation.jpg",
"variants": [
{
"label": "CAD 10",
"price": 545,
"stock": null
},
{
"label": "CAD 25",
"price": 1303,
"stock": null
},
{
"label": "CAD 50",
"price": 2596,
"stock": null
}
],
"id": 100
},
{
"game": "PlayStation",
"name": "PlayStation — EUR",
"desc": "كارت رقمي",
"image": "playstation.jpg",
"variants": [
{
"label": "5 EUR",
"price": 354,
"stock": null
},
{
"label": "10 EUR",
"price": 715,
"stock": null
},
{
"label": "20 EUR",
"price": 1421,
"stock": null
},
{
"label": "50 EUR",
"price": 3531,
"stock": null
}
],
"id": 101
},
{
"game": "PlayStation",
"name": "PlayStation — USD",
"desc": "كارت رقمي",
"image": "playstation.jpg",
"variants": [
{
"label": "$5",
"price": 329,
"stock": null
},
{
"label": "$10",
"price": 670,
"stock": null
},
{
"label": "$20",
"price": 1308,
"stock": null
},
{
"label": "$25",
"price": 1727,
"stock": null
},
{
"label": "$40",
"price": 2708,
"stock": null
},
{
"label": "$50",
"price": 3365,
"stock": null
},
{
"label": "$70",
"price": 4760,
"stock": null
},
{
"label": "$100",
"price": 6709,
"stock": null
}
],
"id": 102
},
{
"game": "PlayStation",
"name": "PlayStation — GBP",
"desc": "كارت رقمي",
"image": "playstation.jpg",
"variants": [
{
"label": "10 GBP",
"price": 967,
"stock": null
},
{
"label": "20 GBP",
"price": 1928,
"stock": null
},
{
"label": "50 GBP",
"price": 4759,
"stock": null
}
],
"id": 103
},
{
"game": "PUBG Mobile",
"name": "PUBG Mobile UC",
"desc": "كارت رقمي",
"variants": [
{
"label": "60 UC",
"price": 74,
"stock": null
},
{
"label": "300+25 UC",
"price": 333,
"stock": null
},
{
"label": "600+60 UC",
"price": 662,
"stock": null
},
{
"label": "1500+300 UC",
"price": 1632,
"stock": null
},
{
"label": "3000 UC + 850 UC مجانًا",
"price": 3295,
"stock": null
},
{
"label": "6000+2100 UC",
"price": 6490,
"stock": null
}
],
"id": 104,
"image": "pubg.jpg"
},
{
"game": "Steam",
"name": "Steam — أوروبا",
"desc": "محفظة ستيم",
"variants": [
{
"label": "10 EUR",
"price": 798,
"stock": null
}
],
"id": 105,
"image": "steam.jpg"
},
{
"game": "Steam",
"name": "Steam — السعودية",
"desc": "محفظة ستيم",
"variants": [
{
"label": "20 SAR",
"price": 357,
"stock": null
},
{
"label": "50 SAR",
"price": 882,
"stock": null
},
{
"label": "100 SAR",
"price": 1748,
"stock": null
},
{
"label": "200 SAR",
"price": 3486,
"stock": null
}
],
"id": 106,
"image": "steam.jpg"
},
{
"game": "Free Fire",
"name": "Free Fire Diamonds",
"desc": "كارت رقمي",
"variants": [
{
"label": "100 💎",
"price": 77,
"stock": null
},
{
"label": "220 💎",
"price": 143,
"stock": null
},
{
"label": "530 💎",
"price": 341,
"stock": null
},
{
"label": "1188 💎",
"price": 676,
"stock": null
},
{
"label": "2200 💎",
"price": 1337,
"stock": null
}
],
"id": 107,
"image": "freefire.jpg"
},
{
"game": "Valorant",
"name": "Valorant — تركيا",
"desc": "كارت رقمي",
"variants": [
{
"label": "150 VP",
"price": 231,
"stock": null
},
{
"label": "600 VP",
"price": 270,
"stock": null
},
{
"label": "1200 VP",
"price": 933,
"stock": null
}
],
"id": 108,
"image": "valorant.jpg"
},
{
"game": "Valorant",
"name": "Valorant — أمريكا",
"desc": "كارت رقمي",
"variants": [
{
"label": "10 USD",
"price": 715,
"stock": null
},
{
"label": "25 USD",
"price": 1763,
"stock": null
},
{
"label": "50 USD",
"price": 3517,
"stock": null
}
],
"id": 109,
"image": "valorant.jpg"
},
{
"game": "Xbox",
"name": "Xbox — أوروبا",
"desc": "كارت رقمي",
"variants": [
{
"label": "5 EUR",
"price": 447,
"stock": null
},
{
"label": "10 EUR",
"price": 796,
"stock": null
},
{
"label": "15 EUR",
"price": 1209,
"stock": null
},
{
"label": "25 EUR",
"price": 1934,
"stock": null
},
{
"label": "50 EUR",
"price": 3775,
"stock": null
},
{
"label": "اشتراك 3 شهور",
"price": 1111,
"stock": null
},
{
"label": "اشتراك 6 شهور",
"price": 1660,
"stock": null
},
{
"label": "اشتراك 12 شهر",
"price": 3218,
"stock": null
},
{
"label": "Game Pass Ultimate شهر",
"price": 775,
"stock": null
},
{
"label": "Game Pass Ultimate 3 شهور",
"price": 2502,
"stock": null
}
],
"id": 110,
"image": "xbox.jpg"
},
{
"game": "Xbox",
"name": "Xbox — الخليج (GCC)",
"desc": "كارت رقمي",
"variants": [
{
"label": "$15",
"price": 894,
"stock": null
},
{
"label": "$25",
"price": 1480,
"stock": null
},
{
"label": "$50",
"price": 2949,
"stock": null
},
{
"label": "Gold 3 شهور",
"price": 1664,
"stock": null
},
{
"label": "Gold 12 شهر",
"price": 3720,
"stock": null
}
],
"id": 111,
"image": "xbox.jpg"
},
{
"game": "Xbox",
"name": "Xbox — السعودية",
"desc": "كارت رقمي",
"variants": [
{
"label": "50 SAR",
"price": 814,
"stock": null
},
{
"label": "100 SAR",
"price": 1614,
"stock": null
},
{
"label": "200 SAR",
"price": 3219,
"stock": null
},
{
"label": "300 SAR",
"price": 4819,
"stock": null
},
{
"label": "Game Pass 3 شهور",
"price": 1835,
"stock": null
},
{
"label": "Game Pass 6 شهور",
"price": 3659,
"stock": null
},
{
"label": "Game Pass Ultimate شهر",
"price": 871,
"stock": null
},
{
"label": "Game Pass Ultimate 3 شهور",
"price": 2586,
"stock": null
}
],
"id": 112,
"image": "xbox.jpg"
},
{
"game": "Xbox",
"name": "Xbox — الكويت",
"desc": "كارت رقمي",
"variants": [
{
"label": "Game Pass شهر",
"price": 940,
"stock": null
},
{
"label": "Game Pass 3 شهور",
"price": 2795,
"stock": null
}
],
"id": 113,
"image": "xbox.jpg"
},
{
"game": "Xbox",
"name": "Xbox — قطر",
"desc": "كارت رقمي",
"variants": [
{
"label": "Game Pass شهر",
"price": 940,
"stock": null
},
{
"label": "Game Pass 3 شهور",
"price": 2795,
"stock": null
}
],
"id": 114,
"image": "xbox.jpg"
},
{
"game": "FC Mobile",
"name": "FC Mobile — مصر",
"desc": "كارت رقمي",
"variants": [
{
"label": "40 FC Points",
"price": 36,
"stock": null
},
{
"label": "100 FC Points",
"price": 75,
"stock": null
}
],
"id": 115,
"image": "fcmobile.jpg"
},
{
"game": "Mobile Legends",
"name": "Mobile Legends Diamonds",
"desc": "كارت رقمي",
"variants": [
{
"label": "56 💎",
"price": 95,
"stock": null
},
{
"label": "278 💎",
"price": 179,
"stock": null
},
{
"label": "571 💎",
"price": 349,
"stock": null
},
{
"label": "1167 💎",
"price": 432,
"stock": null
},
{
"label": "1783 💎",
"price": 522,
"stock": null
},
{
"label": "3005 💎",
"price": 859,
"stock": null
},
{
"label": "4770 💎",
"price": 5673,
"stock": null
},
{
"label": "6012 💎",
"price": 7086,
"stock": null
}
],
"id": 116,
"image": "mobilelegends.jpg"
},
{
"game": "Nintendo",
"name": "Nintendo eShop — أمريكا",
"desc": "كارت رقمي",
"variants": [
{
"label": "$10",
"price": 591,
"stock": null
},
{
"label": "$20",
"price": 1167,
"stock": null
},
{
"label": "$35",
"price": 2036,
"stock": null
},
{
"label": "$50",
"price": 2900,
"stock": null
},
{
"label": "Switch Online 3 شهور",
"price": 568,
"stock": null
},
{
"label": "Switch Online 12 شهر",
"price": 1398,
"stock": null
}
],
"id": 117,
"image": ""
},
{
"game": "Razer Gold",
"name": "Razer Gold — Global",
"desc": "كارت رقمي",
"variants": [
{
"label": "$1",
"price": 78,
"stock": null
},
{
"label": "$5",
"price": 349,
"stock": null
},
{
"label": "$10",
"price": 693,
"stock": null
},
{
"label": "$50",
"price": 3406,
"stock": null
},
{
"label": "$100",
"price": 6792,
"stock": null
}
],
"id": 118,
"image": "razer.jpg"
},
{
"game": "Fortnite",
"name": "Fortnite V-Bucks — أمريكا",
"desc": "كارت رقمي",
"variants": [
{
"label": "2800 V-Bucks",
"price": 1697,
"stock": null
},
{
"label": "5000 V-Bucks",
"price": 2654,
"stock": null
},
{
"label": "13500 V-Bucks",
"price": 6468,
"stock": null
}
],
"id": 119,
"image": "fortnite.jpg"
},
{
"game": "Apex Legends",
"name": "Apex Legends Coins",
"desc": "كارت رقمي",
"variants": [
{
"label": "1,000 Coins",
"price": 665,
"stock": null
},
{
"label": "2,150 Coins",
"price": 1315,
"stock": null
},
{
"label": "4,350 Coins",
"price": 2620,
"stock": null
},
{
"label": "6,700 Coins",
"price": 3920,
"stock": null
}
],
"id": 120,
"image": "apex.jpg"
}
];
