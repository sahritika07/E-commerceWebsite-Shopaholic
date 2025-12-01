import { NextResponse } from "next/server";
import { products } from "@/lib/data/products";

interface Params {
  params: {
    id: string;
  };
}

export async function GET(_: Request, { params }: Params) {
  const id = Number(params.id);
  const product = products.find((p) => p.id === id);

  if (!product) {
    return new NextResponse("Product not found", { status: 404 });
  }

  return NextResponse.json(product);
}
