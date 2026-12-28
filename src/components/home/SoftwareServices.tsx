import { Link } from "react-router";
import { Icon } from "@/components/zillion/Icon";
import { useCopy } from "@/i18n/LanguageProvider";

export function SoftwareServices() {
  const copy = useCopy();
  const software = copy.software;

  return (
    <section className="ax-section" aria-labelledby="software-services-title">
      <div className="ax-wrap">
        <div className="ax-head">
          <p className="ax-k">{software.crumb}</p>
          <h2 id="software-services-title">{software.title}</h2>
          <p>{software.body}</p>
        </div>
        <div className="ax-cards">
          {software.cards.map((card) => (
            <article key={card.href} className="ax-card" style={{ display: "flex", flexDirection: "column" }}>
              <div className="ax-ico" aria-hidden="true">
                <Icon name={card.icon} size={22} />
              </div>
              <h3>{card.title}</h3>
              <p>{card.body}</p>
              <Link className="ax-btn" to={card.href} style={{ alignSelf: "flex-start", marginTop: 16 }}>
                {software.learnMore}
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
