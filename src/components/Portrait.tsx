import type { TeamMember } from "@/data/brand";

// Each portrait has a visible name and caption beside it.
export default function Portrait({ person }: { person: TeamMember }) {
  return person.image ? (
    <img
      className={`h-full w-full object-cover ${person.objectPosition ?? "object-top"}`}
      src={person.image}
      width={720}
      height={720}
      alt=""
      loading="lazy"
      decoding="async"
    />
  ) : (
    <span className="grid h-full place-items-center font-serif text-5xl italic">{person.initials}</span>
  );
}
