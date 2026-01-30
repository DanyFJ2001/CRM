// ========================================
// GF Solutions Demo - JavaScript
// ========================================

console.log('%c🚀 GF Solutions Demo', 'font-size: 20px; font-weight: bold;');

// ========================================
// Utilidades
// ========================================
function safeQuery(selector) {
    const element = document.querySelector(selector);
    if (!element) {
        console.warn(`⚠️ Elemento no encontrado: ${selector}`);
    }
    return element;
}

function safeQueryAll(selector) {
    return document.querySelectorAll(selector);
}

// ========================================
// Loading Screen
// ========================================
function initLoadingScreen() {
    const loadingScreen = safeQuery('#loading-screen');
    const skipBtn = safeQuery('#skip-loading');
    
    if (!loadingScreen) return;
    
    loadingScreen.style.display = 'flex';
    loadingScreen.classList.add('active');
    
    function hideLoading() {
        loadingScreen.classList.remove('active');
        setTimeout(() => {
            loadingScreen.style.display = 'none';
        }, 500);
    }
    
    // Auto-hide después de 10 segundos
    setTimeout(hideLoading, 10000);
    
    // Botón skip
    if (skipBtn) {
        skipBtn.addEventListener('click', hideLoading);
    }
    
    console.log('✅ Loading screen inicializado');
}

// ========================================
// Theme Toggle
// ========================================
function initThemeToggle() {
    const themeToggle = safeQuery('#theme-toggle');
    if (!themeToggle) return;
    
    themeToggle.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
        console.log('🎨 Tema cambiado');
    });
    
    console.log('✅ Theme toggle inicializado');
}

// ========================================
// Navbar Sticky
// ========================================
function initNavbar() {
    const navbar = safeQuery('#navbar');
    if (!navbar) return;
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            navbar.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.1)';
        } else {
            navbar.style.boxShadow = 'none';
        }
    });
    
    console.log('✅ Navbar inicializado');
}

// ========================================
// Stats Counter
// ========================================
function animateCounter(element) {
    const target = parseInt(element.getAttribute('data-target'));
    if (isNaN(target)) return;
    
    const duration = 2000;
    const step = target / (duration / 16);
    let current = 0;
    
    const timer = setInterval(() => {
        current += step;
        if (current >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current);
        }
    }, 16);
}

function initStatsCounters() {
    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const statNumbers = entry.target.querySelectorAll('[data-target]');
                statNumbers.forEach(stat => {
                    if (!stat.classList.contains('counted')) {
                        animateCounter(stat);
                        stat.classList.add('counted');
                    }
                });
            }
        });
    }, { threshold: 0.5 });
    
    safeQueryAll('.hero, .crm-stats').forEach(section => {
        if (section) statsObserver.observe(section);
    });
    
    console.log('✅ Stats counters inicializados');
}

// ========================================
// WhatsApp Bot Demo
// ========================================
const chatScenarios = [
    {
        messages: [
            { type: 'user', text: 'Hola, quisiera información sobre sus servicios', time: '10:23' },
            { type: 'bot', text: '¡Hola! 👋 Gracias por contactarnos. Soy el asistente virtual de GF Solutions. ¿Te interesa conocer sobre nuestro sistema CRM con IA?', time: '10:23' },
            { type: 'user', text: 'Sí, ¿qué incluye?', time: '10:24' },
            { type: 'bot', text: 'Nuestro sistema incluye:\n• Bot de WhatsApp inteligente\n• Clasificación automática de leads con Machine Learning\n• CRM multi-usuario\n• Landing page + sistema de agenda\n\n¿Sobre cuál módulo te gustaría más detalles?', time: '10:24' },
            { type: 'user', text: 'Me interesa el bot y el ML', time: '10:25' },
            { type: 'bot', text: '¡Excelente elección! Veo que tienes alto interés. Te estoy conectando con un asesor comercial para que te explique a detalle. ⚡', time: '10:25' }
        ]
    },
    {
        messages: [
            { type: 'user', text: 'Hola', time: '14:30' },
            { type: 'bot', text: 'Hola! ¿En qué puedo ayudarte hoy?', time: '14:30' },
            { type: 'user', text: 'Cuánto cuesta?', time: '14:31' },
            { type: 'bot', text: 'El paquete completo tiene una inversión de $1,400 USD. Incluye todos los módulos. Se paga 50% al iniciar y 50% al entregar. ¿Te gustaría agendar una reunión?', time: '14:31' },
            { type: 'user', text: 'Sí, me interesa', time: '14:32' },
            { type: 'bot', text: '¡Perfecto! Te conecto con mi equipo para coordinar la demo. 🚀', time: '14:32' }
        ]
    }
];

