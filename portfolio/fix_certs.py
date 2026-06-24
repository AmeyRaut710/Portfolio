import re

with open('certificates.html', 'r', encoding='utf-8') as f:
    content = f.read()

# Replace images
content = re.sub(
    r'<img src="https://via\.placeholder\.com/[^"]+" alt="Certificate" class="cert-img">',
    '<div class="cert-placeholder"><svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg><span>PDF Document</span></div>',
    content
)

# Add CSS styles for the placeholder
css_to_add = """        .cert-placeholder {
            width: 100%;
            height: 200px;
            background: rgba(31, 40, 51, 0.5);
            border-radius: var(--radius);
            margin-bottom: 1rem;
            border: 1px solid var(--border);
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            color: var(--accent);
        }
        .cert-placeholder svg {
            margin-bottom: 0.5rem;
        }
        .cert-placeholder span {
            font-size: 0.9rem;
            color: var(--text-secondary);
        }"""

if ".cert-placeholder {" not in content:
    content = content.replace('.cert-img {', css_to_add + '\n        .cert-img {')

with open('certificates.html', 'w', encoding='utf-8') as f:
    f.write(content)

print("Replaced all placeholders with SVG icons and added CSS.")
