// USJ 3D版用 変換済みデータ（Leaflet版から全件移植・2点キャリブレーション）
const USJ_CALIB = {
  p1Img: { x: 1274, y: 1009 },
  p1Gps: { lat: 34.665420, lng: 135.433150 },
  p2Img: { x: 615,  y: 447 },
  p2Gps: { lat: 34.668700, lng: 135.429000 }
};

function imgToLngLat(x, y) {
  const scaleLng = (USJ_CALIB.p2Gps.lng - USJ_CALIB.p1Gps.lng) / (USJ_CALIB.p2Img.x - USJ_CALIB.p1Img.x);
  const scaleLat = (USJ_CALIB.p2Gps.lat - USJ_CALIB.p1Gps.lat) / (USJ_CALIB.p2Img.y - USJ_CALIB.p1Img.y);
  const lng = USJ_CALIB.p1Gps.lng + (x - USJ_CALIB.p1Img.x) * scaleLng;
  const lat = USJ_CALIB.p1Gps.lat + (y - USJ_CALIB.p1Img.y) * scaleLat;
  return {
    lng: Number(lng.toFixed(6)),
    lat: Number(lat.toFixed(6))
  };
}

const RAW_START_PRESETS = {
  entrance: { id: "entrance", x: 1274, y: 1009, label: "園内入場口", labelEn: "Park Entrance" },
  parking:  { id: "parking",  x: 288,  y: 1153, label: "駐車場", labelEn: "Parking" },
  station:  { id: "station",  x: 1800, y: 1116, label: "ユニバーサルシティ駅", labelEn: "Universal City Sta." }
};

