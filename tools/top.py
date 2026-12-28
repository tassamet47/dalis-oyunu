from PIL import Image; import os,sys
d,w=sys.argv[1],sys.argv[2]; L=[n for n in ['ev','pas','dlg','bir','d1','d2','son'] if os.path.exists(f'{d}/y{w}-{n}.png')]
W=Image.new('RGB',(1720,1800),'#222')
for i,n in enumerate(L): m=Image.open(f'{d}/y{w}-{n}.png').convert('RGB'); m.thumbnail((410,887)); W.paste(m,(i%4*430,i//4*900))
W.save(f'{d}/top{w}.jpg',quality=88)
