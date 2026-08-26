import { publication, benchmarks, researchCorpus } from '@/data/content';
import { SectionHeading, Meter, Chamfer } from './Primitives';

/* The Terranova hero video, likewise demoted to a framed accent. */
const PAPER_VIDEO =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260816_125506_3a597378-ec85-4ebd-bd22-03b45508ac62.mp4';

export default function Research() {
  return (
    <section className="section section-research" id="research">
      <div className="shell">
        <SectionHeading
          index="03"
          kicker="Research"
          title="Recommendations"
          accent="that show their work."
          lede="A year at CMATER Lab spent on one question: can a recommender hit clinical nutrition targets and still explain every choice it makes?"
        />

        <div className="research-grid">
          {/* The paper */}
          <article className="paper-card" data-reveal>
            <video
              className="paper-card-video"
              src={PAPER_VIDEO}
              autoPlay
              loop
              muted
              playsInline
              preload="metadata"
              aria-hidden="true"
            />
            <div className="paper-card-shade" aria-hidden="true" />
            <div className="paper-card-content">
              <div className="paper-card-top">
                <span className="paper-status">{publication.status}</span>
                <span className="paper-publisher">{publication.publisher}</span>
              </div>
              <h3 className="paper-title">{publication.title}</h3>
              <p className="paper-authors">{publication.authors}</p>
              <div className="paper-meta">
                <p className="paper-venue">{publication.venue}</p>
                <p className="paper-note">{publication.note}</p>
              </div>
            </div>
          </article>

          {/* The numbers */}
          <div className="bench" data-reveal data-reveal-delay="90">
            <div className="bench-head">
              <h3 className="sub-head">Evaluation readout</h3>
              <span className="bench-source">NCF22 · MealRec benchmark</span>
            </div>

            <ul className="bench-list">
              {benchmarks.map((b, i) => (
                <li className="bench-row" key={b.metric}>
                  <div className="bench-row-top">
                    <span className="bench-metric">{b.metric}</span>
                    <span className="bench-value">{b.value}</span>
                  </div>
                  <Meter fill={b.bar} delay={220 + i * 110} />
                  <span className="bench-detail">{b.detail}</span>
                </li>
              ))}
            </ul>

            <dl className="corpus">
              {researchCorpus.map((c) => (
                <div className="corpus-item" key={c.k}>
                  <dt>{c.k}</dt>
                  <dd>{c.v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div className="research-method" data-reveal>
          <h3 className="sub-head">Method</h3>
          <ol className="method-flow">
            {[
              { n: 'NHANES profiles', d: 'Clinical activity and health data, 9,254 records, as the grounding layer.' },
              { n: 'NCF preference model', d: 'Neural collaborative filtering learns latent user–meal affinity.' },
              { n: 'PPO agent', d: 'Reinforcement learning optimises protein adequacy, diversity, and calorie targets.' },
              { n: 'SHAP / LIME', d: 'Attribution and counterfactuals turn each recommendation into an explanation.' },
              { n: 'Full-stack delivery', d: 'FastAPI microservice, Node/Prisma backend, React client with a live feedback loop.' },
            ].map((step, i) => (
              <li key={step.n}>
                <span className="method-num">{String(i + 1).padStart(2, '0')}</span>
                <strong>{step.n}</strong>
                <p>{step.d}</p>
              </li>
            ))}
          </ol>
          <div className="research-cta">
            <Chamfer href="#work" tone="accent">
              See it running
            </Chamfer>
          </div>
        </div>
      </div>
    </section>
  );
}
