---
layout: default
---

<section class="hero" id="top">
  <div class="container hero-inner">
    <div class="hero-copy" data-reveal>
      <p class="status-pill">
        <span class="status-dot" aria-hidden="true"></span>
        <span>Available for security engineering</span>
        <span class="status-divider" aria-hidden="true"></span>
        <span class="status-loc">{{ site.location }}</span>
      </p>

      <p class="hero-eyebrow">// SYSTEM ONLINE · IDENTITY VERIFIED</p>
      <h1 class="hero-title">
        <span class="title-line">BACEM</span>
        <span class="title-line title-gradient">EL MANAI</span>
      </h1>
      <p class="hero-role">
        <span class="role-prefix">&gt;</span> <span class="type-target" aria-live="polite">Cybersecurity Developer</span><span class="role-cursor" aria-hidden="true"></span>
      </p>
      <p class="hero-desc">
        I got into this field by breaking things apart to understand how they work, and stayed for the puzzle-solving.
        Reverse engineering binaries by night, shipping secure production systems by day.
        <span class="accent-text">Assume nothing. Verify everything.</span>
      </p>

      <div class="hero-actions">
        <a href="#projects" class="btn btn-primary" data-magnetic>
          <span>Explore Projects</span>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
        </a>
        <a href="/assets/Bacem_El_Manai_CV.pdf" class="btn btn-ghost" download data-magnetic>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/><path d="M12 15V3"/></svg>
          <span>Download CV</span>
        </a>
      </div>

      <div class="hero-stats" data-count-group>
        <div class="stat" data-reveal>
          <span class="stat-num" data-count="15" data-suffix="+">0</span>
          <span class="stat-label">Shipped projects</span>
        </div>
        <div class="stat" data-reveal>
          <span class="stat-num" data-count="15" data-suffix="+">0</span>
          <span class="stat-label">Pentests run</span>
        </div>
        <div class="stat" data-reveal>
          <span class="stat-num" data-count="8">0</span>
          <span class="stat-label">Malware challenges</span>
        </div>
        <div class="stat" data-reveal>
          <span class="stat-num" data-count="2024">0</span>
          <span class="stat-label">CTF player since</span>
        </div>
      </div>
    </div>

    <div class="hero-visual" data-reveal>
      <div class="portrait-stage">
        <div class="portrait-ring portrait-ring-outer" aria-hidden="true"></div>
        <div class="portrait-ring portrait-ring-inner" aria-hidden="true"></div>
        <div class="portrait-glow" aria-hidden="true"></div>
        <div class="portrait-frame">
          <span class="frame-corner tl" aria-hidden="true"></span>
          <span class="frame-corner tr" aria-hidden="true"></span>
          <span class="frame-corner bl" aria-hidden="true"></span>
          <span class="frame-corner br" aria-hidden="true"></span>
          <img src="{{ '/assets/debb.jpg' | relative_url }}" alt="Portrait of Bacem El Manai" class="portrait-img" width="252" height="251">
          <div class="portrait-scan" aria-hidden="true"></div>
        </div>
        <div class="id-chip id-chip-top">
          <span class="id-chip-dot" aria-hidden="true"></span>
          <span>RE / SECDEV</span>
        </div>
        <div class="id-chip id-chip-bottom">
          <span class="id-chip-label">HANDLE</span>
          <span class="id-chip-value">@becem69</span>
        </div>
      </div>
    </div>
  </div>
  <div class="hero-scroll" aria-hidden="true"><span>Scroll to explore</span><i></i></div>
</section>

