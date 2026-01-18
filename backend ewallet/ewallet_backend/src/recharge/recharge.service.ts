import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import * as path from 'path';
import { readFile, writeFile } from 'fs/promises';

@Injectable()
export class RechargeService {
  private readonly dataPath = path.join(process.cwd(), 'src', 'Model', 'data.json');

  async create(body: any) {
    const data = await readFile(this.dataPath, 'utf-8');
    const db = JSON.parse(data);

    const user = db.users.find(u => u.id === body.userId);
    if (!user) {
      throw new NotFoundException('Utilisateur non trouvé');
    }

    const sourceCard = user.cards.find(c => c.id == body.sourceCardId);
    const destCard = user.cards.find(c => c.id == body.destinationCardId);

    if (!sourceCard || !destCard) {
      throw new NotFoundException('Une ou plusieurs cartes sont introuvables');
    }

    const amount = Number(body.amount);

    if (sourceCard.balence < amount) {
      throw new BadRequestException('Fonds insuffisants sur la carte source');
    }

    sourceCard.balence -= amount;
    destCard.balence += amount;

    user.transactions.push({
      id: Date.now(),
      type: 'transfer-internal',
      amount: amount,
      date: new Date().toISOString(),
      name: `Recharge de la carte ${sourceCard.number} vers ${destCard.number}`
    });

    await writeFile(this.dataPath, JSON.stringify(db, null, 2), 'utf-8');

    return { message: 'Recharge réussie', user };
  }
}