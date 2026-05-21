"use client";

import React, { useState } from "react";
import { motion, AnimatePresence, Variants } from "framer-motion";

// Courbe d'accélération fluide personnalisée typée comme tuple strict à 4 valeurs pour Framer Motion
const easeExpo: [number, number, number, number] = [0.16, 1, 0.3, 1];

// Animation d'apparition globale (Fade & Slide) typée explicitement
const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.8, ease: easeExpo }
  }
};

// Conteneur pour cascades d'animations enfants
const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.1
    }
  }
};

type MealTab = "petit_dejeuner" | "dejeuner" | "diner";

interface MealPlan {
  name: string;
  desc: string;
  cals: number;
  macros: { p: string; g: string; l: string };
  ingredients: string[];
}

export default function LandingPage() {
  const [email, setEmail] = useState<string>("");
  const [activeMealTab, setActiveMealTab] = useState<MealTab>("dejeuner");
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);

  // Données de démonstration ultra-précises pour le simulateur de repas typées rigoureusement
  const mealPlans: Record<MealTab, MealPlan> = {
    petit_dejeuner: {
      name: "Bowl Protéiné aux Flocons d'Avoine & Fruits Sauvages",
      desc: "Assemblé à partir de vos flocons d'avoine complets et de la whey isolate achetés au meilleur prix de votre secteur cette semaine.",
      cals: 420,
      macros: { p: "32g", g: "45g", l: "12g" },
      ingredients: ["Flocons d'avoine bio", "Whey isolate vanille", "Myrtilles fraîches", "Graines de chia"]
    },
    dejeuner: {
      name: "Bowl Signature de Quinoa, Poulet Fermier & Avocat",
      desc: "Optimisé grâce à l'achat en lot de filets de poulet et de légumes de saison dans votre enseigne de prédilection.",
      cals: 650,
      macros: { p: "45g", g: "55g", l: "22g" },
      ingredients: ["Émincé de poulet", "Quinoa blanc et rouge", "Avocat Haas", "Vinaigrette légère citronnée"]
    },
    diner: {
      name: "Pavé de Saumon Sauvage & Sa Fondue de Poireaux",
      desc: "Un dîner hautement bio-assimilable, riche en acides gras essentiels (oméga-3), sourcé au prix le plus bas.",
      cals: 520,
      macros: { p: "38g", g: "15g", l: "28g" },
      ingredients: ["Pavé de saumon frais", "Poireaux fins", "Crème légère 12%", "Aneth fraîche"]
    }
  };

  const handleSubscribe = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (email) {
      setIsSubmitted(true);
      setTimeout(() => setIsSubmitted(false), 4000);
    }
  };

  return (
    <div className="min-h-screen bg-[#FCFDFD] text-[#0F172A] font-sans antialiased selection:bg-emerald-500/20 selection:text-emerald-900 overflow-x-hidden">
      
      {/* HEADER DE NAVIGATION PREMIUM (STILL EFFECT) */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-[#FCFDFD]/80 border-b border-slate-100 transition-all duration-300">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-green-600 to-emerald-400 flex items-center justify-center shadow-md shadow-emerald-500/10">
              <span className="text-white font-bold text-lg">N</span>
            </div>
            <span className="font-extrabold tracking-tight text-xl bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-slate-800">
              NutriCart
            </span>
          </div>
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
            <a href="#concept" className="hover:text-slate-950 transition-colors">Le Concept</a>
            <a href="#simulateur" className="hover:text-slate-950 transition-colors">Notre Technologie</a>
            <a href="#vision" className="hover:text-slate-950 transition-colors">NutriVision AI</a>
            <a href="#tarifs" className="hover:text-slate-950 transition-colors">Tarifs</a>
          </nav>
          <div>
            <a href="#tarifs" className="text-sm font-semibold bg-slate-900 hover:bg-slate-800 text-white px-5 py-2.5 rounded-xl transition-all shadow-sm">
              Accès Membre
            </a>
          </div>
        </div>
      </header>

      {}
      {/* HERO SECTION */}
      <section className="relative max-w-6xl mx-auto px-6 pt-20 pb-24 text-center">
        {/* Gradients lumineux en arrière-plan pour créer de la profondeur */}
        <div className="absolute inset-x-0 top-0 -z-10 h-[600px] bg-[radial-gradient(circle_at_top,_var(--tw-gradient-stops))] from-emerald-50/60 via-[#FCFDFD] to-[#FCFDFD]"></div>
        
        <motion.div 
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
          className="space-y-6 max-w-4xl mx-auto"
        >
          <motion.div 
            variants={fadeInUp}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-100 border border-slate-200/60 text-slate-700 text-xs font-semibold tracking-wide"
          >
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            La science de la nutrition, optimisée pour votre budget
          </motion.div>

          <motion.h1
            variants={fadeInUp}
            className="text-4xl sm:text-5xl md:text-6.5xl font-black tracking-tight leading-[1.1] text-slate-900"
          >
            Votre alimentation saine,<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-emerald-500">
              orchestrée au centime près.
            </span>
          </motion.h1>

          <motion.p 
            variants={fadeInUp}
            className="text-base sm:text-lg md:text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed font-normal"
          >
            Ne choisissez plus entre votre santé, votre temps et votre budget. NutriCart automatise vos courses hebdomadaires sur-mesure, selon vos macros exactes, en comparant en temps réel les prix de vos supermarchés locaux.
          </motion.p>

          <motion.form 
            onSubmit={handleSubscribe}
            variants={fadeInUp}
            className="pt-4 max-w-md mx-auto"
          >
            <div className="flex flex-col sm:flex-row gap-2 items-center p-1.5 bg-white border border-slate-200/80 rounded-2xl shadow-sm focus-within:ring-2 focus-within:ring-emerald-500/10 transition-all">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Votre adresse e-mail professionnelle ou personnelle"
                className="w-full px-4 py-3 text-slate-800 text-sm bg-transparent outline-none border-0 focus:ring-0 placeholder:text-slate-400"
              />
              <button 
                type="submit"
                className="w-full sm:w-auto shrink-0 bg-slate-950 hover:bg-slate-850 active:scale-98 text-white text-sm px-6 py-3.5 rounded-xl font-semibold transition-all shadow-md"
              >
                {isSubmitted ? "C'est noté !" : "Recevoir mon accès"}
              </button>
            </div>
            
            <AnimatePresence>
              {isSubmitted && (
                <motion.p 
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="text-emerald-600 text-xs font-semibold mt-3"
                >
                  ✓ Merci ! Vous êtes désormais inscrit en priorité pour l'accès bêta.
                </motion.p>
              )}
            </AnimatePresence>
          </motion.form>

          <motion.p 
            variants={fadeInUp}
            className="text-xs text-slate-400 font-medium"
          >
            Essai gratuit de 14 jours • Aucun moyen de paiement requis • Résiliation en un clic
          </motion.p>
        </motion.div>
      </section>

      {}
      {/* PROBLEM SECTION */}
      <section id="concept" className="bg-white py-24 px-6 border-y border-slate-100">
        <div className="max-w-5xl mx-auto">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
            className="text-center space-y-4 max-w-2xl mx-auto"
          >
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Pourquoi bien manger est devenu un travail à plein temps.
            </h2>
            <p className="text-slate-500 text-base">
              L'impasse nutritionnelle et financière moderne : concilier macros de qualité et maîtrise de son budget relève souvent du casse-tête quotidien.
            </p>
          </motion.div>

          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="grid md:grid-cols-3 gap-8 mt-16"
          >
            {/* Card 1 */}
            <motion.div 
              variants={fadeInUp}
              className="p-8 bg-slate-50 rounded-2xl border border-slate-100/80 hover:bg-slate-50/50 transition-colors group"
            >
              <div className="w-12 h-12 bg-emerald-100/70 text-emerald-800 rounded-xl flex items-center justify-center font-bold mb-6 text-lg transition-transform group-hover:scale-105 duration-300">
                01
              </div>
              <h3 className="font-bold text-lg text-slate-900">La dispersion des prix</h3>
              <p className="text-slate-600 mt-3 leading-relaxed text-sm">
                Les prix d'un même ingrédient sain fluctuent de près de 35% d'un magasin à l'autre. Sans automatisation, réaliser l'économie optimale est impossible au quotidien.
              </p>
            </motion.div>

            {/* Card 2 */}
            <motion.div 
              variants={fadeInUp}
              className="p-8 bg-slate-50 rounded-2xl border border-slate-100/80 hover:bg-slate-50/50 transition-colors group"
            >
              <div className="w-12 h-12 bg-emerald-100/70 text-emerald-800 rounded-xl flex items-center justify-center font-bold mb-6 text-lg transition-transform group-hover:scale-105 duration-300">
                02
              </div>
              <h3 className="font-bold text-lg text-slate-900">Le fardeau de la planification</h3>
              <p className="text-slate-600 mt-3 leading-relaxed text-sm">
                Établir ses menus, calculer ses macronutriments (P/G/L) et générer la liste de courses correspondante exige des heures de micro-gestion fatigantes.
              </p>
            </motion.div>

            {/* Card 3 */}
            <motion.div 
              variants={fadeInUp}
              className="p-8 bg-slate-50 rounded-2xl border border-slate-100/80 hover:bg-slate-50/50 transition-colors group"
            >
              <div className="w-12 h-12 bg-emerald-100/70 text-emerald-800 rounded-xl flex items-center justify-center font-bold mb-6 text-lg transition-transform group-hover:scale-105 duration-300">
                03
              </div>
              <h3 className="font-bold text-lg text-slate-900">La fatigue décisionnelle</h3>
              <p className="text-slate-600 mt-3 leading-relaxed text-sm">
                L'absence d'organisation mène inévitablement au gaspillage alimentaire et aux repas de dernière minute : des solutions industrielles chères et peu nutritives.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {}
      {/* FEATURE 1: MEAL & MACROS INTERACTIVE SIMULATOR */}
      <section id="simulateur" className="py-24 px-6 bg-slate-50/40">
        <div className="max-w-4xl mx-auto">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
            className="text-center mb-16 space-y-4"
          >
            <h2 className="text-3xl font-bold text-slate-900 tracking-tight sm:text-4xl">
              Votre plan alimentaire, sculpté par vos achats.
            </h2>
            <p className="text-slate-500 max-w-xl mx-auto text-base">
              NutriCart ne se limite pas à trier vos courses. Notre moteur d'analyse convertit instantanément vos aliments achetés en plans de repas personnalisés.
            </p>
          </motion.div>

          <div className="bg-white rounded-3xl border border-slate-200/80 shadow-md overflow-hidden">
            {/* Tabs Header with sliding pill effect */}
            <div className="flex border-b border-slate-100 p-2 gap-1 bg-slate-50">
              {[
                { id: "petit_dejeuner" as MealTab, label: "Petit-déjeuner" },
                { id: "dejeuner" as MealTab, label: "Déjeuner" },
                { id: "diner" as MealTab, label: "Dîner" }
              ].map((tab) => {
                const isActive = activeMealTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveMealTab(tab.id)}
                    className="relative flex-1 py-3 text-sm font-medium transition-colors outline-none rounded-2xl"
                  >
                    {isActive && (
                      <motion.div 
                        layoutId="activeTabPill"
                        className="absolute inset-0 bg-white border border-slate-200 shadow-sm rounded-2xl"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      />
                    )}
                    <span className={`relative z-10 transition-colors duration-200 ${isActive ? "text-emerald-700 font-semibold" : "text-slate-500 hover:text-slate-800"}`}>
                      {tab.label}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Tab Content area with fluid transition and slide */}
            <div className="p-8 md:p-12 min-h-[380px] flex flex-col justify-between">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeMealTab}
                  initial={{ opacity: 0, x: 15 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -15 }}
                  transition={{ duration: 0.35, ease: easeExpo }}
                  className="space-y-8"
                >
                  <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                    <div className="space-y-2">
                      <span className="text-xs font-bold uppercase tracking-widest text-emerald-600">Recommandation personnalisée</span>
                      <h3 className="text-2.5xl font-extrabold text-slate-950 tracking-tight">
                        {mealPlans[activeMealTab].name}
                      </h3>
                      <p className="text-slate-500 text-sm leading-relaxed max-w-2xl">
                        {mealPlans[activeMealTab].desc}
                      </p>
                    </div>
                    <div className="bg-slate-950 text-white px-5 py-3 rounded-2xl font-bold text-lg shadow-sm">
                      {mealPlans[activeMealTab].cals} Kcal
                    </div>
                  </div>

                  {/* Ingredients Tag Cloud */}
                  <div>
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Ingrédients exploités</h4>
                    <div className="flex flex-wrap gap-2">
                      {mealPlans[activeMealTab].ingredients.map((ing: string, i: number) => (
                        <span key={i} className="px-3.5 py-1.5 bg-slate-50 border border-slate-100 text-slate-700 rounded-lg text-xs font-medium">
                          • {ing}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Progress / Macro Bar Display */}
                  <div className="grid grid-cols-3 gap-4 pt-4 border-t border-slate-100">
                    <div className="bg-rose-50/50 border border-rose-100 rounded-2xl p-4 transition-all hover:bg-rose-50">
                      <span className="text-rose-800 text-xs font-bold uppercase tracking-wider">Protéines</span>
                      <p className="text-3xl font-black text-rose-950 mt-1">{mealPlans[activeMealTab].macros.p}</p>
                    </div>
                    <div className="bg-amber-50/50 border border-amber-100 rounded-2xl p-4 transition-all hover:bg-amber-50">
                      <span className="text-amber-800 text-xs font-bold uppercase tracking-wider">Glucides</span>
                      <p className="text-3xl font-black text-amber-950 mt-1">{mealPlans[activeMealTab].macros.g}</p>
                    </div>
                    <div className="bg-sky-50/50 border border-sky-100 rounded-2xl p-4 transition-all hover:bg-sky-50">
                      <span className="text-sky-800 text-xs font-bold uppercase tracking-wider">Lipides</span>
                      <p className="text-3xl font-black text-sky-950 mt-1">{mealPlans[activeMealTab].macros.l}</p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {}
      {/* FEATURE 2 : PREMIUM AI VISION TECHNOLOGY */}
      <section id="vision" className="bg-slate-950 py-24 px-6 text-white relative overflow-hidden">
        {/* Subtle background glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-emerald-500/5 blur-[120px] pointer-events-none"></div>

        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="space-y-6"
          >
            <motion.div 
              variants={fadeInUp}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-bold uppercase tracking-wider"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
              </svg>
              Exclusivité Plans Pro & Élite
            </motion.div>
            
            <motion.h2 
              variants={fadeInUp}
              className="text-3xl md:text-5xl font-black tracking-tight leading-tight"
            >
              Photographiez.<br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-green-400">
                L'IA analyse le reste.
              </span>
            </motion.h2>
            
            <motion.p 
              variants={fadeInUp}
              className="text-slate-400 text-base md:text-lg leading-relaxed font-normal"
            >
              Saisir manuellement vos aliments est une source constante d'abandon. Prenez simplement votre plat ou votre panier en photo. Notre moteur d'analyse visuelle reconstructive déduit les volumes, détecte les aliments clés et comptabilise vos macros avec précision.
            </motion.p>
            
            <motion.div 
              variants={staggerContainer}
              className="space-y-4 pt-4"
            >
              {[
                { title: "Identification multi-sources :", text: "Reconnaît les plats cuisinés maison, sauces et aliments bruts." },
                { title: "Estimation des masses en 3D :", text: "L'IA extrapole le volume pour estimer le poids sans balance." },
                { title: "Synchronisation instantanée :", text: "Ajuste automatiquement vos quotas caloriques dans votre application." }
              ].map((item, i: number) => (
                <motion.div variants={fadeInUp} key={i} className="flex gap-4 items-start">
                  <div className="mt-1 w-5 h-5 rounded-full bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center shrink-0">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  </div>
                  <p className="text-slate-300 text-sm">
                    <strong className="text-white font-semibold">{item.title}</strong> {item.text}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* AI Scanner Simulation Theater (Visual Side) */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: easeExpo }}
            className="relative"
          >
            <div className="bg-slate-900 rounded-3xl border border-slate-800 aspect-square relative overflow-hidden shadow-2xl flex items-center justify-center">
              
              {/* Plate Background Mockup */}
              <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-orange-400 via-slate-950 to-slate-950"></div>
              <div className="w-56 h-56 md:w-72 md:h-72 rounded-full border border-slate-800/80 absolute flex items-center justify-center">
                <div className="w-48 h-48 md:w-60 md:h-60 rounded-full border border-dashed border-slate-800/40" />
              </div>

              {/* Scanning Active Green Bar */}
              <motion.div 
                className="absolute left-0 right-0 h-0.5 bg-emerald-500 shadow-[0_0_20px_rgba(16,185,129,0.8)] z-20"
                animate={{ top: ["8%", "92%", "8%"] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              />

              {/* Scanning crosshairs */}
              <div className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none opacity-20">
                <div className="w-3/4 h-3/4 border border-dashed border-white/60 rounded-2xl" />
              </div>

              {/* Floating food recognition popup 1 */}
              <motion.div 
                className="absolute top-[22%] left-[12%] bg-slate-950/80 backdrop-blur-md border border-slate-800 px-4 py-3 rounded-2xl shadow-xl z-30"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: [0, 1, 1, 0], y: [10, 0, 0, -10] }}
                transition={{ duration: 4, repeat: Infinity, delay: 0.2 }}
              >
                 <div className="flex items-center gap-2 mb-1">
                   <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></div>
                   <p className="text-white font-bold text-sm">Pavé de Saumon</p>
                 </div>
                 <p className="text-slate-400 text-xs pl-4">180g • 38g Prot • 360 Kcal</p>
              </motion.div>

              {/* Floating food recognition popup 2 */}
              <motion.div 
                className="absolute bottom-[28%] right-[10%] bg-slate-950/80 backdrop-blur-md border border-slate-800 px-4 py-3 rounded-2xl shadow-xl z-30"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: [0, 1, 1, 0], y: [10, 0, 0, -10] }}
                transition={{ duration: 4, repeat: Infinity, delay: 2.2 }}
              >
                 <div className="flex items-center gap-2 mb-1">
                   <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></div>
                   <p className="text-white font-bold text-sm">Quinoa aux herbes</p>
                 </div>
                 <p className="text-slate-400 text-xs pl-4">130g • 29g Glu • 172 Kcal</p>
              </motion.div>

            </div>
          </motion.div>

        </div>
      </section>

      {}
      {/* PRICING */}
      <section id="tarifs" className="bg-slate-50/60 py-24 px-6 border-y border-slate-100">
        <div className="max-w-6xl mx-auto text-center">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
            className="space-y-4 mb-16"
          >
            <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight sm:text-4xl">
              Un investissement amorti dès votre première semaine.
            </h2>
            <p className="text-slate-500 max-w-xl mx-auto text-base">
              Nos membres économisent en moyenne 84 € par mois sur leur panier de courses tout en optimisant leurs objectifs de santé.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 mt-16 max-w-5xl mx-auto text-left items-stretch">
            
            {/* Free Plan */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: easeExpo }}
              className="p-8 bg-white rounded-3xl shadow-sm border border-slate-200/80 hover:border-emerald-500/40 transition-all duration-300 flex flex-col justify-between"
            >
              <div className="space-y-6">
                <div>
                  <h3 className="font-semibold text-slate-500 text-xs uppercase tracking-widest">Plan Essentiel</h3>
                  <p className="text-4xl font-extrabold text-slate-900 mt-4">0€<span className="text-sm text-slate-400 font-normal">/mois</span></p>
                </div>
                <div className="h-px bg-slate-100" />
                <ul className="space-y-4 text-slate-600 text-sm">
                  <li className="flex items-center gap-3">
                    <span className="text-emerald-500">✓</span> Scan de codes-barres standard
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="text-emerald-500">✓</span> Comparaison locale basique
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="text-emerald-500">✓</span> Génération d'un panier unique
                  </li>
                </ul>
              </div>
              <button className="mt-8 w-full py-3.5 rounded-xl border border-slate-200 text-slate-700 font-semibold hover:bg-slate-50 transition-colors">
                Démarrer gratuitement
              </button>
            </motion.div>

            {/* Pro Plan (Most Popular) */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1, ease: easeExpo }}
              className="p-8 bg-slate-950 text-white rounded-3xl shadow-xl relative flex flex-col justify-between border border-slate-800 md:-translate-y-4"
            >
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-gradient-to-r from-green-500 to-emerald-500 text-white px-4 py-1.5 rounded-full text-2xs font-bold uppercase tracking-widest shadow-md">
                RECOMMANDÉ
              </div>
              
              <div className="space-y-6">
                <div>
                  <h3 className="font-semibold text-slate-400 text-xs uppercase tracking-widest">Plan Pro</h3>
                  <p className="text-4xl font-extrabold text-white mt-4">4,99€<span className="text-sm text-slate-500 font-normal">/mois</span></p>
                </div>
                <div className="h-px bg-slate-800" />
                <ul className="space-y-4 text-slate-300 text-sm">
                  <li className="flex items-center gap-3 text-white font-medium">
                    <span className="text-emerald-400">✦</span> NutriVision AI (Scan d'assiette)
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="text-emerald-400">✓</span> Moteur d'allocation des macros
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="text-emerald-400">✓</span> Optimisation automatique multicartes
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="text-emerald-400">✓</span> Synchronisation Drive supermarchés
                  </li>
                </ul>
              </div>
              <button className="mt-8 w-full py-3.5 rounded-xl bg-gradient-to-r from-green-500 to-emerald-500 text-white font-semibold hover:opacity-90 transition-opacity shadow-md shadow-emerald-500/10">
                Essayer gratuitement
              </button>
            </motion.div>

            {/* Elite Plan */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2, ease: easeExpo }}
              className="p-8 bg-white rounded-3xl shadow-sm border border-slate-200/80 hover:border-emerald-500/40 transition-all duration-300 flex flex-col justify-between"
            >
              <div className="space-y-6">
                <div>
                  <h3 className="font-semibold text-slate-500 text-xs uppercase tracking-widest">Élite & Famille</h3>
                  <p className="text-4xl font-extrabold text-slate-900 mt-4">9,99€<span className="text-sm text-slate-400 font-normal">/mois</span></p>
                </div>
                <div className="h-px bg-slate-100" />
                <ul className="space-y-4 text-slate-600 text-sm">
                  <li className="flex items-center gap-3">
                    <span className="text-emerald-500">✓</span> Multi-profils (Couples, Enfants)
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="text-emerald-500">✓</span> Prise en compte stricte des allergies
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="text-emerald-500">✓</span> Accès anticipé aux fonctionnalités IA
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="text-emerald-500">✓</span> Rapports PDF mensuels téléchargeables
                  </li>
                </ul>
              </div>
              <button className="mt-8 w-full py-3.5 rounded-xl border border-slate-200 text-slate-700 font-semibold hover:bg-slate-50 transition-colors">
                Découvrir l'offre
              </button>
            </motion.div>

          </div>
        </div>
      </section>

      {}
      {/* FINAL CTA */}
      <section className="py-24 px-6 text-center">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: easeExpo }}
          className="max-w-4xl mx-auto bg-slate-950 text-white rounded-[2.5rem] p-10 md:p-16 relative overflow-hidden shadow-2xl"
        >
          {/* Decorative glow element */}
          <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-emerald-500/10 blur-[80px] pointer-events-none" />

          <div className="space-y-6 max-w-2xl mx-auto relative z-10">
            <h2 className="text-3xl md:text-4.5xl font-extrabold tracking-tight leading-none">
              Simplifiez votre quotidien dès aujourd'hui.
            </h2>
            <p className="text-slate-400 text-sm md:text-base leading-relaxed">
              Rejoignez des milliers de sportifs, de professionnels occupés et de familles qui ont choisi de ne plus sacrifier leur capital santé sur l'autel de l'inflation.
            </p>
            <div className="pt-4">
              <button className="bg-white hover:bg-slate-100 text-slate-950 px-8 py-4 rounded-xl font-bold text-sm transition-all shadow-md active:scale-98">
                Créer mon compte sans frais
              </button>
            </div>
            <p className="text-2xs text-slate-500 font-medium">
              Satisfait ou remboursé • Assistance 7j/7 par des nutritionnistes diplômés
            </p>
          </div>
        </motion.div>
      </section>

      {}
      {/* FOOTER */}
      <footer className="bg-white text-[#0F172A] border-t border-slate-100 py-16 px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-10 mb-12">
          <div className="space-y-4 col-span-2">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded bg-emerald-600 flex items-center justify-center">
                <span className="text-white font-bold text-xs">N</span>
              </div>
              <span className="font-extrabold tracking-tight text-lg text-slate-900">NutriCart</span>
            </div>
            <p className="text-slate-500 text-xs max-w-sm leading-relaxed">
              NutriCart applique des modèles mathématiques de pointe et des algorithmes d'optimisation locale pour aligner vos macros quotidiennes avec les meilleures dynamiques de marché de vos enseignes.
            </p>
          </div>
          
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Technologie</h4>
            <ul className="space-y-2 text-xs text-slate-600 font-medium">
              <li><a href="#concept" className="hover:text-slate-900 transition-colors">Optimisation de panier</a></li>
              <li><a href="#simulateur" className="hover:text-slate-900 transition-colors">Générateur de repas</a></li>
              <li><a href="#vision" className="hover:text-slate-900 transition-colors">NutriVision AI</a></li>
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Société</h4>
            <ul className="space-y-2 text-xs text-slate-600 font-medium">
              <li><a href="#" className="hover:text-slate-900 transition-colors">Notre Manifeste</a></li>
              <li><a href="#" className="hover:text-slate-900 transition-colors">Mentions Légales</a></li>
              <li><a href="#" className="hover:text-slate-900 transition-colors">Politique de Confidentialité</a></li>
            </ul>
          </div>
        </div>

        <div className="max-w-6xl mx-auto pt-8 border-t border-slate-100 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-slate-400">
          <p>© 2026 NutriCart SAS. Tous droits réservés.</p>
          <p>Conçu pour l'excellence nutritionnelle et budgétaire.</p>
        </div>
      </footer>
    </div>
  );
}