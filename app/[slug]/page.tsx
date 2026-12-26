import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ProjectGallery from "@/components/ProjectGallery";
import SubpageShell from "@/components/SubpageShell";
import { getProjects } from "@/lib/queries";
import { urlFor } from "@/lib/sanity";
import { fallbackProjects, type Project } from "@/lib/site-data";

type Props = { params: Promise<{ slug: string }> };

const servicePages = {
  "design-branding": {
    eyebrow: "Branding & Identity",
    title: "Design & branding",
    intro: "Building clear, memorable brand systems that connect with audiences and stay consistent across every touchpoint.",
    description: "From brand strategy and visual identity to marketing materials and packaging, every design decision is shaped to communicate your business with confidence.",
    deliverables: ["Brand identity systems", "Logo and typography", "Marketing collateral", "Packaging and print design"]
  },
  "quality-custom-web-design-and": {
    eyebrow: "Web Development",
    title: "Quality custom web design",
    intro: "Purposeful websites that combine strong visual design, responsive development and practical performance.",
    description: "I create WordPress and custom website experiences with clean structure, easy editing and dependable behavior on every screen.",
    deliverables: ["UI/UX design", "Responsive WordPress websites", "Theme customization", "E-commerce and landing pages"]
  },
  "multilingual-font-development-bangla": {
    eyebrow: "OpenType Font Development",
    title: "Multilingual font development",
    intro: "Specialized Bengali and multilingual type design that balances language support, technical accuracy and visual character.",
    description: "From glyph design and spacing to OpenType features and testing, the process focuses on fonts that work beautifully in real-world applications.",
    deliverables: ["Bengali and multilingual fonts", "OpenType feature development", "Glyph and spacing refinement", "Font testing and support"]
  },
  "social-media-marketing-for-businesses": {
    eyebrow: "Social Media Marketing",
    title: "Social media marketing",
    intro: "Consistent visual communication and campaign design that helps businesses reach the right audience.",
    description: "Campaign concepts, graphics and content systems are designed to keep your brand recognizable while supporting clear marketing goals.",
    deliverables: ["Campaign concepts", "Social media graphics", "Content templates", "Brand-consistent visual systems"]
  }
} as const;

const staticSlugs = [
  "al-mamun-hossen-sumon-graphic-designer",
  "portfolio",
  ...Object.keys(servicePages)
] as const;

export function generateStaticParams() {
  return staticSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  if (slug === "al-mamun-hossen-sumon-graphic-designer") {
    return { title: "About Al Mamun Hossen", description: "Learn about Al Mamun Hossen's experience, skills and creative approach." };
  }
  if (slug === "portfolio") {
    return { title: "Portfolio | Al Mamun Hossen", description: "Selected branding, typography, UI/UX and web design projects." };
  }
  const service = servicePages[slug as keyof typeof servicePages];
  return service ? { title: `${service.title} | Al Mamun Hossen`, description: service.intro } : {};
}

export default async function Page({ params }: Props) {
  const { slug } = await params;

  if (slug === "al-mamun-hossen-sumon-graphic-designer") {
    return (
      <SubpageShell
        eyebrow="About me"
        title="Al Mamun Hossen"
        intro="UI/UX Designer, WordPress Expert and OpenType Font Developer with over 23 years of professional experience."
      >
        <section className="subpage-content">
          <div className="container subpage-split">
            <div>
              <p className="eyebrow">My story</p>
              <h2>Designing with purpose,<br />building with care.</h2>
            </div>
            <div className="subpage-copy">
              <p>I&apos;m based in Saudi Arabia, originally from Bangladesh. My work brings together visual design, practical development and specialized typography.</p>
              <p>Throughout my career, I&apos;ve worked with respected companies and organizations including Meshal Suliman Co., KB Graphic, Ekushey, Erada Advertising, Fahad Printing Press, Gulf Industrial Group and Long Breath.</p>
              <p>I&apos;m passionate about turning ideas into meaningful designs and practical digital solutions that remain useful, accessible and memorable.</p>
            </div>
          </div>
        </section>
        <section className="subpage-content subpage-soft">
          <div className="container subpage-details">
            <div><strong>23+</strong><span>Years of experience</span></div>
            <div><strong>145</strong><span>Projects completed</span></div>
            <div><strong>55+</strong><span>Happy customers</span></div>
          </div>
        </section>
      </SubpageShell>
    );
  }

  if (slug === "portfolio") {
    const cmsProjects = (await getProjects()) as Project[];
    const projects = cmsProjects.length ? cmsProjects : fallbackProjects;
    return (
      <SubpageShell
        eyebrow="Selected work"
        title="My recent projects"
        intro="A portfolio of branding, typography, UI/UX, packaging and web design projects."
      >
        <section className="subpage-content">
          <div className="container">
            <ProjectGallery
              projects={projects.map((project) => ({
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
      </SubpageShell>
    );
  }

  const service = servicePages[slug as keyof typeof servicePages];
  if (!service) notFound();

  return (
    <SubpageShell eyebrow={service.eyebrow} title={service.title} intro={service.intro}>
      <section className="subpage-content">
        <div className="container subpage-split">
          <div>
            <p className="eyebrow">How I can help</p>
            <h2>Thoughtful work,<br />built for real results.</h2>
          </div>
          <div className="subpage-copy">
            <p>{service.description}</p>
            <Link className="button button-primary subpage-cta" href="/#contact">Discuss a project <span>↗</span></Link>
          </div>
        </div>
      </section>
      <section className="subpage-content subpage-soft">
        <div className="container">
          <p className="eyebrow">What&apos;s included</p>
          <div className="subpage-deliverables">
            {service.deliverables.map((item, index) => (
              <div key={item}><span>{String(index + 1).padStart(2, "0")}</span><b>{item}</b></div>
            ))}
          </div>
        </div>
      </section>
    </SubpageShell>
  );
}
