"use client";

import { useRef, useState } from "react";
import ProductCard from "@/components/public/ProductCard";
import type { ProductCardRow } from "@/lib/data";

export default function PaginatedProductGrid({
  products,
  itemsPerPage = 8,
  ariaLabel = "Products pagination",
}: {
  products: ProductCardRow[];
  itemsPerPage?: number;
  ariaLabel?: string;
}) {
  const gridRef = useRef<HTMLDivElement>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [prevProducts, setPrevProducts] = useState(products);

  if (products !== prevProducts) {
    setPrevProducts(products);
    setCurrentPage(1);
  }

  if (!products || products.length === 0) return null;

  const totalPages = Math.ceil(products.length / itemsPerPage);
  const safePage = Math.min(currentPage, Math.max(1, totalPages));
  const startIndex = (safePage - 1) * itemsPerPage;
  const currentProducts = products.slice(startIndex, startIndex + itemsPerPage);

  const getPageNumbers = () => {
    const pages: (number | string)[] = [];
    if (totalPages <= 5) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else if (safePage <= 3) {
      pages.push(1, 2, 3, "...", totalPages);
    } else if (safePage >= totalPages - 2) {
      pages.push(1, "...", totalPages - 2, totalPages - 1, totalPages);
    } else {
      pages.push(1, "...", safePage, "...", totalPages);
    }
    return pages;
  };

  const handlePageChange = (page: number) => {
    if (page < 1 || page > totalPages) return;
    setCurrentPage(page);
    gridRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div ref={gridRef} className="scroll-mt-20">
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 sm:gap-4">
        {currentProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {totalPages > 1 && (
        <nav
          aria-label={ariaLabel}
          className="flex items-center justify-center gap-5 mt-8 pt-2 text-xs text-gray-600 select-none"
        >
          {getPageNumbers().map((item, idx) =>
            item === "..." ? (
              <span key={`ellipsis-${idx}`} className="tracking-widest text-gray-400">
                ...
              </span>
            ) : (
              <button
                key={item}
                type="button"
                onClick={() => handlePageChange(Number(item))}
                aria-current={safePage === item ? "page" : undefined}
                className={`pb-1 px-1 transition-colors ${
                  safePage === item
                    ? "font-semibold text-[#0C3B25] border-b-2 border-[#0C3B25]"
                    : "text-gray-600 hover:text-[#0C3B25]"
                }`}
              >
                {item}
              </button>
            ),
          )}

          <button
            type="button"
            onClick={() => handlePageChange(safePage + 1)}
            disabled={safePage === totalPages}
            aria-label="Next Page"
            className={`pb-1 px-1 transition-colors ${
              safePage === totalPages
                ? "text-gray-300 cursor-not-allowed"
                : "text-gray-700 hover:text-[#0C3B25]"
            }`}
          >
            &gt;
          </button>
        </nav>
      )}
    </div>
  );
}