<section id="projects" class="section projects">
  <div class="container">
    <div class="section-head" data-reveal>
      <div>
        <p class="section-kicker"><span class="section-tag">01</span>SELECTED WORK</p>
        <h2 class="section-title">Projects</h2>
      </div>
      <p class="section-sub">Selected builds, personal research, client work, and challenge design.</p>
    </div>

    <div class="project-toolbar" data-reveal>
      <div class="filter-row" role="group" aria-label="Filter projects">
        <button class="filter-btn is-active" type="button" data-filter="all">All <span class="filter-count">{{ site.projects.size }}</span></button>
        {% assign featured_count = 0 %}{% for p in site.projects %}{% if p.featured %}{% assign featured_count = featured_count | plus: 1 %}{% endif %}{% endfor %}
        <button class="filter-btn" type="button" data-filter="featured">Featured <span class="filter-count">{{ featured_count }}</span></button>
        <button class="filter-btn" type="button" data-filter="engineering">Engineering</button>
        <button class="filter-btn" type="button" data-filter="reverse">Reverse Engineering</button>
        <button class="filter-btn" type="button" data-filter="infrastructure">Infrastructure</button>
      </div>
      <label class="search-box">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
        <input type="search" id="project-search" placeholder="Filter by name or stack" aria-label="Search projects" autocomplete="off">
      </label>
    </div>

    <p class="project-empty" id="project-empty" hidden>No projects match that filter. Try another keyword.</p>

    <div class="project-grid" id="project-grid">
      {% assign sorted = site.projects | sort: "order" %}
      {% for project in sorted %}
      <a class="project-card {% if project.featured %}is-featured{% endif %}" href="{{ project.url | relative_url }}"
         data-category="{{ project.category | default: 'engineering' }}"
         data-featured="{% if project.featured %}true{% else %}false{% endif %}"
         data-search="{{ project.title | downcase }} {{ project.tagline | downcase }} {{ project.stack | join: ' ' | downcase }}"
         data-reveal>
        <div class="card-glow" aria-hidden="true"></div>
        <div class="card-head">
          <span class="perm-string">{{ project.perms | default: "rw-r--r--" }}</span>
          <div class="card-badges">
            {% if project.featured %}<span class="featured-dot" title="Featured project">Featured</span>{% endif %}
            <span class="risk-badge risk-{{ project.risk | default: 'low' }}">{{ project.risk | default: "low" }}</span>
          </div>
        </div>
        <h3>{{ project.title }}</h3>
        <p class="card-tagline">{{ project.tagline }}</p>
        <p class="card-excerpt">{{ project.excerpt }}</p>
        <div class="card-foot">
          <div class="tags">
            {% for tag in project.stack limit:4 %}<span class="tag">{{ tag }}</span>{% endfor %}
          </div>
          <span class="card-arrow" aria-hidden="true">→</span>
        </div>
      </a>
      {% endfor %}
    </div>

    <div class="more-repos" data-reveal>
      <p>More on GitHub, <a href="https://github.com/{{ site.github_username }}" target="_blank" rel="noopener">github.com/{{ site.github_username }} <span aria-hidden="true">↗</span></a></p>
    </div>
  </div>
</section>

<section id="experience" class="section experience">
  <div class="container">
    <div class="section-head" data-reveal>
      <div>
        <p class="section-kicker"><span class="section-tag">02</span>TRACK RECORD</p>
        <h2 class="section-title">Experience</h2>
      </div>
      <p class="section-sub">Security-first engineering across production systems and client work.</p>
    </div>

    <div class="timeline" id="timeline">
      <div class="timeline-rail" aria-hidden="true"><span class="timeline-fill" id="timeline-fill"></span></div>
      <div class="tl-item" data-reveal>
        <div class="tl-marker" aria-hidden="true"></div>
        <div class="tl-card">
          <span class="tl-date">Feb 2026 to May 2026</span>
          <h3>Secure Software Developer <span class="tl-org">@ Zimys</span></h3>
          <p>Security-first architecture and threat modeling, MFA/RBAC systems, security code reviews, and pen testing before every production deployment.</p>
        </div>
      </div>
      <div class="tl-item" data-reveal>
        <div class="tl-marker" aria-hidden="true"></div>
        <div class="tl-card">
          <span class="tl-date">Oct 2025 to Present</span>
          <h3>Web Developer <span class="tl-org">@ Engineers Spark</span></h3>
          <p>3+ production apps serving 500+ monthly active users. Flask/Python backends processing 10,000+ requests daily at 99.8% uptime. Cut vulnerabilities by 75% through security patches.</p>
        </div>
      </div>
      <div class="tl-item" data-reveal>
        <div class="tl-marker" aria-hidden="true"></div>
        <div class="tl-card">
          <span class="tl-date">Jan 2026</span>
          <h3>Secure Software Development Intern <span class="tl-org">@ Zimys</span></h3>
          <p>Architected the MediCare Health Platform end-to-end, MFA, RBAC, zero critical vulnerabilities, 99.21% availability under DoS simulation.</p>
        </div>
      </div>
      <div class="tl-item" data-reveal>
        <div class="tl-marker" aria-hidden="true"></div>
        <div class="tl-card">
          <span class="tl-date">Jun 2025 to Sep 2025</span>
          <h3>Web Developer, Freelance <span class="tl-org">@ High Gloss Design</span></h3>
          <p>Kitchen Price Editor &amp; Quote Generator, cut quotation prep time by 85%, blocked 15+ attempted brute-force breaches.</p>
        </div>
      </div>
      <div class="tl-item" data-reveal>
        <div class="tl-marker" aria-hidden="true"></div>
        <div class="tl-card">
          <span class="tl-date">Jan 2025 to May 2025</span>
          <h3>Software Developer, Freelance <span class="tl-org">@ Fatma Chimie</span></h3>
          <p>Secure inventory system for an industrial chemical company, 5,000+ monthly transactions, encrypted formula data, 45% fewer inventory errors.</p>
        </div>
      </div>
    </div>
  </div>
</section>

