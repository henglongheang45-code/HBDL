// Wedding Date - January 25, 2026
const weddingDate = new Date('2026-07-01T00:00:00').getTime();

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    // Generate effects immediately
    generateBokeh();
    generateOrbs();
    generatePetals();
    
    // Start countdown
    updateCountdown();
    setInterval(updateCountdown, 1000);
    
    // Setup video ended listener
    const video = document.getElementById('invitationVideo');
    if (video) {
        video.addEventListener('ended', showInvitation);
    }
});

// Wait for everything to load before hiding loader
window.addEventListener('load', () => {
    // Ensure loader shows for at least 2 seconds for effect
    setTimeout(() => {
        const loader = document.getElementById('loader');
        if (loader) {
            loader.classList.add('hidden');
            
            // Remove from DOM after transition
            setTimeout(() => {
                loader.style.display = 'none';
            }, 600);
        }
    }, 2000);
});

// Generate Bokeh Effects
function generateBokeh() {
    const container = document.getElementById('bokehContainer');
    if (!container) return;
    
    const count = 25;
    
    for (let i = 0; i < count; i++) {
        const bokeh = document.createElement('div');
        bokeh.className = 'bokeh';
        
        const left = Math.random() * 100;
        const delay = Math.random() * 4;
        const duration = Math.random() * 4 + 6;
        const size = Math.random() * 40 + 15;
        
        bokeh.style.left = `${left}%`;
        bokeh.style.animationDelay = `${delay}s`;
        bokeh.style.animationDuration = `${duration}s`;
        bokeh.style.width = `${size}px`;
        bokeh.style.height = `${size}px`;
        
        const colors = [
            'rgba(255,215,0,0.6)',
            'rgba(255,182,193,0.6)',
            'rgba(183,148,246,0.6)',
            'rgba(255,255,255,0.5)'
        ];
        const color = colors[Math.floor(Math.random() * colors.length)];
        bokeh.style.background = `radial-gradient(circle, ${color} 0%, transparent 70%)`;
        
        container.appendChild(bokeh);
    }
}

// Generate Floating Orbs
function generateOrbs() {
    const container = document.getElementById('orbsContainer');
    if (!container) return;
    
    const positions = [
        {top: '15%', left: '10%'},
        {top: '65%', right: '15%'},
        {top: '35%', left: '75%'},
        {top: '80%', left: '25%'},
        {top: '45%', right: '25%'}
    ];
    
    positions.forEach((pos) => {
        const orb = document.createElement('div');
        orb.className = 'orb';
        
        Object.assign(orb.style, {
            top: pos.top,
            left: pos.left,
            right: pos.right,
            animationDuration: `${Math.random() * 5 + 12}s`,
            animationDelay: `${Math.random() * 4}s`,
            width: `${Math.random() * 200 + 200}px`,
            height: `${Math.random() * 200 + 200}px`
        });
        
        container.appendChild(orb);
    });
}

// Generate Falling Petals
function generatePetals() {
    const container = document.getElementById('petalsContainer');
    if (!container) return;
    
    const count = 15;
    
    for (let i = 0; i < count; i++) {
        const petal = document.createElement('div');
        petal.className = 'petal';
        
        const left = Math.random() * 100;
        const delay = Math.random() * 5;
        const duration = Math.random() * 5 + 8;
        const rotation = Math.random() * 360;
        
        petal.style.left = `${left}%`;
        petal.style.animationDelay = `${delay}s`;
        petal.style.animationDuration = `${duration}s`;
        petal.style.setProperty('--rotation', `${rotation}deg`);
        
        const colors = [
            'linear-gradient(135deg, rgba(255,182,193,0.9) 0%, rgba(255,105,180,0.7) 100%)',
            'linear-gradient(135deg, rgba(255,218,185,0.9) 0%, rgba(255,160,122,0.7) 100%)',
            'linear-gradient(135deg, rgba(221,160,221,0.9) 0%, rgba(186,85,211,0.7) 100%)'
        ];
        petal.style.background = colors[Math.floor(Math.random() * colors.length)];
        
        container.appendChild(petal);
    }
}

// Countdown Timer
function updateCountdown() {
    const now = new Date().getTime();
    const distance = weddingDate - now;
    
    const daysEl = document.getElementById('days');
    const hoursEl = document.getElementById('hours');
    const minutesEl = document.getElementById('minutes');
    const secondsEl = document.getElementById('seconds');
    
    if (!daysEl || distance <= 0) return;
    
    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);
    
    daysEl.textContent = String(days).padStart(2, '0');
    hoursEl.textContent = String(hours).padStart(2, '0');
    minutesEl.textContent = String(minutes).padStart(2, '0');
    secondsEl.textContent = String(seconds).padStart(2, '0');
}