let currentScenarioIndex = 0;
let chatAnimationRunning = false;

function startChatDemo() {
    const chatContainer = safeQuery('#chat-container');
    if (!chatContainer || chatAnimationRunning) return;
    
    chatAnimationRunning = true;
    chatContainer.innerHTML = '';
    
    const scenario = chatScenarios[currentScenarioIndex];
    let messageIndex = 0;
    
    function showNextMessage() {
        if (messageIndex >= scenario.messages.length) {
            chatAnimationRunning = false;
            return;
        }
        
        const message = scenario.messages[messageIndex];
        
        if (message.type === 'bot') {
            // Mostrar typing indicator
            const typingDiv = document.createElement('div');
            typingDiv.className = 'chat-message bot';
            typingDiv.innerHTML = `
                <div class="typing-indicator">
                    <div class="typing-dots">
                        <div class="typing-dot"></div>
                        <div class="typing-dot"></div>
                        <div class="typing-dot"></div>
                    </div>
                </div>
            `;
            chatContainer.appendChild(typingDiv);
            chatContainer.scrollTop = chatContainer.scrollHeight;
            
            setTimeout(() => {
                typingDiv.remove();
                addMessage(message);
                messageIndex++;
                showNextMessage();
            }, 1500);
        } else {
            addMessage(message);
            messageIndex++;
            setTimeout(showNextMessage, 800);
        }
    }
    
    function addMessage(message) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `chat-message ${message.type}`;
        messageDiv.innerHTML = `
            <div class="message-bubble">${message.text.replace(/\n/g, '<br>')}</div>
            <div class="message-time">${message.time}</div>
        `;
        chatContainer.appendChild(messageDiv);
        chatContainer.scrollTop = chatContainer.scrollHeight;
    }
    
    showNextMessage();
}

function initBotDemo() {
    const restartBtn = safeQuery('#restart-chat');
    if (restartBtn) {
        restartBtn.addEventListener('click', () => {
            currentScenarioIndex = (currentScenarioIndex + 1) % chatScenarios.length;
            startChatDemo();
        });
    }
    
    // Observer para auto-start
    const botSection = safeQuery('#bot-demo');
    if (botSection) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !chatAnimationRunning) {
                    setTimeout(startChatDemo, 500);
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.2 });
        
        observer.observe(botSection);
    }
    
    console.log('✅ Bot demo inicializado');
}

// ========================================
// Machine Learning Demo
// ========================================
const leadTemplates = [
    { name: 'Carlos Mendez', message: 'Solo quiero información general', score: 25, type: 'cold' },
    { name: 'Ana Rodriguez', message: 'Me gustaría una cotización detallada', score: 75, type: 'hot' },
    { name: 'Pedro Luna', message: 'Estoy comparando opciones', score: 50, type: 'warm' },
    { name: 'Maria Torres', message: 'Necesito implementarlo YA!', score: 95, type: 'hot' },
    { name: 'Luis Garcia', message: 'Cuando tienen disponibilidad?', score: 60, type: 'warm' },
    { name: 'Sofia Vera', message: 'Solo estoy mirando precios', score: 20, type: 'cold' }
];

let mlAnimationRunning = false;

