import { Hero, Streamline, Automation, Pricing, Faq, WorldWide, TimeSheetSystem, Growth, Testimonials } from "@/sections/home";

export default function Home() {
  return (
    <main className="">
      <section id="home" className="scroll-mt-30"><Hero /></section>
      <section id="about" className="scroll-mt-20"><Streamline /></section>
      <section id="support" className="scroll-mt-20"><Automation/></section>
      <section id="benfits" className="scroll-mt-20"><Growth /></section>
      <section id="testimonial" className="scroll-mt-20"><Testimonials /></section>
      <section id="pricing" className="scroll-mt-20"><Pricing /></section>
      <section id="faq" className="scroll-mt-20"><Faq /></section>
      <section id="clients" className="scroll-mt-20"><WorldWide /></section>
      <section className="scroll-mt-20"><TimeSheetSystem /></section>
    </main>
  );
}
