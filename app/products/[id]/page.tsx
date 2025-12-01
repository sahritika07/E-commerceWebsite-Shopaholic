"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Image from "next/image";
import { Product } from "@/lib/types/product";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export default function ProductDetailPage() {
  const params = useParams();
  const router = useRouter();
  const id = Number(params?.id);

  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetch(`/api/products/${id}`);
        console.log("REsponse",res)
        if (!res.ok) {
          setNotFound(true);
          return;
        }
        const data: Product = await res.json();
        setProduct(data);
      } catch (err) {
        console.error("Failed to load product", err);
        setNotFound(true);
      } finally {
        setLoading(false);
      }
    };
    if (id) load();
  }, [id]);

  if (loading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-8 w-1/3" />
        <Skeleton className="h-64 w-full" />
        <Skeleton className="h-4 w-1/2" />
        <Skeleton className="h-4 w-1/3" />
      </div>
    );
  }

  if (notFound || !product) {
    return (
      <div className="space-y-4">
        <p className="text-sm text-muted-foreground">
          Product not found or an error occurred.
        </p>
        <Button variant="outline" onClick={() => router.push("/products")}>
          Back to products
        </Button>
      </div>
    );
  }

  return (
    <Card className="grid gap-6 md:grid-cols-2">
      <CardHeader>
        <div className="relative h-64 w-full overflow-hidden rounded-lg bg-muted">
          <Image
            src={product.image || "/images/placeholder.png"}
            alt={product.name}
            fill
            className="object-cover"
          />
        </div>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        <div>
          <CardTitle className="mb-2 text-2xl">{product.name}</CardTitle>
          <p className="text-sm text-muted-foreground">
            Category: {product.category}
          </p>
        </div>
        <p className="text-sm text-muted-foreground">
          {product.description}
        </p>
        <p className="text-xl font-semibold">
          ₹{product.price.toFixed(2)}
        </p>
        <div className="mt-auto flex gap-3">
          <Button>Add to cart</Button>
          <Button variant="outline" onClick={() => router.push("/products")}>
            Back to products
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
