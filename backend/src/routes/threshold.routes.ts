import { Router } from "express";
import prisma from "../config/prisma";
import { authenticate } from "../middleware/auth.middleware";

const router = Router();

router.get("/", authenticate, async (req, res, next) => {
  const { parameter, standard } = req.query;

  if (
    typeof parameter !== "string" ||
    !parameter.trim() ||
    typeof standard !== "string" ||
    !standard.trim()
  ) {
    res.status(400).json({
      success: false,
      message: "Both parameter and standard are required",
    });
    return;
  }

  try {
    const bands = await prisma.parameterThreshold.findMany({
      where: {
        parameterKey: parameter.trim(),
        standardKey: standard.trim(),
      },
      orderBy: { minInclusive: "asc" },
      select: {
        status: true,
        unit: true,
        averagingPeriodSeconds: true,
        minInclusive: true,
        maxExclusive: true,
      },
    });

    res.json({
      success: true,
      data: bands.map((band) => ({
        ...band,
        minInclusive: band.minInclusive.toNumber(),
        maxExclusive: band.maxExclusive?.toNumber() ?? null,
      })),
    });
  } catch (error) {
    next(error);
  }
});

export default router;
