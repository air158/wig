"use client";

import { WigCard } from "./WigCard";
import type { Wig } from "@/lib/db/schema";

export function WigGrid({ wigs }: { wigs: Wig[] }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {wigs.map((wig) => (
        <WigCard key={wig.id} wig={wig} />
      ))}
    </div>
  );
}
