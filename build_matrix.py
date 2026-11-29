# Build matrix.json from murthylab/visual-system-parts-list.
# Usage: python3 build_matrix.py path/to/visual-system-parts-list
import ast, csv, json, sys, numpy as np
from scipy.cluster.hierarchy import linkage, leaves_list
from scipy.spatial.distance import pdist
R=sys.argv[1]
fam=ast.literal_eval(open(R+'/data/ol_intrinsic_types.py').read().split('=',1)[1].strip())
fam={k:[t.replace('__perp','⊥') for t in v] for k,v in fam.items()}
pr=fam.pop('Photo Receptors')
types=[t for v in fam.values() for t in v]; famof={t:k for k,v in fam.items() for t in v}
for t in pr: famof[t]='Photoreceptors'
allt=types+pr; idx={t:i for i,t in enumerate(allt)}; N=len(allt)
M=np.zeros((N,N)); totin={}; totout={}
for r in csv.DictReader(open(R+'/data/type_to_type_connection_and_synapse_counts.csv')):
    a,b,s=r['from type'],r['to type'],int(r['synapses total'])
    totout[a]=totout.get(a,0)+s; totin[b]=totin.get(b,0)+s
    if a in idx and b in idx: M[idx[a],idx[b]]+=s
meta={}
for r in csv.DictReader(open(R+'/figures/sup_data_1.csv')):
    a,_,b=r['Neuropils'].partition('→'); sp=lambda s:[x.strip() for x in s.split(',') if x.strip()]
    meta[r['Type']]=dict(cells=r['Cells'],nt=r['Trans'],ni=sp(a),no=sp(b))
clu={}
for r in csv.reader(open(R+'/figures/figure3.csv')):
    if r[0]=='source': continue
    clu.setdefault(r[0],r[2]); clu.setdefault(r[4],r[6])
missing=[t for t in allt if t not in meta]; print('no meta',missing); print('no cluster',[t for t in allt if t not in clu])
# hierarchical order (intrinsic only), as in paper: concatenated input/output fraction vectors, cosine
n=len(types); A=M[:n,:n]
inf=A/np.maximum(A.sum(0,keepdims=True),1); outf=A/np.maximum(A.sum(1,keepdims=True),1)
F=np.hstack([inf.T,outf])
Z=linkage(F,'average',metric='cosine'); hier=[int(i) for i in leaves_list(Z)]
def ckey(t):
    c=clu.get(t,'zz'); return (int(c[7:]) if c.startswith('Cluster') else 99, c)
corder=sorted(range(n),key=lambda i:(ckey(types[i]),hier.index(i)))
cells=[]
for i in range(N):
    for j in range(N):
        if M[i,j]>0: cells.append([i,j,int(M[i,j])])
out=dict(types=[dict(n=t,f=famof[t],c=clu.get(t,'Photoreceptors' if t in pr else ''),nt=meta.get(t,{}).get('nt',''),cells=meta.get(t,{}).get('cells',''),ni=meta.get(t,{}).get('ni',[]),no=meta.get(t,{}).get('no',[]),tin=totin.get(t,0),tout=totout.get(t,0)) for t in allt],
 nIntr=n, cells=cells, hier=hier, corder=corder)
json.dump(out,open('matrix.json','w'),separators=(',',':'),ensure_ascii=False)
print(N,n,len(cells),int(A.sum()), (A>0).mean())
