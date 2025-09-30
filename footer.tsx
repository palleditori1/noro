import React from 'react';
import Image from 'next/image';
import { Facebook, Instagram, Youtube, ChevronDown } from 'lucide-react';

const TikTokIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M16 4.333a4 4 0 1 1-4 4V16a5 5 0 1 0 5-5" />
    <path d="M12 4v8" />
  </svg>
);

const PinterestIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M8 12a8 8 0 1 0 8-8c-4.4 0-8 3.6-8 8z" />
    <path d="M10 16s1-1 1-4-1-4-1-4" />
    <path d="M11 12c0 1.5.5 3 2 3s3-1.5 3-3-1.5-3-3-3" />
  </svg>
);

const PaymentIcon = ({ children }: { children: React.ReactNode }) => (
  <li className="flex items-center justify-center bg-white rounded-[3.2px] w-[38px] h-[24px] overflow-hidden list-none">
    {children}
  </li>
);

// Simplified SVGs for payment methods as assets are not provided.
const AmexIcon = () => <svg viewBox="0 0 38 24" xmlns="http://www.w3.org/2000/svg"><rect width="38" height="24" fill="#007BC1"></rect></svg>;
const ApplePayIcon = () => <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" className="h-4/5"><path d="M14.583 17.994c-.58.23-1.144.37-1.708.38-1.127.02-2.22-.38-3.11-.99-.83-.56-1.58-1.5-2.07-2.61-.92-2.12-.52-4.66 1-6.42 1.34-1.51 3.25-2.43 5.18-2.43.6 0 1.2.09 1.77.26.06.02.13.04.19.06-1.07.64-1.8 1.83-2.02 3.19-.24 1.54.43 3.11 1.5 4.1.84.77 2.01 1.25 3.23 1.25.13 0 .26 0 .39-.02.48-.06.96-.2 1.4-.42.02-.01.04-.02.05-.03-.09.31-.2.61-.31.9-.5.98-1.14 1.86-1.95 2.58-.29.26-.6.5-.92.71-.62.42-1.3.73-2.03.94l-.19.05zm-.82-11.43c-.02-.12-.04-.23-.05-.35-.01-.06-.01-.12-.02-.18.01-.13.02-.26.04-.39.46-1.33 1.62-2.27 2.97-2.58.1-.02.2-.04.3-.06-.57-.22-1.17-.34-1.8-.34-1.86 0-3.62.88-4.82 2.33-1.62 1.95-2.06 4.63-1.1 7.02.49 1.15 1.21 2.14 2.12 2.8.84.6 1.82.95 2.86.95.07 0 .14 0 .21-.01.97-.07 1.9-.45 2.68-1.06.07-.05.14-.1.21-.16-.9-..6-1.56-1.56-1.79-2.67-.28-1.33.2-2.73 1.16-3.66.7-.68 1.63-1.05 2.6-1.05.1 0 .19.01.28.02-.5-.9-1.3-1.63-2.33-2.03z" fill="white" transform="translate(4,2)"></path></svg>;
const GooglePayIcon = () => <svg className="h-3/5" role="img" viewBox="0 0 51.5 20.6" xmlns="http://www.w3.org/2000/svg"><path d="M42.2 8.7c0-1.2-0.1-2.3-0.4-3.4h-9.3v6.5h5.4c-0.3 1.4-1.2 2.6-2.5 3.4v4.3h5.5c3.2-3 5.3-7.4 5.3-12.2v-2.1z" fill="#4285F4"></path><path d="M32.5 20.6c3.9 0 7.2-1.3 9.6-3.5l-5.5-4.3c-1.3 0.9-3 1.4-5.2 1.4-4-0.1-7.4-2.7-8.6-6.4h-5.7v4.4c2.5 5 7.4 8.4 13.2 8.4v0z" fill="#34A853"></path><path d="M18.2 12.3c-0.3-0.9-0.5-1.9-0.5-2.9s0.2-2 0.5-2.9v-4.4h-5.7c-1.1 2.3-1.8 4.9-1.8 7.6s0.6 5.3 1.8 7.6l5.7-4.4v0z" fill="#FBBC04"></path><path d="M32.5 4.3c2.2-0.1 4.2 0.7 5.8 2.2l4.9-4.9c-3-2.9-7-4.5-11.4-4.5 -5.8 0-10.7 3.5-13.2 8.4l5.7 4.4c1.2-3.8 4.6-6.5 8.6-6.5v-0.1z" fill="#EA4335"></path></svg>;
const KlarnaIcon = () => <svg viewBox="0 0 38 24" xmlns="http://www.w3.org/2000/svg"><rect width="38" height="24" fill="#FFB3C7"></rect></svg>;
const MaestroIcon = () => <svg viewBox="0 0 38 24" xmlns="http://www.w3.org/2000/svg"><g><circle cx="15.5" cy="12" r="6" fill="#003A90"></circle><circle cx="22.5" cy="12" r="6" fill="#EB001B"></circle></g></svg>;
const MastercardIcon = () => <svg viewBox="0 0 38 24" xmlns="http://www.w3.org/2000/svg"><g><circle cx="15.5" cy="12" r="7" fill="#EB001B"></circle><circle cx="22.5" cy="12" r="7" fill="#F79E1B"></circle><path d="M19 12a7 7 0 0 1-3.66-12.8 7 7 0 0 1 7.32 0A7 7 0 0 1 19 12z" fill="#FF5F00"></path></g></svg>;
const PayPalIcon = () => <svg className="h-2/5" role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M3.921 16.202c.444 1.487 1.637 2.502 3.193 2.502h2.516c.14 0 .27-.01.397-.036.853-.207 1.4-.94 1.192-1.792-.128-.518-.62-1.077-1.19-1.077h-.637c-1.556 0-2.055-1.01-1.748-2.603.207-1.05.976-1.927 2.055-1.927h.652c.69 0 1.28.397 1.543.991.272.635.035 1.488-.592 1.488h-1.09c-.272 0-.498.114-.592.361-.094.247-.01.543.193.763.58.625 1.517.397 2.217-.625.3-.442.547-1 .69-1.625.207-1.05.023-2.12-.557-3.116C12.38 .48 8.01 0 8.01 0H4.35C3.326.045 2.52.88 2.373 1.904L.01 16.993c-.023.125-.011.25.023.372.16.59.722.955 1.33.864h2.558zm14.166-5.578c.247-1.464-.99-2.603-2.46-2.603H12.91c-.568 0-1.066.386-1.192 1.05-.128.665.34 1.192.937 1.192h.567c.753 0 1.294.397 1.14 1.155-.152.753-.88 1.255-1.649 1.255h-.753c-.69 0-1.28-.397-1.543-.99-.272-.635-.035-1.488.592-1.488h1.4v-1.192H10.45c-1.127.023-2.12.568-2.693 1.488-.636 1.015-.65 2.256-.035 3.398.41 1.768 1.95 2.89 3.86 2.89h2.553c1.94 0 3.337-1.026 3.657-2.73.235-1.28-.082-2.483-.88-3.322z" fill="#003087"></path></svg>;
const ShopPayIcon = () => <svg viewBox="0 0 38 24" xmlns="http://www.w3.org/2000/svg"><rect width="38" height="24" fill="#5A31F4"></rect></svg>;
const UnionPayIcon = () => <svg className="h-4/5" role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M0 5.25v.75h24V5.25zm0 1.5v3h24v-3zm0 3.75v3h24v-3zm0 3.75v3h24v-3zm0 3.75v.75h24v-.75z" fill="#00479A"></path><path d="M0 6v12h24V6zm23.25 11.25H.75V6.75h22.5z" fill="#E4001A"></path><path d="M12 18c3.313 0 6-2.687 6-6s-2.687-6-6-6-6 2.687-6 6 2.687 6 6 6z" fill="#E4001A"></path><path d="M20.25 12a8.25 8.25 0 1 1-16.5 0 8.25 8.25 0 0 1 16.5 0zm-15.75-.001a7.51 7.51 0 0 0 2.2 5.3 7.509 7.509 0 0 0 5.3 2.2 7.51 7.51 0 0 0 5.3-2.2 7.51 7.51 0 0 0 2.2-5.3 7.51 7.51 0 0 0-2.2-5.3 7.51 7.51 0 0 0-5.3-2.2 7.509 7.509 0 0 0-5.3 2.2 7.51 7.51 0 0 0-2.2 5.3zm.04 0h15.67a7.818 7.818 0 0 1-2.91 5.92 7.854 7.854 0 0 1-9.85 0A7.818 7.818 0 0 1 4.54 12zm0 .02c0-3.21 2.07-5.94 4.95-7.05v14.06c-2.88-1.1-4.95-3.83-4.95-7.01z" fill="#0079C2"></path></svg>;
const VisaIcon = () => <svg viewBox="0 0 38 24" xmlns="http://www.w3.org/2000/svg"><rect width="38" height="24" fill="#1A1F71"></rect></svg>;


