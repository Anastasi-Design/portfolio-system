import { FirstScreen } from "@/components/animations/FirstScreen";

/** Чернетка або неіснуючий кейс: текст усередині layout сайту. */
export default function NotFound() {
  return (
    <FirstScreen className="flex min-h-first-screen flex-col items-center justify-center gap-4 px-6 text-center md:px-8">
      <h1 data-intro="title" className="font-display text-display">404</h1>
      <p data-intro="text" className="font-mono text-small">This page could not be found.</p>
    </FirstScreen>
  );
}
