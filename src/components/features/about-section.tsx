import heroImage from "@/assets/my-photo.jfif";

export function AboutSection() {
  return (
    <section
      className="mx-auto max-w-[1080px] px-7 py-20 max-[700px]:px-5"
      id="about"
      aria-labelledby="about-title"
    >
      <h2
        className="mx-auto mb-16 w-fit border-b-4 border-[#426bdb] pb-2 text-3xl font-bold text-[#426bdb]"
        id="about-title"
      >
        About
      </h2>
      <div className="grid grid-cols-2 items-center gap-16 max-[700px]:grid-cols-1 max-[700px]:gap-8">
        <div className="mx-auto w-[310px] overflow-hidden rounded-lg max-[700px]:w-[260px]">
          <img className="h-full w-full object-cover" src={heroImage} alt="Joseph Lester Laguitao" />
        </div>
        <div className="text-[#24304d]">
          <h3 className="mb-4 text-2xl font-bold">I'm Joseph Lester Laguitao</h3>
          <p className="leading-[1.7]">
            Welcome to my portfolio! I am a motivated Bachelor of Science in
            Information Technology student. While I am still building practical experience, I am
            eager to learn and develop my skills in software development and IT systems. I am
            committed to growing professionally through hands-on projects and collaborative
            environments.
          </p>
        </div>
      </div>
    </section>
  );
}
