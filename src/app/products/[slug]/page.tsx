import RelatedProducts from "@/components/RelatedProducts";
import ProductLoader from "@/components/loader/ProductLoader";
import { Metadata, ResolvingMetadata } from "next";
import { Suspense } from "react";
import SingleProductClient from "@/components/SingleProduct";
import axios from "axios";
import { cookies } from "next/headers"; 

type SingleProductPageProps = {
  params: {
    slug: string;
  };
};

async function fetchServerData(slug: string) {
  const cookieStore = cookies();
  const token = cookieStore.get("token")?.value;

  const res = await axios.get(
    `${process.env.NEXT_PUBLIC_API_URL}/api/products/${slug}`,
    {
      headers: token ? { Authorization: `Bearer ${token}` } : {},
    }
  );

  return res;
}

export async function generateMetadata(
  { params }: SingleProductPageProps,
  parent: ResolvingMetadata
): Promise<Metadata> {
  const slug = params.slug;
  const res = await fetchServerData(slug);
  const product: SingleProductType | null = res.data || null;

  return {
    title: product ? product.title : "Product Not Found",
    description: product?.description,
  };
}

const SingleProductPage = async ({ params: { slug } }: SingleProductPageProps) => {
  const res = await fetchServerData(slug);
  const product: SingleProductType | null = res.data || null;

  return (
    <section className="single-product-page bg-secondary dark:bg-background">
      {product && <SingleProductClient product={product} />}
      {!product && (
        <div className="h-screen w-full flex justify-center items-center text-3xl font-semibold text-center">
          Product Not Found
        </div>
      )}

      <Suspense fallback={<div className="container"><ProductLoader /></div>}>
        <div className="bg-accent pb-20 pt-10">
          <div className="container">
            <h1 className="mb-7 text-3xl font-semibold">You May Also Like</h1>
            <div className="grid-layout">
              {product &&
                product.categories.map((item) => (
                  <RelatedProducts
                    shop_category={product.shop_category}
                    category={item}
                    key={item}
                  />
                ))}
            </div>
          </div>
        </div>
      </Suspense>
    </section>
  );
};

export default SingleProductPage;
