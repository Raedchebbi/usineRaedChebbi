import {
  Entity,
  ObjectIdColumn,
  ObjectId,
  Column,
  BeforeInsert,
  AfterLoad,
} from 'typeorm';

@Entity('usineraedchebbi')
export class Usine {
  @ObjectIdColumn()
  id: ObjectId;

  @Column()
  nom: string;

  @Column()
  dateconstruction: Date;

  @Column({ default: true })
  statut: boolean;

  @Column()
  nbremployee: number;

  // ✅ Validation : date > aujourd’hui
  @BeforeInsert()
  validateDateConstruction() {
    const today = new Date();
    if (this.dateconstruction <= today) {
      throw new Error(
        'La date de construction doit être supérieure à aujourd’hui',
      );
    }
  }

  // 🔵 Hook avant insertion
  @BeforeInsert()
  logBeforeInsert() {
    console.log('🔵 Nouvelle usine en cours de création :', this.nom);
  }

  // 🟢 Hook après chargement
  @AfterLoad()
  logAfterLoad() {
    console.log('🟢 Usine récupérée :', this.nom);
  }
}
