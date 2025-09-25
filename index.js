// index3.js - Enhanced Version

// Khởi tạo AOS (Animate On Scroll)
document.addEventListener('DOMContentLoaded', function() {
    AOS.init({
        duration: 800,
        easing: 'ease-in-out',
        once: true,
        mirror: false
    });

    // ========== ENHANCED HEADER EFFECTS ==========
    const header = document.querySelector('.header');
    const backToTop = document.querySelector('.back-to-top');
    
    // Hiệu ứng nền header với gradient chuyển động
    function createHeaderBackgroundEffect() {
        // Tạo phần tử cho hiệu ứng nền
        const headerBg = document.createElement('div');
        headerBg.className = 'header-background-effect';
        header.appendChild(headerBg);
        
        // Tạo các hạt chuyển động trong header
        for (let i = 0; i < 15; i++) {
            const particle = document.createElement('div');
            particle.className = 'header-particle';
            
            // Kích thước và vị trí ngẫu nhiên
            const size = Math.random() * 4 + 1;
            particle.style.width = `${size}px`;
            particle.style.height = `${size}px`;
            particle.style.left = `${Math.random() * 100}%`;
            particle.style.top = `${Math.random() * 100}%`;
            
            // Màu sắc với độ trong suốt
            const colors = ['rgba(42, 82, 152, 0.6)', 'rgba(110, 142, 251, 0.6)', 'rgba(167, 119, 227, 0.6)'];
            particle.style.background = colors[Math.floor(Math.random() * colors.length)];
            
            // Thêm vào header
            headerBg.appendChild(particle);
            
            // Tạo hiệu ứng chuyển động
            animateHeaderParticle(particle);
        }
    }
    
    // Tạo hiệu ứng chuyển động cho các hạt trong header
    function animateHeaderParticle(particle) {
        const duration = Math.random() * 10 + 5;
        const xMovement = (Math.random() - 0.5) * 40;
        const yMovement = (Math.random() - 0.5) * 20;
        
        particle.animate([
            { 
                transform: 'translate(0, 0)',
                opacity: parseFloat(particle.style.opacity) || 0.6
            },
            { 
                transform: `translate(${xMovement}px, ${yMovement}px)`,
                opacity: 0.2
            }
        ], {
            duration: duration * 1000,
            iterations: Infinity,
            direction: 'alternate',
            easing: 'ease-in-out'
        });
    }
    
    // Hiệu ứng đổi màu gradient cho header khi scroll
    function initHeaderColorTransition() {
        const initialBg = 'rgba(255, 255, 255, 0.98)';
        const scrolledBg = 'rgba(42, 82, 152, 0.95)';
        
        window.addEventListener('scroll', function() {
            // Header scroll effect
            const scrollPosition = window.scrollY;
            
            if (scrollPosition > 50) {
                header.classList.add('scrolled');
                
                // Tính toán màu dựa trên vị trí scroll
                const opacity = Math.min(0.95, scrollPosition / 500);
                header.style.background = `rgba(42, 82, 152, ${opacity})`;
                
                // Đổi màu chữ khi scroll
                const navLinks = document.querySelectorAll('.navbar a');
                navLinks.forEach(link => {
                    link.style.color = `rgba(255, 255, 255, ${Math.min(1, scrollPosition / 200)})`;
                });
                
                // Đổi màu logo
                const logo = document.querySelector('.logo a');
                logo.style.color = `rgba(255, 255, 255, ${Math.min(1, scrollPosition / 200)})`;
                
            } else {
                header.classList.remove('scrolled');
                header.style.background = initialBg;
                
                // Khôi phục màu mặc định
                const navLinks = document.querySelectorAll('.navbar a');
                navLinks.forEach(link => {
                    link.style.color = '';
                });
                
                const logo = document.querySelector('.logo a');
                logo.style.color = '';
            }
            
            // Back to top button
            if (scrollPosition > 500) {
                backToTop.classList.add('active');
            } else {
                backToTop.classList.remove('active');
            }
        });
    }
    
    // Hiệu ứng "morphing" cho logo
    function initLogoEffect() {
        const logo = document.querySelector('.logo');
        if (!logo) return;
        
        logo.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.05)';
            this.style.transition = 'transform 0.3s ease';
        });
        
        logo.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    }
    
    // Hiệu ứng "magnetic" cho các nav item
    function initMagneticNavItems() {
        const navItems = document.querySelectorAll('.navbar a');
        
        navItems.forEach(item => {
            item.addEventListener('mousemove', function(e) {
                const rect = this.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                
                // Tính toán vị trí mới dựa trên vị trí chuột
                const xPercent = (x / rect.width - 0.5) * 10;
                const yPercent = (y / rect.height - 0.5) * 10;
                
                this.style.transform = `translate(${xPercent}px, ${yPercent}px)`;
            });
            
            item.addEventListener('mouseleave', function() {
                this.style.transform = 'translate(0, 0)';
            });
        });
    }
    
    // Hiệu ứng "shine" cho các nút
    function initButtonShineEffect() {
        const buttons = document.querySelectorAll('.btn');
        
        buttons.forEach(btn => {
            btn.addEventListener('mousemove', function(e) {
                const rect = this.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                
                // Tạo hiệu ứng ánh sáng
                this.style.background = `radial-gradient(circle at ${x}px ${y}px, rgba(255,255,255,0.4) 0%, transparent 80%)`;
            });
            
            btn.addEventListener('mouseleave', function() {
                this.style.background = '';
            });
        });
    }
    
    // Khởi tạo tất cả hiệu ứng cho header
    createHeaderBackgroundEffect();
    initHeaderColorTransition();
    initLogoEffect();
    initMagneticNavItems();
    initButtonShineEffect();
    
    // Back to top functionality
    backToTop.addEventListener('click', function(e) {
        e.preventDefault();
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // ========== MOBILE MENU TOGGLE ==========
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navbar = document.querySelector('.navbar');
    
    mobileMenuBtn.addEventListener('click', function() {
        navbar.classList.toggle('active');
        mobileMenuBtn.querySelector('i').classList.toggle('fa-bars');
        mobileMenuBtn.querySelector('i').classList.toggle('fa-times');
        
        // Hiệu ứng cho menu mobile
        if (navbar.classList.contains('active')) {
            const navItems = document.querySelectorAll('.navbar li');
            navItems.forEach((item, index) => {
                item.style.opacity = '0';
                item.style.transform = 'translateX(-20px)';
                
                setTimeout(() => {
                    item.style.transition = `opacity 0.3s ease ${index * 0.1}s, transform 0.3s ease ${index * 0.1}s`;
                    item.style.opacity = '1';
                    item.style.transform = 'translateX(0)';
                }, 50);
            });
        }
    });
    
    // Close mobile menu when clicking on a link
    const navLinks = document.querySelectorAll('.navbar a');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navbar.classList.remove('active');
            mobileMenuBtn.querySelector('i').classList.add('fa-bars');
            mobileMenuBtn.querySelector('i').classList.remove('fa-times');
        });
    });

    // ========== FLOATING CARDS ANIMATION ==========
    const cards = document.querySelectorAll('.card');
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.zIndex = '10';
            this.style.boxShadow = '0 20px 40px rgba(0, 0, 0, 0.2)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.zIndex = '1';
            this.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.1)';
        });
    });

    // ========== CHAT BOX FUNCTIONALITY ==========
    const chatButton = document.getElementById('chatButton');
    const chatBox = document.getElementById('chatBox');
    const closeChat = document.getElementById('closeChat');
    
    if (chatButton && chatBox) {
        chatButton.addEventListener('click', function() {
            chatBox.classList.toggle('active');
        });
        
        closeChat.addEventListener('click', function() {
            chatBox.classList.remove('active');
        });
        
        // Simulate chat messages
        const chatBody = document.querySelector('.dg-chat-body');
        const chatInput = document.querySelector('.dg-chat-input');
        const chatSend = document.querySelector('.dg-chat-send');
        
        function addMessage(content, isReceived = true) {
            const messageDiv = document.createElement('div');
            messageDiv.classList.add('dg-chat-message');
            messageDiv.classList.add(isReceived ? 'received' : 'sent');
            
            // Hiệu ứng xuất hiện
            messageDiv.style.opacity = '0';
            messageDiv.style.transform = 'translateY(10px)';
            
            const messageContent = document.createElement('div');
            messageContent.classList.add('dg-message-content');
            messageContent.textContent = content;
            
            messageDiv.appendChild(messageContent);
            chatBody.appendChild(messageDiv);
            
            // Hiệu ứng hiện tin nhắn
            setTimeout(() => {
                messageDiv.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
                messageDiv.style.opacity = '1';
                messageDiv.style.transform = 'translateY(0)';
            }, 10);
            
            chatBody.scrollTop = chatBody.scrollHeight;
        }
        
        function sendMessage() {
            const message = chatInput.value.trim();
            if (message) {
                addMessage(message, false);
                chatInput.value = '';
                
                // Auto reply after 1 second
                setTimeout(() => {
                    const replies = [
                        "Cảm ơn bạn đã liên hệ với DAT GROUP!",
                        " đội ngũ chúng tôi luôn túc trực, ở ZALO, Mess, telegram để hỗ trợ bạn sớm nhất có thể",
                        "Nếu bạn đang cần hỗ trợ gấp. Hãy liên Hệ zalo góc phải màn hình, hoặc 0345 777 098 nhé?",
                        "Nếu bạn đang cần hỗ trợ gấp. Hãy liên Hệ zalo góc phải màn hình, hoặc 0345 777 098 nhé?",
                        "Nhân viên hỗ trợ của chúng tôi sẽ liên hệ với bạn ngay."
                    ];
                    const randomReply = replies[Math.floor(Math.random() * replies.length)];
                    addMessage(randomReply, true);
                }, 1000);
            }
        }
        
        chatSend.addEventListener('click', sendMessage);
        chatInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                sendMessage();
            }
        });
    }

    // ========== SERVICE BUTTONS HOVER EFFECT ==========
    const serviceButtons = document.querySelectorAll('.service-btn');
    serviceButtons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px) scale(1.05)';
            this.style.boxShadow = '0 15px 25px rgba(0, 0, 0, 0.15)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
            this.style.boxShadow = '0 5px 15px rgba(0, 0, 0, 0.08)';
        });
    });

    // ========== FORM VALIDATION AND SUBMISSION ==========
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Simple validation
            const inputs = this.querySelectorAll('input, textarea');
            let isValid = true;
            
            inputs.forEach(input => {
                if (!input.value.trim()) {
                    isValid = false;
                    input.style.borderColor = 'var(--danger)';
                    
                    // Hiệu ứng rung lắc khi lỗi
                    input.animate([
                        { transform: 'translateX(0)' },
                        { transform: 'translateX(-5px)' },
                        { transform: 'translateX(5px)' },
                        { transform: 'translateX(0)' }
                    ], {
                        duration: 300,
                        iterations: 3
                    });
                } else {
                    input.style.borderColor = '';
                }
            });
            
            if (isValid) {
                // Simulate form submission
                const submitBtn = this.querySelector('button[type="submit"]');
                const originalText = submitBtn.innerHTML;
                
                submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Đang gửi...';
                submitBtn.disabled = true;
                
                // Hiệu ứng nút loading
                submitBtn.animate([
                    { background: 'var(--gradient)' },
                    { background: 'linear-gradient(135deg, #2a5298, #6e8efb)' }
                ], {
                    duration: 1000,
                    iterations: Infinity,
                    direction: 'alternate'
                });
                
                setTimeout(() => {
                    submitBtn.innerHTML = '<i class="fas fa-check"></i> Gửi thành công!';
                    submitBtn.style.background = 'var(--success)';
                    
                    // Reset form
                    inputs.forEach(input => {
                        input.value = '';
                    });
                    
                    // Reset button after 3 seconds
                    setTimeout(() => {
                        submitBtn.innerHTML = originalText;
                        submitBtn.disabled = false;
                        submitBtn.style.background = '';
                    }, 3000);
                }, 2000);
            }
        });
    }

    // ========== NEWSLETTER FORM ==========
    const newsletterForms = document.querySelectorAll('.newsletter-form');
    newsletterForms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            const emailInput = this.querySelector('input[type="email"]');
            
            if (emailInput.value.trim() && isValidEmail(emailInput.value)) {
                // Simulate subscription
                const button = this.querySelector('button');
                const originalHtml = button.innerHTML;
                
                button.innerHTML = '<i class="fas fa-check"></i>';
                button.style.background = 'var(--success)';
                
                // Hiệu ứng bay lên
                button.animate([
                    { transform: 'scale(1)' },
                    { transform: 'scale(1.2)' },
                    { transform: 'scale(1)' }
                ], {
                    duration: 500
                });
                
                setTimeout(() => {
                    button.innerHTML = originalHtml;
                    button.style.background = '';
                    emailInput.value = '';
                    
                    // Hiệu ứng thông báo
                    const notification = document.createElement('div');
                    notification.textContent = 'Cảm ơn bạn đã đăng ký nhận tin!';
                    notification.style.position = 'fixed';
                    notification.style.bottom = '20px';
                    notification.style.right = '20px';
                    notification.style.background = 'var(--success)';
                    notification.style.color = 'white';
                    notification.style.padding = '10px 20px';
                    notification.style.borderRadius = '5px';
                    notification.style.zIndex = '1000';
                    notification.style.opacity = '0';
                    notification.style.transform = 'translateY(20px)';
                    
                    document.body.appendChild(notification);
                    
                    // Hiệu ứng xuất hiện
                    setTimeout(() => {
                        notification.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
                        notification.style.opacity = '1';
                        notification.style.transform = 'translateY(0)';
                    }, 10);
                    
                    // Ẩn thông báo sau 3 giây
                    setTimeout(() => {
                        notification.style.opacity = '0';
                        notification.style.transform = 'translateY(20px)';
                        
                        setTimeout(() => {
                            document.body.removeChild(notification);
                        }, 300);
                    }, 3000);
                }, 2000);
            } else {
                emailInput.style.borderColor = 'var(--danger)';
                
                // Hiệu ứng rung lắc
                emailInput.animate([
                    { transform: 'translateX(0)' },
                    { transform: 'translateX(-5px)' },
                    { transform: 'translateX(5px)' },
                    { transform: 'translateX(0)' }
                ], {
                    duration: 300,
                    iterations: 3
                });
                
                setTimeout(() => {
                    emailInput.style.borderColor = '';
                }, 2000);
            }
        });
    });
    
    function isValidEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }

    // ========== COUNTER ANIMATION FOR STATS ==========
    const statItems = document.querySelectorAll('.stat-item h3');
    let counted = false;
    
    function startCounting() {
        if (counted) return;
        
        statItems.forEach(stat => {
            const target = parseInt(stat.textContent.replace(/[^0-9]/g, ''));
            const suffix = stat.textContent.replace(/[0-9]/g, '').replace('+', '').trim();
            let count = 0;
            const duration = 2000; // in ms
            const increment = target / (duration / 20);
            
            const timer = setInterval(() => {
                count += increment;
                if (count >= target) {
                    count = target;
                    clearInterval(timer);
                    counted = true;
                }
                
                stat.textContent = Math.floor(count) + (suffix ? ' ' + suffix : '');
            }, 20);
        });
    }
    
    // Start counting when stats section is in viewport
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                startCounting();
            }
        });
    }, { threshold: 0.5 });
    
    const statsSection = document.querySelector('.stats');
    if (statsSection) {
        observer.observe(statsSection);
    }

    // ========== PARTICLE EFFECT FOR HERO SECTION ==========
    function createParticles() {
        const particlesContainer = document.getElementById('particles');
        if (!particlesContainer) return;
        
        const particleCount = 30;
        
        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.style.position = 'absolute';
            particle.style.width = Math.random() * 5 + 2 + 'px';
            particle.style.height = particle.style.width;
            particle.style.background = 'var(--primary)';
            particle.style.borderRadius = '50%';
            particle.style.opacity = Math.random() * 0.5 + 0.1;
            
            // Random position
            particle.style.left = Math.random() * 100 + '%';
            particle.style.top = Math.random() * 100 + '%';
            
            particlesContainer.appendChild(particle);
            
            // Animate particle
            animateParticle(particle);
        }
    }
    
    function animateParticle(particle) {
        const duration = Math.random() * 10 + 10; // 10-20 seconds
        const xMovement = (Math.random() - 0.5) * 100; // -50 to 50
        const yMovement = (Math.random() - 0.5) * 100; // -50 to 50
        
        particle.animate([
            { 
                transform: 'translate(0, 0)',
                opacity: parseFloat(particle.style.opacity)
            },
            { 
                transform: `translate(${xMovement}px, ${yMovement}px)`,
                opacity: 0
            }
        ], {
            duration: duration * 1000,
            iterations: Infinity,
            direction: 'alternate',
            easing: 'ease-in-out'
        });
    }
    
    createParticles();

    // ========== LAZY LOAD IMAGES ==========
    if ('IntersectionObserver' in window) {
        const lazyImages = document.querySelectorAll('img');
        
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.classList.add('loaded');
                    
                    // Hiệu ứng fade in cho ảnh
                    img.style.opacity = '0';
                    img.style.transition = 'opacity 0.5s ease';
                    
                    setTimeout(() => {
                        img.style.opacity = '1';
                    }, 100);
                    
                    imageObserver.unobserve(img);
                }
            });
        });
        
        lazyImages.forEach(img => {
            imageObserver.observe(img);
        });
    }

    // ========== SMOOTH SCROLL FOR ANCHOR LINKS ==========
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ========== PRICING CARD HOVER EFFECT ==========
    const pricingCards = document.querySelectorAll('.pricing-card');
    pricingCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            if (!this.classList.contains('popular')) {
                this.style.transform = 'translateY(-10px)';
            } else {
                this.style.transform = 'scale(1.05) translateY(-10px)';
            }
            
            // Hiệu ứng đổ bóng nâng cao
            this.style.boxShadow = '0 20px 40px rgba(0, 0, 0, 0.15)';
        });
        
        card.addEventListener('mouseleave', function() {
            if (!this.classList.contains('popular')) {
                this.style.transform = 'translateY(0)';
                this.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.08)';
            } else {
                this.style.transform = 'scale(1.05)';
                this.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.08)';
            }
        });
    });

    // ========== PORTFOLIO ITEM HOVER EFFECT ==========
    const portfolioItems = document.querySelectorAll('.portfolio-item');
    portfolioItems.forEach(item => {
        const image = item.querySelector('img');
        
        item.addEventListener('mouseenter', function() {
            image.style.transform = 'scale(1.1)';
            
            // Hiệu ứng overlay
            const overlay = document.createElement('div');
            overlay.className = 'portfolio-overlay';
            overlay.style.position = 'absolute';
            overlay.style.top = '0';
            overlay.style.left = '0';
            overlay.style.width = '100%';
            overlay.style.height = '100%';
            overlay.style.background = 'rgba(42, 82, 152, 0.7)';
            overlay.style.display = 'flex';
            overlay.style.alignItems = 'center';
            overlay.style.justifyContent = 'center';
            overlay.style.opacity = '0';
            overlay.style.transition = 'opacity 0.3s ease';
            
            const viewText = document.createElement('span');
            viewText.textContent = 'Xem chi tiết';
            viewText.style.color = 'white';
            viewText.style.fontWeight = '600';
            
            overlay.appendChild(viewText);
            this.appendChild(overlay);
            
            setTimeout(() => {
                overlay.style.opacity = '1';
            }, 10);
        });
        
        item.addEventListener('mouseleave', function() {
            image.style.transform = 'scale(1)';
            
            // Xóa overlay
            const overlay = this.querySelector('.portfolio-overlay');
            if (overlay) {
                overlay.style.opacity = '0';
                
                setTimeout(() => {
                    if (this.contains(overlay)) {
                        this.removeChild(overlay);
                    }
                }, 300);
            }
        });
    });

    // ========== TYPEWRITER EFFECT FOR HERO TITLE ==========
    function initTypewriter() {
        const heroTitle = document.querySelector('.hero-title');
        if (!heroTitle) return;
        
        const originalText = heroTitle.textContent;
        heroTitle.textContent = '';
        
        let i = 0;
        const typeWriter = setInterval(() => {
            if (i < originalText.length) {
                heroTitle.textContent += originalText.charAt(i);
                i++;
            } else {
                clearInterval(typeWriter);
            }
        }, 50);
    }
    
    // Kích hoạt hiệu ứng typewriter
    initTypewriter();
});

