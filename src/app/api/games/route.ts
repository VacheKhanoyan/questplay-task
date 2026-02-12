import { NextResponse } from "next/server";
import games from "../../../data/games.json";
import type { Game } from "../../../types/games";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);

  const page = Number(searchParams.get("page") ?? "1");
  const limit = Number(searchParams.get("limit") ?? "20");

  const search = (searchParams.get("search") ?? "").toLowerCase();
  const provider = searchParams.get("provider") ?? "";
  const mobileOnly = searchParams.get("hasMobileVersion") === "true";

  const sort = searchParams.get("sort") ?? "sortOrder";
  const dir = searchParams.get("dir") ?? "asc";

  let filtered: Game[] = games as Game[];

  // 🔎 Search
  if (search) {
    filtered = filtered.filter((g) =>
      g.name.toLowerCase().includes(search)
    );
  }

  // 🏢 Provider filter
  if (provider) {
    filtered = filtered.filter((g) => g.provider === provider);
  }

  // 📱 Mobile filter
  if (mobileOnly) {
    filtered = filtered.filter((g) => g.hasMobileVersion);
  }

  // ↕ Sorting
  filtered.sort((a, b) => {
    if (sort === "name") {
      return a.name.localeCompare(b.name);
    }
    return (a.sortOrder ?? 0) - (b.sortOrder ?? 0);
  });

  if (dir === "desc") filtered.reverse();

  // 📄 Pagination
  const start = (page - 1) * limit;
  const paged = filtered.slice(start, start + limit);

  return NextResponse.json({
    games: paged,
    total: filtered.length,
    page,
    limit,
  });
}
