import { IRepository } from '../../interfaces/i_database';

export class InMemoryRepository<T extends {id: string,startDate: Date, endDate?: Date}> implements IRepository<T> {
    private items: T[] = [];

    async create(item: T): Promise<T> {
        this.items.push(item);
        return item;
    }

    async getAll(): Promise<T[]> {
        return this.items;
    }

    async getBy<K extends keyof T>(propertyName: K, value: T[K]): Promise<T[]>{
        
        if(Array.isArray(value)){
            return this.items.filter(item => {
                const itemArray = item[propertyName];
                return Array.isArray(itemArray) && itemArray.some(val => value.includes(val));
            });
        }

        return this.items.filter(item => item[propertyName] === value);
    }

    async getByDateRange(startDate?: Date, endDate?: Date): Promise<T[]> {
        return this.items.filter(item =>
            (startDate != undefined ? item['startDate'] >= startDate : true) &&
            (endDate != undefined ? item['endDate'] != undefined && item['endDate'] <= endDate : true)
        );
    }

    async update(id: string, item: T): Promise<T> {
        const model = this.items.find(i => i.id === id);
        if (!model) {
            throw new Error(`Item with id ${id} not found`);
        }

        Object.assign(model, item);
        return model;
    }

    async delete(id: string): Promise<void>{
        this.items = this.items.filter(i => i.id !== id);
    }
}