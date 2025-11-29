import HttpStatusCodes from '@src/common/constants/HttpStatusCodes';
import { IReq, IRes } from './common/types';
import BonDeCommandeService, { BC_NOT_FOUND_ERR, INVALID_DATA_ERR } from '@src/services/BonDeCommandeService';
import { IBonDeCommande } from '@src/models/BonDeCommande';

// **** Fonctions **** //

/**
 * Extraire tous les bons de commande
 */
async function getAll(_: IReq, res: IRes) {
  try {
    const bons = await BonDeCommandeService.getAll();
    return res
      .status(HttpStatusCodes.OK)
      .json({ success: true, count: bons.length, bons });
  } catch (err: any) {
    return res
      .status(HttpStatusCodes.INTERNAL_SERVER_ERROR)
      .json({ error: err.message });
  }
}

/**
 * Extraire un bon de commande par son numéro
 */
async function getOne(req: IReq, res: IRes) {
  try {
    const { numero } = req.params;
    if (!numero || isNaN(Number(numero))) {
      return res
        .status(HttpStatusCodes.BAD_REQUEST)
        .json({ error: "Le paramètre 'numero' est manquant ou invalide" });
    }

    const bon = await BonDeCommandeService.getOne(Number(numero));
    return res.status(HttpStatusCodes.OK).json({ success: true, bon });
  } catch (err: any) {
    if (err.message.includes(BC_NOT_FOUND_ERR)) {
      return res.status(HttpStatusCodes.NOT_FOUND).json({ error: err.message });
    }
    if (err.message.includes(INVALID_DATA_ERR)) {
        return res.status(HttpStatusCodes.BAD_REQUEST).json({ error: err.message });
    }
    return res
      .status(HttpStatusCodes.INTERNAL_SERVER_ERROR)
      .json({ error: err.message });
  }
}

/**
 * Ajouter un bon de commande
 */
async function add(req: IReq, res: IRes) {
  try {
    const { bon } = req.body;
    if (!bon) {
      return res
        .status(HttpStatusCodes.BAD_REQUEST)
        .json({ error: "Corps de requête invalide, 'bon' est requis" });
    }

    const newBon = await BonDeCommandeService.addOne(bon as IBonDeCommande);
    return res
      .status(HttpStatusCodes.CREATED)
      .json({ success: true, bon: newBon });
  } catch (err: any) {
    // Gestion des erreurs de validation (400) et autres
    if (err.message.includes(INVALID_DATA_ERR) || err.message.includes('requis') || err.message.includes('existe déjà')) {
        return res.status(HttpStatusCodes.BAD_REQUEST).json({ error: err.message });
    }
    return res
      .status(HttpStatusCodes.INTERNAL_SERVER_ERROR)
      .json({ error: err.message });
  }
}

/**
 * Mettre à jour un bon de commande
 */
async function update(req: IReq, res: IRes) {
  try {
    const { bon } = req.body;
    if (!bon) {
      return res
        .status(HttpStatusCodes.BAD_REQUEST)
        .json({ error: "Le corps doit contenir un 'bon' avec son numéroBC." }); 
    }

    const updated = await BonDeCommandeService.updateOne(bon as IBonDeCommande);
    return res.status(HttpStatusCodes.OK).json({ success: true, updated });
  } catch (err: any) {
    if (err.message.includes(BC_NOT_FOUND_ERR)) {
        return res.status(HttpStatusCodes.NOT_FOUND).json({ error: err.message });
    }
    if (err.message.includes(INVALID_DATA_ERR) || err.message.includes('obligatoire')) {
        return res.status(HttpStatusCodes.BAD_REQUEST).json({ error: err.message });
    }
    return res
      .status(HttpStatusCodes.INTERNAL_SERVER_ERROR)
      .json({ error: err.message });
  }
}

/**
 * Extraire tous les bons de commande par statut
 */
async function getByStatut(req: IReq, res: IRes) {
  try {
    const { statut } = req.params; 
    if (!statut) {
      return res
        .status(HttpStatusCodes.BAD_REQUEST)
        .json({ error: "Paramètre 'statut' manquant" });
    }

    const bons = await BonDeCommandeService.getByStatut(statut as string);
    return res
      .status(HttpStatusCodes.OK)
      .json({ success: true, count: bons.length, bons });
  } catch (err: any) {
    if (err.message.includes(INVALID_DATA_ERR)) {
        return res.status(HttpStatusCodes.BAD_REQUEST).json({ error: err.message });
    }
    return res
      .status(HttpStatusCodes.INTERNAL_SERVER_ERROR)
      .json({ error: err.message });
  }
}

// **** Export default **** //

export default {
  getAll,
  getOne,
  add,
  update,
  getByStatut,
} as const;