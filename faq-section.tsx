"use client";

import * as React from "react";
import * as AccordionPrimitive from "@radix-ui/react-accordion";
import { Plus, Minus } from "lucide-react";

import { cn } from "@/lib/utils";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
} from "@/components/ui/accordion";

const FaqAccordionTrigger = React.forwardRef<
  React.ElementRef<typeof AccordionPrimitive.Trigger>,
  React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Trigger>
>(({ className, children, ...props }, ref) => (
  <AccordionPrimitive.Header className="flex">
    <AccordionPrimitive.Trigger
      ref={ref}
      className={cn(
        "group flex flex-1 items-center justify-between py-6 text-left font-semibold text-text-primary transition-all hover:no-underline",
        className
      )}
      {...props}
    >
      {children}
      <Plus className="h-5 w-5 shrink-0 text-text-primary group-data-[state=open]:hidden" />
      <Minus className="h-5 w-5 shrink-0 text-text-primary hidden group-data-[state=open]:block" />
    </AccordionPrimitive.Trigger>
  </AccordionPrimitive.Header>
));
FaqAccordionTrigger.displayName = "FaqAccordionTrigger";

const faqItems = [
  {
    question: "È adatto ai miei capelli?",
    answer:
      "Nala Circle è adatto a tutte le tipologie di capelli. Sottili o spessi, corti o lunghi: i livelli di temperatura e la lunghezza del cilindro sono pensati per adattarsi ad ogni esigenza.",
  },
  {
    question: "Ho i capelli corti, è adatto a me?",
    answer:
      "Se hai i capelli corti fino a sotto a l'orecchio è l'ideale anche per il tuo taglio.",
  },
  {
    question: "Ti avvisa quando devi togliere la ciocca?",
    answer:
      "Sì, ti avvisa quando devi togliere la ciocca per evitare danni da calore eccessivo ed ottenere un risultato professionale ed omogeneo.",
  },
  {
    question: "Devo mettere prodotti sui capelli? Possono rovinarsi?",
    answer:
      "Il rivestimento in ceramica rende il nostro ferro sicuro per i capelli anche se li hai crespi o danneggiati: si scalda in maniera omogena per evitare danni da bruciatura o shock termico, genera ioni per levigare le cuticole e ti regala una piega definita e lucente.",
  },
  {
    question: "Va bene anche per chi ha già capelli ricci per definirli?",
    answer:
      "Si, su capelli mossi/ondulati il risultato è ottimo. Se senti i capelli sempre in disordine e cerchi una soluzione per sentirti in ordine più a lungo possibile è la tua soluzione ideale.",
  },
  {
    question: "Quali sono i tempi di consegna?",
    answer: "Ordinando adesso riceverai il tuo ordine in 24/48 ore lavorative.",
  },
  {
    question: "La spedizione è gratuita?",
    answer: "Si, la spedizione è gratuita.",
  },
  {
    question: "Come posso pagare?",
    answer: (
      <>
        Puoi pagare con carta, PayPal (per l'intero importo o in 3 rate),
        Scalapay (pagamento in 3 rate), Klarna (pagamento in 3 rate), Satispay
        oppure alla consegna selezionando il metodo di pagamento{" "}
        <em className="font-normal italic">Contrassegno</em>. Il costo del
        servizio di Contrassegno è pari ad €4,90.
      </>
    ),
  },
  {
    question: "Posso restituire il mio prodotto?",
    answer:
      "Puoi restituire i prodotti acquistati entro 30 giorni dalla data di consegna del tuo ordine. Tutti i nostri prodotti sono coperti da 2 anni di garanzia.",
  },
];

export default function FaqSection() {
  return (
    <div className="bg-white">
      <div className="container mx-auto max-w-6xl px-6 py-20">
        <h2 className="text-center font-display text-[28px] font-bold text-text-primary mb-12">
          Domande frequenti
        </h2>
        <div className="mx-auto max-w-4xl">
          <Accordion type="single" collapsible className="w-full">
            {faqItems.map((item, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="border-b border-border-light"
              >
                <FaqAccordionTrigger className="text-lg">
                  <span className="pr-4">{item.question}</span>
                </FaqAccordionTrigger>
                <AccordionContent className="pb-6 pt-2 text-base font-body text-text-secondary pr-8 leading-relaxed">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </div>
  );
}