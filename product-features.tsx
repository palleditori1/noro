import React from 'react';
import Image from 'next/image';

interface FeatureProps {
  title: string;
  description: string;
}

const Feature = ({ title, description }: FeatureProps) => (
  <div>
    <h3 className="font-poppins font-semibold text-[20px] leading-tight text-text-primary uppercase tracking-wider">
      {title}
    </h3>
    <p className="font-nunito text-base text-text-primary mt-2 max-w-xs mx-auto lg:mx-0">
      {description}
    </p>
  </div>
);

const ProductFeatures = () => {
  const leftFeatures = [
    {
      title: 'TECNOLOGIA IONICA',
      description: 'Genera milioni di ioni che sigillano le cuticole per capelli morbidi e lucenti, liberi dal crespo',
    },
    {
      title: 'DOPPIA DIREZIONE',
      description: 'Cambia lato con facilità e ottieni un risultato omogeneo senza fatica',
    },
    {
      title: '0 MANUALITÀ RICHIESTA',
      description: 'Ottieni una piega come appena uscita dal parrucchiere anche se non hai manualità',
    },
  ];

  const rightFeatures = [
    {
      title: '3 LIVELLI DI TEMPERATURA',
      description: 'Eviti danni da calore eccessivo e rispetti le reali esigenze dei tuoi capelli',
    },
    {
      title: 'ANTI SCOTTATURA',
      description: 'Evita bruciature dolorose ed evidenti su volto, pelle e cute',
    },
    {
      title: 'CILINDRO IN CERAMICA',
      description: 'Scalda in maniera omogenea ed eviti danni da shock termico',
    },
  ];

  return (
    <section className="bg-[#F7F5F2] py-20">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto_1fr] items-center gap-x-12 gap-y-16">
          
          <div className="flex flex-col gap-16 order-2 lg:order-1 text-center lg:text-right">
            {leftFeatures.map((feature, index) => (
              <Feature key={index} title={feature.title} description={feature.description} />
            ))}
          </div>

          <div className="order-1 lg:order-2 mx-auto">
            <Image
              src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/edf949c3-459e-4977-a1a2-b6c8afa6f898-nalagirl-com/assets/images/Circle-16.png"
              alt="Nala Circle curling iron"
              width={210}
              height={588}
              className="max-h-[550px] w-auto"
            />
          </div>

          <div className="flex flex-col gap-16 order-3 text-center lg:text-left">
            {rightFeatures.map((feature, index) => (
              <Feature key={index} title={feature.title} description={feature.description} />
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};

export default ProductFeatures;