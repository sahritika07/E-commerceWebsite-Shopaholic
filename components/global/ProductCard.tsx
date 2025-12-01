"use client";

import Link from "next/link";
import Image from "next/image";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Product } from "@/lib/types/product";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <Card className="flex flex-col">
      <CardHeader className="space-y-2">
        <div className="relative h-40 w-full overflow-hidden rounded-md bg-muted">
          {/* Fallback if there is no real image */}
          <Image
            src={product.image || "/images/clothing.jpg"}
            alt={product.name}
            fill
            className="object-cover"
          />
        </div>
        <CardTitle className="line-clamp-1 text-base">{product.name}</CardTitle>
        <p className="text-xs text-muted-foreground">{product.category}</p>
      </CardHeader>
      <CardContent className="flex-1">
        <p className="line-clamp-2 text-sm text-muted-foreground">
          {product.description}
        </p>
      </CardContent>
      <CardFooter className="flex items-center justify-between">
        <span className="text-base font-semibold">
          ₹{product.price.toFixed(2)}
        </span>
        <Button size="sm" asChild>
          <Link href={`/products/${product.id}`}>View</Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