function startMLDemo() {
    if (mlAnimationRunning) return;
    
    const coldLeads = safeQuery('#cold-leads');
    const warmLeads = safeQuery('#warm-leads');
    const hotLeads = safeQuery('#hot-leads');
    const leadQueue = safeQuery('#lead-queue');
    
    if (!coldLeads || !warmLeads || !hotLeads || !leadQueue) return;
    
    mlAnimationRunning = true;
    
    // Limpiar
    coldLeads.innerHTML = '';
    warmLeads.innerHTML = '';
    hotLeads.innerHTML = '';
    safeQuery('#cold-count').textContent = '0';
    safeQuery('#warm-count').textContent = '0';
    safeQuery('#hot-count').textContent = '0';
    
    // Shuffle
    const shuffled = [...leadTemplates].sort(() => Math.random() - 0.5);
    
    // Mostrar queue
    leadQueue.innerHTML = shuffled.map(lead => `
        <div class="lead-card">
            <div class="lead-name">${lead.name}</div>
            <div class="lead-message">"${lead.message}"</div>
        </div>
    `).join('');
    
    // Procesar
    let processIndex = 0;
    const counts = { cold: 0, warm: 0, hot: 0 };
    
    function processNext() {
        if (processIndex >= shuffled.length) {
            mlAnimationRunning = false;
            return;
        }
        
        const lead = shuffled[processIndex];
        const leadCard = leadQueue.children[processIndex];
        
        if (!leadCard) {
            processIndex++;
            processNext();
            return;
        }
        
        leadCard.style.transform = 'scale(1.05)';
        leadCard.style.background = 'rgba(0, 0, 0, 0.1)';
        
        setTimeout(() => {
            const targetColumn = safeQuery(`#${lead.type}-leads`);
            if (targetColumn) {
                targetColumn.innerHTML += `
                    <div class="classified-lead">
                        <div class="lead-name">${lead.name}</div>
                        <div class="lead-score">Score: ${lead.score}/100</div>
                    </div>
                `;
                
                counts[lead.type]++;
                const countEl = safeQuery(`#${lead.type}-count`);
                if (countEl) countEl.textContent = counts[lead.type];
            }
            
            leadCard.style.opacity = '0';
            setTimeout(() => {
                leadCard.remove();
                processIndex++;
                processNext();
            }, 300);
        }, 1500);
    }
    
    processNext();
}

function initMLDemo() {
    const restartBtn = safeQuery('#restart-ml');
    if (restartBtn) {
        restartBtn.addEventListener('click', startMLDemo);
    }
    
    // Observer
    const mlSection = safeQuery('#ml-demo');
    if (mlSection) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !mlAnimationRunning) {
                    setTimeout(startMLDemo, 500);
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.2 });
        
        observer.observe(mlSection);
    }
    
    console.log('✅ ML demo inicializado');
}

// ========================================
// CRM Dashboard
// ========================================
function initCRMDashboard() {
    const tableBody = safeQuery('#leads-table-body');
    if (!tableBody) return;
    
    const leads = [
        { name: 'Carlos Vega', classification: 'hot', origin: 'WhatsApp', time: 'Hace 5 min' },
        { name: 'Ana Martinez', classification: 'warm', origin: 'Landing Page', time: 'Hace 12 min' },
        { name: 'Pedro Silva', classification: 'cold', origin: 'WhatsApp', time: 'Hace 20 min' },
        { name: 'Laura Diaz', classification: 'hot', origin: 'Referido', time: 'Hace 35 min' },
        { name: 'Roberto Cruz', classification: 'warm', origin: 'WhatsApp', time: 'Hace 1 hora' }
    ];
    
    tableBody.innerHTML = leads.map(lead => `
        <tr>
            <td>${lead.name}</td>
            <td><span class="lead-badge ${lead.classification}">${
                lead.classification === 'cold' ? 'Frío' : 
                lead.classification === 'warm' ? 'Tibio' : 'Caliente'
            }</span></td>
            <td>${lead.origin}</td>
            <td>${lead.time}</td>
            <td>
                <div class="lead-actions">
                    <button class="action-btn">Ver</button>
                    <button class="action-btn">Contactar</button>
                </div>
            </td>
        </tr>
    `).join('');
    
    // Gráficas placeholder
    const charts = ['conversionChart', 'leadDistribution'];
    charts.forEach(chartId => {
        const chart = safeQuery(`#${chartId}`);
        if (chart && chart.parentElement) {
            chart.remove();
            chart.parentElement.innerHTML += '<div style="height: 200px; display: flex; align-items: center; justify-content: center; color: #999; font-size: 14px;">📊 Gráfico</div>';
        }
    });
    
    console.log('✅ CRM dashboard inicializado');
}

