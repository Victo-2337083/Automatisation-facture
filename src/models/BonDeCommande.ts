import mongoose, { Schema, model, Types } from 'mongoose';

/******************************************************************************/
/* Types                                    */
/******************************************************************************/

export interface IBonDeCommande {
  _id?: Types.ObjectId;
  numeroBC: number;
  dateBC: Date;
  fournisseurId: Types.ObjectId;
  factureId?: Types.ObjectId;
  utilisateurId: Types.ObjectId;
  statut: string;
  montantTotal: number;
  devise: string;
  articles: {
    description: string;
    quantite: number;
    prixUnitaire: number;
    totalLigne: number;
  }[];
  adresseLivraison: string;
  conditionsPaiement: string;
  notes?: string;
}

/******************************************************************************/
/* Schemas                                   */
/******************************************************************************/

const BonDeCommandeSchema = new Schema<IBonDeCommande>({
  numeroBC: {
    type: Number,
    required: [true, 'Le numéro du bon de commande est requis. Exemple : 2025001'],
    unique: true, 
    min: [1000, 'Le numéro doit être >= 1000. Exemple : 2025001'],
    max: [9999999, 'Le numéro doit être <= 999999. Exemple : 9999999'],
  },
  dateBC: { 
    type: Date, 
    required: [true, 'La date du BC est requise. Exemple : "2025-09-30"'] 
  },
  fournisseurId: {
    type: Schema.Types.ObjectId, ref: 'Fournisseur', required: [true, 'L’ID du fournisseur est obligatoire.'] 
  },
  factureId: {
    type: Schema.Types.ObjectId, ref: 'Facture' 
  },
  utilisateurId: {
    type: Schema.Types.ObjectId, ref: 'Utilisateur', required: [true, 'L’ID utilisateur est obligatoire.'] 
  },
  statut: {
    type: String, 
    enum: { values: ['En cours', 'Livré', 'Annulé', 'Facturé'], message: 'Statut invalide.' }, 
    required: true,
    default: 'En cours', 
  },
  montantTotal: { 
    type: Number, 
    required: [true, 'Le montant total est requis. Exemple : 1500'], 
    min: [0, 'Le montant total doit être >= 0.'] 
  },
  devise: { 
    type: String, 
    required: [true, 'La devise est requise. Exemple : "EUR"'], 
    maxlength: [10, 'La devise max est 10 caractères.'] 
  },
  articles: [
    {
      description: { type: String, required: [true, 'La description est requise. Exemple : "Table de bureau"'], maxlength: [255, 'Max 255 caractères.'] },
      quantite: { type: Number, required: [true, 'La quantité est requise. Exemple : 5'], min: [1, 'La quantité doit être >= 1.'] },
      prixUnitaire: { type: Number, required: [true, 'Le prix unitaire est requis. Exemple : 300'], min: [0, 'Le prix unitaire doit être >= 0.'] },
      totalLigne: { type: Number, required: [true, 'Le total ligne est requis. Exemple : 1500'], min: [0, 'Le total ligne doit être >= 0.'] }, // Sera recalculé
    },
  ],
  adresseLivraison: { 
    type: String, required: [true, 'L’adresse de livraison est requise. Exemple : "123 rue Principale, Victoriaville"'], maxlength: [255, 'Adresse max 255 caractères.'] 
  },
  conditionsPaiement: { 
    type: String, maxlength: [255, 'Conditions max 255 caractères. Exemple : "Paiement à 30 jours"'] 
  },
  notes: {
    type: String, maxlength: [500, 'Notes max 500 caractères. Exemple : "Livraison prévue le 15/10/2025"'] 
  },
}, { collection: 'BonsDeCommande', timestamps: true });


BonDeCommandeSchema.pre('save', function (next) {
  let total = 0;

  this.articles.forEach(article => {
  
    const ligneTotal = article.quantite * article.prixUnitaire;
    
    
    article.totalLigne = ligneTotal;

 
    total += ligneTotal;
  });

 
  this.montantTotal = total;

  next();
});



mongoose.pluralize(null);

export const BonDeCommande = model<IBonDeCommande>('BonsDeCommande', BonDeCommandeSchema);