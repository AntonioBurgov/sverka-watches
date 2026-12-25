# бърз преглед: python3 tools/comp.py модел ... -> render/p.png
import sys
from PIL import Image
M={'kaliakra':('steel','sinio','veriga','steel','#8fb0c6'),'perperikon':('gold','cherno','cherna','gold','#c2937a'),'strandzha':('gold','zeleno','zelena','gold','#5f9379'),'pirin':('dark','byalo','pyasak','dark','#cfd3d6')}
W=[]
for k in sys.argv[1:]:
    c,d,s,m,b=M[k];o=Image.new('RGBA',(1100,2024),b)
    for n in (f'strap-{s}',f'dial-{d}',f'marks-{m}',f'case-{c}'): o.alpha_composite(Image.open(f'render/w/{n}.png').convert('RGBA'))
    for n,a in((f'h-{m}',-305),(f'm-{m}',-50),('s',-175)): o.alpha_composite(Image.open(f'render/w/{n}.png').convert('RGBA').rotate(a,Image.BICUBIC))
    W.append(o.convert('RGB').resize((652,1200)))
p=Image.new('RGB',(660*len(W),1200))
for i,w in enumerate(W):p.paste(w,(660*i,0))
p.save('render/p.png')
