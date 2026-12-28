import { ArrowUpRight } from 'lucide-react';
import { SITE_CONFIG } from '../data/site';

export function CommunitySection() {
  const channels = [
    { index: '01', ...SITE_CONFIG.channels.whatsapp },
    { index: '02', ...SITE_CONFIG.channels.telegram },
    { index: '03', ...SITE_CONFIG.channels.instagram },
  ];

  return (
    <section id="comunidade" className="mx-auto max-w-6xl px-6 py-16 lg:px-8 lg:py-20">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="text-xs font-medium text-[#C43E1A]">Comunidade de ofertas</p>
          <h2 className="mt-2 font-serif text-3xl font-medium leading-tight tracking-tight text-[#181715]">
            Receba os melhores achadinhos antes do estoque acabar
          </h2>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-[#57534C]">
            {SITE_CONFIG.tagline} Sem spam: apenas quedas reais de preço verificadas em lojas oficiais.
          </p>
        </div>

        <div className="lg:col-span-7 divide-y divide-[#E4E0D8] border-y border-[#E4E0D8]">
          {channels.map((channel) => (
            <a
              key={channel.shortLabel}
              href={channel.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col justify-between gap-4 py-6 sm:flex-row sm:items-center"
            >
              <div className="max-w-md">
                <div className="flex items-baseline gap-3">
                  <span className="font-mono text-xs tabular-nums text-[#706B63]">
                    {channel.index}.
                  </span>
                  <h3 className="font-serif text-xl font-medium text-[#181715] transition-colors group-hover:text-[#C43E1A]">
                    {channel.label}
                  </h3>
                </div>
                <p className="mt-1.5 pl-8 text-sm leading-relaxed text-[#57534C]">
                  {channel.description}
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 pl-8 sm:pl-0 text-xs font-semibold text-[#181715] transition-colors group-hover:text-[#C43E1A] whitespace-nowrap shrink-0">
                Acessar canal
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </a>
          ))}
        </div>
      </div>

      <p className="mt-12 max-w-3xl text-xs leading-relaxed text-[#706B63]">
        {SITE_CONFIG.disclosure}
      </p>
    </section>
  );
}
