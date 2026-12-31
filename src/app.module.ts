import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { GraphQLModule } from '@nestjs/graphql';
import { ApolloDriver, ApolloDriverConfig } from '@nestjs/apollo';
import { join } from 'path';
import { CitiesModule } from './cities/cities.module';
import { LocationsModule } from './locations/locations.module';
import { CategoriesModule } from './categories/categories.module';
import { MongooseModule } from '@nestjs/mongoose';

console.log(`Mongoose is ${process.env.MONGO_URI}`);


@Module({
  imports: [
    GraphQLModule.forRoot<ApolloDriverConfig>({
    driver: ApolloDriver,
    autoSchemaFile: join(process.cwd(), 'src/schema.gql')
  }),
    CitiesModule,
    LocationsModule,
    CategoriesModule,
    // ToDo: refactor: remove const uri
    MongooseModule.forRoot(process.env.MONGO_URI ?? 'mongodb://admin:Koodaus1@localhost:27017/cities-app-db?authSource=admin')
 ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
