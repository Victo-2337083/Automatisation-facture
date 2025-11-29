import { IBonDeCommande, BonDeCommande } from '@src/models/BonDeCommande';
import mongoose from 'mongoose';



/**
 * Extraire tous les bons de commande
 */
async function getAll(): Promise<IBonDeCommande[]> {
  try {
    const bons = await BonDeCommande.find();
    return bons;
  } catch (err) {
    console.error("[Repo][getAll] Erreur :", err);
    throw new Error("Erreur lors de la récupération de tous les bons de commande.");
  }
}

/**
 * Extraire un bon de commande par son numéro
 */
async function getOne(numero: number): Promise<IBonDeCommande | null> {
  try {
    const bon = await BonDeCommande.findOne({ numeroBC: numero });
    return bon;
  } catch (err) {
    console.error(`[Repo][getOne] Erreur avec numéro ${numero}:`, err);
    throw new Error("Erreur lors de la récupération du bon de commande.");
  }
}

/**
 * Ajouter un bon de commande
 */
async function add(bon: IBonDeCommande): Promise<IBonDeCommande> {
  if (!bon || !bon.numeroBC || !bon.articles || bon.articles.length === 0 ) {
    throw new Error("Les données du bon de commande sont invalides : le numéro et les articles sont obligatoires.");
  }
  try {
    const nouveauBon = new BonDeCommande(bon);
    // Le middleware  s'exécutera ici pour calculer le total.
    const saved = await nouveauBon.save();
    return saved;
  } catch (err) {
    console.error("[Repo][add] Erreur lors de l'ajout :", err);
    if (err instanceof Error && err.message.includes('E11000 duplicate key')) {
        throw new Error("Le numéro du bon de commande existe déjà.");
    }
    throw new Error("Impossible d'ajouter le bon de commande.");
  }
}

/**
 * Vérifier si un bon de commande existe par numeroBC
 */
async function persists(numeroBC:number): Promise<boolean> {
  return (await BonDeCommande.findOne({numeroBC})) !== null;
}

/**
 * Mettre à jour un bon de commande par son numéro
 * Utilise findOneAndUpdate par 'numeroBC'
 */
async function update(bon: IBonDeCommande): Promise<IBonDeCommande | null> {
  if (!bon || !bon.numeroBC) {
    throw new Error("Le numéro du bon de commande est obligatoire pour la mise à jour.");
  }
  try {
    // Vérification de l'existence avant la mise à jour
    const exists = await persists(bon.numeroBC);
    if (!exists) {
      throw new Error("Bon de commande non trouvé avec ce numéro.");
    }
    
    // Utiliser findOneAndUpdate pour cibler par numeroBC
    const updated = await BonDeCommande.findOneAndUpdate(
      { numeroBC: bon.numeroBC }, 
      {
        $set: { 
          dateBC: bon.dateBC,
          fournisseurId: bon.fournisseurId,
          factureId: bon.factureId,
          utilisateurId: bon.utilisateurId,
          statut: bon.statut,
          montantTotal: bon.montantTotal, 
          devise: bon.devise,
          articles: bon.articles, 
          adresseLivraison: bon.adresseLivraison,
          conditionsPaiement: bon.conditionsPaiement,
          notes: bon.notes ?? "",
        },
      },
      { new: true, runValidators: true } 
    );
    
    return updated;
  } catch (err) {
    console.error(`[Repo][update] Erreur lors de la mise à jour du numero ${bon.numeroBC}:`, err);
    throw new Error(err.message || "Impossible de mettre à jour le bon de commande.");
  }
}

/**
 * Extraire tous les bons de commande pour un statut spécifique
 */
async function getByStatut(statut: string): Promise<IBonDeCommande[]> {
  try {
    const bons = await BonDeCommande.find({ statut: statut });
    return bons;
  } catch (err) {
    console.error(`[Repo][getByStatut] Erreur avec statut ${statut}:`, err);
    throw new Error("Erreur lors de la récupération des bons par statut.");
  }
}

//**** Export default ****//
export default {
  persists,
  getAll,
  getOne,
  add,
  update,
  getByStatut,
} as const;