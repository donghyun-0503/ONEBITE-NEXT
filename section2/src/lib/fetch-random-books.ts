import { BookData } from "@/types";

export default async function fetchRandomBooks(): Promise<BookData[]> {
  const url = `${process.env.NEXT_PUBLIC_BOOK_API_URL}/book/random`;

  try {
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(response.statusText);
    }

    return await response.json();
  } catch (err) {
    console.error(err);
    return [];
  }
}
