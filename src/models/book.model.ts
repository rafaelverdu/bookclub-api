import { Table, Column, Model, DataType, PrimaryKey, AutoIncrement, CreatedAt, UpdatedAt } from 'sequelize-typescript';
import { ApiProperty } from '@nestjs/swagger';

@Table({
  tableName: 'bc_books',
  timestamps: true,
})
export class Book extends Model<Book> {
  @ApiProperty({ description: 'The unique identifier of the book', example: 1 })
  @PrimaryKey
  @AutoIncrement
  @Column(DataType.INTEGER)
  declare id: number;

  @ApiProperty({ description: 'The ISBN of the book', example: '978-0-123456-78-9', required: false })
  @Column({
    type: DataType.STRING(20),
    allowNull: true,
  })
  isbn: string;

  @ApiProperty({ description: 'The title of the book', example: 'The Great Gatsby', required: false })
  @Column({
    type: DataType.STRING(255),
    allowNull: true,
  })
  title: string;

  @ApiProperty({ description: 'The author of the book', example: 'F. Scott Fitzgerald', required: false })
  @Column({
    type: DataType.STRING(255),
    allowNull: true,
  })
  author: string;

  @ApiProperty({ description: 'A description of the book', example: 'A classic American novel...', required: false })
  @Column({
    type: DataType.TEXT,
    allowNull: true,
  })
  description: string;

  @ApiProperty({ description: 'The publisher of the book', example: 'Scribner', required: false })
  @Column({
    type: DataType.STRING(255),
    allowNull: true,
  })
  publisher: string;

  @ApiProperty({ description: 'The date when the book was created', example: '2023-01-01T00:00:00.000Z' })
  @CreatedAt
  @Column(DataType.DATE)
  created_at: Date;

  @ApiProperty({ description: 'The date when the book was last updated', example: '2023-01-01T00:00:00.000Z' })
  @UpdatedAt
  @Column(DataType.DATE)
  updated_at: Date;
}
