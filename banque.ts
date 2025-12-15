import { Client } from './Client';
import { Compte } from './Compte';
import { CB } from './CB';

export class Banque {
  nom: string;
  clients: Client[] = [];
  constructor(nom: string) { this.nom = nom; }
  ajouterClient(client: Client, depot: number = 0) {
    client.compte = new Compte(depot);
    this.clients.push(client);
  }
  demanderCB(client: Client) {
    if (client.compte) client.compte.cb = new CB();
  }
}
