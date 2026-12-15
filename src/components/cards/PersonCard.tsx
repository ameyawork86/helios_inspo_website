import { initials, type Person } from "@/data/company";
import { Icon } from "../ui/Icon";

/** Leadership card. Initials avatar until approved photos and bios arrive. */
export function PersonCard({ p }: { p: Person }) {
  return (
    <article className="spot person">
      <span className="person__avatar" aria-hidden="true">
        {initials(p.name)}
      </span>
      <h3 className="person__name">{p.name}</h3>
      {p.title && <p className="person__title">{p.title}</p>}
      <p className="person__loc">
        <Icon name="pin" size={14} /> {p.location}
      </p>
    </article>
  );
}
