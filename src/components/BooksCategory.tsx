import fetchData from "@/lib/fetchDataFromApi";
import Link from "next/link";
import BooksSlider from "./sliders/BooksSlider";

const BooksCategory = async () => {
  try {
    const res = await fetchData.get("/products/books");

    // ✅ Toujours renvoyer un tableau, même si vide
    const books = (res?.data?.products as BooksProduct[]) || [];

    if (!books.length) {
      return (
        <section className="books-category pt-20">
          <div className="container">
            <h1 className="text-2xl md:text-4xl font-semibold mb-6">
              Best Sellers in Books
            </h1>
            <p className="text-muted">Aucun livre trouvé pour le moment.</p>
          </div>
        </section>
      );
    }

    return (
      <section className="books-category pt-20">
        <div className="container">
          <div className="flex justify-between items-center gap-4 flex-wrap mb-6">
            <h1 className="text-2xl md:text-4xl font-semibold">
              Best Sellers in Books
            </h1>
            <Link
              href={"/shops/books"}
              className="hover:underline text-primary"
            >
              View Shop
            </Link>
          </div>

          {/* ✅ books est garanti défini */}
          <BooksSlider books={books} />
        </div>
      </section>
    );
  } catch (error) {
    console.error("Error:", error);
    return <div>Error loading books</div>;
  }
};

export default BooksCategory;
