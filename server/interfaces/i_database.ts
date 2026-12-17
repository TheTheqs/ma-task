export interface IRepository<T extends {id: string,startDate: Date, endDate?: Date}> {
    create(item: T): Promise<T>;
    getAll(): Promise<T[]>;
    getBy<K extends keyof T>(propertyName: K, value: T[K]): Promise<T[]>;
    getByDateRange(startDate?: Date, endDate?: Date): Promise<T[]>;
    update(id: string, item: T): Promise<T>;
    delete(id: string): Promise<void>;
}