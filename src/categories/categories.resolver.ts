import { Args, ID, Mutation, Query, Resolver } from '@nestjs/graphql';
import { CategoriesService } from './categories.service';
import { CategoryModel } from './models/category.model';
import { CreateCategoryDto } from './dtos/create-category.dto';
import { UpdateCategoryDto } from './dtos/update-category.dto';
import { CategoryDocument } from './schemas/category.schema';

@Resolver(() => CategoryModel)
export class CategoriesResolver {
  constructor(private readonly categoriesService: CategoriesService) {}

  private toCategoryModel(doc: CategoryDocument): CategoryModel {
    return { ...doc.toObject(), id: doc._id.toString() };
  }

  @Query(() => [CategoryModel])
  async getAllCategories(): Promise<CategoryModel[]> {
    const docs = await this.categoriesService.findAll();
    return docs.map((c) => this.toCategoryModel(c));
  }

  @Query(() => CategoryModel)
  async getCategoryById(
    @Args('id', { type: () => ID }) id: string,
  ): Promise<CategoryModel> {
    const doc = await this.categoriesService.findById(id);
    return this.toCategoryModel(doc);
  }

  @Mutation(() => CategoryModel)
  async createCategory(
    @Args('input') input: CreateCategoryDto,
  ): Promise<CategoryModel> {
    const doc = await this.categoriesService.create(input);
    return this.toCategoryModel(doc);
  }

  @Mutation(() => CategoryModel)
  async updateCategory(
    @Args('id', { type: () => ID }) id: string,
    @Args('input') input: UpdateCategoryDto,
  ): Promise<CategoryModel> {
    const doc = await this.categoriesService.update(id, input);
    return this.toCategoryModel(doc);
  }

  @Mutation(() => CategoryModel)
  async deleteCategory(
    @Args('id', { type: () => ID }) id: string,
  ): Promise<CategoryModel> {
    const doc = await this.categoriesService.delete(id);
    return this.toCategoryModel(doc);
  }
}