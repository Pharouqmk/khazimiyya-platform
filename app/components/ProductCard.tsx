
import Image from "next/image";
import type { Product } from "../data/products";

type ProductCardProps = {
  product: Product;
};

export default function ProductCard({ product }: ProductCardProps) {
  const message = `Hello Khazimiyya, I am interested in ${product.name}. Please provide more information.`;

  const whatsappLink = `https://wa.me/2348146258930?text=${encodeURIComponent(message)}`;

  return (
    <article className="group w-full max-w-md overflow-hidden rounded-2xl border border-[#e1dfd2] bg-[#faf8f1] transition duration-300 hover:-translate-y-1 hover:shadow-xl">
      <div className="relative aspect-square w-full overflow-hidden bg-[#f0eee4]">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 768px) 100vw, 448px"
          className="object-contain p-4 transition duration-300 group-hover:scale-[1.03]"
        />
      </div>

      <div className="p-6">
        <h3 className="text-xl font-semibold text-[#243b2b]">
          {product.name}
        </h3>

        <p className="mt-3 text-sm leading-7 text-[#687267]">
          {product.description}
        </p>

        <div className="mt-6">
          <p className="text-lg font-bold text-[#294633]">
            {product.priceNGN === null
              ? "Price to be confirmed"
              : new Intl.NumberFormat("en-NG", {
                  style: "currency",
                  currency: "NGN",
                  maximumFractionDigits: 0,
                }).format(product.priceNGN)}
          </p>

          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Enquire about ${product.name} on WhatsApp`}
            className="mt-5 flex w-full items-center justify-center gap-3 rounded-full bg-[#247a45] px-6 py-4 text-sm font-semibold text-white transition hover:bg-[#1c6238] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#247a45]"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
              className="h-5 w-5"
            >
              <path d="M20.52 3.48A11.86 11.86 0 0 0 12.08 0C5.53 0 .2 5.33.2 11.88c0 2.09.55 4.13 1.6 5.93L.1 24l6.34-1.66a11.9 11.9 0 0 0 5.64 1.43h.01c6.55 0 11.88-5.33 11.88-11.88 0-3.17-1.24-6.15-3.45-8.41ZM12.09 21.7h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.76.99 1-3.66-.24-.38a9.84 9.84 0 0 1-1.52-5.18c0-5.46 4.45-9.91 9.92-9.91a9.85 9.85 0 0 1 7.02 2.91 9.85 9.85 0 0 1 2.9 7.01c0 5.47-4.45 9.92-9.92 9.92Zm5.44-7.43c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.95 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.47-2.4-1.49-.88-.78-1.48-1.75-1.66-2.05-.17-.3-.02-.46.13-.61.14-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.38-.03-.53-.07-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.87 1.22 3.07c.15.2 2.1 3.2 5.08 4.49.71.3 1.27.49 1.7.63.72.23 1.37.2 1.88.12.58-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.42-.07-.12-.27-.2-.57-.35Z" />
            </svg>

            Enquire on WhatsApp
          </a>
        </div>
      </div>
    </article>
  );
}
