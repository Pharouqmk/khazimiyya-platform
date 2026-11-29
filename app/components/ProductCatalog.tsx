import { createSupabasePublicClient } from "../../lib/supabase/public";
import type { Product } from "../data/products";
import ProductCard from "./ProductCard";

export default async function ProductCatalog() {
  const supabase = createSupabasePublicClient();

  const { data, error } = await supabase
    .from("products")
    .select("id, name, description, price_ngn, image_url, status")
    .eq("status", "published")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Failed to load products:", error.message);

    return (
      <section
        id="offerings"
        className="bg-[#f0eee4] px-6 py-24 lg:px-10"
      >
        <div className="mx-auto max-w-7xl">
          <h2 className="text-3xl font-semibold text-[#243b2b]">
            Our Products
          </h2>
          <p className="mt-5 text-base text-[#687267]">
            Our product catalogue is temporarily unavailable. Please contact
            Khazimiyya for enquiries.
          </p>
        </div>
      </section>
    );
  }

  const publishedProducts: Product[] = (data ?? []).map((product) => ({
    id: product.id,
    name: product.name,
    description: product.description,
    priceNGN:
      product.price_ngn === null ? null : Number(product.price_ngn),
    image: product.image_url || "/images/products/product-02.jpg",
    status: "published",
  }));

  return (
    <section id="offerings" className="bg-[#f0eee4] px-6 py-24 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#687267]">
            Our Products
          </p>

          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-[#243b2b] md:text-4xl">
            Explore our products
          </h2>

          <p className="mt-5 text-base leading-8 text-[#687267]">
            Discover the products available from Khazimiyya Herbal Medicine.
            Product information will be updated as details are confirmed.
          </p>
        </div>

        <div className="mt-12 flex flex-wrap justify-center gap-8">
          {publishedProducts.length > 0 ? (
            publishedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))
          ) : (
            <p className="text-base text-[#687267]">
              No products are currently available. Please check back soon.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}