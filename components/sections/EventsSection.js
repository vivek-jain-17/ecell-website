//return ke niche jo section hai jisko className diya hai, uske andar jo bhi banana hai banao
//use sadha css for styling its in the styles folder events.css karke
//make sure you do not change ANYTHING other than these 2 files
//Ha aur class ke badle className likho, welcome to react
export default function EventsSection() {
  return (
    <section className="events">
       <div class="event-slider">
          <div class="slide">
            <h2>Startup Summit 2024</h2>
            <p>Join us for a day of innovation and entrepreneurship!</p>
          </div>
          <div class="slide">
            <h2>Tech Hackathon</h2>
            <p>48 hours of coding, creativity, and collaboration.</p>
          </div>
          <div class="slide">
            <h2>Investor Pitch Night</h2>
            <p>Present your ideas to top investors in the industry.</p>
          </div>
        </div>
      
        <div class="event-list">
          <div class="event-card">
            <img src="/placeholder.svg?height=200&width=300" alt="Startup Summit 2024"></img>
            <h3>Startup Summit 2024</h3>
            <p>Date: March 15, 2024</p>
            <p>Venue: Main Auditorium</p>
            <p>Speaker: Jane Doe, CEO of TechInnovate</p>
            <div class="event-description">
              <p>Join us for an inspiring day of talks, workshops, and networking opportunities. Learn from successful entrepreneurs and industry experts as they share their insights on building and scaling startups.</p>
            </div>
          </div>
          <div class="event-card">
            <img src="/placeholder.svg?height=200&width=300" alt="Tech Hackathon"></img>
            <h3>Tech Hackathon</h3>
            <p>Date: April 5-7, 2024</p>
            <p>Venue: Computer Science Building</p>
            <p>Mentor: John Smith, CTO of CodeCraft</p>
            <div class="event-description">
              <p>Put your coding skills to the test in this 48-hour hackathon. Work in teams to develop innovative solutions to real-world problems. Prizes for the top projects!</p>
            </div>
          </div>
          <div class="event-card">
            <img src="/placeholder.svg?height=200&width=300" alt="Investor Pitch Night"></img>
            <h3>Investor Pitch Night</h3>
            <p>Date: May 20, 2024</p>
            <p>Venue: Business School Auditorium</p>
            <p>Judge: Sarah Johnson, Partner at VentureFund</p>
            <div class="event-description">
              <p>This is your chance to pitch your startup idea to a panel of experienced investors. Get valuable feedback and potentially secure funding for your venture.</p>
            </div>
          </div>
        </div>
    </section>
  );
}
