import BonDeCommandeRepo from '@src/repos/BonDeCommandeRepo';
import { IBonDeCommande } from '@src/models/BonDeCommande';

/******************************************************************************/
/* Constants                                                                  */
/******************************************************************************/

export const BC_NOT_FOUND_ERR = 'Bon de commande non trouvé';
export const INVALID_DATA_ERR = 'Les données fournies sont invalides';
const MAX_BC_NUMBER = 999999; 

/******************************************************************************/
/* Functions                                                                  */
/******************************************************************************/

/**
 * Lire tous les bons de commande
 */
async function getAll(): Promise<IBonDeCommande[]> {
  try {
    const bons = await BonDeCommandeRepo.getAll();
    return bons;
  } catch (err: any) {
    console.error("[Service][getAll] Erreur :", err);
    throw new Error(err.message || "Impossible de récupérer les bons de commande."); 
  }
}

/**
 * Lire un bon de commande par son numéro
 */
async function getOne(numero: number): Promise<IBonDeCommande> {
  const MAX_BC_NUMBER = 9999999; 

if (numero < 1000 || numero > MAX_BC_NUMBER) {
    throw new Error(`Les données fournies sont invalides : le numéro de BC doit être entre 1000 et ${MAX_BC_NUMBER}`);
}
  try {
    const bon = await BonDeCommandeRepo.getOne(numero);
    if (!bon) {
      throw new Error(BC_NOT_FOUND_ERR); 
    }
    return bon;
  } catch (err: any) {
    if (err.message === BC_NOT_FOUND_ERR) {
      throw err;
    }
    console.error(`[Service][getOne] Erreur pour le numéro ${numero}:`, err);
    throw new Error(err.message || "Impossible de récupérer le bon de commande.");
  }
}

/**
 * Ajouter un bon de commande
 */
async function addOne(bon: IBonDeCommande): Promise<IBonDeCommande> {
  if (!bon || !bon.numeroBC || !bon.articles || bon.articles.length === 0) {
    throw new Error(INVALID_DATA_ERR + " : le numéro de BC et les articles sont requis");
  }
  try {
    const created = await BonDeCommandeRepo.add(bon);
    return created;
  } catch (err: any) {
    console.error("[Service][addOne] Erreur :", err);
    throw new Error(err.message || "Impossible d'ajouter le bon de commande.");
  }
}

/**
 * Mettre à jour un bon de commande
 */
async function updateOne(bon: IBonDeCommande): Promise<IBonDeCommande> {
  if (!bon || !bon.numeroBC) { 
    throw new Error(INVALID_DATA_ERR + " : le numéro du bon de commande est requis pour la mise à jour");
  }
  try {
    
    // pour garantir l'intégrité même avec findOneAndUpdate.
    let total = 0;
    bon.articles.forEach(article => {
        article.totalLigne = article.quantite * article.prixUnitaire;
        total += article.totalLigne;
    });
    bon.montantTotal = total;
    // Fin du recalcul optionnel

    const updated = await BonDeCommandeRepo.update(bon);
    if (!updated) {
      throw new Error(BC_NOT_FOUND_ERR); 
    }
    return updated;
  } catch (err: any) {
    console.error(`[Service][updateOne] Erreur pour le numéro ${bon.numeroBC}:`, err);
    // Gérer les cas spécifiques de non-trouvé ou d'erreur du repo
    if (err.message.includes("Bon de commande non trouvé")) {
        throw new Error(BC_NOT_FOUND_ERR);
    }
    throw new Error(err.message || "Impossible de mettre à jour le bon de commande.");
  }
}

/**
 * Extraire tous les bons de commande par statut
 */
async function getByStatut(statut: string): Promise<IBonDeCommande[]> {
  if (!statut || statut.trim() === "") {
    throw new Error(INVALID_DATA_ERR + " : le statut est requis");
  }
  try {
    const bons = await BonDeCommandeRepo.getByStatut(statut);
    return bons;
  } catch (err: any) {
    console.error(`[Service][getByStatut] Erreur pour le statut ${statut}:`, err);
    throw new Error(err.message || "Impossible de récupérer les bons de commande pour ce statut.");
  }
}

/******************************************************************************/
/* Export default                                                             */
/******************************************************************************/

export default {
  getAll,
  getOne,
  addOne,
  updateOne,
  getByStatut,
} as const;