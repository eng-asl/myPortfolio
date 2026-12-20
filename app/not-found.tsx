import type { Metadata } from "next";
import { NotFoundView } from "@/components/not-found/NotFoundView";

export const metadata: Metadata = { title: "404, page not found" };

export default function NotFound() {
  return <NotFoundView />;
}
