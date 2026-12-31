import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type LocationDocument = HydratedDocument<Location>;

@Schema()
export class Location {
  @Prop({ required: true })
  name: string;

  @Prop({ required: true })
  description: string;

  @Prop()
  streetAddress?: string;

  @Prop()
  coordinates?: string;

  @Prop({ required: true })
  cityId: string;

  @Prop()
  categoryId?: string;
}

export const LocationSchema = SchemaFactory.createForClass(Location);