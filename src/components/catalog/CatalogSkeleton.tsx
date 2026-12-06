import { ProductCardSkeleton } from "../product/ProductCard";

export function CatalogSkeleton() {
  return (
    <div className="grid gap-10 lg:grid-cols-[17rem_1fr]">
      <div className="hidden space-y-4 lg:block">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="skeleton h-6 w-full" />
        ))}
      </div>
      <div>
        <div className="skeleton h-12 w-full" />
        <div className="mt-6 grid grid-cols-1 gap-3 min-[420px]:grid-cols-2 md:gap-5 xl:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <ProductCardSkeleton key={i} />
          ))}
        </div>
      </div>
    </div>
  );
}
