import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Location, LocationDocument } from './schemas/location.schema';
import { CreateLocationDto } from './dtos/create-location.dto';
import { UpdateLocationDto } from './dtos/update-location.dto';

@Injectable()
export class LocationsService {
  constructor(
    @InjectModel(Location.name) private locationModel: Model<LocationDocument>,
  ) {}

  async findAll(): Promise<LocationDocument[]> {
    return this.locationModel.find().exec();
  }

  async findById(id: string): Promise<LocationDocument> {
    const location = await this.locationModel.findById(id).exec();
    if (!location) {
      throw new NotFoundException(`Location with id ${id} not found`);
    }
    return location;
  }

  async findByCityId(cityId: string): Promise<LocationDocument[]> {
    return this.locationModel.find({ cityId }).exec();
  }

  async create(input: CreateLocationDto): Promise<LocationDocument> {
    const location = new this.locationModel(input);
    return await location.save();
  }

  async update(id: string, input: UpdateLocationDto): Promise<LocationDocument> {
    const updatedLocation = await this.locationModel
      .findByIdAndUpdate(id, input, { new: true })
      .exec();
    if (!updatedLocation) {
      throw new NotFoundException(`Location with id ${id} not found`);
    }
    return updatedLocation;
  }

  async delete(id: string): Promise<LocationDocument> {
    const deletedLocation = await this.locationModel
      .findByIdAndDelete(id)
      .exec();
    if (!deletedLocation) {
      throw new NotFoundException(`Location with id ${id} not found`);
    }
    return deletedLocation;
  }
}
