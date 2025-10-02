import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  ParseIntPipe,
  Query,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiParam,
  ApiQuery,
  ApiBody,
} from '@nestjs/swagger';
import { BooksService } from './books.service';
import { Book } from '../models/book.model';

@ApiTags('books')
@Controller('books')
export class BooksController {
  constructor(private readonly booksService: BooksService) {}

  @Get()
  @ApiOperation({ summary: 'Get all books' })
  @ApiResponse({ status: 200, description: 'Return all books.', type: [Book] })
  async findAll(): Promise<Book[]> {
    return this.booksService.findAll();
  }

  @Get('search')
  @ApiOperation({ summary: 'Search books by author or ISBN' })
  @ApiQuery({
    name: 'author',
    required: false,
    description: 'Author name to search for',
  })
  @ApiQuery({
    name: 'isbn',
    required: false,
    description: 'ISBN to search for',
  })
  @ApiResponse({
    status: 200,
    description: 'Return books matching search criteria.',
    type: [Book],
  })
  async search(
    @Query('author') author?: string,
    @Query('isbn') isbn?: string,
  ): Promise<Book[]> {
    if (isbn) {
      const book = await this.booksService.findByIsbn(isbn);
      return book ? [book] : [];
    }
    if (author) {
      return this.booksService.findByAuthor(author);
    }
    return this.booksService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a book by ID' })
  @ApiParam({ name: 'id', description: 'Book ID' })
  @ApiResponse({ status: 200, description: 'Return the book.', type: Book })
  @ApiResponse({ status: 404, description: 'Book not found.' })
  async findOne(@Param('id', ParseIntPipe) id: number): Promise<Book | null> {
    return this.booksService.findOne(id);
  }

  @Post()
  @ApiOperation({ summary: 'Create a new book' })
  @ApiBody({ type: Book, description: 'Book data' })
  @ApiResponse({
    status: 201,
    description: 'The book has been successfully created.',
    type: Book,
  })
  @ApiResponse({ status: 400, description: 'Bad request.' })
  async create(@Body() bookData: Omit<Book, 'id'>): Promise<Book> {
    return this.booksService.create(bookData);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Update a book' })
  @ApiParam({ name: 'id', description: 'Book ID' })
  @ApiBody({ type: Book, description: 'Updated book data' })
  @ApiResponse({
    status: 200,
    description: 'The book has been successfully updated.',
  })
  @ApiResponse({ status: 404, description: 'Book not found.' })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() bookData: Partial<Book>,
  ): Promise<{ message: string; affectedRows: number }> {
    const [affectedRows] = await this.booksService.update(id, bookData);
    return {
      message: 'Book updated successfully',
      affectedRows,
    };
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a book' })
  @ApiParam({ name: 'id', description: 'Book ID' })
  @ApiResponse({
    status: 200,
    description: 'The book has been successfully deleted.',
  })
  @ApiResponse({ status: 404, description: 'Book not found.' })
  async remove(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<{ message: string; affectedRows: number }> {
    const affectedRows = await this.booksService.remove(id);
    return {
      message: 'Book deleted successfully',
      affectedRows,
    };
  }
}
