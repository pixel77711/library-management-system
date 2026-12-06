import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class BorrowRequestsService {
  constructor(private prisma: PrismaService) {}

  async create(userId: number, bookId: number) {
    // 1. Find the requested book
    const book = await this.prisma.book.findUnique({
      where: { id: bookId },
    });

    // 2. Check that the book exists
    if (!book) {
      throw new NotFoundException('Book not found');
    }

    // 3. Create the borrow request
    return this.prisma.borrowRequest.create({
      data: {
        userId,
        bookId,
        bookTitle: book.title,
        bookAuthor: book.author,
      },
    });
  }
}