// Play Video Then Open Invitation
function playVideoAndOpen() {
    const videoOverlay = document.getElementById('videoOverlay');
    const video = document.getElementById('invitationVideo');
    
    if (!videoOverlay || !video) {
        // If no video, show invitation directly
        showInvitation();
        return;
    }
    
    // Show video overlay
    videoOverlay.style.display = 'flex';
    setTimeout(() => {
        videoOverlay.classList.add('active');
    }, 50);
    
    // Play video
    video.currentTime = 0;
    const playPromise = video.play();
    
    if (playPromise !== undefined) {
        playPromise.catch(() => {
            console.log('Auto-play prevented, showing invitation directly');
            showInvitation();
        });
    }
}

// Skip Video
function skipVideo() {
    const video = document.getElementById('invitationVideo');
    if (video) {
        video.pause();
    }
    showInvitation();
}

// Show Invitation (after video ends or skip)
function showInvitation() {
    const videoOverlay = document.getElementById('videoOverlay');
    const intro = document.getElementById('introSection');
    const content = document.getElementById('invitationContent');
    
    if (videoOverlay) {
        videoOverlay.classList.remove('active');
        
        setTimeout(() => {
            videoOverlay.style.display = 'none';
            const video = document.getElementById('invitationVideo');
            if (video) video.pause();
        }, 500);
    }
    
    if (intro && content) {
        intro.style.opacity = '0';
        intro.style.transition = 'opacity 0.5s';
        
        setTimeout(() => {
            intro.style.display = 'none';
            content.classList.add('active');
            document.body.style.overflow = 'auto';
        }, 500);
    }
}

// Close Invitation
function closeInvitation() {
    const intro = document.getElementById('introSection');
    const content = document.getElementById('invitationContent');
    
    if (content) content.classList.remove('active');
    
    if (intro) {
        setTimeout(() => {
            intro.style.display = 'flex';
            setTimeout(() => {
                intro.style.opacity = '1';
            }, 50);
            document.body.style.overflow = 'hidden';
        }, 300);
    }
}

// Open Map
function openMap() {
    const mapUrl = 'https://maps.app.goo.gl/HGN35df53H9hw6Tq8';
    window.open(mapUrl, '_blank');
}

// Call Phone
function callPhone() {
    window.location.href = 'tel:+85512345678';
}

// Parallax Effect on Mouse Move
document.addEventListener('mousemove', (e) => {
    const mouseX = e.clientX / window.innerWidth - 0.5;
    const mouseY = e.clientY / window.innerHeight - 0.5;
    
    const orbs = document.querySelectorAll('.orb');
    orbs.forEach((orb, index) => {
        const speed = (index + 1) * 10;
        const currentTransform = orb.style.transform || '';
        orb.style.transform = `translate(${mouseX * speed}px, ${mouseY * speed}px)`;
    });
});


// Music Player
// Music Player - Play only on invitation entry
let isPlaying = false;
let hasAutoPlayed = false;

// Auto-play Music when entering invitation - ONLY ONCE
function autoPlayMusic() {
    if (hasAutoPlayed) return; // Already played, don't auto-play again
    
    const bgMusic = document.getElementById('bgMusic');
    const musicBtn = document.getElementById('musicBtn');
    const musicIcon = document.getElementById('musicIcon');
    
    if (!bgMusic) return;
    
    console.log('First time entry - auto-playing music');
    
    bgMusic.currentTime = 0;
    bgMusic.volume = 0.7;
    bgMusic.muted = false;
    
    bgMusic.play().then(() => {
        isPlaying = true;
        hasAutoPlayed = true;
        if (musicIcon) musicIcon.textContent = '❚❚';
        if (musicBtn) musicBtn.classList.add('playing');
        console.log('Auto-play success');
    }).catch((err) => {
        console.log('Auto-play blocked, user must click button');
        isPlaying = false;
        hasAutoPlayed = true; // Mark as attempted so it won't try again
        if (musicIcon) musicIcon.textContent = '▶';
    });
}

// Toggle Play/Stop - Manual control only
function toggleMusic() {
    const bgMusic = document.getElementById('bgMusic');
    const musicBtn = document.getElementById('musicBtn');
    const musicIcon = document.getElementById('musicIcon');
    
    if (!bgMusic) return;
    
    if (isPlaying && !bgMusic.paused) {
        // Pause
        bgMusic.pause();
        isPlaying = false;
        if (musicIcon) musicIcon.textContent = '▶';
        if (musicBtn) musicBtn.classList.remove('playing');
        console.log('Paused');
    } else {
        // Play
        bgMusic.muted = false;
        bgMusic.play().then(() => {
            isPlaying = true;
            if (musicIcon) musicIcon.textContent = '❚❚';
            if (musicBtn) musicBtn.classList.add('playing');
            console.log('Playing');
        }).catch((err) => {
            console.error('Play failed:', err);
        });
    }
}

