import { ArrowUpRight, Sparkles } from 'lucide-react';
import './portfolio.css';

type Project = { title: string; eyebrow: string; description: string; tech: string; video: string; tone: 'dark' | 'light' };

const projects: Project[] = [
  { title: 'NCF22', eyebrow: 'Health AI / Research', description: 'Explainable diet recommendation with neural collaborative filtering, PPO reinforcement learning, SHAP, and LIME.', tech: 'HR@10 0.624 · 9,254 records', video: 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260407_080531_1fe9b14c-9396-4b78-9372-42f4ddbd74c7.mp4', tone: 'dark' },
  { title: 'Foray', eyebrow: 'Market intelligence', description: 'Live market-entry intelligence turning search, news, and trend signals into a Go, Conditional Go, or No-Go verdict.', tech: 'React · FastAPI · Gemini', video: 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260307_083826_e938b29f-a43a-41ec-a153-3d4730578ab8.mp4', tone: 'dark' },
  { title: 'BioLens', eyebrow: 'Computer vision / Health', description: 'AI health tracking through food recognition, e-bill reading, and SMS-based dietary monitoring across 5,000+ grocery items.', tech: 'Computer vision · Android', video: 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260330_153826_e9005cf7-a1c7-4c7d-886f-fea22d644a9c.mp4', tone: 'light' },
  { title: 'Signature Auth', eyebrow: 'ForensiLabs / CNN', description: 'Writer-dependent signature verification with real-time input, built into a forensic evidence toolchain.', tech: 'CNN · Python · Kotlin', video: 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260324_151826_c7218672-6e92-402c-9e45-f1e0f454bdc4.mp4', tone: 'dark' },
  { title: 'Cloud Kitchen DSS', eyebrow: 'Analytics / Operations', description: 'Real-time operations intelligence with voice queries, automated summaries, and performance dashboards.', tech: 'Node · SQL · Analytics', video: 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260328_083109_283f3553-e28f-428b-a723-d639c617eb2b.mp4', tone: 'light' },
  { title: 'AI-Mirah', eyebrow: 'Recommendation / Android', description: 'Intelligent fashion recommendations combining behaviour analysis with a cross-platform mobile experience.', tech: 'Jetpack Compose · ML', video: 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260315_073750_51473149-4350-4920-ae24-c8214286f323.mp4', tone: 'dark' },
];

function ProjectCard({ project, index }: { project: Project; index: number }) {
  return <article className={`project-card project-card-${project.tone}`}><video className="project-card-video" autoPlay muted loop playsInline preload="metadata" aria-hidden="true" src={project.video} /><div className="project-card-shade" /><div className="project-card-content"><div className="project-card-top"><span className="project-card-index">0{index + 1}</span><span className="project-card-eyebrow"><Sparkles size={12} />{project.eyebrow}</span></div><div className="project-card-bottom"><h3>{project.title}</h3><p>{project.description}</p><div className="project-card-meta"><span>{project.tech}</span><ArrowUpRight size={16} /></div></div></div></article>;
}

export default function ProjectShowcase() {
  return <section className="work-section" id="projects"><div className="work-heading"><div><span className="section-kicker">Projects / 04</span><h2>Built for<br /><em>the real world.</em></h2></div><p>Six selected systems from health AI, research, market intelligence, computer vision, and operations.</p></div><div className="project-grid">{projects.map((project, index) => <ProjectCard key={project.title} project={project} index={index} />)}</div></section>;
}
