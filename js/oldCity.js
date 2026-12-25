// One draw per visible neighbourhood. Roofs and trim use a solid swatch in the atlas.
(function(){
  const cell = (x,z,size) => Math.floor(x/size)*10000 + Math.floor(z/size);
  const walls = new Map();
  function edge(a,b,h) {
    for(let x=Math.min(a.x,b.x)-16;x<Math.max(a.x,b.x)+144;x+=128)
      for(let z=Math.min(a.y,b.y)-16;z<Math.max(a.y,b.y)+144;z+=128){
        const id=cell(x,z,128);
        if(!walls.has(id)) walls.set(id,[]);
        walls.get(id).push([a,b,h]);
      }
  }
  function cameraLift(player,cam) {
    const dx=cam.x-player.x,dy=cam.z-player.y;
    let lift=0;
    for(let i=1;i<=4;i++){
      const nearby=walls.get(cell(player.x+dx*i/4,player.y+dy*i/4,128));
      if (!nearby) continue;
      for(const [a,b,height] of nearby){
        const x=b.x-a.x,y=b.y-a.y,det=dx*y-dy*x;
        if(!det)continue;
        const ax=a.x-player.x,ay=a.y-player.y;
        const t=(ax*y-ay*x)/det,u=(ax*dy-ay*dx)/det;
        if(t>0 && t<=1 && u>=0 && u<=1)
          lift=Math.max(lift,20+(height-14)/t-cam.y);
      }
    }
    return Math.min(200,lift);
  }
  function resolve(player) {
    const nearby=walls.get(cell(player.x,player.y,128));
    if(!nearby)return;
    for(const [a,b] of nearby){
      const x=b.x-a.x,y=b.y-a.y;
      const t=Math.max(0,Math.min(1,((player.x-a.x)*x+(player.y-a.y)*y)/(x*x+y*y||1)));
      const dx=player.x-a.x-t*x,dy=player.y-a.y-t*y,d=Math.hypot(dx,dy);
      if(d>=player.radius||!d)continue;
      player.x+=dx*(player.radius/d-1);
      player.y+=dy*(player.radius/d-1);
      const impact=-(dx*player.vx+dy*player.vy)/d;
      if(impact>0)player.speed*=1-0.72*impact/Math.max(1,Math.abs(player.speed));
    }
  }
  function atlas(){
    const c=document.createElement('canvas');
    c.width=1024;c.height=512;
    const g=c.getContext('2d');
    const rect=(x,y,w,h,color)=>{g.fillStyle=color;g.fillRect(x,y,w,h)};
    rect(0,0,1024,512,'#ffffff');
    const cream='#ffebc1';
    for(let i=0;i<6;i++){
      g.save();g.translate(i*160,0);
      rect(0,0,160,512,['#d97151','#e58460','#cd5945','#ec9575','#db7359','#f2a56c'][i]);
      for(const y of [8,174,340]){
        rect(0,y,160,6,cream);rect(0,y+6,160,8,'#a04939');
        for(const x of [40,120]){
          g.strokeStyle=cream;g.lineWidth=3;g.strokeRect(x-36,y+20,72,133);
          for(const offset of [0,6]){
            g.fillStyle=offset?'#372534':cream;
            g.beginPath();g.moveTo(x-30+offset,y+148);
            g.lineTo(x-30+offset,y+65);
            g.quadraticCurveTo(x-30+offset,y+44,x-13,y+43+offset);
            g.lineTo(x,y+29+offset);g.lineTo(x+13,y+43+offset);
            g.quadraticCurveTo(x+30-offset,y+44,x+30-offset,y+65);
            g.lineTo(x+30-offset,y+148);g.fill();
          }
          rect(x-21,y+80,42,60,'#774436');
          for(let j=0;j<5;j++)rect(x-20+j*10,y+80,2,61,'#bc815b');
          rect(x-36,y+125,72,8,cream);
          rect(x-36,y+133,72,9,'#b55844');
        }
      }
      rect(6,366,148,36,['#146869','#b32231','#1f414f'][i%3]);
      g.fillStyle=cream;g.textAlign='center';g.font='bold 18px sans-serif';
      g.fillText(['KULHAD CHAI','GHEWAR','KACHORI','LASSI','BANDHEJ','MITHAI'][i],80,391);
      rect(13,408,134,104,'#362233');
      for(let k=0;k<11;k++){
        rect(14+12*k,405,12,19,k%2?cream:'#e3562e');
        rect(16+12*k,474,9,24,['#fb9e33','#ffdd81','#e45935','#228681'][k%4]);
      }
      rect(12,494,136,18,'#90503c');g.restore();
    }
    const t=new THREE.CanvasTexture(c);
    t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;
    return t;
  }
  function build(world){
    const batches=new Map();
    const mat=new THREE.MeshStandardMaterial({map:atlas(),vertexColors:true,side:THREE.DoubleSide});
    let group;
    function begin(p){
      const k=cell(p.x,p.y,480);
      if(!batches.has(k))batches.set(k,{position:[],color:[],uv:[],indices:[]});
      group=batches.get(k);
    }
    function face(points,color,uv){
      const index=group.position.length/3;
      for(const v of points){group.position.push(...v);group.color.push(...color)}
      group.uv.push(...(uv||points.flatMap(()=>[.97,.5])));
      group.indices.push(index,index+1,index+2);
      if(points.length===4)group.indices.push(index,index+2,index+3);
    }
    const at=(p,h)=>[p.x,h,p.y];
    const pts=(data,start)=>{const arr=[];for(let i=start;i<data.length;i+=2)arr.push(new THREE.Vector2(data[i],data[i+1]));return arr};
    for(const lane of Streets.lanes){
      const path=pts(lane,0);
      for(let i=1;i<path.length;i++){
        const a=path[i-1],b=path[i],d=b.clone().sub(a).normalize(),n=new THREE.Vector2(-d.y,d.x).multiplyScalar(10);
        begin(a);
        face([a.clone().sub(n).sub(d),a.clone().add(n).sub(d),b.clone().add(n).add(d),b.clone().sub(n).add(d)].map(p=>at(p,.51)),[.16,.135,.12]);
      }
    }
    Streets.buildings.forEach((data,id)=>{
      const poly=pts(data,1),h=data[0]*15+4;
      begin(poly[0]);
      for(const tri of THREE.ShapeUtils.triangulateShape(poly,[]))
        face(tri.reverse().map(i=>at(poly[i],h)),[.76,.49,.32]);
      poly.forEach((a,i)=>{
        const b=poly[(i+1)%poly.length];
        edge(a,b,h);
        const count=Math.max(1,Math.round(a.distanceTo(b)/23));
        for(let j=0;j<count;j++){
          const l=a.clone().lerp(b,j/count),r=a.clone().lerp(b,(j+1)/count);
          const u=((id+j)%6*160+3)/1024,v=u+.15;
          face([at(l,0),at(r,0),at(r,h),at(l,h)],[1,1,1],[v,0,u,0,u,1,v,1]);
        }
        face([at(a,h),at(b,h),at(b,h+1.3),at(a,h+1.3)],[1,.84,.62]);
      });
    });
    // Keep overhead flags out of the space between rider and camera.
    const flags = new Map();
    // Bazaar pennants with sagging spans and a narrow shadow-catching canopy.
    for(const [a,b,,width,pink] of world.MapRef.EDGES) {
      if(!pink)continue;
      const A=world.MapRef.NODES[a],B=world.MapRef.NODES[b];
      const dir=new THREE.Vector2(B.x-A.x,B.y-A.y),len=dir.length();
      dir.normalize();
      const cross=new THREE.Vector2(-dir.y,dir.x);
      for(let s=130;s<len-65;s+=295){
        const center=new THREE.Vector2(A.x,A.y).addScaledVector(dir,s);
        const key=cell(center.x,center.y,210);
        if(!flags.has(key))flags.set(key,{isFlag:true,position:[],color:[],uv:[],indices:[]});
        group=flags.get(key);
        function cord(t,down=0){
          const p=center.clone().addScaledVector(cross,(t-.5)*(width+38)).addScaledVector(dir,14*t);
          return at(p,56-10*Math.sin(Math.PI*t)-down);
        }
        const dye=[[1,.4,.02],[.91,.04,.03],[.03,.55,.55],[1,.79,.38]];
        for(let i=0;i<19;i++){
          const f=i/19,l=(i+1)/19;
          face([cord(f),cord(l),cord(l,.48),cord(f,.48)],[.08,.05,.04]);
          face([cord(f),cord(l-.006),cord((i+.42)/19,8.5)],dye[i%4]);
        }
      }
    }
    world.flags=[];
    for(const batch of [...batches.values(),...flags.values()]){
      const g=new THREE.BufferGeometry();
      for(const key of ['position','color','uv'])g.setAttribute(key,new THREE.Float32BufferAttribute(batch[key],key==='uv'?2:3));
      g.setIndex(batch.indices);g.computeVertexNormals();g.computeBoundingSphere();
      const mesh=new THREE.Mesh(g,mat);
      mesh.receiveShadow=mesh.castShadow=true;
      if (batch.isFlag)
        world.flags.push(mesh);
      world.scene.add(mesh);
    }
  }
  window.OldCity={build,resolve,cameraLift};
})();
