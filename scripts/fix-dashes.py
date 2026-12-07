# Adatfájlok: a szöveges értékekben a – és — helyett kötőjel (évszámok, tartományok); a megjegyzések maradnak.
import sys
for p in sys.argv[1:]:
    out=[]
    for line in open(p, encoding="utf-8"):
        st=line.strip()
        if not (st.startswith('/**') or st.startswith('*') or st.startswith('//')):
            line=line.replace('–','-').replace('—','-')
        out.append(line)
    open(p,'w',encoding="utf-8").write(''.join(out))