// ========================================
// Landing + Calendar
// ========================================
function initLandingCalendar() {
    // Form
    const landingForm = safeQuery('#landing-form');
    if (landingForm) {
        landingForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const submitBtn = this.querySelector('.form-submit');
            if (!submitBtn) return;
            
            const originalText = submitBtn.textContent;
            submitBtn.textContent = '✓ Enviado';
            submitBtn.style.background = '#2ECC71';
            
            setTimeout(() => {
                const calendar = safeQuery('.calendar-mockup');
                if (calendar) {
                    calendar.style.transform = 'scale(1.05)';
                    setTimeout(() => calendar.style.transform = 'scale(1)', 300);
                }
            }, 500);
            
            setTimeout(() => {
                submitBtn.textContent = originalText;
                submitBtn.style.background = '';
                this.reset();
            }, 3000);
        });
    }
    
    // Calendar
    const calendarGrid = safeQuery('#calendar-grid');
    if (calendarGrid) {
        const times = [
            '09:00 AM', '10:00 AM', '11:00 AM',
            '02:00 PM', '03:00 PM', '04:00 PM',
            '05:00 PM', '06:00 PM', '07:00 PM'
        ];
        
        calendarGrid.innerHTML = times.map(time => `
            <div class="calendar-slot" data-time="${time}">${time}</div>
        `).join('');
        
        safeQueryAll('.calendar-slot').forEach(slot => {
            slot.addEventListener('click', function() {
                safeQueryAll('.calendar-slot').forEach(s => s.classList.remove('selected'));
                this.classList.add('selected');
                
                const selectedTime = safeQuery('#selected-time');
                if (selectedTime) {
                    selectedTime.textContent = `Seleccionado: ${this.dataset.time}`;
                }
                
                const confirmBtn = safeQuery('#confirm-meeting');
                if (confirmBtn) {
                    confirmBtn.classList.add('active');
                }
            });
        });
    }
    
    // Confirm button
    const confirmBtn = safeQuery('#confirm-meeting');
    if (confirmBtn) {
        confirmBtn.addEventListener('click', function() {
            if (!this.classList.contains('active')) return;
            
            this.textContent = '✓ Reunión Agendada';
            this.style.background = '#2ECC71';
            
            setTimeout(() => {
                this.textContent = 'Confirmar Reunión';
                this.style.background = '';
                this.classList.remove('active');
                safeQueryAll('.calendar-slot').forEach(s => s.classList.remove('selected'));
                const selectedTime = safeQuery('#selected-time');
                if (selectedTime) {
                    selectedTime.textContent = 'Selecciona fecha y hora';
                }
            }, 3000);
        });
    }
    
    console.log('✅ Landing + Calendar inicializado');
}

// ========================================
// Scroll Animations
// ========================================
function initScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    safeQueryAll('[data-animate]').forEach(el => {
        if (el) observer.observe(el);
    });
    
    // Smooth scroll
    safeQueryAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = safeQuery(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });
    
    console.log('✅ Scroll animations inicializadas');
}

// ========================================
// Parallax Hero
// ========================================
function initParallax() {
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const hero = safeQuery('.hero-content');
        if (hero && scrolled < window.innerHeight) {
            hero.style.transform = `translateY(${scrolled * 0.5}px)`;
            hero.style.opacity = 1 - (scrolled / window.innerHeight);
        }
    });
    
    console.log('✅ Parallax inicializado');
}

// ========================================
// Inicialización Principal
// ========================================
document.addEventListener('DOMContentLoaded', function() {
    console.log('📦 Inicializando GF Solutions Demo...');
    
    try {
        initLoadingScreen();
        initThemeToggle();
        initNavbar();
        initStatsCounters();
        initBotDemo();
        initMLDemo();
        
        setTimeout(() => {
            initCRMDashboard();
            initLandingCalendar();
            initScrollAnimations();
            initParallax();
        }, 500);
        
        console.log('✅ Demo inicializada correctamente');
    } catch (error) {
        console.error('❌ Error al inicializar:', error);
    }
});

