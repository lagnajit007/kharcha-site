import localFont from "next/font/local"
import "./globals.css"
import {NavPill} from "@/components/ui/navigation"
import Footer from "@/components/footer"
import {SkipLink,exists} from "@/components/base"
import {ReleaseProvider} from "@/components/release"
import {origin,theme} from "@/content/config"
import SmoothScrollProvider from "@/components/smooth"
const inter=localFont({src:"./inter.woff2",weight:"500 800",display:"swap",preload:true})
const title="Kharcha: see what your UPI payments actually bought",description="A free, private Android app that turns UPI payments into items you recognise, like chai, milk and metro. Stored only on your phone."
const images=origin&&exists("/art/og-image.webp")?[origin+"/art/og-image.webp"]:[]
export const metadata={title,description,...(origin?{metadataBase:new URL(origin),alternates:{canonical:"/"}}:{}),openGraph:{title,description,images},twitter:{card:images.length?"summary_large_image":"summary",title,description,images},icons:{icon:"/icon-32.png",apple:"/icon-180.png"},manifest:"/manifest.webmanifest"}
export const viewport={themeColor:theme}
export default function Layout({children}){return <html lang="en-IN"><body className={inter.className}><SkipLink/><ReleaseProvider><NavPill/><main id="main">{children}</main><Footer/></ReleaseProvider><SmoothScrollProvider/></body></html>}