const RAW_NODES = {
  path_1:  { x: 1268, y: 967 }, path_2:  { x: 1263, y: 912 }, path_3:  { x: 1250, y: 848 },
  path_4:  { x: 1247, y: 825 }, path_5:  { x: 1133, y: 844 }, path_6:  { x: 1100, y: 850 },
  path_7:  { x: 1039, y: 809 }, path_8:  { x: 971,  y: 755 }, path_9:  { x: 956,  y: 737 },
  path_10: { x: 975,  y: 707 }, path_11: { x: 928,  y: 781 }, path_12: { x: 842,  y: 798 },
  path_13: { x: 806,  y: 775 }, path_14: { x: 739,  y: 717 }, path_15: { x: 674,  y: 698 },
  path_16: { x: 608,  y: 702 }, path_17: { x: 561,  y: 726 }, path_18: { x: 506,  y: 786 },
  path_19: { x: 496,  y: 825 }, path_20: { x: 571,  y: 1068 }, path_21: { x: 558,  y: 1144 },
  path_22: { x: 835,  y: 839 }, path_23: { x: 790,  y: 882 }, path_24: { x: 774,  y: 952 },
  path_25: { x: 758,  y: 1010 }, path_26: { x: 701,  y: 1013 }, path_27: { x: 718,  y: 1094 },
  path_28: { x: 762,  y: 1148 }, path_29: { x: 774,  y: 1217 }, path_30: { x: 826,  y: 1280 },
  jp_1:  { x: 586, y: 697 },  jp_2:  { x: 578, y: 687 },  jp_3:  { x: 564, y: 668 },
  jp_4:  { x: 551, y: 656 },  jp_5:  { x: 534, y: 645 },  jp_6:  { x: 528, y: 638 },
  jp_7:  { x: 527, y: 623 },  jp_8:  { x: 540, y: 602 },  jp_9:  { x: 553, y: 590 },
  jp_10: { x: 567, y: 582 },  jp_11: { x: 597, y: 542 },  jp_12: { x: 602, y: 527 },
  jp_13: { x: 592, y: 506 },  jp_14: { x: 574, y: 493 },  jp_15: { x: 558, y: 492 },
  jp_16: { x: 613, y: 522 },  jp_17: { x: 641, y: 498 },  jp_18: { x: 641, y: 484 },
  jp_19: { x: 627, y: 465 },  jp_20: { x: 617, y: 455 },  jp_21: { x: 617, y: 436 },
  jp_22: { x: 609, y: 421 },  jp_23: { x: 615, y: 408 },  jp_24: { x: 640, y: 398 },
  jp_25: { x: 665, y: 384 },  jp_26: { x: 650, y: 347 },  jp_27: { x: 691, y: 390 },
  jp_28: { x: 747, y: 390 },  jp_29: { x: 762, y: 392 },  jp_30: { x: 819, y: 398 },
  jp_31: { x: 868, y: 403 },  jp_32: { x: 898, y: 403 },  jp_33: { x: 873, y: 340 },
  jp_34: { x: 865, y: 305 },  jp_35: { x: 855, y: 259 },  jp_36: { x: 892, y: 420 },
  jp_37: { x: 898, y: 443 },  jp_38: { x: 913, y: 476 },  jp_39: { x: 950, y: 468 },
  jp_40: { x: 1006, y: 457 }, jp_41: { x: 1046, y: 454 }, jp_42: { x: 1095, y: 443 },
  jp_43: { x: 1123, y: 438 }, jp_44: { x: 1183, y: 428 }, jp_45: { x: 1174, y: 376 },
  jp_46: { x: 1193, y: 466 }, jp_47: { x: 1196, y: 500 }, jp_48: { x: 1199, y: 533 },
  jp_49: { x: 1163, y: 540 }, jp_50: { x: 1135, y: 545 }, jp_51: { x: 1113, y: 550 },
  jp_52: { x: 1084, y: 552 }, jp_53: { x: 1055, y: 557 }, jp_54: { x: 1025, y: 560 },
  jp_55: { x: 1004, y: 539 }, jp_56: { x: 983, y: 523 },  jp_57: { x: 942, y: 494 },
  jp_58: { x: 924, y: 483 },  jp_59: { x: 1023, y: 597 }, jp_60: { x: 1029, y: 619 },
  jp_61: { x: 1037, y: 659 }, jp_62: { x: 1038, y: 690 }, jp_63: { x: 1073, y: 684 },
  jp_64: { x: 1171, y: 672 }, jp_65: { x: 1222, y: 665 }, jp_66: { x: 1238, y: 565 },
  jp_67: { x: 1286, y: 556 }, jp_68: { x: 1338, y: 547 }, jp_69: { x: 1226, y: 693 },
  jp_70: { x: 1230, y: 722 }, jp_71: { x: 1235, y: 750 }, jp_72: { x: 1241, y: 801 },
  jp_73: { x: 1179, y: 669 }, jp_74: { x: 1147, y: 677 }, jp_75: { x: 994, y: 699 },
  jp_76: { x: 976, y: 713 },  jp_77: { x: 914, y: 805 },  jp_78: { x: 908, y: 814 },
  jp_79: { x: 896, y: 826 },  jp_80: { x: 895, y: 851 },  jp_81: { x: 893, y: 879 },
  jp_82: { x: 892, y: 888 },  jp_83: { x: 873, y: 880 },  jp_84: { x: 868, y: 886 },
  jp_85: { x: 867, y: 902 },  jp_86: { x: 886, y: 932 },  jp_87: { x: 907, y: 924 },
  jp_88: { x: 919, y: 938 },  jp_89: { x: 928, y: 963 },  jp_90: { x: 937, y: 967 },
  jp_91: { x: 944, y: 983 },  jp_92: { x: 948, y: 1011 }, jp_93: { x: 932, y: 1021 },
  jp_94: { x: 936, y: 1057 }, jp_95: { x: 965, y: 1038 }, jp_96: { x: 991, y: 1024 },
  jp_97: { x: 1004, y: 1027 }, jp_98: { x: 872, y: 815 }, jp_99: { x: 805, y: 1274 },
  jp_100:{ x: 825, y: 1262 },
  parking: { x: 288, y: 1153 }, park_rd_1: { x: 398, y: 1344 }, park_rd_2: { x: 732, y: 1456 },
  park_rd_3: { x: 747, y: 1435 }, park_rd_4: { x: 791, y: 1492 }, park_rd_5: { x: 837, y: 1484 },
  park_rd_6: { x: 842, y: 1462 }, park_rd_7: { x: 876, y: 1409 }, bus_taxi: { x: 897, y: 1361 },
  park_rd_8: { x: 928, y: 1293 }, park_rd_9: { x: 1028, y: 1273 }, park_rd_10: { x: 1122, y: 1214 },
  symbol_gate: { x: 1192, y: 1120 }, ticket_1: { x: 1250, y: 1068 }, ticket_2: { x: 1328, y: 1062 },
  entrance: { x: 1274, y: 1009 }, train_path_1: { x: 1418, y: 1110 }, train_path_2: { x: 1533, y: 1151 },
  train_path_3: { x: 1626, y: 1178 }, train_path_4: { x: 1696, y: 1185 }, station: { x: 1800, y: 1116 },
  nintendo_area: { x: 530, y: 1120 }, mario_kart: { x: 468, y: 1194 }, yoshi_adventure: { x: 536, y: 1170 },
  dk_country: { x: 610, y: 1250 }, dk_mine_cart: { x: 575, y: 1360 }, toilet_nint: { x: 606, y: 1176 },
  hp_forbidden: { x: 766, y: 1261 }, toilet_hp_1: { x: 827, y: 1295 }, toilet_hp_2: { x: 711, y: 1104 },
  waterworld: { x: 469, y: 964 }, toilet_ww: { x: 531, y: 896 }, jaws: { x: 776, y: 808 },
  jurassic_ride: { x: 596, y: 476 }, flying_dino: { x: 615, y: 447 }, toilet_dino: { x: 665, y: 334 },
  minion_evil: { x: 883, y: 386 }, minion_ride: { x: 851, y: 220 }, conan_4d: { x: 1235, y: 521 },
  curious_george: { x: 1154, y: 694 }, sadako: { x: 1324, y: 610 }, sailor_moon: { x: 1281, y: 789 },
  hollywood_dream: { x: 1085, y: 873 }, hollywood_backdrop: { x: 1085, y: 873 }, hippogriff: { x: 819, y: 1228 },
  lost_world_rest: { x: 507, y: 646 }, discovery_rest: { x: 637, y: 599 }, happiness_cafe: { x: 898, y: 403 },
  saido: { x: 924, y: 412 }, studio_stars: { x: 1163, y: 565 }, three_broom: { x: 691, y: 1089 },
  toilet_jp_1: { x: 628, y: 577 }, toilet_minion: { x: 908, y: 341 }, toilet_sadako: { x: 1295, y: 534 },
  toilet_sailor: { x: 1215, y: 763 }
};

