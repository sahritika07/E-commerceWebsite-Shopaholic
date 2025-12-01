import { Container } from "@/components/global/Container";

export default function ProductsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Container className="py-8">
      <div className="mb-6 space-y-1">
        <h1 className="text-2xl font-bold tracking-tight">Products</h1>
        <p className="text-sm text-muted-foreground">
          Explore our demo products and view their details.
        </p>
      </div>
      {children}
    </Container>
  );
}
