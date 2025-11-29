"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.INVALID_DATA_ERR = exports.FOURNISSEUR_NOT_FOUND_ERR = void 0;
const FournisseurRepo_1 = __importDefault(require("@src/repos/FournisseurRepo"));
/******************************************************************************/
/* Constants                                                                  */
/******************************************************************************/
exports.FOURNISSEUR_NOT_FOUND_ERR = 'Fournisseur non trouvé';
exports.INVALID_DATA_ERR = 'Les données fournies sont invalides';
/******************************************************************************/
/* Functions                                                                  */
/******************************************************************************/
/**
 * Lire tous les fournisseurs
 */
async function getAll() {
    try {
        const fournisseurs = await FournisseurRepo_1.default.getAll();
        return fournisseurs;
    }
    catch (err) {
        console.error("[Service][getAll] Erreur :", err);
        throw new Error(err.message || "Impossible de récupérer les fournisseurs.");
    }
}
/**
 * Lire un fournisseur par son nom d'entreprise
 */
async function getOne(nomEntreprise) {
    if (!nomEntreprise || nomEntreprise.trim() === "") {
        throw new Error(exports.INVALID_DATA_ERR + " : le nom de l'entreprise est requis");
    }
    try {
        const fournisseur = await FournisseurRepo_1.default.getOne(nomEntreprise);
        if (!fournisseur) {
            throw new Error(exports.FOURNISSEUR_NOT_FOUND_ERR);
        }
        return fournisseur;
    }
    catch (err) {
        if (err.message === exports.FOURNISSEUR_NOT_FOUND_ERR) {
            throw err;
        }
        console.error(`[Service][getOne] Erreur pour le nom ${nomEntreprise}:`, err);
        throw new Error(err.message || "Impossible de récupérer le fournisseur.");
    }
}
/**
 * Ajouter un fournisseur
 */
async function addOne(fournisseur) {
    if (!fournisseur || !fournisseur.nomEntreprise) {
        throw new Error(exports.INVALID_DATA_ERR + " : le nom de l'entreprise est requis");
    }
    try {
        const created = await FournisseurRepo_1.default.add(fournisseur);
        return created;
    }
    catch (err) {
        console.error("[Service][addOne] Erreur :", err);
        throw new Error(err.message || "Impossible d'ajouter le fournisseur.");
    }
}
/**
 * Mettre à jour un fournisseur
 */
async function updateOne(fournisseur) {
    if (!fournisseur || !fournisseur.nomEntreprise) {
        throw new Error(exports.INVALID_DATA_ERR + " : le nom de l'entreprise est requis pour la mise à jour");
    }
    try {
        const updated = await FournisseurRepo_1.default.update(fournisseur);
        if (!updated) {
            // Cette erreur est normalement lancée par le repo, mais on la capture ici pour la cohérence.
            throw new Error(exports.FOURNISSEUR_NOT_FOUND_ERR);
        }
        return updated;
    }
    catch (err) {
        console.error(`[Service][updateOne] Erreur pour le nom ${fournisseur.nomEntreprise}:`, err);
        // Gère les cas spécifiques de non-trouvé ou d'erreur du repo
        if (err.message.includes("Fournisseur non trouvé") || err.message.includes(exports.FOURNISSEUR_NOT_FOUND_ERR)) {
            throw new Error(exports.FOURNISSEUR_NOT_FOUND_ERR);
        }
        throw new Error(err.message || "Impossible de mettre à jour le fournisseur.");
    }
}
/**
 * Extraire tous les fournisseurs par catégorie
 */
async function getByCategorie(categorie) {
    if (!categorie || categorie.trim() === "") {
        throw new Error(exports.INVALID_DATA_ERR + " : la catégorie est requise");
    }
    try {
        const fournisseurs = await FournisseurRepo_1.default.getByCategorie(categorie);
        return fournisseurs;
    }
    catch (err) {
        console.error(`[Service][getByCategorie] Erreur pour la catégorie ${categorie}:`, err);
        throw new Error(err.message || "Impossible de récupérer les fournisseurs pour cette catégorie.");
    }
}
/******************************************************************************/
/* Export default                                                             */
/******************************************************************************/
exports.default = {
    getAll,
    getOne,
    addOne,
    updateOne,
    getByCategorie,
};
