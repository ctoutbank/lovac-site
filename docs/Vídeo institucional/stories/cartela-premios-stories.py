import sys
from PIL import Image, ImageDraw, ImageFont
P="/home/user/lovac-site/docs/Apresentação LOVAC ICEYE/07 Prêmios e reconhecimentos/"
SV="/tmp/claude-0/s/368028124147/scratchpad/svgpng/"
FI="/usr/share/fonts/opentype/inter/"
out=sys.argv[1]
A=[("2022","Asia Insurance\nIndustry Awards",P+"Selos e imagens/01 Asia Insurance Industry Awards 2022.png","c"),
   ("2022","Inside P&C\nHonors",P+"Selos e imagens/02 Inside P&C Honors 2022.jpg","f"),
   ("2022","Guidewire Insurtech\nVanguards",SV+"Guidewire (Insurtech Vanguards).png","c"),
   ("2023","InsuranceERM\nAwards",P+"Selos e imagens/04 InsuranceERM Awards 2023.jpg","c"),
   ("2023","Axco Global\nInsurance Awards",P+"Selos e imagens/05 Axco Global Insurance Awards 2023.jpg","c"),
   ("2023","Esri Partner\nConference",SV+"Esri (Partner Conference).png","c"),
   ("2024","Building Growth\nFVCA e PwC",SV+"FVCA Pääomasijoittajat (Building Growth).png","c"),
   ("2026","Australian\nSpace Awards",None,"t"),
   ("2026","Prêmio do Presidente\nda Finlândia",P+"Selos e imagens/12 Prêmio do Presidente da Finlândia 2026 (arte oficial).png","f"),
   ("2026","SpaceNews\nIcon Awards",P+"Selos e imagens/15 SpaceNews Icon Awards 2026 (logo SpaceNews).png","c")]
W,H=1080,1920; c=Image.new("RGB",(W,H),(6,9,14)); d=ImageDraw.Draw(c)
f=lambda n,s: ImageFont.truetype(FI+n,s)
def ctext(y,t,font,fill): w=d.textlength(t,font=font); d.text(((W-w)/2,y),t,font=font,fill=fill)
ctext(170,"PRÊMIOS E RECONHECIMENTOS",f("Inter-Medium.otf",26),(95,211,198))
ctext(210,"10 prêmios e 4 rankings internacionais",f("Inter-SemiBold.otf",48),(255,255,255))
tw,th,g=290,150,30; x0=(W-(3*tw+2*g))//2
cap=f("Inter-Regular.otf",22); yr=f("Inter-SemiBold.otf",22)
mask=Image.new("L",(tw,th),0); ImageDraw.Draw(mask).rounded_rectangle((0,0,tw-1,th-1),14,fill=255)
for i,(y,name,src,mode) in enumerate(A):
    x=(x0+(i%3)*(tw+g)) if i<9 else (W-tw)//2; ty=300+(i//3)*250
    tile=Image.new("RGB",(tw,th),(255,255,255))
    if src:
        im=Image.open(src).convert("RGBA")
        if mode=="f":
            s=max(tw/im.width,th/im.height); im=im.resize((round(im.width*s),round(im.height*s)),Image.LANCZOS)
            im=im.crop(((im.width-tw)//2,(im.height-th)//2,(im.width-tw)//2+tw,(im.height-th)//2+th)); tile.paste(im,(0,0),im)
        else:
            im=im.crop(im.getbbox()); im.thumbnail((tw-50,th-36),Image.LANCZOS)
            tile.paste(im,((tw-im.width)//2,(th-im.height)//2),im)
    else:
        td=ImageDraw.Draw(tile); ft=f("Inter-SemiBold.otf",30)
        for k,l in enumerate(["AUSTRALIAN","SPACE AWARDS"]):
            w=td.textlength(l,font=ft); td.text(((tw-w)/2,38+k*40),l,font=ft,fill=(20,30,45))
    c.paste(tile,(x,ty),mask)
    d.text((x,ty+th+16),y,font=yr,fill=(95,211,198))
    for k,l in enumerate(name.split("\n")): d.text((x,ty+th+46+k*28),l,font=cap,fill=(205,212,222))
ctext(1292,"Fast Company 2022  ·  Fast Company 2025",f("Inter-Regular.otf",26),(160,170,184))
ctext(1328,"TIME 2025  ·  Via Satellite 2025",f("Inter-Regular.otf",26),(160,170,184))
c.save(out)
