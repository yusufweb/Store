import { Roboto, Poppins, Open_Sans, Inter } from "next/font/google";
import Hero from "@/Components/common/Hero";
import ProductCategory from "@/Components/category/ProductCategory";

const roboto = Roboto({
  weight: ["400", "700"],
  subsets: ["latin"],
  display: "swap",
});
const poppins = Poppins({
  weight: ["400", "600"],
  subsets: ["latin"],
  display: "swap",
});
const openSans = Open_Sans({
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export default function Home() {
  return (
    <div className={`${poppins.className} min-h-screen bg-gray-100 `}>
      <Hero />
      <ProductCategory />
    </div>
  );
}
