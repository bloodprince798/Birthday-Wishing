// Elegant Birthday Wishes Website - Main Application
document.addEventListener('DOMContentLoaded', function() {
    // ===== DOM ELEMENTS =====
    const elements = {
        // Screens
        nameInputScreen: document.getElementById('nameInputScreen'),
        birthdayScreen: document.getElementById('birthdayScreen'),
        
        // Inputs
        nameInput: document.getElementById('nameInput'),
        nameError: document.getElementById('nameError'),
        
        // Buttons
        submitBtn: document.getElementById('submitBtn'),
        cancelBtn: document.getElementById('cancelBtn'),
        cutCakeBtn: document.getElementById('cutCakeBtn'),
        restartBtn: document.getElementById('restartBtn'),
        soundToggle: document.getElementById('soundToggle'),
        
        // Display Elements
        displayName: document.getElementById('displayName'),
        typewriterText: document.getElementById('typewriterText'),
        
        // Containers
        balloonsContainer: document.querySelector('.balloons-container'),
        cake: document.getElementById('birthdayCake'),
        candles: document.querySelectorAll('.candle'),
        
        // Audio Elements
        backgroundMusic: document.getElementById('backgroundMusic'),
        cutSound: document.getElementById('cutSound'),
        confettiSound: document.getElementById('confettiSound'),
        
        // State
        isSoundOn: true
    };

    // ===== STATE MANAGEMENT =====
    const state = {
        userName: '',
        isCakeCut: false,
        isTypingComplete: false,
        birthdayWishes: `🎉 Happy Birthday! 🎂💛

Aaj ka din sirf tumhara hai —
wo din jahan qismat bhi tumhare liye soft mood mein hoti hai. 😄

May your special day be filled with:
✨ Khushiyan jo dil ko halka kar dein,
😂 Hansi jo thakaan ka "factory reset" kar de,
❤ Log jo tumhe waqai appreciate karein,
🤲 Aur Rabb ki woh rehmat jo tumhari zindagi ko har mod par aasaan banati jaye.

Allah tumhari zindagi mein:
🌙 Sukoon daale
🌧 Barkat daale
🌟 Kamyabi daale
🙌 Aur har dua ko qabooliyat ke rang mein rang de.

Aaj bohot saari duaen, chocolates, aur thori si shararat bhi mubarak ho. 😄🎉

Happy Birthday — stay blessed, stay happy, stay elegant! ✨💛`
    };

    // ===== INITIALIZATION =====
    function init() {
        // Check if user prefers reduced motion
        const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        
        // Load state from localStorage
        loadState();
        
        // Setup event listeners
        setupEventListeners();
        
        // Set current date in developer info
        updateDeveloperDate();
        
        // Handle URL parameters
        handleURLParameters();
        
        // Initialize audio
        initAudio();
        
        if (prefersReducedMotion) {
            document.body.classList.add('reduced-motion');
        }
    }

    // ===== AUDIO FUNCTIONS =====
    function initAudio() {
        // Set initial volume
        elements.backgroundMusic.volume = 0.3;
        elements.cutSound.volume = 0.5;
        elements.confettiSound.volume = 0.4;
        
        // Mute if sound is off
        if (!elements.isSoundOn) {
            toggleAllAudio(false);
            elements.soundToggle.innerHTML = '<i class="fas fa-volume-mute"></i>';
        }
    }

    function toggleAllAudio(enabled) {
        const audios = [elements.backgroundMusic, elements.cutSound, elements.confettiSound];
        audios.forEach(audio => {
            audio.muted = !enabled;
        });
        elements.isSoundOn = enabled;
    }

    function playBackgroundMusic() {
        if (elements.isSoundOn) {
            elements.backgroundMusic.currentTime = 0;
            elements.backgroundMusic.play().catch(e => {
                console.log("Background music play failed:", e);
            });
        }
    }

    function playCutSound() {
        if (elements.isSoundOn) {
            elements.cutSound.currentTime = 0;
            elements.cutSound.play().catch(e => {
                console.log("Cut sound play failed:", e);
            });
        }
    }

    function playConfettiSound() {
        if (elements.isSoundOn) {
            elements.confettiSound.currentTime = 0;
            elements.confettiSound.play().catch(e => {
                console.log("Confetti sound play failed:", e);
            });
        }
    }

    // ===== EVENT LISTENERS =====
    function setupEventListeners() {
        // Name input submission
        elements.submitBtn.addEventListener('click', handleNameSubmit);
        elements.nameInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') handleNameSubmit();
        });
        elements.nameInput.addEventListener('input', clearNameError);

        // Cancel button
        elements.cancelBtn.addEventListener('click', resetForm);

        // Cut cake button
        elements.cutCakeBtn.addEventListener('click', cutCake);
        elements.cake.addEventListener('click', () => {
            if (window.innerWidth <= 768 && !state.isCakeCut) {
                cutCake();
            }
        });

        // Restart button
        elements.restartBtn.addEventListener('click', restartCelebration);

        // Sound toggle
        elements.soundToggle.addEventListener('click', toggleSound);

        // Share buttons
        document.querySelectorAll('.share-btn').forEach(btn => {
            btn.addEventListener('click', handleShare);
        });

        // Candle interactions
        elements.candles.forEach(candle => {
            candle.addEventListener('mouseenter', enhanceFlame);
            candle.addEventListener('mouseleave', resetFlame);
        });

        // Window resize handling
        window.addEventListener('resize', handleResize);
        
        // Before unload
        window.addEventListener('beforeunload', saveState);
        
        // User interaction for audio
        document.addEventListener('click', () => {
            // Try to play background music on first user interaction
            if (state.userName && !state.isCakeCut) {
                playBackgroundMusic();
            }
        }, { once: true });
    }

    // ===== CORE FUNCTIONS =====
    function handleNameSubmit() {
        const name = elements.nameInput.value.trim();
        
        // Validation
        if (!name) {
            showError('Please enter your beautiful name! ✨');
            shakeElement(elements.nameInput);
            return;
        }
        
        if (name.length < 2) {
            showError('Name should be at least 2 characters long.');
            return;
        }
        
        if (name.length > 50) {
            showError('Name is too long. Please enter a shorter name.');
            return;
        }
        
        // Save name and transition
        state.userName = name;
        elements.displayName.textContent = name;
        
        // Update birthday wishes with name
        updateBirthdayWishes(name);
        
        // Animate transition between screens
        animateScreenTransition();
    }

    function animateScreenTransition() {
        // Fade out current screen
        elements.nameInputScreen.style.opacity = '0';
        elements.nameInputScreen.style.transform = 'scale(0.95)';
        
        setTimeout(() => {
            // Switch screens
            elements.nameInputScreen.classList.remove('active');
            elements.birthdayScreen.classList.add('active');
            
            // Start birthday animations
            startBirthdayAnimations();
            
            // Show success notification
            showNotification(`Welcome, ${state.userName}! Let's celebrate! 🎉`, 'success');
            
            // Play background music
            setTimeout(() => {
                playBackgroundMusic();
            }, 500);
            
            // Save state
            saveState();
        }, 400);
    }

    function startBirthdayAnimations() {
        // Start typewriter effect
        startTypewriter();
        
        // Create initial confetti
        createConfetti(30);
    }

    function cutCake() {
        if (state.isCakeCut) return;
        
        state.isCakeCut = true;
        
        // Extinguish candles
        elements.candles.forEach(candle => {
            candle.setAttribute('data-lit', 'false');
            const flame = candle.querySelector('.flame');
            if (flame) {
                flame.style.opacity = '0';
                flame.style.transform = 'translateX(-50%) scale(0)';
                flame.style.transition = 'all 0.5s ease';
            }
        });
        
        // Cake cutting animation
        elements.cake.style.transform = 'translateX(-50%) rotate(-8deg)';
        elements.cake.style.transition = 'transform 0.6s ease';
        
        // Disable cut button
        elements.cutCakeBtn.disabled = true;
        elements.cutCakeBtn.innerHTML = '<i class="fas fa-check"></i><span>Cake Cut!</span>';
        elements.cutCakeBtn.style.opacity = '0.7';
        
        // Play cut sound
        playCutSound();
        
        // Create massive confetti
        createConfetti(150);
        
        // Play confetti sound after delay
        setTimeout(() => {
            playConfettiSound();
        }, 300);
        
        // Scroll to message
        setTimeout(() => {
            document.querySelector('.birthday-message-container').scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }, 1000);
        
        // Save state
        saveState();
    }

    function startTypewriter() {
        const text = state.birthdayWishes;
        let i = 0;
        const speed = 30; // ms per character
        
        function typeWriter() {
            if (i < text.length) {
                // Add character with proper handling of newlines
                if (text.charAt(i) === '\n') {
                    elements.typewriterText.innerHTML += '<br>';
                } else {
                    elements.typewriterText.innerHTML += text.charAt(i);
                }
                
                i++;
                
                // Scroll to bottom of typewriter container
                const container = elements.typewriterText.parentElement;
                container.scrollTop = container.scrollHeight;
                
                // Schedule next character
                setTimeout(typeWriter, speed);
            } else {
                state.isTypingComplete = true;
                // Add blinking cursor removal
                const cursor = document.querySelector('.cursor');
                if (cursor) {
                    cursor.style.animation = 'none';
                }
            }
        }
        
        // Clear and start typing with delay
        elements.typewriterText.innerHTML = '';
        setTimeout(typeWriter, 500);
    }

    // ===== ANIMATION FUNCTIONS =====
    function createConfetti(count = 50) {
        const confettiCount = Math.min(count, 200); // Limit for performance
        
        for (let i = 0; i < confettiCount; i++) {
            setTimeout(() => {
                confetti({
                    particleCount: 5,
                    angle: Math.random() * 360,
                    spread: 70,
                    origin: { 
                        x: Math.random(),
                        y: Math.random() * 0.5
                    },
                    colors: ['#D4AF37', '#8B5A2B', '#C9A96E', '#D8A48F', '#A8D5BA'],
                    disableForReducedMotion: true
                });
            }, i * 20);
        }
    }

    function toggleSound() {
        elements.isSoundOn = !elements.isSoundOn;
        
        if (elements.isSoundOn) {
            elements.soundToggle.innerHTML = '<i class="fas fa-volume-up"></i>';
            showNotification('Sound turned on 🔊', 'success');
            toggleAllAudio(true);
            
            // Resume background music if needed
            if (state.userName && !state.isCakeCut) {
                playBackgroundMusic();
            }
        } else {
            elements.soundToggle.innerHTML = '<i class="fas fa-volume-mute"></i>';
            showNotification('Sound turned off 🔇', 'info');
            toggleAllAudio(false);
        }
        
        saveState();
    }

    // ===== UI HELPER FUNCTIONS =====
    function showError(message) {
        elements.nameError.textContent = message;
        elements.nameError.style.color = '#D8A48F';
    }

    function clearNameError() {
        elements.nameError.textContent = '';
    }

    function showNotification(message, type = 'info') {
        const container = document.getElementById('notificationContainer');
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.innerHTML = `
            <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
            <span>${message}</span>
        `;
        
        container.appendChild(notification);
        
        // Remove after 3 seconds
        setTimeout(() => {
            notification.style.animation = 'slideOutRight 0.4s ease forwards';
            setTimeout(() => {
                if (notification.parentNode === container) {
                    container.removeChild(notification);
                }
            }, 400);
        }, 3000);
    }

    function shakeElement(element) {
        element.animate([
            { transform: 'translateX(0)' },
            { transform: 'translateX(-8px)' },
            { transform: 'translateX(8px)' },
            { transform: 'translateX(-8px)' },
            { transform: 'translateX(8px)' },
            { transform: 'translateX(0)' }
        ], {
            duration: 400,
            iterations: 1
        });
    }

    function enhanceFlame(event) {
        if (state.isCakeCut) return;
        
        const flame = event.currentTarget.querySelector('.flame');
        if (flame) {
            flame.style.transform = 'translateX(-50%) scale(1.3)';
            flame.style.filter = 'blur(0.5px)';
        }
    }

    function resetFlame(event) {
        if (state.isCakeCut) return;
        
        const flame = event.currentTarget.querySelector('.flame');
        if (flame) {
            flame.style.transform = 'translateX(-50%) scale(1)';
            flame.style.filter = 'blur(1px)';
        }
    }

    // ===== SHARE FUNCTIONALITY =====
    function handleShare(event) {
        const platform = event.currentTarget.dataset.platform;
        const url = window.location.href;
        const text = `🎂 Check out this elegant birthday wish for ${state.userName}! ${url}`;
        
        switch(platform) {
            case 'whatsapp':
                window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank');
                break;
            case 'copy':
                copyToClipboard(url);
                break;
        }
        
        showNotification(`Shared via ${platform}! ✨`, 'success');
    }

    function copyToClipboard(text) {
        navigator.clipboard.writeText(text)
            .then(() => {
                showNotification('Link copied to clipboard! 📋', 'success');
            })
            .catch(() => {
                // Fallback for older browsers
                const textArea = document.createElement('textarea');
                textArea.value = text;
                document.body.appendChild(textArea);
                textArea.select();
                document.execCommand('copy');
                document.body.removeChild(textArea);
                showNotification('Link copied to clipboard! 📋', 'success');
            });
    }

    // ===== STATE MANAGEMENT FUNCTIONS =====
    function saveState() {
        try {
            const stateToSave = {
                userName: state.userName,
                isCakeCut: state.isCakeCut,
                isSoundOn: elements.isSoundOn,
                timestamp: Date.now()
            };
            localStorage.setItem('birthdayWishState', JSON.stringify(stateToSave));
        } catch (error) {
            console.log('Failed to save state:', error);
        }
    }

    function loadState() {
        try {
            const savedState = localStorage.getItem('birthdayWishState');
            if (savedState) {
                const parsedState = JSON.parse(savedState);
                
                // Check if state is not too old (24 hours)
                const isFresh = Date.now() - parsedState.timestamp < 24 * 60 * 60 * 1000;
                
                if (isFresh) {
                    state.userName = parsedState.userName || '';
                    state.isCakeCut = parsedState.isCakeCut || false;
                    elements.isSoundOn = parsedState.isSoundOn !== false;
                    
                    if (state.userName) {
                        elements.nameInput.value = state.userName;
                    }
                    
                    if (!elements.isSoundOn) {
                        elements.soundToggle.innerHTML = '<i class="fas fa-volume-mute"></i>';
                    }
                }
            }
        } catch (error) {
            console.log('Failed to load state:', error);
        }
    }

    // ===== UTILITY FUNCTIONS =====
    function resetForm() {
        elements.nameInput.value = '';
        clearNameError();
        elements.nameInput.focus();
    }

    function restartCelebration() {
        // Clear state
        state.userName = '';
        state.isCakeCut = false;
        state.isTypingComplete = false;
        
        // Reset UI
        elements.nameInput.value = '';
        elements.displayName.textContent = '';
        elements.typewriterText.innerHTML = '';
        const cursor = document.querySelector('.cursor');
        if (cursor) {
            cursor.style.animation = 'blink 1s infinite';
        }
        
        // Reset cake
        elements.cake.style.transform = '';
        elements.candles.forEach(candle => {
            candle.setAttribute('data-lit', 'true');
            const flame = candle.querySelector('.flame');
            if (flame) {
                flame.style.opacity = '1';
                flame.style.transform = 'translateX(-50%) scale(1)';
                flame.style.filter = 'blur(1px)';
            }
        });
        
        // Reset cut button
        elements.cutCakeBtn.disabled = false;
        elements.cutCakeBtn.innerHTML = '<i class="fas fa-utensils"></i><span>Cut the Cake</span>';
        elements.cutCakeBtn.style.opacity = '1';
        
        // Stop background music
        elements.backgroundMusic.pause();
        elements.backgroundMusic.currentTime = 0;
        
        // Switch screens
        elements.birthdayScreen.classList.remove('active');
        elements.nameInputScreen.classList.add('active');
        elements.nameInputScreen.style.opacity = '1';
        elements.nameInputScreen.style.transform = 'scale(1)';
        
        // Clear localStorage
        localStorage.removeItem('birthdayWishState');
        
        // Focus on name input
        setTimeout(() => {
            elements.nameInput.focus();
        }, 100);
    }

    function handleResize() {
        // Adjust layout for mobile/desktop
        const isMobile = window.innerWidth <= 768;
        
        if (isMobile) {
            // Mobile adjustments
            elements.cake.style.cursor = 'pointer';
        } else {
            // Desktop adjustments
            elements.cake.style.cursor = 'default';
        }
    }

    function handleURLParameters() {
        const urlParams = new URLSearchParams(window.location.search);
        const name = urlParams.get('name');
        
        if (name) {
            state.userName = decodeURIComponent(name);
            elements.nameInput.value = state.userName;
            elements.displayName.textContent = state.userName;
            updateBirthdayWishes(state.userName);
            
            // Automatically transition to birthday screen if name is in URL
            setTimeout(() => {
                if (!elements.birthdayScreen.classList.contains('active')) {
                    handleNameSubmit();
                }
            }, 500);
        }
    }

    function updateBirthdayWishes(name) {
        state.birthdayWishes = `🎉 Happy Birthday, ${name}! 🎂💛

Aaj ka din sirf tumhara hai —
wo din jahan qismat bhi tumhare liye soft mood mein hoti hai. 😄

May your special day be filled with:
✨ Khushiyan jo dil ko halka kar dein,
😂 Hansi jo thakaan ka "factory reset" kar de,
❤ Log jo tumhe waqai appreciate karein,
🤲 Aur Rabb ki woh rehmat jo tumhari zindagi ko har mod par aasaan banati jaye.

Allah tumhari zindagi mein:
🌙 Sukoon daale
🌧 Barkat daale
🌟 Kamyabi daale
🙌 Aur har dua ko qabooliyat ke rang mein rang de.

Aaj bohot saari duaen, chocolates, aur thori si shararat bhi mubarak ho. 😄🎉

Happy Birthday — stay blessed, stay happy, stay elegant! ✨💛`;
    }

    function updateDeveloperDate() {
        const date = new Date();
        const options = { 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        };
        const dateString = date.toLocaleDateString('en-US', options);
        
        // Update in developer info if needed
        const devDateElement = document.querySelector('.dev-date');
        if (devDateElement) {
            devDateElement.innerHTML = `<i class="fas fa-calendar-alt"></i>Created on ${dateString}`;
        }
    }

    // ===== INITIALIZE APP =====
    init();
});