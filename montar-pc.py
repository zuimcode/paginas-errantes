# Junta tudo de web/ em um arquivo só, que abre com dois cliques no computador.
import base64, pathlib, re
A = pathlib.Path(__file__).parent; W = A / 'web'
css = re.sub(r'url\((fontes/[^)]+)\)', lambda m: 'url(data:font/woff2;base64,' + base64.b64encode((W / m[1]).read_bytes()).decode() + ')', (W / 'estilo.css').read_text())
h = (W / 'index.html').read_text().replace('<link rel="stylesheet" href="estilo.css">', '<style>' + css + '</style>')
h = re.sub(r'<script src="([^"]+)"></script>', lambda m: '<script>' + (W / m[1]).read_text().replace('</script', '<\\/script') + '</script>', h)
(A / 'paginas-errantes-pc.html').write_text(h)
