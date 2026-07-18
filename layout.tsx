import type { Metadata } from "next";
import "./globals.css";
import { CartProvider } from "@/components/CartContext";
export const metadata: Metadata={title:"CareBridge | Connecting Families, Delivering Care",description:"Senior essentials, care boxes and assisted ordering for families."};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body><CartProvider>{children}</CartProvider></body></html>}