// Performance
window.addEventListener('load', () => {
    const loadTime = performance.now();
    console.log(`⚡ Demo cargada en ${Math.round(loadTime)}ms`);
});

// ========================================
// Bot Scheduling Demo
// ========================================
const schedulingMessages = [
    { type: 'user', text: 'Hola, me gustaría agendar una reunión', time: '14:20' },
    { type: 'bot', text: '¡Por supuesto! 📅 Déjame mostrarte las disponibilidades. ¿Qué día te viene mejor?', time: '14:20' },
    { type: 'user', text: 'Esta semana si se puede', time: '14:21' },
    { type: 'bot', text: 'Perfecto! Tengo disponibilidad:\n• Jueves 30 - 10:00 AM\n• Jueves 30 - 3:00 PM\n• Viernes 31 - 11:00 AM\n\n¿Cuál prefieres?', time: '14:21' },
    { type: 'user', text: 'Jueves 3pm está perfecto', time: '14:22' },
    { type: 'bot', text: '✅ ¡Listo! Reunión agendada:\n\n📅 Jueves 30 de Enero\n🕒 3:00 PM\n⏱️ Duración: 30 minutos\n\nTe enviaré un recordatorio 24h antes por email. ¡Nos vemos!', time: '14:22' }
];

let schedulingAnimationRunning = false;

function startSchedulingDemo() {
    const schedulingChat = safeQuery('#scheduling-chat');
    if (!schedulingChat || schedulingAnimationRunning) return;
    
    schedulingAnimationRunning = true;
    schedulingChat.innerHTML = '';
    
    // Limpiar slots de calendario
    ['mon', 'tue', 'wed', 'thu', 'fri'].forEach(day => {
        const slots = safeQuery(`#schedule-slots-${day}`);
        if (slots) slots.innerHTML = '';
    });
    
    // Pre-llenar algunos slots como ocupados
    const prefilledSlots = {
        mon: ['9:00 AM', '2:00 PM'],
        tue: ['10:00 AM', '4:00 PM'],
        wed: ['11:00 AM', '3:00 PM'],
        thu: ['9:00 AM'],
        fri: ['2:00 PM', '4:00 PM']
    };
    
    Object.entries(prefilledSlots).forEach(([day, times]) => {
        const slotsContainer = safeQuery(`#schedule-slots-${day}`);
        if (slotsContainer) {
            times.forEach(time => {
                const slot = document.createElement('div');
                slot.className = 'time-slot booked';
                slot.textContent = time;
                slotsContainer.appendChild(slot);
            });
        }
    });
    
    let messageIndex = 0;
    
    function showNextSchedulingMessage() {
        if (messageIndex >= schedulingMessages.length) {
            // Animación final: agregar cita al calendario
            setTimeout(() => {
                const thuSlots = safeQuery('#schedule-slots-thu');
                if (thuSlots) {
                    const newSlot = document.createElement('div');
                    newSlot.className = 'time-slot new-booking';
                    newSlot.textContent = '3:00 PM - Reunión';
                    thuSlots.appendChild(newSlot);
                }
            }, 1000);
            
            schedulingAnimationRunning = false;
            return;
        }
        
        const message = schedulingMessages[messageIndex];
        
        if (message.type === 'bot') {
            // Typing indicator
            const typingDiv = document.createElement('div');
            typingDiv.className = 'chat-message bot';
            typingDiv.innerHTML = `
                <div class="typing-indicator">
                    <div class="typing-dots">
                        <div class="typing-dot"></div>
                        <div class="typing-dot"></div>
                        <div class="typing-dot"></div>
                    </div>
                </div>
            `;
            schedulingChat.appendChild(typingDiv);
            schedulingChat.scrollTop = schedulingChat.scrollHeight;
            
            setTimeout(() => {
                typingDiv.remove();
                addSchedulingMessage(message);
                messageIndex++;
                showNextSchedulingMessage();
            }, 1200);
        } else {
            addSchedulingMessage(message);
            messageIndex++;
            setTimeout(showNextSchedulingMessage, 700);
        }
    }
    
    function addSchedulingMessage(message) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `chat-message ${message.type}`;
        messageDiv.innerHTML = `
            <div class="message-bubble">${message.text.replace(/\n/g, '<br>')}</div>
            <div class="message-time">${message.time}</div>
        `;
        schedulingChat.appendChild(messageDiv);
        schedulingChat.scrollTop = schedulingChat.scrollHeight;
    }
    
    showNextSchedulingMessage();
}

