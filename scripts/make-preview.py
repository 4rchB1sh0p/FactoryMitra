"""Generate labelled design previews when an executable browser is unavailable.
These are illustrative mockups, not real captured runtime screenshots.
"""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont, ImageFilter
R=Path(__file__).resolve().parent.parent/'docs/images';R.mkdir(parents=True,exist_ok=True)
FONT='/usr/share/fonts/truetype/dejavu-sans-fonts/DejaVuSans.ttf';BOLD='/usr/share/fonts/truetype/dejavu-sans-fonts/DejaVuSans-Bold.ttf'
def ft(size,b=False):return ImageFont.truetype(BOLD if b else FONT,size)
P='#ebece2';INK='#293d31';GREEN='#324e3d';OLIVE='#7e977c';MUTED='#819183';WHITE='#f9f9f2';RUST='#b87954'
def txt(d,pos,text,size=16,color=INK,b=False):d.text(pos,text,font=ft(size,b),fill=color)
def rect(d,xy,fill,r=0,outline=None,width=1):d.rounded_rectangle(xy,radius=r,fill=fill,outline=outline,width=width)
def pill(d,x,y,text,fill='#e6ecdf',color=GREEN,w=None):w=w or len(text)*8+30;rect(d,(x,y,x+w,y+32),fill,16);txt(d,(x+14,y+9),text,10,color,True)
def machine(d,x,y,s=1):
 x=int(x);y=int(y);w=int(175*s);h=int(300*s)
 rect(d,(x,y,x+w,y+h),'#78907b',8,outline='#bdcdb5',width=7)
 rect(d,(x+14,y+18,x+w-14,y+57),'#294638',3);txt(d,(x+23,y+27),'CNC / ONLINE',max(8,int(12*s)),'#d9ebd4',True)
 rect(d,(x+22,y+76,x+w-23,y+215),'#dbe4d5',4)
 rect(d,(x+32,y+87,x+w-33,y+206),'#355c59',2)
 rect(d,(x+int(w*.38),y+111,x+int(w*.61),y+157),'#cbd9c5',2)
 rect(d,(x+76,y+159,x+85,y+195),'#d6e4d4')
 rect(d,(x+43,y+194,x+w-38,y+205),'#d39d6d')
 for i in range(3):d.ellipse((x+24+i*25,y+243,x+35+i*25,y+254),fill='#d1dfca')
 rect(d,(x+18,y+h-8,x+w-18,y+h+16),'#3b5847',3)
def label(d,w,h):
 rect(d,(w-255,h-34,w-12,h-9),'#f5dfc2',5)
 txt(d,(w-244,h-27),'ILLUSTRATIVE UI PREVIEW',11,'#77583b',True)
# home
im=Image.new('RGB',(1440,900),P);d=ImageDraw.Draw(im)
d.rectangle((0,0,1440,86),fill=WHITE)
rect(d,(74,24,118,68),GREEN,9);txt(d,(83,34),'FM',17,'#f1f5e8',True)
txt(d,(133,24),'Factory',27,INK,True);txt(d,(234,24),'Mitra',27,RUST,True)
for x,t in [(582,'Platform'),(712,'Documentation'),(882,'Contact')]:txt(d,(x,35),t,16,INK,True)
rect(d,(1154,20,1364,69),GREEN,8);txt(d,(1183,35),'Open workspace ↗',15,WHITE,True)
pill(d,80,150,'PURPOSE-BUILT FOR THE FACTORY FLOOR',WHITE,w=335)
for y,t,c in [(230,'Maintenance,',INK),(325,'without the',OLIVE),(420,'guesswork.',INK)]:txt(d,(78,y),t,69,c,True)
txt(d,(84,550),'A trusted companion for factory owners.',19,INK,True)
txt(d,(84,591),'Keep machines running and teams in sync.',16,MUTED)
txt(d,(84,618),'One considered workspace for modern machine shops.',16,MUTED)
rect(d,(80,680,331,736),GREEN,8);txt(d,(104,696),'Explore the live demo ↗',17,WHITE,True)
txt(d,(360,697),'How it works →',16,INK,True)
rect(d,(750,147,1365,752),'#9bad92',70)
for i in range(4):d.ellipse((824+i*25,180+i*25,1290-i*25,645-i*25),outline='#c5d4c0',width=2)
machine(d,825,308,1.05);machine(d,1056,329,.9)
rect(d,(1126,226,1328,315),WHITE,10);txt(d,(1145,240),'Asset health',13,MUTED);txt(d,(1145,264),'94.2%  ↑',28,GREEN,True)
rect(d,(755,635,980,703),WHITE,10);txt(d,(776,647),'Work order',12,MUTED);txt(d,(776,671),'WO-101 · ACTIVE',14,GREEN,True)
d.rectangle((0,803,1440,900),fill=GREEN)
for x,t in [(120,'ASSETS'),(356,'WORK ORDERS'),(661,'PM SCHEDULES'),(986,'SPARE PARTS')]:txt(d,(x,837),t,18,'#eef3e5',True)
label(d,1440,900);im.save(R/'homepage-preview.png',optimize=True)
# workspace
im=Image.new('RGB',(1440,900),'#f4f5f0');d=ImageDraw.Draw(im)
d.rectangle((0,0,252,900),fill='#24392f');txt(d,(28,27),'FM  FactoryMitra',21,'#f0f4e7',True);txt(d,(28,62),'OPERATIONS CONSOLE',10,'#a1baa5',True)
rect(d,(15,116,236,185),'#345043',7);txt(d,(29,132),'ACTIVE DEMO SITE',10,'#b4d0b6');txt(d,(29,154),'Americas / Machine shop',13,'#f0f4e8',True)
for i,t in enumerate(['Overview','Assets','Work orders','Preventive plans','Spare parts','Vendors','Analytics','Maintenance history']):
 y=252+i*57
 if i==0:rect(d,(16,y-11,236,y+35),'#dce6d3',7)
 txt(d,(30,y),t,14,INK if i==0 else '#b6cbb7',i==0)
