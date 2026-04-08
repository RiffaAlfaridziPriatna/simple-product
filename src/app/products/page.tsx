"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

import { SearchBar } from "@/presentation/components/molecules/search-bar";
import { ProductList } from "@/presentation/components/organisms/product-list";
import { PageShell } from "@/presentation/components/templates/page-shell";
import { useProducts } from "@/presentation/hooks/product/use-products";

const PRODUCTS_PER_PAGE = 12;

export default function ProductsPage() {
  const [searchKeyword, setSearchKeyword] = useState("");
  const [debouncedSearchKeyword, setDebouncedSearchKeyword] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const { data: products = [], isLoading, isError } = useProducts();

  useEffect(() => {
    const debounceTimeout = setTimeout(() => {
      setDebouncedSearchKeyword(searchKeyword);
    }, 300);

    return () => clearTimeout(debounceTimeout);
  }, [searchKeyword]);

  const filteredProducts = useMemo(() => {
    const normalizedKeyword = debouncedSearchKeyword.toLowerCase();
    return products.filter((product) =>
      product.title.toLowerCase().includes(normalizedKeyword)
    );
  }, [products, debouncedSearchKeyword]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredProducts.length / PRODUCTS_PER_PAGE)
  );
  const pagedProducts = filteredProducts.slice(
    (currentPage - 1) * PRODUCTS_PER_PAGE,
    currentPage * PRODUCTS_PER_PAGE
  );

  const handleSearch = (value: string) => {
    setSearchKeyword(value);
    setCurrentPage(1);
  };

  const moveToPreviousPage = () => {
    setCurrentPage((page) => Math.max(1, page - 1));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const moveToNextPage = () => {
    setCurrentPage((page) => Math.min(totalPages, page + 1));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <PageShell title="Products">
      <div className="flex justify-between items-end">
        <SearchBar value={searchKeyword} onChange={handleSearch} />
        <Link
          href="/products/new"
          className="ml-4 inline-flex h-10 shrink-0 items-center gap-2 rounded-md bg-slate-900 px-4 text-sm font-medium text-white hover:bg-slate-700"
        >
          <span className="text-base leading-none">+</span>
          Add Product
        </Link>
      </div>

      {isLoading && <p>Loading products...</p>}
      {isError && <p>Failed to load products.</p>}

      {!isLoading && !isError && (
        <ProductList
          products={pagedProducts}
          currentPage={currentPage}
          totalPages={totalPages}
          onPreviousPage={moveToPreviousPage}
          onNextPage={moveToNextPage}
        />
      )}
    </PageShell>
  );
}
