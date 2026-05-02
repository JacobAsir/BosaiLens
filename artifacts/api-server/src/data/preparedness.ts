import type { HazardType } from "../rules/hazardMap";

export interface ChecklistItem {
  id: string;
  text_ja: string;
  text_en: string;
  category: "immediate" | "supplies" | "communication" | "evacuation" | "shelter";
  priority: number;
}

export interface PreparednessList {
  hazard_type: HazardType;
  hazard_name_ja: string;
  hazard_name_en: string;
  items: ChecklistItem[];
}

const GENERAL_SUPPLIES: ChecklistItem[] = [
  { id: "gs-1", text_ja: "飲料水（1人3日分以上）", text_en: "Drinking water (3+ days per person)", category: "supplies", priority: 1 },
  { id: "gs-2", text_ja: "非常食（3日分以上）", text_en: "Emergency food (3+ days)", category: "supplies", priority: 2 },
  { id: "gs-3", text_ja: "懐中電灯と予備電池", text_en: "Flashlight and spare batteries", category: "supplies", priority: 3 },
  { id: "gs-4", text_ja: "携帯ラジオ", text_en: "Portable radio", category: "supplies", priority: 4 },
  { id: "gs-5", text_ja: "救急セット", text_en: "First aid kit", category: "supplies", priority: 5 },
  { id: "gs-6", text_ja: "常備薬・処方薬", text_en: "Regular medications / prescriptions", category: "supplies", priority: 6 },
  { id: "gs-7", text_ja: "モバイルバッテリー", text_en: "Portable phone charger", category: "supplies", priority: 7 },
  { id: "gs-8", text_ja: "現金（小額紙幣・硬貨）", text_en: "Cash (small bills and coins)", category: "supplies", priority: 8 },
  { id: "gs-9", text_ja: "重要書類のコピー（保険証、マイナンバー等）", text_en: "Copies of important documents (ID, insurance card)", category: "supplies", priority: 9 },
  { id: "gs-10", text_ja: "替え下着・防寒具", text_en: "Spare underwear and warm clothing", category: "supplies", priority: 10 },
];

const GENERAL_COMMUNICATION: ChecklistItem[] = [
  { id: "gc-1", text_ja: "家族の集合場所を決めておく", text_en: "Agree on a family meeting point", category: "communication", priority: 1 },
  { id: "gc-2", text_ja: "緊急連絡先リストを作成する", text_en: "Create an emergency contact list", category: "communication", priority: 2 },
  { id: "gc-3", text_ja: "災害用伝言ダイヤル（171）の使い方を確認する", text_en: "Learn how to use the disaster message service (171)", category: "communication", priority: 3 },
  { id: "gc-4", text_ja: "近隣住民と連絡が取れるようにしておく", text_en: "Establish contact with neighbors", category: "communication", priority: 4 },
];

const GENERAL_EVACUATION: ChecklistItem[] = [
  { id: "ge-1", text_ja: "最寄りの避難場所を確認しておく", text_en: "Know your nearest evacuation center", category: "evacuation", priority: 1 },
  { id: "ge-2", text_ja: "複数の避難経路を確認しておく", text_en: "Know multiple evacuation routes", category: "evacuation", priority: 2 },
  { id: "ge-3", text_ja: "ハザードマップを確認する", text_en: "Review the local hazard map", category: "evacuation", priority: 3 },
  { id: "ge-4", text_ja: "高齢者・障害者の避難サポートを計画する", text_en: "Plan support for elderly or disabled household members", category: "evacuation", priority: 4 },
];

