import { INSTAGRAM_LINK, LINKEDIN_LINK, WHATSAPP_NUMBER, createContextWhatsappLink } from '@/src/lib/constants';
import { useSiteContent } from '@/src/lib/siteContentRuntime';

export default function Footer() {
  const { global, footer } = useSiteContent();
  const whatsappEnabled = global.whatsapp.enabled;

  const socialHrefByKey = {
    instagram: INSTAGRAM_LINK,
    linkedin: LINKEDIN_LINK,
    whatsapp: whatsappEnabled && WHATSAPP_NUMBER ? createContextWhatsappLink('footer') : '#contact'
  } as const;

  const socialLinks = footer.socialLinks.filter((link) => Boolean(socialHrefByKey[link.key]));

  return (
    <footer id="footer" className="bg-brand-black py-20 px-6 border-t border-white/10">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start gap-12">
        <div>
          <div className="text-5xl font-display text-brand-orange mb-6">{global.brandName}</div>
          <p className="text-white/65 max-w-xs">{footer.description}</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-12">
          {footer.columns.map((column) => (
            <div key={column.title}>
              <h3 className="font-bold uppercase tracking-widest mb-6 text-sm">{column.title}</h3>
              <ul className="space-y-4 text-white/65 text-sm">
                {column.links.map((link) => (
                  <li key={`${column.title}-${link.label}`}><a href={link.href} className="inline-flex py-3 px-2 hover:text-brand-orange-hover">{link.label}</a></li>
                ))}
              </ul>
            </div>
          ))}
          <div>
            <h3 className="font-bold uppercase tracking-widest mb-6 text-sm">{footer.socialTitle}</h3>
            <ul className="space-y-4 text-white/65 text-sm">
              {socialLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={socialHrefByKey[link.key]}
                    target={link.key === 'whatsapp' ? (whatsappEnabled ? '_blank' : undefined) : '_blank'}
                    rel={link.key === 'whatsapp' ? (whatsappEnabled ? 'noopener noreferrer' : undefined) : 'noopener noreferrer'}
                    data-analytics-location={link.key === 'whatsapp' ? 'footer_whatsapp' : undefined}
                    className="inline-flex py-3 px-2 hover:text-brand-orange-hover"
                  >
                    {link.key === 'whatsapp' && !whatsappEnabled ? 'Falar com especialista' : link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-xs text-white/65 uppercase tracking-widest">
        <p>© {global.year} {global.brandName}. {footer.rightsText}</p>
        <div className="flex gap-8 mt-4 md:mt-0">
          {footer.legalLinks.map((link) => (
            <a key={link.label} href={link.href} className="inline-flex py-3 px-2">{link.label}</a>
          ))}
        </div>
      </div>
    </footer>
  );
}
