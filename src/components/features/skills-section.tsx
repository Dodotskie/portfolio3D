import skillsImage from "@/assets/hacker-pc.gif";

const skills = [
  { name: "HTML", value: 10, icon: "<>" },
  { name: "CSS", value: 10, icon: "CSS" },
  { name: "JAVASCRIPT", value: 5, icon: "JS" },
  { name: "UX/UI", value: 5, icon: "✎" },
];

export function SkillsSection() {
  return (
    <section
      className="mx-auto max-w-[1080px] px-7 py-20 max-[700px]:px-5"
      id="skills"
      aria-labelledby="skills-title"
    >
      <h2
        className="mx-auto mb-14 w-fit border-b-4 border-[#426bdb] pb-2 text-3xl font-bold text-[#426bdb]"
        id="skills-title"
      >
        Skills
      </h2>
      <div className="grid grid-cols-2 items-center gap-8 max-[700px]:grid-cols-1">
        <div>
          <h3 className="mb-8 text-2xl font-bold text-[#111a3a]"> Skills</h3>
          <div className="space-y-8">
            {skills.map((skill) => (
              <div
                className="relative rounded-lg bg-white px-5 py-3 shadow-[0_8px_24px_rgba(17,26,58,.1)]"
                key={skill.name}
              >
                <div className="flex items-center justify-between font-bold text-[#24304d]">
                  <span className="flex items-center gap-4">
                    <span className="grid h-8 w-8 place-items-center bg-[#426bdb] text-sm text-white">
                      {skill.icon}
                    </span>
                    {skill.name}
                  </span>
                  <span>{skill.value}%</span>
                </div>
                <div className="absolute bottom-0 left-0 h-1 bg-[#426bdb]" style={{ width: `${skill.value}%` }} />
              </div>
            ))}
          </div>
        </div>
        <div className="h-[340px] overflow-hidden rounded-lg bg-[#dbe5ff] max-[700px]:h-[260px]">
          <img
            className="h-full w-full object-cover opacity-80"
            src={skillsImage}
            alt="Laptop and code on a desk"
          />
        </div>
      </div>
    </section>
  );
}
