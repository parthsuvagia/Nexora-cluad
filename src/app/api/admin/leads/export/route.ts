import { NextResponse, type NextRequest } from "next/server";
import { getAdmin } from "@/lib/auth";
import { applyLeadFilters, leadsBase, readFilters } from "@/lib/leads-query";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { sourceLabels, statusLabels, type LeadSource, type LeadStatus } from "@/lib/validation";

function csvCell(v: unknown) {
  let s = v === null || v === undefined ? "" : String(v);
  // Neutralise spreadsheet formula injection.
  if (/^[=+\-@\t\r]/.test(s)) s = `'${s}`;
  return `"${s.replace(/"/g, '""')}"`;
}

export async function GET(req: NextRequest) {
  if (!(await getAdmin())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const db = await createSupabaseServerClient();
  const filters = readFilters(Object.fromEntries(req.nextUrl.searchParams.entries()));

  const rows: Record<string, unknown>[] = [];
  for (let from = 0; ; from += 1000) {
    const { data, error } = await applyLeadFilters(leadsBase(db), filters).order("created_at", { ascending: false }).range(from, from + 999);
    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    rows.push(...((data ?? []) as unknown as Record<string, unknown>[]));
    if (!data || data.length < 1000) break;
  }

  const headers = ["Name", "Contact Number", "Email", "Company", "Interested Service", "Budget", "Source", "Lead Status", "Qualified", "Project Description", "Date"];
  const lines = rows.map((r) =>
    [
      r.full_name, r.phone, r.email, r.company, r.service, r.budget,
      sourceLabels[r.source as LeadSource], statusLabels[r.status as LeadStatus], r.qualified ? "Yes" : "No",
      r.message, new Date(r.created_at as string).toISOString(),
    ].map(csvCell).join(","),
  );
  const csv = "﻿" + [headers.map(csvCell).join(","), ...lines].join("\r\n");
  return new NextResponse(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="nexora-leads-${new Date().toISOString().slice(0, 10)}.csv"`,
      "Cache-Control": "no-store",
    },
  });
}
