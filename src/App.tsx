import { useRef } from "react";
import { Header, InstallDialog } from "./components/Shared";
import { Hero, Proof } from "./components/Hero";
import { ProductJourney } from "./components/ProductJourney";
import { Growth } from "./components/Growth";
import { Competition } from "./components/Competition";
import { Download, Footer, Philosophy } from "./components/Closing";
import { FAQ } from "./components/FAQ";

export function App() {
  const dialog = useRef<HTMLDialogElement>(null);
  return (
    <>
      <a className="skip-link" href="#main">
        本文へ移動
      </a>
      <Header install={() => dialog.current?.showModal()} />
      <main id="main">
        <Hero />
        <Proof />
        <ProductJourney />
        <Growth />
        <Competition />
        <Philosophy />
        <FAQ />
        <Download />
      </main>
      <Footer />
      <InstallDialog ref={dialog} />
    </>
  );
}
