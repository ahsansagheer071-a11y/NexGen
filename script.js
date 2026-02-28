const toolsData = [
    { name: "ChatGPT", url: "https://chat.openai.com", category: "Chat AI", price: "Freemium", desc: "The most popular AI chatbot by OpenAI for conversations, coding, and creative tasks." },
    { name: "Gemini", url: "https://gemini.google.com", category: "Chat AI", price: "Freemium", desc: "Google's powerful multimodal AI model integrated with Workspace and Search." },
    { name: "Claude", url: "https://claude.ai", category: "Chat AI", price: "Freemium", desc: "Anthropic's helpful, harmless, and honest AI assistant with large context windows." },
    { name: "Grok", url: "https://grok.x.ai", category: "Chat AI", price: "Paid", desc: "Elon Musk's xAI initiative designed for witty and real-time information access." },
    { name: "Perplexity AI", url: "https://www.perplexity.ai", category: "Chat AI", price: "Freemium", desc: "An AI-powered search engine that provides direct answers with citations." },
    { name: "Midjourney", url: "https://www.midjourney.com", category: "Image AI", price: "Paid", desc: "Top-tier AI image generator known for artistic and high-quality visuals." },
    { name: "DALL·E", url: "https://openai.com/dall-e", category: "Image AI", price: "Paid", desc: "OpenAI's latest DALL-E 3 model for creating realistic images from text." },
    { name: "Leonardo AI", url: "https://leonardo.ai", category: "Image AI", price: "Freemium", desc: "Full-stack AI production platform for high-resolution image generation." },
    { name: "Runway ML", url: "https://runwayml.com", category: "Video AI", price: "Freemium", desc: "Next-gen creative suite for video editing and generation using AI." },
    { name: "Pika Labs", url: "https://pika.art", category: "Video AI", price: "Freemium", desc: "An idea-to-video platform that sets your creativity in motion." },
    { name: "Synthesia", url: "https://www.synthesia.io", category: "Video AI", price: "Paid", desc: "Create professional AI videos with human avatars in minutes." },
    { name: "ElevenLabs", url: "https://elevenlabs.io", category: "Productivity AI", price: "Freemium", desc: "Leading AI voice generator and text-to-speech software." },
    { name: "Notion AI", url: "https://www.notion.so", category: "Productivity AI", price: "Paid", desc: "AI features integrated into Notion for writing, summarizing, and organizing." },
    { name: "Grammarly AI", url: "https://www.grammarly.com", category: "Productivity AI", price: "Freemium", desc: "AI writing assistant for grammar, tone, and conciseness improvement." },
    { name: "Jasper AI", url: "https://www.jasper.ai", category: "Productivity AI", price: "Paid", desc: "AI content platform for marketing teams to create blog posts and ads." },
    { name: "Copy.ai", url: "https://www.copy.ai", category: "Productivity AI", price: "Freemium", desc: "AI marketing platform for faster content creation and workflows." },
    { name: "Canva AI", url: "https://www.canva.com", category: "Image AI", price: "Freemium", desc: "Magic Design tools in Canva for effortless visual content creation." },
    { name: "GitHub Copilot", url: "https://github.com/features/copilot", category: "Coding AI", price: "Paid", desc: "The world's most widely used AI developer tool for code autocomplete." },
    { name: "Tabnine", url: "https://www.tabnine.com", category: "Coding AI", price: "Freemium", desc: "AI assistant for software developers that provides context-aware completions." },
    { name: "Replit AI", url: "https://replit.com", category: "Coding AI", price: "Paid", desc: "Cloud-based IDE with integrated AI for building and deploying apps." },
    { name: "Cursor AI", url: "https://cursor.sh", category: "Coding AI", price: "Paid", desc: "An AI-native code editor designed for pair programming with AI." },
    { name: "DeepSeek", url: "https://www.deepseek.com", category: "Coding AI", price: "Free", desc: "Open-source high-performance AI models for coding and chat." },
    { name: "Stable Diffusion", url: "https://stability.ai", category: "Image AI", price: "Free", desc: "Open-source latent text-to-image diffusion model." },
    { name: "Luma AI", url: "https://lumalabs.ai", category: "Video AI", price: "Freemium", desc: "3D capture and video generation using neural rendering technology." },
    { name: "Tome AI", url: "https://tome.app", category: "Productivity AI", price: "Freemium", desc: "AI-powered storytelling and presentation generator." },
    { name: "Fireflies AI", url: "https://fireflies.ai", category: "Productivity AI", price: "Freemium", desc: "AI meeting assistant that records, transcribes, and searches conversations." },
    { name: "Otter AI", url: "https://otter.ai", category: "Productivity AI", price: "Freemium", desc: "Real-time AI transcription and meeting notes for teams." },
    { name: "Zapier AI", url: "https://zapier.com", category: "Productivity AI", price: "Paid", desc: "Automate workflows between thousands of apps using AI logic." },
    { name: "Microsoft Copilot", url: "https://copilot.microsoft.com", category: "Chat AI", price: "Free", desc: "Microsoft's everyday AI companion integrated into Windows and Office." },
    { name: "Adobe Firefly", url: "https://firefly.adobe.com", category: "Image AI", price: "Paid", desc: "Adobe's creative generative AI for professional content creation." }
];

