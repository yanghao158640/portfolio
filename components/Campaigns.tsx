/* eslint-disable @next/next/no-img-element */
import { ArrowUpRight, ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";

export const campaigns = [
  {
    name: "ZEST UP", category: "血橙汽水", file: "/campaigns/orange.webp",
    alt: "鲜橙色背景上，冰凉的橙味汽水罐从果片与飞溅的气泡中跃出",
    concept: "拉环刚打开的那一秒。倾斜的罐身和飞溅的汽水沿着同一条弧线展开，罐壁上的水珠让人先感到冰凉，再想到血橙的酸甜。",
    colors: ["#fa4905", "#fff2d6", "#9e1704"],
  },
  {
    name: "SILVAE", category: "植物香氛", file: "/campaigns/botanical.webp",
    alt: "橄榄枝下，木盖绿香水瓶在浅色石台上折射出日光",
    concept: "用一道透过瓶身的绿光表现雨后的气味。叶影落在粗糙的石面上，木纹、玻璃和留白让视线慢慢停在香水瓶上。",
    colors: ["#485127", "#f5ead4", "#734b29"],
  },
  {
    name: "VECTOR 01", category: "竞速跑鞋", file: "/campaigns/shoe.webp",
    alt: "钴蓝跑道之上，银色跑鞋悬空，荧光黄斜体字与鞋底呼应",
    concept: "定格脚掌离地的瞬间。跑道的弧线引向鞋底，斜体标题顺着鞋身向前倾，荧光黄把目光从标题带到前掌。",
    colors: ["#0b269b", "#eeff01", "#c7d7f0"],
  },
];

type Props = { onSelect: (index: number) => void };

export function CampaignGrid({ onSelect }: Props) {
  return <div className="campaign-grid">
    {campaigns.map((item, index) => (
      <button key={item.name} className="campaign-print" onClick={() => onSelect(index)}
        aria-label={`放大查看 ${item.name} · ${item.category}概念海报`}>
        <span className="campaign-image">
          <img src={item.file} width={1024} height={1536} loading="lazy" alt={item.alt} />
          <span className="campaign-expand"><Maximize2 size={18} /></span>
        </span>
        <span className="campaign-label">
          <span><b>{item.name}</b><span>{item.category}</span></span>
          <span className="ink-samples" aria-hidden="true">{item.colors.map(color =>
            <i key={color} style={{ background: color }} />)}</span>
        </span>
      </button>
    ))}
  </div>;
}

export function CampaignViewer({ index, onSelect }: Props & { index: number }) {
  const item = campaigns[index];
  return <div className="campaign-view">
    <img src={item.file} alt={item.alt} />
    <div className="campaign-copy" aria-live="polite">
      <span className="eyebrow lime-text">CONCEPT POSTER / {item.category}</span>
      <h2 id="viewer-title">{item.name}</h2>
      <p>{item.concept}</p>
      <a className="text-link" href={item.file} target="_blank" rel="noopener noreferrer">查看高清图 <ArrowUpRight size={18} /></a>
      <div className="campaign-controls">
        <button onClick={() => onSelect((index + campaigns.length - 1) % campaigns.length)} aria-label="上一张海报"><ChevronLeft /></button>
        <span>0{index + 1} / 0{campaigns.length}</span>
        <button onClick={() => onSelect((index + 1) % campaigns.length)} aria-label="下一张海报"><ChevronRight /></button>
      </div>
    </div>
  </div>;
}
