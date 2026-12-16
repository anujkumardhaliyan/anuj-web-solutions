import { useState } from "react";
import {
  ArrowRight, ArrowUpRight, Menu, X, Code2, PanelsTopLeft,
  Bot, Database, Smartphone, Gauge, Github, Linkedin, Mail,
  MessageCircle, CheckCircle2, Sparkles, Globe, Send
} from "lucide-react";

const WHATSAPP_NUMBER = "919548683697"; // Replace with your WhatsApp number: country code + number, no +
const EMAIL = "anujdhaliyan42@gmail.com";
const GITHUB = "https://github.com/anujkumardhaliyan";
const LINKEDIN = "https://www.linkedin.com/in/anuj-kumar-dhaliyan42"; // Replace with your LinkedIn profile URL

const services = [
  { icon: PanelsTopLeft, title: "Business Websites", text: "Modern, mobile-friendly websites that explain your services and help customers contact you.", price: "Starting at ₹5,000" },
  { icon: Code2, title: "Full Stack Web Apps", text: "Interactive applications with React, Node.js, REST APIs and database integration.", price: "Starting at ₹10,000" },
  { icon: Bot, title: "AI Chatbots & Integration", text: "Useful AI features, FAQ assistants and API integrations for your business workflow.", price: "Starting at ₹6,000" },
  { icon: Database, title: "Backend & API Development", text: "Node.js APIs, authentication, MongoDB integration and practical bug fixes.", price: "Custom quote" }
];

const projects = [
  { name: "TuneBox – Music App", type: "MERN full-stack application", description: "A music application concept with playlists, user accounts and music discovery.", stack: ["React", "Node.js", "MongoDB"], link: "https://github.com/anujkumardhaliyan/MY-MUSIC-APP", label: "View GitHub project" },
  { name: "Business Website Concept", type: "Frontend demo concept", description: "A clean responsive website concept for a local business to present services and enquiries.", stack: ["React", "Tailwind CSS"], link: "mailto:" + EMAIL + "?subject=Business%20website%20demo", label: "Request a demo" },
  { name: "AI Support Assistant Concept", type: "AI integration concept", description: "A proposed FAQ assistant experience that can be connected to a business knowledge base.", stack: ["React", "AI API", "RAG"], link: "mailto:" + EMAIL + "?subject=AI%20assistant%20enquiry", label: "Discuss this idea" }
];

const skills = ["HTML", "CSS", "JavaScript", "React.js", "Tailwind CSS", "Node.js", "Express.js", "MongoDB", "MySQL", "REST APIs", "Git & GitHub", "AI Integration", "RAG"];

