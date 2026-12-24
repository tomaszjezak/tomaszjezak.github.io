// Metres. The links point along local +Y, as does the tool normal.
export function createRobot(THREE) {
  const T = THREE, pi = Math.PI, rad = pi / 180;
  const group = new T.Group();
  group.name = 'Fold';
  const joints = {}, tools = {};
  const surface = (color, roughness = .42, metalness = 0) =>
    new T.MeshStandardMaterial({color, roughness, metalness});
  const chalk = surface(0xeeeae1, .32, .08), pearl = surface(0xdad8d1, .36, .15);
  const alloy = surface(0xaaaeb0, .28, .72), steel = surface(0x787d82, .27, .8);
  const basalt = surface(0x36393c, .36, .43), graphite = surface(0x24272a, .38, .21);
  const gasket = surface(0x101214, .62), glass = surface(0x11161b, .135, .37);
  const optic = surface(0x253039, .085, .57), ceramic = surface(0x080b0c, .19);
  const ember = surface(0xff531b, .31, .16), signal = surface(0xff5416, .23);
  signal.emissive.setHex(0xff3606).multiplyScalar(.65);
  const milk = surface(0xe6e4db, .24); milk.emissive.setHex(0xfff6dc).multiplyScalar(1.3);
  const paper = surface(0xd2c9b9, .86), plaster = surface(0xeee8da, .89);
  const zinc = surface(0xb4b2ac, .37, .63);

  function place(parent, obj, x, y, z) {
    parent.add(obj); obj.position.set(x,y,z); return obj;
  }
  function node(parent, x=0, y=0, z=0) { return place(parent,new T.Group(),x,y,z); }
  function part(parent, geometry, material, x=0,y=0,z=0) {
    const m = new T.Mesh(geometry, material);
    m.castShadow = m.receiveShadow = true;
    return place(parent,m,x,y,z);
  }
  function control(obj, min, max, apply) {
    obj.limits = [min,max];
    obj.set = value => {
      obj.value = T.MathUtils.clamp(value, min, max); apply(obj.value);
    };
    return obj;
  }
  function hinge(parent, axis, min, max, x=0,y=0,z=0) {
    const pivot = node(parent,x,y,z);
    return control(pivot,min*rad,max*rad,v => pivot.rotation[axis]=v);
  }

  // A station is [height, full breadth, aft tangent, forward tangent, corner].
  // Keep the normals on the tangent lines independent of the spacing of the
  // stations: a small fillet can join a very long flank without faceting it.
  function loft(parent, mat, sections, n=6) {
    const v=[], normals=[], index=[], ring=4*(n+1);
    for (const [y,w,a,b,r] of sections) {
      const rx=Math.min(w/2-.00001,r), rz=Math.min((b-a)/2-.00001,r);
      for (let q=0;q<4;q++) {
        const xc=(q===0||q===3 ? 1:-1)*(w/2-rx), zc=q<2? b-rz : a+rz;
        for (let k=0;k<=n;k++) {
          const t=(q+k/n)*pi/2, c=Math.cos(t), s=Math.sin(t);
          v.push(xc+rx*c,y,zc+rz*s); normals.push(c/rx,0,s/rz);
        }
      }
    }
    const end = sections.length-1;
    for (let j=0;j<=end;j++) for (let i=0;i<ring;i++) {
      const h=j*ring+i, p=3*h, l=j? p-3*ring : p, u=j<end? p+3*ring : p;
      const nx=normals[p], nz=normals[p+2];
      const slope=(a,b)=>-(nx*(v[b]-v[a])+nz*(v[b+2]-v[a+2]))/(v[b+1]-v[a+1]);
      const lo=slope(l,p===l?u:p), hi=slope(p===u?l:p,u);
      const s0=1/Math.hypot(nx,lo,nz), s1=1/Math.hypot(nx,hi,nz);
      normals[p]=nx*(s0+s1); normals[p+1]=lo*s0+hi*s1; normals[p+2]=nz*(s0+s1);
      if(j<end) {
        const k=j*ring+(i+1)%ring;
        index.push(h,h+ring,k, k,h+ring,k+ring);
      }
    }
    for(const j of [0,end]) {
      const base=v.length/3;
      for(let i=0;i<ring;i++) {
        const p=3*(j*ring+i);
        v.push(v[p],v[p+1],v[p+2]); normals.push(0,j===0?-1:1,0);
        if(i>1) index.push(base,base+i-(j===0?1:0),base+i-(j===0?0:1));
      }
    }
    const geo=new T.BufferGeometry();
    geo.setAttribute('position',new T.Float32BufferAttribute(v,3));
    geo.setAttribute('normal',new T.Float32BufferAttribute(normals,3));
    geo.setIndex(index); geo.normalizeNormals();
    return part(parent,geo,mat);
  }
  // Rolled rims on small covers, parallel lands on the long edges.
  function cover(parent,mat,x,y,z,w,h,d,r,f=.002,n=4) {
    f=Math.min(f,h*.49,r*.96);
    const at=(dy,t)=>[dy,w-2*t,-d/2+t,d/2-t,r-t];
    const rows = f ? [at(-h/2,f),at(-h/2+f*.29,f*.29),at(-h/2+f,0),at(h/2-f,0),at(h/2-f*.29,f*.29),at(h/2,f)] : [at(-h/2,0),at(h/2,0)];
    const m=loft(parent,mat,rows,n); m.position.set(x,y,z); return m;
  }
  function face(parent,mat,x,y,z,w,h,d,r,f,n) {
    const m=cover(parent,mat,x,y,z,w,d,h,r,f,n); m.rotation.x=pi/2;return m;
  }
  function turned(parent,mat,x,y,z,profile,axis='y',n=32) {
    const g=new T.LatheGeometry(profile.map(([t,r])=>new T.Vector2(r,t)),n);
    const m=part(parent,g,mat,x,y,z);
    if(axis==='x') m.rotation.z=-pi/2;
    if(axis==='z') m.rotation.x=pi/2;
    return m;
  }
  function button(parent,mat,x,y,z,r,d,axis='y',n=28) {
    const b=Math.min(r*.13,d*.28);
    return turned(parent,mat,x,y,z,[[-d/2,r-b],[-d/2+b,r],[d/2-b,r],[d/2,r-b],[d/2,0]],axis,n);
  }
  const sides=[-1,1];
  // The four steering pods live entirely inside the undercut of the keel.
  joints.wheels=[];
  for(const s of sides) for(const t of sides) {
    const steer=hinge(group,'y',-180,180,s*.262,.071,t*.362);
    const roll=hinge(steer,'x',-Infinity,Infinity);
    turned(roll,gasket,0,0,0,[[-.051,0],[-.051,.053],[-.044,.067],[-.032,.071],[.032,.071],[.044,.067],[.051,.053],[.051,0]],'x',20);
    steer.roll=roll; joints.wheels.push(steer);
  }
  loft(group,gasket,[[.023,.644,-.471,.467,.16],[.031,.682,-.492,.49,.17],[.084,.726,-.51,.51,.19]]);
  loft(group,pearl,[[.056,.66,-.501,.494,.181],[.061,.698,-.512,.512,.184],[.083,.747,-.532,.532,.188],[.118,.776,-.546,.545,.19],[.167,.791,-.55,.552,.192],[.192,.793,-.55,.553,.192],[.201,.788,-.547,.55,.192],[.204,.78,-.544,.547,.192]],9);
  loft(group,graphite,[[.202,.764,-.541,.539,.19],[.208,.771,-.546,.54,.191],[.305,.777,-.55,.54,.192]],9);
  loft(group,glass,[[.212,.769,-.547,.539,.19],[.216,.776,-.55,.542,.191],[.285,.783,-.553,.543,.194],[.293,.775,-.549,.539,.19]],9);
  // The smoked perimeter is a continuous horizon. Flush camera windows, not eyes.
  const eyes=node(group,0,.254,.543);
  face(eyes,ceramic,0,0,0,.354,.057,.008,.028,.002);
  face(eyes,milk,-.046,0,.005,.177,.005,.003,.0024,.0008);
  for(const x of [.083,.135]) {
    button(eyes,steel,x,0,.005,.020,.003,'z');
    button(eyes,optic,x,0,.007,.017,.004,'z');
    button(eyes,ceramic,x,0,.01,.009,.002,'z',16);
    button(eyes,alloy,x-.004,.006,.011,.002,.001,'z',10);
  }
  for (const s of sides) {
    const cheek=node(group,s*.391,.252,.17); cheek.rotation.y=s*pi/2;
    face(cheek,ceramic,0,0,0,.232,.054,.006,.026,.001);
    face(cheek,signal,0,0,.0034,.152,.007,.002,.0034,.0006);
    const port=node(group,s*.388,.25,-.245);port.rotation.y=s*pi/2;
    button(port,basalt,0,0,.005,.035,.007,'z');
    button(port,optic,0,0,.009,.028,.005,'z');
  }
  // The foot, nose and back of the machine are a single draw. In profile the
  // tangent rolls from horizontal to vertical under the parked elbow.
  loft(group,chalk,[
    [.299,.785,-.548,.547,.19],[.301,.796,-.553,.553,.193],
    [.308,.8,-.555,.555,.194],[.338,.799,-.555,.551,.192],
    [.375,.797,-.555,.537,.189],[.407,.793,-.554,.507,.183],
    [.429,.789,-.553,.465,.175],[.441,.785,-.552,.414,.165],
    [.446,.782,-.551,.346,.155],[.45,.78,-.551,.264,.147],
    [.458,.777,-.55,.192,.14],[.479,.773,-.549,.133,.138],
    [.519,.768,-.547,.091,.133],[.577,.762,-.544,.064,.127],
    [.68,.753,-.539,.041,.116],[.85,.738,-.53,.018,.092],
    [.971,.727,-.523,.004,.077],[.997,.72,-.52,-.004,.073],
    [1.012,.698,-.514,-.016,.069],[1.018,.676,-.504,-.028,.063]
  ],9);
  cover(group,gasket,0,.449,.30,.459,.022,.246,.114,.009,7);
  cover(group,basalt,0,.459,.30,.381,.012,.185,.089,.005);

  // Deep magazine: the board leaves and the lipped stud stock share a well.
  cover(group,graphite,0,1.017,-.418,.651,.021,.148,.042,.009);
  cover(group,gasket,0,1.027,-.423,.62,.007,.115,.022,.003);
  function board(parent) {
    const sheet=node(parent);
    face(sheet,plaster,0,0,0,.609,1.219,.012,.003,.001,2);
    for(const s of sides) face(sheet,paper,0,0,s*.006,.605,1.217,.0017,.002,.0006,2);
    return sheet;
  }
  const leaves=[];
  for (let i=0;i<3;i++) {
    const leaf=board(group);leaf.position.set(0,.829-i*.004,-.465+i*.017);
    leaves.push(leaf);
  }
  function channel(parent,length,gauge) {
    const post=node(parent), w=.075+gauge;
    cover(post,zinc,0,0,-.014,w,length,.003,.0013,.0006,2);
    for(const s of sides) {
      cover(post,zinc,s*(w/2-.0014),0,.003,.0028,length,.035,.0012,.0005,2);
      cover(post,zinc,s*(w/2-.004),0,.02,.008,length,.002,.0009,0,2);
      cover(post,alloy,s*.021,0,-.011,.004,length-.012,.004,.0018,0,2);
    }
    return post;
  }
  const stock=[];
  for(const x of [-.105,0,.105]) {
    const stud=channel(group,1.226,0); stud.position.set(x,.796,-.391);
    stock.push(stud);
  }
  for(const s of sides) {
    const latch=node(group,s*.27,1.026,-.39);
    cover(latch,basalt,0,.015,0,.049,.065,.047,.012,.009);
    cover(latch,ember,0,.046,0,.042,.012,.039,.01,.004);
  }
  // Recessed service gills and a single flush rear hatch pull.
  const rear=node(group,0,.797,-.533);rear.rotation.x=-.054; rear.rotation.y=pi;
  face(rear,pearl,0,0,0,.5,.106,.017,.051,.006);
  face(rear,graphite,0,0,.008,.47,.079,.012,.039,.005);
  face(rear,gasket,0,.012,.014,.40,.043,.006,.021,.002);
  for(let i=-8;i<=8;i++) face(rear,basalt,i*.017,-.31,.023,.007,.076,.006,.0034,0,2);

  // Three captive strokes. The crown rotates on the last stage, not a deck.
  const well=node(group,0,1.018,-.179);
  cover(well,graphite,0,0,0,.604,.026,.338,.095,.01);
  const slides=[];
  let carriage=well;
  for(let i=0;i<3;i++) {
    const w=.571-.046*i, d=.31-.033*i;
    carriage=node(carriage); slides.push(carriage);
    cover(carriage,i===1?pearl:chalk,0,-.324,0,w,.669,d,.085-i*.01,.012,7);
    cover(carriage,graphite,0,.007,0,w+.004,.019,d+.004,.086-i*.01,.005,6);
    cover(carriage,i===2?ember:alloy,0,.016,0,w-.002,.006,d-.003,.085-i*.01,.002,6);
    for(const s of sides) {
      const guide=node(carriage,s*w/2,-.3,-.022);guide.rotation.y=s*pi/2;
      face(guide,alloy,0,0,0,.028,.592,.003,.013,.001);
      face(guide,basalt,0,0,.001,.009,.575,.003,.004,.001);
    }
  }
  joints.lift=control(well,0,1,v=>slides.forEach(p=>p.position.y=.565*v));
  const yaw=joints.yaw=hinge(carriage,'y',-155,155,0,.019,0);
  loft(yaw,chalk,[[0,.46,-.116,.118,.073],[.006,.492,-.128,.128,.079],[.023,.515,-.137,.142,.086],
    [.067,.531,-.14,.189,.095],[.146,.552,-.134,.278,.1],[.211,.562,-.115,.33,.105],
    [.265,.553,-.084,.33,.102],[.317,.525,-.048,.314,.098],[.361,.473,.014,.285,.087],
    [.395,.391,.101,.259,.067],[.404,.332,.151,.229,.038]],8);
  const S=joints.shoulder=hinge(yaw,'x',-28,169,0,.228,.229);
  // Opposing swept links leave a negative crescent between them as they fold.
  loft(S,chalk,[[-.174,.312,-.059,.048,.05],[-.161,.373,-.099,.086,.08],[-.122,.433,-.146,.128,.121],
    [-.06,.46,-.174,.16,.144],[0,.464,-.184,.174,.147],[.084,.45,-.166,.182,.14],
    [.175,.409,-.12,.188,.129],[.333,.367,-.065,.19,.11],[.445,.355,-.055,.175,.101],
    [.549,.362,-.075,.151,.098],[.63,.378,-.117,.138,.1],[.682,.38,-.13,.13,.102],
    [.738,.364,-.113,.106,.097],[.785,.321,-.072,.066,.063],[.807,.256,-.022,.019,.019]],7);
  const E=joints.elbow=hinge(S,'x',-158,149,0,.67,0);
  loft(E,pearl,[[-.119,.213,-.026,.027,.025],[-.101,.25,-.064,.071,.063],[-.049,.278,-.102,.108,.095],
    [.014,.281,-.106,.125,.096],[.093,.277,-.077,.15,.091],[.187,.259,-.051,.161,.084],
    [.241,.248,-.051,.158,.081],[.251,.243,-.05,.154,.079]],6);
  cover(E,graphite,0,.259,.052,.232,.023,.197,.078,.005,6);
  const F=joints.forearm=hinge(E,'y',-180,180,0,.267,.052);
  loft(F,chalk,[[0,.235,-.1,.101,.076],[.006,.244,-.104,.104,.081],
    [.046,.248,-.111,.102,.082],[.138,.254,-.132,.081,.086],[.23,.265,-.162,.06,.088],
    [.272,.263,-.163,.058,.087],[.33,.23,-.135,.031,.077],[.37,.168,-.077,-.025,.025]],6);
  const W=joints.wrist=hinge(F,'x',-137,137,0,.263,-.052);
  // Captive bearings with a fine witness ring. Opposite faces are mirrored,
  // including the undercut under the rolling edge of the ceramic cap.
  function bearing(parent,x,y,z,r,accent) {
    for(const s of sides) {
      const axle=node(parent,s*x,y,z);axle.rotation.z=-s*pi/2;
      const spin=(mat,rows)=>turned(axle,mat,0,0,0,rows.map(([t,u])=>[t*r,u*r]),'y',40);
      spin(graphite,[[-.41,.87],[-.22,1],[-.04,1],[0,.966],[.006,.72],[.006,0]]);
      spin(accent?ember:steel,[[0,.905],[.021,.904],[.023,.765]]);
      spin(chalk,[[.013,.837],[.037,.839],[.068,.807],[.09,.722],[.104,.51],[.11,0]]);
      if(accent) {
        const mark=cover(axle,ember,0,.105*r,.583*r,r*.072,.009,r*.251,r*.035,.001,3);
        mark.rotation.y=.15;
      }
    }
  }
  bearing(S,.289,0,0,.158,true);
  bearing(E,.19,0,0,.119,false);
  bearing(W,.139,0,0,.093,false);
  loft(W,graphite,[[-.091,.14,-.03,.027,.027],[-.051,.185,-.077,.071,.07],[.002,.191,-.093,.092,.078],[.068,.196,-.083,.081,.073],[.095,.196,-.081,.081,.075]]);
  const R=joints.roll=hinge(W,'y',-180,180,0,.093,0);
  button(R,alloy,0,.004,0,.093,.019);
  // A four-position internal barrel. Only the selected cassette can pass
  // through the sliding shutter, so no inactive tooling hangs off the wrist.
  loft(R,chalk,[[.011,.188,-.078,.078,.074],[.015,.218,-.087,.087,.081],
    [.045,.274,-.113,.113,.096],[.082,.291,-.123,.123,.101],
    [.133,.29,-.121,.121,.1],[.163,.271,-.111,.111,.096],[.18,.243,-.096,.096,.086]],7);
  cover(R,graphite,0,.181,0,.247,.025,.193,.084,.011,6);
  cover(R,gasket,0,.194,0,.206,.006,.135,.064,.002,6);
  const shutter=cover(R,pearl,0,.197,0,.202,.009,.129,.062,.004,6);
  const barrel=node(R,0,.106,0); barrel.name='Index drum';
  turned(barrel,basalt,0,0,0,[[-.145,0],[-.145,.067],[-.139,.076],[.139,.076],[.145,.067],[.145,0]],'x',32);
  for(const s of sides) {
    const end=node(barrel,s*.146,0,0);end.rotation.z=-s*pi/2;
    button(end,graphite,0,0,0,.066,.009);
    button(end,ember,0,.005,0,.05,.009);
    cover(end,gasket,0,.01,-.023,.008,.004,.026,.004,.001);
  }
  const slots=['grip','vacuum','driver','blade'];
  for(const [i,name] of slots.entries()) {
    const socket=node(barrel);socket.rotation.x=i*pi/2;
    const tool=tools[name]=node(socket,0,.094); tool.name=name;
    button(tool,steel,0,.003,0,.055,.014);
  }
  joints.turret=control(barrel,0,3,value=>{
    const index=Math.round(value);barrel.rotation.x=-index*pi/2;
    for(const [i,key] of slots.entries()) tools[key].visible=i===index;
    shutter.visible=false;
  });
  const grip=tools.grip;
  cover(grip,basalt,0,.021,0,.193,.038,.104,.026,.008);
  const fingers=sides.map(s=>{
    const finger=node(grip);
    loft(finger,alloy,[[.032,.042,-.044,.044,.01],[.045,.04,-.044,.044,.01],[.069,.026,-.042,.042,.009],[.149,.02,-.038,.038,.007],[.153,.016,-.033,.033,.005]],3);
    cover(finger,gasket,-s*.012,.116,0,.012,.071,.075,.005,.002,2);
    cover(finger,ember,s*.012,.118,0,.005,.052,.032,.002,.001,2);
    return finger;
  });
  joints.gripper=control(grip,0,1,v=>fingers.forEach((p,i)=>p.position.x=sides[i]*(.018+.067*v)));
  const upright=tools.stud=node(grip,0,.112,0);upright.rotation.x=-pi/2;
  const bottom=channel(upright,1.226,0);bottom.position.y=-.585;
  const top=channel(upright,1.226,-.007);top.position.set(0,.58,.003);
  const vacuum=tools.vacuum;
  cover(vacuum,basalt,0,.03,0,.19,.055,.117,.039,.012);
  const cups=[];
  for (const x of sides) for (const z of sides) {
    const spoke=node(vacuum,0,.032,0);spoke.rotation.y=Math.atan2(x*.19,z*.34);
    const rails=[];
    for(let i=0;i<3;i++) rails.push(cover(spoke,[pearl,alloy,basalt][i],0,.009*i,0,.047-i*.007,.034,.158,.013,.004,3));
    const puck=node(spoke);
    button(puck,graphite,0,.023,0,.049,.042,'y',20);
    button(puck,ember,0,.047,0,.046,.017,'y',20);
    turned(puck,gasket,0,0,0,[[.054,.04],[.073,.075],[.077,.075],[.082,.062],[.094,.084],[.098,.084],[.098,0]],'y',24);
    cups.push({puck,rails});
  }
  joints.suction=control(vacuum,0,1,v=>{
    for(const {puck,rails} of cups) {
      const reach=.077+.312*v; puck.position.z=reach;
      for(const [i,rail] of rails.entries()) {rail.position.z=reach*(i+.5)/3;rail.scale.z=reach/.389;}
    }
  });
  tools.board=board(vacuum);tools.board.rotation.x=-pi/2;tools.board.position.y=.137;
  turned(tools.driver,graphite,0,0,0,[[.008,.052],[.022,.059],[.095,.059],[.111,.05],[.114,.04],[.124,.04],[.128,.032],[.128,0]]);
  button(tools.driver,ember,0,.079,0,.06,.016);
  turned(tools.driver,steel,0,0,0,[[.122,.03],[.157,.029],[.179,.017],[.184,.017],[.185,0]]);
  button(tools.driver,alloy,0,.196,0,.008,.033,'y',6);
  turned(tools.driver,graphite,0,0,0,[[.212,0],[.212,.011],[.216,.011],[.223,.005],[.25,.004],[.263,0]],'y',14);
  const blade=tools.blade;
  cover(blade,basalt,0,.041,0,.175,.078,.089,.031,.008);
  const knife=node(blade,0,.102);knife.rotation.x=.34;
  cover(knife,pearl,0,0,0,.302,.061,.099,.02,.01);
  cover(knife,graphite,0,.019,-.015,.493,.05,.097,.016,.008);
  cover(knife,steel,0,.044,-.068,.518,.012,.177,.005,.003);
  cover(knife,alloy,0,.049,-.154,.518,.006,.019,.004,.002);
  cover(knife,ember,0,.04,.024,.397,.009,.012,.004,.002);

  // [stroke, swivel, humerus, relative elbow, pronation, flexion, roll, tool]
  const poses={
    drive:     [0,0,160,-151,0,-16,0,null],
    setStud:   [(1.198-1.265-.67*Math.cos(135*rad)-.53*Math.cos(42*rad))/1.695,0,135,-93,0,48,0,0],
    liftBoard: [.15,47,53,74,0,-26,0,1],
    screwHigh: [1,0,22,55,0,13,0,2],
    finish:    [.48,6,94,-58,0,44,0,3]
  };
  function pose(name) {
    if(!Object.hasOwn(poses,name)) throw new RangeError(`Unknown pose: ${name}`);
    const [lift,yawAngle,shoulder,elbow,forearm,wrist,roll,index]=poses[name];
    joints.lift.set(lift);
    for(const [joint,value] of [[yaw,yawAngle],[S,shoulder],[E,elbow],[F,forearm],[W,wrist],[R,roll]]) joint.set(value*rad);
    joints.turret.set(index??0);
    if(index===null) {grip.visible=false;shutter.visible=true;}
    joints.gripper.set(index===0?.56:0);joints.suction.set(index===1?1:0);
    leaves[2].visible=index!==1;stock[1].visible=index!==0;
    group.updateMatrixWorld(true);
  }
  pose('drive');
  return {group,joints,tools,pose,leaves,stock,shutter,carriage};
}
