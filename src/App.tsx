import mixerImage from './assets/projects/hcl-color-mixer.png'
import portrait from './assets/Portrait.jpeg'

const github = 'https://github.com/bodee-angus'
const ring = Array.from({ length: 12 }, (_, i) => {
  const angle = i * Math.PI / 6
  return [250 + 165 * Math.cos(angle), 125 + 82 * Math.sin(angle)]
})

export default function App() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <header className="site-header wrap">
        <a className="wordmark" href="#top" aria-label="BoDee Angus, home"><span aria-hidden="true">BA</span> BoDee Angus</a>
        <nav aria-label="Main navigation">
          <a href="#work">Work</a>
          <a href="#experience">Experience</a>
          <a href="#about">About</a>
        </nav>
      </header>
      <main id="main">
        <section className="hero wrap" id="top" aria-labelledby="intro">
          <div className="hero-copy">
            <p className="eyebrow"><span className="dot" /> Software development</p>
            <h1 id="intro">BoDee<br />Angus</h1>
            <p className="intro">I build custom software for business operations, with a focus on transportation. I design tools like Clade so teams in other industries can define their own records and workflows without changing the code. Take a look at a few of my public projects below.</p>
            <div className="actions">
              <a className="button" href="#work">See my work <span aria-hidden="true">↓</span></a>
              <a className="text-link" href={github}>GitHub <span aria-hidden="true">↗</span></a>
            </div>
          </div>
          <figure className="hero-figure">
            <div className="photo-frame">
              <img src={portrait} alt="BoDee Angus sitting outdoors with two dogs" width={1536} height={1152} fetchPriority="high" />
            </div>
            <figcaption><span>Based in Utah</span><span>Open to remote work</span></figcaption>
          </figure>
        </section>

        <section className="section wrap" id="work" aria-labelledby="work-title">
          <div className="section-head"><span className="index" aria-hidden="true">01 /</span><h2 id="work-title">Projects</h2></div>
          <div className="project-grid">
            <article className="project">
              <div className="project-art clade-art">
                <svg viewBox="0 0 500 250" role="img" aria-labelledby="diagram-title">
                  <title id="diagram-title">Clade example: trip 104 links to a driver and a vehicle</title>
                  <defs><pattern id="grid" width="16" height="16" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1" fill="#49635b" /></pattern></defs>
                  <path d="M0 0h500v250H0z" fill="url(#grid)" />
                  <g fill="none" stroke="#94d4b6" strokeWidth="2"><path d="M212 125h43V67h51M255 125v58h51" /><circle cx="255" cy="125" r="4" fill="#94d4b6" /></g>
                  <g fill="#182e27" stroke="#80b99e"><rect x="47" y="86" width="165" height="78" rx="10" /><rect x="306" y="33" width="145" height="68" rx="10" /><rect x="306" y="149" width="145" height="68" rx="10" /></g>
                  <g fill="#a2d2bc" fontSize="11" fontFamily="monospace" letterSpacing="2"><text x="65" y="114">TRIP</text><text x="324" y="57">DRIVER</text><text x="324" y="173">VEHICLE</text></g>
                  <g fill="#f3f7f1" fontSize="19" fontFamily="system-ui"><text x="65" y="141">Trip 104</text><text x="324" y="82">Sam R.</text><text x="324" y="198">Unit 07</text></g>
                </svg>
              </div>
              <div className="project-copy">
                <p className="eyebrow">SQLite on desktop</p>
                <h3 id="clade">Clade</h3>
                <p>I built Clade to organize documents for Angus Trucking LLC and link them to the records they belong to. It’s a relational database application with a schema you define through templates. Fields can be inherited, and links can restrict which record types they point to. The desktop app uses SQLite. Clade Web stores its data in IndexedDB and rejects stale saves from another tab.</p>
                <a className="text-link" href={github + '/clade-web#readme'}>Read about Clade <span aria-hidden="true">↗</span></a>
              </div>
            </article>
            <article className="project">
              <div className="project-art nodiform-art">
                <svg viewBox="0 0 500 250" role="img" aria-labelledby="nodiform-diagram">
                  <title id="nodiform-diagram">A ring lattice, with each point connected to its nearest neighbors</title>
                  <g fill="none" stroke="#f2a0b8" strokeOpacity=".55" strokeWidth="2">
                    {ring.flatMap(([x, y], i) => [1, 2].map(step => {
                      const [nextX, nextY] = ring[(i + step) % ring.length]
                      return <line key={i + ':' + step} x1={x} y1={y} x2={nextX} y2={nextY} />
                    }))}
                  </g>
                  {ring.map(([x, y], i) => <circle key={i} cx={x} cy={y} r="6" fill="#ffd4c3" />)}
                </svg>
              </div>
              <div className="project-copy">
                <p className="eyebrow">Rust / wgpu</p>
                <h3>Nodiform</h3>
                <p>Nodiform is a Linux desktop app for experimenting with force-directed node graphs. You write JavaScript rules that schedule when nodes and edges appear or change. The wgpu solver calculates repulsion between every pair of nodes and attraction along weighted edges. You can preview a run or record it with FFmpeg. I designed the editor and used AI coding tools to help build the app.</p>
                <a className="text-link" href={github + '/nodiform#readme'}>Explore Nodiform <span aria-hidden="true">↗</span></a>
              </div>
            </article>
            <article className="project">
              <div className="project-art mixer-art">
                <img src={mixerImage} alt="HCL Color Mixer interface with color controls and a palette preview" loading="lazy" />
              </div>
              <div className="project-copy">
                <p className="eyebrow">React / TypeScript</p>
                <h3>HCL Color Mixer</h3>
                <p>The controls use HCL. To mix the colors, the app converts them to CIELAB, averages the coordinates, and converts the result back to HCL. The preview converts that result to sRGB and clips out-of-gamut channels. I started the app to see what Figma Make could do.</p>
                <a className="text-link" href="https://bodee-angus.github.io/hcl-color-mixer/">Open the color mixer <span aria-hidden="true">↗</span></a>
              </div>
            </article>
          </div>
        </section>

        <section className="section experience" id="experience" aria-labelledby="experience-title">
          <div className="wrap">
            <div className="section-head"><span className="index" aria-hidden="true">02 /</span><h2 id="experience-title">Experience</h2></div>
            <div className="experience-list">
              <article className="experience-row">
                <div><p className="eyebrow">Operations &amp; business systems</p><h3>Angus Trucking LLC</h3></div>
                <div className="experience-details">
                  <div>
                    <h4>From shipping paperwork to payroll</h4>
                    <p>When Angus Trucking LLC hauled crude oil from wells to refineries, drivers turned in handwritten shipping forms that showed how much oil they moved. I trained a TensorFlow model to read those forms and used Google Apps Script to send the data to a spreadsheet. The spreadsheet calculated what customers owed us and what we owed our drivers. At our peak, seven drivers hauled two loads each per day.</p>
                  </div>
                  <div>
                    <h4>Designing Clade</h4>
                    <p>I built <a className="text-link" href="#clade">Clade</a> because compliance, dispatch, and accounting at Angus Trucking LLC all needed the same records. In Clade, a load record holds the shipment dates and paperwork. It links to the driver, equipment, and invoice by record ID, so I can follow a shipment from dispatch through payment without entering the same information twice.</p>
                    <p>I kept the trucking setup out of the application code. Templates define the fields on each record and control which types of records it can link to. Another organization can set up its own workflow without changing the code. Clade is free to use.</p>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section className="section wrap about" id="about" aria-labelledby="about-title">
          <div className="section-head"><span className="index" aria-hidden="true">03 /</span><h2 id="about-title">About me</h2></div>
          <p>At Angus Trucking LLC, I build software for work I also handle day to day. I trained in full-stack development at the University of Utah and worked in technical support, where I reproduced software defects and documented them for engineering. I still approach bugs that way in my own projects.</p>
          <a className="text-link" href={github}>Find me on GitHub <span aria-hidden="true">↗</span></a>
        </section>
      </main>
      <footer className="site-footer wrap">
        <span>BoDee Angus</span><a href="#top">Back to top ↑</a>
      </footer>
    </>
  )
}