// Handle ended event for looping
document.addEventListener('DOMContentLoaded', () => {
    const bgMusic = document.getElementById('bgMusic');
    if (bgMusic) {
        bgMusic.addEventListener('ended', () => {
            bgMusic.currentTime = 0;
            bgMusic.play().catch(() => {});
        });
    }
});

// Show Invitation when clicking video overlay
// Show Invitation when clicking video overlay
function showInvitation() {
    const videoOverlay = document.getElementById('videoOverlay');
    const video = document.getElementById('invitationVideo');
    const intro = document.getElementById('introSection');
    const content = document.getElementById('invitationContent');
    
    if (video) video.pause();
    
    if (videoOverlay) {
        videoOverlay.classList.remove('active');
        setTimeout(() => {
            videoOverlay.style.display = 'none';
        }, 500);
    }
    
    if (intro && content) {
        intro.style.opacity = '0';
        intro.style.transition = 'opacity 0.5s';
        
        setTimeout(() => {
            intro.style.display = 'none';
            content.classList.add('active');
            document.body.style.overflow = 'auto';
            
            // Auto-play music ONLY here - when first entering
            autoPlayMusic();
            
        }, 500);
    }
}

// Auto-play Music
function autoPlayMusic() {
    const bgMusic = document.getElementById('bgMusic');
    const musicBtn = document.getElementById('musicBtn');
    const musicIcon = document.getElementById('musicIcon');
    
    if (!bgMusic) return;
    
    // Try to play (muted first to bypass autoplay restrictions)
    bgMusic.volume = 0.5;
    
    bgMusic.play().then(() => {
        // Success - update UI to playing state
        isPlaying = true;
        musicIcon.textContent = '❚❚';
        musicBtn.classList.add('playing');
    }).catch(() => {
        // If autoplay blocked, show play button and try muted
        console.log('Autoplay blocked, trying muted');
        bgMusic.muted = true;
        
        bgMusic.play().then(() => {
            // Playing muted - user can unmute by clicking
            isPlaying = true;
            musicIcon.textContent = '🔇';
            musicBtn.classList.add('playing');
            
            // Show hint to unmute
            showUnmuteHint();
        }).catch(() => {
            // Complete failure - show play button
            isPlaying = false;
            musicIcon.textContent = '▶';
        });
    });
}

// Show unmute hint
function showUnmuteHint() {
    const hint = document.createElement('div');
    hint.id = 'unmuteHint';
    hint.innerHTML = 'ចុចប៊ូតុងដើម្បីបើកសំឡេង 🔊';
    hint.style.cssText = `
        position: fixed;
        top: 80px;
        left: 2rem;
        background: rgba(145, 102, 245, 0.9);
        color: white;
        padding: 0.5rem 1rem;
        border-radius: 20px;
        font-family: 'Battambang', sans-serif;
        font-size: 0.9rem;
        z-index: 102;
        animation: fadeInOut 3s forwards;
    `;
    document.body.appendChild(hint);
    
    setTimeout(() => {
        hint.remove();
    }, 3000);
}

// Update toggleMusic to handle unmute
function toggleMusic() {
    const bgMusic = document.getElementById('bgMusic');
    const musicBtn = document.getElementById('musicBtn');
    const musicIcon = document.getElementById('musicIcon');
    
    if (!bgMusic) return;
    
    if (isPlaying) {
        bgMusic.pause();
        musicIcon.textContent = '▶';
        musicBtn.classList.remove('playing');
        isPlaying = false;
    } else {
        bgMusic.muted = false;
        bgMusic.play().then(() => {
            musicIcon.textContent = '❚❚';
            musicBtn.classList.add('playing');
            isPlaying = true;
        }).catch(() => {
            console.log('Play failed');
        });
    }
}

// ============================================
// GALLERY LIGHTBOX FUNCTIONS - NEW
// ============================================

function openLightbox(element) {
    const lightbox = document.getElementById('galleryLightbox');
    const lightboxImg = document.getElementById('lightboxImage');
    const img = element.querySelector('img');
    
    if (lightbox && lightboxImg && img) {
        lightboxImg.src = img.src;
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

function closeLightbox() {
    const lightbox = document.getElementById('galleryLightbox');
    if (lightbox) {
        lightbox.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
}

// Close lightbox with Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeLightbox();
    }
});
