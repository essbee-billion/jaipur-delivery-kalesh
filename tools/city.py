"""Rebuild with Python 3 + Shapely 2. See README for inputs and attribution."""
import sys,json,subprocess,random,xml.etree.ElementTree as ET
from shapely.geometry import Polygon,LineString,Point,box
from shapely.ops import unary_union
from shapely.geometry.polygon import orient
from shapely import get_parts,STRtree
random.seed(132)
graph=json.loads(subprocess.check_output(['node','-e',"global.window=global;require('./js/jaipurMap');console.log(JSON.stringify(JaipurMap))"]))
osm=ET.parse(sys.argv[1])
nodes={n.get('id'):(round(1250+(float(n.get('lon'))-75.735)*220000),round(1250+(26.995-float(n.get('lat')))*246000)) for n in osm.iter('node')}
def point(n):
    return n['x'],n['y']
def flat(poly):
    return [round(x) for p in poly.coords for x in p]
bounds=box(16210,16256,24790,21422)
roads=[]
for a,b,name,w,*_ in graph['EDGES']:
    path=LineString([point(graph['NODES'][k]) for k in [a,b]])
    if path.intersects(bounds):
        roads.append((path,w))
masks=[line.buffer(w/2+8) for line,w in roads]
for lm in graph['LANDMARKS']:
    if lm['type']=='hawamahal':
        masks.append(Point(point(lm)).buffer(113))
    elif bounds.contains(Point(point(lm))):
        masks.append(Point(point(lm)).buffer(86))
lanes=[]
blocks=[]
residential=[]
shapes=[]
for way in osm.iter('way'):
    tags={t.get('k'):t.get('v') for t in way.iter('tag')}
    pts=[nodes[n.get('ref')] for n in way.iter('nd')]
    if len(pts)>3 and pts[0]==pts[-1] and (tags.get('leisure') in ['garden','park','pitch'] or tags.get('natural') or 'water' in tags or 'historic' in tags):
        blocks.append(Polygon(pts).buffer(0))
    if 'building' in tags and len(pts)>3 and pts[0]==pts[-1]:
        lv=tags.get('building:levels','')
        h=min(int(lv),9) if lv.isdigit() and int(lv)>0 else random.choice([2,2,3,3,4])
        shapes.append((Polygon(pts).buffer(0),h))
    if tags.get('highway') in ('residential','tertiary','living_street','service'):
        for path in get_parts(LineString(pts).simplify(2).intersection(bounds)):
            if path.length>15:
                lanes.append(flat(path))
                masks.append(path.buffer(12,quad_segs=2))
                if tags['highway']=='residential':
                    residential.append(path)
mask=unary_union(masks)
buildings=[]
occupied=[]
def add(poly,h):
    for p in get_parts(poly):
        if p.area>95:
            buildings.append([h,*flat(orient(p).exterior)[:-2]])
            occupied.append(p)
for poly,h in shapes:
    add(poly.intersection(bounds).difference(mask).simplify(1.6),h)
print('Mapped polygons',len(buildings))
mapped=len(buildings)
# Infer terraced lots from road frontage in gaps without mapped footprints.
from shapely import prepare
protected=unary_union([mask,*blocks,*occupied])
prepare(protected)
infill=[]
for line,w in roads+[(p,24) for p in residential]:
    for a,b in zip(line.coords,list(line.coords)[1:]):
        length=Point(a).distance(Point(b))
        if length<45:
            continue
        dx,dy=[(v-u)/length for u,v in zip(a,b)]
        for side in [-1,1]:
            for i in range(2,int(length)-35,56):
                offset=w/2+(10 if w>24 else 2)
                poly=Polygon([(a[0]+dx*s-dy*d*side,a[1]+dy*s+dx*d*side) for s,d in [(i,offset),(i+54,offset),(i+54,offset+44),(i,offset+44)]])
                if not bounds.contains(poly):
                    continue
                if protected.intersects(poly):
                    continue
                infill.append(poly)
for poly in get_parts(unary_union(infill)):
    add(poly,random.choice([2,3,3,4]))
print('Infill',len(buildings)-mapped,'lanes',len(lanes))
with open('js/streets.js','w') as out:
    out.write('// © OpenStreetMap contributors, ODbL 1.0. See README.md.\nwindow.Streets=')
    json.dump(dict(mapped=mapped,buildings=buildings,lanes=lanes),out,separators=(',',':'))
    out.write(';\n')
