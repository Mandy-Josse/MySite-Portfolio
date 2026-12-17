
import CharacterGallery from "../components/CharacterGallery";
import { characters } from "../data/characters";

import Header from "../components/header";
import Footer from "../components/footer";
import ProjectInfoBand from "../components/ProjectInfoBand";
import { useLanguage } from "../context/LanguageContext";

export default function Reverie() {
  const { language } = useLanguage();

  return (
    <main className="min-h-screen bg-white text-teal-800">
      <Header />
      <ProjectInfoBand />

      <nav className="flex items-center justify-between p-8">
        <span className="tracking-[0.3em]">REVERIE</span>
        <span className="text-sm text-teal-400">
          {language === "fr" ? "Un projet Roblox" : "A Roblox project"}
        </span>
      </nav>

      <header className="mx-auto max-w-7xl px-6 pb-16 pt-16">
        <h1 className="text-5xl tracking-tight md:text-7xl">
          Reverie<span className="text-teal-600">.</span>
        </h1>

        <p className="mt-5 max-w-md text-sm leading-7 text-teal-800">
          {language === "fr"
            ? "Plus de 15 modèles 3D complexes"
            : "Over 15 complex 3D models"}
        </p>

        <p className="mt-5 max-w-md text-sm leading-7 text-teal-800">
          {language === "fr"
            ? "Plus de 22 000 lignes de code Lua et plus de 100 scripts."
            : "Over 22,000 lines of Lua code and more than 100 scripts."}
        </p>

        <p className="mt-5 max-w-md text-sm leading-7 text-teal-800">
          {language === "fr"
            ? "À noter : Ces modèles ont été conçus pour Roblox, qui ne prend pas en charge les shape keys. Ils ont donc dû être adaptés à cette plateforme, notamment au niveau des paupières."
            : "Please note: These models were made for Roblox, which does not support shape keys. The models had to be adapted for that platform, mostly around the eyelids."}
        </p>
      </header>

      <CharacterGallery
        models={characters}
        eyebrow="REVERIE ARCHIVE"
        title={language === "fr" ? "Personnages" : "Characters"}
      />

      <Footer />
    </main>
  );
}
