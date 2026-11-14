/**
 * AVINASH REDDY — PORTFOLIO INTERACTIONS & SCRIPT ENGINE
 * Full fidelity Figma style micro-interactions, floating dock physics,
 * interactive widgets (Ananta Clock & Circular Queue Visualizer), and modals.
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Initialize Lucide Icons
  if (window.lucide) {
    window.lucide.createIcons();
  }

  // ========================================================
  // 2. Custom Cursor Follower
  // ========================================================
  const cursorDot = document.getElementById('cursorDot');
  const cursorOutline = document.getElementById('cursorOutline');

  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  let outlineX = mouseX;
  let outlineY = mouseY;

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;

    if (cursorDot) {
      cursorDot.style.left = `${mouseX}px`;
      cursorDot.style.top = `${mouseY}px`;
    }
  });

  function animateOutline() {
    outlineX += (mouseX - outlineX) * 0.15;
    outlineY += (mouseY - outlineY) * 0.15;

    if (cursorOutline) {
      cursorOutline.style.left = `${outlineX}px`;
      cursorOutline.style.top = `${outlineY}px`;
    }
    requestAnimationFrame(animateOutline);
  }
  animateOutline();

  // Hover enlargement for links and buttons
  const interactiveEls = document.querySelectorAll('a, button, .project-card, .bento-card');
  interactiveEls.forEach((el) => {
    el.addEventListener('mouseenter', () => {
      if (cursorOutline) {
        cursorOutline.style.transform = 'translate(-50%, -50%) scale(1.6)';
        cursorOutline.style.borderColor = 'rgba(59, 130, 246, 0.6)';
      }
    });
    el.addEventListener('mouseleave', () => {
      if (cursorOutline) {
        cursorOutline.style.transform = 'translate(-50%, -50%) scale(1)';
        cursorOutline.style.borderColor = '';
      }
    });
  });

  // ========================================================
  // 3. Web Audio UI Sound FX Engine (Subtle & Elegant)
  // ========================================================
  let soundEnabled = false;
  let audioCtx = null;
  const soundToggle = document.getElementById('soundToggle');

  function initAudio() {
    if (!audioCtx) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (AudioContext) {
        audioCtx = new AudioContext();
      }
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
  }

  function playUiClick(freq = 600, duration = 0.04) {
    if (!soundEnabled || !audioCtx) return;
    try {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(freq * 0.5, audioCtx.currentTime + duration);

      gain.gain.setValueAtTime(0.04, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);

      osc.connect(gain);
      gain.connect(audioCtx.destination);

      osc.start();
      osc.stop(audioCtx.currentTime + duration);
    } catch (e) {
      // Audio context silenced or unsupported
    }
  }

  if (soundToggle) {
    soundToggle.addEventListener('click', () => {
      soundEnabled = !soundEnabled;
      if (soundEnabled) {
        initAudio();
        soundToggle.classList.add('active');
        soundToggle.innerHTML = '<i data-lucide="volume-2"></i>';
        showToast('Sound feedback enabled');
        playUiClick(800, 0.08);
      } else {
        soundToggle.classList.remove('active');
        soundToggle.innerHTML = '<i data-lucide="volume-x"></i>';
        showToast('Sound feedback muted');
      }
      if (window.lucide) window.lucide.createIcons();
    });
  }

  // Add click sounds to buttons
  document.querySelectorAll('button, .dock-link, .hero-arrow-btn, .blue-circle-cta').forEach((btn) => {
    btn.addEventListener('click', () => {
      playUiClick(700, 0.05);
    });
  });

  // ========================================================
  // 3.5. 3D Portrait Flip Card (animate.jpeg <-> photo.jpeg)
  // ========================================================
  const portraitFlipCard = document.getElementById('portraitFlipCard');
  if (portraitFlipCard) {
    function togglePortraitFlip() {
      portraitFlipCard.classList.toggle('flipped');
      const isFlipped = portraitFlipCard.classList.contains('flipped');
      playUiClick(isFlipped ? 520 : 780, 0.08);
    }

    portraitFlipCard.addEventListener('click', togglePortraitFlip);
    portraitFlipCard.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        togglePortraitFlip();
      }
    });
  }

  // ========================================================
  // 4. Floating Dock Active Navigation & ScrollSpy
  // ========================================================
  const sections = document.querySelectorAll('section[id], header[id]');
  const dockLinks = document.querySelectorAll('.dock-link[href^="#"]');

  function updateDockActiveState() {
    const scrollY = window.pageYOffset;
    let currentId = 'home';

    sections.forEach((section) => {
      const top = section.offsetTop - 200;
      const height = section.offsetHeight;
      if (scrollY >= top && scrollY < top + height) {
        currentId = section.getAttribute('id');
      }
    });

    dockLinks.forEach((link) => {
      const href = link.getAttribute('href').replace('#', '');
      if (href === currentId) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });
  }

  window.addEventListener('scroll', updateDockActiveState, { passive: true });
  updateDockActiveState();

  // macOS Dock Magnification on Hover
  const dockItems = document.querySelectorAll('.dock-item');
  dockItems.forEach((item, index) => {
    item.addEventListener('mouseenter', () => {
      // Scale neighbors slightly
      if (dockItems[index - 1]) {
        dockItems[index - 1].querySelector('.dock-link').style.transform = 'translateY(-2px) scale(1.08)';
      }
      if (dockItems[index + 1]) {
        dockItems[index + 1].querySelector('.dock-link').style.transform = 'translateY(-2px) scale(1.08)';
      }
    });
    item.addEventListener('mouseleave', () => {
      dockItems.forEach((i) => {
        const link = i.querySelector('.dock-link');
        if (!link.matches(':hover')) {
          link.style.transform = '';
        }
      });
    });
  });

  // ========================================================
  // 5. Interactive Ananta Clock Widget (Project 3)
  // ========================================================
  const anantaTime = document.getElementById('anantaTime');
  const clockModeClock = document.getElementById('clockModeClock');
  const clockModeTimer = document.getElementById('clockModeTimer');
  let clockMode = 'realtime'; // 'realtime' or 'timer'
  let timerSecondsLeft = 25 * 60;
  let timerInterval = null;

  function updateRealtimeClock() {
    if (clockMode !== 'realtime' || !anantaTime) return;
    const now = new Date();
    const hrs = String(now.getHours()).padStart(2, '0');
    const mins = String(now.getMinutes()).padStart(2, '0');
    const secs = String(now.getSeconds()).padStart(2, '0');
    anantaTime.textContent = `${hrs}:${mins}:${secs}`;
  }
  setInterval(updateRealtimeClock, 1000);
  updateRealtimeClock();

  if (clockModeClock && clockModeTimer) {
    clockModeClock.addEventListener('click', () => {
      clockMode = 'realtime';
      clockModeClock.classList.add('active');
      clockModeTimer.classList.remove('active');
      clearInterval(timerInterval);
      updateRealtimeClock();
    });

    clockModeTimer.addEventListener('click', () => {
      clockMode = 'timer';
      clockModeTimer.classList.add('active');
      clockModeClock.classList.remove('active');
      timerSecondsLeft = 25 * 60;
      updateTimerDisplay();
      clearInterval(timerInterval);
      timerInterval = setInterval(() => {
        if (timerSecondsLeft > 0) {
          timerSecondsLeft--;
          updateTimerDisplay();
        } else {
          clearInterval(timerInterval);
          showToast('Ananta Focus Timer Completed!');
        }
      }, 1000);
    });
  }

  function updateTimerDisplay() {
    if (!anantaTime) return;
    const m = String(Math.floor(timerSecondsLeft / 60)).padStart(2, '0');
    const s = String(timerSecondsLeft % 60).padStart(2, '0');
    anantaTime.textContent = `${m}:${s}`;
  }

  // ========================================================
  // 6. Interactive Circular Queue Visualizer (Project 4)
  // ========================================================
  const queueSlots = document.querySelectorAll('#queueSlots .slot');
  const btnEnqueue = document.getElementById('btnEnqueue');
  const btnDequeue = document.getElementById('btnDequeue');
  const btnResetQueue = document.getElementById('btnResetQueue');

  const QUEUE_SIZE = 5;
  let queueData = [42, 99, 17, null, null];
  let head = 0;
  let count = 3;

  function renderQueue() {
    queueSlots.forEach((slot, index) => {
      const val = queueData[index];
      if (val !== null) {
        slot.textContent = val;
        slot.classList.add('occupied');
      } else {
        slot.textContent = '-';
        slot.classList.remove('occupied');
      }
    });
  }

  if (btnEnqueue) {
    btnEnqueue.addEventListener('click', () => {
      if (count >= QUEUE_SIZE) {
        showToast('Queue Overflow! Buffer capacity is full.');
        return;
      }
      const randomVal = Math.floor(Math.random() * 90) + 10;
      const tailIndex = (head + count) % QUEUE_SIZE;
      queueData[tailIndex] = randomVal;
      count++;
      renderQueue();
      playUiClick(900, 0.05);
      showToast(`Enqueued: ${randomVal} at slot [${tailIndex}]`);
    });
  }

  if (btnDequeue) {
    btnDequeue.addEventListener('click', () => {
      if (count <= 0) {
        showToast('Queue Underflow! Buffer is empty.');
        return;
      }
      const removedVal = queueData[head];
      queueData[head] = null;
      head = (head + 1) % QUEUE_SIZE;
      count--;
      renderQueue();
      playUiClick(450, 0.05);
      showToast(`Dequeued: ${removedVal} from buffer`);
    });
  }

  if (btnResetQueue) {
    btnResetQueue.addEventListener('click', () => {
      queueData = [10, 20, 30, null, null];
      head = 0;
      count = 3;
      renderQueue();
      showToast('Queue buffer reset');
    });
  }

  // ========================================================
  // 7. Project Architecture Detail Modal
  // ========================================================
  const projectModal = document.getElementById('projectModal');
  const modalContent = document.getElementById('modalContent');
  const modalCloseBtn = document.getElementById('modalCloseBtn');

  const projectDetails = {
    shopez: {
      title: 'ShopEZ — Full-Stack E-Commerce Platform',
      subtitle: 'Modern React Marketplace, Admin Analytics & UPI Verification',
      tech: ['React 18', 'Node.js', 'Express', 'MongoDB', 'Mongoose', 'REST APIs', 'Admin Dashboard', 'UPI Payments'],
      overview: 'A complete end-to-end full-stack e-commerce marketplace and inventory control system engineered with React and Node.js/Express, providing smooth customer shopping, dynamic banner management, and instant administrative revenue tracking.',
      features: [
        'Complete customer storefront with dynamic category filtering, search indexing, responsive cart state, and order checkout.',
        'Administrative Control Center with live revenue telemetries, total orders, product catalog count, and recent transaction monitoring.',
        'Secure UPI payment verification pipeline with reference transaction hashing and automated order confirmation.',
        'Dynamic homepage promotional banner engine supporting grid image banners and interactive multi-product showcase carousels.',
        'MongoDB Mongoose schemas with relational order items, user authentication, and full CRUD inventory mutation endpoints.'
      ],
      github: 'https://github.com/avinashreddych21/ShopEZ'
    },
    research: {
      title: 'Graph-Conditioned Decision Transformers for Automated Classical Dance Generation',
      subtitle: 'IEEE Format Accepted Research Publication • Lead Author: Chinthalacheruvu Avinash Reddy',
      tech: ['Graph Neural Networks (GATv2)', 'Decision Transformers', 'Contrastive InfoNCE', 'RTMLib DWPose', 'Motion Graphs', 'Forward Kinematics'],
      overview: 'Accepted IEEE research introducing a pioneering graph-conditioned Decision Transformer framework for automatic Indian classical dance (Kuchipudi) choreography generation, resolving movement continuity, spatial-temporal constraints, and joint angle validity over extended sequences.',
      image: 'assets/img/research_framework.png',
      features: [
        'Created the first whole-body Kuchipudi dance dataset from 65 instructional 4K performance videos (24,491 frames) using RTMLib DWPose with 0.9998 pose completeness.',
        'Segmented continuous motion into 2,968 clips and constructed a directed motion graph containing 17,593 transition edges.',
        'Trained Graph Attention Networks (GATv2) with self-supervised InfoNCE contrastive learning to generate dense structural node embeddings.',
        'Conditioned Decision Transformer with graph action masking for structurally and physically constrained dance trajectory generation.',
        'Post-processing with forward kinematics, bone-length preservation, clip boundary blending, and Savitzky-Golay filtering.',
        'Empirically validated with statistical significance (p < 0.01), achieving 100% transition validity (+63.4% over unconstrained baselines), +25.4% transition continuity, +73.1% clip uniqueness, and real-time generation speed of 12.4 ms/clip (>80 FPS).'
      ],
      github: 'https://github.com/avinashreddych21'
    },
    obe: {
      title: 'Course Description Management System',
      subtitle: 'Outcome-Based Education (OBE) Automated Syllabus & Assessment Engine',
      tech: ['C++', 'OOP', 'File Streams', 'Bloom Taxonomy', 'Data Modeling'],
      overview: 'Engineered as an enterprise-grade console application designed to automate curriculum management and syllabus outcome assessment under modern Higher Education OBE guidelines.',
      features: [
        'Class-driven architecture modeling Course Outcomes (CO), Program Outcomes (PO), and Program Specific Outcomes (PSO).',
        'Automated attainment computation mapping Bloom Taxonomy cognitive levels against exam question matrices.',
        'File I/O persistence enabling serialization of syllabus modules, credit distributions, and student evaluation logs.',
        'Zero external runtime dependencies — compiled with pure standard C++17.'
      ],
      github: 'https://github.com/avinashreddych21'
    },
    srms: {
      title: 'Student Record Management System',
      subtitle: 'Relational Grade Analysis & Query Engine',
      tech: ['C++', 'Relational DBMS Logic', 'Record Mutation', 'GPA Algorithms'],
      overview: 'Engineered for high-throughput student grade tracking, academic standing determination, and relational constraint validation.',
      features: [
        'Relational integrity validation preventing duplicate registration IDs and grade mutation anomalies.',
        'Binary search and indexed record retrieval minimizing lookup time complexity to O(log N).',
        'Automated GPA and Cumulative CGPA computation conforming to university credit weighting rules.',
        'Data backup and export protocols to standard tabular formats.'
      ],
      github: 'https://github.com/avinashreddych21'
    },
    ananta: {
      title: 'Ananta — The Precision Clock',
      subtitle: 'Modular Digital Chronometer & Focus Interface',
      tech: ['JavaScript ES6+', 'HTML5', 'CSS3 Transitions', 'requestAnimationFrame'],
      overview: 'A sleek, minimalist digital chronometer and time management tool engineered with high-precision JavaScript clock loops, millisecond-accurate stopwatch routines, and Pomodoro focus sprints.',
      features: [
        'Silky smooth UI synchronized with high-frequency animation frames.',
        'Dual-mode interface supporting standard realtime clock, 25-minute Pomodoro timers, and customizable alarms.',
        'Responsive dark-mode aesthetic with neon atmospheric ambient lighting.',
        'Zero-dependency standalone client-side architecture.'
      ],
      github: 'https://github.com/avinashreddych21/Ananta---The-Clock'
    },
    queue: {
      title: 'Circular Queue Memory Simulator',
      subtitle: 'Low-Level Buffer Allocation & Pointer Arithmetic',
      tech: ['C', 'Memory Allocation', 'Pointer Arithmetic', 'Modulo Rings', 'FIFO Logic'],
      overview: 'A low-level systems engineering project exploring deterministic buffer allocation, ring buffer mechanics, and pointer manipulation in C.',
      features: [
        'Demonstrates contiguous memory allocation without shifting overhead on FIFO deallocations.',
        'Circular index arithmetic utilizing modulo operators: (tail + 1) % capacity.',
        'Robust edge-case detection handling full buffer and empty buffer conditions.',
        'Valgrind-tested memory hygiene verifying zero buffer overflows or memory leaks.'
      ],
      github: 'https://github.com/avinashreddych21'
    }
  };

  window.openProjectModal = function (projectId) {
    const data = projectDetails[projectId];
    if (!data || !projectModal || !modalContent) return;

    modalContent.innerHTML = `
      <div style="margin-bottom: 20px;">
        <span style="font-family: var(--font-mono); font-size: 0.8rem; font-weight: 700; color: var(--accent-blue); text-transform: uppercase;">Architecture &amp; Publication Deep-Dive</span>
        <h2 style="font-size: 1.8rem; font-weight: 800; letter-spacing: -0.02em; margin-top: 6px; color: var(--text-primary);">${data.title}</h2>
        <p style="font-size: 0.95rem; color: var(--text-secondary); margin-top: 4px;">${data.subtitle}</p>
      </div>

      <div style="display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 24px;">
        ${data.tech.map((t) => `<span class="tag" style="background: var(--bg-card-light); padding: 5px 12px; font-weight: 600;">${t}</span>`).join('')}
      </div>

      ${data.image ? `
        <div style="margin-bottom: 24px; border-radius: var(--radius-md); overflow: hidden; border: 1px solid var(--border-light); background: #FFF; padding: 12px; text-align: center;">
          <img src="${data.image}" alt="Architecture Diagram" style="max-width: 100%; height: auto; border-radius: var(--radius-sm);" />
          <p style="font-family: var(--font-mono); font-size: 0.75rem; color: var(--text-muted); margin-top: 8px;">Figure: End-to-End Deep Learning Architecture Pipeline</p>
        </div>
      ` : ''}

      <p style="font-size: 1rem; line-height: 1.7; color: var(--text-secondary); margin-bottom: 24px;">
        ${data.overview}
      </p>

      <h4 style="font-size: 1.05rem; font-weight: 700; margin-bottom: 12px; color: var(--text-primary);">Key Architectural Highlights:</h4>
      <ul style="list-style: none; display: flex; flex-direction: column; gap: 10px; margin-bottom: 32px;">
        ${data.features.map((f) => `
          <li style="display: flex; align-items: flex-start; gap: 10px; font-size: 0.92rem; color: var(--text-secondary); line-height: 1.6;">
            <span style="color: var(--accent-emerald); font-weight: 800; font-size: 1.1rem; line-height: 1;">&bull;</span>
            <span>${f}</span>
          </li>
        `).join('')}
      </ul>

      <div style="display: flex; align-items: center; justify-content: flex-end; gap: 12px; border-top: 1px solid var(--border-light); padding-top: 20px;">
        <a href="${data.github}" target="_blank" rel="noopener noreferrer" style="display: inline-flex; align-items: center; gap: 8px; background: var(--text-primary); color: #FFF; padding: 10px 22px; border-radius: var(--radius-full); font-weight: 700; font-size: 0.9rem;">
          <span>Open GitHub Repo</span>
          <i data-lucide="external-link" style="width: 16px; height: 16px;"></i>
        </a>
      </div>
    `;

    projectModal.classList.add('open');
    if (window.lucide) window.lucide.createIcons();
    playUiClick(800, 0.05);
  };

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener('click', () => {
      projectModal.classList.remove('open');
    });
  }

  if (projectModal) {
    projectModal.addEventListener('click', (e) => {
      if (e.target === projectModal) {
        projectModal.classList.remove('open');
      }
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && projectModal && projectModal.classList.contains('open')) {
      projectModal.classList.remove('open');
    }
  });

  // ========================================================
  // 8. One-Click Copy Email & Toast Notification
  // ========================================================
  const emailCopyTrigger = document.getElementById('emailCopyTrigger');
  const toastCard = document.getElementById('toastCard');
  const toastMessage = document.getElementById('toastMessage');
  let toastTimeout = null;

  function showToast(msg) {
    if (!toastCard || !toastMessage) return;
    toastMessage.textContent = msg;
    toastCard.classList.add('show');
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      toastCard.classList.remove('show');
    }, 3200);
  }

  if (emailCopyTrigger) {
    emailCopyTrigger.addEventListener('click', (e) => {
      e.preventDefault();
      const email = 'avinash_chinthalacheruvu@srmap.edu.in';
      navigator.clipboard.writeText(email).then(() => {
        showToast('Email address copied to clipboard!');
        playUiClick(950, 0.08);
      }).catch(() => {
        window.location.href = `mailto:${email}`;
      });
    });
  }
});
