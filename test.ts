import { Banque } from './banque';
import { Client } from './Client';


const maBanque = new Banque("Evia Bank");
const client = new Client("AZMD", "Evan", "Croix", 59170);

maBanque.ajouterClient(client, 100);

if (client.compte) {
    console.log(`Compte : ${client.compte.numero}`);
    console.log(`Solde : ${client.compte.consulterSolde()}€`);

    client.compte.deposer(500);
    console.log(`Dépôt de 500€ : ${client.compte.consulterSolde()}€`);

    client.compte.retirer(200);
    console.log(`Retrait de 200€ : ${client.compte.consulterSolde()}€`);
}

maBanque.demanderCB(client);

if (client.compte?.cb) {        
    console.log("Carte bancaire reçue !");
    console.log(`Numéro CB : ${client.compte.cb.numero}`);
    console.log(`CVC : ${client.compte.cb.cvc}`);
    console.log(`Expiration : ${client.compte.cb.expiration}`);
}
