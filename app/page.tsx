import ContactForm from "@/components/ContactForm";
import ClientCarousel from "@/components/ClientCarousel";
import TestimonialCarousel from "@/components/TestimonialCarousel";
import ProjectGallery from "@/components/ProjectGallery";
import { getProjects, getPosts } from "@/lib/queries";
import { urlFor } from "@/lib/sanity";
import { fallbackProjects, type Project } from "@/lib/site-data";

type Post = {
  _id: string;
  title: string;
  slug: string;
  excerpt?: string;
  category?: string;
};

const services = [
  {
    number: "01",
    title: "Branding & Identity",
    description:
      "Helping businesses establish a strong, memorable visual presence through effective graphic design.",
    href: "/design-branding"
  },
  {
    number: "02",
    title: "Web Development",
    description:
      "Clean, issue-free code for dynamic WordPress websites, e-commerce experiences and custom themes.",
    href: "/quality-custom-web-design-and"
  },
  {
    number: "03",
    title: "OpenType Font Development",
    description:
      "Specialized multilingual font development combining technical precision, creativity and typography.",
    href: "/multilingual-font-development-bangla"
  },
  {
    number: "04",
    title: "Social Media Marketing",
    description:
      "Consistent visual communication and campaign design that helps businesses reach the right audience.",
    href: "/social-media-marketing-for-businesses"
  }
];

const skills = [
  ["Branding & graphic design", "96%"],
  ["Multilingual OpenType font creation", "98%"],
  ["Custom WordPress & font development", "78%"],
  ["Troubleshooting & networking", "92%"]
];

const clients = [
  ["Long Breath", "https://longbreath.net", "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEg_7mmufVLp2WelRlu5ZZK4LGw1VLMnGpCUxfMcSjnFGYdNC1HQNv-C-eQdqbIciZpD5S3G18M6GHk9Bjdid5vvCyZXi7QgJfUGJ-fA8a_VMok78M8yAjU8EACQltSNp8g7IdF-cofpvufV9cdhSd0S-kOxXHbU1XBSPGSgVF_CaOqY-NoUJWcmQRpoOKM/s1600/longbreath.png"],
  ["Al Taj Agricultural", "https://altajgricultural.com", "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjRnuoRZX9spj2KmgTV3OVQk1SJyyScUtrpYtB8Xuk2p-WUaSLafLiat7iI6QWDygduHfnM9SKSEg2vVDNHM4_VjbvDfSRWmArdyg1_38BZl510dGHox591fnLo0GXNu-M2cs7zoNWrN3T75HWGO63ZlSq8pbooXQGQ1zZlv8ES5BFyDopUpqJdFDq4u6w/w320-h77/AL-TAJ-AGRICULTURAL-1.png"],
  ["GMG Group", "https://gmggroupbd.com", "https://gmggroupbd.com/assets/GMG-Gropu-Logo.svg"],
  ["Reem Group", "https://reemgroup.co", "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEi9ngqevHAFNKpjOZVmsg-yvmB0ycp9I5tKKaO3V0o-xbFyg6vxVheFyDduBgSZXW4v77iIn35K7tFCfaEbE1eL6KRfddRuxV19_rzUQQaDM3RSS782fSLdFGBGFE06C673PQ9QvVbfCUn8hcRD4d6NNeJ-7dN71kWDWonrILIaTTUn-69Vxnh7ZMwXv6I/s1600/reem-group-logo-f.png"],
  ["Ideal Gesture", "https://idealgestureadv.com", "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiP2zodJHHe0h768946f55w6HW7vXKC7UX_Fg0efbyYsiGV1BJ2JsHk_IPQBQDBKzU-d6ujKVQEIsBgiPc2yYkT36b23KZLUBeDZSBzoZxnVxKyfwtRu00R06H8tpcehGA4RIYyla1TFH1UoFYswVehMilCFDCuXYnzXxRIzzA_fOQxq4W0TQF7mJTbkpk/s1600/ideal.jpg"]
];

const tools = [
  "Illustrator", "Photoshop", "InDesign", "Adobe XD", "After Effects",
  "Premiere Pro", "Figma", "FontLab", "Microsoft VOLT", "FontCreator",
  "VS Code", "HTML", "CSS", "JavaScript", "Git", "WordPress",
  "Divi", "Elementor", "Visual Composer", "Salla", "MS Office", "cPanel"
];

