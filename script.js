// Main Application
document.addEventListener('DOMContentLoaded', function() {
    // DOM Elements
    const elements = {
        screens: {
            nameInput: document.getElementById('nameInputScreen'),
            birthday: document.getElementById('birthdayScreen')
        },
        inputs: {
            name: document.getElementById('nameInput'),
            shareUrl: document.getElementById('shareUrl')
        },
        buttons: {
            submit: document.getElementById('submitBtn'),
            cancel: document.getElementById('cancelBtn'),
            cutCake: document.getElementById('cutCakeBtnMobile'),
            restart: document.getElementById('restartBtn'),
            sound: document.getElementById('soundToggle'),
            copyUrl: document.getElementById('copyUrlBtn')
        },
        displays: {
            name: document.getElementById('displayName'),
            sharedByName: document.getElementById('sharedByName'),
            typewriter: document.getElementById('typewriterText')
        },
        audio: {
            background: document.getElementById('backgroundMusic'),
            cut: document.getElementById('cutSound'),
            confetti: document.getElementById('confettiSound')
        },
        containers: {
            balloons: document.querySelector('.balloons-container'),
            sharedBy: document.getElementById('sharedByContainer'),
            message: document.querySelector('.birthday-message-container'),
            confetti: document.querySelector('.confetti-container'),
            partyPapers: document.querySelectorAll('.party-papers')
        },
        cake: {
            element: document.getElementById('birthdayCake'),
            knife: document.getElementById('cakeKnife'),
            candles: document.querySelectorAll('.candle')
        }
    };

    // State Management
    const state = {
        userName: '',
        sharedBy: '',
        isSoundOn: true,
        isCakeCut: false,
        balloonsFalling: false,
        typewriterText: `🎉 Happy Birthday! 🎂💛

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

Happy Birthday — stay blessed, stay happy, stay magical! ✨💛`
    };

    // Initialize
    init();

    function init() {
        // Check URL for shared parameter
        checkSharedParameter();
        
        // Create party papers
        createPartyPapers();
        
        // Initialize Vanilla Tilt for balloons
        if (elements.containers.balloons) {
            VanillaTilt.init(document.querySelectorAll('.balloon'), {
                max: 25,
                speed: 400,
                glare: true,
                "max-glare": 0.5
            });
        }
        
        // Event Listeners
        setupEventListeners();
        
        // Set share URL
        elements.inputs.shareUrl.value = window.location.href;
        
        // Auto-play background music (with user interaction requirement)
        setTimeout(() => {
            if (state.isSoundOn) {
                elements.audio.background.volume = 0.3;
                elements.audio.background.play().catch(e => console.log("Audio play failed:", e));
            }
        }, 1000);
    }

    function setupEventListeners() {
        // Name input submit
        elements.buttons.submit.addEventListener('click', handleNameSubmit);
        elements.inputs.name.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') handleNameSubmit();
        });

        // Cancel button
        elements.buttons.cancel.addEventListener('click', () => location.reload());

        // Cut cake button
        elements.buttons.cutCake.addEventListener('click', cutCake);
        
        // Knife hover for desktop
        if (elements.cake.knife) {
            elements.cake.knife.addEventListener('click', cutCake);
        }
        
        // Cake click for mobile
        elements.cake.element.addEventListener('click', () => {
            if (window.innerWidth <= 768) {
                cutCake();
            }
        });

        // Restart button
        elements.buttons.restart.addEventListener('click', () => location.reload());

        // Sound toggle
        elements.buttons.sound.addEventListener('click', toggleSound);

        // Copy URL button
        elements.buttons.copyUrl.addEventListener('click', copyShareUrl);

        // Share buttons
        document.querySelectorAll('.share-btn').forEach(btn => {
            btn.addEventListener('click', handleShare);
        });

        // Candle hover effects
        elements.cake.candles.forEach(candle => {
            candle.addEventListener('mouseenter', () => {
                if (!state.isCakeCut) {
                    const flame = candle.querySelector('.flame');
                    flame.style.animation = 'flicker 0.3s infinite alternate';
                }
            });
            
            candle.addEventListener('mouseleave', () => {
                if (!state.isCakeCut) {
                    const flame = candle.querySelector('.flame');
                    flame.style.animation = 'flicker 0.5s infinite alternate';
                }
            });
        });

        // Window resize handling
        window.addEventListener('resize', handleResize);
    }

    function handleNameSubmit() {
        const name = elements.inputs.name.value.trim();
        
        if (!name) {
            shakeElement(elements.inputs.name);
            showNotification('Please enter your beautiful name! ✨', 'error');
            return;
        }

        state.userName = name;
        elements.displays.name.textContent = name;
        
        // Animate transition
        elements.screens.nameInput.style.opacity = '0';
        elements.screens.nameInput.style.transform = 'scale(0.9)';
        
        setTimeout(() => {
            elements.screens.nameInput.classList.remove('active');
            elements.screens.birthday.classList.add('active');
            
            // Start birthday animations
            startBirthdayAnimations();
            
            // Start typewriter effect
            startTypewriter();
            
            // Create initial confetti
            createConfetti(50);
            
            // Show welcome message
            showNotification(`Welcome, ${name}! Let's celebrate! 🎉`, 'success');
        }, 500);
    }

    function startBirthdayAnimations() {
        // Animate balloons coming down
        setTimeout(() => {
            elements.containers.balloons.style.animation = 'slideDown 2s ease forwards';
        }, 1000);

        // Create floating emojis
        createFloatingEmojis();
        
        // Start candle flickering
        elements.cake.candles.forEach((candle, index) => {
            const flame = candle.querySelector('.flame');
            flame.style.animationDelay = `${index * 0.2}s`;
        });
    }

    function cutCake() {
        if (state.isCakeCut) return;
        
        state.isCakeCut = true;
        
        // Play sound
        if (state.isSoundOn) {
            elements.audio.cut.currentTime = 0;
            elements.audio.cut.play();
        }
        
        // Extinguish candles
        elements.cake.candles.forEach(candle => {
            const flame = candle.querySelector('.flame');
            flame.style.opacity = '0';
            flame.style.transform = 'translateX(-50%) scale(0)';
            flame.style.transition = 'all 0.5s ease';
        });
        
        // Cut cake animation
        elements.cake.element.style.transform = 'translateX(-50%) rotate(-5deg)';
        elements.cake.element.style.transition = 'transform 0.8s ease';
        
        // Make balloons fall
        if (!state.balloonsFalling) {
            state.balloonsFalling = true;
            elements.containers.balloons.classList.add('balloons-fall');
        }
        
        // Create massive confetti
        createConfetti(200);
        
        // Play confetti sound
        if (state.isSoundOn) {
            setTimeout(() => {
                elements.audio.confetti.currentTime = 0;
                elements.audio.confetti.play();
            }, 500);
        }
        
        // Scroll to message after delay
        setTimeout(() => {
            elements.containers.message.scrollIntoView({
                behavior: 'smooth',
                block: 'center'
            });
            
            // Add slide up animation to message
            elements.containers.message.classList.add('slide-up');
            
            // Show share section
            showNotification('Share this magical wish with others! ✨', 'info');
        }, 1500);
        
        // Disable cut button
        elements.buttons.cutCake.disabled = true;
        elements.buttons.cutCake.innerHTML = '<i class="fas fa-check"></i> Cake Cut!';
        elements.buttons.cutCake.style.opacity = '0.7';
        
        if (elements.cake.knife) {
            elements.cake.knife.style.opacity = '0.5';
            elements.cake.knife.style.pointerEvents = 'none';
        }
    }

    function startTypewriter() {
        const text = state.typewriterText;
        let i = 0;
        const speed = 30; // typing speed in ms
        
        function typeWriter() {
            if (i < text.length) {
                elements.displays.typewriter.innerHTML += text.charAt(i);
                i++;
                setTimeout(typeWriter, speed);
                
                // Scroll typewriter container
                const container = elements.displays.typewriter.parentElement;
                container.scrollTop = container.scrollHeight;
            }
        }
        
        // Clear and start typing
        elements.displays.typewriter.innerHTML = '';
        setTimeout(typeWriter, 1000);
    }

    function createConfetti(count = 100) {
        const colors = ['#FF4081', '#536DFE', '#4CAF50', '#FFC107', '#9C27B0', '#00BCD4'];
        
        for (let i = 0; i < count; i++) {
            const confetti = document.createElement('div');
            confetti.className = 'confetti';
            
            // Random position
            const left = Math.random() * 100;
            confetti.style.left = `${left}vw`;
            
            // Random color
            const color = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.background = color;
            
            // Random size and shape
            const size = Math.random() * 10 + 5;
            confetti.style.width = `${size}px`;
            confetti.style.height = `${size}px`;
            
            if (Math.random() > 0.5) {
                confetti.style.borderRadius = '50%';
            }
            
            elements.containers.confetti.appendChild(confetti);
            
            // Animation
            const duration = Math.random() * 3 + 2;
            const animation = confetti.animate([
                {
                    transform: `translateY(0) rotate(0deg)`,
                    opacity: 1
                },
                {
                    transform: `translateY(${window.innerHeight}px) rotate(${Math.random() * 360}deg)`,
                    opacity: 0
                }
            ], {
                duration: duration * 1000,
                easing: 'cubic-bezier(0.215, 0.610, 0.355, 1)'
            });
            
            // Remove after animation
            animation.onfinish = () => confetti.remove();
        }
    }

    function createPartyPapers() {
        elements.containers.partyPapers.forEach(container => {
            for (let i = 0; i < 50; i++) {
                const paper = document.createElement('div');
                paper.className = 'party-paper';
                
                // Random position
                const left = Math.random() * 100;
                paper.style.left = `${left}vw`;
                
                // Random color
                const hue = Math.random() * 360;
                paper.style.background = `hsl(${hue}, 100%, 65%)`;
                
                // Random size
                const size = Math.random() * 15 + 10;
                paper.style.width = `${size}px`;
                paper.style.height = `${size}px`;
                
                // Random animation
                const delay = Math.random() * 10;
                const duration = Math.random() * 5 + 5;
                paper.style.animationDelay = `${delay}s`;
                paper.style.animationDuration = `${duration}s`;
                
                container.appendChild(paper);
            }
        });
    }

    function createFloatingEmojis() {
        const emojis = ['🎈', '🎂', '🎁', '✨', '🎉', '🥳', '🎊', '💝', '🌸', '🌟'];
        const container = document.querySelector('.celebration-bg');
        
        for (let i = 0; i < 20; i++) {
            const emoji = document.createElement('div');
            emoji.textContent = emojis[Math.floor(Math.random() * emojis.length)];
            emoji.style.position = 'absolute';
            emoji.style.fontSize = `${Math.random() * 20 + 20}px`;
            emoji.style.left = `${Math.random() * 100}vw`;
            emoji.style.top = `${Math.random() * 100}vh`;
            emoji.style.opacity = '0';
            emoji.style.zIndex = '1';
            
            container.appendChild(emoji);
            
            // Floating animation
            const duration = Math.random() * 10 + 10;
            emoji.animate([
                {
                    transform: 'translateY(0) rotate(0deg)',
                    opacity: 0
                },
                {
                    transform: 'translateY(-20px) rotate(180deg)',
                    opacity: 1
                },
                {
                    transform: 'translateY(-40px) rotate(360deg)',
                    opacity: 0
                }
            ], {
                duration: duration * 1000,
                delay: Math.random() * 5000,
                iterations: Infinity
            });
        }
    }

    function handleShare(event) {
        const platform = event.currentTarget.dataset.platform;
        const url = window.location.href;
        const text = `🎂 Check out this amazing birthday wish for ${state.userName}! ${url}`;
        
        switch(platform) {
            case 'whatsapp':
                window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank');
                break;
            case 'facebook':
                window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`, '_blank');
                break;
            case 'twitter':
                window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}`, '_blank');
                break;
            case 'gmail':
                window.open(`mailto:?subject=Birthday Wishes for ${state.userName}&body=${encodeURIComponent(text)}`, '_blank');
                break;
            case 'copy':
                copyShareUrl();
                break;
        }
        
        showNotification(`Shared via ${platform}! ✨`, 'success');
    }

    function copyShareUrl() {
        navigator.clipboard.writeText(elements.inputs.shareUrl.value)
            .then(() => {
                showNotification('Link copied to clipboard! 📋', 'success');
                elements.buttons.copyUrl.innerHTML = '<i class="fas fa-check"></i>';
                setTimeout(() => {
                    elements.buttons.copyUrl.innerHTML = '<i class="fas fa-clipboard"></i>';
                }, 2000);
            })
            .catch(() => {
                showNotification('Failed to copy link', 'error');
            });
    }

    function toggleSound() {
        state.isSoundOn = !state.isSoundOn;
        
        if (state.isSoundOn) {
            elements.audio.background.volume = 0.3;
            elements.audio.background.play();
            elements.buttons.sound.innerHTML = '<i class="fas fa-volume-up"></i>';
            showNotification('Sound turned on 🔊', 'success');
        } else {
            elements.audio.background.pause();
            elements.buttons.sound.innerHTML = '<i class="fas fa-volume-mute"></i>';
            showNotification('Sound turned off 🔇', 'info');
        }
    }

    function checkSharedParameter() {
        const urlParams = new URLSearchParams(window.location.search);
        const sharedBy = urlParams.get('sharedBy');
        
        if (sharedBy) {
            state.sharedBy = decodeURIComponent(sharedBy);
            elements.displays.sharedByName.textContent = state.sharedBy;
            elements.containers.sharedBy.style.display = 'flex';
            
            // Add to URL for sharing
            const newUrl = `${window.location.origin}${window.location.pathname}?sharedBy=${encodeURIComponent(state.sharedBy)}`;
            window.history.replaceState({}, '', newUrl);
            elements.inputs.shareUrl.value = newUrl;
        }
    }

    function handleResize() {
        // Handle mobile/desktop specific adjustments
        if (window.innerWidth <= 768) {
            // Mobile adjustments
            if (elements.cake.knife) {
                elements.cake.knife.style.display = 'none';
            }
        } else {
            // Desktop adjustments
            if (elements.cake.knife && !state.isCakeCut) {
                elements.cake.knife.style.display = 'block';
            }
        }
    }

    function shakeElement(element) {
        element.animate([
            { transform: 'translateX(0)' },
            { transform: 'translateX(-10px)' },
            { transform: 'translateX(10px)' },
            { transform: 'translateX(-10px)' },
            { transform: 'translateX(10px)' },
            { transform: 'translateX(0)' }
        ], {
            duration: 500,
            iterations: 1
        });
    }

    function showNotification(message, type = 'info') {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
            <span>${message}</span>
        `;
        
        // Add styles
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${type === 'success' ? '#4CAF50' : type === 'error' ? '#f44336' : '#2196F3'};
            color: white;
            padding: 15px 25px;
            border-radius: 10px;
            display: flex;
            align-items: center;
            gap: 10px;
            z-index: 10000;
            box-shadow: 0 5px 15px rgba(0,0,0,0.3);
            animation: slideInRight 0.3s ease forwards;
        `;
        
        // Add to document
        document.body.appendChild(notification);
        
        // Remove after 3 seconds
        setTimeout(() => {
            notification.style.animation = 'slideOutRight 0.3s ease forwards';
            setTimeout(() => notification.remove(), 300);
        }, 3000);
        
        // Add animation keyframes
        if (!document.querySelector('#notification-styles')) {
            const style = document.createElement('style');
            style.id = 'notification-styles';
            style.textContent = `
                @keyframes slideInRight {
                    from { transform: translateX(100%); opacity: 0; }
                    to { transform: translateX(0); opacity: 1; }
                }
                @keyframes slideOutRight {
                    from { transform: translateX(0); opacity: 1; }
                    to { transform: translateX(100%); opacity: 0; }
                }
            `;
            document.head.appendChild(style);
        }
    }

    // Initialize cursor change for knife on desktop
    if (window.innerWidth > 768 && elements.cake.knife) {
        document.addEventListener('mousemove', (e) => {
            const knifeRect = elements.cake.knife.getBoundingClientRect();
            const distance = Math.sqrt(
                Math.pow(e.clientX - (knifeRect.left + knifeRect.width / 2), 2) +
                Math.pow(e.clientY - (knifeRect.top + knifeRect.height / 2), 2)
            );
            
            if (distance < 100 && !state.isCakeCut) {
                document.body.style.cursor = 'url("data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"32\" height=\"32\" viewBox=\"0 0 32 32\"><path fill=\"%23FFC107\" d=\"M28,14H18V4c0-1.1-0.9-2-2-2s-2,0.9-2,2v10H4c-1.1,0-2,0.9-2,2s0.9,2,2,2h10v10c0,1.1,0.9,2,2,2s2-0.9,2-2V18h10c1.1,0,2-0.9,2-2S29.1,14,28,14z\"/></svg>"), pointer';
            } else {
                document.body.style.cursor = 'default';
            }
        });
    }
});