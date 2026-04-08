import { Product } from "@/domain/entities/product";
import { Pagination } from "@/presentation/components/molecules/pagination";
import Image from "next/image";

interface Props {
  products: Product[];
  currentPage: number;
  totalPages: number;
  onPreviousPage: () => void;
  onNextPage: () => void;
}

export function ProductList({
  products,
  currentPage,
  totalPages,
  onPreviousPage,
  onNextPage,
}: Props) {
  const getImageSource = (rawImageUrl?: string) => {
    const fallbackImageUrl = "https://placehold.co/400x300?text=No+Image";
    const imageUrl = rawImageUrl || fallbackImageUrl;
    return `/api/image-proxy?url=${encodeURIComponent(imageUrl)}`;
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {products.map((product) => (
          <article key={product.id} className="overflow-hidden rounded-lg border border-slate-200">
            <div className="relative h-40 w-full bg-slate-100">
              <Image
                src={getImageSource(product.images[0])}
                alt={product.title}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
            </div>
            <div className="space-y-2 p-4">
              <h3 className="line-clamp-1 text-base font-semibold">{product.title}</h3>
              <p className="text-sm text-slate-500">{product.category.name}</p>
              <p className="text-lg font-bold">${product.price}</p>
            </div>
          </article>
        ))}
      </div>
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPreviousPage={onPreviousPage}
        onNextPage={onNextPage}
      />
    </div>
  );
}
