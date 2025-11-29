import { IFournisseur, Fournisseur } from '@src/models/Fournisseur';
import mongoose from 'mongoose';

// **** Functions **** //

/**
 * Extraire tous les fournisseurs
 */
async function getAll(): Promise<IFournisseur[]> {
  try {
    const fournisseurs = await Fournisseur.find();
    return fournisseurs;
  } catch (err) {
    console.error("[Repo][getAll] Erreur :", err);
    throw new Error("Erreur lors de la récupération de tous les fournisseurs.");
  }
}

/**
 * Extraire un fournisseur par son nom d'entreprise
 */
async function getOne(nomEntreprise: string): Promise<IFournisseur | null> {
  try {
    // Recherche basée sur le nom d'entreprise
    const fournisseur = await Fournisseur.findOne({ nomEntreprise: nomEntreprise });
    return fournisseur;
  } catch (err) {
    console.error(`[Repo][getOne] Erreur avec nom ${nomEntreprise}:`, err);
    throw new Error("Erreur lors de la récupération du fournisseur.");
  }
}

/**
 * Ajouter un fournisseur
 */
async function add(fournisseur: IFournisseur): Promise<IFournisseur> {
  if (!fournisseur || !fournisseur.nomEntreprise) {
    throw new Error("Les données du fournisseur sont invalides : le nom de l'entreprise est obligatoire.");
  }
  try {
    const nouveauFournisseur = new Fournisseur(fournisseur);
    const saved = await nouveauFournisseur.save();
    return saved;
  } catch (err) {
    console.error("[Repo][add] Erreur lors de l'ajout :", err);
    if (err instanceof Error && err.message.includes('E11000 duplicate key')) {
        throw new Error("Le nom de l'entreprise existe déjà.");
    }
    throw new Error("Impossible d'ajouter le fournisseur.");
  }
}

/**
 * Vérifier si un fournisseur existe par nom d'entreprise
 */
async function persists(nomEntreprise: string): Promise<boolean> {
  return (await Fournisseur.findOne({ nomEntreprise })) !== null;
}

/**
 * Mettre à jour un fournisseur par son nom d'entreprise
 */
async function update(fournisseur: IFournisseur): Promise<IFournisseur | null> {
  if (!fournisseur || !fournisseur.nomEntreprise) {
    throw new Error("Le nom de l'entreprise est obligatoire pour la mise à jour.");
  }
  try {
    // Utilisation de findOneAndUpdate basé sur le nomEntreprise
    const updated = await Fournisseur.findOneAndUpdate(
      { nomEntreprise: fournisseur.nomEntreprise }, 
      { $set: fournisseur }, 
      { new: true, runValidators: true }
    );
    
    if (!updated) {
        throw new Error("Fournisseur non trouvé avec ce nom d'entreprise.");
    }

    return updated;
  } catch (err) {
    console.error(`[Repo][update] Erreur lors de la mise à jour du nom ${fournisseur.nomEntreprise}:`, err);
    // Relance l'erreur spécifique pour le cas non trouvé
    if (err instanceof Error && err.message.includes("Fournisseur non trouvé")) {
        throw err;
    }
    throw new Error(err.message || "Impossible de mettre à jour le fournisseur.");
  }
}

/**
 * Extraire tous les fournisseurs par catégorie
 */
async function getByCategorie(categorie: string): Promise<IFournisseur[]> {
  try {
    const fournisseurs = await Fournisseur.find({ categorie: categorie });
    return fournisseurs;
  } catch (err) {
    console.error(`[Repo][getByCategorie] Erreur avec catégorie ${categorie}:`, err);
    throw new Error("Erreur lors de la récupération des fournisseurs par catégorie.");
  }
}

//**** Export default ****//
export default {
  persists,
  getAll,
  getOne,
  add,
  update,
  getByCategorie,
} as const;