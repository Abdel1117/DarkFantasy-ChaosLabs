import Link from "next/link";
import { CookieSettingsButton } from "@/components/consent-banner";
import { Email, Facts, Known, LegalPage, LegalSection } from "@/components/legal";
import { host, publisher } from "@/lib/legal";

export function PrivacyFr() {
  return (
    <LegalPage title="Politique de confidentialité">
      <p className="mt-8 text-lg">
        Ce site n’a pas encore de comptes, de newsletter ni de paiement. Il ne vous demande donc jamais votre nom ni
        votre adresse. Votre panier reste dans votre navigateur.
      </p>

      <LegalSection id="controller" title="Qui est responsable">
        <p>
          L’éditeur de ce site décide de l’usage de vos données. Ses coordonnées complètes figurent dans les{" "}
          <Link href="/fr/legal" className="quiet-link">
            mentions légales
          </Link>
          .
        </p>
        <Facts
          rows={[
            ["Nom", <Known key="name" value={publisher.name} />],
            ["Adresse", <Known key="address" value={publisher.address} />],
            ["E-mail", <Email key="email" value={publisher.email} />],
          ]}
        />
      </LegalSection>

      <LegalSection id="device" title="Ce qui reste sur votre appareil">
        <Facts
          rows={[
            [
              "Votre panier",
              "Les produits, tailles ou modèles de téléphone et quantités que vous avez choisis. Conservé jusqu’à ce que vous le vidiez ou que vous effaciez les données de votre navigateur.",
            ],
            [
              "Votre réponse sur les cookies",
              "Si vous avez accepté ou refusé la mesure d’audience, et quand. Conservée six mois, puis nous reposons la question.",
            ],
            [
              "Votre langue",
              "Français ou anglais, uniquement si vous avez utilisé le sélecteur de langue. Conservée six mois.",
            ],
          ]}
        />
        <p>
          Votre panier et votre réponse sur les cookies se trouvent dans le stockage local de votre navigateur et ne
          nous sont jamais envoyés. Votre langue est un cookie&nbsp;: votre navigateur l’envoie avec chaque page
          demandée, pour que le site s’ouvre dans la bonne langue. Le site a besoin de ces trois éléments pour faire
          ce que vous lui avez demandé, ils ne nécessitent donc pas votre consentement.
        </p>
      </LegalSection>

      <LegalSection id="cookies" title="Cookies et mesure d’audience">
        <p>
          Le seul cookie de ce site retient votre langue. Aucun outil de mesure d’audience n’est installé. Si nous en
          ajoutons un, nous le nommerons ici et nous vous reposerons d’abord la question. Il ne fonctionnera que si
          vous acceptez.
        </p>
        <CookieSettingsButton className="quiet-link min-h-11 font-semibold">
          Modifier votre réponse sur les cookies
        </CookieSettingsButton>
      </LegalSection>

      <LegalSection id="server" title="Ce que notre hébergeur enregistre">
        <p>
          Pour vous envoyer une page, notre hébergeur reçoit votre adresse IP, la page demandée, l’heure, le type de
          votre navigateur et les langues qu’il préfère. Nous nous appuyons sur notre intérêt légitime à faire
          fonctionner le site et à le protéger des attaques.
        </p>
        <Facts
          rows={[
            ["Durée de conservation", <Known key="retention" value={host.logRetention} />],
            ["Lieu de stockage", <Known key="location" value={host.dataLocation} />],
          ]}
        />
        <p>
          Les polices et les images sont servies par ce site. Personne d’autre ne reçoit vos données, et nous ne les
          vendons pas et ne les utilisons pas pour la publicité.
        </p>
      </LegalSection>

      <LegalSection id="rights" title="Vos droits">
        <p>
          Vous pouvez demander une copie de vos données, les faire corriger ou supprimer, limiter leur usage, vous y
          opposer ou les faire transférer à un autre service. Écrivez à <Email value={publisher.email} /> et nous vous
          répondrons dans un délai d’un mois.
        </p>
        <p>
          Si la réponse ne vous satisfait pas, vous pouvez{" "}
          <a href="https://www.cnil.fr/fr/adresser-une-plainte" className="quiet-link">
            adresser une plainte à la CNIL
          </a>{" "}
          ou à l’autorité du pays où vous vivez.
        </p>
      </LegalSection>

      <LegalSection id="orders" title="À l’ouverture de la boutique">
        <p>
          Prendre des commandes implique de traiter des noms, des adresses de livraison et des paiements. Cette
          politique sera mise à jour avant la première commande.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
