import { Args, ID, Mutation, Query, Resolver } from '@nestjs/graphql';
import { CityModel } from './models/city.model';
import { CitiesService } from './cities.service';
import { CreateCityDto } from './dtos/create-city.dto';
import { UpdateCityDto } from './dtos/update-city.dto';
import { CityDocument } from './schemas/city.schema';

@Resolver(() => CityModel)
export class CitiesResolver {
    constructor(private readonly citiesService: CitiesService) {}

    private toCityModel(doc: CityDocument): CityModel {
        return { ...doc.toObject(), id: doc._id.toString() };
    }

    @Query(() => [CityModel])
    async getAllCities(): Promise<CityModel[]> {
        const cityDocuments = await this.citiesService.findAll();
        return cityDocuments.map((c) => this.toCityModel(c));
    }

    @Query(() => CityModel)
    async getCityById(@Args('id', { type: () => ID }) id: string): Promise<CityModel> {
        const city = await this.citiesService.findById(id);
        return this.toCityModel(city);
    }

    @Query(() => [CityModel])
    async getCitiesByCountry(
        @Args('country_code') countryCode: string,
    ): Promise<CityModel[]> {
        const cityDocuments = await this.citiesService.findByCountry(countryCode);
        return cityDocuments.map((c) => this.toCityModel(c));
    }

    @Mutation(() => CityModel)
    async createCity(@Args('input') input: CreateCityDto): Promise<CityModel> {
        const city = await this.citiesService.create(input);
        return this.toCityModel(city);
    }

    @Mutation(() => CityModel)
    async updateCity(
        @Args('id', { type: () => ID }) id: string,
        @Args('input') input: UpdateCityDto,
    ): Promise<CityModel> {
        const city = await this.citiesService.update(id, input);
        return this.toCityModel(city);
    }

    @Mutation(() => CityModel)
    async deleteCity(@Args('id', { type: () => ID }) id: string): Promise<CityModel> {
        const city = await this.citiesService.delete(id);
        return this.toCityModel(city);
    }
}