import { NextResponse } from "next/server";

/**
 * Proxy Aset Google Drive + Cloudflare Edge Caching.
 * Mengambil gambar/audio/file dari folder Assets Google Drive Anda menggunakan File ID,
 * lalu men-cache di Edge CDN Cloudflare (7 hari) agar bebas limit Google Drive & bandwidth $0!
 */
export async function GET(
  _request: Request,
  context: { params: Promise<{ fileId: string }> }
) {
  const { fileId } = await context.params;

  // Validasi ketat format Google Drive File ID (anti SSRF / path traversal)
  if (!/^[a-zA-Z0-9_-]{15,60}$/.test(fileId)) {
    return NextResponse.json({ error: "File ID tidak valid." }, { status: 400 });
  }

  try {
    const driveUrl = `https://drive.google.com/uc?export=download&id=${fileId}`;
    const upstream = await fetch(driveUrl, { redirect: "follow" });

    if (!upstream.ok || !upstream.body) {
      return NextResponse.json(
        { error: "Aset tidak ditemukan di Google Drive." },
        { status: 404 }
      );
    }

    const contentType =
      upstream.headers.get("content-type") || "application/octet-stream";

    return new NextResponse(upstream.body, {
      status: 200,
      headers: {
        "Content-Type": contentType,
        // Cache di browser 1 hari & di Cloudflare Edge 7 hari
        "Cache-Control": "public, max-age=86400, s-maxage=604800",
        "X-Asset-Source": "google-drive-cached",
      },
    });
  } catch {
    return NextResponse.json(
      { error: "Gagal mengambil aset dari Google Drive." },
      { status: 502 }
    );
  }
}
