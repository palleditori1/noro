import Image from 'next/image';

interface Step {
  imageSrc: string;
  title: string;
  description: string;
  alt: string;
}

const stepsData: Step[] = [
  {
    imageSrc: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/edf949c3-459e-4977-a1a2-b6c8afa6f898-nalagirl-com/assets/images/Nala_Circle_copia-12.png",
    title: "1. Inserisci la ciocca",
    description: "Inserisci una piccola ciocca (massimo 2-3 cm) nella fessura apposita.",
    alt: "Step 1: Inserting a hair lock into the curling device",
  },
  {
    imageSrc: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/edf949c3-459e-4977-a1a2-b6c8afa6f898-nalagirl-com/assets/images/Circle_desktop_copia-13.png",
    title: "2. Premi il pulsante",
    description: "Scegli la direzione (destra o sinistra) e premi il pulsante. Il cilindro ruoterà automaticamente.",
    alt: "Step 2: Pressing the button to automatically curl the hair",
  },
  {
    imageSrc: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/edf949c3-459e-4977-a1a2-b6c8afa6f898-nalagirl-com/assets/images/Nala_Circle-14.png",
    title: "3. Rilascia la ciocca",
    description: "Attendi 4 BIP, rilascia il pulsante e fai scivolare la ciocca verso il basso.",
    alt: "Step 3: Releasing the perfectly curled hair",
  },
];

const HowItWorks = () => {
  return (
    <section className="bg-white py-20">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="font-display text-2xl font-bold text-text-primary text-center mb-8">
          Come funziona
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {stepsData.map((step, index) => (
            <div key={index} className="text-center">
              <div className="mb-6">
                <Image
                  src={step.imageSrc}
                  alt={step.alt}
                  width={373}
                  height={373}
                  className="rounded-lg w-full h-auto"
                />
              </div>
              <h3 className="font-display text-xl font-semibold text-text-primary mb-2.5">
                {step.title}
              </h3>
              <p className="font-body text-base text-text-primary">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;