const USJ_EDGES = [
  ["entrance", "path_1"], ["path_1", "path_2"], ["path_2", "path_3"], ["path_3", "path_4"],
  ["path_4", "path_5"], ["path_5", "path_6"], ["path_6", "path_7"], ["path_7", "path_8"],
  ["path_8", "path_9"], ["jp_48", "conan_4d"], ["path_9", "path_11"], ["path_11", "path_12"],
  ["path_13", "path_14"], ["path_14", "path_15"], ["path_15", "path_16"], ["path_16", "path_17"],
  ["path_17", "path_18"], ["path_18", "path_19"], ["path_19", "waterworld"], ["path_18", "path_20"],
  ["path_20", "path_21"], ["path_21", "nintendo_area"], ["path_12", "path_22"], ["path_22", "path_23"],
  ["path_23", "path_24"], ["path_24", "path_25"], ["path_25", "path_26"], ["path_26", "path_27"],
  ["path_27", "path_28"], ["path_28", "path_29"], ["path_29", "path_30"], ["path_30", "toilet_hp_1"],
  ["path_16", "jp_1"], ["jp_1", "jp_2"], ["jp_2", "jp_3"], ["jp_3", "jp_4"], ["jp_4", "jp_5"],
  ["jp_5", "jp_6"], ["jp_6", "jp_7"], ["jp_7", "jp_8"], ["jp_8", "jp_9"], ["jp_9", "jp_10"],
  ["jp_10", "jp_11"], ["jp_11", "jp_12"], ["jp_12", "jp_13"], ["jp_13", "jp_14"], ["jp_14", "jp_15"],
  ["jp_12", "jp_16"], ["jp_16", "jp_17"], ["jp_17", "jp_18"], ["jp_18", "jp_19"], ["jp_19", "jp_20"],
  ["jp_20", "jp_21"], ["jp_21", "jp_22"], ["jp_22", "jp_23"], ["jp_23", "jp_24"], ["jp_24", "jp_25"],
  ["jp_25", "jp_26"], ["jp_25", "jp_27"], ["jp_27", "jp_28"], ["jp_28", "jp_29"], ["jp_29", "jp_30"],
  ["jp_30", "jp_31"], ["jp_31", "jp_32"], ["jp_32", "jp_33"], ["jp_33", "jp_34"], ["jp_34", "jp_35"],
  ["jp_35", "minion_ride"], ["jp_32", "jp_36"], ["jp_36", "jp_37"], ["jp_37", "jp_38"], ["jp_38", "jp_39"],
  ["jp_39", "jp_40"], ["jp_40", "jp_41"], ["jp_41", "jp_42"], ["jp_42", "jp_43"], ["jp_43", "jp_44"],
  ["jp_44", "jp_45"], ["jp_44", "jp_46"], ["jp_46", "jp_47"], ["jp_47", "jp_48"], ["jp_48", "jp_49"],
  ["jp_49", "jp_50"], ["jp_50", "jp_51"], ["jp_51", "jp_52"], ["jp_52", "jp_53"], ["jp_53", "jp_54"],
  ["jp_54", "jp_55"], ["jp_55", "jp_56"], ["jp_56", "jp_57"], ["jp_57", "jp_58"], ["jp_58", "jp_38"],
  ["jp_54", "jp_59"], ["jp_59", "jp_60"], ["jp_60", "jp_61"], ["jp_61", "jp_62"], ["jp_62", "jp_63"],
  ["jp_63", "jp_64"], ["jp_64", "jp_65"], ["jp_65", "jp_66"], ["jp_66", "jp_67"], ["jp_67", "jp_68"],
  ["jp_65", "jp_69"], ["jp_69", "jp_70"], ["jp_70", "jp_71"], ["jp_71", "jp_72"], ["jp_72", "path_4"],
  ["jp_64", "jp_73"], ["jp_73", "jp_74"], ["jp_74", "jp_63"], ["jp_62", "jp_75"], ["jp_75", "jp_76"],
  ["jp_76", "path_11"], ["path_11", "jp_77"], ["jp_77", "jp_78"], ["jp_78", "jp_79"], ["jp_79", "jp_80"],
  ["jp_80", "jp_81"], ["jp_81", "jp_82"], ["jp_82", "jp_83"], ["jp_83", "jp_84"], ["jp_84", "jp_85"],
  ["jp_85", "jp_86"], ["jp_86", "jp_87"], ["jp_87", "jp_88"], ["jp_88", "jp_89"], ["jp_89", "jp_90"],
  ["jp_90", "jp_91"], ["jp_91", "jp_92"], ["jp_92", "jp_93"], ["jp_93", "jp_94"], ["jp_94", "jp_95"],
  ["jp_95", "jp_96"], ["jp_96", "jp_97"], ["jp_78", "jp_98"], ["jp_98", "path_12"], ["path_29", "jp_99"],
  ["jp_99", "jp_100"], ["jp_100", "path_30"],
  ["parking", "park_rd_1"], ["park_rd_1", "park_rd_2"], ["park_rd_2", "park_rd_3"], ["park_rd_3", "park_rd_4"],
  ["park_rd_4", "park_rd_5"], ["park_rd_5", "park_rd_6"], ["park_rd_6", "park_rd_7"], ["park_rd_7", "bus_taxi"],
  ["bus_taxi", "park_rd_8"], ["park_rd_8", "park_rd_9"], ["park_rd_9", "park_rd_10"], ["park_rd_10", "symbol_gate"],
  ["symbol_gate", "ticket_1"], ["ticket_1", "ticket_2"], ["ticket_1", "entrance"], ["ticket_2", "entrance"],
  ["ticket_2", "train_path_1"], ["train_path_1", "train_path_2"], ["train_path_2", "train_path_3"], ["train_path_3", "train_path_4"],
  ["train_path_4", "station"],
  ["jp_66", "sadako"], ["jp_72", "sailor_moon"], ["path_5", "hollywood_dream"], ["path_5", "hollywood_backdrop"],
  ["jp_100", "hippogriff"], ["jp_5", "lost_world_rest"], ["jp_10", "discovery_rest"], ["jp_32", "happiness_cafe"],
  ["jp_32", "saido"], ["jp_49", "studio_stars"], ["path_27", "three_broom"], ["jp_10", "toilet_jp_1"],
  ["jp_33", "toilet_minion"], ["jp_67", "toilet_sadako"], ["jp_71", "toilet_sailor"], ["path_3", "curious_george"],
  ["jp_74", "curious_george"], ["path_13", "jaws"], ["path_14", "jurassic_ride"], ["jp_20", "flying_dino"],
  ["jp_26", "toilet_dino"], ["jp_32", "minion_evil"], ["path_19", "toilet_ww"], ["nintendo_area", "toilet_nint"],
  ["nintendo_area", "mario_kart"], ["nintendo_area", "yoshi_adventure"], ["mario_kart", "dk_country"],
  ["dk_country", "dk_mine_cart"], ["path_27", "toilet_hp_2"], ["path_28", "hp_forbidden"]
];

