import { Injectable } from '@nestjs/common';
import { CreateBookDto } from '@app/contracts/books/create-book.dto';
import { BookDto } from '@app/contracts/books/book.dto';
import { UpdateBookDto } from '@app/contracts/books/update-book.dto';


@Injectable()
export class BooksService {
  private books: BookDto[] = [
    {
      id: 1,
      title: 'The Great Gatsby',
      author: 'F. Scott Fitzgerald',
      rating: 4.5,
    },
    {
      id: 2,
      title: '1984',
      author: 'George Orwell',
      rating: 4.0,
    },
  ];






  create(createBookDto: CreateBookDto) {
    const book = {
      id: this.books.length + 1,
      ...createBookDto,
    };
    this.books.push(book);
    return book;
  }

  findAll() {
    return this.books;
  }

  findOne(id: number) {
    return `This action returns a #${id} book`;
  }

  update(id: number, updateBookDto: UpdateBookDto) {
    return `This action updates a #${id} book`;
  }

  remove(id: number) {
    return `This action removes a #${id} book`;
  }
}
