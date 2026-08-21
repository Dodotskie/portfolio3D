import { FaGithub } from "react-icons/fa";
import devImage from "@/assets/dev1.jfif";
import figmaImage from "@/assets/figma.jfif";
import figmaTwoImage from "@/assets/figma2.jfif";
import faceAppImage from "@/assets/FP1.jfif";
import faceAppTwoImage from "@/assets/FP2.jfif";
import portfolioImage from "@/assets/HMCS.jfif";

const projects = [
  {
    title: "Portfolio Website (HTML, CSS)",
    type: "Web Development",
    image: portfolioImage,
    github: "https://github.com/Dodotskiee/WebDevLast.git",
  },
  {
    title: "FIGMA",
    type: "Figma",
    image: figmaImage,
    github: "https://github.com/Dodotskie/Figma.git",
  },
  {
    title: "FIGMA",
    type: "Figma",
    image: figmaTwoImage,
    github: "https://github.com/Dodotskie/Figma.git",
  },
  {
    title: "Website",
    type: "(HTML, CSS)",
    image: devImage,
    github: "https://github.com/Dodotskiee/PTECOM.git",
  },
  {
    title: "Face App (nodejs)",
    type: "IM1",
    image: faceAppImage,
    github: "https://github.com/Dodotskie/IM-FINAL.git",
  },
  {
    title: "Face App (nodejs)",
    type: "IM1",
    image: faceAppTwoImage,
    github: "https://github.com/Dodotskie/IM-FINAL.git",
  },
];

export function ProjectsSection() {
  return (
    <section
      className="mx-auto max-w-[1080px] px-7 py-20 max-[700px]:px-5"
      id="projects"
      aria-labelledby="projects-title"
    >
      <h2
        className="mx-auto mb-14 w-fit border-b-4 border-[#426bdb] pb-2 text-3xl font-bold text-[#426bdb]"
        id="projects-title"
      >
        Projects
      </h2>
      <div className="grid grid-cols-3 gap-6 max-[700px]:grid-cols-1">
        {projects.map((project) => (
          <article
            className="overflow-hidden rounded-lg bg-white shadow-[0_8px_24px_rgba(17,26,58,.1)]"
            key={`${project.title}-${project.image}`}
          >
            <img className="h-[190px] w-full object-cover" src={project.image} alt={project.title} />
            <div className="px-4 py-4">
              <h3 className="text-lg font-bold text-[#111a3a]">{project.title}</h3>
              <p className="mt-1 text-sm text-[#6e7181]">{project.type}</p>
              <a
                className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#426bdb] hover:text-[#111a3a]"
                href={project.github}
                target="_blank"
                rel="noreferrer"
                aria-label={`Open ${project.title} on GitHub`}
              >
                <FaGithub aria-hidden="true" /> View on GitHub
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
