import Link from "next/link";
import { Email, Facts, Known, LegalPage, LegalSection } from "@/components/legal";
import { brand } from "@/lib/catalog";
import { host, publisher } from "@/lib/legal";

export function LegalNoticeFr() {
  return (
    <LegalPage title="Mentions légales">
      <p className="mt-8 text-lg">
        Qui édite ce site et qui l’héberge, conformément à l’article 1-1 de la loi du 21 juin 2004 pour la confiance
        dans l’économie numérique.
      </p>

      <LegalSection id="publisher" title="Éditeur">
        <Facts
          rows={[
            ["Nom", <Known key="name" value={publisher.name} />],
            ["Forme juridique", <Known key="form" value={publisher.legalForm} />],
            ["Adresse", <Known key="address" value={publisher.address} />],
            ["Immatriculation", <Known key="registration" value={publisher.registration} />],
            ["Numéro de TVA", <Known key="vat" value={publisher.vat} />],
            ["E-mail", <Email key="email" value={publisher.email} />],
            ["Téléphone", <Known key="phone" value={publisher.phone} />],
            ["Directeur de la publication", <Known key="director" value={publisher.director} />],
          ]}
        />
      </LegalSection>

      <LegalSection id="host" title="Hébergeur">
        <Facts
          rows={[
            ["Nom", <Known key="name" value={host.name} />],
            ["Adresse", <Known key="address" value={host.address} />],
            ["Téléphone", <Known key="phone" value={host.phone} />],
          ]}
        />
      </LegalSection>

      <LegalSection id="artwork" title="Gravures et contenus">
        <p>
          Les gravures originales viennent de la Wellcome Collection et du Cleveland Museum of Art, et sont dans le
          domaine public.
        </p>
        <p>
          Le nom {brand.name}, les textes, le design du site et les images des produits appartiennent à l’éditeur.
          Demandez avant de les réutiliser.
        </p>
      </LegalSection>

      <LegalSection id="orders" title="Commandes et prix">
        <p>La boutique n’est pas encore ouverte aux commandes. Les prix sont donnés à titre indicatif.</p>
      </LegalSection>

      <LegalSection id="data" title="Données personnelles">
        <p>
          La{" "}
          <Link href="/fr/privacy" className="quiet-link">
            politique de confidentialité
          </Link>{" "}
          explique ce qui est conservé sur votre appareil, ce que notre hébergeur enregistre et comment exercer vos
          droits.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
