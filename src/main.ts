import { bootstrapApplication } from '@angular/platform-browser';
import { Component } from '@angular/core';

type Project = { number: string; name: string; type: string; year: string; tone: string; mark: string; description: string };

@Component({
  selector: 'app-root',
  standalone: true,
  template: `
    <header class="topbar">
      <a class="wordmark" href="#top" aria-label="Rani Panthagani home"><span class="wordmark-icon">R<span>.</span></span><span>Rani Panthagani<br><small>Independent designer & developer</small></span></a>
      <nav aria-label="Main navigation"><a href="#work">Work <span>04</span></a><a href="#about">About</a><a href="#contact">Contact <span class="arrow">↗</span></a></nav>
      <div class="availability"><i></i> Available for select projects</div>
    </header>

    <main id="top">
      <section class="hero">
        <div class="hero-kicker"><span class="eyebrow">Portfolio / 2024—26</span><span class="hero-index">INDEPENDENT PRACTICE &nbsp;·&nbsp; 01—04</span></div>
        <h1>Good work<br>leaves a <em>mark.</em></h1>
        <div class="hero-bottom"><p class="hero-copy">I’m Rani, a designer and creative developer partnering with thoughtful people to make useful things feel <em>remarkable.</em></p><a class="round-link" href="#work" aria-label="Explore selected work">↓</a><span class="hero-note">A selection of things made<br>with care, from 2022 to now.</span></div>
        <div class="hero-art" aria-hidden="true"><div class="orbit orbit-one"></div><div class="orbit orbit-two"></div><div class="sun"></div><span class="art-caption">FORM FOLLOWS FEELING<br>EST. MMXXII</span><span class="art-spark">✳</span></div>
        <span class="vertical-note">SCROLL TO EXPLORE &nbsp; ↓</span>
      </section>

      <section class="work section-wrap" id="work">
        <div class="section-heading"><div><span class="eyebrow">01 / Selected work</span><h2>Made with <em>intention.</em></h2></div><p>A few collaborations, experiments, and<br>happy accidents from the last few years.</p></div>
        <div class="project-list">
          @for (project of projects; track project.number) {
            <article class="project-row" [class]="project.tone">
              <span class="project-number">{{ project.number }}</span>
              <a class="project-visual" href="#contact" [attr.aria-label]="'Discuss a project like ' + project.name"><div class="visual-shape"><span class="shape-mark">{{ project.mark }}</span><span class="shape-orbit"></span></div><span class="visual-caption">{{ project.type }} &nbsp;·&nbsp; {{ project.year }}</span><span class="visual-open">↗</span></a>
              <div class="project-info"><div><span class="eyebrow">{{ project.type }} &nbsp; / &nbsp; {{ project.year }}</span><h3>{{ project.name }}</h3></div><p>{{ project.description }}</p><a class="text-link" href="#contact">View case study <span>↗</span></a></div>
            </article>
          }
        </div>
        <div class="work-foot"><span>MORE GOOD THINGS IN THE WORKS</span><span>↓</span></div>
      </section>

      <section class="about section-wrap" id="about">
        <div class="about-label"><span class="eyebrow">02 / A little about me</span><span class="handdrawn">Nice to meet you <b>↘</b></span></div>
        <div class="about-copy"><h2>Curious by nature.<br><em>Considered</em> by design.</h2><p>I’m an independent designer and developer working at the intersection of identity, digital experiences, and the details people remember. I like clear thinking, good questions, and making things that earn their place in the world.</p><a class="text-link" href="#contact">A bit more about my approach <span>↗</span></a></div>
        <div class="skills"><span>WHAT I BRING TO THE TABLE</span><div><b>01</b> Brand & identity</div><div><b>02</b> Digital experiences</div><div><b>03</b> Creative development</div><div><b>04</b> Art direction</div></div>
      </section>

      <section class="contact" id="contact"><div class="contact-inner"><span class="eyebrow">03 / Have a good one in mind?</span><h2>Let’s make<br>something <em>matter.</em></h2><a class="contact-button" href="mailto:hello@ranipanthagani.design">Tell me about it <span>↗</span></a><div class="contact-doodle" aria-hidden="true">✳</div></div></section>
    </main>
    <footer><a class="wordmark footer-mark" href="#top"><span class="wordmark-icon">R<span>.</span></span><span>Rani Panthagani<br><small>Independent designer & developer</small></span></a><span>© 2026 RANI PANTHAGANI &nbsp;·&nbsp; MADE WITH INTENTION</span><div><a href="https://www.instagram.com/">Instagram ↗</a><a href="https://www.linkedin.com/">LinkedIn ↗</a><a href="mailto:hello@ranipanthagani.design">Email ↗</a></div></footer>
  `
})
class AppComponent {
  projects: Project[] = [
    { number: '01', name: 'Sundays Studio', type: 'Brand identity', year: '2025', tone: 'project-peach', mark: 'S', description: 'A softer kind of wellness. Building a visual world for a new way to slow down.' },
    { number: '02', name: 'Openhouse', type: 'Digital experience', year: '2024', tone: 'project-blue', mark: 'oh', description: 'Making room for more. A digital home for the next generation of city living.' },
    { number: '03', name: 'Fieldnotes', type: 'Art direction', year: '2024', tone: 'project-green', mark: '✳', description: 'A collection of small observations, grown into a magazine about being outside.' },
    { number: '04', name: 'Common Ground', type: 'Campaign & identity', year: '2023', tone: 'project-lilac', mark: 'cg', description: 'A neighborhood coffee shop with a big idea: good things happen around a table.' }
  ];
}

bootstrapApplication(AppComponent).catch((error: unknown) => console.error(error));