// Service Worker for PWA (optional)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', function() {
        navigator.serviceWorker.register('/sw.js').then(function(registration) {
            console.log('ServiceWorker registration successful with scope: ', registration.scope);
        }, function(err) {
            console.log('ServiceWorker registration failed: ', err);
        });
    });
}



// Khởi tạo AOS (Animate On Scroll)
document.addEventListener('DOMContentLoaded', function() {
    AOS.init({
        duration: 1000,
        easing: 'ease-in-out-quart',
        once: true,
        mirror: false
    });

    // ========== HEADER SCROLL EFFECT ==========
    const header = document.querySelector('.header');
    let lastScrollY = window.scrollY;
    
    window.addEventListener('scroll', function() {
        const currentScrollY = window.scrollY;
        
        // Header scroll effect
        if (currentScrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        
        // Hide header on scroll down, show on scroll up
        if (currentScrollY > 200) {
            if (currentScrollY > lastScrollY) {
                header.classList.add('hidden');
            } else {
                header.classList.remove('hidden');
            }
        }
        
        lastScrollY = currentScrollY;
    });
    
    // ========== MOBILE MENU TOGGLE ==========
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navbar = document.querySelector('.navbar');
    
    mobileMenuBtn.addEventListener('click', function() {
        navbar.classList.toggle('active');
        this.querySelector('i').classList.toggle('fa-bars');
        this.querySelector('i').classList.toggle('fa-times');
    });
    
    // Close mobile menu when clicking on a link
    const navLinks = document.querySelectorAll('.navbar a');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navbar.classList.remove('active');
            mobileMenuBtn.querySelector('i').classList.add('fa-bars');
            mobileMenuBtn.querySelector('i').classList.remove('fa-times');
            
            // Set active class
            navLinks.forEach(item => item.classList.remove('active'));
            this.classList.add('active');
        });
    });
    
    // ========== FLOATING CARDS ANIMATION ==========
    const cards = document.querySelectorAll('.card');
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.zIndex = '10';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.zIndex = '1';
        });
    });
    
    // ========== PARTICLE EFFECT ==========
    function createParticles() {
        const particlesContainer = document.getElementById('particles');
        if (!particlesContainer) return;
        
        const particleCount = 30;
        const colors = ['#2a5298', '#6e8efb', '#a777e3'];
        
        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            const size = Math.random() * 5 + 2;
            
            particle.style.position = 'absolute';
            particle.style.width = size + 'px';
            particle.style.height = size + 'px';
            particle.style.background = colors[Math.floor(Math.random() * colors.length)];
            particle.style.borderRadius = '50%';
            particle.style.opacity = Math.random() * 0.5 + 0.1;
            
            // Random position
            particle.style.left = Math.random() * 100 + '%';
            particle.style.top = Math.random() * 100 + '%';
            
            particlesContainer.appendChild(particle);
            
            // Animate particle
            animateParticle(particle);
        }
    }
    
    function animateParticle(particle) {
        const duration = Math.random() * 10 + 10;
        const xMovement = (Math.random() - 0.5) * 100;
        const yMovement = (Math.random() - 0.5) * 100;
        
        particle.animate([
            { 
                transform: 'translate(0, 0)',
                opacity: parseFloat(particle.style.opacity)
            },
            { 
                transform: `translate(${xMovement}px, ${yMovement}px)`,
                opacity: 0
            }
        ], {
            duration: duration * 1000,
            iterations: Infinity,
            direction: 'alternate',
            easing: 'ease-in-out'
        });
    }
    
    createParticles();
    
    // ========== SERVICE BUTTONS HOVER EFFECT ==========
    const serviceButtons = document.querySelectorAll('.service-btn');
    serviceButtons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px) scale(1.05)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    // ========== TYPEWRITER EFFECT FOR HERO TITLE ==========
    function initTypewriter() {
        const heroTitle = document.querySelector('.hero-title');
        if (!heroTitle) return;
        
        const originalText = heroTitle.innerHTML;
        heroTitle.innerHTML = '';
        
        let i = 0;
        const typeWriter = setInterval(() => {
            if (i < originalText.length) {
                heroTitle.innerHTML += originalText.charAt(i);
                i++;
            } else {
                clearInterval(typeWriter);
            }
        }, 50);
    }
    
    // Uncomment to enable typewriter effect
    // initTypewriter();

    // ========== CÁC HIỆU ỨNG KHÁC GIỮ NGUYÊN ==========
    // ... (giữ nguyên các phần JavaScript khác của bạn) ...

    // ========== PAGE TRANSITION WITH LOGO SPIN EFFECT ==========
