import React from 'react';

const SparkleIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 40 40"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      d="M9.83331 30.1667L23.5 16.5"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M22.6667 8.33333L24.5833 12.0833L28.3333 14L24.5833 15.9167L22.6667 19.6667L20.75 15.9167L17 14L20.75 12.0833L22.6667 8.33333Z"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M30.1667 20.3333L31.25 22.5L33.3333 23.5833L31.25 24.6667L30.1667 26.8333L29.0833 24.6667L27 23.5833L29.0833 22.5L30.1667 20.3333Z"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const ShieldHeartIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 40 40"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      d="M20 31.6667C20 31.6667 31.6667 27.5 31.6667 20V10L20 6.66666L8.33333 10V20C8.33333 27.5 20 31.6667 20 31.6667Z"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M23.75 16.25C23.75 14.6641 22.0859 13.3333 20 13.3333C17.9141 13.3333 16.25 14.6641 16.25 16.25C16.25 17.8359 20 21.6667 20 21.6667C20 21.6667 23.75 17.8359 23.75 16.25Z"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const SnapIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 40 40"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path d="M15.8333 28.3334C15.8333 28.3334 14.1667 21.6667 19.1667 19.1667C24.1667 16.6667 25.8333 11.6667 25.8333 11.6667M19.1667 15.8334C19.1667 15.8334 16.6667 15.8334 15 17.5001" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M12.5 15.8333C12.5 14.1667 14.1667 10 16.6667 10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M28.3333 9.16666L30 7.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M31.6667 5.83331L33.3333 4.16666" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const WaveIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 40 40"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      d="M20 5C15 5 15 11.6667 20 11.6667C25 11.6667 25 18.3333 20 18.3333C15 18.3333 15 25 20 25C25 25 25 31.6667 20 31.6667"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const benefits = [
  {
    icon: SparkleIcon,
    text: "Risparmi tempo ed elimini la fatica",
  },
  {
    icon: ShieldHeartIcon,
    text: "Eviti dolorose ed evidenti bruciature",
  },
  {
    icon: SnapIcon,
    text: "Cambiare lato è facile ed automatico",
  },
  {
    icon: WaveIcon,
    text: "Ottieni una piega da salone fai da te",
  },
];

const WhyChooseSection = () => {
  return (
    <section className="bg-white py-20">
      <div className="container mx-auto px-6">
        <h2 className="text-center font-display text-2xl font-bold text-text-primary mb-16">
          perché nalacircle?
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
          {benefits.map((benefit, index) => (
            <div key={index} className="flex flex-col items-center text-center">
              <div className="w-20 h-20 rounded-full border border-text-primary flex items-center justify-center mb-4">
                <benefit.icon className="w-10 h-10 text-text-primary" />
              </div>
              <p className="font-body text-base text-text-primary px-4">
                {benefit.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseSection;