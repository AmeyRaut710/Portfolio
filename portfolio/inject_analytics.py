import glob

html_files = glob.glob('*.html')
script_tag = '    <script defer src="/_vercel/insights/script.js"></script>\n</head>'

for file in html_files:
    with open(file, 'r', encoding='utf-8') as f:
        content = f.read()
    
    if '/_vercel/insights/script.js' not in content:
        content = content.replace('</head>', script_tag)
        with open(file, 'w', encoding='utf-8') as f:
            f.write(content)
        print(f"Injected into {file}")
