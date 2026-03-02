import { TaxProvider } from "@/context/TaxContext";

export default function FileLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <TaxProvider>
      <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6">{children}</div>
    </TaxProvider>
  );
}
