import { Compte } from './Compte';

export class Client {
  nom: string;
  prenom: string;
  ville: string;
  salaire: number;
  compte?: Compte;
  constructor(nom: string, prenom: string, ville: string, salaire: number) {
    this.nom = nom;
    this.prenom = prenom;
    this.ville = ville;
    this.salaire = salaire;
  }
}
