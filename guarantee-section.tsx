import React from 'react';

const GuaranteeSection = () => {
  return (
    <section className="bg-background py-16 md:py-20">
      <div className="container mx-auto px-6 text-center">
        <p className="font-poppins font-semibold text-xs md:text-sm text-text-primary uppercase tracking-[0.2em] mb-4">
          PROVALO 30 GIORNI
        </p>
        <h2 className="font-poppins font-bold text-3xl md:text-4xl text-text-primary max-w-2xl mx-auto mb-8 leading-tight">
          30 giorni soddisfatta o rimborsata
        </h2>
        <div className="max-w-3xl mx-auto">
          <p className="font-body text-base text-text-primary mb-4">
            Oltre alla garanzia legale di 2 anni, con il tuo acquisto sei coperta da una garanzia "30 giorni soddisfatta o rimborsata".
          </p>
          <p className="font-body text-base text-text-primary mb-6">
            Non sei contenta del tuo acquisto o semplicemente hai cambiato idea? Hai diritto ad un rimborso del 100%. Nessuna giustificazione richiesta.
          </p>
          <p className="font-body text-sm text-text-secondary italic">
            La garanzia parte dal giorno in cui ricevi il tuo prodotto, non dal giorno in cui effettui l'ordine.
          </p>
        </div>
      </div>
    </section>
  );
};

export default GuaranteeSection;