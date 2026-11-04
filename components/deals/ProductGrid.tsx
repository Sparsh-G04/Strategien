import Image from "next/image";
import {
  buildProductWhatsAppLink,
  buildQuotationWhatsAppLink,
} from "@/lib/whatsapp";

export interface Product {
  id: string;
  name: string;
  /** Optional — facility services have no price and show "Get Quotation" instead of "Buy". */
  price?: string;
  image: string;
  desc: string;
}

/** WhatsApp glyph, shared by the Buy / Get Quotation buttons. */
function WhatsAppIcon() {
  return (
    <svg className="mr-2 h-5 w-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2a10 10 0 00-8.6 15l-1.3 4.8 4.9-1.3A10 10 0 1012 2zm5.1 14.3c-.2.6-1.2 1.1-1.7 1.2-.4.1-1 .1-1.6-.1-.4-.1-.9-.3-1.5-.5-2.6-1.1-4.3-3.8-4.4-4-.1-.2-1-1.4-1-2.6s.6-1.8.9-2.1c.2-.2.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 1.9c.1.2.1.3 0 .5l-.4.5c-.2.2-.3.4-.1.7.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.2.1.4.1.6-.1l.7-.9c.2-.3.4-.2.6-.1l1.8.9c.3.1.4.2.5.3.1.3.1.7-.1 1.3z" />
    </svg>
  );
}

export default function ProductGrid({ products }: { products: Product[] }) {
  return (
    <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
      {products.map((p) => {
        const hasPrice = Boolean(p.price);
        return (
          <li key={p.id} className="card flex flex-col overflow-hidden">
            <div className="relative aspect-square w-full">
              <Image
                src={p.image}
                alt={p.name}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
                className="object-contain"
              />
            </div>
            <div className="flex flex-1 flex-col p-4">
              <div className="flex items-start justify-between gap-2">
                <h3 className="font-semibold text-content">{p.name}</h3>
                {hasPrice && (
                  <span className="whitespace-nowrap font-bold text-accent-hover">{p.price}</span>
                )}
              </div>
              <p className="mt-2 flex-1 text-sm text-content-muted">{p.desc}</p>

              {hasPrice ? (
                /* Buy -> opens WhatsApp with a product-specific enquiry */
                <a
                  href={buildProductWhatsAppLink({ name: p.name, price: p.price! })}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Buy ${p.name} via WhatsApp`}
                  className="btn-accent mt-4 w-full"
                >
                  <WhatsAppIcon />
                  Buy
                </a>
              ) : (
                /* Get Quotation -> opens WhatsApp with a service quotation request */
                <a
                  href={buildQuotationWhatsAppLink({ name: p.name })}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Get a quotation for ${p.name} via WhatsApp`}
                  className="btn-accent mt-4 w-full"
                >
                  <WhatsAppIcon />
                  Get Quotation
                </a>
              )}
            </div>
          </li>
        );
      })}
    </ul>
  );
}