export const PREPAREDNESS_CHECKLISTS: PreparednessList[] = [
  {
    hazard_type: "heavy_rain",
    hazard_name_ja: "大雨・豪雨",
    hazard_name_en: "Heavy Rain",
    items: [
      { id: "hr-1", text_ja: "雨水の侵入を防ぐため窓や扉を閉める", text_en: "Close windows and doors to prevent water entry", category: "immediate", priority: 1 },
      { id: "hr-2", text_ja: "排水口・側溝の詰まりを確認する", text_en: "Check drains and gutters for blockages", category: "immediate", priority: 2 },
      { id: "hr-3", text_ja: "低地・地下室からの避難を検討する", text_en: "Consider evacuating from low-lying areas or basements", category: "immediate", priority: 3 },
      { id: "hr-4", text_ja: "川・崖・急傾斜地には近づかない", text_en: "Stay away from rivers, cliffs, and steep slopes", category: "immediate", priority: 4 },
      ...GENERAL_SUPPLIES,
      ...GENERAL_COMMUNICATION,
      ...GENERAL_EVACUATION,
    ],
  },
  {
    hazard_type: "typhoon",
    hazard_name_ja: "台風",
    hazard_name_en: "Typhoon",
    items: [
      { id: "ty-1", text_ja: "窓・雨戸をすべて閉める", text_en: "Close all windows and storm shutters", category: "immediate", priority: 1 },
      { id: "ty-2", text_ja: "屋外の物を室内へ移動させる（飛散防止）", text_en: "Move outdoor items inside to prevent them becoming projectiles", category: "immediate", priority: 2 },
      { id: "ty-3", text_ja: "浴槽に水を貯めておく（断水対策）", text_en: "Fill the bathtub with water (in case of water supply disruption)", category: "immediate", priority: 3 },
      { id: "ty-4", text_ja: "台風の通過中は絶対に外出しない", text_en: "Do not go outside while the typhoon is passing", category: "immediate", priority: 4 },
      ...GENERAL_SUPPLIES,
      ...GENERAL_COMMUNICATION,
      ...GENERAL_EVACUATION,
    ],
  },
  {
    hazard_type: "flood",
    hazard_name_ja: "洪水・浸水",
    hazard_name_en: "Flood",
    items: [
      { id: "fl-1", text_ja: "2階以上への垂直避難を検討する", text_en: "Consider vertical evacuation to 2nd floor or above", category: "immediate", priority: 1 },
      { id: "fl-2", text_ja: "電気のブレーカーを切る（感電防止）", text_en: "Turn off the electrical breaker (prevent electrocution)", category: "immediate", priority: 2 },
      { id: "fl-3", text_ja: "マンホール・側溝に近づかない", text_en: "Stay away from manholes and drainage channels", category: "immediate", priority: 3 },
      { id: "fl-4", text_ja: "ハザードマップで洪水浸水区域を確認する", text_en: "Check flood inundation zones on the hazard map", category: "evacuation", priority: 4 },
      ...GENERAL_SUPPLIES,
      ...GENERAL_COMMUNICATION,
      ...GENERAL_EVACUATION,
    ],
  },
  {
    hazard_type: "earthquake",
    hazard_name_ja: "地震",
    hazard_name_en: "Earthquake",
    items: [
      { id: "eq-1", text_ja: "揺れ中は頭を守り、机の下などに隠れる", text_en: "During shaking, protect your head and take cover under a desk", category: "immediate", priority: 1 },
      { id: "eq-2", text_ja: "揺れが収まったら火の元を確認し消火する", text_en: "After shaking stops, check for fires and extinguish them", category: "immediate", priority: 2 },
      { id: "eq-3", text_ja: "出口（ドア）を確保する（脱出経路）", text_en: "Secure an exit (door) as escape route", category: "immediate", priority: 3 },
      { id: "eq-4", text_ja: "余震に備えて落下物の危険のない場所に移動する", text_en: "Move away from objects that could fall in aftershocks", category: "immediate", priority: 4 },
      { id: "eq-5", text_ja: "家具の固定・転倒防止グッズを設置しておく", text_en: "Install furniture anchors and anti-topple devices", category: "shelter", priority: 5 },
      { id: "eq-6", text_ja: "ガスの元栓を閉める", text_en: "Turn off the gas main valve", category: "immediate", priority: 6 },
      ...GENERAL_SUPPLIES,
      ...GENERAL_COMMUNICATION,
      ...GENERAL_EVACUATION,
    ],
  },
  {
    hazard_type: "heat",
    hazard_name_ja: "熱中症・高温",
    hazard_name_en: "Heat Emergency",
    items: [
      { id: "ht-1", text_ja: "エアコンや扇風機を使用して室温を下げる", text_en: "Use air conditioning or fans to lower room temperature", category: "immediate", priority: 1 },
      { id: "ht-2", text_ja: "こまめに水分・塩分を補給する", text_en: "Regularly replenish fluids and electrolytes", category: "immediate", priority: 2 },
      { id: "ht-3", text_ja: "炎天下での外出・運動を避ける", text_en: "Avoid going out or exercising in direct sunlight", category: "immediate", priority: 3 },
      { id: "ht-4", text_ja: "熱中症の症状（めまい、吐き気、意識障害）を知っておく", text_en: "Know heatstroke symptoms: dizziness, nausea, confusion", category: "immediate", priority: 4 },
      { id: "ht-5", text_ja: "高齢者・子どもの様子を定期的に確認する", text_en: "Regularly check on elderly people and children", category: "communication", priority: 5 },
      { id: "ht-6", text_ja: "冷却グッズ（冷却シート、保冷剤）を用意しておく", text_en: "Keep cooling items on hand (cooling sheets, ice packs)", category: "supplies", priority: 6 },
    ],
  },
  {
    hazard_type: "evacuation",
    hazard_name_ja: "避難",
    hazard_name_en: "Evacuation",
    items: [
      { id: "ev-1", text_ja: "避難指示が出たら直ちに避難する", text_en: "Evacuate immediately when an evacuation order is issued", category: "immediate", priority: 1 },
      { id: "ev-2", text_ja: "非常持ち出し袋を持って避難する", text_en: "Take your emergency bag when evacuating", category: "immediate", priority: 2 },
      { id: "ev-3", text_ja: "一人で判断せず、家族・近隣と協力する", text_en: "Cooperate with family and neighbors rather than deciding alone", category: "communication", priority: 3 },
      { id: "ev-4", text_ja: "ペットの避難計画を事前に立てておく", text_en: "Plan in advance for pet evacuation", category: "evacuation", priority: 4 },
      { id: "ev-5", text_ja: "避難所のルールに従い、他の避難者を尊重する", text_en: "Follow evacuation shelter rules and respect others", category: "shelter", priority: 5 },
      { id: "ev-6", text_ja: "自家用車での避難はルートと渋滞を確認してから", text_en: "If evacuating by car, check routes and potential congestion first", category: "evacuation", priority: 6 },
      ...GENERAL_SUPPLIES,
      ...GENERAL_COMMUNICATION,
    ],
  },
];
