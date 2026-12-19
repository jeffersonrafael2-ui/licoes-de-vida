import re,base64
h=open('index.html').read()
css=open('css/style.css').read()
h=h.replace('<link rel="stylesheet" href="css/style.css">','<style>\n'+css+'\n</style>')
icon=base64.b64encode(open('icons/icon-180.png','rb').read()).decode()
h=h.replace('href="icons/icon-180.png"','href="data:image/png;base64,'+icon+'"')
h=h.replace('<link rel="manifest" href="manifest.webmanifest">\n','')
def inl(m):
    return '<script>\n'+open(m.group(1)).read()+'\n</script>'
h=re.sub(r'<script src="(js/[^"]+)"></script>',inl,h)
h=re.sub(r"<script>if\('serviceWorker'.*?</script>\n?",'',h,flags=re.S)
open('licoes-de-vida.html','w').write(h)
print(len(h))
