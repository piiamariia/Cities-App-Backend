import { Module } from '@nestjs/common';
import { CitiesService } from './cities.service';
import { CitiesResolver } from './cities.resolver';
import { MongooseModule } from '@nestjs/mongoose';
import { City, CitySchema } from './schemas/city.schema';

@Module({
  imports: [MongooseModule.forFeature([{name: City.name, schema: CitySchema}])],
  providers: [CitiesService, CitiesResolver]
})

export class CitiesModule {}
