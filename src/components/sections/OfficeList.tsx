import { offices } from "@/data/company";
import { Icon } from "../ui/Icon";
import { Stagger, StaggerItem } from "../motion/Reveal";
import { LocalTime } from "./LocalTime";

/** Office cards with live local time, phone links and a map link where the address is known. */
export function OfficeList() {
  return (
    <Stagger className="offices">
      {offices.map((o) => (
        <StaggerItem key={o.country} className="office">
          <div className="office__head">
            <h3 className="h4">{o.country}</h3>
            <LocalTime tz={o.tz} />
          </div>
          {o.label && <p className="office__label">{o.label}</p>}
          {o.lines.length > 0 && (
            <address className="office__addr">
              {o.lines.map((l) => (
                <span key={l}>{l}</span>
              ))}
            </address>
          )}
          <ul className="office__contact">
            {o.phones.map((p) => (
              <li key={p}>
                <a href={`tel:${p.replace(/\s/g, "")}`}>
                  <Icon name="phone" size={15} /> {p}
                </a>
              </li>
            ))}
            {o.email && (
              <li>
                <a href={`mailto:${o.email}`}>
                  <Icon name="mail" size={15} /> {o.email}
                </a>
              </li>
            )}
          </ul>
          {o.mapQuery && (
            <a className="office__map" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(o.mapQuery)}`} target="_blank" rel="noopener noreferrer">
              Open in maps <Icon name="arrowUpRight" size={14} />
            </a>
          )}
        </StaggerItem>
      ))}
    </Stagger>
  );
}
