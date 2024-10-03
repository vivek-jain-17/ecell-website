import styles from "../../styles/events.module.css";

export default function EventsSection() {
  return (
    <section className={styles.events}>
      <div className={styles.eventSlider}>
        <div className={styles.slide}>
          <h2>Startup Summit 2024</h2>
          <p>Join us for a day of innovation and entrepreneurship!</p>
        </div>
        <div className={styles.slide}>
          <h2>Tech Hackathon</h2>
          <p>48 hours of coding, creativity, and collaboration.</p>
        </div>
        <div className={styles.slide}>
          <h2>Investor Pitch Night</h2>
          <p>Present your ideas to top investors in the industry.</p>
        </div>
      </div>

      <div className={styles.eventList}>
        <div className={styles.eventCard}>
          <img
            src="/placeholder.svg?height=200&width=300"
            alt="Startup Summit 2024"
          />
          <h3>Startup Summit 2024</h3>
          <p>Date: March 15, 2024</p>
          <p>Venue: Main Auditorium</p>
          <p>Speaker: Jane Doe, CEO of TechInnovate</p>
          <div className={styles.eventDescription}>
            <p>
              Join us for an inspiring day of talks, workshops, and networking
              opportunities. Learn from successful entrepreneurs and industry
              experts as they share their insights on building and scaling
              startups.
            </p>
          </div>
        </div>
        <div className={styles.eventCard}>
          <img
            src="/placeholder.svg?height=200&width=300"
            alt="Tech Hackathon"
          />
          <h3>Tech Hackathon</h3>
          <p>Date: April 5-7, 2024</p>
          <p>Venue: Computer Science Building</p>
          <p>Mentor: John Smith, CTO of CodeCraft</p>
          <div className={styles.eventDescription}>
            <p>
              Put your coding skills to the test in this 48-hour hackathon. Work
              in teams to develop innovative solutions to real-world problems.
              Prizes for the top projects!
            </p>
          </div>
        </div>
        <div className={styles.eventCard}>
          <img
            src="/placeholder.svg?height=200&width=300"
            alt="Investor Pitch Night"
          />
          <h3>Investor Pitch Night</h3>
          <p>Date: May 20, 2024</p>
          <p>Venue: Business School Auditorium</p>
          <p>Judge: Sarah Johnson, Partner at VentureFund</p>
          <div className={styles.eventDescription}>
            <p>
              This is your chance to pitch your startup idea to a panel of
              experienced investors. Get valuable feedback and potentially
              secure funding for your venture.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
