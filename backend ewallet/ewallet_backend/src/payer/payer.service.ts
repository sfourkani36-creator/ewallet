import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import * as path from 'path';
import { readFile, writeFile } from 'fs/promises';

@Injectable()
export class PayerService {
  private readonly dataPath = path.join(process.cwd(), 'src', 'Model', 'data.json');

  async create(body: any) {
    const data = await readFile(this.dataPath, 'utf-8');
    const db = JSON.parse(data);

    const user = db.users.find(u => u.id === body.userId);
    if (!user) {
      throw new NotFoundException('Utilisateur non trouvé');
    }

    const amount = Number(body.amount);

    const sourceCard = user.cards.find(c => c.balence >= amount);
    if (!sourceCard) {
      throw new BadRequestException('Fonds insuffisants pour payer cette facture');
    }

    sourceCard.balence -= amount;

    user.transactions.push({
      id: Date.now(),
      type: '-',
      amount: amount,
      date: new Date().toISOString(),
      name: `Paiement Facture: ${body.factureCode}`
    });

    await writeFile(this.dataPath, JSON.stringify(db, null, 2), 'utf-8');

    return { message: 'Paiement réussi', user };
  }
}