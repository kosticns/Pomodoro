import type React from "react"
import type { Metadata } from "next"
import { Michroma } from "next/font/google"
import "./globals.css"

const michroma = Michroma({
  subsets: ["latin"],
  weight: "400",
})

const title = "Pomodoro Timer // Cyberpunk Edition"
const description = "A futuristic Pomodoro timer to enhance your focus."
// The share picture is the app icon (512 x 512), so the cards are the square "summary" kind.
const shareImage = { url: "/icon-512x512.png", width: 512, height: 512, alt: "Pomodoro timer icon" }

export const metadata: Metadata = {
  metadataBase: new URL("https://pomodoro.kostic.design"),
  title,
  description,
  generator: "v0.app",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Pomodoro",
    title,
    description,
    images: [shareImage],
  },
  twitter: {
    card: "summary",
    title,
    description,
    images: [shareImage],
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark">
      <body className={michroma.className}>
        <div className="bg-background text-foreground">{children}</div>
      </body>
    </html>
  )
}
