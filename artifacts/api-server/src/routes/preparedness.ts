import { Router, type IRouter } from "express";
import { PREPAREDNESS_CHECKLISTS } from "../data/preparedness";
import type { HazardType } from "../rules/hazardMap";

const router: IRouter = Router();

router.get("/preparedness-checklists", (req, res) => {
  const hazardType = (req.query["hazard_type"] as string | undefined) ?? "";

  let checklists = [...PREPAREDNESS_CHECKLISTS];

  if (hazardType) {
    checklists = checklists.filter(
      (c) => c.hazard_type === (hazardType as HazardType),
    );
  }

  res.json({ checklists });
});

export default router;
