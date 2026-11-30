"use client";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import "./brand-surface.css";
export default function BrandSurface({children}:{children:ReactNode}) {
  const path=usePathname();
  return <div className={path?.startsWith('/guides') ? undefined : 'brandSurface'}>{children}</div>;
}
