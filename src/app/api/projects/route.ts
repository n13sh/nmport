import { NextResponse } from "next/server";

import { getGithubProjects } from "@/lib/github";

export const revalidate = 3600;

export async function GET() {
  const projects = await getGithubProjects();

  return NextResponse.json({
    generatedAt: new Date().toISOString(),
    projects,
  });
}
