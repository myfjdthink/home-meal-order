import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { StoreEntity } from './entities';

function shouldSynchronize(value?: string): boolean {
  return value === undefined ? true : value === 'true';
}

@Module({
  imports: [
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        type: 'postgres',
        url:
          config.get<string>('DATABASE_URL') ??
          'postgresql://home_meal:home_meal_dev_password@localhost:55432/home_meal_order',
        entities: [StoreEntity],
        synchronize: shouldSynchronize(config.get<string>('DB_SYNCHRONIZE')),
        logging: false,
      }),
    }),
    TypeOrmModule.forFeature([StoreEntity]),
  ],
  exports: [TypeOrmModule],
})
export class DatabaseModule {}
