import "../lib/fontawesome";
import "@/styles/globals.css";
import type { AppProps } from "next/app";
import Header from "@/Components/layout/Header";
import Footer from "@/Components/layout/Footer";
import { config } from "@fortawesome/fontawesome-svg-core";
config.autoAddCss = false;

export default function App({ Component, pageProps }: AppProps) {
  return (
    <>
      <Header />
      <Component {...pageProps} />
      <Footer />
    </>
  );
}