const testimonials = [
  {
    quote: "Thank you for the great service you have been giving throughout the past year. Al Mamun Hossen is one of the best design suppliers.",
    name: "Abu Yesar"
  },
  {
    quote: "Very impressive responses from design, great end result and nice support. We will definitely continue working with you.",
    name: "Abdulrauf Babatunde"
  },
  {
    quote: "I was impressed by the professionalism and expertise. They brought my vision to life with a stunning and seamless website.",
    name: "Mr. Kamrul Zzaman Saiful"
  }
];

export default async function Home() {
  const cmsProjects = (await getProjects()) as Project[];
  const posts = (await getPosts()) as Post[];
  const projects = cmsProjects.length ? cmsProjects : fallbackProjects;

  return (
    <main>
      <header className="site-header">
        <div className="container header-inner">
          <a href="#" className="logo" aria-label="Al Mamun Hossen home">
            <span>AMH</span><b>.</b>
          </a>
          <nav aria-label="Primary navigation">
            <a href="/al-mamun-hossen-sumon-graphic-designer">About</a>
            <a href="#services">Services</a>
            <a href="/portfolio">Portfolio</a>
            <a href="#blog">Blog</a>
            <a href="#contact">Contact</a>
          </nav>
          <a className="header-contact" href="#contact">Let&apos;s talk <span>↗</span></a>
        </div>
      </header>

      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">UI/UX Designer · WordPress Expert · OpenType Font Developer</p>
            <h1>Hello, I&apos;m<br /><strong>Al Mamun Hossen</strong></h1>
            <p className="hero-intro">
              I create modern digital experiences that combine creativity, functionality and performance.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="/portfolio">View my work <span>↗</span></a>
              <a className="button button-ghost" href="/al-mamun-hossen-sumon-graphic-designer">About me</a>
            </div>
          </div>
          <div className="portrait-wrap">
            <div className="portrait-ring" />
            <img
              src="https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEi5HtKAFiJBIkIjswMkPJylW_KuS76F7nPDGgG2IAViDRhYQ61wnk9dNNlekQmYsf6fzSS3U_ylBT9Sap1m9oySiOUp_k7eZFMF6p0L13Af1kRqhx11ep9EttTigr0vLDKZzWNOsFjoLA7JMjgRXnyUbrD_Yr3Y2_bJhlsaK7F5XbMwg0mE_o_AfRAaZM4/s1600-rw/Al-Mmaun-Hossen.jpg"
              alt="Al Mamun Hossen"
              className="portrait"
            />
          </div>
        </div>
        <div className="ticker" aria-label="Design disciplines">
          <div className="ticker-track">
            <div className="ticker-group">
              <span>DESIGN</span><i>✦</i><span>DIGITAL EXPERIENCES</span><i>✦</i>
              <span>TYPOGRAPHY</span><i>✦</i><span>WORDPRESS</span><i>✦</i>
              <span>CREATIVE DEVELOPMENT</span><i>✦</i><span>VISUAL STORIES</span>
            </div>
            <div className="ticker-group" aria-hidden="true">
              <span>DESIGN</span><i>✦</i><span>DIGITAL EXPERIENCES</span><i>✦</i>
              <span>TYPOGRAPHY</span><i>✦</i><span>WORDPRESS</span><i>✦</i>
              <span>CREATIVE DEVELOPMENT</span><i>✦</i><span>VISUAL STORIES</span>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="section about-section">
        <div className="container split">
          <div>
            <p className="eyebrow">Something about me</p>
            <h2>Designing with purpose,<br />building with care.</h2>
          </div>
          <div className="about-copy">
            <p>
              I&apos;m Al Mamun Hossen, a UI/UX Designer, WordPress Expert and OpenType Font Developer
              based in Saudi Arabia, originally from Bangladesh.
            </p>
            <p>
              With over 23 years of professional experience, I&apos;ve worked with respected companies
              and organizations across branding, digital design, typography and development.
            </p>
          </div>
        </div>
        <div className="container skills-grid">
          {skills.map(([name, value]) => (
            <div className="skill" key={name}>
              <div><span>{name}</span><b>{value}</b></div>
              <div className="progress"><i style={{ width: value }} /></div>
            </div>
          ))}
        </div>
      </section>

      <section id="services" className="section services-section">
        <div className="container section-heading">
          <p className="eyebrow">What I do</p>
          <h2>Creative solutions,<br />built around your goals.</h2>
        </div>
        <div className="container services-grid">
          {services.map((service) => (
            <article className="service-card" key={service.title}>
              <span>{service.number}</span>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <a href={service.href}>Learn more <b>↗</b></a>
            </article>
          ))}
        </div>
      </section>

      <section className="section clients-section">
        <div className="container section-heading centered">
          <p className="eyebrow">Selected collaborations</p>
          <h2>Meet my recent clients</h2>
          <p>A selection of brands and businesses I&apos;ve had the pleasure of working with.</p>
        </div>
        <div className="container">
          <ClientCarousel
            clients={clients.map(([name, url, image]) => ({ name, url, image }))}
          />
        </div>
      </section>

      <section className="section tools-section">
        <div className="container section-heading centered">
          <p className="eyebrow">Languages & tools</p>
          <h2>A versatile creative toolkit</h2>
          <p>Tools and technologies mastered through professional projects and continuous learning.</p>
        </div>
        <div className="container tools-grid">
          {tools.map((tool, index) => (
            <div className="tool" key={tool}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <b>{tool}</b>
            </div>
          ))}
        </div>
      </section>

      <section id="work" className="section work-section">
        <div className="container section-heading">
          <p className="eyebrow">My recent works</p>
          <h2>Selected projects</h2>
          <p>A creative portfolio shaped by thoughtful ideas and practical design.</p>
        </div>
        <div className="container">
          <ProjectGallery
            projects={projects.slice(0, 6).map((project) => ({
              title: project.title,
              category: project.category,
              summary: project.summary,
              detail: project.detail,
              image: project.coverImage
                ? typeof project.coverImage === "string"
                  ? project.coverImage
                  : urlFor(project.coverImage)?.width(900).height(650).fit("crop").url()
                : null
            }))}
          />
        </div>
      </section>

      <section className="stats-section">
        <div className="container stats-grid">
          <div><strong>145</strong><span>Projects completed</span></div>
          <div><strong>55+</strong><span>Happy customers</span></div>
          <div><strong>7+</strong><span>Awards</span></div>
          <div><strong>23+</strong><span>Years of experience</span></div>
        </div>
      </section>

      <section className="section testimonials-section">
        <div className="container section-heading centered">
          <p className="eyebrow">Client feedback</p>
          <h2>Here&apos;s what my clients say</h2>
        </div>
        <div className="container">
          <TestimonialCarousel testimonials={testimonials} />
        </div>
      </section>

      <section id="blog" className="section blog-section">
        <div className="container section-heading">
          <p className="eyebrow">Ideas & insights</p>
          <h2>Latest articles</h2>
        </div>
        <div className="container blog-grid">
          {posts.length ? posts.slice(0, 3).map((post) => (
            <article key={post._id}>
              <p>{post.category || "Article"}</p>
              <h3>{post.title}</h3>
              <span>{post.excerpt}</span>
              <a href={`/blog/${post.slug}`}>Read article ↗</a>
            </article>
          )) : (
            <p className="empty-state">Blog posts will appear here after publishing in Sanity Studio.</p>
          )}
        </div>
      </section>

      <section id="contact" className="section contact-section">
        <div className="container contact-grid">
          <div className="contact-copy">
            <p className="eyebrow">Get in touch</p>
            <h2>Let&apos;s create<br />something meaningful.</h2>
            <p>
              Feel free to contact me for any inquiry or question. I&apos;m always happy to help.
            </p>
            <div className="social-links">
              <a href="https://github.com/almamunhossen" target="_blank" rel="noreferrer">GitHub</a>
              <a href="https://www.behance.net/almamunhossen" target="_blank" rel="noreferrer">Behance</a>
              <a href="https://www.facebook.com/almamunhossen.bd" target="_blank" rel="noreferrer">Facebook</a>
              <a href="https://wa.me/message/6NZC6CLRJA55B1" target="_blank" rel="noreferrer">WhatsApp</a>
            </div>
          </div>
          <ContactForm />
        </div>
      </section>

      <footer>
        <div className="container footer-inner">
          <a href="#" className="logo"><span>AMH</span><b>.</b></a>
          <p>Copyright © 2010-{new Date().getFullYear()} Al Mamun Hossen</p>
          <a href="#top">Back to top ↑</a>
        </div>
      </footer>
    </main>
  );
}
