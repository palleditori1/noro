"use client";

import { useState } from 'react';
import Image from 'next/image';
import { Star, Minus, Plus } from 'lucide-react';

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";

const ProductInfo = () => {
  const [quantity, setQuantity] = useState(1);

  const handleQuantityChange = (amount: number) => {
    setQuantity((prev) => Math.max(1, prev + amount));
  };

  return (
    <div className="w-full max-w-lg mx-auto lg:mx-0">
      <div className="flex flex-col space-y-5">
        
        <div className="flex items-center gap-2">
          <div className="flex items-center">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="h-5 w-5 fill-[#FFD700] text-[#FFD700]" strokeWidth={1} />
            ))}
          </div>
          <p className="text-sm text-text-secondary font-body">290 Recensioni</p>
        </div>

        <h1 className="font-display text-[28px] font-bold text-text-primary leading-tight">
          Nala Circle - Arricciacapelli automatico
        </h1>

        <div className="flex items-center gap-3">
          <p className="font-display text-2xl font-bold text-[#10B981]">
            €59
          </p>
          <p className="font-display text-xl font-semibold text-[#ef4444] line-through">
            €130
          </p>
        </div>
        
        <p className="font-body text-base text-text-primary leading-relaxed">
          Pochi minuti e penseranno che sei appena uscita dal parrucchiere. Progettato per ottenere risultati professionali con facilità e velocità, Nala Circle è in grado di regalarti una piega come appena uscita dal parrucchiere anche se non hai manualità. Fa tutto il duro lavoro al posto tuo: nessun movimento strano, cambi lato con un semplice click e grazie a milioni di ioni generati elimini l'effetto crespo ed ottieni capelli morbidi e lucenti. Tutto comodamente da casa.
        </p>

        <div className="space-y-4 pt-4">
          <div className="flex flex-col gap-2">
            <label htmlFor="quantity" className="font-body text-sm font-semibold text-text-primary">Quantity</label>
            <div className="flex items-center border border-input rounded-[4px] w-fit">
              <Button variant="ghost" size="icon" onClick={() => handleQuantityChange(-1)} className="h-12 w-12 rounded-r-none border-r border-input text-gray-400 hover:text-black">
                <Minus className="h-4 w-4" />
              </Button>
              <span className="w-12 text-center font-body text-base font-semibold">{quantity}</span>
              <Button variant="ghost" size="icon" onClick={() => handleQuantityChange(1)} className="h-12 w-12 rounded-l-none border-l border-input text-gray-400 hover:text-black">
                <Plus className="h-4 w-4" />
              </Button>
            </div>
          </div>
          
          <Button className="w-full bg-button-primary text-button-text hover:bg-black/90 rounded-[4px] py-4 h-auto text-base font-semibold font-display tracking-wider">
            ADD TO BAG
          </Button>
          <p className="text-xs text-text-secondary font-body text-center">
            Tax included. <a href="/policies/shipping-policy" className="underline">Shipping</a> calculated at checkout.
          </p>
        </div>

        <div className="bg-secondary border border-border rounded-lg p-5 mt-4 space-y-4">
          <p className="flex items-center gap-2 text-sm font-semibold font-body text-text-primary">
            Spedizione in 24-48 ore
          </p>
          <p className="text-sm font-semibold font-body text-text-primary">
            Pagamento alla consegna
          </p>
        </div>

        <div className="w-full pt-4">
          <Accordion type="multiple" collapsible className="w-full">
            <AccordionItem value="tecnologia" className="border-t border-border">
              <AccordionTrigger className="text-base font-semibold font-display py-4 hover:no-underline text-left">
                Tecnologia
              </AccordionTrigger>
              <AccordionContent className="pt-2 pb-4 text-text-primary/80 font-body text-sm space-y-4">
                <p>Tutti i prodotti Nala sono strumenti di ultima generazione progettati mettendo al primo posto il benessere del capello.</p>
                <ul className="list-disc list-outside pl-5 space-y-2">
                  <li><strong>Materiale:</strong> ceramica (evita shock termico scaldandosi in maniera omogenea e regala un risultato più lucente riducendo i danni)</li>
                  <li><strong>Tecnologia ionica:</strong> genera ioni negativi che neutralizzano quelli positivi limitando così le doppie punte, l'effetto crespo e l'effetto elettrizzato, per risultati visibilmente più sani e lucenti</li>
                  <li><strong>Impostazioni di temperatura per maggiore controllo ed un miglior styling:</strong> da 170°C-190°C-210°C</li>
                  <li><strong>Riscaldamento istantaneo:</strong> pronta in 30 secondi</li>
                  <li><strong>Timer:</strong> ti avvisa quando devi togliere la ciocca per evitare danni da over-heating ed ottenere risultati migliori ed omogenei</li>
                  <li><strong>Diametro:</strong> 32mm</li>
                  <li><strong>Potenza:</strong> 45W</li>
                  <li><strong>Cavo:</strong> girevole 360°</li>
                  <li><strong>Spegnimento automatico:</strong> dopo 30 minuti si spegne automaticamente per garantire una maggiore sicurezza. Se decidi di utilizzarlo di nuovo, clicca il pulsante di accensione ed accendi il dispositivo.</li>
                </ul>
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="how-to" className="border-t border-border">
              <AccordionTrigger className="text-base font-semibold font-display py-4 hover:no-underline text-left">
                How to
              </AccordionTrigger>
              <AccordionContent className="pt-2 pb-4 text-text-primary/80 font-body text-sm space-y-2">
                <ol className="list-decimal list-outside pl-5 space-y-2">
                  <li>Lavora su capelli asciutti e districati</li>
                  <li>Premi per 0.5s il pulsante di accensione per accendere Nala Circle</li>
                  <li>Premi il regolatore di temperatura e seleziona la temperatura. La temperatura è raggiunta in pochi secondi e segnalata da un doppio suono</li>
                  <li>Inserisci una ciocca non troppo ampia nella fessura apposita</li>
                  <li>Scegli la direzione di arricciatura, premi e tieni premuto il pulsante della direzione scelta, durante la modalità styling il dispositivo emette un suono ogni pochi secondi</li>
                  <li>Lascia scivolare fuori la ciocca quando senti il dispositivo suonare quattro volte, ciò rende l'acconciatura più duratura. Ripeti i passaggi precedenti ed ottieni la tua meravigliosa piega!</li>
                </ol>
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="speciale" className="border-t border-b border-border">
              <AccordionTrigger className="text-base font-semibold font-display py-4 hover:no-underline text-left">
                Cosa la rende speciale
              </AccordionTrigger>
              <AccordionContent className="pt-2 pb-4 text-text-primary/80 font-body text-sm space-y-2">
                <ul className="list-disc list-outside pl-5 space-y-2">
                  <li><strong>Zero manualità richiesta,</strong> fa tutto il lavoro al posto tuo</li>
                  <li><strong>Design aperto,</strong> i capelli non sono trattenuti e non si possono incastrare. La ciocca è sempre visibile e puoi farla scivolare fuori quando vuoi</li>
                  <li><strong>Ceramica e tecnologia ionica</strong> per risultati morbidi e lucenti, liberi dal crespo</li>
                  <li><strong>Doppia direzione di arricciatura</strong> per cambiare lato con facilità ed ottenere un risultato omogeneo</li>
                  <li><strong>Facile e veloce da usare</strong> anche se non hai manualità</li>
                  <li><strong>Temperatura regolabile</strong> per adattarsi alle esigenze dei tuoi capelli e ridurre i danni da calore</li>
                  <li><strong>Riscaldamento istantaneo</strong> per eliminare inutili attese e rendere <strong>veloce</strong> lo <strong>styling</strong></li>
                  <li><strong>Protezione anti-scottatura</strong> per evitare evidenti e dolorose bruciature su volto, pelle o cute</li>
                </ul>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </div>
    </div>
  );
};

export default ProductInfo;