const RAW_SPOTS = [
  { id: "dk_mine_cart", name: "ドンキーコング クレイジー・トロッコ", nameEn: "Donkey Kong Mine-Cart Madness", x: 575, y: 1360, wait: 95, duration: 4, kind: "ride", category: "ride" },
  { id: "mario_kart",   name: "マリオカート ～クッパの挑戦状～", nameEn: "Mario Kart: Koopa's Challenge", x: 468, y: 1194, wait: 75, duration: 5, kind: "ride", category: "ride" },
  { id: "yoshi_adventure", name: "ヨッシー・アドベンチャー", nameEn: "Yoshi's Adventure", x: 536, y: 1170, wait: 55, duration: 5, kind: "ride", category: "ride" },
  { id: "hp_forbidden", name: "ハリー・ポッター・アンド・ザ・フォービドゥン・ジャーニー", nameEn: "Harry Potter and the Forbidden Journey", x: 766, y: 1261, wait: 60, duration: 5, kind: "ride", category: "ride" },
  { id: "hippogriff",   name: "フライト・オブ・ザ・ヒッポグリフ", nameEn: "Flight of the Hippogriff", x: 819, y: 1228, wait: 40, duration: 2, kind: "ride", category: "ride" },
  { id: "waterworld",   name: "ウォーターワールド", nameEn: "WaterWorld", x: 469, y: 964, wait: 30, duration: 20, kind: "ride", category: "ride" },
  { id: "jaws",         name: "ジョーズ", nameEn: "JAWS", x: 776, y: 808, wait: 35, duration: 7, kind: "ride", category: "ride" },
  { id: "jurassic_ride",name: "ジュラシック・パーク・ザ・ライド", nameEn: "Jurassic Park - The Ride", x: 596, y: 476, wait: 45, duration: 7, kind: "ride", category: "ride" },
  { id: "flying_dino",  name: "ザ・フライング・ダイナソー", nameEn: "The Flying Dinosaur", x: 615, y: 447, wait: 65, duration: 3, kind: "ride", category: "ride" },
  { id: "minion_evil",  name: "ミニオン・ハチャメチャ・ミッション ～大悪党への道～", nameEn: "Illumination's Villain-Con Minion Blast", x: 883, y: 386, wait: 40, duration: 5, kind: "ride", category: "ride" },
  { id: "minion_ride",  name: "ミニオン・ハチャメチャ・ライド", nameEn: "Despicable Me Minion Mayhem", x: 851, y: 220, wait: 50, duration: 5, kind: "ride", category: "ride" },
  { id: "sadako",       name: "貞子の呪い ～ダーク・ホラー・ライド～", nameEn: "Sadako's Curse: Dark Horror Ride", x: 1324, y: 610, wait: 45, duration: 5, kind: "ride", category: "ride" },
  { id: "sailor_moon",  name: "美少女戦士セーラームーン・ザ・ミラクル 4-D", nameEn: "Pretty Guardian Sailor Moon: The Miracle 4-D", x: 1281, y: 789, wait: 40, duration: 20, kind: "ride", category: "ride" },
  { id: "hollywood_dream", name: "ハリウッド・ドリーム・ザ・ライド", nameEn: "Hollywood Dream - The Ride", x: 1085, y: 873, wait: 60, duration: 3, kind: "ride", category: "ride" },
  { id: "hollywood_backdrop", name: "ハリウッド・ドリーム・ザ・ライド ～バックドロップ～", nameEn: "Hollywood Dream - The Ride: Backdrop", x: 1085, y: 873, wait: 65, duration: 3, kind: "ride", category: "ride" },
  { id: "conan_4d",     name: "名探偵コナン 4-D", nameEn: "Detective Conan 4-D", x: 1235, y: 521, wait: 35, duration: 20, kind: "ride", category: "ride" },
  { id: "curious_george",name: "おさるのジョージ", nameEn: "Playing with Curious George", x: 1154, y: 694, wait: 25, duration: 20, kind: "ride", category: "ride" },
  { id: "dk_country",   name: "ドンキーコング・カントリー", nameEn: "Donkey Kong Country", x: 610, y: 1250, wait: 0, duration: 0, kind: "poi", category: "area" },
  { id: "nintendo_area",name: "スーパー・ニンテンドー・ワールド", nameEn: "SUPER NINTENDO WORLD", x: 530, y: 1120, wait: 0, duration: 0, kind: "poi", category: "area" },
  { id: "lost_world_rest", name: "ロストワールド・レストラン", nameEn: "Lost World Restaurant", x: 507, y: 646, wait: 0, duration: 0, kind: "poi", category: "restaurant" },
  { id: "discovery_rest",  name: "ディスカバリー・レストラン", nameEn: "Discovery Restaurant", x: 637, y: 599, wait: 0, duration: 0, kind: "poi", category: "restaurant" },
  { id: "happiness_cafe",  name: "ハピネス・カフェ", nameEn: "Happiness Cafe", x: 898, y: 403, wait: 0, duration: 0, kind: "poi", category: "restaurant" },
  { id: "saido",           name: "サイドー", nameEn: "SAIDO", x: 924, y: 412, wait: 0, duration: 0, kind: "poi", category: "restaurant" },
  { id: "studio_stars",    name: "スタジオ・スターズ・レストラン", nameEn: "Studio Stars Restaurant", x: 1163, y: 565, wait: 0, duration: 0, kind: "poi", category: "restaurant" },
  { id: "three_broom",     name: "三本の箒", nameEn: "Three Broomsticks", x: 691, y: 1089, wait: 0, duration: 0, kind: "poi", category: "restaurant" },
  { id: "toilet_nint",  name: "トイレ（ニンテンドー付近）", nameEn: "Restroom (Nintendo)", x: 606, y: 1176, wait: 0, duration: 0, kind: "poi", category: "toilet" },
  { id: "toilet_hp_1",  name: "トイレ（ハリポタ付近①）", nameEn: "Restroom (Harry Potter 1)", x: 827, y: 1295, wait: 0, duration: 0, kind: "poi", category: "toilet" },
  { id: "toilet_hp_2",  name: "トイレ（ハリポタ付近②）", nameEn: "Restroom (Harry Potter 2)", x: 711, y: 1104, wait: 0, duration: 0, kind: "poi", category: "toilet" },
  { id: "toilet_ww",    name: "トイレ（ウォーターワールド付近）", nameEn: "Restroom (WaterWorld)", x: 531, y: 896, wait: 0, duration: 0, kind: "poi", category: "toilet" },
  { id: "toilet_dino",  name: "トイレ（ダイナソー付近）", nameEn: "Restroom (Jurassic Park)", x: 665, y: 334, wait: 0, duration: 0, kind: "poi", category: "toilet" },
  { id: "toilet_jp_1",  name: "トイレ（ディスカバリー付近）", nameEn: "Restroom (Discovery)", x: 628, y: 577, wait: 0, duration: 0, kind: "poi", category: "toilet" },
  { id: "toilet_minion",name: "トイレ（ミニオン付近）", nameEn: "Restroom (Minion Park)", x: 908, y: 341, wait: 0, duration: 0, kind: "poi", category: "toilet" },
  { id: "toilet_sadako",name: "トイレ（貞子付近）", nameEn: "Restroom (Space Fantasy)", x: 1295, y: 534, wait: 0, duration: 0, kind: "poi", category: "toilet" },
  { id: "toilet_sailor",name: "トイレ（シネマ4-D付近）", nameEn: "Restroom (Cinema 4-D)", x: 1215, y: 763, wait: 0, duration: 0, kind: "poi", category: "toilet" }
];

const USJ_3D_START_PRESETS = Object.fromEntries(
  Object.entries(RAW_START_PRESETS).map(([k, v]) => [k, { ...v, ...imgToLngLat(v.x, v.y) }])
);

const USJ_3D_NODES = Object.fromEntries(
  Object.entries(RAW_NODES).map(([k, v]) => [k, { ...v, ...imgToLngLat(v.x, v.y) }])
);

const USJ_3D_SPOTS = RAW_SPOTS.map(s => ({ ...s, ...imgToLngLat(s.x, s.y) }));
