import TopBanner from "@/components/TopBanner";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import BarraConfianca from "@/components/BarraConfianca";
import ComoFunciona from "@/components/ComoFunciona";
import Categorias from "@/components/Categorias";
import Depoimentos from "@/components/Depoimentos";
import SobreALoja from "@/components/SobreALoja";
import FAQ from "@/components/FAQ";
import CTAFinal from "@/components/CTAFinal";
import Footer from "@/components/Footer";
import BotaoWhatsAppFlutuante from "@/components/BotaoWhatsAppFlutuante";
import SplashScreen from "@/components/SplashScreen";
import BannerInstalar from "@/components/BannerInstalar";
import BotaoCompartilhar from "@/components/BotaoCompartilhar";

export default function Home() {
  return (
    <>
      <SplashScreen />
      <BannerInstalar />
      <TopBanner />
      <Header />
      <main>
        <Hero />
        <BarraConfianca />
        <ComoFunciona />
        <Categorias />
        <Depoimentos />
        <SobreALoja />
        <FAQ />
        <CTAFinal />
      </main>
      <Footer />
      <BotaoWhatsAppFlutuante />
      <BotaoCompartilhar />
    </>
  );
}