rect(d,(16,762,237,835),'#355242',8);txt(d,(31,780),'● DEMO MODE ONLINE',11,'#c2dbbd',True);txt(d,(31,809),'Synthetic data only',12,'#abc2ab')
d.rectangle((252,0,1440,78),fill=WHITE);txt(d,(289,28),'WORKSPACE / OVERVIEW',12,'#729076',True);pill(d,1120,21,'● MOCK DATA ONLY','#f6ecd9','#9d7852',205)
txt(d,(292,123),'AMERICAS · DEMO CELL / 16 DEC 2026',11,'#7d927d',True);txt(d,(292,158),'Good morning, operator.',41,INK,True);txt(d,(295,223),'Here is what your maintenance operation needs today.',15,MUTED)
rect(d,(1179,173,1395,220),GREEN,7);txt(d,(1200,188),'+ Create work order',14,WHITE,True)
for i,(t,v,sub) in enumerate([('RUNNING ASSETS','3 / 6','Shop floor status'),('OPEN WORK ORDERS','04','In current queue'),('PM TASKS DUE','02','Usage-based trigger'),('EST. DOWNTIME COST','$23,200','From sample events')]):
 x=289+i*282;rect(d,(x,281,x+268,430),WHITE,8,outline='#dce4d9');txt(d,(x+17,302),t,11,'#7c907f',True);txt(d,(x+17,337),v,34,INK,True);txt(d,(x+17,392),sub,11,MUTED)
rect(d,(289,449,936,819),WHITE,9,outline='#dce4d9');txt(d,(310,476),'Machine status',20,INK,True);txt(d,(310,511),'Condition snapshots and operating hours',12,MUTED)
for i,(asset,state) in enumerate([('Haas VF-4','RUNNING'),('Mazak Integrex','WARNING'),('DMG Mori NHX','DOWN'),('Okuma LB3000','RUNNING'),('FANUC M-20iA','RUNNING')]):
 y=554+i*48;d.line((309,y+40,911,y+40),fill='#e8eee7',width=1);rect(d,(315,y,342,y+28),'#e2ece2',5);txt(d,(357,y+3),asset,13,INK,True);pill(d,774,y+1,state,'#ecf1e5','#6d946c',112)
rect(d,(953,449,1394,819),WHITE,9,outline='#dce4d9');txt(d,(979,476),'Needs attention',20,INK,True)
for i,(a,b) in enumerate([('Attention required','Spindle bearing set: reorder 10 units.'),('Service due','CNC-102 requires planned service.'),('Attention required','CNC-103 is down.'),('Service due','CNC-103 requires planned service.')]):
 y=538+i*64;txt(d,(978,y),a,13,INK,True);txt(d,(978,y+22),b,11,MUTED)
label(d,1440,900);im.save(R/'workspace-preview.png',optimize=True)
# mobile
im=Image.new('RGB',(390,844),P);d=ImageDraw.Draw(im);d.rectangle((0,0,390,72),fill=WHITE)
rect(d,(20,16,62,56),GREEN,8);txt(d,(28,28),'FM',15,WHITE,True);txt(d,(75,22),'Factory',23,INK,True);txt(d,(167,22),'Mitra',23,RUST,True)
pill(d,18,104,'BUILT FOR THE FACTORY FLOOR',WHITE,w=294)
for y,t,c in [(173,'Maintenance,',INK),(241,'without the',OLIVE),(309,'guesswork.',INK)]:txt(d,(18,y),t,40,c,True)
txt(d,(20,380),'A trusted companion for factory owners.',14,INK,True);txt(d,(20,416),'Keep machines running. Keep teams in sync.',12,MUTED)
rect(d,(16,468,373,724),'#9bad92',43);machine(d,60,537,.57);machine(d,212,554,.51)
rect(d,(240,492,361,545),WHITE,8);txt(d,(252,502),'Asset health',10,MUTED);txt(d,(252,518),'94.2%',17,GREEN,True)
rect(d,(0,785,390,844),GREEN);txt(d,(70,806),'Open live demo workspace ↗',15,WHITE,True)
label(d,390,844);im.save(R/'mobile-preview.png',optimize=True)
for p in R.glob('*-preview.png'):print(p.name,round(p.stat().st_size/1024,1),'KB')
