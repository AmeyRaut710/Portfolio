import re

with open('projects.html', 'r', encoding='utf-8') as f:
    content = f.read()

# Fix the image paths to be relative and correct.
replacements = [
    (r'<img src="[^"]*XAI Grievance.png".*?>', '<img src="project/XAI Grievance.png" alt="XAI Grievance System" class="project-img">'),
    (r'<img src="[^"]*Digital.png".*?>', '<img src="project/Digital.png" alt="Robotic Arm" class="project-img">'),
    (r'<img src="[^"]*Data Visualization.png".*?>', '<img src="project/Data Visualization.png" alt="Data Analytics System" class="project-img">'),
    (r'<img src="[^"]*EO.png".*?>', '<img src="project/EO.png" alt="EO Platform" class="project-img">'),
    (r'<img src="[^"]*Recipe Website.png".*?>', '<img src="project/Recipe Website.png" alt="Recipe Website" class="project-img">')
]

for old_pattern, new_tag in replacements:
    content = re.sub(old_pattern, new_tag, content)

with open('projects.html', 'w', encoding='utf-8') as f:
    f.write(content)

print("Updated image paths to be relative.")
