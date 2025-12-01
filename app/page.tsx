import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/global/Container";

export default function HomePage() {
  return (
    <Container className="flex flex-col gap-10 py-10">
      <section className="grid gap-6 md:grid-cols-2 md:items-center">
        <div>
          <p className="mb-2 text-sm font-semibold tracking-wide text-primary">
            Welcome to Shopaholic
          </p>
          <h1 className="mb-4 text-3xl font-bold tracking-tight md:text-4xl">
            A simple Next.js + shadcn/ui ecommerce demo
          </h1>
          <p className="mb-6 text-muted-foreground">
            Browse products, view details, and see how to integrate fake APIs,
            nested routing, and reusable components in a clean architecture.
          </p>
          <div className="flex flex-wrap gap-3">
            <Button asChild>
              <Link href="/products">Browse Products</Link>
            </Button>
            <Button variant="outline" asChild>
              <Link href="https://nextjs.org/docs" target="_blank">
                Learn Next.js
              </Link>
            </Button>
          </div>
        </div>

        <div className="rounded-2xl border bg-card p-6 text-sm text-muted-foreground">
          <h2 className="mb-2 text-lg font-semibold text-foreground">
            What’s included?
          </h2>
          <ul className="list-inside list-disc space-y-1">
            <li>App Router (Next.js 13+ style)</li>
            <li>Fake API routes with route handlers</li>
            <li>Nested routing for product pages</li>
            <li>shadcn/ui components (Button, Card, etc.)</li>
            <li>Reusable global components (Navbar, Container, ProductCard)</li>
          </ul>
        </div>
      </section>
    </Container>
  );
}