document.addEventListener('DOMContentLoaded', () => {
    const grid = document.querySelector('.tools-grid');
    const searchInput = document.querySelector('.search-bar');
    const catButtons = document.querySelectorAll('.cat-btn');
    const themeBtn = document.querySelector('.theme-toggle');
    const modal = document.querySelector('.modal');
    const closeModal = document.querySelector('.close-modal');

    // Render Tools
    function renderTools(filter = 'All', search = '') {
        grid.innerHTML = '';
        const filtered = toolsData.filter(tool => {
            const matchesCat = filter === 'All' || tool.category === filter;
            const matchesSearch = tool.name.toLowerCase().includes(search.toLowerCase());
            return matchesCat && matchesSearch;
        });

        filtered.forEach(tool => {
            const card = document.createElement('div');
            card.className = 'tool-card glass fade-in';
            card.innerHTML = `
                <div class="tool-header">
                    <span class="tool-category">${tool.category}</span>
                    <span class="price-tag">${tool.price}</span>
                </div>
                <h3 class="tool-name">${tool.name}</h3>
                <p class="tool-desc">${tool.desc}</p>
                <div class="tool-actions">
                    <a href="${tool.url}" target="_blank" class="btn-small btn-try">Try Now</a>
                    <button class="btn-small btn-details" onclick="showDetails('${tool.name}')">Details</button>
                </div>
            `;
            grid.appendChild(card);
        });

        // Trigger animations
        setTimeout(() => {
            document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));
        }, 100);
    }

    // Search Logic
    searchInput.addEventListener('input', (e) => {
        const activeCat = document.querySelector('.cat-btn.active').textContent;
        renderTools(activeCat, e.target.value);
    });

    // Filter Logic
    catButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            catButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            renderTools(btn.textContent, searchInput.value);
        });
    });

    // Dark Mode Logic
    themeBtn.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const nextTheme = currentTheme === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', nextTheme);
        themeBtn.innerHTML = nextTheme === 'dark' ? '☀️' : '🌙';
    });

    // Stats Counter Animation
    const counters = document.querySelectorAll('.counter');
    const statSection = document.querySelector('.stats');
    let animated = false;

    const animateStats = () => {
        counters.forEach(counter => {
            const target = +counter.getAttribute('data-target');
            const inc = target / 100;
            let current = 0;

            const update = () => {
                if (current < target) {
                    current += inc;
                    counter.innerText = Math.ceil(current) + (counter.id === 'stat-tools' ? '+' : '');
                    setTimeout(update, 20);
                } else {
                    counter.innerText = target + (counter.id === 'stat-tools' ? '+' : '');
                }
            };
            update();
        });
    };

    // Intersection Observer for animations
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('appear');
                if (entry.target.classList.contains('stats') && !animated) {
                    animateStats();
                    animated = true;
                }
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.fade-in, .stats').forEach(el => observer.observe(el));

    // Initial Render
    renderTools();
});

// Modal Detail Logic (Global for onclick)
function showDetails(name) {
    const tool = toolsData.find(t => t.name === name);
    const modal = document.querySelector('.modal');
    modal.querySelector('h2').innerText = tool.name;
    modal.querySelector('.modal-desc').innerText = tool.desc;
    modal.querySelector('.modal-cat').innerText = `Category: ${tool.category}`;
    modal.querySelector('.modal-price').innerText = `Pricing: ${tool.price}`;
    modal.querySelector('.modal-btn').href = tool.url;
    modal.style.display = 'flex';
}

function closeModal() {
    document.querySelector('.modal').style.display = 'none';
}

window.onclick = (event) => {
    const modal = document.querySelector('.modal');
    if (event.target == modal) {
        modal.style.display = 'none';
    }
};