function initPageTransitions() {
    // Tạo phần tử loading nếu chưa tồn tại
    if (!document.getElementById('pageLoader')) {
        const pageLoader = document.createElement('div');
        pageLoader.id = 'pageLoader';
        pageLoader.className = 'page-transition';
        pageLoader.innerHTML = `
            <div class="loading-content">
                <img src="img/logoDG1.png" alt="DAT GROUP Loading" class="loading-logo">
                <div class="loading-text">Đang tải trang...</div>
            </div>
        `;
        document.body.appendChild(pageLoader);
    }

    const pageLoader = document.getElementById('pageLoader');
    let isTransitioning = false;

    // Bắt sự kiện click trên tất cả các link
    document.addEventListener('click', function(e) {
        const link = e.target.closest('a');
        
        if (!link) return;
        
        const href = link.getAttribute('href');
        
        // Bỏ qua các link không phải trang web khác
        if (!href || href.startsWith('#') || href.startsWith('javascript:') || 
            href.startsWith('mailto:') || href.startsWith('tel:')) {
            return;
        }
        
        // Kiểm tra xem link có trỏ đến trang khác không
        const isExternal = href.startsWith('http') && !href.includes(window.location.hostname);
        const isSamePage = href === window.location.pathname;
        
        if (!isExternal && !isSamePage && !isTransitioning) {
            e.preventDefault();
            isTransitioning = true;
            
            // Hiển thị hiệu ứng loading
            pageLoader.classList.add('active');
            
            // Chuyển hướng sau khi hiệu ứng hiển thị
            setTimeout(() => {
                window.location.href = href;
            }, 800);
        }
    });

    // Ẩn hiệu ứng loading khi trang tải xong
    window.addEventListener('load', function() {
        pageLoader.classList.remove('active');
        isTransitioning = false;
    });

    // Xử lý khi người dùng nhấn nút back/forward
    window.addEventListener('pageshow', function(event) {
        if (event.persisted) {
            pageLoader.classList.remove('active');
            isTransitioning = false;
        }
    });
}

