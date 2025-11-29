import mongoose, { Schema, model, Types } from 'mongoose';

/******************************************************************************/
/*                                  Types                  */
/******************************************************************************/

export interface IFournisseur {
  _id?: Types.ObjectId; 
  nomEntreprise: string;
  adresse: string;
  ville: string;
  pays: string;
  codePostal: string;
  telephone: string;
  email: string;
  contactPrincipal: {
    nom: string;
    prenom: string;
    email: string;
    telephone: string;
  };
  iban?: string;
  swift?: string;
  categorie?: string;
  notes?: string;
}

/******************************************************************************/
/* Schemas                                           */
/******************************************************************************/
const FournisseurSchema = new Schema<IFournisseur>({
  nomEntreprise: { 
    type: String, 
    required: [true, 'Le nom de l’entreprise est obligatoire. Exemple : "Techno Inc."'], 
    unique: true, 
    maxlength: [150, 'Nom max 150 caractères.'] 
  },
  adresse: { type: String, required: [true, 'L’adresse est obligatoire. Exemple : "456 avenue du Marché"'], maxlength: [255, 'Adresse max 255 caractères.'] },
  ville: { type: String, required: [true, 'La ville est obligatoire. Exemple : "Paris"'], maxlength: [100, 'Ville max 100 caractères.'] },
  pays: { type: String, required: [true, 'Le pays est obligatoire. Exemple : "France"'], maxlength: [100, 'Pays max 100 caractères.'] },
  codePostal: { type: String, required: [true, 'Le code postal est obligatoire. Exemple : "75001"'], maxlength: [20, 'Code postal max 20 caractères.'] },
  telephone: { type: String, required: [true, 'Le téléphone est obligatoire. Exemple : "+33 612345678"'], maxlength: [20, 'Téléphone max 20 caractères.'] },
  email: { type: String, required: [true, 'L’email est obligatoire. Exemple : "contact@techno.com"'], match: [/.+\@.+\..+/, 'Email invalide. Exemple : contact@techno.com'] },
  contactPrincipal: {
    nom: { type: String, required: [true, 'Le nom du contact est obligatoire. Exemple : "Durand"'], maxlength: [100, 'Nom max 100 caractères.'] },
    prenom: { type: String, required: [true, 'Le prénom du contact est obligatoire. Exemple : "Paul"'], maxlength: [100, 'Prénom max 100 caractères.'] },
    email: { type: String, required: [true, 'L’email du contact est obligatoire. Exemple : "paul.durand@techno.com"'], match: [/.+\@.+\..+/, 'Email invalide.'] },
    telephone: { type: String, required: [true, 'Le téléphone du contact est obligatoire. Exemple : "+33 645678901"'], maxlength: [20, 'Téléphone max 20 caractères.'] },
  },
  iban: { type: String, maxlength: [34, 'IBAN max 34 caractères. Exemple : "FR7630004000031234567890143"'] },
  swift: { type: String, maxlength: [11, 'SWIFT max 11 caractères. Exemple : "BNPAFRPP"'] },
  categorie: { type: String, maxlength: [50, 'Catégorie max 50 caractères. Exemple : "Fournisseur local"'] },
  notes: { type: String, maxlength: [500, 'Notes max 500 caractères. Exemple : "Fournisseur privilégié depuis 2018"'] },
}, { collection: 'Fournisseurs', timestamps: true });

// Désactiver la pluralisation automatique
mongoose.pluralize(null);

export const Fournisseur = model<IFournisseur>('Fournisseurs', FournisseurSchema);