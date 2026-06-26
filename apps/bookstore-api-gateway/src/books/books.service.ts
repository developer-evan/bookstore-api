import { Inject, Injectable } from '@nestjs/common';
import { CreateBookDto } from '@app/contracts/books/create-book.dto';
import { UpdateBookDto } from '@app/contracts/books/update-book.dto';
import { ClientProxy } from '@nestjs/microservices';
import { BOOKS_PATTERNS } from '@app/contracts/books/books.pattern';
// import { BookDto } from '@app/contracts/books/book.dto';
import { BookDto as ClientBookDto } from '@app/contracts/books/book.dto';
import { BookDto } from './dto/book.dto';
import { CreateBookDto as ClientCreateBookDto } from '@app/contracts/books/create-book.dto';
import { map } from 'rxjs';
@Injectable()
export class BooksService {
  constructor(
    @Inject('BOOKS_CLIENT') private booksClient: ClientProxy,
  ) { }

  private mapBookDto(bookDto: ClientBookDto): BookDto {
    return {
      id: bookDto.id,
      title: bookDto.title,
    };
  }

  
  create(createBookDto: CreateBookDto) {
    // return this.booksClient.send(BOOKS_PATTERNS.CREATE, createBookDto);
    return this.booksClient.send<ClientBookDto, ClientCreateBookDto>(BOOKS_PATTERNS.CREATE, createBookDto,).pipe(map(this.mapBookDto));
  }

  findAll() {
    return this.booksClient.send(BOOKS_PATTERNS.FIND_ALL, {});
  }

  findOne(id: number) {
    return this.booksClient.send(BOOKS_PATTERNS.FIND_ONE, id);
  }

  update(id: number, updateBookDto: UpdateBookDto) {
    return this.booksClient.send(BOOKS_PATTERNS.UPDATE, { id, updateBookDto });
  }

  remove(id: number) {
    return this.booksClient.send(BOOKS_PATTERNS.REMOVE, id);
  }
}
