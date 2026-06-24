import re

with open('projects.html', 'r', encoding='utf-8') as f:
    content = f.read()

# Replacements map: Modal ID to Github Link
replacements = {
    'modal-2': 'https://github.com/ameyraut/smart-digital-twin-robotic-arm',
    'modal-3': 'https://github.com/ameyraut/Employee-Attrition-Prediction',
    'modal-4': 'https://github.com/ameyraut/Data-Visualization-and-Analytics-System-',
    'modal-5': 'https://github.com/ameyraut/Eo-platform',
    'modal-6': 'https://github.com/ameyraut/Recipe_website',
}

for modal_id, repo_url in replacements.items():
    # Find the modal div
    pattern = re.compile(rf'(<div id="{modal_id}".*?<div class="modal-buttons">\s*<a href=")[^"]*(" target="_blank" class="btn btn-primary">GitHub Repository</a>)', re.DOTALL)
    content = pattern.sub(rf'\g<1>{repo_url}\g<2>', content)

with open('projects.html', 'w', encoding='utf-8') as f:
    f.write(content)

print("Updated github links in projects.html")
