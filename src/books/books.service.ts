import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Book } from '../models/book.model';

@Injectable()
export class BooksService {
  constructor(
    @InjectModel(Book)
    private bookModel: typeof Book,
  ) {}

  async findAll(): Promise<Book[]> {
    return this.bookModel.findAll();
  }

  async findOne(id: number): Promise<Book | null> {
    return this.bookModel.findByPk(id);
  }

  async findByIsbn(isbn: string): Promise<Book | null> {
    return this.bookModel.findOne({ where: { isbn } });
  }

  async findByAuthor(author: string): Promise<Book[]> {
    return this.bookModel.findAll({ where: { author } });
  }

  async create(bookData: Partial<Book>): Promise<Book> {
    return this.bookModel.create(bookData as any);
  }

  async update(id: number, bookData: Partial<Book>): Promise<[number, Book[]]> {
    return this.bookModel.update(bookData, {
      where: { id },
      returning: true,
    });
  }

  async remove(id: number): Promise<number> {
    return this.bookModel.destroy({ where: { id } });
  }
}