function initSchedulingDemo() {
    const restartBtn = safeQuery('#restart-scheduling');
    if (restartBtn) {
        restartBtn.addEventListener('click', startSchedulingDemo);
    }
    
    const section = safeQuery('#scheduling-demo');
    if (section) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !schedulingAnimationRunning) {
                    setTimeout(startSchedulingDemo, 500);
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.2 });
        
        observer.observe(section);
    }
    
    console.log('✅ Scheduling demo inicializado');
}

// ========================================
// Bot Learning Demo
// ========================================
function startLearningDemo() {
    // Animar círculos de progreso
    animateProgressCircle('accuracy-circle', 'accuracy-value', 78, '%');
    animateProgressCircle('interactions-circle', 'interactions-value', 1247, '');
    animateProgressCircle('improvement-circle', 'improvement-value', 45, '+', '%');
    
    // Llenar pasos del proceso
    const learningSteps = safeQuery('#learning-steps');
    if (learningSteps) {
        const steps = [
            { icon: '📊', title: 'Recopilando datos', text: 'Analizando 1,247 conversaciones...' },
            { icon: '🔍', title: 'Identificando patrones', text: 'Detectados 23 patrones de éxito' },
            { icon: '🧠', title: 'Entrenando modelo', text: 'Precisión actual: 78%' },
            { icon: '✨', title: 'Optimizando respuestas', text: 'Mejora de 45% vs Semana 1' },
            { icon: '🎯', title: 'Listo para producción', text: 'Bot aprendiendo continuamente' }
        ];
        
        learningSteps.innerHTML = steps.map(step => `
            <div class="process-step">
                <div class="process-icon">${step.icon}</div>
                <div class="process-text">
                    <h4>${step.title}</h4>
                    <p>${step.text}</p>
                </div>
            </div>
        `).join('');
    }
}

function animateProgressCircle(circleId, valueId, targetValue, prefix = '', suffix = '') {
    const circle = safeQuery(`#${circleId}`);
    const valueEl = safeQuery(`#${valueId}`);
    
    if (!circle || !valueEl) return;
    
    const circumference = 326.73;
    const targetOffset = circumference - (targetValue / 100) * circumference;
    
    // Animar círculo
    setTimeout(() => {
        circle.style.strokeDashoffset = targetOffset;
    }, 300);
    
    // Animar valor
    let current = 0;
    const increment = targetValue / 60;
    const timer = setInterval(() => {
        current += increment;
        if (current >= targetValue) {
            valueEl.textContent = prefix + Math.round(targetValue) + suffix;
            clearInterval(timer);
        } else {
            valueEl.textContent = prefix + Math.round(current) + suffix;
        }
    }, 30);
}

function initLearningDemo() {
    const restartBtn = safeQuery('#restart-learning');
    if (restartBtn) {
        restartBtn.addEventListener('click', () => {
            // Reset círculos
            ['accuracy', 'interactions', 'improvement'].forEach(id => {
                const circle = safeQuery(`#${id}-circle`);
                const value = safeQuery(`#${id}-value`);
                if (circle) circle.style.strokeDashoffset = '326.73';
                if (value) value.textContent = id === 'improvement' ? '+0%' : '0' + (id === 'accuracy' ? '%' : '');
            });
            
            // Reiniciar animación
            setTimeout(startLearningDemo, 100);
        });
    }
    
    const section = safeQuery('#learning-demo');
    if (section) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    startLearningDemo();
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.2 });
        
        observer.observe(section);
    }
    
    console.log('✅ Learning demo inicializado');
}

// Agregar a la inicialización principal
document.addEventListener('DOMContentLoaded', function() {
    setTimeout(() => {
        initSchedulingDemo();
        initLearningDemo();
    }, 1000);
});