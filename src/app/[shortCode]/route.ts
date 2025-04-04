import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ shortCode: string }> }
) {
  try {
    const shortCode = (await params).shortCode;
    const normalizedShortCode = shortCode.replace(/\/+$/, "").toLowerCase();
    const isClick = request.nextUrl.searchParams.get("click") === "true";

    if (!normalizedShortCode) {
      return NextResponse.json(
        { error: "Short code is required" },
        { status: 400 }
      );
    }

    const loggedInUrl = await prisma.url.findUnique({
      where: { shortCode: normalizedShortCode },
    });

    if (loggedInUrl) {
      if (isClick) {
        await prisma.urlVisit.create({
          data: { urlId: loggedInUrl?.id, visitedAt: new Date() },
        });
      }
      const redirectUrl = loggedInUrl?.originalUrl?.startsWith("http")
        ? loggedInUrl?.originalUrl
        : `https://${loggedInUrl?.originalUrl}`;
      return NextResponse.redirect(redirectUrl);
    }

    const trialUrl = await prisma.trialUrl.findUnique({
      where: { shortCode: normalizedShortCode },
    });

    if (trialUrl) {
      if (isClick) {
        await prisma.trialUrlVisit.create({
          data: { trialUrlId: trialUrl?.id, visitedAt: new Date() },
        });
      }
      const redirectUrl = trialUrl?.originalUrl?.startsWith("http")
        ? trialUrl?.originalUrl
        : `https://${trialUrl?.originalUrl}`;
      return NextResponse.redirect(redirectUrl);
    }

    return NextResponse.json({ error: "URL not found" }, { status: 404 });
  } catch {
    return NextResponse.json(
      { error: "Something went wrong" },
      { status: 500 }
    );
  }
}
