import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity('stores')
export class StoreEntity {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ length: 120 })
  name!: string;

  @Column({ default: 'active', length: 30, type: 'varchar' })
  status!: 'active' | 'inactive';

  @Column({ length: 60, nullable: true, type: 'varchar' })
  contactName!: string | null;

  @Column({ length: 30, nullable: true, type: 'varchar' })
  contactPhone!: string | null;

  @Column({ length: 240, nullable: true, type: 'varchar' })
  address!: string | null;

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;
}
