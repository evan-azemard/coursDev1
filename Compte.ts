import { CB } from './CB';

export class Compte {
  numero: string;
  solde: number;
  cb?: CB;
  constructor(depot: number = 0) {
    this.numero = Math.floor(1000000 + Math.random() * 9000000).toString();
    this.solde = depot;
  }
  deposer(montant: number) { this.solde += montant; }
  retirer(montant: number) { if (this.solde >= montant) this.solde -= montant; }
  consulterSolde() { return this.solde; }
}
