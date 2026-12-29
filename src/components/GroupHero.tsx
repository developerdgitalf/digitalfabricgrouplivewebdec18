
import styles from "./GroupHero.module.css";

export default function GroupHero() {
  return (
    <section className={styles.hero} id="group-hero">

      <div className={styles.container}>

        {/* EYEBROW */}
        <div className="df-eyebrow">
            
            DIGITALFABRICs® GROUP OF COMPANIES
          </div>

          <h1 className="df-hero-title">
           Frontier strategy,
            <br />
            <em>AI Engineering and Tech Creatives.</em>
          </h1>

          <p className="df-hero-description">
            We help companies find new markets, put AI to work and design
            experiences that customers remember.
          </p>

        {/* CTA BUTTONS */}
        <div className={styles.actions}>

          <a href="#companies" className={styles.exploreButton}>
            Explore the group
            <span>→</span>
          </a>

          <a href="#framework" className={styles.watchButton}>
            <span className={styles.playButton}>
              ▶
            </span>

            <span>Watch the TI Framework</span>
          </a>

        </div>

      </div>

    </section>
  );
}
