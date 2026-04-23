/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, MapPin, Clock, Flower2, ChevronDown, Send, Quote } from 'lucide-react';

interface Review {
  id: number;
  name: string;
  rating: number;
  comment: string;
  created_at: string;
}

export default function App() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [newReview, setNewReview] = useState({ name: '', rating: 5, comment: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [hoveredStar, setHoveredStar] = useState(0);

  useEffect(() => {
    fetchReviews();
  }, []);

  const fetchReviews = async () => {
    try {
      const res = await fetch('/api/reviews');
      const data = await res.json();
      setReviews(data);
    } catch (err) {
      console.error('Error fetching reviews:', err);
    }
  };

  const handleSubmitReview = async (e: FormEvent) => {
    e.preventDefault();
    if (!newReview.comment) return;

    setIsSubmitting(true);
    try {
      const res = await fetch('/api/reviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ rating: newReview.rating, comment: newReview.comment }),
      });
      if (res.ok) {
        setNewReview({ name: '', rating: 5, comment: '' });
        fetchReviews();
      }
    } catch (err) {
      console.error('Error submitting review:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen selection:bg-sage/20 relative">
      {/* Global Background */}
      <div className="fixed inset-0 z-[-1] opacity-[0.03] pointer-events-none">
        <img 
          src="https://image2url.com/r2/default/images/1772310302247-fa3b7189-0ed0-4042-96d6-af340a8f6833.jpg" 
          alt="" 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
      </div>

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass-nav">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Flower2 className="text-sage w-6 h-6" />
            <span className="font-serif text-xl tracking-tight">Le Vieux Carré</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium uppercase tracking-widest">
            <button onClick={() => scrollTo('hero')} className="hover:text-sage transition-colors">Accueil</button>
            <button onClick={() => scrollTo('menu')} className="hover:text-sage transition-colors">Le Menu</button>
            <button onClick={() => scrollTo('sommelier')} className="hover:text-sage transition-colors">Vins</button>
            <button onClick={() => scrollTo('avis')} className="hover:text-sage transition-colors">Avis</button>
          </div>
          <button 
            onClick={() => scrollTo('avis')}
            className="bg-pink text-white px-6 py-2 rounded-full text-sm font-medium hover:bg-pink/90 transition-all shadow-lg shadow-pink/20"
          >
            Laisser un avis
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="hero" className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <video 
            autoPlay 
            muted 
            loop 
            playsInline
            className="w-full h-full object-cover opacity-40 scale-100"
          >
            <source src="https://www.image2url.com/r2/default/videos/1776974913185-e986586e-96a8-426d-93e7-fd54d567a7cf.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-b from-offwhite/50 via-transparent to-offwhite"></div>
        </div>

        <div className="relative z-10 text-center px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            <span className="text-sage font-medium tracking-[0.3em] uppercase text-sm mb-4 block">Lycée Hôtelier de La Rochelle</span>
            <h1 className="text-7xl md:text-9xl font-serif mb-6 tracking-tight text-sage">Le Vieux Carré</h1>
            <p className="text-3xl md:text-5xl text-script text-pink mb-12">
              Printemps & Art Floral — 28 Avril
            </p>
            <button 
              onClick={() => scrollTo('menu')}
              className="group flex flex-col items-center gap-4 mx-auto"
            >
              <span className="text-xs uppercase tracking-[0.2em] font-semibold text-anthracite/40 group-hover:text-sage transition-colors">Découvrir l'expérience</span>
              <ChevronDown className="w-5 h-5 text-sage animate-bounce" />
            </button>
          </motion.div>
        </div>
      </section>

      {/* Menu Section */}
      <section id="menu" className="py-32 px-6 max-w-7xl mx-auto relative">
        <div className="text-center mb-20">
          <div className="flex flex-col items-center justify-center">
            <span className="text-script text-6xl text-sage -mb-4">Menu</span>
            <h2 className="text-5xl md:text-6xl text-sage font-bold tracking-widest uppercase">Du Jour</h2>
          </div>
          <div className="w-24 h-px bg-pink/30 mx-auto mt-6"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Amuse Bouche */}
          <motion.div 
            whileInView={{ opacity: 1, y: 0 }}
            initial={{ opacity: 0, y: 20 }}
            viewport={{ once: true }}
            className="menu-card text-center relative overflow-hidden flex flex-col"
          >
            <Flower2 className="absolute -top-4 -right-4 w-16 h-16 text-pink/5 rotate-12" />
            <span className="text-sage text-xs font-bold uppercase tracking-widest mb-4 block">L'Amuse Bouche</span>
            <h3 className="text-2xl mb-4">Panna cotta crémeuse au chèvre</h3>
            <p className="text-anthracite/60 leading-relaxed text-sm mb-6 flex-grow">
              Dressée sur un fond de radis croquant au pesto, recouverte d’un coulis de betterave et d’une tuile croustillante au parmesan.
            </p>
            <div className="aspect-[4/3] rounded-xl overflow-hidden mb-6">
              <img 
                src="https://i.postimg.cc/L8vxYH7w/Whats-App-Image-2026-04-23-at-21-33-01-(3).jpg" 
                alt="Amuse Bouche" 
                className="w-full h-full object-cover scale-100 hover:scale-110 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="w-12 h-px bg-pink/20 mx-auto"></div>
          </motion.div>

          {/* Entrée */}
          <motion.div 
            whileInView={{ opacity: 1, y: 0 }}
            initial={{ opacity: 0, y: 20 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="menu-card text-center relative overflow-hidden flex flex-col"
          >
            <Flower2 className="absolute -top-4 -left-4 w-16 h-16 text-pink/5 -rotate-12" />
            <span className="text-sage text-xs font-bold uppercase tracking-widest mb-4 block">L'Entrée</span>
            <h3 className="text-2xl mb-4">L'Œuf Parfait</h3>
            <p className="text-anthracite/60 leading-relaxed text-sm mb-6 flex-grow">
              Cuit à basse température, au cœur d’un nid d’asperges blanches et vertes de saison. Accompagné d’une mousseline légère au siphon citronnée et d’un sablé parmesan croustillant.
            </p>
            <div className="aspect-[4/3] rounded-xl overflow-hidden mb-6">
              <img 
                src="https://i.postimg.cc/x1g6J0hY/Whats-App-Image-2026-04-23-at-21-33-01-(1).jpg" 
                alt="Entrée" 
                className="w-full h-full object-cover scale-100 hover:scale-110 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="w-12 h-px bg-pink/20 mx-auto"></div>
          </motion.div>

          {/* Plat */}
          <motion.div 
            whileInView={{ opacity: 1, y: 0 }}
            initial={{ opacity: 0, y: 20 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="menu-card text-center relative overflow-hidden flex flex-col"
          >
            <Flower2 className="absolute -bottom-4 -right-4 w-16 h-16 text-pink/5 -rotate-12" />
            <span className="text-sage text-xs font-bold uppercase tracking-widest mb-4 block">Le Plat</span>
            <h3 className="text-2xl mb-4">Mignon de Porc aux Crevettes</h3>
            <p className="text-anthracite/60 leading-relaxed text-sm mb-6 flex-grow">
              Mignon juteux farci aux crevettes, accompagné de légumes de saison (carottes fanes glacées, navets fondants, pommes grenailles) et sauce profonde aux crustacés.
            </p>
            <div className="aspect-[4/3] rounded-xl overflow-hidden mb-6">
              <img 
                src="https://i.postimg.cc/dVn5kqpF/Whats-App-Image-2026-04-23-at-21-33-01.jpg" 
                alt="Plat" 
                className="w-full h-full object-cover scale-125 hover:scale-135 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="w-12 h-px bg-pink/20 mx-auto"></div>
          </motion.div>

          {/* Dessert */}
          <motion.div 
            whileInView={{ opacity: 1, y: 0 }}
            initial={{ opacity: 0, y: 20 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="menu-card text-center relative overflow-hidden flex flex-col"
          >
            <Flower2 className="absolute -bottom-4 -left-4 w-16 h-16 text-pink/5 -rotate-45" />
            <span className="text-sage text-xs font-bold uppercase tracking-widest mb-4 block">Le Dessert</span>
            <h3 className="text-2xl mb-4">Dacquoise & Citron</h3>
            <p className="text-anthracite/60 leading-relaxed text-sm mb-6 flex-grow">
              Dacquoise croquante, crème citron onctueuse, avec ses fraises et sa touche de framboise coulis fruits rouges.
            </p>
            <div className="aspect-[4/3] rounded-xl overflow-hidden mb-6">
              <img 
                src="https://i.postimg.cc/rwgf0838/Whats-App-Image-2026-04-23-at-21-33-01-(2).jpg" 
                alt="Dessert" 
                className="w-full h-full object-cover scale-100 hover:scale-110 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="w-12 h-px bg-pink/20 mx-auto"></div>
          </motion.div>
        </div>
        <div className="mt-16 text-center space-y-2">
          <p className="text-xl font-serif text-sage italic">Menu — 24€</p>
          <p className="text-xs uppercase tracking-[0.2em] text-sage/60">
            Hors Boissons
          </p>
        </div>
      </section>

      {/* Sommelier Section */}
      <section id="sommelier" className="bg-white/30 backdrop-blur-sm py-32 px-6 relative overflow-hidden">
        <Flower2 className="absolute top-20 -left-10 w-64 h-64 text-pink/5 -rotate-12" />
        <Flower2 className="absolute bottom-20 -right-10 w-64 h-64 text-pink/5 rotate-45" />
        
        <div className="max-w-5xl mx-auto relative z-10 text-center">
          <motion.div
            whileInView={{ opacity: 1 }}
            initial={{ opacity: 0 }}
            viewport={{ once: true }}
          >
            <div className="flex flex-col items-center justify-center mb-8">
              <span className="text-script text-7xl text-sage -mb-6">La</span>
              <h2 className="text-5xl md:text-7xl text-sage font-bold tracking-[0.2em] uppercase">Cave</h2>
              <div className="w-24 h-px bg-pink/30 mt-8"></div>
            </div>

            <div className="flex justify-end gap-12 max-w-5xl mx-auto mb-12 px-6 text-[10px] uppercase tracking-widest text-sage/40 font-bold border-b border-sage/5 pb-4">
              <div className="flex flex-col md:flex-row gap-8">
                <span>La Bouteille (75cl)</span>
              </div>
            </div>
            
            <div className="grid md:grid-cols-2 gap-x-16 gap-y-24 text-left">
              {/* Vins Blancs */}
              <div className="space-y-10">
                <h3 className="text-script text-5xl text-pink/80 mb-6">Vins Blancs</h3>
                <div className="space-y-8">
                  <div className="group border-b border-sage/10 pb-6 transition-colors">
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-serif text-xl text-anthracite group-hover:text-sage transition-colors leading-tight pr-4">Saint-Péray, Domaine Durand 2021</h4>
                      <div className="flex gap-8 text-right shrink-0 pt-1">
                        <span className="text-sage font-medium w-10">38 €</span>
                      </div>
                    </div>
                    <p className="text-[10px] uppercase tracking-widest text-sage font-bold mb-3 italic">Accord Œuf Parfait & Asperges</p>
                    <p className="text-sm text-anthracite/60 leading-relaxed italic">Marsanne/Roussanne → rondeur et gras qui épousent la mousseline, tout en gardant assez de fraîcheur pour l’asperge.</p>
                  </div>
                  <div className="group border-b border-sage/10 pb-6 transition-colors">
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-serif text-xl text-anthracite group-hover:text-sage transition-colors leading-tight pr-4">Condrieu, Domaine Pichon 2022</h4>
                      <div className="flex gap-8 text-right shrink-0 pt-1">
                        <span className="text-sage font-medium w-10">44 €</span>
                      </div>
                    </div>
                    <p className="text-[10px] uppercase tracking-widest text-sage font-bold mb-3 italic">Accord Mignon de Porc & Crustacés</p>
                    <p className="text-sm text-anthracite/60 leading-relaxed italic">Notes de fleurs blanches, d’abricot et de pêche. Une bonne rondeur en bouche, élégant avec une belle fraîcheur.</p>
                  </div>
                </div>
              </div>

              {/* Vin Rosé */}
              <div className="space-y-10">
                <h3 className="text-script text-5xl text-pink/80 mb-6">Vin Rosé</h3>
                <div className="space-y-8">
                  <div className="group border-b border-sage/10 pb-6 transition-colors">
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-serif text-xl text-anthracite group-hover:text-sage transition-colors leading-tight pr-4">Bandol, Domaine de Terrebrune 2022 BIO</h4>
                      <div className="flex gap-8 text-right shrink-0 pt-1">
                        <span className="text-sage font-medium w-10">35 €</span>
                      </div>
                    </div>
                    <p className="text-[10px] uppercase tracking-widest text-sage font-bold mb-3 italic">Alternative sur le Plat</p>
                    <p className="text-sm text-anthracite/60 leading-relaxed italic">Rosé structuré avec assez de matière pour le porc et une belle fraîcheur pour la crevette.</p>
                  </div>
                </div>
              </div>

              {/* Vins Rouges */}
              <div className="space-y-10">
                <h3 className="text-script text-5xl text-pink/80 mb-6">Vins Rouges</h3>
                <div className="space-y-8">
                  <div className="group border-b border-sage/10 pb-6 transition-colors">
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-serif text-xl text-anthracite group-hover:text-sage transition-colors leading-tight pr-4">Bourgogne Pinot Noir, Domaine Olivier 2022</h4>
                      <div className="flex gap-8 text-right shrink-0 pt-1">
                        <span className="text-sage font-medium w-10">31 €</span>
                      </div>
                    </div>
                    <p className="text-[10px] uppercase tracking-widest text-sage font-bold mb-3 italic">Rouge léger pour le porc</p>
                    <p className="text-sm text-anthracite/60 leading-relaxed italic">Tanins souples et fruit frais, fonctionne très bien avec le mignon sans écraser la crevette.</p>
                  </div>
                  <div className="group border-b border-sage/10 pb-6 transition-colors">
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-serif text-xl text-anthracite group-hover:text-sage transition-colors leading-tight pr-4">Saint-Joseph, Lautaret, Domaine Durand 2021</h4>
                      <div className="flex gap-8 text-right shrink-0 pt-1">
                        <span className="text-sage font-medium w-10">38 €</span>
                      </div>
                    </div>
                    <p className="text-[10px] uppercase tracking-widest text-sage font-bold mb-3 italic">Rouge structuré (Syrah)</p>
                    <p className="text-sm text-anthracite/60 leading-relaxed italic">Nez élégant de fruits noirs, notes poivrées et florales. Tanins soyeux et belle structure, raffinement pur.</p>
                  </div>
                </div>
              </div>

              {/* Bulles & Effervescents */}
              <div className="space-y-10">
                <h3 className="text-script text-5xl text-pink/80 mb-6">Bulles & Effervescents</h3>
                <div className="space-y-8">
                  <div className="group border-b border-sage/10 pb-6 transition-colors">
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-serif text-xl text-anthracite group-hover:text-sage transition-colors leading-tight pr-4">Crémant d'Alsace, Domaine Anstotz BIO</h4>
                      <div className="flex gap-8 text-right shrink-0 pt-1">
                        <span className="text-sage font-medium w-10">25 €</span>
                      </div>
                    </div>
                    <p className="text-[10px] uppercase tracking-widest text-sage font-bold mb-3 italic">Vivacité & Fraîcheur</p>
                    <p className="text-sm text-anthracite/60 leading-relaxed italic">Bulles délicates, notes fraîches et fruitées. S’accorde parfaitement avec la finesse du dessert.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Cocktails Section */}
            <div className="mt-32 pt-16 border-t border-sage/10 grid grid-cols-2 gap-8 max-w-3xl mx-auto">
              <div className="text-center group">
                <span className="block text-script text-5xl text-sage mb-2 group-hover:text-pink transition-colors">Cocktail</span>
                <span className="block text-xs uppercase tracking-widest text-anthracite/40 mb-3">Ibiscus Margarita</span>
                <span className="font-serif text-3xl text-anthracite/60">6 €</span>
                <div className="w-12 h-px bg-pink/20 mx-auto mt-6 group-hover:w-20 transition-all duration-500"></div>
              </div>
              <div className="text-center group">
                <span className="block text-script text-5xl text-sage mb-2 group-hover:text-pink transition-colors">Mocktail</span>
                <span className="block text-xs uppercase tracking-widest text-anthracite/40 mb-3">Virgin Morito Fraise Basilic</span>
                <span className="font-serif text-3xl text-anthracite/60">5 €</span>
                <div className="w-12 h-px bg-pink/20 mx-auto mt-6 group-hover:w-20 transition-all duration-500"></div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Reviews Section */}
      <section id="avis" className="py-32 px-6 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-20">
          {/* Form */}
          <div>
            <h2 className="text-4xl mb-4">Votre Expérience</h2>
            <p className="text-anthracite/60 mb-10">Partagez votre ressenti sur cette escale gastronomique.</p>
            
            <form onSubmit={handleSubmitReview} className="space-y-6">
              <div>
                <label className="block text-xs uppercase tracking-widest font-bold mb-2">Note</label>
                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5].map(star => (
                    <Star 
                      key={star}
                      className={`w-6 h-6 cursor-pointer transition-all ${
                        (hoveredStar || newReview.rating) >= star ? 'fill-sage text-sage' : 'text-anthracite/20'
                      }`}
                      onMouseEnter={() => setHoveredStar(star)}
                      onMouseLeave={() => setHoveredStar(0)}
                      onClick={() => setNewReview({...newReview, rating: star})}
                    />
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-widest font-bold mb-2">Commentaire</label>
                <textarea 
                  value={newReview.comment}
                  onChange={e => setNewReview({...newReview, comment: e.target.value})}
                  className="w-full bg-white border border-anthracite/10 rounded-lg px-4 py-3 h-32 focus:outline-none focus:border-sage transition-colors resize-none"
                  placeholder="Un moment d'exception..."
                  required
                ></textarea>
              </div>

              <button 
                type="submit" 
                disabled={isSubmitting}
                className="btn-primary w-full flex items-center justify-center gap-2"
              >
                {isSubmitting ? 'Envoi en cours...' : (
                  <>
                    Envoyer mon avis
                    <Send className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          </div>

          {/* List */}
          <div className="space-y-8">
            <h3 className="text-2xl font-serif mb-8">Derniers Témoignages</h3>
            <AnimatePresence mode="popLayout">
              {reviews.length === 0 ? (
                <p className="text-anthracite/40 italic">Soyez le premier à laisser un avis.</p>
              ) : (
                reviews.slice(1).map((review, idx) => (
                  <motion.div 
                    key={review.id}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    className="bg-white p-6 rounded-xl border border-anthracite/5 relative"
                  >
                    <Quote className="absolute top-4 right-4 w-8 h-8 text-sage/10" />
                    <div className="flex items-center gap-2 mb-3">
                      <div className="flex">
                        {[1, 2, 3, 4, 5].map(s => (
                          <Star key={s} className={`w-3 h-3 ${s <= review.rating ? 'fill-sage text-sage' : 'text-anthracite/10'}`} />
                        ))}
                      </div>
                      <span className="text-xs text-anthracite/40">•</span>
                      <span className="text-xs font-bold uppercase tracking-widest text-anthracite/60">Avis Client</span>
                    </div>
                    <p className="text-anthracite/70 text-sm italic leading-relaxed">
                      "{review.comment}"
                    </p>
                  </motion.div>
                ))
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-anthracite text-white py-20 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-12">
          <div>
            <div className="flex items-center gap-2 mb-6">
              <Flower2 className="text-sage w-6 h-6" />
              <span className="font-serif text-2xl tracking-tight">Le Vieux Carré</span>
            </div>
            <p className="text-white/50 text-sm leading-relaxed max-w-xs">
              Restaurant d'application du Lycée Hôtelier de La Rochelle. Une expérience culinaire portée par l'excellence de nos étudiants.
            </p>
          </div>
          
          <div className="space-y-4">
            <h4 className="text-xs uppercase tracking-[0.2em] font-bold text-sage">Contact & Accès</h4>
            <div className="flex items-start gap-3 text-sm text-white/70">
              <MapPin className="w-4 h-4 mt-1 text-sage" />
              <p>Lycée Hôtelier de La Rochelle<br />Avenue des Minimes, 17000 La Rochelle</p>
            </div>
            <div className="flex items-start gap-3 text-sm text-white/70">
              <Clock className="w-4 h-4 mt-1 text-sage" />
              <p>Service du midi uniquement<br />12h00 — 14h00</p>
            </div>
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] uppercase tracking-widest text-white/20">
          <p>© 2026 Lycée Hôtelier de La Rochelle — Réalisé par Ulysse</p>
          <p>Design & Gastronomie</p>
        </div>
      </footer>
    </div>
  );
}
