import os
import re

# Directory containing the blog posts
BLOGS_DIR = "/home/aurelius/Documents/Final CyberNeurix/CNX Public/blogs/blog"

# Standardized Tubelight Navbar HTML
NAVBAR_HTML_JS = """
<header id=\"tubelight-header\" class=\"tubelight-final-instance w-full z-[9999] fixed lg:top-0 lg:bottom-auto bottom-0 top-auto left-0\" style=\"bottom: 0 !important; top: auto !important; position: fixed !important; display: flex !important;\">
    <nav id=\"navbar-menu\" class=\"tubelight-navbar\">
        <div class=\"tubelight-navbar-container\">
            <div class=\"tubelight-nav-item\" data-nav-item=\"home\">
                <a href=\"https://www.cyberneurix.com\" class=\"tubelight-nav-link\" data-name=\"Home\">
                    <svg class=\"tubelight-nav-icon\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z\"></path><polyline points=\"9 22 9 12 15 12 15 22\"></polyline></svg>
                    <span class=\"tubelight-nav-text\">Home</span>
                    <div class=\"tubelight-lamp\"><div class=\"tubelight-lamp-bar\"></div><div class=\"tubelight-lamp-glow-1\"></div><div class=\"tubelight-lamp-glow-2\"></div><div class=\"tubelight-lamp-glow-3\"></div></div>
                </a>
            </div>
            <div class=\"tubelight-nav-item has-dropdown\" data-nav-item=\"cybersecurity\">
                <a href=\"https://cybersecurity.cyberneurix.com\" class=\"tubelight-nav-link\" data-name=\"Cybersecurity\">
                    <svg class=\"tubelight-nav-icon\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z\"></path></svg>
                    <span class=\"tubelight-nav-text\">Cybersecurity</span>
                    <div class=\"tubelight-lamp\"><div class=\"tubelight-lamp-bar\"></div><div class=\"tubelight-lamp-glow-1\"></div><div class=\"tubelight-lamp-glow-2\"></div><div class=\"tubelight-lamp-glow-3\"></div></div>
                </a>
                <div class=\"tubelight-dropdown-wrapper\">
                    <div class=\"tubelight-dropdown\" id=\"cybersecurity-dropdown\">
                        <a href=\"https://cybersecurity.cyberneurix.com/knowledge-base\" class=\"tubelight-dropdown-item\"><span>Knowledge Base</span></a>
                        <a href=\"https://cybersecurity.cyberneurix.com/news-and-threat-reports\" class=\"tubelight-dropdown-item\"><span>News \u0026 Threat Reports</span></a>
                        <a href=\"https://cybersecurity.cyberneurix.com/podcasts-and-perspectives\" class=\"tubelight-dropdown-item\"><span>Podcasts \u0026 Perspectives</span></a>
                        <a href=\"https://cybersecurity.cyberneurix.com/tutorials-and-labs\" class=\"tubelight-dropdown-item\"><span>Tutorials \u0026 Labs</span></a>
                        <a href=\"https://cybersecurity.cyberneurix.com/cnis\" class=\"tubelight-dropdown-item\"><span>Enter CNIS</span></a>
                    </div>
                </div>
            </div>
            <div class=\"tubelight-nav-item has-dropdown\" data-nav-item=\"neurotechnology\">
                <a href=\"https://neurotechnology.cyberneurix.com\" class=\"tubelight-nav-link\" data-name=\"Neurotechnology\">
                    <svg class=\"tubelight-nav-icon\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96.44 2.5 2.5 0 0 1-2.96-3.08 3 3 0 0 1-.34-5.58 2.5 2.5 0 0 1 1.32-4.24 2.5 2.5 0 0 1 4.44-2.54Z\"></path><path d=\"M14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 4.96.44 2.5 2.5 0 0 0 2.96-3.08 3 3 0 0 0 .34-5.58 2.5 2.5 0 0 0-1.32-4.24 2.5 2.5 0 0 0-4.44-2.54Z\"></path></svg>
                    <span class=\"tubelight-nav-text\">NeuroTechnology</span>
                    <div class=\"tubelight-lamp\"><div class=\"tubelight-lamp-bar\"></div><div class=\"tubelight-lamp-glow-1\"></div><div class=\"tubelight-lamp-glow-2\"></div><div class=\"tubelight-lamp-glow-3\"></div></div>
                </a>
                <div class=\"tubelight-dropdown-wrapper\">
                    <div class=\"tubelight-dropdown\" id=\"neurotechnology-dropdown\">
                        <a href=\"https://neurotechnology.cyberneurix.com/research-and-breakthroughs\" class=\"tubelight-dropdown-item\"><span>Research \u0026 Breakthroughs</span></a>
                        <a href=\"https://neurotechnology.cyberneurix.com/bcis\" class=\"tubelight-dropdown-item\"><span>Brain-Computer Interfaces</span></a>
                        <a href=\"https://neurotechnology.cyberneurix.com/neural-frontier\" class=\"tubelight-dropdown-item\"><span>Neural Frontier</span></a>
                    </div>
                </div>
            </div>
            <div class=\"tubelight-nav-item\" data-nav-item=\"blogs\">
                <a href=\"https://blogs.cyberneurix.com\" class=\"tubelight-nav-link active\" data-name=\"Blogs\">
                    <svg class=\"tubelight-nav-icon\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z\"></path><polyline points=\"14 2 14 8 20 8\"></polyline></svg>
                    <span class=\"tubelight-nav-text\">Blogs</span>
                    <div class=\"tubelight-lamp\"><div class=\"tubelight-lamp-bar\"></div><div class=\"tubelight-lamp-glow-1\"></div><div class=\"tubelight-lamp-glow-2\"></div><div class=\"tubelight-lamp-glow-3\"></div></div>
                </a>
            </div>
            <div class=\"tubelight-nav-item\" data-nav-item=\"pulse\">
                <a href=\"https://pulse.cyberneurix.com/\" class=\"tubelight-nav-link\" data-name=\"Pulse\">
                    <svg class=\"tubelight-nav-icon\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><polyline points=\"22 12 18 12 15 21 9 3 6 12 2 12\"></polyline></svg>
                    <span class=\"tubelight-nav-text\">Pulse</span>
                    <div class=\"tubelight-lamp\"><div class=\"tubelight-lamp-bar\"></div><div class=\"tubelight-lamp-glow-1\"></div><div class=\"tubelight-lamp-glow-2\"></div><div class=\"tubelight-lamp-glow-3\"></div></div>
                </a>
            </div>
        </div>
    </nav>
    <div class=\"absolute top-4 left-4 z-30\">
        <a href=\"https://cyberneurix.com/\" class=\"logo-container flex items-center no-underline\" style=\"display:flex !important; align-items:center !important; flex-wrap:nowrap !important; width:max-content;\">
            <img src=\"https://cyberneurix.com/assets/cn.webp\" alt=\"CyberNeurix logo\" width=\"120\" height=\"40\" style=\"width:120px; height:auto\" />
            <div class=\"logo-text-group ml-4 border-l border-white/20 pl-4\">
                <span class=\"text-xl md:text-2xl font-bold bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent uppercase tracking-tighter leading-none\">CyberNeurix</span>
                <span class=\"text-[10px] tracking-[0.3em] font-black text-white/50 uppercase leading-none mt-1\">BLOGS</span>
            </div>
        </a>
    </div>
</header>
"""

