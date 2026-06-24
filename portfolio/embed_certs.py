import re

certs = [
    # Data / AI / ML prioritized
    ("data", "Python for Data Science, AI & Development", "Python for Data Science & AI", "Certificate/Before sem5/Python for Data Science, AI & Development.pdf", "Data & AI"),
    ("ml", "Generative AI Prompt Engineering Basics", "Generative AI Prompt Engineering", "Certificate/Before sem5/Generative AI Prompt Engineering Basics.pdf", "AI / ML"),
    ("data", "Deloitte Data Analytics", "Deloitte Data Analytics", "Certificate/Extra/Deloitte_Data_Analytics.pdf", "Data Analytics"),
    ("data", "Data Labeling", "Data Labeling", "Certificate/Extra/Data_labeling.pdf", "Data Analytics"),
    ("ml", "Artificial Intelligence A", "Artificial Intelligence A", "Certificate/sem5/AI-A.pdf", "AI / ML"),
    ("ml", "Artificial Intelligence B", "Artificial Intelligence B", "Certificate/sem5/AI-B.pdf", "AI / ML"),
    ("ml", "Artificial Intelligence C", "Artificial Intelligence C", "Certificate/sem5/AI-C.pdf", "AI / ML"),
    
    # Other certificates
    ("other", "Coding for Everyone", "Coding for Everyone", "Certificate/Before sem5/Coding for Everyone.pdf", "Programming"),
    ("other", "Explore Engineering Job Simulation", "Explore Engineering Job Simulation", "Certificate/Before sem5/Explore Engineering Job Simulation.pdf", "General"),
    ("other", "Introduction to HTML, CSS, & JavaScript", "Intro to HTML, CSS, & JS", "Certificate/Before sem5/Introduction to HTML, CSS, & JavaScript.pdf", "Web Development"),
    ("other", "JPMorgan Software Engineering", "JPMorgan Software Engineering", "Certificate/Extra/JPMorgan_Software_Engineering.pdf", "Software Engineering"),
    ("other", "Introduction to Medical Software", "Intro to Medical Software", "Certificate/Before sem5/Introduction to Medical Software.pdf", "Medical"),
    ("other", "Introductory Human Physiology", "Introductory Human Physiology", "Certificate/Before sem5/Introductory Human Physiology.pdf", "Medical"),
    ("other", "Medical Terminology", "Medical Terminology", "Certificate/Before sem5/Medical Terminology new.pdf", "Medical"),
    ("other", "NFLQ", "NFLQ Certificate", "Certificate/Extra/NFLQ.pdf", "General"),
    ("other", "Amey Raut Completion", "General Completion", "Certificate/Extra/Amey Raut_Completion.pdf", "General"),
    ("other", "AmeyRaut MOOC", "MOOC Certificate", "Certificate/sem5/AmeyRaut(MOOC).pdf", "General"),
    ("other", "Intro", "Intro Certificate", "Certificate/sem5/Intro.pdf", "General"),
    ("other", "MRI", "MRI Certificate", "Certificate/sem5/MRI.pdf", "Medical"),
    ("other", "Amey Raut", "Amey Raut Certificate", "Certificate/sem6/Amey Raut.png", "General"),
    ("other", "TOC-A", "TOC-A Certificate", "Certificate/sem6/TOC-A.pdf", "General"),
    ("other", "TOC-B", "TOC-B Certificate", "Certificate/sem6/TOC-B.pdf", "General")
]

grid_html = '<div class="grid-3" id="cert-grid">\n'
for cat, title, display_title, path, meta_cat in certs:
    # URL encode path manually
    url_path = path.replace(' ', '%20')
    
    is_pdf = path.lower().endswith('.pdf')
    
    if is_pdf:
        thumbnail = f'<iframe src="{url_path}#toolbar=0&navpanes=0&scrollbar=0&view=FitH" class="cert-img" frameborder="0" scrolling="no" style="pointer-events: none; overflow: hidden; background: white;"></iframe>'
    else:
        thumbnail = f'<img src="{url_path}" alt="{display_title}" class="cert-img">'
        
    grid_html += f'''            <div class="glass-card cert-card reveal" data-category="{cat}" data-title="{title}">
                {thumbnail}
                <h3>{display_title}</h3>
                <div class="cert-meta">
                    <p><strong>Category:</strong> {meta_cat}</p>
                </div>
                <a href="{url_path}" target="_blank" class="btn btn-secondary">View Certificate</a>
            </div>\n'''
grid_html += '        </div>'

with open('certificates.html', 'r', encoding='utf-8') as f:
    content = f.read()

# Replace the existing cert-grid
pattern = re.compile(r'<div class="grid-3" id="cert-grid">.*?</div>\s*</main>', re.DOTALL)
new_content = pattern.sub(f'{grid_html}\n    </main>', content)

with open('certificates.html', 'w', encoding='utf-8') as f:
    f.write(new_content)

print("Updated certificates.html to embed actual certificates.")
