import { useRouter } from "next/router";
import { ReactNode } from "react";
import SearchableLayout from "@/components/searchable-layout";
import books from "@/mock/books.json";
import BookItem from "@/components/book-item";

export default function Page() {
  const router = useRouter();
  const q = router.query.q;
  const keyword = (typeof q === "string" ? q : "").trim().toLowerCase();
  const filteredBooks = books.filter(book =>
    `${book.title} ${book.subTitle} ${book.author}`.toLowerCase().includes(keyword)
  );

  return (
    <div>
      {filteredBooks.map(book => (
        <BookItem key={book.id} {...book} />
      ))}
      {filteredBooks.length === 0 && <p>검색 결과가 없습니다.</p>}
    </div>
  );
}

Page.getLayout = (page: ReactNode) => {
  return <SearchableLayout>{page}</SearchableLayout>;
};
