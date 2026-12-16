/* eslint-disable @next/next/no-img-element */
import { useRef, useState } from "react";
import { ArrowDown, ArrowUpRight, ChevronLeft, ChevronRight, Play } from "lucide-react";
import { campaigns } from "./Campaigns";
import { projects } from "@/data";

const features = [
  { label: "短剧片段", title: "海妖囚岛", english: "The Siren Island", href: "#films",
    description: "每次救女儿，我都会失去记忆。", action: "播放片段", more: "创作手记" },
  { label: "商业海报", title: "商业海报", english: "Campaign Posters", href: "#posters",
    description: "血橙汽水、植物香氛与竞速跑鞋。", action: "浏览大图", more: "海报展厅" },
  { label: "交互项目", title: "污水模拟器", english: "Water Lab", href: "#projects",
    description: "切换冬季和雨季，观察水质与能耗的变化。", action: "查看模拟器", more: "所有项目" },
];

export default function WorkCover({ onOpen }: { onOpen: (index: number) => void }) {
  const [index, setIndex] = useState(0);
  const start = useRef<[number,number] | null>(null);
  const feature = features[index];
  const step = (n: number) => setIndex(i => (i + n + features.length) % features.length);

  return <section className="work-cover" id="home" aria-label="代表作品" aria-roledescription="轮播"
    onTouchStart={e => { start.current = e.touches.length === 1 ? [e.touches[0].clientX, e.touches[0].clientY] : null; }}
    onTouchEnd={e => {
      if (!start.current) return;
      const dx = e.changedTouches[0].clientX - start.current[0];
      const dy = e.changedTouches[0].clientY - start.current[1];
      if (Math.abs(dx) > Math.max(60, Math.abs(dy) * 2)) step(dx > 0 ? -1 : 1);
      start.current = null;
    }}>
    <h1 className="sr-only">杨豫豪的作品集 · 影像、海报与交互设计</h1>
    <div aria-hidden="true" className={`cover-art artwork-${index}`} key={feature.href}>
      {index === 0 && <img className="cover-landscape" alt="" src="/films/island-cover.webp" width={1774} height={887} />}
      {index === 1 && <div className="print-fan">{campaigns.map(p => <img alt="" src={p.file} key={p.name} />)}</div>}
      {index === 2 && <div className="lab-perspective"><img alt="" src={projects[0].img} /></div>}
    </div>
    <div className="cover-layout section-shell">
      <div className="cover-copy" aria-live="polite" aria-atomic="true">
        <div className="cover-credit"><i /> SELECTED WORKS <span>/</span> 2026</div>
        <div className="cover-words" key={feature.title}>
          <h2>{feature.title}</h2>
          <p lang="en">{feature.english}</p>
          <p>{feature.description}</p>
        </div>
        <div className="cover-actions">
          <button onClick={() => onOpen(index)}>{index === 0 ? <Play size={15} fill="currentColor" /> : <ArrowUpRight size={17} />}{feature.action}</button>
          <a href={index === 0 ? "#making" : feature.href}>{feature.more} <ArrowDown size={15} /></a>
        </div>
      </div>
      <div className="cover-dock">
        <div className="cover-pages" role="group" aria-label="选择封面">
          {features.map((item, i) => <button key={item.title} onClick={() => setIndex(i)} aria-pressed={index === i}>
            <span>0{i+1}</span>{item.label}
          </button>)}
        </div>
        <div className="cover-stepper">
          <button aria-label="上一张封面" onClick={() => step(-1)}><ChevronLeft size={21} /></button>
          <button aria-label="下一张封面" onClick={() => step(1)}><ChevronRight size={21} /></button>
        </div>
      </div>
    </div>
  </section>;
}