function SectionHeading({ eyebrow, title, description }) {
  return <div className="max-w-2xl mb-12"><p className="text-indigo-300 text-sm font-bold tracking-[.2em] uppercase mb-3">{eyebrow}</p><h2 className="text-3xl sm:text-4xl font-bold tracking-tight">{title}</h2><p className="text-slate-400 mt-4 leading-7">{description}</p></div>;
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", service: "Business website", message: "" });

  const whatsappLink = (message) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  const navItems = [["Services", "#services"], ["Projects", "#projects"], ["About", "#about"], ["Contact", "#contact"]];

  function submitForm(e) {
    e.preventDefault();
    const message = `Hello Anuj Web Solutions!\nName: ${form.name}\nEmail: ${form.email}\nService: ${form.service}\nProject details: ${form.message}`;
    window.open(whatsappLink(message), "_blank", "noopener,noreferrer");
  }

  return (
    <div className="overflow-hidden">
      <header className="fixed top-0 inset-x-0 z-50 border-b border-white/5 bg-ink/85 backdrop-blur-xl">
        <div className="container-width h-[76px] flex items-center justify-between">
          <a href="#home" className="brand flex items-center gap-3 font-bold text-lg">
            <span className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-400 to-cyan-300 text-ink grid place-items-center font-bold">A</span>
            <span>Anuj <span className="text-indigo-300">Web Solutions</span></span>
          </a>
          <nav className="hidden md:flex items-center gap-8 text-sm text-slate-300">
            {navItems.map(([label, href]) => <a key={label} href={href} className="hover:text-white transition">{label}</a>)}
          </nav>
          <a href="#contact" className="hidden md:inline-flex items-center gap-2 rounded-full bg-white text-ink px-5 py-3 text-sm font-bold hover:bg-indigo-100 transition">Let's Talk <ArrowUpRight size={16}/></a>
          <button className="md:hidden p-2" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X/> : <Menu/>}</button>
        </div>
        {menuOpen && <nav className="md:hidden container-width pb-5 flex flex-col gap-4 text-slate-200">{navItems.map(([label, href]) => <a key={label} href={href} onClick={() => setMenuOpen(false)}>{label}</a>)}</nav>}
      </header>

      <main>
        <section id="home" className="relative min-h-[760px] pt-36 pb-24 flex items-center">
          <div className="absolute inset-0 grid-bg pointer-events-none"/>
          <div className="absolute -top-32 right-[-10%] w-[520px] h-[520px] bg-indigo-600/20 blur-[130px] rounded-full"/>
          <div className="container-width relative grid lg:grid-cols-[1.2fr_.8fr] gap-14 items-center">
            <div>
              <div className="inline-flex items-center gap-2 glass rounded-full px-4 py-2 text-sm text-indigo-200 mb-7"><Sparkles size={15}/> Websites that work for your business</div>
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-[1.08] tracking-tight">Build your next <span className="gradient-text">digital idea</span> with confidence.</h1>
              <p className="text-slate-400 text-lg leading-8 mt-7 max-w-xl">I help businesses and creators build modern websites, full-stack applications and practical AI-powered experiences.</p>
              <div className="flex flex-wrap gap-4 mt-9">
                <a href="#contact" className="inline-flex items-center gap-2 rounded-full bg-indigo-500 hover:bg-indigo-400 px-6 py-4 font-bold transition shadow-glow">Start a project <ArrowRight size={18}/></a>
                <a href="#projects" className="inline-flex items-center gap-2 rounded-full border border-white/15 hover:border-indigo-300 px-6 py-4 font-semibold transition">View my work</a>
              </div>
              <div className="flex flex-wrap gap-x-6 gap-y-3 mt-10 text-sm text-slate-400">
                <span className="flex items-center gap-2"><CheckCircle2 size={16} className="text-cyan-300"/> Responsive design</span>
                <span className="flex items-center gap-2"><CheckCircle2 size={16} className="text-cyan-300"/> Clean development</span>
                <span className="flex items-center gap-2"><CheckCircle2 size={16} className="text-cyan-300"/> Clear communication</span>
              </div>
            </div>
            <div className="relative max-w-md w-full mx-auto">
              <div className="absolute inset-8 bg-indigo-500/20 blur-3xl rounded-full"/>
              <div className="glass rounded-3xl p-5 sm:p-7 relative shadow-glow">
                <div className="flex items-center justify-between border-b border-white/10 pb-5"><div className="flex gap-2"><i className="w-3 h-3 rounded-full bg-rose-400"/><i className="w-3 h-3 rounded-full bg-amber-300"/><i className="w-3 h-3 rounded-full bg-emerald-300"/></div><span className="text-xs text-slate-500">developer.profile</span></div>
                <div className="py-8">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-400 to-cyan-300 text-ink grid place-items-center mb-6"><Code2 size={32}/></div>
                  <p className="text-indigo-300 text-sm font-semibold">FULL STACK WEB DEVELOPER</p>
                  <h3 className="text-3xl font-bold mt-2">Ideas into<br/><span className="gradient-text">digital reality.</span></h3>
                  <p className="text-slate-400 mt-4 leading-7">React · Node.js · MongoDB · AI</p>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-white/5 rounded-xl p-4"><Globe className="text-cyan-300 mb-2"/><p className="font-semibold">Websites</p><p className="text-xs text-slate-500 mt-1">Responsive & modern</p></div>
                  <div className="bg-white/5 rounded-xl p-4"><Bot className="text-indigo-300 mb-2"/><p className="font-semibold">AI solutions</p><p className="text-xs text-slate-500 mt-1">Useful integrations</p></div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="services" className="section-pad bg-[#0b1221]">
          <div className="container-width">
            <SectionHeading eyebrow="What I do" title="Services built around your goals" description="Choose the support you need. Every project starts with a clear scope, timeline and practical solution."/>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {services.map(({icon: Icon, title, text, price}) => <article key={title} className="glass rounded-2xl p-6 hover:-translate-y-1 hover:border-indigo-400/40 transition duration-300"><div className="w-12 h-12 rounded-xl bg-indigo-400/10 text-indigo-300 grid place-items-center mb-6"><Icon size={23}/></div><h3 className="text-xl font-bold">{title}</h3><p className="text-slate-400 text-sm leading-6 mt-3 min-h-[96px]">{text}</p><p className="text-cyan-300 text-sm font-bold mt-5">{price}</p></article>)}
            </div>
            <p className="text-xs text-slate-500 mt-5">Starting prices are indicative. Final quotes depend on features, content, integrations and delivery scope.</p>
          </div>
        </section>

        <section id="projects" className="section-pad">
          <div className="container-width">
            <SectionHeading eyebrow="Selected work" title="Projects & practical concepts" description="A look at my development work and solution concepts. Demo concepts are clearly labelled and can be developed to match your requirements."/>
            <div className="grid md:grid-cols-3 gap-5">
              {projects.map((project, i) => <article key={project.name} className="glass rounded-2xl overflow-hidden group">
                <div className={`h-44 p-6 flex items-end ${i===0 ? "bg-gradient-to-br from-indigo-600/50 to-cyan-500/20" : i===1 ? "bg-gradient-to-br from-violet-600/40 to-blue-500/20" : "bg-gradient-to-br from-cyan-600/30 to-indigo-600/30"}`}>
                  <div className="w-full rounded-xl border border-white/20 bg-ink/70 p-4"><div className="flex gap-1.5 mb-4"><i className="w-2 h-2 bg-rose-300 rounded-full"/><i className="w-2 h-2 bg-amber-300 rounded-full"/><i className="w-2 h-2 bg-emerald-300 rounded-full"/></div><div className="h-2 rounded bg-white/60 w-2/3"/><div className="h-2 rounded bg-white/20 w-full mt-2"/><div className="h-2 rounded bg-white/20 w-4/5 mt-2"/></div>
                </div>
                <div className="p-6"><p className="text-xs uppercase tracking-wider text-indigo-300">{project.type}</p><h3 className="text-xl font-bold mt-2">{project.name}</h3><p className="text-sm text-slate-400 leading-6 mt-3">{project.description}</p><div className="flex flex-wrap gap-2 mt-4">{project.stack.map(tag=><span key={tag} className="text-xs rounded-full bg-white/5 text-slate-300 px-3 py-1">{tag}</span>)}</div><a href={project.link} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm font-bold text-cyan-300 mt-6">{project.label}<ArrowUpRight size={15}/></a></div>
              </article>)}
            </div>
          </div>
        </section>

        <section id="skills" className="section-pad bg-[#0b1221]">
          <div className="container-width grid lg:grid-cols-2 gap-14 items-center">
            <div><SectionHeading eyebrow="My toolkit" title="Technologies I work with" description="I use modern tools to create responsive interfaces, connect APIs and build full-stack applications. For each project, I choose technology based on what the client actually needs."/></div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">{skills.map(skill=><div key={skill} className="glass rounded-xl p-4 text-center text-sm font-semibold text-slate-200 hover:text-cyan-200 hover:border-cyan-300/30 transition">{skill}</div>)}</div>
          </div>
        </section>

        <section id="about" className="section-pad">
          <div className="container-width grid md:grid-cols-[.7fr_1.3fr] gap-12 items-center">
            <div className="rounded-3xl bg-gradient-to-br from-indigo-500/20 to-cyan-400/10 border border-white/10 p-8 min-h-64 flex flex-col justify-between"><div className="w-16 h-16 rounded-2xl bg-indigo-400/20 text-indigo-200 grid place-items-center"><Code2 size={34}/></div><div><p className="text-3xl font-bold">Anuj Kumar</p><p className="text-slate-400 mt-1">Full Stack Web Developer</p></div></div>
            <div><p className="text-indigo-300 text-sm font-bold tracking-[.2em] uppercase mb-3">About me</p><h2 className="text-3xl sm:text-4xl font-bold">I build useful digital experiences.</h2><p className="text-slate-400 leading-8 mt-5">I am Anuj, a BCA graduate and aspiring full-stack developer. I enjoy building web applications using React, Node.js and MongoDB, and exploring AI integration and RAG-based solutions. I focus on understanding the requirement, writing maintainable code and communicating clearly throughout a project.</p><p className="text-slate-400 leading-8 mt-3">I completed a Full Stack Web Developer internship through the HCL GUVI program and continue improving through practical projects.</p><a href={GITHUB} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 mt-6 font-bold text-cyan-300">Explore my GitHub <ArrowUpRight size={16}/></a></div>
          </div>
        </section>

        <section id="contact" className="section-pad bg-[#0b1221]">
          <div className="container-width grid lg:grid-cols-2 gap-14">
            <div><SectionHeading eyebrow="Let's work together" title="Have a project in mind?" description="Tell me what you want to build. I will review your requirements and get back to you to discuss the next steps."/>
              <div className="space-y-5">
                <a href={`mailto:${EMAIL}`} className="flex items-center gap-4 text-slate-300 hover:text-white"><span className="w-11 h-11 rounded-xl bg-indigo-400/10 text-indigo-300 grid place-items-center"><Mail/></span>{EMAIL}</a>
                <a href={GITHUB} target="_blank" rel="noreferrer" className="flex items-center gap-4 text-slate-300 hover:text-white"><span className="w-11 h-11 rounded-xl bg-indigo-400/10 text-indigo-300 grid place-items-center"><Github/></span>GitHub profile</a>
                <a href={LINKEDIN} target="_blank" rel="noreferrer" className="flex items-center gap-4 text-slate-300 hover:text-white"><span className="w-11 h-11 rounded-xl bg-indigo-400/10 text-indigo-300 grid place-items-center"><Linkedin/></span>LinkedIn profile</a>
              </div>
            </div>
            <form onSubmit={submitForm} className="glass rounded-3xl p-6 sm:p-8 space-y-5">
              <div><label className="text-sm text-slate-300">Your name</label><input required value={form.name} onChange={e=>setForm({...form,name:e.target.value})} className="mt-2 w-full rounded-xl bg-ink border border-white/10 px-4 py-3 outline-none focus:border-indigo-400" placeholder="Enter your name"/></div>
              <div><label className="text-sm text-slate-300">Email address</label><input required type="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} className="mt-2 w-full rounded-xl bg-ink border border-white/10 px-4 py-3 outline-none focus:border-indigo-400" placeholder="you@example.com"/></div>
              <div><label className="text-sm text-slate-300">Service required</label><select value={form.service} onChange={e=>setForm({...form,service:e.target.value})} className="mt-2 w-full rounded-xl bg-ink border border-white/10 px-4 py-3 outline-none focus:border-indigo-400"><option>Business website</option><option>Full stack web application</option><option>AI chatbot / integration</option><option>Backend / API development</option><option>Other</option></select></div>
              <div><label className="text-sm text-slate-300">Project details</label><textarea required rows="4" value={form.message} onChange={e=>setForm({...form,message:e.target.value})} className="mt-2 w-full rounded-xl bg-ink border border-white/10 px-4 py-3 outline-none focus:border-indigo-400 resize-y" placeholder="Tell me briefly about your project..."/></div>
              <button type="submit" className="w-full rounded-xl bg-indigo-500 hover:bg-indigo-400 py-4 font-bold flex items-center justify-center gap-2 transition">Send enquiry on WhatsApp <Send size={17}/></button>
              <p className="text-xs text-slate-500 text-center">This form opens WhatsApp with your message. It does not store form submissions.</p>
            </form>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/5 py-8">
        <div className="container-width flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-500">
          <p>© {new Date().getFullYear()} Anuj Web Solutions. All rights reserved.</p>
          <div className="flex gap-5"><a href={GITHUB} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={18}/></a><a href={`mailto:${EMAIL}`} aria-label="Email"><Mail size={18}/></a><a href={whatsappLink("Hello, I would like to discuss a project.")} target="_blank" rel="noreferrer" aria-label="WhatsApp"><MessageCircle size={18}/></a></div>
        </div>
      </footer>
      <a href={whatsappLink("Hello Anuj, I would like to discuss a website project.")} target="_blank" rel="noreferrer" className="fixed bottom-5 right-5 z-40 rounded-full bg-emerald-500 hover:bg-emerald-400 text-ink p-4 shadow-lg transition" aria-label="Chat on WhatsApp"><MessageCircle size={23}/></a>
    </div>
  );
}

export default App;
