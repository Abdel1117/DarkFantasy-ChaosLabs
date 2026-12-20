import type { Metadata } from "next";
import Link from "next/link";
import { CookieSettingsButton } from "@/components/consent-banner";
import { Email, Facts, Known, LegalPage, LegalSection } from "@/components/legal";
import { brand } from "@/lib/catalog";
import { host, publisher } from "@/lib/legal";

export const metadata: Metadata = {
  title: "Privacy policy",
  description: `What ${brand.name} keeps on your device, what our host records, and how to use your rights.`,
};

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy policy">
      <p className="mt-8 text-lg">
        This site has no accounts, no newsletter and no payments yet, so it never asks for your name or address.
        Your bag stays in your browser.
      </p>

      <LegalSection id="controller" title="Who is responsible">
        <p>
          The publisher of this site decides how your data is used. Its full details are in the{" "}
          <Link href="/legal" className="quiet-link">
            legal notice
          </Link>
          .
        </p>
        <Facts
          rows={[
            ["Name", <Known key="name" value={publisher.name} />],
            ["Address", <Known key="address" value={publisher.address} />],
            ["Email", <Email key="email" value={publisher.email} />],
          ]}
        />
      </LegalSection>

      <LegalSection id="device" title="What stays on your device">
        <Facts
          rows={[
            [
              "Your bag",
              "The products, sizes or phone models and quantities you picked. Kept until you empty your bag or clear your browser data.",
            ],
            [
              "Your cookie answer",
              "Whether you accepted or refused audience measurement, and when. Kept for six months, then we ask again.",
            ],
          ]}
        />
        <p>
          Both sit in your browser’s local storage and are never sent to us. The site needs them to remember
          your bag and your answer, so they do not need your consent.
        </p>
      </LegalSection>

      <LegalSection id="cookies" title="Cookies and audience measurement">
        <p>
          This site sets no cookies today, and no audience measurement tool is installed. If we add one, we will
          name it here and ask you again first. It will only run if you accept.
        </p>
        <CookieSettingsButton className="quiet-link min-h-11 font-semibold">
          Change your cookie answer
        </CookieSettingsButton>
      </LegalSection>

      <LegalSection id="server" title="What our host records">
        <p>
          To send you a page, our host receives your IP address, the page you asked for, the time and your browser
          type. We rely on our legitimate interest in keeping the site running and protecting it from attacks.
        </p>
        <Facts
          rows={[
            ["Kept for", <Known key="retention" value={host.logRetention} />],
            ["Stored in", <Known key="location" value={host.dataLocation} />],
          ]}
        />
        <p>
          Fonts and images are served from this site. Nobody else receives your data, and we do not sell it or use
          it for advertising.
        </p>
      </LegalSection>

      <LegalSection id="rights" title="Your rights">
        <p>
          You can ask for a copy of your data, have it corrected or deleted, limit how it is used, object to its
          use, or have it moved to another service. Write to <Email value={publisher.email} /> and we will answer
          within one month.
        </p>
        <p>
          If the answer does not satisfy you, you can{" "}
          <a href="https://www.cnil.fr/fr/adresser-une-plainte" className="quiet-link">
            complain to the CNIL
          </a>
          , the French data protection authority, or to the authority of the country you live in.
        </p>
      </LegalSection>

      <LegalSection id="orders" title="When the shop opens">
        <p>
          Taking orders means handling names, delivery addresses and payments. This policy will be updated before
          the first order.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
