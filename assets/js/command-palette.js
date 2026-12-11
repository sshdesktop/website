/**
 * SSH Desktop - Command Palette (Ctrl+K)
 */
function initCommandPalette() {
  const triggerBtn = document.getElementById('headerSearchTrigger');

  const searchIndex = [
    // 25 Native Apps
    { title: "macOS Sonoma Cloud Desktop Shell", desc: "Native Linux cloud desktop with dock, windows, and mission control", tag: "App 01", icon: "🖥️", url: "docs/cloud-desktop.html" },
    { title: "Interactive PTY Terminal (Xterm.js)", desc: "Hardware-accelerated terminal with TrueColor and command chips", tag: "App 02", icon: "💻", url: "docs/terminal.html" },
    { title: "Dual-Pane SFTP File Manager", desc: "Multi-stream file transfers, permissions, and remote editor", tag: "App 03", icon: "📁", url: "docs/sftp-file-manager.html" },
    { title: "Monaco Code Editor & Cloud IDE", desc: "VS Code Monaco engine supporting 50+ languages with direct SFTP save", tag: "App 04", icon: "📝", url: "docs/monaco-code-editor.html" },
    { title: "Docker Container & Compose Hub", desc: "Manage containers, inspect networks, live logs, and spawn exec shells", tag: "App 05", icon: "🐳", url: "docs/docker-management.html" },
    { title: "Universal Database Studio", desc: "PostgreSQL, MySQL, Redis, MongoDB over automatic SSH tunnels", tag: "App 06", icon: "🗄️", url: "docs/database-studio.html" },
    { title: "Systemd Services & Daemons Manager", desc: "Start, stop, restart, inspect, and journal tail systemd unit files", tag: "App 07", icon: "⚙️", url: "docs/systemd-services.html" },
    { title: "Visual Firewall (UFW & Iptables)", desc: "Rule management with Port 22 anti-lockout safety engine", tag: "App 08", icon: "🛡️", url: "docs/firewall-ufw.html" },
    { title: "System Monitor & Hardware Telemetry", desc: "Real-time CPU meters, RAM breakdown, disk I/O, and network gauges", tag: "App 09", icon: "📊", url: "docs/hardware-telemetry.html" },
    { title: "Interactive Process Manager (htop)", desc: "Interactive process tree: sort by CPU/RAM, search daemons, kill tasks", tag: "App 10", icon: "⚡", url: "docs/process-manager.html" },
    { title: "Universal Linux Package Manager", desc: "Unified GUI across APT, DNF, Pacman, Snap, and Flatpak", tag: "App 11", icon: "📦", url: "docs/package-manager.html" },
    { title: "User & Sudo Accounts Administrator", desc: "Manage Linux users, groups, SSH authorized_keys, and sudoers", tag: "App 12", icon: "👥", url: "docs/user-sudoers-admin.html" },
    { title: "Visual Crontab Task Scheduler", desc: "Point-and-click cron schedule builder with syntax validation", tag: "App 13", icon: "⏰", url: "docs/crontab-scheduler.html" },
    { title: "Disk & Storage Analyzer", desc: "Interactive treemap of disk utilization, mount points, and inodes", tag: "App 14", icon: "💾", url: "docs/disk-smart-manager.html" },
    { title: "Network Port & Socket Auditor", desc: "Inspect listening ports, established sockets, and firewall bindings", tag: "App 15", icon: "🔌", url: "docs/network-port-auditor.html" },
    { title: "Security Audit & Lynis Scanner", desc: "Automated Lynis hardening checks and CIS benchmark auditing", tag: "App 16", icon: "🔒", url: "docs/security-audit-lynis.html" },
    { title: "Automated Backup & Disaster Recovery", desc: "Rsync snapshots, tar archives, and automated remote cloud backup", tag: "App 17", icon: "🔄", url: "docs/backup-disaster-recovery.html" },
    { title: "Environment Variables Manager", desc: "Safely edit /etc/environment, systemd environments, and user profiles", tag: "App 18", icon: "🌲", url: "docs/env-variables-manager.html" },
    { title: "SSL / TLS Certificate Manager", desc: "Let's Encrypt automated renewals, certbot hooks, and cert warnings", tag: "App 19", icon: "📜", url: "docs/ssl-certificates.html" },
    { title: "Fast Log Analysis & Grep Studio", desc: "Regex grep search across /var/log with live color highlighting", tag: "App 20", icon: "🔍", url: "docs/log-analysis-grep.html" },
    { title: "Webhook & CI/CD Runner", desc: "Deploy upon git push with verified HMAC signatures and bash hooks", tag: "App 21", icon: "🪝", url: "docs/multi-server-snippets.html" },
    { title: "REST API & Curl Studio", desc: "Construct HTTP/REST requests directly from the server network loopback", tag: "App 22", icon: "🚀", url: "docs/api-studio.html" },
    { title: "Reverse Proxy & Nginx Manager", desc: "Configure Nginx server blocks, virtual hosts, and upstream proxies", tag: "App 23", icon: "🔀", url: "docs/reverse-proxy-browser.html" },
    { title: "Multi-Server Automation Matrix", desc: "Execute commands across dozens of SSH hosts in parallel with broadcast", tag: "App 24", icon: "🌐", url: "docs/multi-server-snippets.html" },
    { title: "Desktop Sticky Notes & Snippet Board", desc: "Persistent scratchpad notes and bash snippet boards on cloud desktop", tag: "App 25", icon: "📌", url: "docs/sticky-notes.html" },
    // Downloads
    { title: "Download for Windows 11 / 10", desc: "Installer (.exe / MSI) with native OpenSSH integration and PuTTY migration", tag: "Download", icon: "🪟", url: "download-windows.html" },
    { title: "Download for macOS (Universal)", desc: "Native macOS app (.dmg) for Apple Silicon (M1/M2/M3/M4) and Intel", tag: "Download", icon: "🍏", url: "download-mac.html" },
    { title: "Download for Linux Desktop GUI", desc: "Packages for Ubuntu/Debian (.deb), Fedora/RHEL (.rpm), and AppImage", tag: "Download", icon: "🐧", url: "download-linux-desktop.html" },
    { title: "Download Linux Server & Web Mode Daemon", desc: "Single-binary daemon with Web Mode (Frontend: 2222, Backend: 2020): curl -fsSL https://sshdesktop.com/install.sh", tag: "Download", icon: "⚡", url: "download-linux-cli.html" },
    { title: "Run in Web Mode (Browser Cloud Desktop)", desc: "Host on Linux server and access full macOS Sonoma desktop GUI via web browser on frontend port 2222 (backend port 2020)", tag: "Guide", icon: "🌐", url: "docs/#web-mode" },
    { title: "Download Center", desc: "All platforms, checksums, GPG signatures, and release notes", tag: "Download", icon: "📥", url: "download.html" },
    // Core Pages & Guides
    { title: "25 Built-in Apps & Feature Suite", desc: "Complete encyclopedia of all 25 SSH Desktop server management apps", tag: "Suite", icon: "🧭", url: "apps.html" },
    { title: "Features & Architecture", desc: "Zero-latency pipeline, client-side rendering, and security overview", tag: "Guide", icon: "✨", url: "apps.html" },
    { title: "Documentation Hub", desc: "Getting started, SSH keys, ProxyJump, tunneling, and troubleshooting", tag: "Docs", icon: "📚", url: "docs/" },
    { title: "Pricing & Community Edition", desc: "100% Free Apache 2.0 Core vs SSH Desktop Pro & Team features", tag: "Pricing", icon: "🏷️", url: "pricing.html" },
    { title: "PuTTY Alternative", desc: "Why modern engineers are replacing legacy PuTTY with SSH Desktop", tag: "Comparison", icon: "🔄", url: "alternatives/putty-alternative.html" },
    { title: "Termius Alternative", desc: "Self-hosted, zero subscription, privacy-first alternative to Termius", tag: "Comparison", icon: "🔄", url: "alternatives/termius-alternative.html" },
    { title: "MobaXterm Alternative", desc: "Cross-platform Mac, Windows, Linux alternative to MobaXterm", tag: "Comparison", icon: "🔄", url: "alternatives/mobaxterm-alternative.html" },
    { title: "FileZilla Alternative", desc: "Integrated dual-pane SFTP + Monaco IDE + terminal vs standalone FileZilla", tag: "Comparison", icon: "🔄", url: "alternatives/filezilla-alternative.html" },
    { title: "Portainer Alternative", desc: "Zero open daemon ports Docker manager vs heavy web panels", tag: "Comparison", icon: "🔄", url: "alternatives/portainer-alternative.html" },
    { title: "Cockpit Alternative", desc: "Pure client-side SSH UI vs Cockpit web server", tag: "Comparison", icon: "🔄", url: "alternatives/cockpit-alternative.html" },
    { title: "Webmin Alternative", desc: "Zero Perl / Apache overhead server management vs legacy Webmin", tag: "Comparison", icon: "🔄", url: "alternatives/webmin-alternative.html" },
    // Enterprise, DevOps & Cloud Solutions
    { title: "Enterprise & Production Infrastructure", desc: "Air-gapped security, zero cloud telemetry, FIDO2/YubiKey, Intune GPO MSI, and SOC 2 compliance", tag: "Enterprise", icon: "🏢", url: "enterprise.html" },
    { title: "DevOps & SRE Server Suite", desc: "Multi-server parallel broadcast, Docker hub, database SSH tunnels, and live journald triage", tag: "DevOps", icon: "🛠️", url: "devops.html" },
    { title: "Multi-Cloud VPS Control Center", desc: "Unified Linux GUI for AWS EC2, Hetzner, GCP Compute, Azure VMs, and bare-metal servers", tag: "Cloud", icon: "☁️", url: "cloud.html" },
    // Additional Solutions & Competitor Alternatives
    { title: "Web SSH Client & In-Browser Terminal", desc: "Self-hosted web terminal and cloud desktop on frontend port 2222 and backend port 2020", tag: "Web Mode", icon: "🌐", url: "web-ssh-client.html" },
    { title: "SecureCRT Free Alternative", desc: "VanDyke SecureCRT alternative: tabbed hardware PTY, multi-broadcast, and local DPAPI vaults without $149 license", tag: "Comparison", icon: "🔄", url: "alternatives/securecrt-alternative.html" },
    { title: "Best SSH Client for Windows 11", desc: "Native OpenSSH, Windows DPAPI encryption, PuTTY session import, and MSI silent deployment", tag: "Windows", icon: "🪟", url: "ssh-client-windows-11.html" },
    { title: "AWS EC2 SSH Client & GUI", desc: "Manage Amazon EC2 and Lightsail instances with native .pem keys and VPC Bastion ProxyJump", tag: "AWS", icon: "☁️", url: "aws-ec2-ssh-client.html" },
    { title: "WinSCP Alternative (Mac & Linux)", desc: "Dual-pane SFTP file manager with Monaco editor and PTY terminal for macOS and Linux", tag: "Comparison", icon: "🔄", url: "alternatives/winscp-alternative.html" },
    { title: "Warp Terminal Alternative", desc: "Privacy-first, zero telemetry, offline SSH terminal with no mandatory login", tag: "Comparison", icon: "🔄", url: "alternatives/warp-terminal-alternative.html" },
    { title: "Cyberduck Alternative", desc: "Integrated dual-pane SFTP + Monaco editor + hardware PTY terminal in one window", tag: "Comparison", icon: "🔄", url: "alternatives/cyberduck-alternative.html" },
    { title: "Royal TSX Alternative", desc: "100% free server connection manager with unlimited connections and macOS design", tag: "Comparison", icon: "🔄", url: "alternatives/royal-tsx-alternative.html" },
    { title: "Tabby Terminal Alternative", desc: "Lightweight, instant-launch terminal and 25-app server suite without Electron RAM bloat", tag: "Comparison", icon: "🔄", url: "alternatives/tabby-alternative.html" },
    { title: "iTerm2 Alternative for Windows", desc: "Apple-grade split panes, custom themes, and hardware PTY for Windows 11 and Linux", tag: "Comparison", icon: "🔄", url: "alternatives/iterm2-alternative.html" },
    { title: "Devolutions RDM Alternative", desc: "Free, client-side SSH/SFTP connection vault without $249/year enterprise fees", tag: "Comparison", icon: "🔄", url: "alternatives/remote-desktop-manager-alternative.html" },
    { title: "Bitvise SSH Alternative", desc: "Visual port forwarding canvas and dual-pane SFTP natively on Mac, Linux, and Windows", tag: "Comparison", icon: "🔄", url: "alternatives/bitvise-alternative.html" },
    { title: "NetSarang Xshell Alternative", desc: "Free tabbed terminal sessions, multi-server broadcast, and SFTP across Mac and Windows", tag: "Comparison", icon: "🔄", url: "alternatives/xshell-alternative.html" },
    { title: "Apache Guacamole Alternative", desc: "Single 1-line binary Web Mode on ports 2222/2020 without Tomcat/guacd complexity", tag: "Comparison", icon: "🔄", url: "alternatives/guacamole-alternative.html" },
    { title: "DBeaver Alternative", desc: "Lightweight SQL & NoSQL studio with automatic point-to-point SSH tunnels", tag: "Comparison", icon: "🔄", url: "alternatives/dbeaver-alternative.html" },
    { title: "cPanel Free Alternative", desc: "0 MB server RAM overhead and $0 licensing to manage Linux VPS servers", tag: "Comparison", icon: "🔄", url: "alternatives/cpanel-alternative.html" },
    { title: "aaPanel Alternative", desc: "Secure server management over standard SSH port 22 with zero open web attack surfaces", tag: "Comparison", icon: "🔄", url: "alternatives/aapanel-alternative.html" },
    { title: "SuperPuTTY Alternative", desc: "Rock-solid tabbed terminal with modern fonts and 1-click PuTTY session import on Windows 11", tag: "Comparison", icon: "🔄", url: "alternatives/superputty-alternative.html" },
    { title: "RDP over SSH Tunnel Manager", desc: "Tunnel Windows Remote Desktop (port 3389) over encrypted SSH (port 22) with 1-click port forwarding and unified RDP/SSH manager", tag: "Tunneling", icon: "🔒", url: "rdp-over-ssh.html" },
    { title: "Raspberry Pi Remote Desktop & SSH Client", desc: "Log into Raspberry Pi remotely from Windows or Mac with desktop view, zero VNC lag, and hardware terminal", tag: "Hardware", icon: "🍓", url: "raspberry-pi-ssh-remote-desktop.html" },
    { title: "SSH Remote Desktop (Desktop View)", desc: "Linux GUI and authentic macOS desktop view over pure SSH port 22 with 0 MB server RAM and zero VNC lag", tag: "Remote Desktop", icon: "🖥️", url: "ssh-remote-desktop.html" }
  ];

  let overlay = document.getElementById('commandPaletteOverlay');
  let input = document.getElementById('commandPaletteInput');
  let resultsContainer = document.getElementById('commandPaletteResults');
  let selectedIndex = 0;
  let currentResults = [];

  function ensurePaletteModal() {
    overlay = document.getElementById('commandPaletteOverlay');
    if (!overlay) {
      overlay = document.createElement('div');
      overlay.id = 'commandPaletteOverlay';
      overlay.className = 'position-fixed top-0 start-0 w-100 h-100 bg-dark bg-opacity-75 d-none justify-content-center align-items-start pt-5';
      overlay.style.zIndex = '1080';
      overlay.setAttribute('role', 'dialog');
      overlay.setAttribute('aria-modal', 'true');
      overlay.setAttribute('aria-label', 'Command Palette and Global Search');
      overlay.innerHTML = `
        <div class="card shadow-lg w-100 mx-3 border-0 rounded-4 overflow-hidden" style="max-width: 640px;" role="document">
          <div class="card-header bg-white d-flex align-items-center gap-2 py-3 px-3 border-bottom">
            <i class="fa-solid fa-magnifying-glass text-secondary"></i>
            <input type="text" id="commandPaletteInput" class="form-control border-0 shadow-none" placeholder="Type a command, app, or guide... (e.g. Docker, SFTP, Postgres, UFW)" autocomplete="off" spellcheck="false">
            <kbd class="badge text-bg-light border text-secondary command-esc-badge" id="commandEscBadge" title="Press Escape to close" style="cursor:pointer;">ESC</kbd>
            <button type="button" class="btn-close" id="commandPaletteClose" aria-label="Close search"></button>
          </div>
          <div class="list-group list-group-flush overflow-auto" id="commandPaletteResults" style="max-height: 380px;"></div>
          <div class="card-footer bg-light d-flex justify-content-between small text-secondary py-2 px-3">
            <span><kbd class="text-bg-secondary">&uarr;</kbd> <kbd class="text-bg-secondary">&darr;</kbd> Navigate</span>
            <span><kbd class="text-bg-secondary">&crarr;</kbd> Open</span>
            <span><kbd class="text-bg-secondary">ESC</kbd> Close</span>
          </div>
        </div>
      `;
      document.body.appendChild(overlay);
    }

    input = document.getElementById('commandPaletteInput');
    resultsContainer = document.getElementById('commandPaletteResults');

    // Attach close button listeners
    const closeBtns = overlay.querySelectorAll('#commandPaletteClose, .command-esc-badge');
    closeBtns.forEach(btn => {
      if (!btn.dataset.closeBound) {
        btn.dataset.closeBound = 'true';
        btn.addEventListener('click', (e) => {
          e.preventDefault();
          e.stopPropagation();
          closePalette();
        });
      }
    });

    if (!overlay.dataset.overlayBound) {
      overlay.dataset.overlayBound = 'true';
      overlay.addEventListener('click', (e) => {
        if (e.target === overlay) {
          closePalette();
        }
      });
    }

    if (input && !input.dataset.inputBound) {
      input.dataset.inputBound = 'true';
      input.addEventListener('input', (e) => {
        renderResults(e.target.value);
      });
    }
  }

  // Ensure modal DOM elements exist and listeners are attached
  ensurePaletteModal();

  function openPalette() {
    ensurePaletteModal();
    if (!overlay) return;
    overlay.classList.remove('d-none');
    overlay.classList.add('d-flex');
    overlay.style.display = 'flex';
    document.body.style.overflow = 'hidden';
    if (input) {
      input.value = '';
      setTimeout(() => input.focus(), 60);
    }
    renderResults('');
  }

  function closePalette() {
    if (overlay) {
      overlay.classList.add('d-none');
      overlay.classList.remove('d-flex');
      overlay.style.display = 'none';
      document.body.style.overflow = '';
    }
  }

  function renderResults(query) {
    ensurePaletteModal();
    if (!resultsContainer) return;
    const q = (query || '').toLowerCase().trim();
    if (!q) {
      currentResults = searchIndex.slice(0, 8);
    } else {
      currentResults = searchIndex.filter(item => 
        item.title.toLowerCase().includes(q) ||
        item.desc.toLowerCase().includes(q) ||
        item.tag.toLowerCase().includes(q)
      ).slice(0, 10);
    }

    selectedIndex = 0;
    if (currentResults.length === 0) {
      resultsContainer.innerHTML = `<div class="p-4 text-center text-secondary small">No results found for "<strong>${query}</strong>".<br><span class="text-muted mt-1 d-inline-block">Try searching for <em>Docker</em>, <em>SFTP</em>, <em>Database</em>, <em>Terminal</em>, or <em>Windows</em>.</span></div>`;
      return;
    }

    resultsContainer.innerHTML = currentResults.map((item, idx) => `
      <a href="${item.url}" class="list-group-item list-group-item-action d-flex justify-content-between align-items-center py-2 px-3 command-item ${idx === 0 ? 'active' : ''}" data-idx="${idx}">
        <div class="d-flex align-items-center gap-3 overflow-hidden">
          <span class="fs-5">${item.icon}</span>
          <div class="overflow-hidden">
            <div class="fw-semibold text-truncate">${item.title}</div>
            <div class="small opacity-75 text-truncate">${item.desc}</div>
          </div>
        </div>
        <span class="badge rounded-pill ${idx === 0 ? 'text-bg-light text-primary' : 'text-bg-secondary'} ms-2">${item.tag}</span>
      </a>
    `).join('');
  }

  function updateSelection() {
    if (!resultsContainer) return;
    const items = resultsContainer.querySelectorAll('.command-item');
    items.forEach((item, idx) => {
      item.classList.toggle('active', idx === selectedIndex);
      if (idx === selectedIndex) {
        item.scrollIntoView({ block: 'nearest' });
      }
    });
  }

  // Trigger from header search button
  if (triggerBtn) {
    triggerBtn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      openPalette();
    });
  }

  // Global Keyboard Navigation
  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (overlay && overlay.style.display === 'flex') {
        closePalette();
      } else {
        openPalette();
      }
    } else if (e.key === 'Escape' && overlay && overlay.style.display === 'flex') {
      e.preventDefault();
      closePalette();
    } else if (overlay && overlay.style.display === 'flex') {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        if (currentResults.length > 0) {
          selectedIndex = (selectedIndex + 1) % currentResults.length;
          updateSelection();
        }
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        if (currentResults.length > 0) {
          selectedIndex = (selectedIndex - 1 + currentResults.length) % currentResults.length;
          updateSelection();
        }
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (currentResults[selectedIndex]) {
          window.location.href = currentResults[selectedIndex].url;
        }
      }
    }
  });
}

