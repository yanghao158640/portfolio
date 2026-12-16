"use client";
/* Static GitHub Pages export: images are pre-sized files, without an image server. */
/* eslint-disable @next/next/no-img-element */

import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import Lenis from "lenis";
import { ArrowUpRight, ArrowDown, Play, Pause, X, Download, Menu, ChevronLeft, ChevronRight, Github, ExternalLink, Share2, Maximize2 } from "lucide-react";
import { certifications, experiences, practices, profile, projects, skills, type Project } from "@/data";
import { campaigns, CampaignGrid, CampaignViewer } from "./Campaigns";
import { clips, filmSeries, makingOf } from "@/data/films";

type Panel = { kind: "campaign"; index: number } | { kind: "process"; index: number } | { kind: "film"; index: number } | { kind: "cert"; index: number } | { kind: "project"; project: Project } | null;
const links = [{ href: "#films", label: "短剧片段" }, { href: "#posters", label: "商业海报" }, { href: "#projects", label: "交互项目" }, { href: "#about", label: "关于" }, { href: "#certs", label: "认证" }];

function Spark({ className = "" }: { className?: string }) {
  return <svg className={className} viewBox="0 0 100 100" fill="currentColor" aria-hidden="true"><path d="M46 0h8l4 33L84 12l5 6-24 25 35 3v8l-35 4 24 24-5 6-26-21-4 33h-8l-4-33-26 21-5-6 24-24L0 54v-8l35-3L11 18l5-6 26 21z" /></svg>;
}
function SectionLabel({ number, children }: { number: string; children: ReactNode }) {
  return <div className="section-label"><span>{number} /</span>{children}</div>;
}

