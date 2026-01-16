import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity('movies')
export class Movie {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ nullable: true })
  title: string;

  @Column({ nullable: true })
  year: number;

  @Column({ nullable: true })
  genre: string;

  @Column('decimal', { precision: 3, scale: 1, nullable: true })
  rating: number;

  @Column({ nullable: true })
  duration: number;

  @Column('text', { nullable: true })
  description: string;

  @Column({ default: '🎬', nullable: true })
  poster: string;

  @Column({ default: false, nullable: true })
  favorite: boolean;
}