/**
 * Fetch and update real-time GitHub Star counter
 */
function initGitHubStars() {
  const starCounters = document.querySelectorAll('#navGhStars, .gh-counter');
  if (!starCounters.length) return;

  fetch('https://api.github.com/repos/sshdesktop/sshdesktop')
    .then(res => {
      if (!res.ok) throw new Error('Network response not ok');
      return res.json();
    })
    .then(data => {
      if (typeof data.stargazers_count === 'number') {
        const count = data.stargazers_count;
        const display = count >= 1000 ? (count / 1000).toFixed(1).replace(/\.0$/, '') + 'k' : String(count);
        starCounters.forEach(el => {
          el.textContent = display;
        });
      }
    })
    .catch(() => {
      // Graceful fallback to static value in HTML
    });
}

/**
 * Back to Top Smooth Scroll and Floating Trigger
 */
function initBackToTop() {
  const inlineBtn = document.getElementById('backToTopBtn');
  
  // Create floating button if not in DOM
  let floatBtn = document.getElementById('floatingBackToTop');
  if (!floatBtn) {
    floatBtn = document.createElement('button');
    floatBtn.id = 'floatingBackToTop';
    floatBtn.className = 'btn btn-primary rounded-circle shadow position-fixed bottom-0 end-0 m-4 d-none d-flex align-items-center justify-content-center';
    floatBtn.style.width = '44px';
    floatBtn.style.height = '44px';
    floatBtn.style.zIndex = '1050';
    floatBtn.setAttribute('aria-label', 'Scroll to top of page');
    floatBtn.title = 'Back to top';
    floatBtn.innerHTML = '<i class="fa-solid fa-arrow-up"></i>';
    document.body.appendChild(floatBtn);
  }

  function scrollToTop() {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  }

  if (inlineBtn) inlineBtn.addEventListener('click', scrollToTop);
  if (floatBtn) floatBtn.addEventListener('click', scrollToTop);

  let scrollTimeout;
  window.addEventListener('scroll', () => {
    if (!scrollTimeout) {
      scrollTimeout = setTimeout(() => {
        if (window.scrollY > 400) {
          floatBtn.classList.remove('d-none');
        } else {
          floatBtn.classList.add('d-none');
        }
        scrollTimeout = null;
      }, 50);
    }
  }, { passive: true });
}






/**
 * macOS Sonoma Native Interactive Desktop Shell
 */
/**
 * 25-App macOS Sonoma Screenshot Slider & Floating Dock Controller
 * Features:
 * - 25 integrated server apps dataset with real screenshots
 * - 10-second automatic carousel rotation with visual progress track
 * - Click & hold to freeze/stop moving (mousedown, touchstart)
 * - Click any dock icon to immediately view that app's screenshot
 * - Full manual navigation (prev, next, play/pause toggle)
 */

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initCommandPalette);
} else {
  initCommandPalette();
}
