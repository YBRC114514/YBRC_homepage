import { Header } from "@/components/site/header";
import { Hero } from "@/components/site/hero";
import { Social } from "@/components/site/social";
import { Projects } from "@/components/site/projects";
import { Articles } from "@/components/site/articles";
import { About } from "@/components/site/about";
import { Friends } from "@/components/site/friends";
import { Footer } from "@/components/site/footer";

export default function Home() {
  return (
    <div className="relative min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-1">
        <Hero />
        <Social />
        <Projects />
        <Articles />
        <About />
        <Friends />
      </main>
      <Footer />
    </div>
  );
}
