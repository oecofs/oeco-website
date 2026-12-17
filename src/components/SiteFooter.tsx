import React from 'react';
import { Link } from 'react-router-dom';

const LINKS = [
  ['Início', '/'],
  ['Serviços', '/servicos'],
  ['Nossa História', '/historia'],
];

export const SiteFooter: React.FC = () => (
  <footer className="bg-[#1C1917] text-[#E8E2D6] px-5 sm:px-6 lg:px-12 pt-16 pb-10">
    <div className="max-w-6xl mx-auto">
      <div className="grid gap-10 sm:grid-cols-3">
        <div>
          <img src="/images/brand/logo-oeco-white.png" alt="OECO Financial Solutions" className="h-9 w-auto" />
          <p className="mt-5 leading-relaxed">Rio de Janeiro/RJ. Atendemos todo o Brasil e o exterior.</p>
        </div>
        <nav aria-label="Rodapé">
          <ul className="space-y-1">
            {LINKS.map(([label, to]) => (
              <li key={to}>
                <Link to={to} className="inline-flex min-h-11 items-center hover:text-white underline-offset-4 hover:underline">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <ul className="space-y-1">
          <li><a href="https://wa.me/5521973413967" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center hover:text-white hover:underline underline-offset-4">(21) 97341-3967</a></li>
          <li><a href="mailto:marques@oecofs.com" className="inline-flex min-h-11 items-center hover:text-white hover:underline underline-offset-4">marques@oecofs.com</a></li>
          <li><a href="https://instagram.com/cfomarques" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center hover:text-white hover:underline underline-offset-4">@cfomarques</a></li>
        </ul>
      </div>
      <p className="mt-14 pt-6 border-t border-[#38332E] text-center text-sm text-[#A8A29E]">
        © {new Date().getFullYear()} OECO Financial Solutions Ltda · CNPJ 67.256.299/0001-10
      </p>
    </div>
  </footer>
);
