export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-4 glitter-bg">
      
      {/* HOME */}
      <section className="box">
        <h1 className="heading">Introduction of Artificial Intelligence</h1>
        <p className="text">
          Artificial Intelligence is the technology that enables machines to
          think, learn, and make decisions like humans. AI analyzes data,
          recognizes patterns, and improves over time. It helps people work
          faster, smarter, and more efficiently in every field.
        </p>
      </section>

      {/* ABOUT */}
      <section className="box">
        <h1 className="heading">Features of Artificial Intelligence</h1>
        <ul className="list">
          <li>Learns from data and experience</li>
          <li>Solves complex problems quickly</li>
          <li>Improves accuracy and efficiency</li>
          <li>Works continuously without fatigue</li>
          <li>Supports automation and innovation</li>
        </ul>
      </section>

      {/* SERVICES */}
      <section className="box black-box">
        <h1 className="heading white">Our Services</h1>
        <p className="text white">
          We provide intelligent AI solutions including web development, smart
          applications, data analysis, automation systems, and creative design
          to help businesses grow and succeed digitally.
        </p>
      </section>
    </main>
  );
}