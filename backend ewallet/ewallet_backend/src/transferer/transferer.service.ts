import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import * as path from 'path';
import { readFile, writeFile } from 'fs/promises';

@Injectable()
export class TransfererService {
  private readonly dataPath = path.join(process.cwd(), 'src', 'Model', 'data.json');

  async create(body: any) {
    const data = await readFile(this.dataPath, 'utf-8');
    const db = JSON.parse(data);

    const sender = db.users.find(u => u.id === body.senderId);
    if (!sender) {
      throw new NotFoundException('Expéditeur non trouvé');
    }

    const receiver = db.users.find(u => 
      u.name === body.receiverName && 
      u.cards.some(c => c.id == body.receiverCardId)
    );

    if (!receiver) {
      throw new NotFoundException('Bénéficiaire introuvable avec ce nom et cet ID de carte');
    }

    const amount = Number(body.amount);

    const sourceCard = sender.cards.find(c => c.balence >= amount);
    if (!sourceCard) {
      throw new BadRequestException('Fonds insuffisants sur vos cartes');
    }

    const destCard = receiver.cards.find(c => c.id == body.receiverCardId);

    sourceCard.balence -= amount;
    destCard.balence += amount;

    sender.transactions.push({
      id: Date.now(),
      type: '-',
      amount: amount,
      date: new Date().toISOString(),
      name: `Virement envoyé à ${receiver.name}`
    });

    receiver.transactions.push({
      id: Date.now() + 1,
      type: '+',
      amount: amount,
      date: new Date().toISOString(),
      name: `Virement reçu de ${sender.name}`
    });

    await writeFile(this.dataPath, JSON.stringify(db, null, 2), 'utf-8');

    return { message: 'Virement réussi', sender };
  }
}