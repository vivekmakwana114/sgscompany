"use client";
import { useParams } from "next/navigation";
import { getProductBySlug } from "@/data/productsData";
import ProductBanner from "@/components/common/ProductBanner";
import ProductSpecifications from "@/components/common/ProductSpecifications";
import FAQ from "@/components/common/FAQ";
import PageNotFound from "@/components/static/PageNotFound";

export default function ProductDetailPage() {
  const params = useParams();
  const slug = params.slug as string;
  const product = getProductBySlug(slug);

   if (!product) {
    return <PageNotFound />;
  }

  if (!product) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center">
        <h1 className="text-3xl font-bold text-black mb-4">
          Product Not Found
        </h1>
        <p className="text-secondary">
          The product you are looking for does not exist.
        </p>
      </div>
    );
  }

  return (
    <main>
      <ProductBanner product={product.banner} />
      <ProductSpecifications product={product} />
      <FAQ />
    </main>
  );
}
