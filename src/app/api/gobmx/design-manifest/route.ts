import { NextResponse } from "next/server";
import { fetchGobMxDesignManifest } from "@/lib/gobmx-design-sync";

export async function GET() {
  const manifest = await fetchGobMxDesignManifest();
  return NextResponse.json(manifest, {
    headers: {
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}