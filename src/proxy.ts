import { NextResponse, type NextRequest } from "next/server";
import { localeCookie } from "@/lib/i18n";

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const url = request.nextUrl.clone();

  if (pathname === "/en" || pathname.startsWith("/en/")) {
    return NextResponse.next();
  }

  // /ru/... дублирует адреса без префикса, поэтому перенаправляем на них.
  if (pathname === "/ru" || pathname.startsWith("/ru/")) {
    url.pathname = pathname.slice(3) || "/";
    return NextResponse.redirect(url, 308);
  }

  // Сохранённый выбор языка применяется только на главной,
  // чтобы присланная кем-то ссылка открывалась на своём языке.
  if (pathname === "/" && request.cookies.get(localeCookie)?.value === "en") {
    url.pathname = "/en";
    return NextResponse.redirect(url, 307);
  }

  url.pathname = `/ru${pathname === "/" ? "" : pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  // Пропускаем служебные пути Next.js и файлы с расширением.
  matcher: ["/((?!_next/|.*\\..*).*)"],
};
