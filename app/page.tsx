import Hero from "@/components/main/Hero";
import Services from "@/components/main/Services";
import Projects from "@/components/main/Projects";
import Experiences from "@/components/main/Experiences";
import Skills from "@/components/main/Skills";

export default function Home() {
  return (
    <main className="h-full w-full">
      <div className="flex flex-col gap-6 md:gap-12">
        <Hero />
        <Services />
        <Projects />
        <Experiences />
        <Skills />
        <section id="faq" className="mx-auto w-full max-w-5xl px-5 py-16 text-white">
          <h2 className="mb-8 text-3xl font-semibold text-yellow-300">Frequently asked questions</h2>
          <div className="divide-y divide-white/15 border-y border-white/15">
            <details className="py-5">
              <summary className="cursor-pointer font-medium">What kind of work does Flavien do?</summary>
              <p className="mt-3 max-w-2xl text-gray-300">Flavien works across frontend and backend development, and helps organize technology events in Antananarivo.</p>
            </details>
            <details className="py-5">
              <summary className="cursor-pointer font-medium">Where can I see project examples?</summary>
              <p className="mt-3 max-w-2xl text-gray-300">The portfolio includes project summaries and links to live sites or public demos where available.</p>
            </details>
            <details className="py-5">
              <summary className="cursor-pointer font-medium">How can I get in touch?</summary>
              <p className="mt-3 max-w-2xl text-gray-300">Send a short description of your project or event to <a className="text-yellow-300 underline" href="mailto:flavien@glo.mg">flavien@glo.mg</a>.</p>
            </details>
          </div>
        </section>
      </div>
    </main>
  );
}
