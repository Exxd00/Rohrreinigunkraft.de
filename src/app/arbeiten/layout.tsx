import { pageMetadata } from "@/lib/page-seo";
export const metadata = pageMetadata(
  "/arbeiten",
  "Bilder und Videos zur Rohrreinigung | Rohrreinigung Kraft",
  "Bilder und Videos zeigen Ablagerungen in Leitungen, Kamerabefahrungen und Beispiele aus der Rohr- und Kanalreinigung.",
);
export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
