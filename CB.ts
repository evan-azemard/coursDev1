export class CB {
  numero: string;
  cvc: string;
  expiration: string;

  constructor() {
    this.numero = this.genererNumero();
    this.cvc = this.genererCVC();
    this.expiration = this.genererExpiration();
  }

  private genererNumero(): string {
    // On veut 16 chiffres en 4 groupes (ex: "1234 5678 9012 3456")
    let part1 = Math.floor(1000 + Math.random() * 9000);
    let part2 = Math.floor(1000 + Math.random() * 9000);
    let part3 = Math.floor(1000 + Math.random() * 9000);
    let part4 = Math.floor(1000 + Math.random() * 9000);
    
    return part1 + ' ' + part2 + ' ' + part3 + ' ' + part4;
  }

  private genererCVC(): string {
  
    return Math.floor(100 + Math.random() * 900).toString();
  }

  private genererExpiration(): string {
    const d = new Date();
    const mois = (d.getMonth() + 1).toString().padStart(2, '0');
    const annee = (d.getFullYear() + 5).toString().slice(-2);
    return `${mois}/${annee}`;
  }
}