export default function CreativePortfolio() {
  const osReduced = useReducedMotion();
  const [motionOff, setMotionOff] = useState(false);
  const reduced = !!osReduced || motionOff;
  const [menuOpen, setMenuOpen] = useState(false);
  const [filter, setFilter] = useState("全部");
  const [panel, setPanel] = useState<Panel>(null);
  const [videoError, setVideoError] = useState(false);
  const [copied, setCopied] = useState(false);
  const [shareStatus, setShareStatus] = useState("");
  const dialog = useRef<HTMLDialogElement>(null);
  const heroVideo = useRef<HTMLVideoElement>(null);
  const lenis = useRef<Lenis | null>(null);
  const heroArtwork = useRef<HTMLDivElement>(null);
  const visibleProjects = projects.filter(p => filter === "全部" || p.category === filter);
  const currentFilm = panel?.kind === "film" ? clips[panel.index] : null;
  const isPanelOpen = panel !== null;

  useEffect(() => {
    try { setMotionOff(localStorage.getItem("yyh-motion") === "off"); } catch { /* Storage is optional. */ }
  }, []);
  useEffect(() => {
    document.documentElement.dataset.motion = reduced ? "off" : "on";
    if (reduced) return;
    const smooth = new Lenis({ duration: 1.05, smoothWheel: true, syncTouch: false, anchors: { offset: -84 } });
    lenis.current = smooth;
    let frame: number;
    const tick = (time: number) => { smooth.raf(time); frame = requestAnimationFrame(tick); };
    frame = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(frame); smooth.destroy(); lenis.current = null; };
  }, [reduced]);
  useEffect(() => {
    const video = heroVideo.current;
    if (!video || reduced || (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData) { video?.pause(); return; }
    let inView = true;
    const update = () => { if (inView && !document.hidden) video.play().catch(() => {}); else video.pause(); };
    const observer = new IntersectionObserver(([entry]) => { inView = entry.isIntersecting; update(); });
    observer.observe(video);
    document.addEventListener("visibilitychange", update);
    update();
    return () => { observer.disconnect(); document.removeEventListener("visibilitychange", update); video.pause(); };
  }, [reduced]);
  useEffect(() => {
    if (!isPanelOpen) return;
    const element = dialog.current;
    if (!element) return;
    const previousFocus = document.activeElement as HTMLElement | null;
    element.showModal();
    lenis.current?.stop();
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { element.close(); document.body.style.overflow = previous; lenis.current?.start(); previousFocus?.focus({ preventScroll: true }); };
  }, [isPanelOpen]);
  useEffect(() => { setVideoError(false); }, [currentFilm?.src]);
  const toggleMotion = () => {
    const next = !motionOff; setMotionOff(next);
    try { localStorage.setItem("yyh-motion", next ? "off" : "on"); } catch { /* No persistence needed. */ }
  };
  const copyEmail = async () => {
    try { await navigator.clipboard.writeText(profile.email); setCopied(true); window.setTimeout(() => setCopied(false), 2400); }
    catch { window.location.href = `mailto:${profile.email}`; }
  };
  const sharePortfolio = async () => {
    const url = "https://yanghao158640.github.io/";
    const data = { title: "杨豫豪 · 个人作品集", text: "AI 短剧 · 商业海报 · 交互项目", url };
    try {
      if (navigator.share) { await navigator.share(data); setShareStatus("已打开系统分享"); }
      else { await navigator.clipboard.writeText(url); setShareStatus("网站链接已复制"); }
    } catch (error) {
      if ((error as DOMException).name !== "AbortError") setShareStatus("请复制浏览器地址栏中的链接分享");
    }
  };
  const reveal = reduced ? {} : { initial: { y: 28, opacity: 0 }, whileInView: { y: 0, opacity: 1 }, viewport: { once: true, amount: 0.08 }, transition: { duration: 0.65 } };

  return <div className="portfolio">
    <a className="skip-link" href="#main">跳到主要内容</a>
    <header className="site-header">
      <a className="brand" href="#home" aria-label="杨豫豪，回到首页"><Spark /><span>杨豫豪<small>YANG YUHAO</small></span></a>
      <nav id="main-navigation" aria-label="主导航" className={menuOpen ? "main-nav is-open" : "main-nav"}>{links.map(link => <a key={link.href} href={link.href} onClick={() => setMenuOpen(false)}>{link.label}<span>↗</span></a>)}</nav>
      <a className="nav-contact" href="#contact">聊聊想法 <ArrowUpRight size={17} /></a>
      <button className="menu-toggle" aria-label={menuOpen ? "关闭导航" : "打开导航"} aria-expanded={menuOpen} aria-controls="main-navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
    </header>
    <main id="main">
      <section className="hero section-shell" id="home" aria-labelledby="hero-title">
        <div className="hero-topline"><span><i /> 持续探索，持续创造</span><span>PERSONAL PORTFOLIO — 2026</span></div>
        <div className="hero-layout"><div className="hero-copy">
          <p className="eyebrow">环境工程 × AI × 影像创作</p>
          <h1 id="hero-title"><span>让想象</span><span className="hero-last">不止于<span className="outlined">想象</span><em>。</em></span></h1>
          <p className="hero-description">你好，我是<strong>杨豫豪</strong>。<br />我学环境工程，也用 AI 拍短剧、做海报，<br />还把专业课里的难题做成能上手的工具。</p>
          <div className="hero-actions"><a className="button button-dark" href="#films"><Play size={16} fill="currentColor" /> 观看短剧片段 <ArrowUpRight size={19} /></a><a className="text-link" href="https://raw.githubusercontent.com/yanghao158640/yanghao158640.github.io/main/resume/yangyuhao-resume-2026-film.pdf" download>下载简历 <Download size={16} /></a></div>
        </div><div className="hero-art" ref={heroArtwork} onPointerMove={e => {
          if (reduced || e.pointerType !== "mouse") return;
          const rect = e.currentTarget.getBoundingClientRect();
          e.currentTarget.style.setProperty("--mx", `${((e.clientX - rect.left) / rect.width - .5) * 13}deg`);
          e.currentTarget.style.setProperty("--my", `${-((e.clientY - rect.top) / rect.height - .5) * 9}deg`);
        }} onPointerLeave={() => { heroArtwork.current?.style.setProperty("--mx", "0deg"); heroArtwork.current?.style.setProperty("--my", "0deg"); }}>
          <div className="orbit orbit-one" /><div className="orbit orbit-two" /><div className="art-cross cross-top">+</div><div className="art-cross cross-bottom">+</div><div className="art-annotation">IDEA → FRAME → REALITY</div>
          <button className="film-layer layer-back" onClick={() => setPanel({ kind: "film", index: 1 })} aria-label={`播放片段 · ${clips[1].title}`}><img src={clips[1].poster} alt={clips[1].alt} /><span>SCENE / 02</span></button>
          <button className="film-layer layer-front" onClick={() => setPanel({ kind: "film", index: 0 })} aria-label={`播放片段 · ${clips[0].title}`}><video ref={heroVideo} src={reduced ? undefined : "/films/hero-loop.mp4"} poster="/films/island.jpg" muted loop playsInline preload="none" aria-hidden="true" /><span className="viewfinder top-left" /><span className="viewfinder bottom-right" /><span className="live-label"><i /> AI SHORT FILM</span><span className="art-title">海妖囚岛<small>THE SIREN ISLAND</small></span><span className="round-play"><Play fill="currentColor" size={20} /></span></button>
          <div className="art-sticker"><Spark /><span>MAKE<br />IT REAL.</span></div><span className="art-footnote">故事，正在发生。</span>
        </div></div>
        <div className="hero-bottom"><span>河南城建学院 · 环境工程 · 2026 级</span><a href="#films">向下，发现更多 <ArrowDown size={15} /></a><button className="motion-toggle" onClick={toggleMotion} aria-pressed={motionOff} disabled={!!osReduced}>{reduced ? <Play size={13} /> : <Pause size={13} />}{osReduced ? "已跟随系统减少动效" : motionOff ? "开启动效" : "暂停动效"}</button></div>
      </section>
      <div className="ticker" aria-hidden="true"><div className="ticker-track">{[0, 1].map(i => <span key={i}>IMAGINE <Spark /> CREATE <Spark /> EXPERIMENT <Spark /> REPEAT <Spark /> </span>)}</div></div>
      <section className="cinema" id="films" aria-labelledby="films-title"><div className="cinema-ambient" /><div className="section-shell cinema-content">
        <SectionLabel number="01">SHORT FILM / 短剧片段</SectionLabel>
        <motion.div className="cinema-heading" {...reveal}><div><p className="lime-text">海妖囚岛 · AI 短剧系列</p><h2 id="films-title">每次救女儿，<br /><span>我都会失去记忆。</span></h2></div><div className="cinema-intro"><p>{filmSeries.description}</p><div className="film-meta"><span>精选 {clips.length} 段</span><span>共 40 秒</span><span>竖屏短剧</span></div><button className="button button-lime" onClick={() => setPanel({ kind: "film", index: 0 })}><Play size={15} fill="currentColor" /> 播放首个片段 <ArrowUpRight size={18} /></button></div></motion.div>
        <div className="episode-rail scene-grid">
          {clips.map((clip, index) => (
            <motion.button key={clip.id} className="episode" {...reveal}
              transition={{ duration: reduced ? 0 : .6, delay: reduced ? 0 : index * .06 }}
              onClick={() => setPanel({ kind: "film", index })}
              aria-label={`播放片段 ${clip.title}，${clip.duration}`}>
              <div className="episode-image">
                <img src={clip.poster} alt={clip.alt} loading="lazy" width={720} height={1280} />
                <span className="episode-play"><Play size={18} fill="currentColor" /></span>
                <span className="episode-runtime">{clip.duration}</span>
              </div>
              <div className="episode-caption"><span>SCENE / {clip.id}<b>{clip.title}</b></span><ArrowUpRight size={22} /></div>
            </motion.button>
          ))}
        </div>
        <section className="film-making" aria-labelledby="making-title">
          <div className="making-copy"><span className="eyebrow lime-text">BEHIND THE FRAMES / 创作说明</span><h3 id="making-title">从角色到分镜</h3>
            <div className="making-meta"><span>{filmSeries.role}</span><span>{filmSeries.completed} 完成</span></div>
            <p>{filmSeries.contribution}</p>
            <dl className="making-details"><div><dt>创作目标</dt><dd>用“营救与遗忘”的冲突，完成五集竖屏叙事。</dd></div><div><dt>制作重点</dt><dd>通过角色参考与逐镜分镜，梳理人物外观、道具状态和镜头衔接，再组织生成素材与剪辑。</dd></div><div><dt>使用工具</dt><dd className="making-tools">{filmSeries.tools.map(tool => <span key={tool}>{tool}</span>)}</dd></div></dl>
            <p className="making-caption">这里展示本项目的实际角色与分镜素材，点击可放大查看。</p>
          </div>
          <div className="making-gallery">{makingOf.map((item, index) => <figure key={item.src} className={`making-figure making-figure-${index}`}><button onClick={() => setPanel({ kind: "process", index })} aria-label={`放大查看${item.title}`}><img src={item.src} alt={item.alt} loading="lazy" width={index === 0 ? 1600 : 900} height={index === 0 ? 900 : 1600} /><span><Maximize2 size={16} /> 查看原图</span></button><figcaption><b>{item.title}</b><p>{item.description}</p></figcaption></figure>)}</div>
        </section>
      </div></section>
      <section className="campaign-section" id="posters" aria-labelledby="campaign-title">
        <div className="section-shell">
          <SectionLabel number="02">CAMPAIGN DESIGN / 商业海报</SectionLabel>
          <div className="section-heading">
            <h2 id="campaign-title">商业概念海报<span>.</span></h2>
            <p>饮品、香氛与运动装备的三组视觉练习。<br />自主命题 · AI 生成 · 非品牌委托</p>
          </div>
          <CampaignGrid onSelect={index => setPanel({ kind: "campaign", index })} />
        </div>
      </section>
      <section className="projects-section section-shell" id="projects" aria-labelledby="projects-title"><SectionLabel number="03">INTERACTIVE PROJECTS / 交互项目</SectionLabel>
        <motion.div className="section-heading" {...reveal}><h2 id="projects-title">可以上手的<span className="serif-word">项目。</span></h2><p>用环境工程的视角观察问题，<br />用 AI 与代码把答案做出来。<br /><span className="muted">{projects.length} 个可以打开、体验的项目。</span></p></motion.div>
        <div className="project-filters" role="group" aria-label="按作品类型筛选">{["全部", "环境工程", "AI应用", "互动游戏", "课程学习"].map(category => <button key={category} aria-pressed={filter === category} onClick={() => setFilter(category)}>{category}{category === "全部" && <sup>05</sup>}</button>)}</div><p className="sr-only" aria-live="polite">显示 {visibleProjects.length} 个{filter === "全部" ? "" : filter}作品</p>
        <div className="project-grid">{visibleProjects.map((project, index) => <motion.article key={project.id} className={`project-item ${filter === "全部" && index > 1 ? "project-small" : ""}`} {...reveal}><button className={`project-visual project-visual-${project.id}`} onClick={() => setPanel({ kind: "project", project })} aria-label={`了解${project.title}`}><span className="project-index">PROJECT / {String(project.id).padStart(2, "0")}</span><img src={project.img} alt={project.title + "实际界面"} width={1280} height={720} loading="lazy" /><span className="project-open"><ArrowUpRight size={24} /></span></button><div className="project-info"><span className="project-category">{project.category} / {project.tags.join(" · ")}</span><h3><button onClick={() => setPanel({ kind: "project", project })}>{project.title}</button></h3>{project.caseStudy ? <><div className="case-meta"><span>{project.caseStudy.role}</span><time dateTime="2026-10">{project.caseStudy.completed}</time></div><dl className="case-summary"><div><dt>问题</dt><dd>{project.caseStudy.problem}</dd></div><div><dt>我的做法</dt><dd>{project.caseStudy.approach}</dd></div><div><dt>成果</dt><dd>{project.caseStudy.result}</dd></div></dl><ul className="case-highlights">{project.caseStudy.highlights.map(item => <li key={item}>{item}</li>)}</ul></> : <p>{project.des}</p>}<div className="project-card-actions">{project.caseStudy && <button className="case-detail-link" onClick={() => setPanel({ kind: "project", project })}>查看案例 <ArrowUpRight size={16} /></button>}<a className="text-link" href={project.link} target="_blank" rel="noopener noreferrer">{project.linkLabel} <ArrowUpRight size={16} /></a></div></div></motion.article>)}</div>
        <div className="practice-block" id="approach"><div><span className="eyebrow">SMALL EXPERIMENTS</span><h3>小想法，也认真做。</h3></div><div>{practices.map(item => <details className="practice-row" key={item.id}><summary><span>0{item.id}</span><strong>{item.title}</strong><span className="practice-tags">{item.tags.join(" / ")}</span><span className="plus">+</span></summary><p>{item.des}</p></details>)}</div></div>
      </section>
      <section className="about-section" id="about" aria-labelledby="about-title"><div className="section-shell"><SectionLabel number="04">ABOUT ME / 探索进行时</SectionLabel>
        <div className="about-layout"><motion.div className="about-manifesto" {...reveal}><span className="eyebrow">ENGINEERING MIND. CREATIVE SOUL.</span><h2 id="about-title">专业是起点，<br />好奇心<span>没有边界。</span></h2><Spark className="about-spark" /><p>我在环境工程与 AI 之间探索，<br />也在代码与影像之间寻找新的表达。</p><a className="text-link" href="/resume.html">阅读完整简历 <ArrowUpRight size={17} /></a></motion.div><div className="about-details"><p className="about-intro">{profile.intro}</p><dl className="bio-list"><div><dt>姓名</dt><dd>{profile.name}</dd></div><div><dt>教育</dt><dd>{profile.school} · {profile.major}</dd></div><div><dt>所在</dt><dd>{profile.location} · 2026 级本科在读</dd></div><div><dt>最近</dt><dd>尝试 AI 影像与商业海报设计，持续完善污水处理模拟器与「先学一点」学习规划工具。</dd></div></dl><div className="about-stats"><div><strong>0{campaigns.length}</strong><span>概念海报</span></div><div><strong>{String(projects.length).padStart(2, "0")}</strong><span>在线项目</span></div><div><strong>08</strong><span>AI 领域认证</span></div></div></div></div>
        <div className="journey" id="experience"><div className="journey-title"><h3>一直在路上。</h3><span>LEARNING, MAKING, GROWING.</span></div><div className="journey-grid">{experiences.map(item => <div className="journey-item" key={item.id}><span>{item.period}</span><h4>{item.title}</h4><small>{item.role}</small><p>{item.desc}</p></div>)}</div></div>
        <div className="skills-panel" id="skills"><div><h3>我的工具箱</h3><p>持续练习，不设终点。<br /><small>分值为当前能力自评。</small></p></div><div className="skill-list">{skills.map(skill => <div className="skill" key={skill.name}><div><span>{skill.name}</span><span>{skill.level}<small> / 100</small></span></div><div className="skill-track"><span style={{ width: `${skill.level}%` }} /></div></div>)}</div></div>
      </div></section>
      <section className="cert-section section-shell" id="certs" aria-labelledby="cert-title"><SectionLabel number="05">CREDENTIALS / 学习的印记</SectionLabel><div className="section-heading"><h2 id="cert-title">热爱，有迹可循。</h2><p>8 项 AI 领域专业认证。<br />点击查看证书原件。</p></div><div className="cert-grid">{certifications.map((cert, index) => <button className="cert-item" key={cert.id} onClick={() => setPanel({ kind: "cert", index })}><span className="cert-order">{String(index + 1).padStart(2, "0")}</span><img src={cert.img} alt={cert.title + "证书缩略图"} loading="lazy" /><span className="cert-text"><b>{cert.title}</b><small>{cert.issuer}</small><em>{cert.date}</em></span><ArrowUpRight className="cert-arrow" size={22} /></button>)}</div></section>
      <footer className="contact-section" id="contact"><div className="section-shell"><SectionLabel number="06">LET’S TALK / 下一次创造</SectionLabel><div className="contact-heading"><h2>你的想法，<br />值得<span>被实现。</span></h2><a className="contact-orb" href={`mailto:${profile.email}`} aria-label="给杨豫豪发送邮件"><ArrowUpRight /></a></div><div className="contact-details"><div className="contact-invitation"><h3>下一次，一起做点有意思的。</h3><p>欢迎交流 AI 影像、海报设计与交互开发，<br />也期待相关项目合作与实习交流。</p><div className="contact-topics"><span>AI 影像</span><span>海报设计</span><span>交互开发</span><span>项目 / 实习交流</span></div><a className="contact-mail-button" href={`mailto:${profile.email}?subject=${encodeURIComponent("来自作品集的交流")}`}>发邮件聊聊 <ArrowUpRight size={18} /></a></div><div><a className="email-link" href={`mailto:${profile.email}`}>{profile.email} <ArrowUpRight size={24} /></a><button className="copy-email" onClick={copyEmail} aria-live="polite">{copied ? "邮箱已复制 ✓" : "复制邮箱"}</button><a className="phone-link" href={`tel:${profile.phone}`}>{profile.phone}</a></div></div><div className="share-row"><div><Share2 size={18} /><span>把这个作品集分享给朋友</span></div><button onClick={sharePortfolio}>分享网站 <ArrowUpRight size={16} /></button><span className="share-status" role="status">{shareStatus}</span></div><div className="footer-bottom"><span>© 2026 杨豫豪 · 保持好奇，持续创造。</span><div><a href="https://github.com/yanghao158640" target="_blank" rel="noopener noreferrer"><Github size={15} /> GitHub ↗</a><a href="https://raw.githubusercontent.com/yanghao158640/yanghao158640.github.io/main/resume/yangyuhao-resume-2026-film.pdf" download><Download size={15} /> 简历 PDF</a><a href="https://raw.githubusercontent.com/yanghao158640/yanghao158640.github.io/main/resume/yangyuhao-portfolio.pdf" download="杨豫豪_作品集.pdf"><Download size={15} /> 作品集 PDF</a><a href="#home">回到顶部 ↑</a></div></div></div></footer>
    </main>
    {panel && <dialog ref={dialog} className={`viewer-dialog ${panel.kind}-dialog`} aria-labelledby="viewer-title" data-lenis-prevent onCancel={() => setPanel(null)} onClick={e => { if (e.target === e.currentTarget) setPanel(null); }} onKeyDown={e => {
      if (panel.kind === "campaign" && (e.key === "ArrowRight" || e.key === "ArrowLeft")) {
        e.preventDefault();
        const step = e.key === "ArrowRight" ? 1 : -1;
        setPanel({ kind: "campaign", index: (panel.index + step + campaigns.length) % campaigns.length });
        return;
      }
      if (panel.kind !== "cert") return;
      if (e.key === "ArrowRight") { e.preventDefault(); setPanel({ kind: "cert", index: (panel.index + 1) % certifications.length }); }
      if (e.key === "ArrowLeft") { e.preventDefault(); setPanel({ kind: "cert", index: (panel.index - 1 + certifications.length) % certifications.length }); }
    }}><div className="viewer-inner"><button className="viewer-close" aria-label="关闭弹窗" onClick={() => setPanel(null)} autoFocus><X size={22} /></button>
      {panel.kind === "campaign" && <CampaignViewer index={panel.index} onSelect={index => setPanel({ kind: "campaign", index })} />}
      {panel.kind === "film" && currentFilm && <div className="film-viewer"><div className="mobile-player-top"><p>海妖囚岛 <span>片段 {currentFilm.id} · {currentFilm.title}</span></p><div aria-label="手机选择片段">{clips.map((ep, index) => <button key={ep.id} aria-label={`切换到片段 ${ep.title}`} aria-pressed={index === panel.index} onClick={() => setPanel({ kind: "film", index })}>{ep.id}</button>)}</div></div><div className="player-stage"><video key={currentFilm.src} src={currentFilm.src} poster={currentFilm.poster} controls autoPlay playsInline preload="metadata" onError={() => setVideoError(true)} aria-label={`短剧片段 · ${currentFilm.title}`} />{videoError && <p className="video-error" role="alert">视频暂时无法加载。<a href={currentFilm.src}>直接打开视频</a>，或稍后重试。</p>}</div><aside className="player-sidebar"><span className="eyebrow lime-text">NOW SHOWING / 正在放映</span><h2 id="viewer-title">{filmSeries.title}</h2><p>{filmSeries.world} · {filmSeries.format}</p><div className="now-episode" aria-live="polite">{currentFilm.title} <span>{currentFilm.duration}</span></div><div className="player-episodes" aria-label="选择片段">{clips.map((ep, i) => <button key={ep.id} aria-label={`切换到片段 ${ep.title}`} aria-pressed={i === panel.index} onClick={() => setPanel({ kind: "film", index: i })}><img src={ep.poster} alt="" /><span>SCENE {ep.id}<b>{ep.title}</b></span><small>{ep.duration}</small>{i === panel.index && <Play size={13} fill="currentColor" />}</button>)}</div><div className="player-navigation"><button disabled={panel.index === 0} onClick={() => setPanel({ kind: "film", index: panel.index - 1 })}><ChevronLeft size={17} /> 上一段</button><button disabled={panel.index === clips.length - 1} onClick={() => setPanel({ kind: "film", index: panel.index + 1 })}>下一段 <ChevronRight size={17} /></button></div><a className="player-direct" href={currentFilm.src} target="_blank" rel="noopener noreferrer">独立窗口播放 <ExternalLink size={13} /></a></aside></div>}
      {panel.kind === "process" && <div className="process-viewer"><h2 id="viewer-title">{makingOf[panel.index].title}</h2><p>{makingOf[panel.index].description}</p><img src={makingOf[panel.index].src} alt={makingOf[panel.index].alt} /><a className="text-link" href={makingOf[panel.index].src} target="_blank" rel="noopener noreferrer">在新窗口查看 <ExternalLink size={16} /></a></div>}
      {panel.kind === "cert" && <div className="cert-viewer"><div className="cert-viewer-image"><img src={certifications[panel.index].img} alt={certifications[panel.index].title + "证书原件"} /></div><div className="cert-viewer-info"><div><h2 id="viewer-title">{certifications[panel.index].title}</h2><p>{certifications[panel.index].issuer}</p><p>{certifications[panel.index].note}</p></div><div className="cert-navigation"><button aria-label="上一张证书" onClick={() => setPanel({ kind: "cert", index: (panel.index - 1 + certifications.length) % certifications.length })}><ChevronLeft /></button><span>{panel.index + 1} / {certifications.length}</span><button aria-label="下一张证书" onClick={() => setPanel({ kind: "cert", index: (panel.index + 1) % certifications.length })}><ChevronRight /></button></div></div></div>}
      {panel.kind === "project" && <div className="project-viewer"><img src={panel.project.img} alt={panel.project.title + "实际界面"} /><div className="project-viewer-copy"><span className="eyebrow">{panel.project.category}</span><h2 id="viewer-title">{panel.project.title}</h2>{panel.project.caseStudy && <div className="case-meta"><span>{panel.project.caseStudy.role}</span><span>{panel.project.caseStudy.completed} 完成</span></div>}<p>{panel.project.detail?.summary || panel.project.des}</p><ul>{panel.project.detail?.points.map(point => <li key={point}>{point}</li>)}</ul>{panel.project.detail?.tryThis && <div className="try-this"><b>可以这样体验</b><p>{panel.project.detail.tryThis}</p></div>}<div className="project-viewer-actions"><a className="button button-lime" href={panel.project.link} target="_blank" rel="noopener noreferrer">{panel.project.linkLabel} <ArrowUpRight size={18} /></a>{panel.project.repo && <a className="text-link" href={panel.project.repo} target="_blank" rel="noopener noreferrer">GitHub 源码 <Github size={17} /></a>}</div></div></div>}
    </div></dialog>}
  </div>;
}
