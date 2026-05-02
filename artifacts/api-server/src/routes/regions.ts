import { Router, type IRouter } from "express";

const router: IRouter = Router();

export const REGIONS = [
  { code: "tokyo", name_ja: "東京都", name_en: "Tokyo", prefecture: "Tokyo" },
  { code: "osaka", name_ja: "大阪府", name_en: "Osaka", prefecture: "Osaka" },
  { code: "fukuoka", name_ja: "福岡県", name_en: "Fukuoka", prefecture: "Fukuoka" },
  { code: "nagoya", name_ja: "愛知県（名古屋）", name_en: "Nagoya (Aichi)", prefecture: "Aichi" },
  { code: "sapporo", name_ja: "北海道（札幌）", name_en: "Sapporo (Hokkaido)", prefecture: "Hokkaido" },
  { code: "kyoto", name_ja: "京都府", name_en: "Kyoto", prefecture: "Kyoto" },
  { code: "kobe", name_ja: "兵庫県（神戸）", name_en: "Kobe (Hyogo)", prefecture: "Hyogo" },
  { code: "hiroshima", name_ja: "広島県", name_en: "Hiroshima", prefecture: "Hiroshima" },
  { code: "sendai", name_ja: "宮城県（仙台）", name_en: "Sendai (Miyagi)", prefecture: "Miyagi" },
  { code: "okinawa", name_ja: "沖縄県", name_en: "Okinawa", prefecture: "Okinawa" },
];

router.get("/regions", (_req, res) => {
  res.json({ regions: REGIONS });
});

export default router;
