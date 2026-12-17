export interface IRepository<T> {
    create(item: T): Promise<T>;
    getAll(): Promise<T[]>;
    getBy<K extends keyof T>(propertyName: K, value: T[K]): Promise<T[]>;
    update(id: string, item: T): Promise<T>;
    delete(id: string): Promise<void>;
}