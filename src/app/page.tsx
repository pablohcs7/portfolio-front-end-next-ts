import { Header } from "@/components/Header";
import { HomeContent } from "@/components/HomeContent";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <div className="site-shell">
      <header className="site-header"><Header /></header>
      <main><HomeContent /></main>
      <footer><Footer /></footer>
    </div>
  );
}
