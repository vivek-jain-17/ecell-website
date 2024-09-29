//return ke niche jo section hai jisko className diya hai, uske andar jo bhi banana hai banao
//use sadha css for styling its in the styles folder home.css karke
//make sure you do not change ANYTHING other than these 2 files
//Ha aur class ke badle className likho, welcome to react
export default function SpeakersSection() {
  return (
    <section className="speakers">
    <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>E-Cell Speakers Showcase</title>
    <link rel="stylesheet" href="styles1.css">
    </head>
    <body>
    <header>
        <div class="container">
            <h1>E-Cell Speakers Showcase</h1>
            <p class="subtitle">Inspiring Minds, Igniting Innovation</p>
        </div>
    </header>

    <main class="container">
        <section class="intro">
            <h2>Our Distinguished Speakers</h2>
            <p class="wh">We are proud to present the visionary leaders who have graced our events with their presence and wisdom.Discover the influential speakers who have shared their wisdom and insights at E-Cell events, enriching the entrepreneurial spirit.</p>
        </section>

        <section class="speakers-grid">
            <div class="speaker-card">
                <img src="/placeholder.svg?height=300&width=300" alt="John Doe" class="speaker-image">
                <div class="speaker-info">
                    <h3 class="speaker-name">Sumersingh Rajpurohit</h3>
                    <p class="speaker-title">Founder,Last Moment Tuitions.</p>
                </div>
            </div>
            <div class="speaker-card">
                <img src="/placeholder.svg?height=300&width=300" alt="Jane Smith" class="speaker-image">
                <div class="speaker-info">
                    <h3 class="speaker-name">Hrudyesh Pankhania</h3>
                    <p class="speaker-title">Co-Founder, MADDO Group</p>
                </div>
            </div>
            <div class="speaker-card">
                <img src="/placeholder.svg?height=300&width=300" alt="Mike Johnson" class="speaker-image">
                <div class="speaker-info">
                    <h3 class="speaker-name">Dr. Ajay Prabhakar</h3>
                    <p class="speaker-title">Chairman and Founder, Pioneers Nation</p>
                </div>
            </div>
            <div class="speaker-card">
                <img src="/placeholder.svg?height=300&width=300" alt="Sarah Lee" class="speaker-image">
                <div class="speaker-info">
                    <h3 class="speaker-name">Niket Sarvaiya</h3>
                    <p class="speaker-title">Co-Founder and COO, Picostone</p>
                </div>
            </div>
            <div class="speaker-card">
                <img src="/placeholder.svg?height=300&width=300" alt="David Brown" class="speaker-image">
                <div class="speaker-info">
                    <h3 class="speaker-name">Devesh Chawala</h3>
                    <p class="speaker-title">Founder, Chatur Ideas</p>
                </div>
            </div>
            <div class="speaker-card">
                <img src="/placeholder.svg?height=300&width=300" alt="Emily Chen" class="speaker-image">
                <div class="speaker-info">
                    <h3 class="speaker-name">Vinit Jain</h3>
                    <p class="speaker-title">Founder, Voila Digi</p>
                </div>
            </div>
        </section>
    </main>

    <footer>
        <div class="container">
            <p>&copy; 2023 Entrepreneurship Cell. All rights reserved.</p>
        </div>
    </footer>
    </body>
    </section>
  );
}
