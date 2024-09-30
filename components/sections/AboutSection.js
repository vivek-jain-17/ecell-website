//return ke niche jo section hai jisko className diya hai, uske andar jo bhi banana hai banao
//use sadha css for styling its in the styles folder about.css karke
//make sure you do not change ANYTHING other than these 2 files
//Ha aur class ke badle className likho, welcome to react
export default function AboutSection() {
  return (
    <section className="about">
      <div> <main class="container">
        <section class="about-section">
            <h1>About Our Entrepreneurship Program</h1>
            <p>Welcome to the Entrepreneurship Program at RGIT. We are dedicated to fostering innovation, creativity, and business acumen in our students, preparing them to become the next generation of successful entrepreneurs and business leaders in an ever-evolving global marketplace.</p>
        </section>

        <section class="about-section mission-vision">
            <div class="mission">
                <h2>Our Mission</h2>
                <p>To empower students with the knowledge, skills, and resources necessary to transform innovative ideas into successful businesses, contributing to economic growth and societal progress in the digital age.</p>
            </div>
            <div class="vision">
                <h2>Our Vision</h2>
                <p>To be recognized as a leading entrepreneurship program, known for producing visionary entrepreneurs who drive positive change in the global business landscape and tackle the world's most pressing challenges.</p>
            </div>
        </section>

        <section class="about-section">
            <h2>Our Team</h2>
            <div class="team-member">
                <h3>someone</h3>
                <p class="role">something</p>
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Excepturi harum hic itaque recusandae dolore pariatur labore maiores assumenda totam a, ipsam ipsa. Deleniti quibusdam quisquam, soluta consequuntur recusandae dolores in.
                Dolore, aut aliquam illum impedit molestias nemo obcaecati beatae quas totam quam commodi numquam? Quas rerum sint accusamus eos nisi pariatur maiores quam eveniet mollitia placeat similique, maxime dolorem debitis!</p>
            </div>
            <div class="team-member">
                <h3>someone</h3>
                <p class="role">something</p>
                <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Nam ea et, laborum mollitia neque illum a quae tenetur cumque exercitationem, consequatur architecto reiciendis numquam qui eos, placeat adipisci fuga culpa!
                Sed corrupti sequi labore molestias earum. Doloremque magnam obcaecati rem expedita, delectus laborum? Odit eos aperiam voluptatibus repellat fugiat atque nesciunt. Nihil, saepe in tempora eaque cupiditate ab quam culpa.</p>
            </div>
            <div class="team-member">
                <h3>someone</h3>
                <p class="role">something</p>
                <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Quisquam, sit. Adipisci neque iure sint nemo accusantium dolor laborum labore, molestias obcaecati voluptatem corporis doloribus, ut delectus! Nisi quaerat esse reiciendis!
                Voluptates perspiciatis blanditiis corporis eum nobis vero itaque natus cupiditate magni similique temporibus eligendi minus consectetur ex ad asperiores rem fuga tempora, et quidem nemo. Dolorum corrupti tenetur expedita odit?</p>
            </div>
        </section>

        <section class="about-section">
            <h2>Why Choose Us?</h2>
            <ul>
                <li>Hands-on learning experiences in our cutting-edge Innovation Lab</li>
                <li>Mentorship from successful entrepreneurs and industry leaders</li>
                <li>Access to state-of-the-art resources and facilities</li>
                <li>Networking opportunities with venture capitalists and angel investors</li>
                <li>Comprehensive support for student startups, from ideation to launch</li>
                <li>International exposure through global entrepreneurship competitions</li>
                <li>Interdisciplinary approach combining business, technology, and design thinking</li>
            </ul>
            <p class="cta-text">Join us to turn your entrepreneurial dreams into reality. Our program is designed to challenge, inspire, and transform you into a confident and capable business leader.</p>
            <a href="#apply" class="btn">Apply Now</a>
        </section>
    </main>

    <footer>
        <div class="container">
            <p>&copy; 2024 RGIT Entrepreneurship Program. All rights reserved.</p>
        </div>
    </footer></div>
    </section>
  );
}
