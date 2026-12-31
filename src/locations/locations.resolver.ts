import { Args, ID, Mutation, Query, Resolver } from '@nestjs/graphql';
import { LocationsService } from './locations.service';
import { LocationModel } from './models/location.model';
import { CreateLocationDto } from './dtos/create-location.dto';
import { UpdateLocationDto } from './dtos/update-location.dto';
import { LocationDocument } from './schemas/location.schema';

@Resolver(() => LocationModel)
export class LocationsResolver {
  constructor(private readonly locationsService: LocationsService) {}

  private toLocationModel(doc: LocationDocument): LocationModel {
    return { ...doc.toObject(), id: doc._id.toString() };
  }

  @Query(() => [LocationModel])
  async getAllLocations(): Promise<LocationModel[]> {
    const docs = await this.locationsService.findAll();
    return docs.map((l) => this.toLocationModel(l));
  }

  @Query(() => LocationModel)
  async getLocationById(
    @Args('id', { type: () => ID }) id: string,
  ): Promise<LocationModel> {
    const doc = await this.locationsService.findById(id);
    return this.toLocationModel(doc);
  }

  @Query(() => [LocationModel])
  async getLocationsByCity(
    @Args('cityId') cityId: string,
  ): Promise<LocationModel[]> {
    const docs = await this.locationsService.findByCityId(cityId);
    return docs.map((l) => this.toLocationModel(l));
  }

  @Mutation(() => LocationModel)
  async createLocation(
    @Args('input') input: CreateLocationDto,
  ): Promise<LocationModel> {
    const doc = await this.locationsService.create(input);
    return this.toLocationModel(doc);
  }

  @Mutation(() => LocationModel)
  async updateLocation(
    @Args('id', { type: () => ID }) id: string,
    @Args('input') input: UpdateLocationDto,
  ): Promise<LocationModel> {
    const doc = await this.locationsService.update(id, input);
    return this.toLocationModel(doc);
  }

  @Mutation(() => LocationModel)
  async deleteLocation(
    @Args('id', { type: () => ID }) id: string,
  ): Promise<LocationModel> {
    const doc = await this.locationsService.delete(id);
    return this.toLocationModel(doc);
  }
}