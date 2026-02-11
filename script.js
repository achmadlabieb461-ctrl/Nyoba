// ============================================
// WEBSITE KENANGAN ROMANTIS - CINTA DI MASA SMK
// ============================================

// Tunggu hingga DOM sepenuhnya dimuat
document.addEventListener('DOMContentLoaded', function() {
    // ============================================
    // 1. ELEMENT SELECTORS
    // ============================================
    const openingScreen = document.getElementById('opening-screen');
    const mainContent = document.getElementById('main-content');
    const enterBtn = document.getElementById('enter-btn');
    const menuToggle = document.querySelector('.menu-toggle');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-menu a');
    const timelineItems = document.querySelectorAll('.timeline-item');
    const quoteCards = document.querySelectorAll('.quote-card');
    const heartIcon = document.querySelector('.heart-icon i');
    const heartBeat = document.querySelector('.heart-beat');
    
    // ============================================
    // 2. OPENING SCREEN ANIMATION & TRANSITION
    // ============================================
    
    // Animasi teks mengetik untuk opening screen
    function animateTypingText() {
        const typingTexts = document.querySelectorAll('.typing-text p');
        const poemLines = document.querySelectorAll('.poem p');
        
        // Animasikan teks pembuka
        typingTexts.forEach((text, index) => {
            setTimeout(() => {
                text.style.opacity = '1';
                text.style.animation = 'fadeInUp 0.8s ease forwards';
            }, 500 + (index * 1500));
        });
        
        // Animasikan puisi setelah teks pembuka selesai
        setTimeout(() => {
            poemLines.forEach((line, index) => {
                setTimeout(() => {
                    line.style.opacity = '1';
                    line.style.animation = 'fadeInUp 0.8s ease forwards';
                }, index * 300);
            });
        }, 5000);
        
        // Tampilkan tombol setelah semua teks muncul
        setTimeout(() => {
            enterBtn.style.opacity = '1';
            enterBtn.style.animation = 'fadeIn 1s ease forwards';
        }, 6500);
    }
    
    // Jalankan animasi teks saat halaman dimuat
    animateTypingText();
    
    // Tombol "Masuk ke Cerita Kita" - Transisi ke konten utama
    enterBtn.addEventListener('click', function() {
        // Tambah efek klik
        this.style.transform = 'scale(0.95)';
        this.style.backgroundColor = '#ff7eb3';
        
        // Animasikan keluar opening screen
        openingScreen.style.opacity = '0';
        openingScreen.style.transform = 'scale(1.1)';
        
        // Setelah animasi, sembunyikan opening screen dan tampilkan main content
        setTimeout(() => {
            openingScreen.classList.add('hidden');
            mainContent.classList.remove('hidden');
            
            // Animasikan masuk main content
            setTimeout(() => {
                mainContent.style.opacity = '1';
                mainContent.style.transform = 'translateY(0)';
                
                // Trigger scroll animation untuk elemen yang sudah terlihat
                animateOnScroll();
                
                // Update navigasi aktif
                updateActiveNavLink();
                
                // Start floating hearts
                startFloatingHearts();
            }, 100);
        }, 1000);
    });
    
    // Efek hover pada tombol enter
    enterBtn.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-5px) scale(1.05)';
        this.style.boxShadow = '0 15px 30px rgba(106, 90, 205, 0.4)';
    });
    
    enterBtn.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
        this.style.boxShadow = '0 8px 20px rgba(106, 90, 205, 0.4)';
    });
    
    // ============================================
    // 3. MOBILE MENU TOGGLE
    // ============================================
    
    menuToggle.addEventListener('click', function() {
        navMenu.classList.toggle('active');
        this.innerHTML = navMenu.classList.contains('active') 
            ? '<i class="fas fa-times"></i>' 
            : '<i class="fas fa-bars"></i>';
    });
    
    // Tutup mobile menu saat klik link
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navMenu.classList.remove('active');
            menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
        });
    });
    
    // ============================================
    // 4. SMOOTH SCROLL UNTUK NAVIGASI
    // ============================================
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                // Hitung offset dengan memperhitungkan navbar fixed
                const navHeight = document.querySelector('.navbar').offsetHeight;
                const targetPosition = targetElement.offsetTop - navHeight;
                
                // Smooth scroll
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
                
                // Update URL hash tanpa scroll
                history.pushState(null, null, targetId);
            }
        });
    });
    
    // ============================================
    // 5. SCROLL ANIMATIONS
    // ============================================
    
    // Fungsi untuk animasi saat scroll
    function animateOnScroll() {
        // Timeline items animation
        timelineItems.forEach((item, index) => {
            const itemTop = item.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;
            
            if (itemTop < windowHeight - 100) {
                // Delay bertahap untuk efek berurutan
                setTimeout(() => {
                    item.classList.add('visible');
                }, index * 150);
            }
        });
        
        // Quote cards animation
        quoteCards.forEach((card, index) => {
            const cardTop = card.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;
            
            if (cardTop < windowHeight - 100) {
                // Delay bertahap untuk efek berurutan
                setTimeout(() => {
                    card.classList.add('visible');
                }, index * 100);
            }
        });
    }
    
    // ============================================
    // 6. ACTIVE NAV LINK ON SCROLL
    // ============================================
    
    function updateActiveNavLink() {
        const sections = document.querySelectorAll('section[id]');
        const scrollPos = window.pageYOffset || document.documentElement.scrollTop;
        
        sections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - 100;
            const sectionId = section.getAttribute('id');
            
            if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }
    
    // ============================================
    // 7. INTERACTIVE ELEMENTS
    // ============================================
    
    // Interaksi dengan heart icon di opening main
    if (heartIcon) {
        heartIcon.addEventListener('click', function() {
            this.style.transform = 'scale(1.3)';
            this.style.color = '#ff7eb3';
            this.style.transition = 'all 0.3s ease';
            
            setTimeout(() => {
                this.style.transform = 'scale(1)';
                this.style.color = '';
            }, 300);
            
            // Buat efek partikel hati
            createHeartParticles(this.getBoundingClientRect().left + 15, this.getBoundingClientRect().top + 15);
        });
    }
    
    // Animasi heartbeat untuk heart di penutup
    if (heartBeat) {
        setInterval(() => {
            heartBeat.style.transform = 'scale(1.1)';
            heartBeat.style.transition = 'transform 0.3s ease';
            
            setTimeout(() => {
                heartBeat.style.transform = 'scale(1)';
            }, 300);
        }, 2000);
    }
    
    // ============================================
    // 8. FLOATING HEARTS EFFECT
    // ============================================
    
    function createFloatingHeart() {
        const heart = document.createElement('div');
        heart.innerHTML = '<i class="fas fa-heart"></i>';
        heart.classList.add('floating-heart');
        
        // Posisi random
        const startPosition = Math.random() * 100;
        const size = Math.random() * 20 + 10;
        const duration = Math.random() * 4 + 3;
        const delay = Math.random() * 2;
        
        // Styling
        heart.style.position = 'fixed';
        heart.style.left = `${startPosition}vw`;
        heart.style.top = '105vh';
        heart.style.color = getRandomPastelColor();
        heart.style.fontSize = `${size}px`;
        heart.style.opacity = '0.7';
        heart.style.zIndex = '9999';
        heart.style.pointerEvents = 'none';
        heart.style.animation = `floatUp ${duration}s ease-in ${delay}s forwards`;
        
        document.body.appendChild(heart);
        
        // Hapus setelah animasi selesai
        setTimeout(() => {
            if (heart.parentNode) {
                heart.parentNode.removeChild(heart);
            }
        }, (duration + delay) * 1000);
    }
    
    function startFloatingHearts() {
        // Buat 3 hati pertama
        for (let i = 0; i < 3; i++) {
            setTimeout(() => createFloatingHeart(), i * 500);
        }
        
        // Lanjutkan setiap 2-4 detik
        setInterval(() => {
            if (Math.random() > 0.3) { // 70% chance untuk membuat hati baru
                createFloatingHeart();
            }
        }, 2000);
    }
    
    // Fungsi pembantu untuk warna pastel random
    function getRandomPastelColor() {
        const colors = [
            '#ffb6c1', // Light pink
            '#ffd1dc', // Pastel pink
            '#b0e0e6', // Powder blue
            '#afeeee', // Pale turquoise
            '#e0ffff', // Light cyan
            '#f0e68c', // Khaki
            '#dda0dd', // Plum
            '#ffdead', // Navajo white
            '#ff7eb3', // Pink
            '#6a5acd'  // Slate blue
        ];
        return colors[Math.floor(Math.random() * colors.length)];
    }
    
    // Fungsi untuk partikel hati saat klik
    function createHeartParticles(x, y) {
        for (let i = 0; i < 5; i++) {
            const particle = document.createElement('div');
            particle.innerHTML = '<i class="fas fa-heart"></i>';
            particle.style.position = 'fixed';
            particle.style.left = `${x}px`;
            particle.style.top = `${y}px`;
            particle.style.color = getRandomPastelColor();
            particle.style.fontSize = '12px';
            particle.style.opacity = '0.8';
            particle.style.zIndex = '10000';
            particle.style.pointerEvents = 'none';
            particle.style.transition = 'all 0.5s ease';
            
            // Arah random
            const angle = Math.random() * Math.PI * 2;
            const distance = Math.random() * 50 + 30;
            const targetX = Math.cos(angle) * distance;
            const targetY = Math.sin(angle) * distance;
            
            document.body.appendChild(particle);
            
            // Animasikan partikel
            setTimeout(() => {
                particle.style.transform = `translate(${targetX}px, ${targetY}px)`;
                particle.style.opacity = '0';
            }, 10);
            
            // Hapus partikel setelah animasi
            setTimeout(() => {
                if (particle.parentNode) {
                    particle.parentNode.removeChild(particle);
                }
            }, 600);
        }
    }
    
    // ============================================
    // 9. HOVER EFFECTS UNTUK ELEMEN INTERAKTIF
    // ============================================
    
    // Hover effect untuk photo cards
    const photoCards = document.querySelectorAll('.photo-card');
    photoCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            const img = this.querySelector('.gallery-img');
            if (img) {
                img.style.transform = 'scale(1.08)';
            }
        });
        
        card.addEventListener('mouseleave', function() {
            const img = this.querySelector('.gallery-img');
            if (img) {
                img.style.transform = 'scale(1)';
            }
        });
    });
    
    // Hover effect untuk quote cards
    quoteCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            const icon = this.querySelector('.quote-icon i');
            if (icon) {
                icon.style.transform = 'scale(1.2) rotate(5deg)';
                icon.style.color = '#ff7eb3';
            }
        });
        
        card.addEventListener('mouseleave', function() {
            const icon = this.querySelector('.quote-icon i');
            if (icon) {
                icon.style.transform = 'scale(1) rotate(0)';
                icon.style.color = '';
            }
        });
    });
    
    // ============================================
    // 10. INITIALIZATION & EVENT LISTENERS
    // ============================================
    
    // Inisialisasi saat halaman dimuat
    function init() {
        // Animasikan elemen yang sudah terlihat
        animateOnScroll();
        
        // Update active nav link
        updateActiveNavLink();
        
        // Tambah CSS untuk animasi floating hearts
        addFloatingHeartsCSS();
        
        // Set tahun di footer
        setFooterYear();
    }
    
    // Tambah CSS untuk animasi floating hearts
    function addFloatingHeartsCSS() {
        if (!document.getElementById('floating-hearts-css')) {
            const style = document.createElement('style');
            style.id = 'floating-hearts-css';
            style.textContent = `
                @keyframes floatUp {
                    0% {
                        transform: translateY(0) rotate(0deg);
                        opacity: 0.7;
                    }
                    100% {
                        transform: translateY(-100vh) rotate(360deg);
                        opacity: 0;
                    }
                }
                
                @keyframes fadeInUp {
                    from {
                        opacity: 0;
                        transform: translateY(20px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }
                
                @keyframes heartbeat {
                    0% { transform: scale(1); }
                    5% { transform: scale(1.1); }
                    10% { transform: scale(1); }
                    15% { transform: scale(1.1); }
                    20% { transform: scale(1); }
                    100% { transform: scale(1); }
                }
            `;
            document.head.appendChild(style);
        }
    }
    
    // Set tahun di footer
    function setFooterYear() {
        const footerYear = document.querySelector('.footer p');
        if (footerYear) {
            const currentYear = new Date().getFullYear();
            footerYear.innerHTML = footerYear.innerHTML.replace('2023', currentYear);
        }
    }
    
    // Event listeners untuk scroll
    window.addEventListener('scroll', function() {
        animateOnScroll();
        updateActiveNavLink();
    });
    
    // Event listener untuk resize window
    window.addEventListener('resize', function() {
        // Update nav menu jika beralih ke desktop
        if (window.innerWidth > 768) {
            navMenu.classList.remove('active');
            menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
        }
    });
    
    // ============================================
    // 11. LOADING EFFECT UNTUK FOTO
    // ============================================
    
    // Preload gambar untuk smooth transition
    function preloadImages() {
        const images = document.querySelectorAll('img[data-src], .gallery-img');
        images.forEach(img => {
            const src = img.getAttribute('data-src') || img.getAttribute('src');
            if (src) {
                const image = new Image();
                image.src = src;
            }
        });
    }
    
    // Lazy load untuk gambar
    function lazyLoadImages() {
        const images = document.querySelectorAll('img[data-src]');
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.getAttribute('data-src');
                    img.removeAttribute('data-src');
                    observer.unobserve(img);
                }
            });
        }, { rootMargin: '50px' });
        
        images.forEach(img => observer.observe(img));
    }
    
    // ============================================
    // 12. MUSIC BACKGROUND (OPSIONAL)
    // ============================================
    
    // Uncomment kode di bawah jika ingin menambahkan musik latar
    
    /*
    let backgroundMusic = null;
    let isMusicPlaying = false;
    
    function initBackgroundMusic() {
        backgroundMusic = new Audio('music/romantic-music.mp3');
        backgroundMusic.loop = true;
        backgroundMusic.volume = 0.3;
        
        // Tombol untuk toggle music
        const musicToggle = document.createElement('button');
        musicToggle.id = 'music-toggle';
        musicToggle.innerHTML = '<i class="fas fa-music"></i>';
        musicToggle.title = 'Toggle Background Music';
        
        // Styling untuk tombol music
        musicToggle.style.position = 'fixed';
        musicToggle.style.bottom = '20px';
        musicToggle.style.right = '20px';
        musicToggle.style.zIndex = '1000';
        musicToggle.style.background = 'linear-gradient(45deg, #ff7eb3, #6a5acd)';
        musicToggle.style.color = 'white';
        musicToggle.style.border = 'none';
        musicToggle.style.borderRadius = '50%';
        musicToggle.style.width = '50px';
        musicToggle.style.height = '50px';
        musicToggle.style.fontSize = '1.2rem';
        musicToggle.style.cursor = 'pointer';
        musicToggle.style.boxShadow = '0 5px 15px rgba(0,0,0,0.2)';
        
        musicToggle.addEventListener('click', function() {
            if (isMusicPlaying) {
                backgroundMusic.pause();
                this.innerHTML = '<i class="fas fa-music-slash"></i>';
            } else {
                backgroundMusic.play().catch(e => {
                    console.log('Autoplay prevented. User interaction required.');
                    this.innerHTML = '<i class="fas fa-play"></i>';
                });
                this.innerHTML = '<i class="fas fa-music"></i>';
            }
            isMusicPlaying = !isMusicPlaying;
        });
        
        document.body.appendChild(musicToggle);
    }
    */
    
    // ============================================
    // 13. FINAL INITIALIZATION
    // ============================================
    
    // Jalankan inisialisasi
    init();
    preloadImages();
    lazyLoadImages();
    
    // Uncomment jika ingin menambahkan musik
    // initBackgroundMusic();
    
    // Log untuk debugging
    console.log('Website "Cinta di Masa SMK" berhasil dimuat! ❤️');
});

// ============================================
// 14. PAGE VISIBILITY API (UNTUK PERFORMANCE)
// ============================================

// Hentikan animasi ketika tab tidak aktif
document.addEventListener('visibilitychange', function() {
    if (document.hidden) {
        // Tab tidak aktif, kurangi resource
        console.log('Tab tidak aktif - mengurangi animasi');
    } else {
        // Tab aktif kembali
        console.log('Tab aktif - melanjutkan animasi');
    }
});

// ============================================
// 15. LOADING SCREEN (OPSIONAL TAMBAHAN)
// ============================================

// Uncomment jika ingin menambahkan loading screen

/*
window.addEventListener('load', function() {
    const loadingScreen = document.getElementById('loading-screen');
    if (loadingScreen) {
        setTimeout(() => {
            loadingScreen.style.opacity = '0';
            setTimeout(() => {
                loadingScreen.style.display = 'none';
            }, 500);
        }, 1000);
    }
});
*/