const Footer = () => {
  const socialLinks = [
    { Icon: Facebook, href: '#' },
    { Icon: PinterestIcon, href: '#' },
    { Icon: Instagram, href: '#' },
    { Icon: TikTokIcon, href: '#' },
    { Icon: Youtube, href: '#' },
  ];

  const helpLinks = [
    { name: 'About', href: '#' },
    { name: 'Reward', href: '#' },
    { name: 'FAQs', href: '#' },
    { name: 'Contact us', href: '#' },
    { name: 'Near', href: '#' },
    { name: 'Terms and conditions of the service', href: '#' },
    { name: 'Refund Policy', href: '#' },
    { name: 'Centro resi', href: '#' },
  ];

  const usefulLinks = [
    { name: 'Terms and conditions', href: '#' },
    { name: 'Returns and Refunds Policy', href: '#' },
    { name: 'Shipping and delivery', href: '#' },
    { name: 'Privacy Policy', href: '#' },
    { name: 'Work with us', href: '#' },
    { name: 'Rivenditori', href: '#' },
  ];

  return (
    <footer className="bg-[#2D2D2D] text-white font-body">
      <div className="container mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {/* Column 1: Description & Socials */}
          <div className="space-y-6">
            <p className="text-sm text-gray-300 leading-6">
              We create design-oriented products that save you time and effort, even if you have no manual skills. Enhance your daily life with an extra dose of self-confidence and determination.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map(({ Icon, href }, index) => (
                <a key={index} href={href} className="text-gray-300 hover:text-white transition-colors">
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Help Center */}
          <div className="md:justify-self-center">
            <h3 className="font-display font-bold text-sm uppercase tracking-wider mb-4">Help Center</h3>
            <ul className="space-y-2">
              {helpLinks.map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="text-sm text-gray-300 hover:underline">{link.name}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Useful Links */}
          <div className="lg:justify-self-center">
            <h3 className="font-display font-bold text-sm uppercase tracking-wider mb-4">Useful Links</h3>
            <ul className="space-y-2">
              {usefulLinks.map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="text-sm text-gray-300 hover:underline">{link.name}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      
      <div className="container mx-auto px-6">
        <div className="border-t border-gray-700 py-6 flex flex-col-reverse md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left text-xs text-gray-400 space-y-2">
            <button className="flex items-center gap-2 text-xs mb-4 mx-auto md:mx-0">
              <span role="img" aria-label="US Flag">🇺🇸</span>
              United States (USD $)
              <ChevronDown className="w-4 h-4" />
            </button>
            <p>© 2025, Nala. All rights reserved. See our terms of use and privacy notice.</p>
            <p>VAT number: 07054800482 Via Roma 56 Montelupo F.no (FI) 50056</p>
            <p>Powered by Shopify</p>
          </div>
          <ul className="flex flex-wrap items-center justify-center gap-2">
              <PaymentIcon><AmexIcon /></PaymentIcon>
              <PaymentIcon><ApplePayIcon /></PaymentIcon>
              <PaymentIcon><GooglePayIcon /></PaymentIcon>
              <PaymentIcon><KlarnaIcon /></PaymentIcon>
              <PaymentIcon><MaestroIcon /></PaymentIcon>
              <PaymentIcon><MastercardIcon /></PaymentIcon>
              <PaymentIcon><PayPalIcon /></PaymentIcon>
              <PaymentIcon><ShopPayIcon /></PaymentIcon>
              <PaymentIcon><UnionPayIcon /></PaymentIcon>
              <PaymentIcon><VisaIcon /></PaymentIcon>
          </ul>
        </div>
      </div>
    </footer>
  );
};

export default Footer;