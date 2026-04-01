import { BookType } from '../types';
import Image from 'next/image';
import { formatDate } from '../utils';
export default async function BookDetail({ searchParams }: { searchParams: Promise<{ data: string }> }) {
    const { data } = await searchParams;
    const book: BookType = JSON.parse(decodeURIComponent(data));
  
    return (
        <div style={{ padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
            <h1>{book.title}</h1>
            <Image src={book.image} alt={book.title} width={480} height={640} />
            <p>{book.author}</p>
            <p>{book.genre}</p>
            <p>{book.description}</p>
            <p>{book.isbn}</p>
            <p>{formatDate(book.published)}</p>
            <p>{book.publisher}</p>
        </div>
    );
  }
  