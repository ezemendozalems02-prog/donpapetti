import { CatalogSkeleton } from "@/components/catalog/CatalogSkeleton";

export default function Loading() {
  return (
    <>
      <div className="paper-texture">
        <div className="container-dp py-16 md:py-24">
          <div className="skeleton h-3 w-40" />
          <div className="skeleton mt-6 h-14 w-2/3 max-w-xl" />
          <div className="skeleton mt-5 h-4 w-1/2 max-w-md" />
        </div>
      </div>
      <div className="container-dp py-12">
        <CatalogSkeleton />
      </div>
    </>
  );
}
