import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Like } from 'typeorm';
import { Movie } from './movie.entity';
import { CreateMovieDto, UpdateMovieDto } from './dto/create-movie.dto';

@Injectable()
export class MoviesService {
  constructor(
    @InjectRepository(Movie)
    private moviesRepository: Repository<Movie>,
  ) {}

  async findAll(search?: string, genre?: string): Promise<Movie[]> {
    const query = this.moviesRepository.createQueryBuilder('movie');

    if (search) {
      query.where('movie.title ILIKE :search OR movie.genre ILIKE :search', {
        search: `%${search}%`,
      });
    }

    if (genre && genre !== 'all') {
      query.andWhere('movie.genre = :genre', { genre });
    }

    return query.orderBy('movie.id', 'DESC').getMany();
  }

  async findOne(id: number): Promise<Movie> {
    const movie = await this.moviesRepository.findOne({ where: { id } });
    if (!movie) {
      throw new NotFoundException(`Film avec l'ID ${id} introuvable`);
    }
    return movie;
  }

  async create(createMovieDto: CreateMovieDto): Promise<Movie> {
    const movie = this.moviesRepository.create(createMovieDto);
    return this.moviesRepository.save(movie);
  }

  async update(id: number, updateMovieDto: UpdateMovieDto): Promise<Movie> {
    const movie = await this.findOne(id);
    Object.assign(movie, updateMovieDto);
    return this.moviesRepository.save(movie);
  }

  async toggleFavorite(id: number): Promise<Movie> {
    const movie = await this.findOne(id);
    movie.favorite = !movie.favorite;
    return this.moviesRepository.save(movie);
  }

  async remove(id: number): Promise<void> {
    const result = await this.moviesRepository.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException(`Film avec l'ID ${id} introuvable`);
    }
  }

  async getFavorites(): Promise<Movie[]> {
    return this.moviesRepository.find({ where: { favorite: true } });
  }

  async getGenres(): Promise<string[]> {
    const movies = await this.moviesRepository.find();
    const genres = [...new Set(movies.map(m => m.genre))];
    return genres.sort();
  }
}