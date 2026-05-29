const bootScreen = document.getElementById("boot-screen");
const output = document.getElementById("output");
const input = document.getElementById("commandInput");

const typeSound = new Audio("typing.mp3");

const bootMessages = [

  "Kernel Build : v3.4.7",
  "AI Core Sync : ONLINE",

  "Initializing NANDINI OS...",
  "Loading secure modules...",
  "Connecting terminal...",
  "Checking system integrity...",
  "Access Granted ✓"

];

let i = 0;

function bootSequence(){

  if(i < bootMessages.length){

    bootScreen.innerHTML += `
    <div>${bootMessages[i]}</div>
    `;

    i++;

    setTimeout(bootSequence, 600);
  }
}

const commands = {

help: `
<div class="command-list">

<div>about   - About me</div>
<div>skills  - My skills</div>
<div>projects - My projects</div>
<div>contact - Contact info</div>
<div>system  - System status</div>
<div>status  - Hacker mode</div>
<div>clear   - Clear terminal</div>

</div>
`,

about: `
<div class="about-section">

<p>
Hi, I'm <span class="highlight">Nandini Kumari Thakur</span>
</p>

<p>
I'm a 2nd-year BCA student specializing in Artificial Intelligence
with a passion for building intelligent web applications and
crafting engaging visual experiences.
</p>

<p>
I work on futuristic UI systems, terminal interfaces,
automation concepts and modern frontend experiences.
</p>

<p>
Focus Areas:
AI • Frontend • Automation • Branding • UI/UX
</p>

</div>
`,

skills: `
<div class="skills-grid">

<span>Python</span>
<span>C Programming</span>
<span>JavaScript</span>
<span>HTML5</span>
<span>CSS3</span>

<span>React.js</span>
<span>Node.js</span>
<span>MongoDB</span>

<span>NumPy</span>
<span>Pandas</span>
<span>Matplotlib</span>
<span>Seaborn</span>

<span>Graphic Design</span>
<span>UI/UX Design</span>
<span>Brand Identity</span>

<span>Automation</span>
<span>AI Systems</span>
<span>Git & GitHub</span>

</div>
`,

projects: `
<div class="project-list">

<div class="project-card">
<h3>Terminal Portfolio</h3>
<p>Interactive futuristic terminal portfolio with command system.</p>
</div>

<div class="project-card">
<h3>AI Automation Dashboard</h3>
<p>Modern AI workflow visualization & automation concept UI.</p>
</div>

<div class="project-card">
<h3>Cyberpunk Landing Page</h3>
<p>Neon-styled animated frontend with premium UI effects.</p>
</div>

<div class="project-card">
<h3>Creative Branding System</h3>
<p>Visual identity, logo systems and digital design concepts.</p>
</div>

</div>
`,

contact: `
<div class="response contact-section">

<div>📧 Email: <span>Nandinithakur452@gmail.com</span></div>

<div>💻 GitHub: 
<span>
github.com/Nandini589
</span>
</div>

<div>🔗 LinkedIn: 
<span>
https://www.linkedin.com/in/nandini-t-5a458a305
</span>
</div>

</div>
`,

system: `
<div class="system-box">

<div>System Status  [██████████] 100%</div>
<div>Security Layer [██████████] 100%</div>
<div>AI Modules     [████████░░] 80%</div>
<div>Backend Core   [███████░░░] 70%</div>

</div>
`,

status: `
<div class="response">
<div class="matrix-mode">
SYSTEM STATUS ACTIVATED 🟢
</div>

<div style="margin-top:15px;">
CPU Usage: 12% <br>
Network: Secure <br>
AI Core: Online <br>
Terminal: Stable
</div>

</div>
`,
};

input.addEventListener("keydown", function(e){

  if(e.key === "Enter"){

    typeSound.currentTime = 0;
    typeSound.play();

    const cmd = input.value.toLowerCase();

    output.innerHTML += `
    <div class="user-command">
    > ${cmd}
    </div>
    `;

    if(cmd === "clear"){

      output.innerHTML = "";

    }

    else if(commands[cmd]){

      output.innerHTML += `
      <div class="response">
      ${commands[cmd]}
      </div>
      `;

    }

    else{

      output.innerHTML += `
      <div class="error">

      ❌ Unknown command.<br>
      Type "help" to view available commands.

      </div>
      `;
    }

    input.value = "";

    output.scrollTop = output.scrollHeight;
  }

});

function updateClock(){

  const now = new Date();

  const time = now.toLocaleTimeString();

  document.getElementById("clock").innerText = time;
}

setInterval(updateClock, 1000);

updateClock();

bootSequence();