INDICATOR_HTML_JS = """
<div id=\"readingIndicator\" class=\"fixed z-[99999] flex items-center transition-all duration-500 xl:flex-col xl:right-8 xl:top-1/2 xl:-translate-y-1/2 xl:gap-6 xl:bottom-auto xl:left-auto bottom-24 right-6 flex-row-reverse gap-4 bg-zinc-950/95 backdrop-blur-3xl p-3 px-5 rounded-full border border-white/30 shadow-[0_20px_50px_rgba(0,0,0,1)] xl:p-0 xl:border-none xl:shadow-none\" style=\"display: flex !important; visibility: visible !important; opacity: 1 !important; position: fixed !important;\">
    <div id=\"readingIndicatorText\" class=\"text-purple-400 font-mono text-[10px] xl:text-sm font-black xl:rotate-90 xl:mb-12 whitespace-nowrap tracking-[0.2em] uppercase drop-shadow-[0_0_12px_rgba(168,85,247,0.8)]\">
        0% INTEL READ
    </div>
    <div class=\"bg-zinc-800/50 relative rounded-full overflow-hidden backdrop-blur-md border border-white/20 xl:w-[2px] xl:h-64 w-[2px] h-12 xl:rotate-0 -rotate-90\">
        <div id=\"readingIndicatorFill\" class=\"absolute top-0 left-0 w-full h-full bg-gradient-to-b from-purple-500 via-violet-500 to-cyan-500 origin-top shadow-[0_0_20px_rgba(168,85,247,0.8)] transition-transform duration-100 ease-out\" style=\"transform: scaleY(0);\"></div>
    </div>
    <div id=\"readingIndicatorStatus\" class=\"w-2 h-2 xl:w-3 xl:h-3 rounded-full transition-all duration-500 bg-zinc-800 border border-white/30 shadow-[0_0_10px_rgba(255,255,255,0.1)]\"></div>
</div>
"""

STYLE_TAG = """
<style id="tubelight-styles">
body > header:not(#tubelight-header), 
body > div > header:not(#tubelight-header) { 
    display: none !important; 
    visibility: hidden !important; 
    height: 0 !important;
}
.tubelight-nav-icon { display: block !important; width: 20px !important; height: 20px !important; }
.tubelight-dropdown-icon { display: block !important; width: 16px !important; height: 16px !important; margin-right: 8px; }
.tubelight-nav-item { position: relative !important; }
.tubelight-dropdown-wrapper { 
    pointer-events: none; 
    opacity: 0; 
    transform: translateY(10px); 
    transition: all 0.3s ease; 
    visibility: hidden; 
    position: absolute !important;
    z-index: 10000 !important;
}
.tubelight-nav-item.mobile-open .tubelight-dropdown-wrapper { 
    pointer-events: auto !important; 
    opacity: 1 !important; 
    transform: translateY(0) !important; 
    visibility: visible !important; 
}
@media (max-width: 1023px) {
    #tubelight-header { bottom: 0 !important; top: auto !important; position: fixed !important; display: flex !important; }
    .tubelight-dropdown-wrapper { bottom: 100% !important; top: auto !important; padding-bottom: 15px !important; }
}
@media (min-width: 1024px) {
    #tubelight-header { top: 0 !important; bottom: auto !important; position: fixed !important; display: flex !important; }
    .tubelight-nav-item:hover .tubelight-dropdown-wrapper { pointer-events: auto !important; opacity: 1 !important; transform: translateY(0) !important; visibility: visible !important; }
}
</style>
"""

