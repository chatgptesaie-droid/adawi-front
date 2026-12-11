import type { MetaFunction } from "@remix-run/node";
import { useState } from "react";
import TopBanner from "~/components/TopBanner";
import Header from "~/components/CompactHeader";
import Footer from "~/components/Footer";
import { Ruler, User, UserRound, ChevronDown, ChevronUp, Phone, Check } from "lucide-react";
import { Link } from "@remix-run/react";

export const meta: MetaFunction = () => [
  { title: "Guide des Tailles — Adawi" },
  { name: "description", content: "Trouvez votre taille parfaite avec notre guide des tailles détaillé." },
];

export default function GuideTailles() {
  const [activeCategory, setActiveCategory] = useState<"femme" | "homme">("femme");
  const [openFaq, setOpenFaq] = useState<string | null>(null);
  const [openSection, setOpenSection] = useState<string | null>("hauts");

  const categories = [
    { id: "femme" as const, name: "Femme", icon: UserRound },
    { id: "homme" as const, name: "Homme", icon: User },
  ];

  const tables = {
    femme: [
      {
        id: "hauts",
        title: "Hauts & Robes",
        emoji: "👗",
        headers: ["Taille", "Poitrine", "Taille", "Hanches"],
        rows: [
          ["XS",  "82–86 cm",  "62–66 cm",  "88–92 cm"],
          ["S",   "86–90 cm",  "66–70 cm",  "92–96 cm"],
          ["M",   "90–94 cm",  "70–74 cm",  "96–100 cm"],
          ["L",   "94–98 cm",  "74–78 cm",  "100–104 cm"],
          ["XL",  "98–102 cm", "78–82 cm",  "104–108 cm"],
          ["XXL", "102–106 cm","82–86 cm",  "108–112 cm"],
        ],
      },
      {
        id: "bas",
        title: "Pantalons & Jupes",
        emoji: "👖",
        headers: ["Taille", "Tour de taille", "Tour de hanches", "Longueur jambe"],
        rows: [
          ["34", "62–66 cm", "88–92 cm",  "76 cm"],
          ["36", "66–70 cm", "92–96 cm",  "78 cm"],
          ["38", "70–74 cm", "96–100 cm", "80 cm"],
          ["40", "74–78 cm", "100–104 cm","82 cm"],
          ["42", "78–82 cm", "104–108 cm","84 cm"],
          ["44", "82–86 cm", "108–112 cm","86 cm"],
        ],
      },
    ],
    homme: [
      {
        id: "hauts",
        title: "Chemises & T-shirts",
        emoji: "👔",
        headers: ["Taille", "Poitrine", "Tour de taille", "Longueur dos"],
        rows: [
          ["S",    "88–92 cm",  "76–80 cm",  "68 cm"],
          ["M",    "92–96 cm",  "80–84 cm",  "70 cm"],
          ["L",    "96–100 cm", "84–88 cm",  "72 cm"],
          ["XL",   "100–104 cm","88–92 cm",  "74 cm"],
          ["XXL",  "104–108 cm","92–96 cm",  "76 cm"],
          ["XXXL", "108–112 cm","96–100 cm", "78 cm"],
        ],
      },
      {
        id: "bas",
        title: "Pantalons",
        emoji: "👖",
        headers: ["Taille", "Tour de taille", "Tour de hanches", "Longueur jambe"],
        rows: [
          ["44", "76–80 cm", "92–96 cm",  "82 cm"],
          ["46", "80–84 cm", "96–100 cm", "84 cm"],
          ["48", "84–88 cm", "100–104 cm","86 cm"],
          ["50", "88–92 cm", "104–108 cm","88 cm"],
          ["52", "92–96 cm", "108–112 cm","90 cm"],
          ["54", "96–100 cm","112–116 cm","92 cm"],
        ],
      },
    ],
  };

  const measurementSteps = [
    {
      key: "poitrine",
      label: "Tour de poitrine",
      desc: "Passez le mètre ruban horizontalement au niveau de la partie la plus forte de votre poitrine, bras le long du corps.",
      icon: "📏",
    },
    {
      key: "taille",
      label: "Tour de taille",
      desc: "Mesurez au niveau de la partie la plus étroite de votre taille, juste au-dessus du nombril.",
      icon: "📐",
    },
    {
      key: "hanches",
      label: "Tour de hanches",
      desc: "Placez le mètre autour de la partie la plus large de vos hanches, environ 20 cm sous la taille.",
      icon: "📏",
    },
    {
      key: "jambe",
      label: "Longueur de jambe",
      desc: "Mesurez depuis l'entrejambe jusqu'au sol, le long de la jambe intérieure, debout.",
      icon: "📐",
    },
  ];

  const faqs = [
    {
      id: "f1",
      q: "Que faire si je suis entre deux tailles ?",
      a: "Si vous hésitez entre deux tailles, choisissez la taille supérieure pour plus de confort. Consultez aussi les avis clients sur chaque produit pour connaître la coupe réelle.",
    },
    {
      id: "f2",
      q: "Les tailles correspondent-elles aux standards européens ?",
      a: "Oui, nos tailles suivent les standards européens. La coupe peut varier selon les modèles — consultez toujours le guide avant de commander.",
    },
    {
      id: "f3",
      q: "Puis-je échanger si la taille ne convient pas ?",
      a: "Oui ! Vous disposez de 30 jours pour échanger votre article contre une autre taille, dans son état d'origine avec les étiquettes. Le premier échange est gratuit.",
    },
    {
      id: "f4",
      q: "Comment entretenir mes vêtements pour qu'ils gardent leur forme ?",
      a: "Lavez à froid (30°C maximum), de préférence à la main ou en cycle délicat. Évitez le sèche-linge pour les matières naturelles comme le coton et le lin.",
    },
  ];

  const inputCls = "w-full px-3 py-2.5 rounded-xl border border-gray-200 bg-[#FAFAF8] text-sm text-[#1A1A1A] placeholder:text-gray-400 focus:outline-none focus:border-[#8B5E3C] focus:ring-2 focus:ring-[#8B5E3C]/10 transition";
  const labelCls = "block text-xs font-semibold text-[#6B6B6B] uppercase tracking-wide mb-1.5";

  return (
    <div className="min-h-screen bg-[#FAFAF8]">
      <TopBanner />
      <Header />

      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-10 space-y-6">

        {/* ── En-tête ── */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="flex items-center gap-4 px-6 py-5 border-b border-gray-100">
            <div className="w-12 h-12 rounded-2xl bg-[#8B5E3C]/10 flex items-center justify-center shrink-0">
              <Ruler className="w-6 h-6 text-[#8B5E3C]" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-[#1A1A1A]">Guide des Tailles</h1>
              <p className="text-sm text-[#6B6B6B]">Trouvez votre taille parfaite avant de commander</p>
            </div>
          </div>

          {/* Tabs catégories */}
          <div className="flex gap-3 px-6 py-4">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => { setActiveCategory(cat.id); setOpenSection("hauts"); }}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 ${
                  activeCategory === cat.id
                    ? "bg-[#8B5E3C] text-white shadow-lg shadow-[#8B5E3C]/20"
                    : "bg-[#FAFAF8] border border-gray-200 text-[#6B6B6B] hover:border-[#8B5E3C]/30 hover:text-[#8B5E3C]"
                }`}
              >
                <cat.icon className="w-4 h-4" />
                {cat.name}
              </button>
            ))}
          </div>
        </div>

        {/* ── Tableaux ── */}
        <div className="space-y-3">
          {tables[activeCategory].map((table) => (
            <div key={table.id} className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
              {/* Header accordéon */}
              <button
                type="button"
                onClick={() => setOpenSection(openSection === table.id ? null : table.id)}
                className="w-full flex items-center justify-between px-5 py-4 hover:bg-[#FAFAF8] transition"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-[#C9A96E]/15 flex items-center justify-center text-xl">
                    {table.emoji}
                  </div>
                  <p className="text-sm font-bold text-[#1A1A1A]">{table.title}</p>
                </div>
                {openSection === table.id
                  ? <ChevronUp className="w-4 h-4 text-[#6B6B6B]" />
                  : <ChevronDown className="w-4 h-4 text-[#6B6B6B]" />
                }
              </button>

              {/* Table */}
              {openSection === table.id && (
                <div className="border-t border-gray-100 overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="bg-[#FAFAF8] border-b border-gray-100">
                        {table.headers.map((h, i) => (
                          <th key={i} className="px-5 py-3 text-left text-xs font-semibold text-[#6B6B6B] uppercase tracking-wide whitespace-nowrap">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                      {table.rows.map((row, ri) => (
                        <tr key={ri} className="hover:bg-[#FAFAF8] transition-colors duration-100">
                          {row.map((cell, ci) => (
                            <td key={ci} className="px-5 py-3.5 text-[#1A1A1A]">
                              {ci === 0 ? (
                                <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-[#C9A96E]/15 text-[#8B5E3C] font-bold text-sm">
                                  {cell}
                                </span>
                              ) : (
                                <span className="text-sm text-[#1A1A1A]">{cell}</span>
                              )}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* ── Comment se mesurer ── */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="flex items-center gap-3 px-5 py-4 border-b border-gray-100">
            <div className="w-8 h-8 rounded-xl bg-[#8B5E3C]/10 flex items-center justify-center">
              <Ruler className="w-4 h-4 text-[#8B5E3C]" />
            </div>
            <div>
              <p className="text-sm font-bold text-[#1A1A1A]">Comment bien se mesurer ?</p>
              <p className="text-xs text-[#6B6B6B]">Utilisez un mètre ruban souple, tenez-vous droit et détendu</p>
            </div>
          </div>

          <div className="p-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
            {measurementSteps.map((step, i) => (
              <div key={step.key} className="flex items-start gap-3 bg-[#FAFAF8] rounded-xl p-4">
                <div className="w-8 h-8 rounded-lg bg-[#C9A96E]/15 flex items-center justify-center shrink-0 text-sm font-bold text-[#8B5E3C]">
                  {String(i + 1).padStart(2, "0")}
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#1A1A1A] mb-1">{step.label}</p>
                  <p className="text-xs text-[#6B6B6B] leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Conseil */}
          <div className="mx-5 mb-5 flex items-start gap-3 bg-[#C9A96E]/10 border border-[#C9A96E]/30 rounded-xl p-4">
            <Check className="w-4 h-4 text-[#8B5E3C] shrink-0 mt-0.5" />
            <p className="text-xs text-[#6B6B6B] leading-relaxed">
              <span className="font-semibold text-[#8B5E3C]">Conseil :</span> Prenez vos mesures en sous-vêtements ou avec un vêtement fin. Demandez à quelqu'un de vous aider pour plus de précision.
            </p>
          </div>
        </div>

        {/* ── FAQ ── */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="flex items-center gap-3 px-5 py-4 border-b border-gray-100">
            <div className="w-8 h-8 rounded-xl bg-[#8B5E3C]/10 flex items-center justify-center">
              <span className="text-sm font-bold text-[#8B5E3C]">?</span>
            </div>
            <p className="text-sm font-bold text-[#1A1A1A]">Questions fréquentes</p>
          </div>

          <div className="divide-y divide-gray-50">
            {faqs.map((faq) => (
              <div key={faq.id}>
                <button
                  type="button"
                  onClick={() => setOpenFaq(openFaq === faq.id ? null : faq.id)}
                  className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left hover:bg-[#FAFAF8] transition"
                >
                  <span className="text-sm font-semibold text-[#1A1A1A]">{faq.q}</span>
                  {openFaq === faq.id
                    ? <ChevronUp className="w-4 h-4 text-[#6B6B6B] shrink-0" />
                    : <ChevronDown className="w-4 h-4 text-[#6B6B6B] shrink-0" />
                  }
                </button>
                {openFaq === faq.id && (
                  <div className="px-5 pb-4 border-t border-gray-50">
                    <p className="text-sm text-[#6B6B6B] leading-relaxed pt-3">{faq.a}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* ── CTA contact ── */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#8B5E3C]/10 flex items-center justify-center shrink-0">
                <Phone className="w-5 h-5 text-[#8B5E3C]" />
              </div>
              <div>
                <p className="text-sm font-bold text-[#1A1A1A]">Besoin d'aide pour choisir ?</p>
                <p className="text-xs text-[#6B6B6B]">Notre équipe vous conseille personnellement</p>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#8B5E3C] text-white text-sm font-semibold hover:bg-[#5C3D1E] transition shadow-lg shadow-[#8B5E3C]/20"
              >
                Nous contacter
              </Link>
              <a
                href="mailto:adawi@gmail.com"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#FAFAF8] border border-gray-200 text-[#6B6B6B] text-sm font-semibold hover:bg-gray-100 transition"
              >
                adawi@gmail.com
              </a>
            </div>
          </div>
        </div>

      </main>

      <Footer />
    </div>
  );
}
