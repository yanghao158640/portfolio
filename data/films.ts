export const filmSeries = {
  title: "每次救女儿，我都会失去记忆",
  world: "海妖囚岛",
  format: "AI 短剧 / 竖屏影像",
  link: "https://yanghao158640.github.io/#films",
  description: "每救女儿一次，就会失去一段记忆。如果连她的模样都忘了，还能找到她吗？",
  episodeCount: 5,
  completed: "2026.10",
  role: "独立创作",
  tools: ["LibTV", "可灵", "GPT"],
  contribution: "从策划、剧本、角色设定与分镜，到提示词、AI 生成、素材修改和成片剪辑，均由我独立完成。",
};

export const makingOf = [
  {
    src: "/films/process-character.jpg",
    title: "01 / 角色设定",
    description: "塞芮／梅瑞娅的身份与衣装参考，记录脸部、耳鳍、服装及不同视角。",
    alt: "塞芮／梅瑞娅角色参考：面部细节与正面、侧面、背面衣装",
  },
  {
    src: "/films/process-storyboard.jpg",
    title: "02 / 分镜设计",
    description: "第三集开场 0–15 秒的九宫格分镜，用于梳理镜头顺序、构图和人物状态。",
    alt: "海妖囚岛第三集开场九宫格分镜，展示角色、道具和场景之间的镜头衔接",
  },
];

export const clips = [
  { id: "01", title: "黎明的地图", duration: "00:12", alt: "晨光中的海岛与高塔" },
  { id: "02", title: "铁门前的钟声", duration: "00:14", alt: "银发男子在铁门前回望" },
  { id: "03", title: "门下的密信", duration: "00:14", alt: "母亲低头抱着女儿" },
].map(clip => ({
  ...clip,
  src: `/films/scene-${clip.id}.mp4`,
  poster: `/films/scene-${clip.id}.jpg`,
}));
