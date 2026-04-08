import Link from "next/link";

import { CreateProductForm } from "@/presentation/components/organisms/create-product-form";
import { PageShell } from "@/presentation/components/templates/page-shell";

export default function AddProductPage() {
  return (
    <PageShell title="Add Product">
      <Link
        href="/products"
        className="inline-flex w-fit items-center gap-2 rounded-md border border-slate-300 px-3 py-2 text-sm text-slate-700 hover:bg-slate-100"
      >
        <span className="text-base leading-none">←</span>
        Back to Products
      </Link>
      <CreateProductForm />
    </PageShell>
  );
}
