import HttpStatusCodes from '@src/common/constants/HttpStatusCodes';
import { IReq, IRes } from './common/types';
import FournisseurService, { FOURNISSEUR_NOT_FOUND_ERR, INVALID_DATA_ERR } from '@src/services/FournisseurService';
import { IFournisseur } from '@src/models/Fournisseur';

// **** Fonctions **** //

/**
 * Extraire tous les fournisseurs
 */
async function getAll(_: IReq, res: IRes) {
  try {
    const fournisseurs = await FournisseurService.getAll();
    return res
      .status(HttpStatusCodes.OK)
      .json({ success: true, count: fournisseurs.length, fournisseurs });
  } catch (err: any) {
    return res
      .status(HttpStatusCodes.INTERNAL_SERVER_ERROR)
      .json({ error: err.message });
  }
}

/**
 * Extraire un fournisseur par son nom d'entreprise
 */
async function getOne(req: IReq, res: IRes) {
  try {
    const { nom } = req.params; 
    if (!nom) {
      return res
        .status(HttpStatusCodes.BAD_REQUEST)
        .json({ error: "Le paramètre 'nom' (nom de l'entreprise) est manquant" });
    }

    const fournisseur = await FournisseurService.getOne(nom as string);
    return res.status(HttpStatusCodes.OK).json({ success: true, fournisseur });
  } catch (err: any) {
    if (err.message.includes(FOURNISSEUR_NOT_FOUND_ERR)) {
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
 * Ajouter un fournisseur
 */
async function add(req: IReq, res: IRes) {
  try {
    const { fournisseur } = req.body;
    if (!fournisseur) {
      return res
        .status(HttpStatusCodes.BAD_REQUEST)
        .json({ error: "Corps de requête invalide, 'fournisseur' est requis" });
    }

    const newFournisseur = await FournisseurService.addOne(fournisseur as IFournisseur);
    return res
      .status(HttpStatusCodes.CREATED)
      .json({ success: true, fournisseur: newFournisseur });
  } catch (err: any) {
    // Les erreurs de validation, de doublon ou données manquantes
    if (err.message.includes(INVALID_DATA_ERR) || err.message.includes('obligatoire') || err.message.includes('existe déjà')) {
        return res.status(HttpStatusCodes.BAD_REQUEST).json({ error: err.message });
    }
    return res
      .status(HttpStatusCodes.INTERNAL_SERVER_ERROR)
      .json({ error: err.message });
  }
}

/**
 * Mettre à jour un fournisseur
 */
async function update(req: IReq, res: IRes) {
  try {
    const { fournisseur } = req.body;
    if (!fournisseur) {
      return res
        .status(HttpStatusCodes.BAD_REQUEST)
        .json({ error: "Le corps doit contenir un 'fournisseur' avec son nom d'entreprise." }); 
    }

    const updated = await FournisseurService.updateOne(fournisseur as IFournisseur);
    return res.status(HttpStatusCodes.OK).json({ success: true, updated });
  } catch (err: any) {
    if (err.message.includes(FOURNISSEUR_NOT_FOUND_ERR)) {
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
 * Extraire tous les fournisseurs par catégorie
 */
async function getByCategorie(req: IReq, res: IRes) {
  try {
    const { categorie } = req.params; 
    if (!categorie) {
      return res
        .status(HttpStatusCodes.BAD_REQUEST)
        .json({ error: "Paramètre 'catégorie' manquant" });
    }

    const fournisseurs = await FournisseurService.getByCategorie(categorie as string);
    return res
      .status(HttpStatusCodes.OK)
      .json({ success: true, count: fournisseurs.length, fournisseurs });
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
  getByCategorie,
} as const;