/**
 * BACKEND - Base Repository Interface
 * All repositories extend this for consistent API
 */

export interface BaseRepository<T> {
  findAll(): Promise<T[]>;
  findById(id: string): Promise<T | null>;
  create(data: Partial<T>): Promise<T>;
  update(id: string, data: Partial<T>): Promise<T | null>;
  delete(id: string): Promise<boolean>;
}

/**
 * In-Memory Store
 * Simple memory storage when DB is disabled
 */
export class InMemoryStore<T extends { id: string }> implements BaseRepository<T> {
  protected data: Map<string, T>;

  constructor(initialData: T[] = []) {
    this.data = new Map(initialData.map(item => [item.id, item]));
  }

  async findAll(): Promise<T[]> {
    return Array.from(this.data.values());
  }

  async findById(id: string): Promise<T | null> {
    return this.data.get(id) || null;
  }

  async create(data: Partial<T>): Promise<T> {
    const id = data.id as string || this.generateId();
    const item = { ...data, id } as T;
    this.data.set(id, item);
    return item;
  }

  async update(id: string, data: Partial<T>): Promise<T | null> {
    const existing = this.data.get(id);
    if (!existing) return null;
    
    const updated = { ...existing, ...data } as T;
    this.data.set(id, updated);
    return updated;
  }

  async delete(id: string): Promise<boolean> {
    return this.data.delete(id);
  }

  protected generateId(): string {
    return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  }

  // Helper methods
  async findBy(predicate: (item: T) => boolean): Promise<T[]> {
    const all = await this.findAll();
    return all.filter(predicate);
  }

  async findOneBy(predicate: (item: T) => boolean): Promise<T | null> {
    const all = await this.findAll();
    return all.find(predicate) || null;
  }

  async count(): Promise<number> {
    return this.data.size;
  }

  async clear(): Promise<void> {
    this.data.clear();
  }
}

/**
 * PostgreSQL Repository Base
 * TODO: Implement when DB_ENABLED = true
 * 
 * To implement:
 * 1. npm install pg @types/pg
 * 2. Create pool in this file
 * 3. Implement methods using pool.query()
 */
export class PostgreSQLRepository<T> implements BaseRepository<T> {
  constructor(protected tableName: string) {}

  async findAll(): Promise<T[]> {
    // TODO: Implement PostgreSQL query
    // const result = await pool.query(`SELECT * FROM ${this.tableName}`);
    // return result.rows;
    throw new Error('PostgreSQL not connected. Set DB_ENABLED=true');
  }

  async findById(id: string): Promise<T | null> {
    // TODO: Implement PostgreSQL query
    // const result = await pool.query(`SELECT * FROM ${this.tableName} WHERE id = $1`, [id]);
    // return result.rows[0] || null;
    throw new Error('PostgreSQL not connected. Set DB_ENABLED=true');
  }

  async create(data: Partial<T>): Promise<T> {
    // TODO: Implement PostgreSQL insert
    throw new Error('PostgreSQL not connected. Set DB_ENABLED=true');
  }

  async update(id: string, data: Partial<T>): Promise<T | null> {
    // TODO: Implement PostgreSQL update
    throw new Error('PostgreSQL not connected. Set DB_ENABLED=true');
  }

  async delete(id: string): Promise<boolean> {
    // TODO: Implement PostgreSQL delete
    throw new Error('PostgreSQL not connected. Set DB_ENABLED=true');
  }
}
