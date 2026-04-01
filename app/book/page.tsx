import Link from 'next/link';
import { BookType } from './types';
import { formatDate } from './utils';
export default async function Book() {
    const res = await fetch('https://fakerapi.it/api/v1/books');
    const json = await res.json();
    const books: BookType[] = json.data;

    return(
        <table style={{ borderCollapse: 'separate', borderSpacing: '16px 8px' }}>
            <thead>
                <tr>
                    <th>Title</th>
                    <th>Author</th>
                    <th>Genre</th>
                    <th>Description</th>
                    <th>ISBN</th>
                    <th>Published Date(DD/MM/YYYY)</th>
                    <th>Publisher</th>
                </tr>
            </thead>
            <tbody>
                {books.map((book: BookType) => (
                    <tr key={book.id}>
                        <td>
                            <Link style={{ color: 'blue', textDecoration: 'underline' }} href={`/book/${book.id}?data=${encodeURIComponent(JSON.stringify(book))}`}>{book.title}</Link>
                        </td>
                        <td>{book.author}</td>
                        <td>{book.genre}</td>
                        <td>{book.description}</td>
                        <td>{book.isbn}</td>
                        <td>{formatDate(book.published)}</td>
                        <td>{book.publisher}</td>
                    </tr>
                ))}
            </tbody>
        </table>
    )
}

