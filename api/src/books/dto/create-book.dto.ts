
import {
  IsString,
  IsNotEmpty,
  IsInt,
  IsISBN,
  IsUUID,
  Min,
} from 'class-validator';

export class CreateBookDto {
  @IsString()
  @IsNotEmpty()
  title: string;

  @IsString()
  @IsNotEmpty()
  author: string;

  @IsString()
  @IsISBN()
  isbn: string;

  @IsInt()
  @Min(1)
  totalCopies: number;

  @IsUUID()
  genreId: string;
}
