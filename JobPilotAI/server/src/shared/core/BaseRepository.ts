import {
    Document,
    FilterQuery,
    Model,
    UpdateQuery
} from "mongoose";

export abstract class BaseRepository<T extends Document> {

    protected model: Model<T>;

    constructor(model: Model<T>) {
        this.model = model;
    }

    async create(data: Partial<T>): Promise<T> {
        return this.model.create(data);
    }

    async findById(id: string): Promise<T | null> {
        return this.model.findById(id);
    }

    async findOne(filter: FilterQuery<T>): Promise<T | null> {
        return this.model.findOne(filter);
    }

    async find(filter: FilterQuery<T> = {}): Promise<T[]> {
        return this.model.find(filter);
    }

    async updateById(
        id: string,
        data: UpdateQuery<T>
    ): Promise<T | null> {

        return this.model.findByIdAndUpdate(
            id,
            data,
            {
                new: true
            }
        );

    }

    async deleteById(id: string): Promise<T | null> {

        return this.model.findByIdAndDelete(id);

    }

}