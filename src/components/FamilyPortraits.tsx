"use client";

import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Plus, X } from "lucide-react";
import { TEAM_MEMBERS, type Lang } from "@/data/brand";
import Portrait from "./Portrait";

export default function FamilyPortraits({ lang }: { lang: Lang }) {
  const vi = lang === "vi";
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const person = TEAM_MEMBERS[index];
  const count = TEAM_MEMBERS.length;

  function showPortrait(i: number) {
    setIndex((i + count) % count);
    if (!dialog.current?.open) dialog.current?.showModal();
    dialog.current?.scrollTo(0, 0);
  }

  return (
    <section id="nhan-su" className="cv-auto border-b border-[var(--line)]">
      <div className="farm-inner farm-family">
        <h2>{vi ? "Những người làm nên" : "The people behind"} <em>6 Thọ.</em></h2>
        <a href="#cau-chuyen" className="farm-link">
          {vi ? "Chuyện hai thế hệ" : "Two generations"} <ArrowRight aria-hidden="true" />
        </a>
        <div className="farm-portraits">
          {TEAM_MEMBERS.map((member, i) => (
            <button key={member.id} type="button" aria-haspopup="dialog" onClick={() => showPortrait(i)}>
              <span className="photo-frame"><Portrait person={member} /></span>
              <strong>{member.name[lang]} <Plus size={16} aria-hidden="true" /></strong>
              <span>{member.role[lang]}</span>
            </button>
          ))}
        </div>
      </div>
      <dialog
        ref={dialog}
        className="native-modal farm-bio"
        aria-labelledby="person-title"
        {...({ closedby: "any" } as Record<string, string>)}
        onPointerDown={e => { if (e.target === e.currentTarget) dialog.current?.close(); }}
      >
        <div className="relative">
          <form className="absolute top-3 right-3" method="dialog">
            <button className="farm-close" aria-label={vi ? "Đóng chân dung" : "Close portrait"}>
              <X size={18} aria-hidden="true" />
            </button>
          </form>
          <div className="farm-bio-photo"><Portrait person={person} /></div>
          <div className="p-5 sm:p-7">
            <div aria-live="polite" aria-atomic="true">
              <p className="farm-label">{person.generation[lang]}</p>
              <h3 className="my-3 text-2xl font-medium tracking-tight" id="person-title">{person.name[lang]}</h3>
              <p className="text-[15px] leading-relaxed text-[var(--ink-2)]">{person.bio[lang]}</p>
            </div>
            <div className="mt-5 flex items-center gap-2 border-t border-[var(--line)] pt-4">
              <a className="farm-link mr-auto" href="#gu-nguyen-ban" onClick={() => dialog.current?.close()}>
                {vi ? "Gu Nguyên Bản" : "Our original roast"} <ArrowRight aria-hidden="true" />
              </a>
              <button type="button" className="farm-close" onClick={() => showPortrait(index - 1)}
                aria-label={vi ? "Chân dung trước" : "Previous portrait"}>
                <ArrowLeft size={17} aria-hidden="true" />
              </button>
              <button type="button" className="farm-close" onClick={() => showPortrait(index + 1)}
                aria-label={vi ? "Chân dung tiếp theo" : "Next portrait"}>
                <ArrowRight size={17} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </dialog>
    </section>
  );
}
