import { Injectable, NotFoundException } from '@nestjs/common';
import { Model } from 'mongoose';
import { City, CityDocument } from './schemas/city.schema';
import { InjectModel } from '@nestjs/mongoose';
import { CreateCityDto } from './dtos/create-city.dto';
import { UpdateCityDto } from './dtos/update-city.dto';

import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class CitiesService {
    constructor(@InjectModel(City.name) private cityModel: Model<CityDocument>) {}

    async findAll(): Promise<CityDocument[]> {
        return this.cityModel.find().exec();
    }

    async findById(id: string): Promise<CityDocument> {
        const city = await this.cityModel.findById(id).exec();
        if (!city) {
            throw new NotFoundException(`City with id ${id} not found`);
        }
        return city;
    }

    async findByCountry(countryCode: string): Promise<CityDocument[]> {
        return this.cityModel.find({ country_code: countryCode }).exec();
    }

    async create(input: CreateCityDto): Promise<CityDocument> {
        const city = new this.cityModel(input);
        return await city.save();
    }

    async update(id: string, input: UpdateCityDto): Promise<CityDocument> {
        const updatedCity = await this.cityModel
            .findByIdAndUpdate(id, input, { new: true })
            .exec();
        if (!updatedCity) {
            throw new NotFoundException(`City with id ${id} not found`);
        }
        return updatedCity;
    }

    async delete(id: string): Promise<CityDocument> {
        const deletedCity = await this.cityModel.findByIdAndDelete(id).exec();
        if (!deletedCity) {
            throw new NotFoundException(`City with id ${id} not found`);
        }
        return deletedCity;
    }
}