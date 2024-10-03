import styles from "../../styles/speakers.module.css";

export default function SpeakersSection() {
  return (
    <section className={styles.speakers}>
      <div className={styles.container}>
        <h1 className={styles.title}>E-Cell Speakers Showcase</h1>
        <p className={styles.subtitle}>Inspiring Minds, Igniting Innovation</p>
      </div>

      <div className={styles.container}>
        <section className={styles.intro}>
          <h2>Our Distinguished Speakers</h2>
          <p className={styles.wh}>
            We are proud to present the visionary leaders who have graced our
            events with their presence and wisdom. Discover the influential
            speakers who have shared their wisdom and insights at E-Cell events,
            enriching the entrepreneurial spirit.
          </p>
        </section>

        <section className={styles.speakersGrid}>
          {[
            {
              name: "Sumersingh Rajpurohit",
              title: "Founder, Last Moment Tuitions",
            },
            { name: "Hrudyesh Pankhania", title: "Co-Founder, MADDO Group" },
            {
              name: "Dr. Ajay Prabhakar",
              title: "Chairman and Founder, Pioneers Nation",
            },
            { name: "Niket Sarvaiya", title: "Co-Founder and COO, Picostone" },
            { name: "Devesh Chawala", title: "Founder, Chatur Ideas" },
            { name: "Vinit Jain", title: "Founder, Voila Digi" },
          ].map((speaker, index) => (
            <div key={index} className={styles.speakerCard}>
              <img
                src="/placeholder.svg?height=300&width=300"
                alt={speaker.name}
                className={styles.speakerImage}
              />
              <div className={styles.speakerInfo}>
                <h3 className={styles.speakerName}>{speaker.name}</h3>
                <p className={styles.speakerTitle}>{speaker.title}</p>
              </div>
            </div>
          ))}
        </section>
      </div>

      <div className={styles.container}>
        <p className={styles.footer}>
          &copy; 2023 Entrepreneurship Cell. All rights reserved.
        </p>
      </div>
    </section>
  );
}
