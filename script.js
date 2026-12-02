document.addEventListener("DOMContentLoaded", () => {
  const preloader = document.getElementById("preloader");
  const loaderProgress = document.getElementById("loaderProgress");
  let loadVal = 0;
  const loadTimer = setInterval(() => {
    loadVal += Math.floor(Math.random() * 24) + 12;
    if (loadVal >= 100) {
      loadVal = 100;
      loaderProgress.style.width = "100%";
      clearInterval(loadTimer);
      setTimeout(() => {
        preloader.classList.add("hidden");
        triggerCounters();
      }, 350);
    } else {
      loaderProgress.style.width = loadVal + "%";
    }
  }, 110);

  const toastContainer = document.getElementById("toastContainer");
  function showToast(message) {
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.innerHTML = `<i class="fa-solid fa-circle-check"></i><span>${message}</span>`;
    toastContainer.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transform = "translateX(30px)";
      setTimeout(() => toast.remove(), 350);
    }, 3400);
  }

  const cursorGlow = document.getElementById("cursorGlow");
  window.addEventListener("mousemove", (e) => {
    cursorGlow.style.left = e.clientX + "px";
    cursorGlow.style.top = e.clientY + "px";
  });

  const canvas = document.getElementById("particleCanvas");
  const ctx = canvas.getContext("2d");
  let particles = [];

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resizeCanvas();
  window.addEventListener("resize", resizeCanvas);

  class Particle {
    constructor() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      this.vx = (Math.random() - 0.5) * 0.55;
      this.vy = (Math.random() - 0.5) * 0.55;
      this.size = Math.random() * 2 + 1;
    }
    update() {
      this.x += this.vx;
      this.y += this.vy;
      if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
      if (this.y < 0 || this.y > canvas.height) this.vy *= -1;
    }
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(0, 245, 212, 0.45)";
      ctx.fill();
    }
  }

  for (let i = 0; i < 55; i++) {
    particles.push(new Particle());
  }

  function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (let i = 0; i < particles.length; i++) {
      particles[i].update();
      particles[i].draw();
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.hypot(dx, dy);
        if (dist < 130) {
          ctx.beginPath();
          ctx.strokeStyle = `rgba(139, 92, 246, ${0.18 * (1 - dist / 130)})`;
          ctx.lineWidth = 1;
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(animateParticles);
  }
  animateParticles();

  const navbar = document.getElementById("navbar");
  const navItems = document.querySelectorAll(".nav-item");
  const sections = document.querySelectorAll("main section[id]");

  window.addEventListener("scroll", () => {
    if (window.scrollY > 40) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }

    let currentId = "hero";
    sections.forEach((sec) => {
      const top = sec.offsetTop - 160;
      if (window.scrollY >= top) {
        currentId = sec.getAttribute("id");
      }
    });

    navItems.forEach((link) => {
      link.classList.remove("active");
      if (link.getAttribute("href") === `#${currentId}`) {
        link.classList.add("active");
      }
    });
  });

  const hamburgerBtn = document.getElementById("hamburgerBtn");
  const navLinks = document.getElementById("navLinks");
  hamburgerBtn.addEventListener("click", () => {
    navLinks.classList.toggle("mobile-open");
  });

  navItems.forEach((item) => {
    item.addEventListener("click", () => navLinks.classList.remove("mobile-open"));
  });

  const themeToggle = document.getElementById("themeToggle");
  themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("theme-solar");
    const isSolar = document.body.classList.contains("theme-solar");
    showToast(isSolar ? "Solar Neon rang rejimi yoqildi!" : "Cyber Cyan rang rejimi yoqildi!");
  });

  function triggerCounters() {
    document.querySelectorAll(".counter").forEach((counter) => {
      const target = +counter.getAttribute("data-target");
      let count = 0;
      const step = Math.ceil(target / 65);
      const timer = setInterval(() => {
        count += step;
        if (count >= target) {
          counter.textContent = target.toLocaleString() + (target === 98 ? "%" : "+");
          clearInterval(timer);
        } else {
          counter.textContent = count.toLocaleString();
        }
      }, 24);
    });
  }

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
        }
      });
    },
    { threshold: 0.14 }
  );

  document.querySelectorAll(".reveal-up, .reveal-left, .reveal-right").forEach((el) => {
    revealObserver.observe(el);
  });

  document.querySelectorAll(".tilt-card").forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const rotateX = ((y / rect.height) - 0.5) * -8;
      const rotateY = ((x / rect.width) - 0.5) * 8;
      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
    });

    card.addEventListener("mouseleave", () => {
      card.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0)";
    });
  });

  const filterBtns = document.querySelectorAll(".filter-btn");
  const courseCards = document.querySelectorAll(".course-card");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const filter = btn.getAttribute("data-filter");

      courseCards.forEach((card) => {
        const cat = card.getAttribute("data-category");
        if (filter === "all" || cat === filter) {
          card.classList.remove("hide-card");
          card.style.animation = "fadeInCard 0.45s ease forwards";
        } else {
          card.classList.add("hide-card");
        }
      });
    });
  });

  const lessonItems = document.querySelectorAll(".lesson-item");
  const lessonBannerImg = document.getElementById("lessonBannerImg");
  const activeLessonModule = document.getElementById("activeLessonModule");
  const activeLessonTitle = document.getElementById("activeLessonTitle");
  const activeLessonDesc = document.getElementById("activeLessonDesc");
  const videoProgressFill = document.getElementById("videoProgressFill");
  const studioPlayBtn = document.getElementById("studioPlayBtn");
  const markLessonDoneBtn = document.getElementById("markLessonDoneBtn");
  const lessonCounterText = document.getElementById("lessonCounterText");

  function updateLessonCount() {
    const total = lessonItems.length;
    const completed = document.querySelectorAll(".lesson-item.completed").length;
    lessonCounterText.textContent = `${completed} / ${total} yakunlandi`;
  }

  lessonItems.forEach((item) => {
    item.addEventListener("click", () => {
      lessonItems.forEach((i) => i.classList.remove("active"));
      item.classList.add("active");

      activeLessonModule.textContent = item.getAttribute("data-module");
      activeLessonTitle.textContent = item.getAttribute("data-title");
      activeLessonDesc.textContent = item.getAttribute("data-desc");
      lessonBannerImg.src = item.getAttribute("data-img");
      videoProgressFill.style.width = item.classList.contains("completed") ? "100%" : "25%";
    });
  });

  let isPlaying = false;
  studioPlayBtn.addEventListener("click", () => {
    isPlaying = !isPlaying;
    studioPlayBtn.innerHTML = isPlaying
      ? '<i class="fa-solid fa-pause"></i>'
      : '<i class="fa-solid fa-play"></i>';
    videoProgressFill.style.width = isPlaying ? "78%" : "35%";
    showToast(isPlaying ? "Dars videosi ijro etilmoqda..." : "Video pauza qilindi");
  });

  markLessonDoneBtn.addEventListener("click", () => {
    const currentLesson = document.querySelector(".lesson-item.active");
    if (currentLesson && !currentLesson.classList.contains("completed")) {
      currentLesson.classList.add("completed");
      currentLesson.querySelector(".lesson-status").innerHTML = '<i class="fa-solid fa-check"></i>';
      videoProgressFill.style.width = "100%";
      updateLessonCount();
      boostStudentProgress(4);
      showToast("Tabriklaymiz! Dars yakunlandi va +150 XP qo'shildi.");
    } else {
      showToast("Bu dars allaqachon yakunlangan!");
    }
  });

  let overallPercent = 78;
  let xpPoints = 4850;
  let projectsDone = 11;

  const overallPercentText = document.getElementById("overallPercentText");
  const overallProgressCircle = document.getElementById("overallProgressCircle");
  const xpPointsText = document.getElementById("xpPointsText");
  const projectsDoneText = document.getElementById("projectsDoneText");
  const certStatusText = document.getElementById("certStatusText");
  const finalTrophyBadge = document.getElementById("finalTrophyBadge");
  const boostProgressBtn = document.getElementById("boostProgressBtn");

  function boostStudentProgress(amount = 5) {
    overallPercent = Math.min(100, overallPercent + amount);
    xpPoints += amount * 40;
    if (projectsDone < 14 && overallPercent >= 85) {
      projectsDone = Math.min(14, projectsDone + 1);
    }

    overallPercentText.textContent = overallPercent + "%";
    const offset = 314 - (314 * overallPercent) / 100;
    overallProgressCircle.style.strokeDashoffset = offset;

    xpPointsText.textContent = xpPoints.toLocaleString() + " XP";
    projectsDoneText.textContent = `${projectsDone} / 14`;

    const skills = [
      { bar: "skill1Bar", val: "skill1Val", base: 92 },
      { bar: "skill2Bar", val: "skill2Val", base: 81 },
      { bar: "skill3Bar", val: "skill3Val", base: 74 },
      { bar: "skill4Bar", val: "skill4Val", base: 65 }
    ];

    skills.forEach((s) => {
      const barEl = document.getElementById(s.bar);
      const valEl = document.getElementById(s.val);
      const nextVal = Math.min(100, parseInt(valEl.textContent) + amount);
      barEl.style.width = nextVal + "%";
      valEl.textContent = nextVal + "%";
    });

    if (overallPercent === 100) {
      certStatusText.textContent = "Sertifikat Tayyor!";
      finalTrophyBadge.classList.remove("locked");
      finalTrophyBadge.classList.add("unlocked");
      showToast("Ajoyib! Siz 100% natija bilan bitiruvchi sertifikatini ochdingiz!");
    }
  }

  boostProgressBtn.addEventListener("click", () => {
    if (overallPercent < 100) {
      boostStudentProgress(5);
      showToast("Amaliy vazifa qabul qilindi! Progress +5% oshdi.");
    } else {
      showToast("Siz maksimal 100% natijaga erishdingiz!");
    }
  });

  // Modal Controls
  const enrollModal = document.getElementById("enrollModal");
  const openModalBtn = document.getElementById("openModalBtn");
  const ctaJoinBtn = document.getElementById("ctaJoinBtn");
  const heroPreviewBtn = document.getElementById("heroPreviewBtn");
  const closeModalBtn = document.getElementById("closeModalBtn");
  const modalHeading = document.getElementById("modalHeading");
  const enrollForm = document.getElementById("enrollForm");

  function openModal(title = "Bepul Sinov Darsiga Yozilish") {
    modalHeading.textContent = title;
    enrollModal.classList.add("open");
  }

  openModalBtn.addEventListener("click", () => openModal("Bepul Sinov Darsiga Yozilish"));
  ctaJoinBtn.addEventListener("click", () => openModal("7 Kunlik Bepul Kirish"));
  heroPreviewBtn.addEventListener("click", () => {
    document.getElementById("lessons").scrollIntoView({ behavior: "smooth" });
    showToast("Interaktiv dars studiyasiga xush kelibsiz!");
  });

  document.querySelectorAll(".btn-enroll").forEach((btn) => {
    btn.addEventListener("click", () => {
      const courseName = btn.getAttribute("data-course");
      openModal(courseName);
    });
  });

  closeModalBtn.addEventListener("click", () => enrollModal.classList.remove("open"));
  enrollModal.addEventListener("click", (e) => {
    if (e.target === enrollModal) enrollModal.classList.remove("open");
  });

  enrollForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("studentNameInput").value;
    enrollModal.classList.remove("open");
    enrollForm.reset();
    showToast(`Rahmat, ${name}! Kirish havolasi yuborildi.`);
  });

  const newsletterForm = document.getElementById("newsletterForm");
  newsletterForm.addEventListener("submit", (e) => {
    e.preventDefault();
    newsletterForm.reset();
    showToast("Obuna muvaffaqiyatli tasdiqlandi!");
  });
});
