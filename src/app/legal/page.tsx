import type { Metadata } from "next";
import Link from "next/link";
import { Email, Facts, Known, LegalPage, LegalSection } from "@/components/legal";
import { brand } from "@/lib/catalog";
import { host, publisher } from "@/lib/legal";

export const metadata: Metadata = {
  title: "Legal notice",
  description: `Who publishes ${brand.name}, who hosts it, and who owns what you see on it.`,
};

export default function LegalNoticePage() {
  return (
    <LegalPage title="Legal notice">
      <p className="mt-8 text-lg">
        Who publishes this site and who hosts it, as required by article 1-1 of the French law of 21 June 2004 on
        confidence in the digital economy.
      </p>

      <LegalSection id="publisher" title="Publisher">
        <Facts
          rows={[
            ["Name", <Known key="name" value={publisher.name} />],
            ["Legal form", <Known key="form" value={publisher.legalForm} />],
            ["Address", <Known key="address" value={publisher.address} />],
            ["Registration number", <Known key="registration" value={publisher.registration} />],
            ["VAT number", <Known key="vat" value={publisher.vat} />],
            ["Email", <Email key="email" value={publisher.email} />],
            ["Phone", <Known key="phone" value={publisher.phone} />],
            ["Publication director", <Known key="director" value={publisher.director} />],
          ]}
        />
      </LegalSection>

      <LegalSection id="host" title="Host">
        <Facts
          rows={[
            ["Name", <Known key="name" value={host.name} />],
            ["Address", <Known key="address" value={host.address} />],
            ["Phone", <Known key="phone" value={host.phone} />],
          ]}
        />
      </LegalSection>

      <LegalSection id="artwork" title="Artwork and content">
        <p>
          The original engravings come from the Wellcome Collection and the Cleveland Museum of Art, and are in the
          public domain.
        </p>
        <p>
          The {brand.name} name, the texts, the design of the site and the product images belong to the publisher.
          Ask before you reuse them.
        </p>
      </LegalSection>

      <LegalSection id="orders" title="Orders and prices">
        <p>The shop is not open for orders yet. Prices are shown for information only.</p>
      </LegalSection>

      <LegalSection id="data" title="Personal data">
        <p>
          The{" "}
          <Link href="/privacy" className="quiet-link">
            privacy policy
          </Link>{" "}
          explains what is kept on your device, what our host records and how to use your rights.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