<section id="lab" class="section lab">
  <div class="container">
    <div class="section-head" data-reveal>
      <div>
        <p class="section-kicker"><span class="section-tag">03</span>THE LAB</p>
        <h2 class="section-title">Research &amp; CTFs</h2>
      </div>
      <p class="section-sub">CTFs, malware analysis, and binary exploitation.</p>
    </div>

    <div class="lab-grid">
      <article class="lab-card lab-card-wide" data-reveal>
        <div class="lab-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="m8 9-4 3 4 3"/><path d="m16 9 4 3-4 3"/><path d="m14 5-4 14"/></svg>
        </div>
        <h3>Reverse Engineering &amp; Pwn</h3>
        <p>x86/x64 and ARM binary analysis with Ghidra, IDA Free, and radare2. Exploiting memory corruption: stack/heap overflows, ROP, format strings, use-after-free. Custom exploit scripts in Python and C.</p>
        <div class="lab-tags"><span>x86/x64</span><span>ARM</span><span>ROP</span><span>Ghidra</span></div>
      </article>

      <article class="lab-card" data-reveal>
        <div class="lab-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/></svg>
        </div>
        <h3>Malware Analysis</h3>
        <p>8 challenges solved across TryHackMe, HackTheBox, and LetsDefend, static/dynamic analysis, obfuscation defeat, RAT behavioral analysis and SOC-style incident triage.</p>
      </article>

      <article class="lab-card" data-reveal>
        <div class="lab-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z"/><path d="m10 8 4 2-4 2V8Z"/></svg>
        </div>
        <h3>CTF Write-ups</h3>
        <ul class="lab-list">
          <li><a href="https://github.com/becem69/Ramadhan-CTF-cook-task-writeup" target="_blank" rel="noopener">cook.bin <span aria-hidden="true">↗</span></a><span>XOR-encoded flag recovered from a stripped PIE ELF via static analysis</span></li>
          <li><a href="https://github.com/becem69/Ramadhan-CTF-rev-this-sharp-challenge-writeup" target="_blank" rel="noopener">rev_this_#.bin <span aria-hidden="true">↗</span></a><span>hidden .NET assembly extracted from a self-contained ELF, XOR key recovered from metadata streams</span></li>
        </ul>
      </article>

      <article class="lab-card" data-reveal>
        <div class="lab-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="m7 9 3 3-3 3"/><path d="M13 15h4"/></svg>
        </div>
        <h3>Linux &amp; Pentesting</h3>
        <p>Kali Linux daily driver. 15+ small-business pentests, 20+ Bash hardening scripts, Metasploit-driven security testing, digital forensics.</p>
      </article>
    </div>
  </div>
</section>

<section id="certs" class="section certs">
  <div class="container">
    <div class="section-head" data-reveal>
      <div>
        <p class="section-kicker"><span class="section-tag">04</span>CREDENTIALS</p>
        <h2 class="section-title">Certifications</h2>
      </div>
      <p class="section-sub">Continuous learning across security, development, and infrastructure.</p>
    </div>

    <div class="cert-grid">
      {% for chip in site.certifications %}
      {% assign parts = chip | split: ',' %}
      <div class="cert-card" data-reveal>
        <span class="cert-mark" aria-hidden="true"></span>
        <div>
          <p class="cert-name">{{ parts[0] | strip }}</p>
          {% if parts[1] %}<p class="cert-meta">{{ parts[1] | strip }}</p>{% endif %}
        </div>
      </div>
      {% endfor %}
    </div>
  </div>
</section>

<section id="contact" class="section contact">
  <div class="container">
    <div class="contact-panel" data-reveal>
      <div class="panel-glow" aria-hidden="true"></div>
      <p class="section-kicker"><span class="section-tag">05</span>OPEN CHANNEL</p>
      <h2 class="contact-title">Let's build something secure.</h2>
      <p class="contact-lead">Open to secure software and security-engineering work. Reach out and let's talk.</p>
      <div class="contact-grid">
        <a href="mailto:{{ site.email }}" class="contact-card">
          <span class="contact-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m2 7 10 6 10-6"/></svg>
          </span>
          <span class="contact-label">Email</span>
          <span class="contact-value">{{ site.email }}</span>
          <span class="contact-arrow" aria-hidden="true">↗</span>
        </a>
        <button type="button" class="contact-card contact-copy" data-copy="{{ site.email }}">
          <span class="contact-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
          </span>
          <span class="contact-label">Copy address</span>
          <span class="contact-value">One click to copy</span>
          <span class="contact-arrow" aria-hidden="true">⧉</span>
        </button>
        <a href="https://github.com/{{ site.github_username }}" target="_blank" rel="noopener" class="contact-card">
          <span class="contact-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>
          </span>
          <span class="contact-label">GitHub</span>
          <span class="contact-value">@{{ site.github_username }}</span>
          <span class="contact-arrow" aria-hidden="true">↗</span>
        </a>
        <a href="https://linkedin.com/in/{{ site.linkedin_username }}" target="_blank" rel="noopener" class="contact-card">
          <span class="contact-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6Z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>
          </span>
          <span class="contact-label">LinkedIn</span>
          <span class="contact-value">bacem-el-manai</span>
          <span class="contact-arrow" aria-hidden="true">↗</span>
        </a>
      </div>
    </div>
  </div>
</section>
