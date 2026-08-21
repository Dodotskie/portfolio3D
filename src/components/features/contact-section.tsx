import { Button } from "@/components/ui/button";

export function ContactSection() {
  return (
    <section
      className="mx-auto max-w-[1080px] px-7 py-20 max-[700px]:px-5"
      id="contact"
      aria-labelledby="contact-title"
    >
      <h2
        className="mx-auto mb-14 w-fit border-b-4 border-[#426bdb] pb-2 text-3xl font-bold text-[#426bdb]"
        id="contact-title"
      >
        Contact
      </h2>
      <form
        className="mx-auto flex max-w-[300px] flex-col gap-6"
        onSubmit={(event) => {
          event.preventDefault();
          const formData = new FormData(event.currentTarget);
          const name = String(formData.get("name") ?? "");
          const email = String(formData.get("email") ?? "");
          const message = String(formData.get("message") ?? "");
          const subject = encodeURIComponent(`Portfolio message from ${name}`);
          const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);

          window.location.href = `mailto:laguitaojosephlester@gmail.com?subject=${subject}&body=${body}`;
        }}
      >
        <input
          className="rounded-md border border-[#24304d] px-3 py-3 text-[#24304d] outline-none focus:border-[#426bdb]"
          type="text"
          name="name"
          placeholder="Name"
          aria-label="Name"
          required
        />
        <input
          className="rounded-md border border-[#24304d] px-3 py-3 text-[#24304d] outline-none focus:border-[#426bdb]"
          type="email"
          name="email"
          placeholder="Email"
          aria-label="Email"
          required
        />
        <textarea
          className="min-h-[180px] rounded-md border border-[#24304d] px-3 py-3 text-[#24304d] outline-none focus:border-[#426bdb]"
          name="message"
          placeholder="Message"
          aria-label="Message"
          required
        />
        <Button type="submit">Send email</Button>
      </form>
    </section>
  );
}
