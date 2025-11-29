import { Router } from 'express';
import Paths from '@src/common/constants/Paths';
import JetonRoutes from './JetonRoutes';

// Importez les gestionnaires de routes pour chaque entité
import FactureRoutes from './FactureRoutes';
import BonsDeCommandeRoutes from './BonDeCommandeRoute'; 
import FournisseurRoutes from './FournisseurRoute';
import UtilisateurRoutes from './UtilisateursRoute';

const apiRouter = Router();


// Init token router
const tokenRouter = Router();


// Generate Token
tokenRouter.post(Paths.GenerateToken.Get, JetonRoutes.generateToken);
apiRouter.use(Paths.GenerateToken.Base, tokenRouter);


// ROUTEUR FACTURES ---
const factureRouter = Router();

factureRouter.get(Paths.Factures.Get, FactureRoutes.getAll);
factureRouter.get(Paths.Factures.GetByNumber, FactureRoutes.getOne);
factureRouter.post(Paths.Factures.Add, FactureRoutes.add);
factureRouter.put(Paths.Factures.Update, FactureRoutes.update);
// Route spécifique : Recherche par service (article)
factureRouter.get(Paths.Services.GetByService, FactureRoutes.getByService); 
// Montage de la sous-route 'factures'
apiRouter.use(Paths.Factures.Base, factureRouter);


const serviceRouter = Router();
serviceRouter.get(Paths.Services.GetByService, FactureRoutes.getByService);
apiRouter.use(Paths.Services.Base, serviceRouter);


const bcRouter = Router();
// CRUD et spécifique
bcRouter.get(Paths.BonsDeCommande.Get, BonsDeCommandeRoutes.getAll);
bcRouter.get(Paths.BonsDeCommande.GetByNumber, BonsDeCommandeRoutes.getOne);
bcRouter.post(Paths.BonsDeCommande.Add, BonsDeCommandeRoutes.add);
bcRouter.put(Paths.BonsDeCommande.Update, BonsDeCommandeRoutes.update);
bcRouter.get(Paths.BonsDeCommande.GetByStatut, BonsDeCommandeRoutes.getByStatut);
// Montage de la sous-route 'bonsdecommande'
apiRouter.use(Paths.BonsDeCommande.Base, bcRouter);


//  ROUTEUR FOURNISSEURS ---
const fournisseurRouter = Router();
// CRUD
fournisseurRouter.get(Paths.Fournisseurs.Get, FournisseurRoutes.getAll);
fournisseurRouter.get(Paths.Fournisseurs.GetByName, FournisseurRoutes.getOne);
fournisseurRouter.post(Paths.Fournisseurs.Add, FournisseurRoutes.add);
fournisseurRouter.put(Paths.Fournisseurs.Update, FournisseurRoutes.update);
fournisseurRouter.get(Paths.Fournisseurs.GetByCategorie, FournisseurRoutes.getByCategorie);
// Montage de la sous-route 'fournisseurs'
apiRouter.use(Paths.Fournisseurs.Base, fournisseurRouter);


//  ROUTEUR UTILISATEURS ---
const utilisateurRouter = Router();
//  CRUD 

utilisateurRouter.get(Paths.Utilisateurs.Get, UtilisateurRoutes.getAll);
utilisateurRouter.get(Paths.Utilisateurs.GetByEmail, UtilisateurRoutes.getOne);
utilisateurRouter.post(Paths.Utilisateurs.Add, UtilisateurRoutes.add);
utilisateurRouter.put(Paths.Utilisateurs.Update, UtilisateurRoutes.update);
utilisateurRouter.get(Paths.Utilisateurs.GetByRole, UtilisateurRoutes.getByRole);
// Montage de la sous-route 'utilisateurs'
apiRouter.use(Paths.Utilisateurs.Base, utilisateurRouter);


export default apiRouter;