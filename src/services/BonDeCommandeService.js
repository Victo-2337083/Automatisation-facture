"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.INVALID_DATA_ERR = exports.BC_NOT_FOUND_ERR = void 0;
const BonDeCommandeRepo_1 = __importDefault(require("@src/repos/BonDeCommandeRepo"));
/******************************************************************************/
/* Constants                                                                  */
/******************************************************************************/
exports.BC_NOT_FOUND_ERR = 'Bon de commande non trouvé';
exports.INVALID_DATA_ERR = 'Les données fournies sont invalides';
const MAX_BC_NUMBER = 999999;
/******************************************************************************/
/* Functions                                                                  */
/******************************************************************************/
/**
 * Lire tous les bons de commande
 */
async function getAll() {
    try {
        const bons = await BonDeCommandeRepo_1.default.getAll();
        return bons;
    }
    catch (err) {
        console.error("[Service][getAll] Erreur :", err);
        throw new Error(err.message || "Impossible de récupérer les bons de commande.");
    }
}
/**
 * Lire un bon de commande par son numéro
 */
async function getOne(numero) {
    const MAX_BC_NUMBER = 9999999;
    if (numero < 1000 || numero > MAX_BC_NUMBER) {
        throw new Error(`Les données fournies sont invalides : le numéro de BC doit être entre 1000 et ${MAX_BC_NUMBER}`);
    }
    try {
        const bon = await BonDeCommandeRepo_1.default.getOne(numero);
        if (!bon) {
            throw new Error(exports.BC_NOT_FOUND_ERR);
        }
        return bon;
    }
    catch (err) {
        if (err.message === exports.BC_NOT_FOUND_ERR) {
            throw err;
        }
        console.error(`[Service][getOne] Erreur pour le numéro ${numero}:`, err);
        throw new Error(err.message || "Impossible de récupérer le bon de commande.");
    }
}
/**
 * Ajouter un bon de commande
 */
async function addOne(bon) {
    if (!bon || !bon.numeroBC || !bon.articles || bon.articles.length === 0) {
        throw new Error(exports.INVALID_DATA_ERR + " : le numéro de BC et les articles sont requis");
    }
    try {
        const created = await BonDeCommandeRepo_1.default.add(bon);
        return created;
    }
    catch (err) {
        console.error("[Service][addOne] Erreur :", err);
        throw new Error(err.message || "Impossible d'ajouter le bon de commande.");
    }
}
/**
 * Mettre à jour un bon de commande
 */
async function updateOne(bon) {
    if (!bon || !bon.numeroBC) {
        throw new Error(exports.INVALID_DATA_ERR + " : le numéro du bon de commande est requis pour la mise à jour");
    }
    try {
        // Optionnel: Calculer le montantTotal dans le service avant de l'envoyer au repo 
        // pour garantir l'intégrité même avec findOneAndUpdate.
        let total = 0;
        bon.articles.forEach(article => {
            article.totalLigne = article.quantite * article.prixUnitaire;
            total += article.totalLigne;
        });
        bon.montantTotal = total;
        // Fin du recalcul optionnel
        const updated = await BonDeCommandeRepo_1.default.update(bon);
        if (!updated) {
            throw new Error(exports.BC_NOT_FOUND_ERR);
        }
        return updated;
    }
    catch (err) {
        console.error(`[Service][updateOne] Erreur pour le numéro ${bon.numeroBC}:`, err);
        // Gérer les cas spécifiques de non-trouvé ou d'erreur du repo
        if (err.message.includes("Bon de commande non trouvé")) {
            throw new Error(exports.BC_NOT_FOUND_ERR);
        }
        throw new Error(err.message || "Impossible de mettre à jour le bon de commande.");
    }
}
/**
 * Extraire tous les bons de commande par statut
 */
async function getByStatut(statut) {
    if (!statut || statut.trim() === "") {
        throw new Error(exports.INVALID_DATA_ERR + " : le statut est requis");
    }
    try {
        const bons = await BonDeCommandeRepo_1.default.getByStatut(statut);
        return bons;
    }
    catch (err) {
        console.error(`[Service][getByStatut] Erreur pour le statut ${statut}:`, err);
        throw new Error(err.message || "Impossible de récupérer les bons de commande pour ce statut.");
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
    getByStatut,
};
