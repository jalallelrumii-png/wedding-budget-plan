import Dexie, { Table } from 'dexie';

export interface BudgetItem {
  id?: number;
  category: string;
  name: string;
  estimated: number;
  actual: number;
  status: 'DP' | 'Lunas' | 'Belum';
  priority: 'Must-have' | 'Nice-to-have';
}

export class MyDatabase extends Dexie {
  budgetItems!: Table<BudgetItem>;

  constructor() {
    super('WeddingDB');
    this.version(1).stores({
      budgetItems: '++id, category, priority'
    });
  }
}

export const db = new MyDatabase();