// Gọi hàm khởi tạo
initPageTransitions();

// Preload logo để tránh nhấp nháy khi hiển thị
function preloadLogo() {
    const img = new Image();
    img.src = 'img/logoDG1.png';
}

// Thêm hiệu ứng cho các link ngoại trang
function handleExternalLinks() {
    document.querySelectorAll('a[href^="http"]').forEach(link => {
        if (!link.href.includes(window.location.hostname)) {
            link.addEventListener('click', function(e) {
                pageLoader.classList.add('active');
                setTimeout(() => {
                    // Cho phép chuyển hướng bình thường
                }, 300);
            });
        }
    });
}
});



document.addEventListener('DOMContentLoaded', function() {
    // Các code hiện tại...
    
    // Thêm các hàm mới
    initPageTransitions();
    preloadLogo();
    handleExternalLinks();
    
    // Các code hiện tại khác...
});

// ========== MOBILE MENU FIXES ==========
function initMobileMenu() {
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navbar = document.querySelector('.navbar');
    
    if (!mobileMenuBtn || !navbar) return;
    
    mobileMenuBtn.addEventListener('click', function() {
        navbar.classList.toggle('active');
        
        // Thêm/xóa class show-items để kích hoạt hiệu ứng
        if (navbar.classList.contains('active')) {
            setTimeout(() => {
                navbar.classList.add('show-items');
            }, 50);
        } else {
            navbar.classList.remove('show-items');
        }
        
        // Đổi icon
        const icon = this.querySelector('i');
        if (icon.classList.contains('fa-bars')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });
    
    // Đóng menu khi click bên ngoài
    document.addEventListener('click', function(e) {
        if (navbar.classList.contains('active') && 
            !navbar.contains(e.target) && 
            !mobileMenuBtn.contains(e.target)) {
            navbar.classList.remove('active');
            navbar.classList.remove('show-items');
            
            const icon = mobileMenuBtn.querySelector('i');
            if (icon.classList.contains('fa-times')) {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        }
    });
    
    // Đóng menu khi click vào link
    const navLinks = document.querySelectorAll('.navbar a');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navbar.classList.remove('active');
            navbar.classList.remove('show-items');
            
            const icon = mobileMenuBtn.querySelector('i');
            if (icon.classList.contains('fa-times')) {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    });
    
    // Ngăn sự kiện click trên menu lan ra ngoài
    navbar.addEventListener('click', function(e) {
        e.stopPropagation();
    });
}

// Gọi hàm khởi tạo menu mobile
initMobileMenu();