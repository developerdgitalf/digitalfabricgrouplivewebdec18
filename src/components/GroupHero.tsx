
import styles from "./GroupHero.module.css";

export default function GroupHero() {
  return (
    <section className={styles.hero} id="group-hero">

      <div className={styles.container}>

        {/* EYEBROW */}
        <div className={styles.eyebrow}>
          <span className={styles.line}></span>
          <span>DIGITALFABRIC® GROUP OF COMPANIES</span>
        </div>

        {/* MAIN HEADING */}
        <h1 className={styles.heading}>
          Business strategy,
          <br />
          <em>AI and design.</em>
        </h1>

        {/* DESCRIPTION */}
        <p className={styles.description}>
          We help companies find new markets, put AI to work and design
          <br className={styles.desktopBreak} />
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
