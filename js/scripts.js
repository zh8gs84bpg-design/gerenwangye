/* 科技感个人网页脚本 - 实现交互功能 */

// DOM加载完成后执行
document.addEventListener('DOMContentLoaded', function() {
    // 初始化AOS动画
    initAOS();
    
    // 初始化粒子背景
    initParticles();
    
    // 初始化导航栏
    initNavbar();
    
    // 初始化表单
    initForm();
    
    // 初始化平滑滚动
    initSmoothScroll();
});

// 初始化AOS动画
function initAOS() {
    // 配置AOS动画
    AOS.init({
        duration: 1000,
        easing: 'ease-in-out',
        once: true,
        mirror: false,
        offset: 100
    });
}

// 初始化粒子背景
function initParticles() {
    // 检查particles.js是否已加载
    if (typeof particlesJS !== 'undefined') {
        particlesJS('particles-js', {
            particles: {
                number: {
                    value: 80,
                    density: {
                        enable: true,
                        value_area: 800
                    }
                },
                color: {
                    value: '#36D1DC'
                },
                shape: {
                    type: 'circle',
                    stroke: {
                        width: 0,
                        color: '#000000'
                    },
                    polygon: {
                        nb_sides: 5
                    }
                },
                opacity: {
                    value: 0.5,
                    random: true,
                    anim: {
                        enable: false,
                        speed: 1,
                        opacity_min: 0.1,
                        sync: false
                    }
                },
                size: {
                    value: 3,
                    random: true,
                    anim: {
                        enable: false,
                        speed: 40,
                        size_min: 0.1,
                        sync: false
                    }
                },
                line_linked: {
                    enable: true,
                    distance: 150,
                    color: '#5B86E5',
                    opacity: 0.4,
                    width: 1
                },
                move: {
                    enable: true,
                    speed: 2,
                    direction: 'none',
                    random: false,
                    straight: false,
                    out_mode: 'out',
                    bounce: false,
                    attract: {
                        enable: false,
                        rotateX: 600,
                        rotateY: 1200
                    }
                }
            },
            interactivity: {
                detect_on: 'canvas',
                events: {
                    onhover: {
                        enable: true,
                        mode: 'grab'
                    },
                    onclick: {
                        enable: true,
                        mode: 'push'
                    },
                    resize: true
                },
                modes: {
                    grab: {
                        distance: 140,
                        line_linked: {
                            opacity: 0.8
                        }
                    },
                    bubble: {
                        distance: 400,
                        size: 40,
                        duration: 2,
                        opacity: 8,
                        speed: 3
                    },
                    repulse: {
                        distance: 200,
                        duration: 0.4
                    },
                    push: {
                        particles_nb: 4
                    },
                    remove: {
                        particles_nb: 2
                    }
                }
            },
            retina_detect: true
        });
    }
}

// 初始化导航栏
function initNavbar() {
    const navbar = document.getElementById('navbar');
    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.querySelector('.nav-links');
    
    // 滚动监听 - 导航栏样式变化
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
    
    // 移动端菜单切换
    menuToggle.addEventListener('click', function() {
        navLinks.classList.toggle('active');
        
        // 切换菜单图标
        const icon = menuToggle.querySelector('i');
        if (navLinks.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });
    
    // 点击导航链接关闭菜单
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', function() {
            navLinks.classList.remove('active');
            const icon = menuToggle.querySelector('i');
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        });
    });
}

// 初始化表单
function initForm() {
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            
            // 获取表单数据
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const message = document.getElementById('message').value;
            const submitButton = contactForm.querySelector('button[type="submit"]');
            
            // 简单的表单验证
            if (!name || !email || !message) {
                alert('请填写完整的表单信息。');
                return;
            }
            
            // 保存原始按钮文本
            const originalButtonText = submitButton.innerHTML;
            
            try {
                // 显示加载状态
                submitButton.innerHTML = '<i class="fas fa-spinner fa-spin"></i> 发送中...';
                submitButton.disabled = true;
                
                // 发送请求到后端API
                const response = await fetch('/api/contact', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({ name, email, message }),
                });
                
                const result = await response.json();
                
                if (response.ok) {
                    alert('消息发送成功！我们会尽快与您联系。');
                    contactForm.reset();
                } else {
                    alert(result.message || '发送失败，请稍后重试。');
                }
            } catch (error) {
                console.error('Error sending message:', error);
                alert('发送失败，请稍后重试。');
            } finally {
                // 恢复按钮状态
                submitButton.innerHTML = originalButtonText;
                submitButton.disabled = false;
            }
        });
    }
}

// 初始化平滑滚动
function initSmoothScroll() {
    // 为所有锚点链接添加平滑滚动
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                // 计算滚动位置，考虑导航栏高度
                const navbarHeight = 70;
                const targetPosition = targetElement.offsetTop - navbarHeight;
                
                // 平滑滚动
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// 动态添加技能进度条动画
function animateSkillProgress() {
    const skillCards = document.querySelectorAll('.skill-card');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // 为可见的技能卡片添加动画
                const progressFills = entry.target.querySelectorAll('.progress-fill');
                progressFills.forEach(fill => {
                    const width = fill.style.width;
                    fill.style.width = '0%';
                    setTimeout(() => {
                        fill.style.width = width;
                    }, 300);
                });
                
                // 停止观察已处理的元素
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.5
    });
    
    // 观察所有技能卡片
    skillCards.forEach(card => {
        observer.observe(card);
    });
}

// 延迟初始化技能进度条动画，确保DOM已完全加载
setTimeout(animateSkillProgress, 1000);

// 添加页面加载动画
document.addEventListener('DOMContentLoaded', function() {
    // 添加页面淡入效果
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

// 监听窗口大小变化，重新调整粒子背景
window.addEventListener('resize', function() {
    // 延迟执行，避免频繁触发
    clearTimeout(window.resizeTimer);
    window.resizeTimer = setTimeout(function() {
        // 重新初始化粒子背景
        if (typeof particlesJS !== 'undefined') {
            particlesJS.repaint();
        }
    }, 250);
});