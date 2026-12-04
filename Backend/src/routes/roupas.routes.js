
import { Router } from "express";
import * as roupasController from "../controllers/roupas.controller.js";
import { valida } from "../middlewares/valida.js";

import {
    roupaSchema,
    atualizarRoupaSchema,
    patchRoupaSchema
} from "../schemas/roupa.schema.js";

const router = Router();

router.get("/", roupasController.listRoupas);
router.get("/:id", roupasController.getRoupa);

router.post("/", valida(roupaSchema), roupasController.createRoupa);

router.put("/:id", valida(atualizarRoupaSchema), roupasController.updateRoupa);

router.patch("/:id", valida(patchRoupaSchema), roupasController.patchRoupa);

router.delete("/:id", roupasController.deleteRoupa);

export default router;