def generate_script(is_landing):
    indicator_inject = "" if is_landing else f"if (!document.getElementById('readingIndicator')) {{ document.body.insertAdjacentHTML('beforeend', `{INDICATOR_HTML_JS}`); setupIndicatorLogic(); }}"
    indicator_check = "" if is_landing else "|| !document.getElementById('readingIndicator')"
    
    return f"""
<script src="https://cdn.tailwindcss.com"></script>
<script id="tubelight-logic">
(function() {{
    const NAVBAR_HTML = `{NAVBAR_HTML_JS}`;

    const injectUI = () => {{
        if (!document.getElementById('tubelight-header')) {{
            document.body.insertAdjacentHTML('afterbegin', NAVBAR_HTML);
            setupNavLogic();
        }}
        {indicator_inject}
        document.body.setAttribute('data-tubelight-active', 'true');
    }};

    const setupNavLogic = () => {{
        const navItems = document.querySelectorAll('.tubelight-nav-item.has-dropdown');
        navItems.forEach(item => {{
            const link = item.querySelector('.tubelight-nav-link');
            link.onclick = (e) => {{
                if (window.innerWidth < 1024) {{
                    e.preventDefault();
                    e.stopPropagation();
                    const isOpen = item.classList.contains('mobile-open');
                    navItems.forEach(i => i.classList.remove('mobile-open'));
                    if (!isOpen) item.classList.add('mobile-open');
                }}
            }};
        }});
        document.addEventListener('click', (e) => {{
            if (!e.target.closest('.tubelight-nav-item')) {{
                navItems.forEach(i => i.classList.remove('mobile-open'));
            }}
        }});
    }};

    const setupIndicatorLogic = () => {{
        const fill = document.getElementById('readingIndicatorFill');
        const text = document.getElementById('readingIndicatorText');
        const update = () => {{
            const winScroll = window.pageYOffset || document.documentElement.scrollTop;
            const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            const scrolled = height > 0 ? (winScroll / height) : 0;
            const percent = Math.min(100, Math.max(0, Math.round(scrolled * 100)));
            if (fill) fill.style.transform = `scaleY(${{scrolled}})`;
            if (text) text.innerText = `${{percent}}% INTEL READ`;
        }};
        window.addEventListener('scroll', update, {{ passive: true }});
        window.addEventListener('resize', update, {{ passive: true }});
        update();
    }};

    // THE cPANEL PULSE: Extended to 10 seconds for slow mobile hydration
    let pulseCount = 0;
    const pulse = setInterval(() => {{
        injectUI();
        pulseCount++;
        if (pulseCount > 50) clearInterval(pulse);
    }}, 200);

    const observer = new MutationObserver((mutations) => {{
        if (!document.getElementById('tubelight-header') {indicator_check}) {{
            injectUI();
        }}
    }});
    observer.observe(document.body, {{ childList: true }});

    injectUI();
}})();
</script>
"""

def process_file(filepath, is_landing=False):
    print(f"Applying cPanel-Hardened Injection to {filepath}...")
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()

    # 1. CLEANUP
    content = re.sub(r'<header id="tubelight-header".*?/header>', '', content, flags=re.DOTALL)
    content = re.sub(r'<style id="tubelight-styles".*?/style>', '', content, flags=re.DOTALL)
    content = re.sub(r'<div id="readingIndicator".*?</div>', '', content, flags=re.DOTALL)
    content = re.sub(r'<script id="tubelight-logic".*?/script>', '', content, flags=re.DOTALL)
    content = re.sub(r'<script src="https://cdn\.tailwindcss\.com">.*?</script>', '', content, flags=re.DOTALL)

    # 3. INJECT
    content = content.replace('</head>', STYLE_TAG + '</head>')
    content = content.replace('</body>', generate_script(is_landing) + '</body>')

    with open(filepath, 'w', encoding='utf-8') as f:
        f.write(content)

def main():
    for root, dirs, files in os.walk(BLOGS_DIR):
        if 'index.html' in files:
            filepath = os.path.join(root, 'index.html')
            process_file(filepath, is_landing=False)
    
    landing_page = "/home/aurelius/Documents/Final CyberNeurix/CNX Public/blogs/index.html"
    if os.path.exists(landing_page):
        process_file(filepath=landing_page, is_landing=True)

if __name__ == "__main__":
    main()
