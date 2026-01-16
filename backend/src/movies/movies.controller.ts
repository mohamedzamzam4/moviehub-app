import {
  Controller,
  Get,
  Post,
  Put,
  Patch,
  Delete,
  Body,
  Param,
  Query,
  UseGuards,
  ParseIntPipe,
} from '@nestjs/common';
import { MoviesService } from './movies.service';
import { CreateMovieDto, UpdateMovieDto } from './dto/create-movie.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('api/movies')
@UseGuards(JwtAuthGuard) // Protection JWT sur toutes les routes
export class MoviesController {
  constructor(private readonly moviesService: MoviesService) {}

  @Get()
  async findAll(
    @Query('search') search?: string,
    @Query('genre') genre?: string,
  ) {
    return this.moviesService.findAll(search, genre);
  }

  @Get('favorites')
  async getFavorites() {
    return this.moviesService.getFavorites();
  }

  @Get('genres')
  async getGenres() {
    return this.moviesService.getGenres();
  }

  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number) {
    return this.moviesService.findOne(id);
  }

  @Post()
  async create(@Body() createMovieDto: CreateMovieDto) {
    return this.moviesService.create(createMovieDto);
  }

  @Put(':id')
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateMovieDto: UpdateMovieDto,
  ) {
    return this.moviesService.update(id, updateMovieDto);
  }

  @Patch(':id/favorite')
  async toggleFavorite(@Param('id', ParseIntPipe) id: number) {
    return this.moviesService.toggleFavorite(id);
  }

  @Delete(':id')
  async remove(@Param('id', ParseIntPipe) id: number) {
    await this.moviesService.remove(id);
    return { message: 'Film supprimé avec succès' };
  }
}