import { Entity, PrimaryGeneratedColumn, Column, Index } from 'typeorm';

@Entity('addresses')
export class Address {
  @PrimaryGeneratedColumn()
  id!: number;

  @Index()
  @Column({ length: 20 })
  houseNumber!: string;

  @Index()
  @Column({ length: 150 })
  streetName!: string;

  @Column({ length: 50, nullable: true })
  streetSuffix?: string;

  @Column({ length: 100 })
  city!: string;

  @Column({ length: 2 })
  state!: string;

  @Index()
  @Column({ length: 10, nullable: true })
  zipCode?: string;

  @Column({ type: 'text' })
  fullAddress!: string;

  @Column({ length: 150, nullable: true })
  shortAddress?: string;

  @Index()
  @Column({ type: 'text' })
  normalizedAddress!: string;
}