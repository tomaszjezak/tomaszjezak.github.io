var j_=(async function(i={}){var e,t=i,n=typeof window=="object",r=typeof WorkerGlobalScope<"u",s=typeof process=="object"&&process.versions?.node&&process.type!="renderer",a=!n&&!s&&!r;if(s){let{createRequire:o}=await import("module");var c=o(import.meta.url)}var u=[],d="./this.program",f=(o,l)=>{throw l},_=import.meta.url,m="";function g(o){return t.locateFile?t.locateFile(o,m):m+o}var M,C;if(s){if(!(typeof process=="object"&&process.versions?.node&&process.type!="renderer"))throw new Error("not compiled for this environment (did you build to HTML and try to run it not on the web, or set ENVIRONMENT to something - like node - and run it someplace else - like on the web?)");var v=process.versions.node,S=v.split(".").slice(0,3);if(S=S[0]*1e4+S[1]*100+S[2].split("-")[0]*1,S<16e4)throw new Error("This emscripten-generated code requires node v16.0.0 (detected v"+v+")");var E=c("fs");_.startsWith("file:")&&(m=c("path").dirname(c("url").fileURLToPath(_))+"/"),C=l=>{l=k(l)?new URL(l):l;var h=E.readFileSync(l);return b(Buffer.isBuffer(h)),h},M=async(l,h=!0)=>{l=k(l)?new URL(l):l;var p=E.readFileSync(l,h?void 0:"utf8");return b(h?Buffer.isBuffer(p):typeof p=="string"),p},process.argv.length>1&&(d=process.argv[1].replace(/\\/g,"/")),u=process.argv.slice(2),f=(l,h)=>{throw process.exitCode=l,h}}else if(a){if(typeof process=="object"&&process.versions?.node&&process.type!="renderer"||typeof window=="object"||typeof WorkerGlobalScope<"u")throw new Error("not compiled for this environment (did you build to HTML and try to run it not on the web, or set ENVIRONMENT to something - like node - and run it someplace else - like on the web?)")}else if(n||r){try{m=new URL(".",_).href}catch{}if(!(typeof window=="object"||typeof WorkerGlobalScope<"u"))throw new Error("not compiled for this environment (did you build to HTML and try to run it not on the web, or set ENVIRONMENT to something - like node - and run it someplace else - like on the web?)");r&&(C=o=>{var l=new XMLHttpRequest;return l.open("GET",o,!1),l.responseType="arraybuffer",l.send(null),new Uint8Array(l.response)}),M=async o=>{if(k(o))return new Promise((h,p)=>{var x=new XMLHttpRequest;x.open("GET",o,!0),x.responseType="arraybuffer",x.onload=()=>{if(x.status==200||x.status==0&&x.response){h(x.response);return}p(x.status)},x.onerror=p,x.send(null)});var l=await fetch(o,{credentials:"same-origin"});if(l.ok)return l.arrayBuffer();throw new Error(l.status+" : "+l.url)}}else throw new Error("environment detection error");var P=console.log.bind(console),T=console.error.bind(console);b(!a,"shell environment detected but not enabled at build time.  Add `shell` to `-sENVIRONMENT` to enable.");var D;typeof WebAssembly!="object"&&T("no native wasm support detected");var A=!1,y;function b(o,l){o||Te("Assertion failed"+(l?": "+l:""))}var k=o=>o.startsWith("file://");function N(){var o=Uc();b((o&3)==0),o==0&&(o+=4),Ne[o>>2]=34821223,Ne[o+4>>2]=2310721022,Ne[0]=1668509029}function z(){if(!A){var o=Uc();o==0&&(o+=4);var l=Ne[o>>2],h=Ne[o+4>>2];(l!=34821223||h!=2310721022)&&Te(`Stack overflow! Stack cookie has been overwritten at ${be(o)}, expected hex dwords 0x89BACDFE and 0x2135467, but received ${be(h)} ${be(l)}`),Ne[0]!=1668509029&&Te("Runtime error: The application has corrupted its heap memory area (address zero)!")}}class B extends Error{}class V extends B{}class G extends B{constructor(l){super(l),this.excPtr=l;let h=Kh(l);this.name=h[0],this.message=h[1]}}var X=!0;(()=>{var o=new Int16Array(1),l=new Int8Array(o.buffer);if(o[0]=25459,l[0]!==115||l[1]!==99)throw"Runtime error: expected the system to be little-endian! (Run with -sSUPPORT_BIG_ENDIAN to bypass)"})();function Y(o){Object.getOwnPropertyDescriptor(t,o)||Object.defineProperty(t,o,{configurable:!0,set(){Te(`Attempt to set \`Module.${o}\` after it has already been processed.  This can happen, for example, when code is injected via '--post-js' rather than '--pre-js'`)}})}function W(o){return()=>b(!1,`call to '${o}' via reference taken before Wasm module initialization`)}function te(o){Object.getOwnPropertyDescriptor(t,o)&&Te(`\`Module.${o}\` was supplied but \`${o}\` not included in INCOMING_MODULE_JS_API`)}function re(o){return o==="FS_createPath"||o==="FS_createDataFile"||o==="FS_createPreloadedFile"||o==="FS_unlink"||o==="addRunDependency"||o==="FS_createLazyFile"||o==="FS_createDevice"||o==="removeRunDependency"}function Z(o,l){typeof globalThis<"u"&&!Object.getOwnPropertyDescriptor(globalThis,o)&&Object.defineProperty(globalThis,o,{configurable:!0,get(){l()}})}function de(o,l){Z(o,()=>{ze(`\`${o}\` is not longer defined by emscripten. ${l}`)})}de("buffer","Please use HEAP8.buffer or wasmMemory.buffer"),de("asm","Please use wasmExports instead");function ye(o){Z(o,()=>{var l=`\`${o}\` is a library symbol and not included by default; add it to your library.js __deps or to DEFAULT_LIBRARY_FUNCS_TO_INCLUDE on the command line`,h=o;h.startsWith("_")||(h="$"+o),l+=` (e.g. -sDEFAULT_LIBRARY_FUNCS_TO_INCLUDE='${h}')`,re(o)&&(l+=". Alternatively, forcing filesystem support (-sFORCE_FILESYSTEM) can export this for you"),ze(l)}),We(o)}function We(o){Object.getOwnPropertyDescriptor(t,o)||Object.defineProperty(t,o,{configurable:!0,get(){var l=`'${o}' was not exported. add it to EXPORTED_RUNTIME_METHODS (see the Emscripten FAQ)`;re(o)&&(l+=". Alternatively, forcing filesystem support (-sFORCE_FILESYSTEM) can export this for you"),Te(l)}})}var fe,Re,He,$e,De,Ke,Ct,Se,Ne,yt,Me,Fe,Ue,qe=!1;function Be(){var o=He.buffer;$e=new Int8Array(o),Ke=new Int16Array(o),De=new Uint8Array(o),Ct=new Uint16Array(o),Se=new Int32Array(o),Ne=new Uint32Array(o),yt=new Float32Array(o),Me=new Float64Array(o),Fe=new BigInt64Array(o),Ue=new BigUint64Array(o)}b(typeof Int32Array<"u"&&typeof Float64Array<"u"&&Int32Array.prototype.subarray!=null&&Int32Array.prototype.set!=null,"JS engine does not provide full typed array support");function dt(){if(t.preRun)for(typeof t.preRun=="function"&&(t.preRun=[t.preRun]);t.preRun.length;)q(t.preRun.shift());Y("preRun"),pe(Ze)}function et(){b(!qe),qe=!0,z(),!t.noFSInit&&!I.initialized&&I.init(),he.init(),fr.__wasm_call_ctors(),I.ignorePermissions=!1}function Mt(){if(z(),t.postRun)for(typeof t.postRun=="function"&&(t.postRun=[t.postRun]);t.postRun.length;)Oe(t.postRun.shift());Y("postRun"),pe(ge)}var pt=0,wt=null,j={},Bt=null;function at(o){pt++,t.monitorRunDependencies?.(pt),o?(b(!j[o]),j[o]=1,Bt===null&&typeof setInterval<"u"&&(Bt=setInterval(()=>{if(A){clearInterval(Bt),Bt=null;return}var l=!1;for(var h in j)l||(l=!0,T("still waiting on run dependencies:")),T(`dependency: ${h}`);l&&T("(end of list)")},1e4))):T("warning: run dependency added without ID")}function Pt(o){if(pt--,t.monitorRunDependencies?.(pt),o?(b(j[o]),delete j[o]):T("warning: run dependency removed without ID"),pt==0&&(Bt!==null&&(clearInterval(Bt),Bt=null),wt)){var l=wt;wt=null,l()}}function Te(o){t.onAbort?.(o),o="Aborted("+o+")",T(o),A=!0;var l=new WebAssembly.RuntimeError(o);throw Re?.(l),l}function xt(o,l){return(...h)=>{b(qe,`native function \`${o}\` called before runtime initialization`);var p=fr[o];return b(p,`exported native function \`${o}\` not found`),b(h.length<=l,`native function \`${o}\` called with ${h.length} args but expects ${l}`),p(...h)}}var K;function ae(){return t.locateFile?g("mujoco.wasm"):new URL("mujoco.wasm",import.meta.url).href}function F(o){if(o==K&&D)return new Uint8Array(D);if(C)return C(o);throw"both async and sync fetching of the wasm failed"}async function R(o){if(!D)try{var l=await M(o);return new Uint8Array(l)}catch{}return F(o)}async function $(o,l){try{var h=await R(o),p=await WebAssembly.instantiate(h,l);return p}catch(x){T(`failed to asynchronously prepare wasm: ${x}`),k(K)&&T(`warning: Loading from a file URI (${K}) is not supported in most browsers. See https://emscripten.org/docs/getting_started/FAQ.html#how-do-i-run-a-local-webserver-for-testing-why-does-my-program-stall-in-downloading-or-preparing`),Te(x)}}async function ce(o,l,h){if(!o&&typeof WebAssembly.instantiateStreaming=="function"&&!k(l)&&!s)try{var p=fetch(l,{credentials:"same-origin"}),x=await WebAssembly.instantiateStreaming(p,h);return x}catch(w){T(`wasm streaming compile failed: ${w}`),T("falling back to ArrayBuffer instantiation")}return $(l,h)}function ue(){return{env:cd,wasi_snapshot_preview1:cd}}async function Le(){function o(L,U){return fr=L.exports,He=fr.memory,b(He,"memory not found in wasm exports"),Be(),sa=fr.__indirect_function_table,b(sa,"table not found in wasm exports"),tg(fr),Pt("wasm-instantiate"),fr}at("wasm-instantiate");var l=t;function h(L){return b(t===l,"the Module object should not be replaced during async compilation - perhaps the order of HTML elements is wrong?"),l=null,o(L.instance)}var p=ue();if(t.instantiateWasm)return new Promise((L,U)=>{try{t.instantiateWasm(p,(H,ne)=>{L(o(H,ne))})}catch(H){T(`Module.instantiateWasm callback failed with error: ${H}`),U(H)}});K??=ae();var x=await ce(D,K,p),w=h(x);return w}class Ae{name="ExitStatus";constructor(l){this.message=`Program terminated with exit(${l})`,this.status=l}}var pe=o=>{for(;o.length>0;)o.shift()(t)},ge=[],Oe=o=>ge.push(o),Ze=[],q=o=>Ze.push(o),_e=!0,be=o=>(b(typeof o=="number"),o>>>=0,"0x"+o.toString(16).padStart(8,"0")),ie=o=>id(o),se=()=>sd(),ze=o=>{ze.shown||={},ze.shown[o]||(ze.shown[o]=1,s&&(o="warning: "+o),T(o))},st=typeof TextDecoder<"u"?new TextDecoder:void 0,we=(o,l=0,h=NaN)=>{for(var p=l+h,x=l;o[x]&&!(x>=p);)++x;if(x-l>16&&o.buffer&&st)return st.decode(o.subarray(l,x));for(var w="";l<x;){var L=o[l++];if(!(L&128)){w+=String.fromCharCode(L);continue}var U=o[l++]&63;if((L&224)==192){w+=String.fromCharCode((L&31)<<6|U);continue}var H=o[l++]&63;if((L&240)==224?L=(L&15)<<12|U<<6|H:((L&248)!=240&&ze("Invalid UTF-8 leading byte "+be(L)+" encountered when deserializing a UTF-8 string in wasm memory to a JS string!"),L=(L&7)<<18|U<<12|H<<6|o[l++]&63),L<65536)w+=String.fromCharCode(L);else{var ne=L-65536;w+=String.fromCharCode(55296|ne>>10,56320|ne&1023)}}return w},lt=(o,l)=>(b(typeof o=="number",`UTF8ToString expects a number (got ${typeof o})`),o?we(De,o,l):""),tt=(o,l,h,p)=>Te(`Assertion failed: ${lt(o)}, at: `+[l?lt(l):"unknown filename",h,p?lt(p):"unknown function"]),ke=[],vt=0,tn=o=>{var l=new Lr(o);return l.get_caught()||(l.set_caught(!0),vt--),l.set_rethrown(!1),ke.push(l),ha(o),ld(o)},Pn=()=>{if(!ke.length)return 0;var o=ke[ke.length-1];return ha(o.excPtr),o.excPtr},Bn=0,Cs=()=>{Pe(0,0),b(ke.length>0);var o=ke.pop();Oc(o.excPtr),Bn=0};class Lr{constructor(l){this.excPtr=l,this.ptr=l-24}set_type(l){Ne[this.ptr+4>>2]=l}get_type(){return Ne[this.ptr+4>>2]}set_destructor(l){Ne[this.ptr+8>>2]=l}get_destructor(){return Ne[this.ptr+8>>2]}set_caught(l){l=l?1:0,$e[this.ptr+12]=l}get_caught(){return $e[this.ptr+12]!=0}set_rethrown(l){l=l?1:0,$e[this.ptr+13]=l}get_rethrown(){return $e[this.ptr+13]!=0}init(l,h){this.set_adjusted_ptr(0),this.set_type(l),this.set_destructor(h)}set_adjusted_ptr(l){Ne[this.ptr+16>>2]=l}get_adjusted_ptr(){return Ne[this.ptr+16>>2]}}var lr=o=>td(o),Dr=o=>{var l=Bn?.excPtr;if(!l)return lr(0),0;var h=new Lr(l);h.set_adjusted_ptr(l);var p=h.get_type();if(!p)return lr(0),l;for(var x of o){if(x===0||x===p)break;var w=h.ptr+16;if(ad(x,p,w))return lr(x),l}return lr(p),l},Ei=()=>Dr([]),Ps=o=>Dr([o]),qo=(o,l)=>Dr([o,l]),Is=()=>{var o=ke.pop();o||Te("no exception to throw");var l=o.excPtr;throw o.get_rethrown()||(ke.push(o),o.set_rethrown(!0),o.set_caught(!1),vt++),Bn=new G(l),Bn},Fr=o=>{if(o){var l=new Lr(o);ke.push(l),l.set_rethrown(!0),Is()}},Yo=(o,l,h)=>{var p=new Lr(o);throw p.init(l,h),Bn=new G(o),vt++,Bn},Zo=()=>vt,cr=o=>{throw Bn||(Bn=new G(o)),Bn},zt={isAbs:o=>o.charAt(0)==="/",splitPath:o=>{var l=/^(\/?|)([\s\S]*?)((?:\.{1,2}|[^\/]+?|)(\.[^.\/]*|))(?:[\/]*)$/;return l.exec(o).slice(1)},normalizeArray:(o,l)=>{for(var h=0,p=o.length-1;p>=0;p--){var x=o[p];x==="."?o.splice(p,1):x===".."?(o.splice(p,1),h++):h&&(o.splice(p,1),h--)}if(l)for(;h;h--)o.unshift("..");return o},normalize:o=>{var l=zt.isAbs(o),h=o.slice(-1)==="/";return o=zt.normalizeArray(o.split("/").filter(p=>!!p),!l).join("/"),!o&&!l&&(o="."),o&&h&&(o+="/"),(l?"/":"")+o},dirname:o=>{var l=zt.splitPath(o),h=l[0],p=l[1];return!h&&!p?".":(p&&(p=p.slice(0,-1)),h+p)},basename:o=>o&&o.match(/([^\/]+|\/)\/*$/)[1],join:(...o)=>zt.normalize(o.join("/")),join2:(o,l)=>zt.normalize(o+"/"+l)},Jo=()=>{if(s){var o=c("crypto");return l=>o.randomFillSync(l)}return l=>crypto.getRandomValues(l)},Ls=o=>{(Ls=Jo())(o)},Gi={resolve:(...o)=>{for(var l="",h=!1,p=o.length-1;p>=-1&&!h;p--){var x=p>=0?o[p]:I.cwd();if(typeof x!="string")throw new TypeError("Arguments to path.resolve must be strings");if(!x)return"";l=x+"/"+l,h=zt.isAbs(x)}return l=zt.normalizeArray(l.split("/").filter(w=>!!w),!h).join("/"),(h?"/":"")+l||"."},relative:(o,l)=>{o=Gi.resolve(o).slice(1),l=Gi.resolve(l).slice(1);function h(ne){for(var oe=0;oe<ne.length&&ne[oe]==="";oe++);for(var me=ne.length-1;me>=0&&ne[me]==="";me--);return oe>me?[]:ne.slice(oe,me-oe+1)}for(var p=h(o.split("/")),x=h(l.split("/")),w=Math.min(p.length,x.length),L=w,U=0;U<w;U++)if(p[U]!==x[U]){L=U;break}for(var H=[],U=L;U<p.length;U++)H.push("..");return H=H.concat(x.slice(L)),H.join("/")}},Ds=[],Vi=o=>{for(var l=0,h=0;h<o.length;++h){var p=o.charCodeAt(h);p<=127?l++:p<=2047?l+=2:p>=55296&&p<=57343?(l+=4,++h):l+=3}return l},Fs=(o,l,h,p)=>{if(b(typeof o=="string",`stringToUTF8Array expects a string (got ${typeof o})`),!(p>0))return 0;for(var x=h,w=h+p-1,L=0;L<o.length;++L){var U=o.codePointAt(L);if(U<=127){if(h>=w)break;l[h++]=U}else if(U<=2047){if(h+1>=w)break;l[h++]=192|U>>6,l[h++]=128|U&63}else if(U<=65535){if(h+2>=w)break;l[h++]=224|U>>12,l[h++]=128|U>>6&63,l[h++]=128|U&63}else{if(h+3>=w)break;U>1114111&&ze("Invalid Unicode code point "+be(U)+" encountered when serializing a JS string to a UTF-8 string in wasm memory! (Valid unicode code points should be in range 0-0x10FFFF)."),l[h++]=240|U>>18,l[h++]=128|U>>12&63,l[h++]=128|U>>6&63,l[h++]=128|U&63,L++}}return l[h]=0,h-x},O=(o,l,h)=>{var p=h>0?h:Vi(o)+1,x=new Array(p),w=Fs(o,x,0,x.length);return l&&(x.length=w),x},Q=()=>{if(!Ds.length){var o=null;if(s){var l=256,h=Buffer.alloc(l),p=0,x=process.stdin.fd;try{p=E.readSync(x,h,0,l)}catch(w){if(w.toString().includes("EOF"))p=0;else throw w}p>0&&(o=h.slice(0,p).toString("utf-8"))}else typeof window<"u"&&typeof window.prompt=="function"&&(o=window.prompt("Input: "),o!==null&&(o+=`
`));if(!o)return null;Ds=O(o,!0)}return Ds.shift()},he={ttys:[],init(){},shutdown(){},register(o,l){he.ttys[o]={input:[],output:[],ops:l},I.registerDevice(o,he.stream_ops)},stream_ops:{open(o){var l=he.ttys[o.node.rdev];if(!l)throw new I.ErrnoError(43);o.tty=l,o.seekable=!1},close(o){o.tty.ops.fsync(o.tty)},fsync(o){o.tty.ops.fsync(o.tty)},read(o,l,h,p,x){if(!o.tty||!o.tty.ops.get_char)throw new I.ErrnoError(60);for(var w=0,L=0;L<p;L++){var U;try{U=o.tty.ops.get_char(o.tty)}catch{throw new I.ErrnoError(29)}if(U===void 0&&w===0)throw new I.ErrnoError(6);if(U==null)break;w++,l[h+L]=U}return w&&(o.node.atime=Date.now()),w},write(o,l,h,p,x){if(!o.tty||!o.tty.ops.put_char)throw new I.ErrnoError(60);try{for(var w=0;w<p;w++)o.tty.ops.put_char(o.tty,l[h+w])}catch{throw new I.ErrnoError(29)}return p&&(o.node.mtime=o.node.ctime=Date.now()),w}},default_tty_ops:{get_char(o){return Q()},put_char(o,l){l===null||l===10?(P(we(o.output)),o.output=[]):l!=0&&o.output.push(l)},fsync(o){o.output?.length>0&&(P(we(o.output)),o.output=[])},ioctl_tcgets(o){return{c_iflag:25856,c_oflag:5,c_cflag:191,c_lflag:35387,c_cc:[3,28,127,21,4,0,1,0,17,19,26,0,18,15,23,22,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]}},ioctl_tcsets(o,l,h){return 0},ioctl_tiocgwinsz(o){return[24,80]}},default_tty1_ops:{put_char(o,l){l===null||l===10?(T(we(o.output)),o.output=[]):l!=0&&o.output.push(l)},fsync(o){o.output?.length>0&&(T(we(o.output)),o.output=[])}}},le=o=>{Te("internal error: mmapAlloc called but `emscripten_builtin_memalign` native symbol not exported")},ee={ops_table:null,mount(o){return ee.createNode(null,"/",16895,0)},createNode(o,l,h,p){if(I.isBlkdev(h)||I.isFIFO(h))throw new I.ErrnoError(63);ee.ops_table||={dir:{node:{getattr:ee.node_ops.getattr,setattr:ee.node_ops.setattr,lookup:ee.node_ops.lookup,mknod:ee.node_ops.mknod,rename:ee.node_ops.rename,unlink:ee.node_ops.unlink,rmdir:ee.node_ops.rmdir,readdir:ee.node_ops.readdir,symlink:ee.node_ops.symlink},stream:{llseek:ee.stream_ops.llseek}},file:{node:{getattr:ee.node_ops.getattr,setattr:ee.node_ops.setattr},stream:{llseek:ee.stream_ops.llseek,read:ee.stream_ops.read,write:ee.stream_ops.write,mmap:ee.stream_ops.mmap,msync:ee.stream_ops.msync}},link:{node:{getattr:ee.node_ops.getattr,setattr:ee.node_ops.setattr,readlink:ee.node_ops.readlink},stream:{}},chrdev:{node:{getattr:ee.node_ops.getattr,setattr:ee.node_ops.setattr},stream:I.chrdev_stream_ops}};var x=I.createNode(o,l,h,p);return I.isDir(x.mode)?(x.node_ops=ee.ops_table.dir.node,x.stream_ops=ee.ops_table.dir.stream,x.contents={}):I.isFile(x.mode)?(x.node_ops=ee.ops_table.file.node,x.stream_ops=ee.ops_table.file.stream,x.usedBytes=0,x.contents=null):I.isLink(x.mode)?(x.node_ops=ee.ops_table.link.node,x.stream_ops=ee.ops_table.link.stream):I.isChrdev(x.mode)&&(x.node_ops=ee.ops_table.chrdev.node,x.stream_ops=ee.ops_table.chrdev.stream),x.atime=x.mtime=x.ctime=Date.now(),o&&(o.contents[l]=x,o.atime=o.mtime=o.ctime=x.atime),x},getFileDataAsTypedArray(o){return o.contents?o.contents.subarray?o.contents.subarray(0,o.usedBytes):new Uint8Array(o.contents):new Uint8Array(0)},expandFileStorage(o,l){var h=o.contents?o.contents.length:0;if(!(h>=l)){var p=1024*1024;l=Math.max(l,h*(h<p?2:1.125)>>>0),h!=0&&(l=Math.max(l,256));var x=o.contents;o.contents=new Uint8Array(l),o.usedBytes>0&&o.contents.set(x.subarray(0,o.usedBytes),0)}},resizeFileStorage(o,l){if(o.usedBytes!=l)if(l==0)o.contents=null,o.usedBytes=0;else{var h=o.contents;o.contents=new Uint8Array(l),h&&o.contents.set(h.subarray(0,Math.min(l,o.usedBytes))),o.usedBytes=l}},node_ops:{getattr(o){var l={};return l.dev=I.isChrdev(o.mode)?o.id:1,l.ino=o.id,l.mode=o.mode,l.nlink=1,l.uid=0,l.gid=0,l.rdev=o.rdev,I.isDir(o.mode)?l.size=4096:I.isFile(o.mode)?l.size=o.usedBytes:I.isLink(o.mode)?l.size=o.link.length:l.size=0,l.atime=new Date(o.atime),l.mtime=new Date(o.mtime),l.ctime=new Date(o.ctime),l.blksize=4096,l.blocks=Math.ceil(l.size/l.blksize),l},setattr(o,l){for(let h of["mode","atime","mtime","ctime"])l[h]!=null&&(o[h]=l[h]);l.size!==void 0&&ee.resizeFileStorage(o,l.size)},lookup(o,l){throw new I.ErrnoError(44)},mknod(o,l,h,p){return ee.createNode(o,l,h,p)},rename(o,l,h){var p;try{p=I.lookupNode(l,h)}catch{}if(p){if(I.isDir(o.mode))for(var x in p.contents)throw new I.ErrnoError(55);I.hashRemoveNode(p)}delete o.parent.contents[o.name],l.contents[h]=o,o.name=h,l.ctime=l.mtime=o.parent.ctime=o.parent.mtime=Date.now()},unlink(o,l){delete o.contents[l],o.ctime=o.mtime=Date.now()},rmdir(o,l){var h=I.lookupNode(o,l);for(var p in h.contents)throw new I.ErrnoError(55);delete o.contents[l],o.ctime=o.mtime=Date.now()},readdir(o){return[".","..",...Object.keys(o.contents)]},symlink(o,l,h){var p=ee.createNode(o,l,41471,0);return p.link=h,p},readlink(o){if(!I.isLink(o.mode))throw new I.ErrnoError(28);return o.link}},stream_ops:{read(o,l,h,p,x){var w=o.node.contents;if(x>=o.node.usedBytes)return 0;var L=Math.min(o.node.usedBytes-x,p);if(b(L>=0),L>8&&w.subarray)l.set(w.subarray(x,x+L),h);else for(var U=0;U<L;U++)l[h+U]=w[x+U];return L},write(o,l,h,p,x,w){if(b(!(l instanceof ArrayBuffer)),l.buffer===$e.buffer&&(w=!1),!p)return 0;var L=o.node;if(L.mtime=L.ctime=Date.now(),l.subarray&&(!L.contents||L.contents.subarray)){if(w)return b(x===0,"canOwn must imply no weird position inside the file"),L.contents=l.subarray(h,h+p),L.usedBytes=p,p;if(L.usedBytes===0&&x===0)return L.contents=l.slice(h,h+p),L.usedBytes=p,p;if(x+p<=L.usedBytes)return L.contents.set(l.subarray(h,h+p),x),p}if(ee.expandFileStorage(L,x+p),L.contents.subarray&&l.subarray)L.contents.set(l.subarray(h,h+p),x);else for(var U=0;U<p;U++)L.contents[x+U]=l[h+U];return L.usedBytes=Math.max(L.usedBytes,x+p),p},llseek(o,l,h){var p=l;if(h===1?p+=o.position:h===2&&I.isFile(o.node.mode)&&(p+=o.node.usedBytes),p<0)throw new I.ErrnoError(28);return p},mmap(o,l,h,p,x){if(!I.isFile(o.node.mode))throw new I.ErrnoError(43);var w,L,U=o.node.contents;if(!(x&2)&&U&&U.buffer===$e.buffer)L=!1,w=U.byteOffset;else{if(L=!0,w=le(l),!w)throw new I.ErrnoError(48);U&&((h>0||h+l<U.length)&&(U.subarray?U=U.subarray(h,h+l):U=Array.prototype.slice.call(U,h,h+l)),$e.set(U,w))}return{ptr:w,allocated:L}},msync(o,l,h,p,x){return ee.stream_ops.write(o,l,0,p,h,!1),0}}},Ge=async o=>{var l=await M(o);return b(l,`Loading data file "${o}" failed (no arrayBuffer).`),new Uint8Array(l)},je=(...o)=>I.createDataFile(...o),Ve=o=>{for(var l=o;;){if(!j[o])return o;o=l+Math.random()}},Xe=[],nt=(o,l,h,p)=>{typeof Browser<"u"&&Browser.init();var x=!1;return Xe.forEach(w=>{x||w.canHandle(l)&&(w.handle(o,l,h,p),x=!0)}),x},ct=(o,l,h,p,x,w,L,U,H,ne)=>{var oe=l?Gi.resolve(zt.join2(o,l)):o,me=Ve(`cp ${oe}`);function ve(xe){function Ee(it){ne?.(),U||je(o,l,it,p,x,H),w?.(),Pt(me)}nt(xe,oe,Ee,()=>{L?.(),Pt(me)})||Ee(xe)}at(me),typeof h=="string"?Ge(h).then(ve,L):ve(h)},Rt=o=>{var l={r:0,"r+":2,w:577,"w+":578,a:1089,"a+":1090},h=l[o];if(typeof h>"u")throw new Error(`Unknown file open mode: ${o}`);return h},Qe=(o,l)=>{var h=0;return o&&(h|=365),l&&(h|=146),h},Et=o=>lt(ed(o)),Zt={EPERM:63,ENOENT:44,ESRCH:71,EINTR:27,EIO:29,ENXIO:60,E2BIG:1,ENOEXEC:45,EBADF:8,ECHILD:12,EAGAIN:6,EWOULDBLOCK:6,ENOMEM:48,EACCES:2,EFAULT:21,ENOTBLK:105,EBUSY:10,EEXIST:20,EXDEV:75,ENODEV:43,ENOTDIR:54,EISDIR:31,EINVAL:28,ENFILE:41,EMFILE:33,ENOTTY:59,ETXTBSY:74,EFBIG:22,ENOSPC:51,ESPIPE:70,EROFS:69,EMLINK:34,EPIPE:64,EDOM:18,ERANGE:68,ENOMSG:49,EIDRM:24,ECHRNG:106,EL2NSYNC:156,EL3HLT:107,EL3RST:108,ELNRNG:109,EUNATCH:110,ENOCSI:111,EL2HLT:112,EDEADLK:16,ENOLCK:46,EBADE:113,EBADR:114,EXFULL:115,ENOANO:104,EBADRQC:103,EBADSLT:102,EDEADLOCK:16,EBFONT:101,ENOSTR:100,ENODATA:116,ETIME:117,ENOSR:118,ENONET:119,ENOPKG:120,EREMOTE:121,ENOLINK:47,EADV:122,ESRMNT:123,ECOMM:124,EPROTO:65,EMULTIHOP:36,EDOTDOT:125,EBADMSG:9,ENOTUNIQ:126,EBADFD:127,EREMCHG:128,ELIBACC:129,ELIBBAD:130,ELIBSCN:131,ELIBMAX:132,ELIBEXEC:133,ENOSYS:52,ENOTEMPTY:55,ENAMETOOLONG:37,ELOOP:32,EOPNOTSUPP:138,EPFNOSUPPORT:139,ECONNRESET:15,ENOBUFS:42,EAFNOSUPPORT:5,EPROTOTYPE:67,ENOTSOCK:57,ENOPROTOOPT:50,ESHUTDOWN:140,ECONNREFUSED:14,EADDRINUSE:3,ECONNABORTED:13,ENETUNREACH:40,ENETDOWN:38,ETIMEDOUT:73,EHOSTDOWN:142,EHOSTUNREACH:23,EINPROGRESS:26,EALREADY:7,EDESTADDRREQ:17,EMSGSIZE:35,EPROTONOSUPPORT:66,ESOCKTNOSUPPORT:137,EADDRNOTAVAIL:4,ENETRESET:39,EISCONN:30,ENOTCONN:53,ETOOMANYREFS:141,EUSERS:136,EDQUOT:19,ESTALE:72,ENOTSUP:138,ENOMEDIUM:148,EILSEQ:25,EOVERFLOW:61,ECANCELED:11,ENOTRECOVERABLE:56,EOWNERDEAD:62,ESTRPIPE:135},I={root:null,mounts:[],devices:{},streams:[],nextInode:1,nameTable:null,currentPath:"/",initialized:!1,ignorePermissions:!0,filesystems:null,syncFSRequests:0,readFiles:{},ErrnoError:class extends Error{name="ErrnoError";constructor(o){super(qe?Et(o):""),this.errno=o;for(var l in Zt)if(Zt[l]===o){this.code=l;break}}},FSStream:class{shared={};get object(){return this.node}set object(o){this.node=o}get isRead(){return(this.flags&2097155)!==1}get isWrite(){return(this.flags&2097155)!==0}get isAppend(){return this.flags&1024}get flags(){return this.shared.flags}set flags(o){this.shared.flags=o}get position(){return this.shared.position}set position(o){this.shared.position=o}},FSNode:class{node_ops={};stream_ops={};readMode=365;writeMode=146;mounted=null;constructor(o,l,h,p){o||(o=this),this.parent=o,this.mount=o.mount,this.id=I.nextInode++,this.name=l,this.mode=h,this.rdev=p,this.atime=this.mtime=this.ctime=Date.now()}get read(){return(this.mode&this.readMode)===this.readMode}set read(o){o?this.mode|=this.readMode:this.mode&=~this.readMode}get write(){return(this.mode&this.writeMode)===this.writeMode}set write(o){o?this.mode|=this.writeMode:this.mode&=~this.writeMode}get isFolder(){return I.isDir(this.mode)}get isDevice(){return I.isChrdev(this.mode)}},lookupPath(o,l={}){if(!o)throw new I.ErrnoError(44);l.follow_mount??=!0,zt.isAbs(o)||(o=I.cwd()+"/"+o);e:for(var h=0;h<40;h++){for(var p=o.split("/").filter(ne=>!!ne),x=I.root,w="/",L=0;L<p.length;L++){var U=L===p.length-1;if(U&&l.parent)break;if(p[L]!=="."){if(p[L]===".."){if(w=zt.dirname(w),I.isRoot(x)){o=w+"/"+p.slice(L+1).join("/");continue e}else x=x.parent;continue}w=zt.join2(w,p[L]);try{x=I.lookupNode(x,p[L])}catch(ne){if(ne?.errno===44&&U&&l.noent_okay)return{path:w};throw ne}if(I.isMountpoint(x)&&(!U||l.follow_mount)&&(x=x.mounted.root),I.isLink(x.mode)&&(!U||l.follow)){if(!x.node_ops.readlink)throw new I.ErrnoError(52);var H=x.node_ops.readlink(x);zt.isAbs(H)||(H=zt.dirname(w)+"/"+H),o=H+"/"+p.slice(L+1).join("/");continue e}}}return{path:w,node:x}}throw new I.ErrnoError(32)},getPath(o){for(var l;;){if(I.isRoot(o)){var h=o.mount.mountpoint;return l?h[h.length-1]!=="/"?`${h}/${l}`:h+l:h}l=l?`${o.name}/${l}`:o.name,o=o.parent}},hashName(o,l){for(var h=0,p=0;p<l.length;p++)h=(h<<5)-h+l.charCodeAt(p)|0;return(o+h>>>0)%I.nameTable.length},hashAddNode(o){var l=I.hashName(o.parent.id,o.name);o.name_next=I.nameTable[l],I.nameTable[l]=o},hashRemoveNode(o){var l=I.hashName(o.parent.id,o.name);if(I.nameTable[l]===o)I.nameTable[l]=o.name_next;else for(var h=I.nameTable[l];h;){if(h.name_next===o){h.name_next=o.name_next;break}h=h.name_next}},lookupNode(o,l){var h=I.mayLookup(o);if(h)throw new I.ErrnoError(h);for(var p=I.hashName(o.id,l),x=I.nameTable[p];x;x=x.name_next){var w=x.name;if(x.parent.id===o.id&&w===l)return x}return I.lookup(o,l)},createNode(o,l,h,p){b(typeof o=="object");var x=new I.FSNode(o,l,h,p);return I.hashAddNode(x),x},destroyNode(o){I.hashRemoveNode(o)},isRoot(o){return o===o.parent},isMountpoint(o){return!!o.mounted},isFile(o){return(o&61440)===32768},isDir(o){return(o&61440)===16384},isLink(o){return(o&61440)===40960},isChrdev(o){return(o&61440)===8192},isBlkdev(o){return(o&61440)===24576},isFIFO(o){return(o&61440)===4096},isSocket(o){return(o&49152)===49152},flagsToPermissionString(o){var l=["r","w","rw"][o&3];return o&512&&(l+="w"),l},nodePermissions(o,l){return I.ignorePermissions?0:l.includes("r")&&!(o.mode&292)||l.includes("w")&&!(o.mode&146)||l.includes("x")&&!(o.mode&73)?2:0},mayLookup(o){if(!I.isDir(o.mode))return 54;var l=I.nodePermissions(o,"x");return l||(o.node_ops.lookup?0:2)},mayCreate(o,l){if(!I.isDir(o.mode))return 54;try{var h=I.lookupNode(o,l);return 20}catch{}return I.nodePermissions(o,"wx")},mayDelete(o,l,h){var p;try{p=I.lookupNode(o,l)}catch(w){return w.errno}var x=I.nodePermissions(o,"wx");if(x)return x;if(h){if(!I.isDir(p.mode))return 54;if(I.isRoot(p)||I.getPath(p)===I.cwd())return 10}else if(I.isDir(p.mode))return 31;return 0},mayOpen(o,l){return o?I.isLink(o.mode)?32:I.isDir(o.mode)&&(I.flagsToPermissionString(l)!=="r"||l&576)?31:I.nodePermissions(o,I.flagsToPermissionString(l)):44},checkOpExists(o,l){if(!o)throw new I.ErrnoError(l);return o},MAX_OPEN_FDS:4096,nextfd(){for(var o=0;o<=I.MAX_OPEN_FDS;o++)if(!I.streams[o])return o;throw new I.ErrnoError(33)},getStreamChecked(o){var l=I.getStream(o);if(!l)throw new I.ErrnoError(8);return l},getStream:o=>I.streams[o],createStream(o,l=-1){return b(l>=-1),o=Object.assign(new I.FSStream,o),l==-1&&(l=I.nextfd()),o.fd=l,I.streams[l]=o,o},closeStream(o){I.streams[o]=null},dupStream(o,l=-1){var h=I.createStream(o,l);return h.stream_ops?.dup?.(h),h},doSetAttr(o,l,h){var p=o?.stream_ops.setattr,x=p?o:l;p??=l.node_ops.setattr,I.checkOpExists(p,63),p(x,h)},chrdev_stream_ops:{open(o){var l=I.getDevice(o.node.rdev);o.stream_ops=l.stream_ops,o.stream_ops.open?.(o)},llseek(){throw new I.ErrnoError(70)}},major:o=>o>>8,minor:o=>o&255,makedev:(o,l)=>o<<8|l,registerDevice(o,l){I.devices[o]={stream_ops:l}},getDevice:o=>I.devices[o],getMounts(o){for(var l=[],h=[o];h.length;){var p=h.pop();l.push(p),h.push(...p.mounts)}return l},syncfs(o,l){typeof o=="function"&&(l=o,o=!1),I.syncFSRequests++,I.syncFSRequests>1&&T(`warning: ${I.syncFSRequests} FS.syncfs operations in flight at once, probably just doing extra work`);var h=I.getMounts(I.root.mount),p=0;function x(L){return b(I.syncFSRequests>0),I.syncFSRequests--,l(L)}function w(L){if(L)return w.errored?void 0:(w.errored=!0,x(L));++p>=h.length&&x(null)}h.forEach(L=>{if(!L.type.syncfs)return w(null);L.type.syncfs(L,o,w)})},mount(o,l,h){if(typeof o=="string")throw o;var p=h==="/",x=!h,w;if(p&&I.root)throw new I.ErrnoError(10);if(!p&&!x){var L=I.lookupPath(h,{follow_mount:!1});if(h=L.path,w=L.node,I.isMountpoint(w))throw new I.ErrnoError(10);if(!I.isDir(w.mode))throw new I.ErrnoError(54)}var U={type:o,opts:l,mountpoint:h,mounts:[]},H=o.mount(U);return H.mount=U,U.root=H,p?I.root=H:w&&(w.mounted=U,w.mount&&w.mount.mounts.push(U)),H},unmount(o){var l=I.lookupPath(o,{follow_mount:!1});if(!I.isMountpoint(l.node))throw new I.ErrnoError(28);var h=l.node,p=h.mounted,x=I.getMounts(p);Object.keys(I.nameTable).forEach(L=>{for(var U=I.nameTable[L];U;){var H=U.name_next;x.includes(U.mount)&&I.destroyNode(U),U=H}}),h.mounted=null;var w=h.mount.mounts.indexOf(p);b(w!==-1),h.mount.mounts.splice(w,1)},lookup(o,l){return o.node_ops.lookup(o,l)},mknod(o,l,h){var p=I.lookupPath(o,{parent:!0}),x=p.node,w=zt.basename(o);if(!w)throw new I.ErrnoError(28);if(w==="."||w==="..")throw new I.ErrnoError(20);var L=I.mayCreate(x,w);if(L)throw new I.ErrnoError(L);if(!x.node_ops.mknod)throw new I.ErrnoError(63);return x.node_ops.mknod(x,w,l,h)},statfs(o){return I.statfsNode(I.lookupPath(o,{follow:!0}).node)},statfsStream(o){return I.statfsNode(o.node)},statfsNode(o){var l={bsize:4096,frsize:4096,blocks:1e6,bfree:5e5,bavail:5e5,files:I.nextInode,ffree:I.nextInode-1,fsid:42,flags:2,namelen:255};return o.node_ops.statfs&&Object.assign(l,o.node_ops.statfs(o.mount.opts.root)),l},create(o,l=438){return l&=4095,l|=32768,I.mknod(o,l,0)},mkdir(o,l=511){return l&=1023,l|=16384,I.mknod(o,l,0)},mkdirTree(o,l){var h=o.split("/"),p="";for(var x of h)if(x){(p||zt.isAbs(o))&&(p+="/"),p+=x;try{I.mkdir(p,l)}catch(w){if(w.errno!=20)throw w}}},mkdev(o,l,h){return typeof h>"u"&&(h=l,l=438),l|=8192,I.mknod(o,l,h)},symlink(o,l){if(!Gi.resolve(o))throw new I.ErrnoError(44);var h=I.lookupPath(l,{parent:!0}),p=h.node;if(!p)throw new I.ErrnoError(44);var x=zt.basename(l),w=I.mayCreate(p,x);if(w)throw new I.ErrnoError(w);if(!p.node_ops.symlink)throw new I.ErrnoError(63);return p.node_ops.symlink(p,x,o)},rename(o,l){var h=zt.dirname(o),p=zt.dirname(l),x=zt.basename(o),w=zt.basename(l),L,U,H;if(L=I.lookupPath(o,{parent:!0}),U=L.node,L=I.lookupPath(l,{parent:!0}),H=L.node,!U||!H)throw new I.ErrnoError(44);if(U.mount!==H.mount)throw new I.ErrnoError(75);var ne=I.lookupNode(U,x),oe=Gi.relative(o,p);if(oe.charAt(0)!==".")throw new I.ErrnoError(28);if(oe=Gi.relative(l,h),oe.charAt(0)!==".")throw new I.ErrnoError(55);var me;try{me=I.lookupNode(H,w)}catch{}if(ne!==me){var ve=I.isDir(ne.mode),xe=I.mayDelete(U,x,ve);if(xe)throw new I.ErrnoError(xe);if(xe=me?I.mayDelete(H,w,ve):I.mayCreate(H,w),xe)throw new I.ErrnoError(xe);if(!U.node_ops.rename)throw new I.ErrnoError(63);if(I.isMountpoint(ne)||me&&I.isMountpoint(me))throw new I.ErrnoError(10);if(H!==U&&(xe=I.nodePermissions(U,"w"),xe))throw new I.ErrnoError(xe);I.hashRemoveNode(ne);try{U.node_ops.rename(ne,H,w),ne.parent=H}catch(Ee){throw Ee}finally{I.hashAddNode(ne)}}},rmdir(o){var l=I.lookupPath(o,{parent:!0}),h=l.node,p=zt.basename(o),x=I.lookupNode(h,p),w=I.mayDelete(h,p,!0);if(w)throw new I.ErrnoError(w);if(!h.node_ops.rmdir)throw new I.ErrnoError(63);if(I.isMountpoint(x))throw new I.ErrnoError(10);h.node_ops.rmdir(h,p),I.destroyNode(x)},readdir(o){var l=I.lookupPath(o,{follow:!0}),h=l.node,p=I.checkOpExists(h.node_ops.readdir,54);return p(h)},unlink(o){var l=I.lookupPath(o,{parent:!0}),h=l.node;if(!h)throw new I.ErrnoError(44);var p=zt.basename(o),x=I.lookupNode(h,p),w=I.mayDelete(h,p,!1);if(w)throw new I.ErrnoError(w);if(!h.node_ops.unlink)throw new I.ErrnoError(63);if(I.isMountpoint(x))throw new I.ErrnoError(10);h.node_ops.unlink(h,p),I.destroyNode(x)},readlink(o){var l=I.lookupPath(o),h=l.node;if(!h)throw new I.ErrnoError(44);if(!h.node_ops.readlink)throw new I.ErrnoError(28);return h.node_ops.readlink(h)},stat(o,l){var h=I.lookupPath(o,{follow:!l}),p=h.node,x=I.checkOpExists(p.node_ops.getattr,63);return x(p)},fstat(o){var l=I.getStreamChecked(o),h=l.node,p=l.stream_ops.getattr,x=p?l:h;return p??=h.node_ops.getattr,I.checkOpExists(p,63),p(x)},lstat(o){return I.stat(o,!0)},doChmod(o,l,h,p){I.doSetAttr(o,l,{mode:h&4095|l.mode&-4096,ctime:Date.now(),dontFollow:p})},chmod(o,l,h){var p;if(typeof o=="string"){var x=I.lookupPath(o,{follow:!h});p=x.node}else p=o;I.doChmod(null,p,l,h)},lchmod(o,l){I.chmod(o,l,!0)},fchmod(o,l){var h=I.getStreamChecked(o);I.doChmod(h,h.node,l,!1)},doChown(o,l,h){I.doSetAttr(o,l,{timestamp:Date.now(),dontFollow:h})},chown(o,l,h,p){var x;if(typeof o=="string"){var w=I.lookupPath(o,{follow:!p});x=w.node}else x=o;I.doChown(null,x,p)},lchown(o,l,h){I.chown(o,l,h,!0)},fchown(o,l,h){var p=I.getStreamChecked(o);I.doChown(p,p.node,!1)},doTruncate(o,l,h){if(I.isDir(l.mode))throw new I.ErrnoError(31);if(!I.isFile(l.mode))throw new I.ErrnoError(28);var p=I.nodePermissions(l,"w");if(p)throw new I.ErrnoError(p);I.doSetAttr(o,l,{size:h,timestamp:Date.now()})},truncate(o,l){if(l<0)throw new I.ErrnoError(28);var h;if(typeof o=="string"){var p=I.lookupPath(o,{follow:!0});h=p.node}else h=o;I.doTruncate(null,h,l)},ftruncate(o,l){var h=I.getStreamChecked(o);if(l<0||(h.flags&2097155)===0)throw new I.ErrnoError(28);I.doTruncate(h,h.node,l)},utime(o,l,h){var p=I.lookupPath(o,{follow:!0}),x=p.node,w=I.checkOpExists(x.node_ops.setattr,63);w(x,{atime:l,mtime:h})},open(o,l,h=438){if(o==="")throw new I.ErrnoError(44);l=typeof l=="string"?Rt(l):l,l&64?h=h&4095|32768:h=0;var p,x;if(typeof o=="object")p=o;else{x=o.endsWith("/");var w=I.lookupPath(o,{follow:!(l&131072),noent_okay:!0});p=w.node,o=w.path}var L=!1;if(l&64)if(p){if(l&128)throw new I.ErrnoError(20)}else{if(x)throw new I.ErrnoError(31);p=I.mknod(o,h|511,0),L=!0}if(!p)throw new I.ErrnoError(44);if(I.isChrdev(p.mode)&&(l&=-513),l&65536&&!I.isDir(p.mode))throw new I.ErrnoError(54);if(!L){var U=I.mayOpen(p,l);if(U)throw new I.ErrnoError(U)}l&512&&!L&&I.truncate(p,0),l&=-131713;var H=I.createStream({node:p,path:I.getPath(p),flags:l,seekable:!0,position:0,stream_ops:p.stream_ops,ungotten:[],error:!1});return H.stream_ops.open&&H.stream_ops.open(H),L&&I.chmod(p,h&511),t.logReadFiles&&!(l&1)&&(o in I.readFiles||(I.readFiles[o]=1)),H},close(o){if(I.isClosed(o))throw new I.ErrnoError(8);o.getdents&&(o.getdents=null);try{o.stream_ops.close&&o.stream_ops.close(o)}catch(l){throw l}finally{I.closeStream(o.fd)}o.fd=null},isClosed(o){return o.fd===null},llseek(o,l,h){if(I.isClosed(o))throw new I.ErrnoError(8);if(!o.seekable||!o.stream_ops.llseek)throw new I.ErrnoError(70);if(h!=0&&h!=1&&h!=2)throw new I.ErrnoError(28);return o.position=o.stream_ops.llseek(o,l,h),o.ungotten=[],o.position},read(o,l,h,p,x){if(b(h>=0),p<0||x<0)throw new I.ErrnoError(28);if(I.isClosed(o))throw new I.ErrnoError(8);if((o.flags&2097155)===1)throw new I.ErrnoError(8);if(I.isDir(o.node.mode))throw new I.ErrnoError(31);if(!o.stream_ops.read)throw new I.ErrnoError(28);var w=typeof x<"u";if(!w)x=o.position;else if(!o.seekable)throw new I.ErrnoError(70);var L=o.stream_ops.read(o,l,h,p,x);return w||(o.position+=L),L},write(o,l,h,p,x,w){if(b(h>=0),p<0||x<0)throw new I.ErrnoError(28);if(I.isClosed(o))throw new I.ErrnoError(8);if((o.flags&2097155)===0)throw new I.ErrnoError(8);if(I.isDir(o.node.mode))throw new I.ErrnoError(31);if(!o.stream_ops.write)throw new I.ErrnoError(28);o.seekable&&o.flags&1024&&I.llseek(o,0,2);var L=typeof x<"u";if(!L)x=o.position;else if(!o.seekable)throw new I.ErrnoError(70);var U=o.stream_ops.write(o,l,h,p,x,w);return L||(o.position+=U),U},mmap(o,l,h,p,x){if((p&2)!==0&&(x&2)===0&&(o.flags&2097155)!==2)throw new I.ErrnoError(2);if((o.flags&2097155)===1)throw new I.ErrnoError(2);if(!o.stream_ops.mmap)throw new I.ErrnoError(43);if(!l)throw new I.ErrnoError(28);return o.stream_ops.mmap(o,l,h,p,x)},msync(o,l,h,p,x){return b(h>=0),o.stream_ops.msync?o.stream_ops.msync(o,l,h,p,x):0},ioctl(o,l,h){if(!o.stream_ops.ioctl)throw new I.ErrnoError(59);return o.stream_ops.ioctl(o,l,h)},readFile(o,l={}){if(l.flags=l.flags||0,l.encoding=l.encoding||"binary",l.encoding!=="utf8"&&l.encoding!=="binary")throw new Error(`Invalid encoding type "${l.encoding}"`);var h=I.open(o,l.flags),p=I.stat(o),x=p.size,w=new Uint8Array(x);return I.read(h,w,0,x,0),l.encoding==="utf8"&&(w=we(w)),I.close(h),w},writeFile(o,l,h={}){h.flags=h.flags||577;var p=I.open(o,h.flags,h.mode);if(typeof l=="string"&&(l=new Uint8Array(O(l,!0))),ArrayBuffer.isView(l))I.write(p,l,0,l.byteLength,void 0,h.canOwn);else throw new Error("Unsupported data type");I.close(p)},cwd:()=>I.currentPath,chdir(o){var l=I.lookupPath(o,{follow:!0});if(l.node===null)throw new I.ErrnoError(44);if(!I.isDir(l.node.mode))throw new I.ErrnoError(54);var h=I.nodePermissions(l.node,"x");if(h)throw new I.ErrnoError(h);I.currentPath=l.path},createDefaultDirectories(){I.mkdir("/tmp"),I.mkdir("/home"),I.mkdir("/home/web_user")},createDefaultDevices(){I.mkdir("/dev"),I.registerDevice(I.makedev(1,3),{read:()=>0,write:(p,x,w,L,U)=>L,llseek:()=>0}),I.mkdev("/dev/null",I.makedev(1,3)),he.register(I.makedev(5,0),he.default_tty_ops),he.register(I.makedev(6,0),he.default_tty1_ops),I.mkdev("/dev/tty",I.makedev(5,0)),I.mkdev("/dev/tty1",I.makedev(6,0));var o=new Uint8Array(1024),l=0,h=()=>(l===0&&(Ls(o),l=o.byteLength),o[--l]);I.createDevice("/dev","random",h),I.createDevice("/dev","urandom",h),I.mkdir("/dev/shm"),I.mkdir("/dev/shm/tmp")},createSpecialDirectories(){I.mkdir("/proc");var o=I.mkdir("/proc/self");I.mkdir("/proc/self/fd"),I.mount({mount(){var l=I.createNode(o,"fd",16895,73);return l.stream_ops={llseek:ee.stream_ops.llseek},l.node_ops={lookup(h,p){var x=+p,w=I.getStreamChecked(x),L={parent:null,mount:{mountpoint:"fake"},node_ops:{readlink:()=>w.path},id:x+1};return L.parent=L,L},readdir(){return Array.from(I.streams.entries()).filter(([h,p])=>p).map(([h,p])=>h.toString())}},l}},{},"/proc/self/fd")},createStandardStreams(o,l,h){o?I.createDevice("/dev","stdin",o):I.symlink("/dev/tty","/dev/stdin"),l?I.createDevice("/dev","stdout",null,l):I.symlink("/dev/tty","/dev/stdout"),h?I.createDevice("/dev","stderr",null,h):I.symlink("/dev/tty1","/dev/stderr");var p=I.open("/dev/stdin",0),x=I.open("/dev/stdout",1),w=I.open("/dev/stderr",1);b(p.fd===0,`invalid handle for stdin (${p.fd})`),b(x.fd===1,`invalid handle for stdout (${x.fd})`),b(w.fd===2,`invalid handle for stderr (${w.fd})`)},staticInit(){I.nameTable=new Array(4096),I.mount(ee,{},"/"),I.createDefaultDirectories(),I.createDefaultDevices(),I.createSpecialDirectories(),I.filesystems={MEMFS:ee}},init(o,l,h){b(!I.initialized,"FS.init was previously called. If you want to initialize later with custom parameters, remove any earlier calls (note that one is automatically added to the generated code)"),I.initialized=!0,o??=t.stdin,l??=t.stdout,h??=t.stderr,I.createStandardStreams(o,l,h)},quit(){I.initialized=!1,Nc(0);for(var o of I.streams)o&&I.close(o)},findObject(o,l){var h=I.analyzePath(o,l);return h.exists?h.object:null},analyzePath(o,l){try{var h=I.lookupPath(o,{follow:!l});o=h.path}catch{}var p={isRoot:!1,exists:!1,error:0,name:null,path:null,object:null,parentExists:!1,parentPath:null,parentObject:null};try{var h=I.lookupPath(o,{parent:!0});p.parentExists=!0,p.parentPath=h.path,p.parentObject=h.node,p.name=zt.basename(o),h=I.lookupPath(o,{follow:!l}),p.exists=!0,p.path=h.path,p.object=h.node,p.name=h.node.name,p.isRoot=h.path==="/"}catch(x){p.error=x.errno}return p},createPath(o,l,h,p){o=typeof o=="string"?o:I.getPath(o);for(var x=l.split("/").reverse();x.length;){var w=x.pop();if(w){var L=zt.join2(o,w);try{I.mkdir(L)}catch(U){if(U.errno!=20)throw U}o=L}}return L},createFile(o,l,h,p,x){var w=zt.join2(typeof o=="string"?o:I.getPath(o),l),L=Qe(p,x);return I.create(w,L)},createDataFile(o,l,h,p,x,w){var L=l;o&&(o=typeof o=="string"?o:I.getPath(o),L=l?zt.join2(o,l):o);var U=Qe(p,x),H=I.create(L,U);if(h){if(typeof h=="string"){for(var ne=new Array(h.length),oe=0,me=h.length;oe<me;++oe)ne[oe]=h.charCodeAt(oe);h=ne}I.chmod(H,U|146);var ve=I.open(H,577);I.write(ve,h,0,h.length,0,w),I.close(ve),I.chmod(H,U)}},createDevice(o,l,h,p){var x=zt.join2(typeof o=="string"?o:I.getPath(o),l),w=Qe(!!h,!!p);I.createDevice.major??=64;var L=I.makedev(I.createDevice.major++,0);return I.registerDevice(L,{open(U){U.seekable=!1},close(U){p?.buffer?.length&&p(10)},read(U,H,ne,oe,me){for(var ve=0,xe=0;xe<oe;xe++){var Ee;try{Ee=h()}catch{throw new I.ErrnoError(29)}if(Ee===void 0&&ve===0)throw new I.ErrnoError(6);if(Ee==null)break;ve++,H[ne+xe]=Ee}return ve&&(U.node.atime=Date.now()),ve},write(U,H,ne,oe,me){for(var ve=0;ve<oe;ve++)try{p(H[ne+ve])}catch{throw new I.ErrnoError(29)}return oe&&(U.node.mtime=U.node.ctime=Date.now()),ve}}),I.mkdev(x,w,L)},forceLoadFile(o){if(o.isDevice||o.isFolder||o.link||o.contents)return!0;if(typeof XMLHttpRequest<"u")throw new Error("Lazy loading should have been performed (contents set) in createLazyFile, but it was not. Lazy loading only works in web workers. Use --embed-file or --preload-file in emcc on the main thread.");try{o.contents=C(o.url),o.usedBytes=o.contents.length}catch{throw new I.ErrnoError(29)}},createLazyFile(o,l,h,p,x){class w{lengthKnown=!1;chunks=[];get(xe){if(!(xe>this.length-1||xe<0)){var Ee=xe%this.chunkSize,it=xe/this.chunkSize|0;return this.getter(it)[Ee]}}setDataGetter(xe){this.getter=xe}cacheLength(){var xe=new XMLHttpRequest;if(xe.open("HEAD",h,!1),xe.send(null),!(xe.status>=200&&xe.status<300||xe.status===304))throw new Error("Couldn't load "+h+". Status: "+xe.status);var Ee=Number(xe.getResponseHeader("Content-length")),it,bt=(it=xe.getResponseHeader("Accept-Ranges"))&&it==="bytes",St=(it=xe.getResponseHeader("Content-Encoding"))&&it==="gzip",Wt=1024*1024;bt||(Wt=Ee);var Ft=(rn,mn)=>{if(rn>mn)throw new Error("invalid range ("+rn+", "+mn+") or no bytes requested!");if(mn>Ee-1)throw new Error("only "+Ee+" bytes available! programmer error!");var Ht=new XMLHttpRequest;if(Ht.open("GET",h,!1),Ee!==Wt&&Ht.setRequestHeader("Range","bytes="+rn+"-"+mn),Ht.responseType="arraybuffer",Ht.overrideMimeType&&Ht.overrideMimeType("text/plain; charset=x-user-defined"),Ht.send(null),!(Ht.status>=200&&Ht.status<300||Ht.status===304))throw new Error("Couldn't load "+h+". Status: "+Ht.status);return Ht.response!==void 0?new Uint8Array(Ht.response||[]):O(Ht.responseText||"",!0)},pn=this;pn.setDataGetter(rn=>{var mn=rn*Wt,Ht=(rn+1)*Wt-1;if(Ht=Math.min(Ht,Ee-1),typeof pn.chunks[rn]>"u"&&(pn.chunks[rn]=Ft(mn,Ht)),typeof pn.chunks[rn]>"u")throw new Error("doXHR failed!");return pn.chunks[rn]}),(St||!Ee)&&(Wt=Ee=1,Ee=this.getter(0).length,Wt=Ee,P("LazyFiles on gzip forces download of the whole file when length is accessed")),this._length=Ee,this._chunkSize=Wt,this.lengthKnown=!0}get length(){return this.lengthKnown||this.cacheLength(),this._length}get chunkSize(){return this.lengthKnown||this.cacheLength(),this._chunkSize}}if(typeof XMLHttpRequest<"u"){if(!r)throw"Cannot do synchronous binary XHRs outside webworkers in modern browsers. Use --embed-file or --preload-file in emcc";var L=new w,U={isDevice:!1,contents:L}}else var U={isDevice:!1,url:h};var H=I.createFile(o,l,U,p,x);U.contents?H.contents=U.contents:U.url&&(H.contents=null,H.url=U.url),Object.defineProperties(H,{usedBytes:{get:function(){return this.contents.length}}});var ne={},oe=Object.keys(H.stream_ops);oe.forEach(ve=>{var xe=H.stream_ops[ve];ne[ve]=(...Ee)=>(I.forceLoadFile(H),xe(...Ee))});function me(ve,xe,Ee,it,bt){var St=ve.node.contents;if(bt>=St.length)return 0;var Wt=Math.min(St.length-bt,it);if(b(Wt>=0),St.slice)for(var Ft=0;Ft<Wt;Ft++)xe[Ee+Ft]=St[bt+Ft];else for(var Ft=0;Ft<Wt;Ft++)xe[Ee+Ft]=St.get(bt+Ft);return Wt}return ne.read=(ve,xe,Ee,it,bt)=>(I.forceLoadFile(H),me(ve,xe,Ee,it,bt)),ne.mmap=(ve,xe,Ee,it,bt)=>{I.forceLoadFile(H);var St=le(xe);if(!St)throw new I.ErrnoError(48);return me(ve,$e,St,xe,Ee),{ptr:St,allocated:!0}},H.stream_ops=ne,H},absolutePath(){Te("FS.absolutePath has been removed; use PATH_FS.resolve instead")},createFolder(){Te("FS.createFolder has been removed; use FS.mkdir instead")},createLink(){Te("FS.createLink has been removed; use FS.symlink instead")},joinPath(){Te("FS.joinPath has been removed; use PATH.join instead")},mmapAlloc(){Te("FS.mmapAlloc has been replaced by the top level function mmapAlloc")},standardizePath(){Te("FS.standardizePath has been removed; use PATH.normalize instead")}},ot={DEFAULT_POLLMASK:5,calculateAt(o,l,h){if(zt.isAbs(l))return l;var p;if(o===-100)p=I.cwd();else{var x=ot.getStreamFromFD(o);p=x.path}if(l.length==0){if(!h)throw new I.ErrnoError(44);return p}return p+"/"+l},writeStat(o,l){Se[o>>2]=l.dev,Se[o+4>>2]=l.mode,Ne[o+8>>2]=l.nlink,Se[o+12>>2]=l.uid,Se[o+16>>2]=l.gid,Se[o+20>>2]=l.rdev,Fe[o+24>>3]=BigInt(l.size),Se[o+32>>2]=4096,Se[o+36>>2]=l.blocks;var h=l.atime.getTime(),p=l.mtime.getTime(),x=l.ctime.getTime();return Fe[o+40>>3]=BigInt(Math.floor(h/1e3)),Ne[o+48>>2]=h%1e3*1e3*1e3,Fe[o+56>>3]=BigInt(Math.floor(p/1e3)),Ne[o+64>>2]=p%1e3*1e3*1e3,Fe[o+72>>3]=BigInt(Math.floor(x/1e3)),Ne[o+80>>2]=x%1e3*1e3*1e3,Fe[o+88>>3]=BigInt(l.ino),0},writeStatFs(o,l){Se[o+4>>2]=l.bsize,Se[o+40>>2]=l.bsize,Se[o+8>>2]=l.blocks,Se[o+12>>2]=l.bfree,Se[o+16>>2]=l.bavail,Se[o+20>>2]=l.files,Se[o+24>>2]=l.ffree,Se[o+28>>2]=l.fsid,Se[o+44>>2]=l.flags,Se[o+36>>2]=l.namelen},doMsync(o,l,h,p,x){if(!I.isFile(l.node.mode))throw new I.ErrnoError(43);if(p&2)return 0;var w=De.slice(o,o+h);I.msync(l,w,x,h,p)},getStreamFromFD(o){var l=I.getStreamChecked(o);return l},varargs:void 0,getStr(o){var l=lt(o);return l}};function dn(o,l,h){try{var p=ot.getStreamFromFD(o);if(b(!h),p.fd===l)return-28;if(l<0||l>=I.MAX_OPEN_FDS)return-8;var x=I.getStream(l);return x&&I.close(x),I.dupStream(p,l).fd}catch(w){if(typeof I>"u"||w.name!=="ErrnoError")throw w;return-w.errno}}var Je=()=>{b(ot.varargs!=null);var o=Se[+ot.varargs>>2];return ot.varargs+=4,o},nn=Je;function Nt(o,l,h){ot.varargs=h;try{var p=ot.getStreamFromFD(o);switch(l){case 0:{var x=Je();if(x<0)return-28;for(;I.streams[x];)x++;var w;return w=I.dupStream(p,x),w.fd}case 1:case 2:return 0;case 3:return p.flags;case 4:{var x=Je();return p.flags|=x,0}case 12:{var x=nn(),L=0;return Ke[x+L>>1]=2,0}case 13:case 14:return 0}return-28}catch(U){if(typeof I>"u"||U.name!=="ErrnoError")throw U;return-U.errno}}function Ti(o,l){try{return ot.writeStat(l,I.fstat(o))}catch(h){if(typeof I>"u"||h.name!=="ErrnoError")throw h;return-h.errno}}function fn(o,l,h){ot.varargs=h;try{var p=ot.getStreamFromFD(o);switch(l){case 21509:return p.tty?0:-59;case 21505:{if(!p.tty)return-59;if(p.tty.ops.ioctl_tcgets){var x=p.tty.ops.ioctl_tcgets(p),w=nn();Se[w>>2]=x.c_iflag||0,Se[w+4>>2]=x.c_oflag||0,Se[w+8>>2]=x.c_cflag||0,Se[w+12>>2]=x.c_lflag||0;for(var L=0;L<32;L++)$e[w+L+17]=x.c_cc[L]||0;return 0}return 0}case 21510:case 21511:case 21512:return p.tty?0:-59;case 21506:case 21507:case 21508:{if(!p.tty)return-59;if(p.tty.ops.ioctl_tcsets){for(var w=nn(),U=Se[w>>2],H=Se[w+4>>2],ne=Se[w+8>>2],oe=Se[w+12>>2],me=[],L=0;L<32;L++)me.push($e[w+L+17]);return p.tty.ops.ioctl_tcsets(p.tty,l,{c_iflag:U,c_oflag:H,c_cflag:ne,c_lflag:oe,c_cc:me})}return 0}case 21519:{if(!p.tty)return-59;var w=nn();return Se[w>>2]=0,0}case 21520:return p.tty?-28:-59;case 21531:{var w=nn();return I.ioctl(p,l,w)}case 21523:{if(!p.tty)return-59;if(p.tty.ops.ioctl_tiocgwinsz){var ve=p.tty.ops.ioctl_tiocgwinsz(p.tty),w=nn();Ke[w>>1]=ve[0],Ke[w+2>>1]=ve[1]}return 0}case 21524:return p.tty?0:-59;case 21515:return p.tty?0:-59;default:return-28}}catch(xe){if(typeof I>"u"||xe.name!=="ErrnoError")throw xe;return-xe.errno}}function Nr(o,l){try{return o=ot.getStr(o),ot.writeStat(l,I.lstat(o))}catch(h){if(typeof I>"u"||h.name!=="ErrnoError")throw h;return-h.errno}}function ii(o,l,h,p){try{l=ot.getStr(l);var x=p&256,w=p&4096;return p=p&-6401,b(!p,`unknown flags in __syscall_newfstatat: ${p}`),l=ot.calculateAt(o,l,w),ot.writeStat(h,x?I.lstat(l):I.stat(l))}catch(L){if(typeof I>"u"||L.name!=="ErrnoError")throw L;return-L.errno}}function Ai(o,l,h,p){ot.varargs=p;try{l=ot.getStr(l),l=ot.calculateAt(o,l);var x=p?Je():0;return I.open(l,h,x).fd}catch(w){if(typeof I>"u"||w.name!=="ErrnoError")throw w;return-w.errno}}function Dt(o,l){try{return o=ot.getStr(o),ot.writeStat(l,I.stat(o))}catch(h){if(typeof I>"u"||h.name!=="ErrnoError")throw h;return-h.errno}}var sn=()=>Te("native code called abort()"),kt=o=>{for(var l="";;){var h=De[o++];if(!h)return l;l+=String.fromCharCode(h)}},Ot={},Xt={},Sn={},Wi=class extends Error{constructor(l){super(l),this.name="BindingError"}},It=o=>{throw new Wi(o)};function qp(o,l,h={}){var p=l.name;if(o||It(`type "${p}" must have a positive integer typeid pointer`),Xt.hasOwnProperty(o)){if(h.ignoreDuplicateRegistrations)return;It(`Cannot register type '${p}' twice`)}if(Xt[o]=l,delete Sn[o],Ot.hasOwnProperty(o)){var x=Ot[o];delete Ot[o],x.forEach(w=>w())}}function kn(o,l,h={}){if(l.argPackAdvance===void 0)throw new TypeError("registerType registeredInstance requires argPackAdvance");return qp(o,l,h)}var Eh=(o,l,h)=>{switch(l){case 1:return h?p=>$e[p]:p=>De[p];case 2:return h?p=>Ke[p>>1]:p=>Ct[p>>1];case 4:return h?p=>Se[p>>2]:p=>Ne[p>>2];case 8:return h?p=>Fe[p>>3]:p=>Ue[p>>3];default:throw new TypeError(`invalid integer width (${l}): ${o}`)}},ur=o=>{if(o===null)return"null";var l=typeof o;return l==="object"||l==="array"||l==="function"?o.toString():""+o},Th=(o,l,h,p)=>{if(l<h||l>p)throw new TypeError(`Passing a number "${ur(l)}" from JS side to C/C++ side to an argument of type "${o}", which is outside the valid range [${h}, ${p}]!`)},Yp=(o,l,h,p,x)=>{l=kt(l);let w=p===0n,L=U=>U;if(w){let U=h*8;L=H=>BigInt.asUintN(U,H),x=L(x)}kn(o,{name:l,fromWireType:L,toWireType:(U,H)=>{if(typeof H=="number")H=BigInt(H);else if(typeof H!="bigint")throw new TypeError(`Cannot convert "${ur(H)}" to ${this.name}`);return Th(l,H,p,x),H},argPackAdvance:ri,readValueFromPointer:Eh(l,h,!w),destructorFunction:null})},ri=8,Zp=(o,l,h,p)=>{l=kt(l),kn(o,{name:l,fromWireType:function(x){return!!x},toWireType:function(x,w){return w?h:p},argPackAdvance:ri,readValueFromPointer:function(x){return this.fromWireType(De[x])},destructorFunction:null})},Jp=o=>({count:o.count,deleteScheduled:o.deleteScheduled,preservePointerOnDelete:o.preservePointerOnDelete,ptr:o.ptr,ptrType:o.ptrType,smartPtr:o.smartPtr,smartPtrType:o.smartPtrType}),wc=o=>{function l(h){return h.$$.ptrType.registeredClass.name}It(l(o)+" instance already deleted")},Ec=!1,Ah=o=>{},Kp=o=>{o.smartPtr?o.smartPtrType.rawDestructor(o.smartPtr):o.ptrType.registeredClass.rawDestructor(o.ptr)},Rh=o=>{o.count.value-=1;var l=o.count.value===0;l&&Kp(o)},Ch=(o,l,h)=>{if(l===h)return o;if(h.baseClass===void 0)return null;var p=Ch(o,l,h.baseClass);return p===null?null:h.downcast(p)},Ph={},jp={},Qp=(o,l)=>{for(l===void 0&&It("ptr should not be undefined");o.baseClass;)l=o.upcast(l),o=o.baseClass;return l},em=(o,l)=>(l=Qp(o,l),jp[l]),tm=class extends Error{constructor(l){super(l),this.name="InternalError"}},Ko=o=>{throw new tm(o)},jo=(o,l)=>{(!l.ptrType||!l.ptr)&&Ko("makeClassHandle requires ptr and ptrType");var h=!!l.smartPtrType,p=!!l.smartPtr;return h!==p&&Ko("Both smartPtrType and smartPtr must be specified"),l.count={value:1},Ns(Object.create(o,{$$:{value:l,writable:!0}}))};function Ih(o){var l=this.getPointee(o);if(!l)return this.destructor(o),null;var h=em(this.registeredClass,l);if(h!==void 0){if(h.$$.count.value===0)return h.$$.ptr=l,h.$$.smartPtr=o,h.clone();var p=h.clone();return this.destructor(o),p}function x(){return this.isSmartPointer?jo(this.registeredClass.instancePrototype,{ptrType:this.pointeeType,ptr:l,smartPtrType:this,smartPtr:o}):jo(this.registeredClass.instancePrototype,{ptrType:this,ptr:o})}var w=this.registeredClass.getActualType(l),L=Ph[w];if(!L)return x.call(this);var U;this.isConst?U=L.constPointerType:U=L.pointerType;var H=Ch(l,this.registeredClass,U.registeredClass);return H===null?x.call(this):this.isSmartPointer?jo(U.registeredClass.instancePrototype,{ptrType:U,ptr:H,smartPtrType:this,smartPtr:o}):jo(U.registeredClass.instancePrototype,{ptrType:U,ptr:H})}var Ns=o=>typeof FinalizationRegistry>"u"?(Ns=l=>l,o):(Ec=new FinalizationRegistry(l=>{console.warn(l.leakWarning),Rh(l.$$)}),Ns=l=>{var h=l.$$,p=!!h.smartPtr;if(p){var x={$$:h},w=h.ptrType.registeredClass,L=new Error(`Embind found a leaked C++ instance ${w.name} <${be(h.ptr)}>.
We'll free it automatically in this case, but this functionality is not reliable across various environments.
Make sure to invoke .delete() manually once you're done with the instance instead.
Originally allocated`);"captureStackTrace"in Error&&Error.captureStackTrace(L,Ih),x.leakWarning=L.stack.replace(/^Error: /,""),Ec.register(l,x,l)}return l},Ah=l=>Ec.unregister(l),Ns(o)),Qo=[],nm=()=>{for(;Qo.length;){var o=Qo.pop();o.$$.deleteScheduled=!1,o.delete()}},Lh,im=()=>{let o=ea.prototype;Object.assign(o,{isAliasOf(h){if(!(this instanceof ea)||!(h instanceof ea))return!1;var p=this.$$.ptrType.registeredClass,x=this.$$.ptr;h.$$=h.$$;for(var w=h.$$.ptrType.registeredClass,L=h.$$.ptr;p.baseClass;)x=p.upcast(x),p=p.baseClass;for(;w.baseClass;)L=w.upcast(L),w=w.baseClass;return p===w&&x===L},clone(){if(this.$$.ptr||wc(this),this.$$.preservePointerOnDelete)return this.$$.count.value+=1,this;var h=Ns(Object.create(Object.getPrototypeOf(this),{$$:{value:Jp(this.$$)}}));return h.$$.count.value+=1,h.$$.deleteScheduled=!1,h},delete(){this.$$.ptr||wc(this),this.$$.deleteScheduled&&!this.$$.preservePointerOnDelete&&It("Object already scheduled for deletion"),Ah(this),Rh(this.$$),this.$$.preservePointerOnDelete||(this.$$.smartPtr=void 0,this.$$.ptr=void 0)},isDeleted(){return!this.$$.ptr},deleteLater(){return this.$$.ptr||wc(this),this.$$.deleteScheduled&&!this.$$.preservePointerOnDelete&&It("Object already scheduled for deletion"),Qo.push(this),Qo.length===1&&Lh&&Lh(nm),this.$$.deleteScheduled=!0,this}});let l=Symbol.dispose;l&&(o[l]=o.delete)};function ea(){}var ta=(o,l)=>Object.defineProperty(l,"name",{value:o}),Tc=(o,l,h)=>{if(o[l].overloadTable===void 0){var p=o[l];o[l]=function(...x){return o[l].overloadTable.hasOwnProperty(x.length)||It(`Function '${h}' called with an invalid number of arguments (${x.length}) - expects one of (${o[l].overloadTable})!`),o[l].overloadTable[x.length].apply(this,x)},o[l].overloadTable=[],o[l].overloadTable[p.argCount]=p}},Ac=(o,l,h)=>{t.hasOwnProperty(o)?((h===void 0||t[o].overloadTable!==void 0&&t[o].overloadTable[h]!==void 0)&&It(`Cannot register public name '${o}' twice`),Tc(t,o,o),t[o].overloadTable.hasOwnProperty(h)&&It(`Cannot register multiple overloads of a function with the same number of arguments (${h})!`),t[o].overloadTable[h]=l):(t[o]=l,t[o].argCount=h)},rm=48,sm=57,om=o=>{b(typeof o=="string"),o=o.replace(/[^a-zA-Z0-9_]/g,"$");var l=o.charCodeAt(0);return l>=rm&&l<=sm?`_${o}`:o};function am(o,l,h,p,x,w,L,U){this.name=o,this.constructor=l,this.instancePrototype=h,this.rawDestructor=p,this.baseClass=x,this.getActualType=w,this.upcast=L,this.downcast=U,this.pureVirtualFunctions=[]}var na=(o,l,h)=>{for(;l!==h;)l.upcast||It(`Expected null or instance of ${h.name}, got an instance of ${l.name}`),o=l.upcast(o),l=l.baseClass;return o};function lm(o,l){if(l===null)return this.isReference&&It(`null is not a valid ${this.name}`),0;l.$$||It(`Cannot pass "${ur(l)}" as a ${this.name}`),l.$$.ptr||It(`Cannot pass deleted object as a pointer of type ${this.name}`);var h=l.$$.ptrType.registeredClass,p=na(l.$$.ptr,h,this.registeredClass);return p}function cm(o,l){var h;if(l===null)return this.isReference&&It(`null is not a valid ${this.name}`),this.isSmartPointer?(h=this.rawConstructor(),o!==null&&o.push(this.rawDestructor,h),h):0;(!l||!l.$$)&&It(`Cannot pass "${ur(l)}" as a ${this.name}`),l.$$.ptr||It(`Cannot pass deleted object as a pointer of type ${this.name}`),!this.isConst&&l.$$.ptrType.isConst&&It(`Cannot convert argument of type ${l.$$.smartPtrType?l.$$.smartPtrType.name:l.$$.ptrType.name} to parameter type ${this.name}`);var p=l.$$.ptrType.registeredClass;if(h=na(l.$$.ptr,p,this.registeredClass),this.isSmartPointer)switch(l.$$.smartPtr===void 0&&It("Passing raw pointer to smart pointer is illegal"),this.sharingPolicy){case 0:l.$$.smartPtrType===this?h=l.$$.smartPtr:It(`Cannot convert argument of type ${l.$$.smartPtrType?l.$$.smartPtrType.name:l.$$.ptrType.name} to parameter type ${this.name}`);break;case 1:h=l.$$.smartPtr;break;case 2:if(l.$$.smartPtrType===this)h=l.$$.smartPtr;else{var x=l.clone();h=this.rawShare(h,on.toHandle(()=>x.delete())),o!==null&&o.push(this.rawDestructor,h)}break;default:It("Unsupporting sharing policy")}return h}function um(o,l){if(l===null)return this.isReference&&It(`null is not a valid ${this.name}`),0;l.$$||It(`Cannot pass "${ur(l)}" as a ${this.name}`),l.$$.ptr||It(`Cannot pass deleted object as a pointer of type ${this.name}`),l.$$.ptrType.isConst&&It(`Cannot convert argument of type ${l.$$.ptrType.name} to parameter type ${this.name}`);var h=l.$$.ptrType.registeredClass,p=na(l.$$.ptr,h,this.registeredClass);return p}function ia(o){return this.fromWireType(Ne[o>>2])}var hm=()=>{Object.assign(ra.prototype,{getPointee(o){return this.rawGetPointee&&(o=this.rawGetPointee(o)),o},destructor(o){this.rawDestructor?.(o)},argPackAdvance:ri,readValueFromPointer:ia,fromWireType:Ih})};function ra(o,l,h,p,x,w,L,U,H,ne,oe){this.name=o,this.registeredClass=l,this.isReference=h,this.isConst=p,this.isSmartPointer=x,this.pointeeType=w,this.sharingPolicy=L,this.rawGetPointee=U,this.rawConstructor=H,this.rawShare=ne,this.rawDestructor=oe,!x&&l.baseClass===void 0?p?(this.toWireType=lm,this.destructorFunction=null):(this.toWireType=um,this.destructorFunction=null):this.toWireType=cm}var Dh=(o,l,h)=>{t.hasOwnProperty(o)||Ko("Replacing nonexistent public symbol"),t[o].overloadTable!==void 0&&h!==void 0?t[o].overloadTable[h]=l:(t[o]=l,t[o].argCount=h)},Fh=[],sa,Ie=o=>{var l=Fh[o];return l||(Fh[o]=l=sa.get(o)),b(sa.get(o)==l,"JavaScript-side Wasm function table mirror is out of date!"),l},si=(o,l,h=!1)=>{b(!h,"Async bindings are only supported with JSPI."),o=kt(o);function p(){var w=Ie(l);return w}var x=p();return typeof x!="function"&&It(`unknown function pointer with signature ${o}: ${l}`),x};class dm extends Error{}var Nh=o=>{var l=Qh(o),h=kt(l);return Wn(l),h},hr=(o,l)=>{var h=[],p={};function x(w){if(!p[w]&&!Xt[w]){if(Sn[w]){Sn[w].forEach(x);return}h.push(w),p[w]=!0}}throw l.forEach(x),new dm(`${o}: `+h.map(Nh).join([", "]))},Vn=(o,l,h)=>{o.forEach(U=>Sn[U]=l);function p(U){var H=h(U);H.length!==o.length&&Ko("Mismatched type converter count");for(var ne=0;ne<o.length;++ne)kn(o[ne],H[ne])}var x=new Array(l.length),w=[],L=0;l.forEach((U,H)=>{Xt.hasOwnProperty(U)?x[H]=Xt[U]:(w.push(U),Ot.hasOwnProperty(U)||(Ot[U]=[]),Ot[U].push(()=>{x[H]=Xt[U],++L,L===w.length&&p(x)}))}),w.length===0&&p(x)},fm=(o,l,h,p,x,w,L,U,H,ne,oe,me,ve)=>{oe=kt(oe),w=si(x,w),U&&=si(L,U),ne&&=si(H,ne),ve=si(me,ve);var xe=om(oe);Ac(xe,function(){hr(`Cannot construct ${oe} due to unbound types`,[p])}),Vn([o,l,h],p?[p]:[],Ee=>{Ee=Ee[0];var it,bt;p?(it=Ee.registeredClass,bt=it.instancePrototype):bt=ea.prototype;var St=ta(oe,function(...Ht){if(Object.getPrototypeOf(this)!==Wt)throw new Wi(`Use 'new' to construct ${oe}`);if(Ft.constructor_body===void 0)throw new Wi(`${oe} has no accessible constructor`);var ai=Ft.constructor_body[Ht.length];if(ai===void 0)throw new Wi(`Tried to invoke ctor of ${oe} with invalid number of parameters (${Ht.length}) - expected (${Object.keys(Ft.constructor_body).toString()}) parameters instead!`);return ai.apply(this,Ht)}),Wt=Object.create(bt,{constructor:{value:St}});St.prototype=Wt;var Ft=new am(oe,St,Wt,ve,it,w,U,ne);Ft.baseClass&&(Ft.baseClass.__derivedClasses??=[],Ft.baseClass.__derivedClasses.push(Ft));var pn=new ra(oe,Ft,!0,!1,!1),rn=new ra(oe+"*",Ft,!1,!1,!1),mn=new ra(oe+" const*",Ft,!1,!0,!1);return Ph[o]={pointerType:rn,constPointerType:mn},Dh(xe,St),[pn,rn,mn]})},Rc=o=>{for(;o.length;){var l=o.pop(),h=o.pop();h(l)}};function Uh(o){for(var l=1;l<o.length;++l)if(o[l]!==null&&o[l].destructorFunction===void 0)return!0;return!1}function pm(o,l,h,p,x){if(o<l||o>h){var w=l==h?l:`${l} to ${h}`;x(`function ${p} called with ${o} arguments, expected ${w}`)}}function mm(o,l,h,p){var x=Uh(o),w=o.length-2,L=[],U=["fn"];l&&U.push("thisWired");for(var H=0;H<w;++H)L.push(`arg${H}`),U.push(`arg${H}Wired`);L=L.join(","),U=U.join(",");var ne=`return function (${L}) {
`;ne+=`checkArgCount(arguments.length, minArgs, maxArgs, humanName, throwBindingError);
`,x&&(ne+=`var destructors = [];
`);var oe=x?"destructors":"null",me=["humanName","throwBindingError","invoker","fn","runDestructors","retType","classParam"];l&&(ne+=`var thisWired = classParam['toWireType'](${oe}, this);
`);for(var H=0;H<w;++H)ne+=`var arg${H}Wired = argType${H}['toWireType'](${oe}, arg${H});
`,me.push(`argType${H}`);if(ne+=(h||p?"var rv = ":"")+`invoker(${U});
`,x)ne+=`runDestructors(destructors);
`;else for(var H=l?1:2;H<o.length;++H){var ve=H===1?"thisWired":"arg"+(H-2)+"Wired";o[H].destructorFunction!==null&&(ne+=`${ve}_dtor(${ve});
`,me.push(`${ve}_dtor`))}return h&&(ne+=`var ret = retType['fromWireType'](rv);
return ret;
`),ne+=`}
`,me.push("checkArgCount","minArgs","maxArgs"),ne=`if (arguments.length !== ${me.length}){ throw new Error(humanName + "Expected ${me.length} closure arguments " + arguments.length + " given."); }
${ne}`,[me,ne]}function gm(o){for(var l=o.length-2,h=o.length-1;h>=2&&o[h].optional;--h)l--;return l}function oa(o,l,h,p,x,w){var L=l.length;L<2&&It("argTypes array size mismatch! Must at least get return value and 'this' types!"),b(!w,"Async bindings are only supported with JSPI.");for(var U=l[1]!==null&&h!==null,H=Uh(l),ne=l[0].name!=="void",oe=L-2,me=gm(l),ve=[o,It,p,x,Rc,l[0],l[1]],xe=0;xe<L-2;++xe)ve.push(l[xe+2]);if(!H)for(var xe=U?1:2;xe<l.length;++xe)l[xe].destructorFunction!==null&&ve.push(l[xe].destructorFunction);ve.push(pm,me,oe);let[Ee,it]=mm(l,U,ne,w);var bt=new Function(...Ee,it)(...ve);return ta(o,bt)}var aa=(o,l)=>{for(var h=[],p=0;p<o;p++)h.push(Ne[l+p*4>>2]);return h},Cc=o=>{o=o.trim();let l=o.indexOf("(");return l===-1?o:(b(o.endsWith(")"),"Parentheses for argument names should match."),o.slice(0,l))},_m=(o,l,h,p,x,w,L,U,H)=>{var ne=aa(h,p);l=kt(l),l=Cc(l),w=si(x,w,U),Vn([],[o],oe=>{oe=oe[0];var me=`${oe.name}.${l}`;function ve(){hr(`Cannot call ${me} due to unbound types`,ne)}l.startsWith("@@")&&(l=Symbol[l.substring(2)]);var xe=oe.registeredClass.constructor;return xe[l]===void 0?(ve.argCount=h-1,xe[l]=ve):(Tc(xe,l,me),xe[l].overloadTable[h-1]=ve),Vn([],ne,Ee=>{var it=[Ee[0],null].concat(Ee.slice(1)),bt=oa(me,it,null,w,L,U);if(xe[l].overloadTable===void 0?(bt.argCount=h-1,xe[l]=bt):xe[l].overloadTable[h-1]=bt,oe.registeredClass.__derivedClasses)for(let St of oe.registeredClass.__derivedClasses)St.constructor.hasOwnProperty(l)||(St.constructor[l]=bt);return[]}),[]})},vm=(o,l,h,p,x,w)=>{b(l>0);var L=aa(l,h);x=si(p,x),Vn([],[o],U=>{U=U[0];var H=`constructor ${U.name}`;if(U.registeredClass.constructor_body===void 0&&(U.registeredClass.constructor_body=[]),U.registeredClass.constructor_body[l-1]!==void 0)throw new Wi(`Cannot register multiple constructors with identical number of parameters (${l-1}) for class '${U.name}'! Overload resolution is currently only performed using the parameter count, not actual type info!`);return U.registeredClass.constructor_body[l-1]=()=>{hr(`Cannot construct ${U.name} due to unbound types`,L)},Vn([],L,ne=>(ne.splice(1,0,null),U.registeredClass.constructor_body[l-1]=oa(H,ne,null,x,w),[])),[]})},xm=(o,l,h,p,x,w,L,U,H,ne)=>{var oe=aa(h,p);l=kt(l),l=Cc(l),w=si(x,w,H),Vn([],[o],me=>{me=me[0];var ve=`${me.name}.${l}`;l.startsWith("@@")&&(l=Symbol[l.substring(2)]),U&&me.registeredClass.pureVirtualFunctions.push(l);function xe(){hr(`Cannot call ${ve} due to unbound types`,oe)}var Ee=me.registeredClass.instancePrototype,it=Ee[l];return it===void 0||it.overloadTable===void 0&&it.className!==me.name&&it.argCount===h-2?(xe.argCount=h-2,xe.className=me.name,Ee[l]=xe):(Tc(Ee,l,ve),Ee[l].overloadTable[h-2]=xe),Vn([],oe,bt=>{var St=oa(ve,bt,me,w,L,H);return Ee[l].overloadTable===void 0?(St.argCount=h-2,Ee[l]=St):Ee[l].overloadTable[h-2]=St,[]}),[]})},Oh=(o,l,h)=>(o instanceof Object||It(`${h} with invalid "this": ${o}`),o instanceof l.registeredClass.constructor||It(`${h} incompatible with "this" of type ${o.constructor.name}`),o.$$.ptr||It(`cannot call emscripten binding method ${h} on deleted object`),na(o.$$.ptr,o.$$.ptrType.registeredClass,l.registeredClass)),ym=(o,l,h,p,x,w,L,U,H,ne)=>{l=kt(l),x=si(p,x),Vn([],[o],oe=>{oe=oe[0];var me=`${oe.name}.${l}`,ve={get(){hr(`Cannot access ${me} due to unbound types`,[h,L])},enumerable:!0,configurable:!0};return H?ve.set=()=>hr(`Cannot access ${me} due to unbound types`,[h,L]):ve.set=xe=>It(me+" is a read-only property"),Object.defineProperty(oe.registeredClass.instancePrototype,l,ve),Vn([],H?[h,L]:[h],xe=>{var Ee=xe[0],it={get(){var St=Oh(this,oe,me+" getter");return Ee.fromWireType(x(w,St))},enumerable:!0};if(H){H=si(U,H);var bt=xe[1];it.set=function(St){var Wt=Oh(this,oe,me+" setter"),Ft=[];H(ne,Wt,bt.toWireType(Ft,St)),Rc(Ft)}}return Object.defineProperty(oe.registeredClass.instancePrototype,l,it),[]}),[]})},Mm=(o,l,h)=>{o=kt(o),Vn([],[l],p=>(p=p[0],t[o]=p.fromWireType(h),[]))},Bh=[],oi=[0,1,,1,null,1,!0,1,!1,1],Pc=o=>{o>9&&--oi[o+1]===0&&(b(oi[o]!==void 0,"Decref for unallocated handle."),oi[o]=void 0,Bh.push(o))},on={toValue:o=>(o||It(`Cannot use deleted val. handle = ${o}`),b(o===2||oi[o]!==void 0&&o%2===0,`invalid handle: ${o}`),oi[o]),toHandle:o=>{switch(o){case void 0:return 2;case null:return 4;case!0:return 6;case!1:return 8;default:{let l=Bh.pop()||oi.length;return oi[l]=o,oi[l+1]=1,l}}}},kh={name:"emscripten::val",fromWireType:o=>{var l=on.toValue(o);return Pc(o),l},toWireType:(o,l)=>on.toHandle(l),argPackAdvance:ri,readValueFromPointer:ia,destructorFunction:null},zh=o=>kn(o,kh),Sm=(o,l,h)=>{switch(l){case 1:return h?function(p){return this.fromWireType($e[p])}:function(p){return this.fromWireType(De[p])};case 2:return h?function(p){return this.fromWireType(Ke[p>>1])}:function(p){return this.fromWireType(Ct[p>>1])};case 4:return h?function(p){return this.fromWireType(Se[p>>2])}:function(p){return this.fromWireType(Ne[p>>2])};default:throw new TypeError(`invalid integer width (${l}): ${o}`)}},bm=(o,l,h,p)=>{l=kt(l);function x(){}x.values={},kn(o,{name:l,constructor:x,fromWireType:function(w){return this.constructor.values[w]},toWireType:(w,L)=>L.value,argPackAdvance:ri,readValueFromPointer:Sm(l,h,p),destructorFunction:null}),Ac(l,x)},Us=(o,l)=>{var h=Xt[o];return h===void 0&&It(`${l} has unknown type ${Nh(o)}`),h},wm=(o,l,h)=>{var p=Us(o,"enum");l=kt(l);var x=p.constructor,w=Object.create(p.constructor.prototype,{value:{value:h},constructor:{value:ta(`${p.name}_${l}`,function(){})}});x.values[h]=w,x[l]=w},Em=(o,l)=>{switch(l){case 4:return function(h){return this.fromWireType(yt[h>>2])};case 8:return function(h){return this.fromWireType(Me[h>>3])};default:throw new TypeError(`invalid float width (${l}): ${o}`)}},Tm=(o,l,h)=>{l=kt(l),kn(o,{name:l,fromWireType:p=>p,toWireType:(p,x)=>{if(typeof x!="number"&&typeof x!="boolean")throw new TypeError(`Cannot convert ${ur(x)} to ${this.name}`);return x},argPackAdvance:ri,readValueFromPointer:Em(l,h),destructorFunction:null})},Am=(o,l,h,p,x,w,L,U)=>{var H=aa(l,h);o=kt(o),o=Cc(o),x=si(p,x,L),Ac(o,function(){hr(`Cannot call ${o} due to unbound types`,H)},l-1),Vn([],H,ne=>{var oe=[ne[0],null].concat(ne.slice(1));return Dh(o,oa(o,oe,null,x,w,L),l-1),[]})},Rm=(o,l,h,p,x)=>{l=kt(l);let w=p===0,L=H=>H;if(w){var U=32-8*h;L=H=>H<<U>>>U,x=L(x)}kn(o,{name:l,fromWireType:L,toWireType:(H,ne)=>{if(typeof ne!="number"&&typeof ne!="boolean")throw new TypeError(`Cannot convert "${ur(ne)}" to ${l}`);return Th(l,ne,p,x),ne},argPackAdvance:ri,readValueFromPointer:Eh(l,h,p!==0),destructorFunction:null})},Cm=(o,l,h)=>{var p=[Int8Array,Uint8Array,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array,BigInt64Array,BigUint64Array],x=p[l];function w(L){var U=Ne[L>>2],H=Ne[L+4>>2];return new x($e.buffer,H,U)}h=kt(h),kn(o,{name:h,fromWireType:w,argPackAdvance:ri,readValueFromPointer:w},{ignoreDuplicateRegistrations:!0})},Pm=Object.assign({optional:!0},kh),Im=(o,l)=>{kn(o,Pm)},dr=(o,l,h)=>(b(typeof h=="number","stringToUTF8(str, outPtr, maxBytesToWrite) is missing the third parameter that specifies the length of the output buffer!"),Fs(o,De,l,h)),Lm=(o,l)=>{l=kt(l);var h=!0;kn(o,{name:l,fromWireType(p){var x=Ne[p>>2],w=p+4,L;if(h)for(var U=w,H=0;H<=x;++H){var ne=w+H;if(H==x||De[ne]==0){var oe=ne-U,me=lt(U,oe);L===void 0?L=me:(L+="\0",L+=me),U=ne+1}}else{for(var ve=new Array(x),H=0;H<x;++H)ve[H]=String.fromCharCode(De[w+H]);L=ve.join("")}return Wn(p),L},toWireType(p,x){x instanceof ArrayBuffer&&(x=new Uint8Array(x));var w,L=typeof x=="string";L||ArrayBuffer.isView(x)&&x.BYTES_PER_ELEMENT==1||It("Cannot pass non-string to std::string"),h&&L?w=Vi(x):w=x.length;var U=Fc(4+w+1),H=U+4;if(Ne[U>>2]=w,L)if(h)dr(x,H,w+1);else for(var ne=0;ne<w;++ne){var oe=x.charCodeAt(ne);oe>255&&(Wn(U),It("String has UTF-16 code units that do not fit in 8 bits")),De[H+ne]=oe}else De.set(x,H);return p!==null&&p.push(Wn,U),U},argPackAdvance:ri,readValueFromPointer:ia,destructorFunction(p){Wn(p)}})},Hh=typeof TextDecoder<"u"?new TextDecoder("utf-16le"):void 0,Dm=(o,l)=>{b(o%2==0,"Pointer passed to UTF16ToString must be aligned to two bytes!");for(var h=o>>1,p=h+l/2,x=h;!(x>=p)&&Ct[x];)++x;if(x-h>16&&Hh)return Hh.decode(Ct.subarray(h,x));for(var w="",L=h;!(L>=p);++L){var U=Ct[L];if(U==0)break;w+=String.fromCharCode(U)}return w},Fm=(o,l,h)=>{if(b(l%2==0,"Pointer passed to stringToUTF16 must be aligned to two bytes!"),b(typeof h=="number","stringToUTF16(str, outPtr, maxBytesToWrite) is missing the third parameter that specifies the length of the output buffer!"),h??=2147483647,h<2)return 0;h-=2;for(var p=l,x=h<o.length*2?h/2:o.length,w=0;w<x;++w){var L=o.charCodeAt(w);Ke[l>>1]=L,l+=2}return Ke[l>>1]=0,l-p},Nm=o=>o.length*2,Um=(o,l)=>{b(o%4==0,"Pointer passed to UTF32ToString must be aligned to four bytes!");for(var h="",p=0;!(p>=l/4);p++){var x=Se[o+p*4>>2];if(!x)break;h+=String.fromCodePoint(x)}return h},Om=(o,l,h)=>{if(b(l%4==0,"Pointer passed to stringToUTF32 must be aligned to four bytes!"),b(typeof h=="number","stringToUTF32(str, outPtr, maxBytesToWrite) is missing the third parameter that specifies the length of the output buffer!"),h??=2147483647,h<4)return 0;for(var p=l,x=p+h-4,w=0;w<o.length;++w){var L=o.codePointAt(w);if(L>65535&&w++,Se[l>>2]=L,l+=4,l+4>x)break}return Se[l>>2]=0,l-p},Bm=o=>{for(var l=0,h=0;h<o.length;++h){var p=o.codePointAt(h);p>65535&&h++,l+=4}return l},km=(o,l,h)=>{h=kt(h);var p,x,w,L;l===2?(p=Dm,x=Fm,L=Nm,w=U=>Ct[U>>1]):l===4&&(p=Um,x=Om,L=Bm,w=U=>Ne[U>>2]),kn(o,{name:h,fromWireType:U=>{for(var H=Ne[U>>2],ne,oe=U+4,me=0;me<=H;++me){var ve=U+4+me*l;if(me==H||w(ve)==0){var xe=ve-oe,Ee=p(oe,xe);ne===void 0?ne=Ee:(ne+="\0",ne+=Ee),oe=ve+l}}return Wn(U),ne},toWireType:(U,H)=>{typeof H!="string"&&It(`Cannot pass non-string to C++ string type ${h}`);var ne=L(H),oe=Fc(4+ne+l);return Ne[oe>>2]=ne/l,x(H,oe+4,ne+l),U!==null&&U.push(Wn,oe),oe},argPackAdvance:ri,readValueFromPointer:ia,destructorFunction(U){Wn(U)}})},zm=(o,l)=>{zh(o)},Hm=(o,l)=>{l=kt(l),kn(o,{isVoid:!0,name:l,argPackAdvance:0,fromWireType:()=>{},toWireType:(h,p)=>{}})},Gm=()=>{throw new V},Gh=(o,l,h)=>{var p=[],x=o.toWireType(p,h);return p.length&&(Ne[l>>2]=on.toHandle(p)),x},Vm=(o,l,h)=>(o=on.toValue(o),l=Us(l,"emval::as"),Gh(l,h,o)),Wm=(o,l)=>(o=on.toValue(o),l=Us(l,"emval::as"),l.toWireType(null,o)),la=[],Xm=(o,l,h,p)=>(o=la[o],l=on.toValue(l),o(null,l,h,p)),$m={},Ic=o=>{var l=$m[o];return l===void 0?kt(o):l},qm=(o,l,h,p,x)=>(o=la[o],l=on.toValue(l),h=Ic(h),o(l,l[h],p,x)),Vh=()=>globalThis,Ym=o=>o===0?on.toHandle(Vh()):(o=Ic(o),on.toHandle(Vh()[o])),Zm=o=>{var l=la.length;return la.push(o),l},Jm=(o,l)=>{for(var h=new Array(o),p=0;p<o;++p)h[p]=Us(Ne[l+p*4>>2],`parameter ${p}`);return h},Km=(o,l,h)=>{var p=Jm(o,l),x=p.shift();o--;var w=`return function (obj, func, destructorsRef, args) {
`,L=0,U=[];h===0&&U.push("obj");for(var H=["retType"],ne=[x],oe=0;oe<o;++oe)U.push(`arg${oe}`),H.push(`argType${oe}`),ne.push(p[oe]),w+=`  var arg${oe} = argType${oe}.readValueFromPointer(args${L?"+"+L:""});
`,L+=p[oe].argPackAdvance;var me=h===1?"new func":"func.call";w+=`  var rv = ${me}(${U.join(", ")});
`,x.isVoid||(H.push("emval_returnValue"),ne.push(Gh),w+=`  return emval_returnValue(retType, destructorsRef, rv);
`),w+=`};
`;var ve=new Function(...H,w)(...ne),xe=`methodCaller<(${p.map(Ee=>Ee.name).join(", ")}) => ${x.name}>`;return Zm(ta(xe,ve))},jm=(o,l)=>(o=on.toValue(o),l=on.toValue(l),on.toHandle(o[l])),Qm=o=>{o>9&&(oi[o+1]+=1)},e0=o=>(o=on.toValue(o),typeof o=="number"),t0=o=>(o=on.toValue(o),typeof o=="string"),n0=()=>on.toHandle([]),i0=o=>on.toHandle(Ic(o)),r0=o=>{var l=on.toValue(o);Rc(l),Pc(o)},s0=(o,l)=>{o=Us(o,"_emval_take_value");var h=o.readValueFromPointer(l);return on.toHandle(h)},o0=o=>{throw o=on.toValue(o),o},a0=o=>o%4===0&&(o%100!==0||o%400===0),l0=[0,31,60,91,121,152,182,213,244,274,305,335],c0=[0,31,59,90,120,151,181,212,243,273,304,334],Wh=o=>{var l=a0(o.getFullYear()),h=l?l0:c0,p=h[o.getMonth()]+o.getDate()-1;return p},u0=9007199254740992,h0=-9007199254740992,Lc=o=>o<h0||o>u0?NaN:Number(o);function d0(o,l){o=Lc(o);var h=new Date(o*1e3);Se[l>>2]=h.getSeconds(),Se[l+4>>2]=h.getMinutes(),Se[l+8>>2]=h.getHours(),Se[l+12>>2]=h.getDate(),Se[l+16>>2]=h.getMonth(),Se[l+20>>2]=h.getFullYear()-1900,Se[l+24>>2]=h.getDay();var p=Wh(h)|0;Se[l+28>>2]=p,Se[l+36>>2]=-(h.getTimezoneOffset()*60);var x=new Date(h.getFullYear(),0,1),w=new Date(h.getFullYear(),6,1).getTimezoneOffset(),L=x.getTimezoneOffset(),U=(w!=L&&h.getTimezoneOffset()==Math.min(L,w))|0;Se[l+32>>2]=U}var f0=function(o){var l=(()=>{var h=new Date(Se[o+20>>2]+1900,Se[o+16>>2],Se[o+12>>2],Se[o+8>>2],Se[o+4>>2],Se[o>>2],0),p=Se[o+32>>2],x=h.getTimezoneOffset(),w=new Date(h.getFullYear(),0,1),L=new Date(h.getFullYear(),6,1).getTimezoneOffset(),U=w.getTimezoneOffset(),H=Math.min(U,L);if(p<0)Se[o+32>>2]=+(L!=U&&H==x);else if(p>0!=(H==x)){var ne=Math.max(U,L),oe=p>0?H:ne;h.setTime(h.getTime()+(oe-x)*6e4)}Se[o+24>>2]=h.getDay();var me=Wh(h)|0;Se[o+28>>2]=me,Se[o>>2]=h.getSeconds(),Se[o+4>>2]=h.getMinutes(),Se[o+8>>2]=h.getHours(),Se[o+12>>2]=h.getDate(),Se[o+16>>2]=h.getMonth(),Se[o+20>>2]=h.getYear();var ve=h.getTime();return isNaN(ve)?-1:ve/1e3})();return BigInt(l)},p0=(o,l,h,p)=>{var x=new Date().getFullYear(),w=new Date(x,0,1),L=new Date(x,6,1),U=w.getTimezoneOffset(),H=L.getTimezoneOffset(),ne=Math.max(U,H);Ne[o>>2]=ne*60,Se[l>>2]=+(U!=H);var oe=xe=>{var Ee=xe>=0?"-":"+",it=Math.abs(xe),bt=String(Math.floor(it/60)).padStart(2,"0"),St=String(it%60).padStart(2,"0");return`UTC${Ee}${bt}${St}`},me=oe(U),ve=oe(H);b(me),b(ve),b(Vi(me)<=16,`timezone name truncated to fit in TZNAME_MAX (${me})`),b(Vi(ve)<=16,`timezone name truncated to fit in TZNAME_MAX (${ve})`),H<U?(dr(me,h,17),dr(ve,p,17)):(dr(me,p,17),dr(ve,h,17))},Xh=()=>performance.now(),$h=()=>Date.now(),m0=1,g0=o=>o>=0&&o<=3;function _0(o,l,h){if(l=Lc(l),!g0(o))return 28;var p;if(o===0)p=$h();else if(m0)p=Xh();else return 52;var x=Math.round(p*1e3*1e3);return Fe[h>>3]=BigInt(x),0}var ca=[],v0=(o,l)=>{b(Array.isArray(ca)),b(l%16==0),ca.length=0;for(var h;h=De[o++];){var p=String.fromCharCode(h),x=["d","f","i","p"];x.push("j"),b(x.includes(p),`Invalid character ${h}("${p}") in readEmAsmArgs! Use only [${x}], and do not specify "v" for void return argument.`);var w=h!=105;w&=h!=112,l+=w&&l%8?4:0,ca.push(h==112?Ne[l>>2]:h==106?Fe[l>>3]:h==105?Se[l>>2]:Me[l>>3]),l+=w?8:4}return ca},x0=(o,l,h)=>{var p=v0(l,h);return b(jh.hasOwnProperty(o),`No EM_ASM constant found at address ${o}.  The loaded WebAssembly file is likely out of sync with the generated JavaScript.`),jh[o](...p)},y0=(o,l,h)=>x0(o,l,h),qh=()=>2147483648,M0=()=>qh(),S0=(o,l)=>(b(l,"alignment argument is required"),Math.ceil(o/l)*l),b0=o=>{var l=He.buffer,h=(o-l.byteLength+65535)/65536|0;try{return He.grow(h),Be(),1}catch(p){T(`growMemory: Attempted to grow heap from ${l.byteLength} bytes to ${o} bytes, but got error: ${p}`)}},w0=o=>{var l=De.length;o>>>=0,b(o>l);var h=qh();if(o>h)return T(`Cannot enlarge memory, requested ${o} bytes, but the limit is ${h} bytes!`),!1;for(var p=1;p<=4;p*=2){var x=l*(1+.2/p);x=Math.min(x,o+100663296);var w=Math.min(h,S0(Math.max(o,x),65536)),L=b0(w);if(L)return!0}return T(`Failed to grow the heap from ${l} bytes to ${w} bytes, not enough memory!`),!1},Dc={},E0=()=>d||"./this.program",Os=()=>{if(!Os.strings){var o=(typeof navigator=="object"&&navigator.language||"C").replace("-","_")+".UTF-8",l={USER:"web_user",LOGNAME:"web_user",PATH:"/",PWD:"/",HOME:"/home/web_user",LANG:o,_:E0()};for(var h in Dc)Dc[h]===void 0?delete l[h]:l[h]=Dc[h];var p=[];for(var h in l)p.push(`${h}=${l[h]}`);Os.strings=p}return Os.strings},T0=(o,l)=>{var h=0,p=0;for(var x of Os()){var w=l+h;Ne[o+p>>2]=w,h+=dr(x,w,1/0)+1,p+=4}return 0},A0=(o,l)=>{var h=Os();Ne[o>>2]=h.length;var p=0;for(var x of h)p+=Vi(x)+1;return Ne[l>>2]=p,0},Yh=0,Zh=()=>_e||Yh>0,R0=o=>{y=o,Zh()||(t.onExit?.(o),A=!0),f(o,new Ae(o))},C0=(o,l)=>{if(y=o,J_(),Zh()&&!l){var h=`program exited (with status: ${o}), but keepRuntimeAlive() is set (counter=${Yh}) due to an async operation, so halting execution but not exiting the runtime or preventing further async execution (you can use emscripten_force_exit, if you want to force a true shutdown)`;Re?.(h),T(h)}R0(o)},P0=C0;function I0(o){try{var l=ot.getStreamFromFD(o);return I.close(l),0}catch(h){if(typeof I>"u"||h.name!=="ErrnoError")throw h;return h.errno}}var L0=(o,l,h,p)=>{for(var x=0,w=0;w<h;w++){var L=Ne[l>>2],U=Ne[l+4>>2];l+=8;var H=I.read(o,$e,L,U,p);if(H<0)return-1;if(x+=H,H<U)break;typeof p<"u"&&(p+=H)}return x};function D0(o,l,h,p){try{var x=ot.getStreamFromFD(o),w=L0(x,l,h);return Ne[p>>2]=w,0}catch(L){if(typeof I>"u"||L.name!=="ErrnoError")throw L;return L.errno}}function F0(o,l,h,p){l=Lc(l);try{if(isNaN(l))return 61;var x=ot.getStreamFromFD(o);return I.llseek(x,l,h),Fe[p>>3]=BigInt(x.position),x.getdents&&l===0&&h===0&&(x.getdents=null),0}catch(w){if(typeof I>"u"||w.name!=="ErrnoError")throw w;return w.errno}}var N0=(o,l,h,p)=>{for(var x=0,w=0;w<h;w++){var L=Ne[l>>2],U=Ne[l+4>>2];l+=8;var H=I.write(o,$e,L,U,p);if(H<0)return-1;if(x+=H,H<U)break;typeof p<"u"&&(p+=H)}return x};function U0(o,l,h,p){try{var x=ot.getStreamFromFD(o),w=N0(x,l,h);return Ne[p>>2]=w,0}catch(L){if(typeof I>"u"||L.name!=="ErrnoError")throw L;return L.errno}}var O0=o=>o,B0=o=>{var l=t["_"+o];return b(l,"Cannot call unknown function "+o+", make sure it is exported"),l},k0=(o,l)=>{b(o.length>=0,"writeArrayToMemory array must have a length (should be an array or typed array)"),$e.set(o,l)},ua=o=>rd(o),z0=o=>{var l=Vi(o)+1,h=ua(l);return dr(o,h,l),h},Jh=(o,l,h,p,x)=>{var w={string:Ee=>{var it=0;return Ee!=null&&Ee!==0&&(it=z0(Ee)),it},array:Ee=>{var it=ua(Ee.length);return k0(Ee,it),it}};function L(Ee){return l==="string"?lt(Ee):l==="boolean"?!!Ee:Ee}var U=B0(o),H=[],ne=0;if(b(l!=="array",'Return type should not be "array".'),p)for(var oe=0;oe<p.length;oe++){var me=w[h[oe]];me?(ne===0&&(ne=se()),H[oe]=me(p[oe])):H[oe]=p[oe]}var ve=U(...H);function xe(Ee){return ne!==0&&ie(ne),L(Ee)}return ve=xe(ve),ve},H0=(o,l,h,p)=>(...x)=>Jh(o,l,h,x,p),G0=(...o)=>I.createPath(...o),V0=(...o)=>I.unlink(...o),W0=(...o)=>I.createLazyFile(...o),X0=(...o)=>I.createDevice(...o),$0=o=>ha(o),q0=o=>Oc(o),Y0=o=>{var l=se(),h=ua(4),p=ua(4);od(o,h,p);var x=Ne[h>>2],w=Ne[p>>2],L=lt(x);Wn(x);var U;return w&&(U=lt(w),Wn(w)),ie(l),[L,U]},Kh=o=>Y0(o);I.createPreloadedFile=ct,I.staticInit(),im(),hm(),b(oi.length===10),t.noExitRuntime&&(_e=t.noExitRuntime),t.preloadPlugins&&(Xe=t.preloadPlugins),t.print&&(P=t.print),t.printErr&&(T=t.printErr),t.wasmBinary&&(D=t.wasmBinary),K0(),t.arguments&&(u=t.arguments),t.thisProgram&&(d=t.thisProgram),b(typeof t.memoryInitializerPrefixURL>"u","Module.memoryInitializerPrefixURL option was removed, use Module.locateFile instead"),b(typeof t.pthreadMainPrefixURL>"u","Module.pthreadMainPrefixURL option was removed, use Module.locateFile instead"),b(typeof t.cdInitializerPrefixURL>"u","Module.cdInitializerPrefixURL option was removed, use Module.locateFile instead"),b(typeof t.filePackagePrefixURL>"u","Module.filePackagePrefixURL option was removed, use Module.locateFile instead"),b(typeof t.read>"u","Module.read option was removed"),b(typeof t.readAsync>"u","Module.readAsync option was removed (modify readAsync in JS)"),b(typeof t.readBinary>"u","Module.readBinary option was removed (modify readBinary in JS)"),b(typeof t.setWindowTitle>"u","Module.setWindowTitle option was removed (modify emscripten_set_window_title in JS)"),b(typeof t.TOTAL_MEMORY>"u","Module.TOTAL_MEMORY has been renamed Module.INITIAL_MEMORY"),b(typeof t.ENVIRONMENT>"u","Module.ENVIRONMENT has been deprecated. To force the environment, use the ENVIRONMENT compile-time option (for example, -sENVIRONMENT=web or -sENVIRONMENT=node)"),b(typeof t.STACK_SIZE>"u","STACK_SIZE can no longer be set at runtime.  Use -sSTACK_SIZE at link time"),b(typeof t.wasmMemory>"u","Use of `wasmMemory` detected.  Use -sIMPORTED_MEMORY to define wasmMemory externally"),b(typeof t.INITIAL_MEMORY>"u","Detected runtime INITIAL_MEMORY setting.  Use -sIMPORTED_MEMORY to define wasmMemory dynamically"),t.addRunDependency=at,t.removeRunDependency=Pt,t.ccall=Jh,t.cwrap=H0,t.FS_createPreloadedFile=ct,t.FS_unlink=V0,t.FS_createPath=G0,t.FS_createDevice=X0,t.FS=I,t.FS_createDataFile=je,t.FS_createLazyFile=W0,t.MEMFS=ee;var Z0=["writeI53ToI64","writeI53ToI64Clamped","writeI53ToI64Signaling","writeI53ToU64Clamped","writeI53ToU64Signaling","readI53FromI64","readI53FromU64","convertI32PairToI53","convertI32PairToI53Checked","convertU32PairToI53","getTempRet0","zeroMemory","withStackSave","inetPton4","inetNtop4","inetPton6","inetNtop6","readSockaddr","writeSockaddr","emscriptenLog","runMainThreadEmAsm","jstoi_q","autoResumeAudioContext","getDynCaller","dynCall","handleException","runtimeKeepalivePush","runtimeKeepalivePop","callUserCallback","maybeExit","asmjsMangle","HandleAllocator","getNativeTypeSize","addOnInit","addOnPostCtor","addOnPreMain","addOnExit","STACK_SIZE","STACK_ALIGN","POINTER_SIZE","ASSERTIONS","uleb128Encode","sigToWasmTypes","generateFuncType","convertJsFunctionToWasm","getEmptyTableSlot","updateTableMap","getFunctionAddress","addFunction","removeFunction","reallyNegative","unSign","strLen","reSign","formatString","intArrayToString","stringToAscii","stringToNewUTF8","registerKeyEventCallback","maybeCStringToJsString","findEventTarget","getBoundingClientRect","fillMouseEventData","registerMouseEventCallback","registerWheelEventCallback","registerUiEventCallback","registerFocusEventCallback","fillDeviceOrientationEventData","registerDeviceOrientationEventCallback","fillDeviceMotionEventData","registerDeviceMotionEventCallback","screenOrientation","fillOrientationChangeEventData","registerOrientationChangeEventCallback","fillFullscreenChangeEventData","registerFullscreenChangeEventCallback","JSEvents_requestFullscreen","JSEvents_resizeCanvasForFullscreen","registerRestoreOldStyle","hideEverythingExceptGivenElement","restoreHiddenElements","setLetterbox","softFullscreenResizeWebGLRenderTarget","doRequestFullscreen","fillPointerlockChangeEventData","registerPointerlockChangeEventCallback","registerPointerlockErrorEventCallback","requestPointerLock","fillVisibilityChangeEventData","registerVisibilityChangeEventCallback","registerTouchEventCallback","fillGamepadEventData","registerGamepadEventCallback","registerBeforeUnloadEventCallback","fillBatteryEventData","battery","registerBatteryEventCallback","setCanvasElementSize","getCanvasElementSize","jsStackTrace","getCallstack","convertPCtoSourceLocation","wasiRightsToMuslOFlags","wasiOFlagsToMuslOFlags","safeSetTimeout","setImmediateWrapped","safeRequestAnimationFrame","clearImmediateWrapped","registerPostMainLoop","registerPreMainLoop","getPromise","makePromise","idsToPromises","makePromiseCallback","Browser_asyncPrepareDataCounter","arraySum","addDays","getSocketFromFD","getSocketAddress","FS_mkdirTree","_setNetworkCallback","heapObjectForWebGLType","toTypedArrayIndex","webgl_enable_ANGLE_instanced_arrays","webgl_enable_OES_vertex_array_object","webgl_enable_WEBGL_draw_buffers","webgl_enable_WEBGL_multi_draw","webgl_enable_EXT_polygon_offset_clamp","webgl_enable_EXT_clip_control","webgl_enable_WEBGL_polygon_mode","emscriptenWebGLGet","computeUnpackAlignedImageSize","colorChannelsInGlTextureFormat","emscriptenWebGLGetTexPixelData","emscriptenWebGLGetUniform","webglGetUniformLocation","webglPrepareUniformLocationsBeforeFirstUse","webglGetLeftBracePos","emscriptenWebGLGetVertexAttrib","__glGetActiveAttribOrUniform","writeGLArray","registerWebGlEventCallback","runAndAbortIfError","ALLOC_NORMAL","ALLOC_STACK","allocate","writeStringToMemory","writeAsciiToMemory","demangle","stackTrace","getFunctionArgsName","createJsInvokerSignature","PureVirtualError","registerInheritedInstance","unregisterInheritedInstance","getInheritedInstanceCount","getLiveInheritedInstances","setDelayFunction","count_emval_handles"];Z0.forEach(ye);var J0=["run","out","err","callMain","abort","wasmMemory","wasmExports","HEAPF32","HEAPF64","HEAP8","HEAPU8","HEAP16","HEAPU16","HEAP32","HEAPU32","HEAP64","HEAPU64","writeStackCookie","checkStackCookie","INT53_MAX","INT53_MIN","bigintToI53Checked","stackSave","stackRestore","stackAlloc","setTempRet0","ptrToString","exitJS","getHeapMax","growMemory","ENV","ERRNO_CODES","strError","DNS","Protocols","Sockets","timers","warnOnce","readEmAsmArgsArray","readEmAsmArgs","runEmAsmFunction","getExecutableName","keepRuntimeAlive","asyncLoad","alignMemory","mmapAlloc","wasmTable","getUniqueRunDependency","noExitRuntime","addOnPreRun","addOnPostRun","freeTableIndexes","functionsInTableMap","setValue","getValue","PATH","PATH_FS","UTF8Decoder","UTF8ArrayToString","UTF8ToString","stringToUTF8Array","stringToUTF8","lengthBytesUTF8","intArrayFromString","AsciiToString","UTF16Decoder","UTF16ToString","stringToUTF16","lengthBytesUTF16","UTF32ToString","stringToUTF32","lengthBytesUTF32","stringToUTF8OnStack","writeArrayToMemory","JSEvents","specialHTMLTargets","findCanvasEventTarget","currentFullscreenStrategy","restoreOldWindowedStyle","UNWIND_CACHE","ExitStatus","getEnvStrings","checkWasiClock","doReadv","doWritev","initRandomFill","randomFill","emSetImmediate","emClearImmediate_deps","emClearImmediate","promiseMap","uncaughtExceptionCount","exceptionLast","exceptionCaught","ExceptionInfo","findMatchingCatch","getExceptionMessageCommon","Browser","requestFullscreen","requestFullScreen","setCanvasSize","getUserMedia","createContext","getPreloadedImageData__data","wget","MONTH_DAYS_REGULAR","MONTH_DAYS_LEAP","MONTH_DAYS_REGULAR_CUMULATIVE","MONTH_DAYS_LEAP_CUMULATIVE","isLeapYear","ydayFromDate","SYSCALLS","preloadPlugins","FS_modeStringToFlags","FS_getMode","FS_stdin_getChar_buffer","FS_stdin_getChar","FS_readFile","FS_root","FS_mounts","FS_devices","FS_streams","FS_nextInode","FS_nameTable","FS_currentPath","FS_initialized","FS_ignorePermissions","FS_filesystems","FS_syncFSRequests","FS_readFiles","FS_lookupPath","FS_getPath","FS_hashName","FS_hashAddNode","FS_hashRemoveNode","FS_lookupNode","FS_createNode","FS_destroyNode","FS_isRoot","FS_isMountpoint","FS_isFile","FS_isDir","FS_isLink","FS_isChrdev","FS_isBlkdev","FS_isFIFO","FS_isSocket","FS_flagsToPermissionString","FS_nodePermissions","FS_mayLookup","FS_mayCreate","FS_mayDelete","FS_mayOpen","FS_checkOpExists","FS_nextfd","FS_getStreamChecked","FS_getStream","FS_createStream","FS_closeStream","FS_dupStream","FS_doSetAttr","FS_chrdev_stream_ops","FS_major","FS_minor","FS_makedev","FS_registerDevice","FS_getDevice","FS_getMounts","FS_syncfs","FS_mount","FS_unmount","FS_lookup","FS_mknod","FS_statfs","FS_statfsStream","FS_statfsNode","FS_create","FS_mkdir","FS_mkdev","FS_symlink","FS_rename","FS_rmdir","FS_readdir","FS_readlink","FS_stat","FS_fstat","FS_lstat","FS_doChmod","FS_chmod","FS_lchmod","FS_fchmod","FS_doChown","FS_chown","FS_lchown","FS_fchown","FS_doTruncate","FS_truncate","FS_ftruncate","FS_utime","FS_open","FS_close","FS_isClosed","FS_llseek","FS_read","FS_write","FS_mmap","FS_msync","FS_ioctl","FS_writeFile","FS_cwd","FS_chdir","FS_createDefaultDirectories","FS_createDefaultDevices","FS_createSpecialDirectories","FS_createStandardStreams","FS_staticInit","FS_init","FS_quit","FS_findObject","FS_analyzePath","FS_createFile","FS_forceLoadFile","FS_absolutePath","FS_createFolder","FS_createLink","FS_joinPath","FS_mmapAlloc","FS_standardizePath","TTY","PIPEFS","SOCKFS","tempFixedLengthArray","miniTempWebGLFloatBuffers","miniTempWebGLIntBuffers","GL","AL","GLUT","EGL","GLEW","IDBStore","SDL","SDL_gfx","allocateUTF8","allocateUTF8OnStack","print","printErr","jstoi_s","InternalError","BindingError","throwInternalError","throwBindingError","registeredTypes","awaitingDependencies","typeDependencies","tupleRegistrations","structRegistrations","sharedRegisterType","whenDependentTypesAreResolved","getTypeName","getFunctionName","heap32VectorToArray","requireRegisteredType","usesDestructorStack","checkArgCount","getRequiredArgCount","createJsInvoker","UnboundTypeError","GenericWireTypeSize","EmValType","EmValOptionalType","throwUnboundTypeError","ensureOverloadTable","exposePublicSymbol","replacePublicSymbol","createNamedFunction","embindRepr","registeredInstances","getBasestPointer","getInheritedInstance","registeredPointers","registerType","integerReadValueFromPointer","enumReadValueFromPointer","floatReadValueFromPointer","assertIntegerRange","readPointer","runDestructors","craftInvokerFunction","embind__requireFunction","genericPointerToWireType","constNoSmartPtrRawPointerToWireType","nonConstNoSmartPtrRawPointerToWireType","init_RegisteredPointer","RegisteredPointer","RegisteredPointer_fromWireType","runDestructor","releaseClassHandle","finalizationRegistry","detachFinalizer_deps","detachFinalizer","attachFinalizer","makeClassHandle","init_ClassHandle","ClassHandle","throwInstanceAlreadyDeleted","deletionQueue","flushPendingDeletes","delayFunction","RegisteredClass","shallowCopyInternalPointer","downcastPointer","upcastPointer","validateThis","char_0","char_9","makeLegalFunctionName","emval_freelist","emval_handles","emval_symbols","getStringOrSymbol","Emval","emval_get_global","emval_returnValue","emval_lookupTypes","emval_methodCallers","emval_addMethodCaller"];J0.forEach(We),t.incrementExceptionRefcount=$0,t.decrementExceptionRefcount=q0,t.getExceptionMessage=Kh;function K0(){te("fetchSettings")}var jh={704648:()=>{typeof t<"u"&&"mjDISABLESTRING mjENABLESTRING mjFRAMESTRING mjLABELSTRING mjRNDSTRING mjTIMERSTRING mjVISSTRING".split(" ").forEach(function(o){Object.defineProperty(t,o,{get:function(){return t["get_"+o]()},set:function(l){},enumerable:!0,configurable:!0})})}},Qh=W("___getTypeName"),Fc=W("_malloc"),j0=W("___cxa_free_exception"),Nc=W("_fflush"),Wn=W("_free"),Uc=W("_emscripten_stack_get_end"),Q0=W("_emscripten_stack_get_base"),ed=W("_strerror"),Pe=W("_setThrew"),td=W("__emscripten_tempret_set"),nd=W("_emscripten_stack_init"),eg=W("_emscripten_stack_get_free"),id=W("__emscripten_stack_restore"),rd=W("__emscripten_stack_alloc"),sd=W("_emscripten_stack_get_current"),Oc=W("___cxa_decrement_exception_refcount"),ha=W("___cxa_increment_exception_refcount"),od=W("___get_exception_message"),ad=W("___cxa_can_catch"),ld=W("___cxa_get_exception_ptr");function tg(o){Qh=xt("__getTypeName",1),Fc=xt("malloc",1),j0=xt("__cxa_free_exception",1),Nc=xt("fflush",1),Wn=xt("free",1),Uc=o.emscripten_stack_get_end,Q0=o.emscripten_stack_get_base,ed=xt("strerror",1),Pe=xt("setThrew",2),td=xt("_emscripten_tempret_set",1),nd=o.emscripten_stack_init,eg=o.emscripten_stack_get_free,id=o._emscripten_stack_restore,rd=o._emscripten_stack_alloc,sd=o.emscripten_stack_get_current,Oc=xt("__cxa_decrement_exception_refcount",1),ha=xt("__cxa_increment_exception_refcount",1),od=xt("__get_exception_message",3),ad=xt("__cxa_can_catch",3),ld=xt("__cxa_get_exception_ptr",1)}var cd={__assert_fail:tt,__cxa_begin_catch:tn,__cxa_current_primary_exception:Pn,__cxa_end_catch:Cs,__cxa_find_matching_catch_2:Ei,__cxa_find_matching_catch_3:Ps,__cxa_find_matching_catch_4:qo,__cxa_rethrow:Is,__cxa_rethrow_primary_exception:Fr,__cxa_throw:Yo,__cxa_uncaught_exceptions:Zo,__resumeException:cr,__syscall_dup3:dn,__syscall_fcntl64:Nt,__syscall_fstat64:Ti,__syscall_ioctl:fn,__syscall_lstat64:Nr,__syscall_newfstatat:ii,__syscall_openat:Ai,__syscall_stat64:Dt,_abort_js:sn,_embind_register_bigint:Yp,_embind_register_bool:Zp,_embind_register_class:fm,_embind_register_class_class_function:_m,_embind_register_class_constructor:vm,_embind_register_class_function:xm,_embind_register_class_property:ym,_embind_register_constant:Mm,_embind_register_emval:zh,_embind_register_enum:bm,_embind_register_enum_value:wm,_embind_register_float:Tm,_embind_register_function:Am,_embind_register_integer:Rm,_embind_register_memory_view:Cm,_embind_register_optional:Im,_embind_register_std_string:Lm,_embind_register_std_wstring:km,_embind_register_user_type:zm,_embind_register_void:Hm,_emscripten_throw_longjmp:Gm,_emval_as:Vm,_emval_as_int64:Wm,_emval_call:Xm,_emval_call_method:qm,_emval_decref:Pc,_emval_get_global:Ym,_emval_get_method_caller:Km,_emval_get_property:jm,_emval_incref:Qm,_emval_is_number:e0,_emval_is_string:t0,_emval_new_array:n0,_emval_new_cstring:i0,_emval_run_destructors:r0,_emval_take_value:s0,_emval_throw:o0,_localtime_js:d0,_mktime_js:f0,_tzset_js:p0,clock_time_get:_0,emscripten_asm_const_int:y0,emscripten_date_now:$h,emscripten_get_heap_max:M0,emscripten_get_now:Xh,emscripten_resize_heap:w0,environ_get:T0,environ_sizes_get:A0,exit:P0,fd_close:I0,fd_read:D0,fd_seek:F0,fd_write:U0,invoke_ddd:O_,invoke_dddi:qg,invoke_dddidi:Yg,invoke_ddidi:$g,invoke_di:Zg,invoke_didd:A_,invoke_dii:Og,invoke_diii:gg,invoke_diiii:Xg,invoke_diiiidd:Vg,invoke_diiiidi:xg,invoke_diiiii:ug,invoke_diiiiii:Eg,invoke_diiiiiii:Jg,invoke_diiiiiiiii:bg,invoke_diiiiiiiiiiii:wg,invoke_fiii:$_,invoke_i:hg,invoke_id:u_,invoke_ii:rg,invoke_iid:a_,invoke_iidiii:Fg,invoke_iidiiid:Lg,invoke_iidiiiiidi:Ng,invoke_iif:z_,invoke_iii:ng,invoke_iiid:Ug,invoke_iiididdddddd:Dg,invoke_iiidiiiiiiii:Ig,invoke_iiii:ag,invoke_iiiidddiiiii:jg,invoke_iiiii:mg,invoke_iiiiid:E_,invoke_iiiiii:m_,invoke_iiiiiii:c_,invoke_iiiiiiii:o_,invoke_iiiiiiiidd:S_,invoke_iiiiiiiii:Gg,invoke_iiiiiiiiid:U_,invoke_iiiiiiiiii:f_,invoke_iiiiiiiiiidddiiiiiiiii:Cg,invoke_iiiiiiiiiidddiiiiiiiiii:Pg,invoke_iiiiiiiiiii:h_,invoke_iiiiiiiiiiii:q_,invoke_iiiiiiiiiiiii:X_,invoke_iiij:p_,invoke_iiji:d_,invoke_j:V_,invoke_ji:N_,invoke_jiiii:g_,invoke_jij:P_,invoke_v:og,invoke_vi:sg,invoke_vid:l_,invoke_viddd:__,invoke_vidddd:v_,invoke_vidi:Wg,invoke_vidiii:Ag,invoke_vif:H_,invoke_vii:cg,invoke_viid:zg,invoke_viiddii:Kg,invoke_viidi:kg,invoke_viidii:vg,invoke_viidiii:r_,invoke_viidiiid:n_,invoke_viidiiiii:Rg,invoke_viidiiiiidi:s_,invoke_viidiiiiiiii:Tg,invoke_viii:ig,invoke_viiid:Mg,invoke_viiidd:y_,invoke_viiidi:Bg,invoke_viiididdddddd:i_,invoke_viiidiiiiiiii:t_,invoke_viiii:fg,invoke_viiiid:b_,invoke_viiiiddddii:w_,invoke_viiiidi:B_,invoke_viiiifi:k_,invoke_viiiii:lg,invoke_viiiiid:yg,invoke_viiiiidd:T_,invoke_viiiiii:dg,invoke_viiiiiii:_g,invoke_viiiiiiii:Hg,invoke_viiiiiiiii:M_,invoke_viiiiiiiiii:R_,invoke_viiiiiiiiiidddiiiiiiiii:Qg,invoke_viiiiiiiiiidddiiiiiiiiii:e_,invoke_viiiiiiiiiiid:Sg,invoke_viiiiiiiiiiii:L_,invoke_viiiiiiiiiiiii:D_,invoke_viiiiiiiiiiiiii:I_,invoke_viiiiiiiiiiiiiii:Y_,invoke_viiiiiiiiiiiiiiiiii:F_,invoke_viiij:pg,invoke_viij:G_,invoke_viijii:W_,invoke_vij:C_,invoke_vijji:x_,llvm_eh_typeid_for:O0},fr=await Le();function ng(o,l,h){var p=se();try{return Ie(o)(l,h)}catch(x){if(ie(p),!(x instanceof B))throw x;Pe(1,0)}}function ig(o,l,h,p){var x=se();try{Ie(o)(l,h,p)}catch(w){if(ie(x),!(w instanceof B))throw w;Pe(1,0)}}function rg(o,l){var h=se();try{return Ie(o)(l)}catch(p){if(ie(h),!(p instanceof B))throw p;Pe(1,0)}}function sg(o,l){var h=se();try{Ie(o)(l)}catch(p){if(ie(h),!(p instanceof B))throw p;Pe(1,0)}}function og(o){var l=se();try{Ie(o)()}catch(h){if(ie(l),!(h instanceof B))throw h;Pe(1,0)}}function ag(o,l,h,p){var x=se();try{return Ie(o)(l,h,p)}catch(w){if(ie(x),!(w instanceof B))throw w;Pe(1,0)}}function lg(o,l,h,p,x,w){var L=se();try{Ie(o)(l,h,p,x,w)}catch(U){if(ie(L),!(U instanceof B))throw U;Pe(1,0)}}function cg(o,l,h){var p=se();try{Ie(o)(l,h)}catch(x){if(ie(p),!(x instanceof B))throw x;Pe(1,0)}}function ug(o,l,h,p,x,w){var L=se();try{return Ie(o)(l,h,p,x,w)}catch(U){if(ie(L),!(U instanceof B))throw U;Pe(1,0)}}function hg(o){var l=se();try{return Ie(o)()}catch(h){if(ie(l),!(h instanceof B))throw h;Pe(1,0)}}function dg(o,l,h,p,x,w,L){var U=se();try{Ie(o)(l,h,p,x,w,L)}catch(H){if(ie(U),!(H instanceof B))throw H;Pe(1,0)}}function fg(o,l,h,p,x){var w=se();try{Ie(o)(l,h,p,x)}catch(L){if(ie(w),!(L instanceof B))throw L;Pe(1,0)}}function pg(o,l,h,p,x){var w=se();try{Ie(o)(l,h,p,x)}catch(L){if(ie(w),!(L instanceof B))throw L;Pe(1,0)}}function mg(o,l,h,p,x){var w=se();try{return Ie(o)(l,h,p,x)}catch(L){if(ie(w),!(L instanceof B))throw L;Pe(1,0)}}function gg(o,l,h,p){var x=se();try{return Ie(o)(l,h,p)}catch(w){if(ie(x),!(w instanceof B))throw w;Pe(1,0)}}function _g(o,l,h,p,x,w,L,U){var H=se();try{Ie(o)(l,h,p,x,w,L,U)}catch(ne){if(ie(H),!(ne instanceof B))throw ne;Pe(1,0)}}function vg(o,l,h,p,x,w){var L=se();try{Ie(o)(l,h,p,x,w)}catch(U){if(ie(L),!(U instanceof B))throw U;Pe(1,0)}}function xg(o,l,h,p,x,w,L){var U=se();try{return Ie(o)(l,h,p,x,w,L)}catch(H){if(ie(U),!(H instanceof B))throw H;Pe(1,0)}}function yg(o,l,h,p,x,w,L){var U=se();try{Ie(o)(l,h,p,x,w,L)}catch(H){if(ie(U),!(H instanceof B))throw H;Pe(1,0)}}function Mg(o,l,h,p,x){var w=se();try{Ie(o)(l,h,p,x)}catch(L){if(ie(w),!(L instanceof B))throw L;Pe(1,0)}}function Sg(o,l,h,p,x,w,L,U,H,ne,oe,me,ve){var xe=se();try{Ie(o)(l,h,p,x,w,L,U,H,ne,oe,me,ve)}catch(Ee){if(ie(xe),!(Ee instanceof B))throw Ee;Pe(1,0)}}function bg(o,l,h,p,x,w,L,U,H,ne){var oe=se();try{return Ie(o)(l,h,p,x,w,L,U,H,ne)}catch(me){if(ie(oe),!(me instanceof B))throw me;Pe(1,0)}}function wg(o,l,h,p,x,w,L,U,H,ne,oe,me,ve){var xe=se();try{return Ie(o)(l,h,p,x,w,L,U,H,ne,oe,me,ve)}catch(Ee){if(ie(xe),!(Ee instanceof B))throw Ee;Pe(1,0)}}function Eg(o,l,h,p,x,w,L){var U=se();try{return Ie(o)(l,h,p,x,w,L)}catch(H){if(ie(U),!(H instanceof B))throw H;Pe(1,0)}}function Tg(o,l,h,p,x,w,L,U,H,ne,oe,me){var ve=se();try{Ie(o)(l,h,p,x,w,L,U,H,ne,oe,me)}catch(xe){if(ie(ve),!(xe instanceof B))throw xe;Pe(1,0)}}function Ag(o,l,h,p,x,w){var L=se();try{Ie(o)(l,h,p,x,w)}catch(U){if(ie(L),!(U instanceof B))throw U;Pe(1,0)}}function Rg(o,l,h,p,x,w,L,U,H){var ne=se();try{Ie(o)(l,h,p,x,w,L,U,H)}catch(oe){if(ie(ne),!(oe instanceof B))throw oe;Pe(1,0)}}function Cg(o,l,h,p,x,w,L,U,H,ne,oe,me,ve,xe,Ee,it,bt,St,Wt,Ft,pn,rn){var mn=se();try{return Ie(o)(l,h,p,x,w,L,U,H,ne,oe,me,ve,xe,Ee,it,bt,St,Wt,Ft,pn,rn)}catch(Ht){if(ie(mn),!(Ht instanceof B))throw Ht;Pe(1,0)}}function Pg(o,l,h,p,x,w,L,U,H,ne,oe,me,ve,xe,Ee,it,bt,St,Wt,Ft,pn,rn,mn){var Ht=se();try{return Ie(o)(l,h,p,x,w,L,U,H,ne,oe,me,ve,xe,Ee,it,bt,St,Wt,Ft,pn,rn,mn)}catch(ai){if(ie(Ht),!(ai instanceof B))throw ai;Pe(1,0)}}function Ig(o,l,h,p,x,w,L,U,H,ne,oe,me){var ve=se();try{return Ie(o)(l,h,p,x,w,L,U,H,ne,oe,me)}catch(xe){if(ie(ve),!(xe instanceof B))throw xe;Pe(1,0)}}function Lg(o,l,h,p,x,w,L){var U=se();try{return Ie(o)(l,h,p,x,w,L)}catch(H){if(ie(U),!(H instanceof B))throw H;Pe(1,0)}}function Dg(o,l,h,p,x,w,L,U,H,ne,oe,me){var ve=se();try{return Ie(o)(l,h,p,x,w,L,U,H,ne,oe,me)}catch(xe){if(ie(ve),!(xe instanceof B))throw xe;Pe(1,0)}}function Fg(o,l,h,p,x,w){var L=se();try{return Ie(o)(l,h,p,x,w)}catch(U){if(ie(L),!(U instanceof B))throw U;Pe(1,0)}}function Ng(o,l,h,p,x,w,L,U,H,ne){var oe=se();try{return Ie(o)(l,h,p,x,w,L,U,H,ne)}catch(me){if(ie(oe),!(me instanceof B))throw me;Pe(1,0)}}function Ug(o,l,h,p){var x=se();try{return Ie(o)(l,h,p)}catch(w){if(ie(x),!(w instanceof B))throw w;Pe(1,0)}}function Og(o,l,h){var p=se();try{return Ie(o)(l,h)}catch(x){if(ie(p),!(x instanceof B))throw x;Pe(1,0)}}function Bg(o,l,h,p,x,w){var L=se();try{Ie(o)(l,h,p,x,w)}catch(U){if(ie(L),!(U instanceof B))throw U;Pe(1,0)}}function kg(o,l,h,p,x){var w=se();try{Ie(o)(l,h,p,x)}catch(L){if(ie(w),!(L instanceof B))throw L;Pe(1,0)}}function zg(o,l,h,p){var x=se();try{Ie(o)(l,h,p)}catch(w){if(ie(x),!(w instanceof B))throw w;Pe(1,0)}}function Hg(o,l,h,p,x,w,L,U,H){var ne=se();try{Ie(o)(l,h,p,x,w,L,U,H)}catch(oe){if(ie(ne),!(oe instanceof B))throw oe;Pe(1,0)}}function Gg(o,l,h,p,x,w,L,U,H){var ne=se();try{return Ie(o)(l,h,p,x,w,L,U,H)}catch(oe){if(ie(ne),!(oe instanceof B))throw oe;Pe(1,0)}}function Vg(o,l,h,p,x,w,L){var U=se();try{return Ie(o)(l,h,p,x,w,L)}catch(H){if(ie(U),!(H instanceof B))throw H;Pe(1,0)}}function Wg(o,l,h,p){var x=se();try{Ie(o)(l,h,p)}catch(w){if(ie(x),!(w instanceof B))throw w;Pe(1,0)}}function Xg(o,l,h,p,x){var w=se();try{return Ie(o)(l,h,p,x)}catch(L){if(ie(w),!(L instanceof B))throw L;Pe(1,0)}}function $g(o,l,h,p,x){var w=se();try{return Ie(o)(l,h,p,x)}catch(L){if(ie(w),!(L instanceof B))throw L;Pe(1,0)}}function qg(o,l,h,p){var x=se();try{return Ie(o)(l,h,p)}catch(w){if(ie(x),!(w instanceof B))throw w;Pe(1,0)}}function Yg(o,l,h,p,x,w){var L=se();try{return Ie(o)(l,h,p,x,w)}catch(U){if(ie(L),!(U instanceof B))throw U;Pe(1,0)}}function Zg(o,l){var h=se();try{return Ie(o)(l)}catch(p){if(ie(h),!(p instanceof B))throw p;Pe(1,0)}}function Jg(o,l,h,p,x,w,L,U){var H=se();try{return Ie(o)(l,h,p,x,w,L,U)}catch(ne){if(ie(H),!(ne instanceof B))throw ne;Pe(1,0)}}function Kg(o,l,h,p,x,w,L){var U=se();try{Ie(o)(l,h,p,x,w,L)}catch(H){if(ie(U),!(H instanceof B))throw H;Pe(1,0)}}function jg(o,l,h,p,x,w,L,U,H,ne,oe,me){var ve=se();try{return Ie(o)(l,h,p,x,w,L,U,H,ne,oe,me)}catch(xe){if(ie(ve),!(xe instanceof B))throw xe;Pe(1,0)}}function Qg(o,l,h,p,x,w,L,U,H,ne,oe,me,ve,xe,Ee,it,bt,St,Wt,Ft,pn,rn,mn){var Ht=se();try{Ie(o)(l,h,p,x,w,L,U,H,ne,oe,me,ve,xe,Ee,it,bt,St,Wt,Ft,pn,rn,mn)}catch(ai){if(ie(Ht),!(ai instanceof B))throw ai;Pe(1,0)}}function e_(o,l,h,p,x,w,L,U,H,ne,oe,me,ve,xe,Ee,it,bt,St,Wt,Ft,pn,rn,mn,Ht){var ai=se();try{Ie(o)(l,h,p,x,w,L,U,H,ne,oe,me,ve,xe,Ee,it,bt,St,Wt,Ft,pn,rn,mn,Ht)}catch(hd){if(ie(ai),!(hd instanceof B))throw hd;Pe(1,0)}}function t_(o,l,h,p,x,w,L,U,H,ne,oe,me,ve){var xe=se();try{Ie(o)(l,h,p,x,w,L,U,H,ne,oe,me,ve)}catch(Ee){if(ie(xe),!(Ee instanceof B))throw Ee;Pe(1,0)}}function n_(o,l,h,p,x,w,L,U){var H=se();try{Ie(o)(l,h,p,x,w,L,U)}catch(ne){if(ie(H),!(ne instanceof B))throw ne;Pe(1,0)}}function i_(o,l,h,p,x,w,L,U,H,ne,oe,me,ve){var xe=se();try{Ie(o)(l,h,p,x,w,L,U,H,ne,oe,me,ve)}catch(Ee){if(ie(xe),!(Ee instanceof B))throw Ee;Pe(1,0)}}function r_(o,l,h,p,x,w,L){var U=se();try{Ie(o)(l,h,p,x,w,L)}catch(H){if(ie(U),!(H instanceof B))throw H;Pe(1,0)}}function s_(o,l,h,p,x,w,L,U,H,ne,oe){var me=se();try{Ie(o)(l,h,p,x,w,L,U,H,ne,oe)}catch(ve){if(ie(me),!(ve instanceof B))throw ve;Pe(1,0)}}function o_(o,l,h,p,x,w,L,U){var H=se();try{return Ie(o)(l,h,p,x,w,L,U)}catch(ne){if(ie(H),!(ne instanceof B))throw ne;Pe(1,0)}}function a_(o,l,h){var p=se();try{return Ie(o)(l,h)}catch(x){if(ie(p),!(x instanceof B))throw x;Pe(1,0)}}function l_(o,l,h){var p=se();try{Ie(o)(l,h)}catch(x){if(ie(p),!(x instanceof B))throw x;Pe(1,0)}}function c_(o,l,h,p,x,w,L){var U=se();try{return Ie(o)(l,h,p,x,w,L)}catch(H){if(ie(U),!(H instanceof B))throw H;Pe(1,0)}}function u_(o,l){var h=se();try{return Ie(o)(l)}catch(p){if(ie(h),!(p instanceof B))throw p;Pe(1,0)}}function h_(o,l,h,p,x,w,L,U,H,ne,oe){var me=se();try{return Ie(o)(l,h,p,x,w,L,U,H,ne,oe)}catch(ve){if(ie(me),!(ve instanceof B))throw ve;Pe(1,0)}}function d_(o,l,h,p){var x=se();try{return Ie(o)(l,h,p)}catch(w){if(ie(x),!(w instanceof B))throw w;Pe(1,0)}}function f_(o,l,h,p,x,w,L,U,H,ne){var oe=se();try{return Ie(o)(l,h,p,x,w,L,U,H,ne)}catch(me){if(ie(oe),!(me instanceof B))throw me;Pe(1,0)}}function p_(o,l,h,p){var x=se();try{return Ie(o)(l,h,p)}catch(w){if(ie(x),!(w instanceof B))throw w;Pe(1,0)}}function m_(o,l,h,p,x,w){var L=se();try{return Ie(o)(l,h,p,x,w)}catch(U){if(ie(L),!(U instanceof B))throw U;Pe(1,0)}}function g_(o,l,h,p,x){var w=se();try{return Ie(o)(l,h,p,x)}catch(L){if(ie(w),!(L instanceof B))throw L;return Pe(1,0),0n}}function __(o,l,h,p,x){var w=se();try{Ie(o)(l,h,p,x)}catch(L){if(ie(w),!(L instanceof B))throw L;Pe(1,0)}}function v_(o,l,h,p,x,w){var L=se();try{Ie(o)(l,h,p,x,w)}catch(U){if(ie(L),!(U instanceof B))throw U;Pe(1,0)}}function x_(o,l,h,p,x){var w=se();try{Ie(o)(l,h,p,x)}catch(L){if(ie(w),!(L instanceof B))throw L;Pe(1,0)}}function y_(o,l,h,p,x,w){var L=se();try{Ie(o)(l,h,p,x,w)}catch(U){if(ie(L),!(U instanceof B))throw U;Pe(1,0)}}function M_(o,l,h,p,x,w,L,U,H,ne){var oe=se();try{Ie(o)(l,h,p,x,w,L,U,H,ne)}catch(me){if(ie(oe),!(me instanceof B))throw me;Pe(1,0)}}function S_(o,l,h,p,x,w,L,U,H,ne){var oe=se();try{return Ie(o)(l,h,p,x,w,L,U,H,ne)}catch(me){if(ie(oe),!(me instanceof B))throw me;Pe(1,0)}}function b_(o,l,h,p,x,w){var L=se();try{Ie(o)(l,h,p,x,w)}catch(U){if(ie(L),!(U instanceof B))throw U;Pe(1,0)}}function w_(o,l,h,p,x,w,L,U,H,ne,oe){var me=se();try{Ie(o)(l,h,p,x,w,L,U,H,ne,oe)}catch(ve){if(ie(me),!(ve instanceof B))throw ve;Pe(1,0)}}function E_(o,l,h,p,x,w){var L=se();try{return Ie(o)(l,h,p,x,w)}catch(U){if(ie(L),!(U instanceof B))throw U;Pe(1,0)}}function T_(o,l,h,p,x,w,L,U){var H=se();try{Ie(o)(l,h,p,x,w,L,U)}catch(ne){if(ie(H),!(ne instanceof B))throw ne;Pe(1,0)}}function A_(o,l,h,p){var x=se();try{return Ie(o)(l,h,p)}catch(w){if(ie(x),!(w instanceof B))throw w;Pe(1,0)}}function R_(o,l,h,p,x,w,L,U,H,ne,oe){var me=se();try{Ie(o)(l,h,p,x,w,L,U,H,ne,oe)}catch(ve){if(ie(me),!(ve instanceof B))throw ve;Pe(1,0)}}function C_(o,l,h){var p=se();try{Ie(o)(l,h)}catch(x){if(ie(p),!(x instanceof B))throw x;Pe(1,0)}}function P_(o,l,h){var p=se();try{return Ie(o)(l,h)}catch(x){if(ie(p),!(x instanceof B))throw x;return Pe(1,0),0n}}function I_(o,l,h,p,x,w,L,U,H,ne,oe,me,ve,xe,Ee){var it=se();try{Ie(o)(l,h,p,x,w,L,U,H,ne,oe,me,ve,xe,Ee)}catch(bt){if(ie(it),!(bt instanceof B))throw bt;Pe(1,0)}}function L_(o,l,h,p,x,w,L,U,H,ne,oe,me,ve){var xe=se();try{Ie(o)(l,h,p,x,w,L,U,H,ne,oe,me,ve)}catch(Ee){if(ie(xe),!(Ee instanceof B))throw Ee;Pe(1,0)}}function D_(o,l,h,p,x,w,L,U,H,ne,oe,me,ve,xe){var Ee=se();try{Ie(o)(l,h,p,x,w,L,U,H,ne,oe,me,ve,xe)}catch(it){if(ie(Ee),!(it instanceof B))throw it;Pe(1,0)}}function F_(o,l,h,p,x,w,L,U,H,ne,oe,me,ve,xe,Ee,it,bt,St,Wt){var Ft=se();try{Ie(o)(l,h,p,x,w,L,U,H,ne,oe,me,ve,xe,Ee,it,bt,St,Wt)}catch(pn){if(ie(Ft),!(pn instanceof B))throw pn;Pe(1,0)}}function N_(o,l){var h=se();try{return Ie(o)(l)}catch(p){if(ie(h),!(p instanceof B))throw p;return Pe(1,0),0n}}function U_(o,l,h,p,x,w,L,U,H,ne){var oe=se();try{return Ie(o)(l,h,p,x,w,L,U,H,ne)}catch(me){if(ie(oe),!(me instanceof B))throw me;Pe(1,0)}}function O_(o,l,h){var p=se();try{return Ie(o)(l,h)}catch(x){if(ie(p),!(x instanceof B))throw x;Pe(1,0)}}function B_(o,l,h,p,x,w,L){var U=se();try{Ie(o)(l,h,p,x,w,L)}catch(H){if(ie(U),!(H instanceof B))throw H;Pe(1,0)}}function k_(o,l,h,p,x,w,L){var U=se();try{Ie(o)(l,h,p,x,w,L)}catch(H){if(ie(U),!(H instanceof B))throw H;Pe(1,0)}}function z_(o,l,h){var p=se();try{return Ie(o)(l,h)}catch(x){if(ie(p),!(x instanceof B))throw x;Pe(1,0)}}function H_(o,l,h){var p=se();try{Ie(o)(l,h)}catch(x){if(ie(p),!(x instanceof B))throw x;Pe(1,0)}}function G_(o,l,h,p){var x=se();try{Ie(o)(l,h,p)}catch(w){if(ie(x),!(w instanceof B))throw w;Pe(1,0)}}function V_(o){var l=se();try{return Ie(o)()}catch(h){if(ie(l),!(h instanceof B))throw h;return Pe(1,0),0n}}function W_(o,l,h,p,x,w){var L=se();try{Ie(o)(l,h,p,x,w)}catch(U){if(ie(L),!(U instanceof B))throw U;Pe(1,0)}}function X_(o,l,h,p,x,w,L,U,H,ne,oe,me,ve){var xe=se();try{return Ie(o)(l,h,p,x,w,L,U,H,ne,oe,me,ve)}catch(Ee){if(ie(xe),!(Ee instanceof B))throw Ee;Pe(1,0)}}function $_(o,l,h,p){var x=se();try{return Ie(o)(l,h,p)}catch(w){if(ie(x),!(w instanceof B))throw w;Pe(1,0)}}function q_(o,l,h,p,x,w,L,U,H,ne,oe,me){var ve=se();try{return Ie(o)(l,h,p,x,w,L,U,H,ne,oe,me)}catch(xe){if(ie(ve),!(xe instanceof B))throw xe;Pe(1,0)}}function Y_(o,l,h,p,x,w,L,U,H,ne,oe,me,ve,xe,Ee,it){var bt=se();try{Ie(o)(l,h,p,x,w,L,U,H,ne,oe,me,ve,xe,Ee,it)}catch(St){if(ie(bt),!(St instanceof B))throw St;Pe(1,0)}}var ud;function Z_(){nd(),N()}function Bc(){if(pt>0){wt=Bc;return}if(Z_(),dt(),pt>0){wt=Bc;return}function o(){b(!ud),ud=!0,t.calledRun=!0,!A&&(et(),fe?.(t),t.onRuntimeInitialized?.(),Y("onRuntimeInitialized"),b(!t._main,'compiled without a main, but one is present. if you added it from JS, use Module["onRuntimeInitialized"]'),Mt())}t.setStatus?(t.setStatus("Running..."),setTimeout(()=>{setTimeout(()=>t.setStatus(""),1),o()},1)):o(),z()}function J_(){var o=P,l=T,h=!1;P=T=p=>{h=!0};try{Nc(0),["stdout","stderr"].forEach(p=>{var x=I.analyzePath("/dev/"+p);if(x){var w=x.object,L=w.rdev,U=he.ttys[L];U?.output?.length&&(h=!0)}})}catch{}P=o,T=l,h&&ze("stdio streams had content in them that was not flushed. you should set EXIT_RUNTIME to 1 (see the Emscripten FAQ), or make sure to emit a newline when you printf etc.")}function K_(){if(t.preInit)for(typeof t.preInit=="function"&&(t.preInit=[t.preInit]);t.preInit.length>0;)t.preInit.shift()();Y("preInit")}K_(),Bc(),qe?e=t:e=new Promise((o,l)=>{fe=o,Re=l});for(let o of Object.keys(t))o in i||Object.defineProperty(i,o,{configurable:!0,get(){Te(`Access to module property ('${o}') is no longer possible via the module constructor argument; Instead, use the result of the module constructor.`)}});return e}),dd=j_;var Q_=[1,0,0,0],zc=[1,0,0],kc=[0,1,0],fd=[0,0,1],Ur=(i,e,t,n,r,s,a)=>({p:i,q:Q_,axis:e,min:t,max:n,easy:r,pull:s,mass:a}),da={p:[.2,0,0],z:zc,x:fd},Kt={body:{half:[.5,.38],low:.06,high:.8,mass:250},lift:{p:[.12,0,.95],rise:1.7,mass:30},chain:[Ur([0,0,0],fd,-6.2,6.2,0,0,9),Ur([0,0,.05],kc,-2,2.2,-.5,3e-4,8),Ur([0,0,.62],kc,-.2,2.9,1.9,3e-4,6),Ur([.3,0,0],zc,-3,3,0,.003,4),Ur([.28,0,0],kc,-2.3,2.3,0,0,3),Ur([.06,0,0],zc,-6.2,6.2,0,4e-4,3)],tips:{stud:da,board:da,screw:da,finish:da},slots:{board:{p:[-.42,0,.95],yaw:Math.PI,pitch:-.1},stud:{p:[.1,.36,.86],yaw:0,pitch:-Math.PI/2}},fold:{r:.42,z:.3,pitch:-.5},stand:{out:.95,ahead:.12},far:1.35};var Bs=(i,e)=>{let[t,n,r,s]=i,a=2*(r*e[2]-s*e[1]),c=2*(s*e[0]-n*e[2]),u=2*(n*e[1]-r*e[0]);return[e[0]+t*a+r*u-s*c,e[1]+t*c+s*a-n*u,e[2]+t*u+n*c-r*a]},pd=(i,e)=>[i[0]*e[0]-i[1]*e[1]-i[2]*e[2]-i[3]*e[3],i[0]*e[1]+i[1]*e[0]+i[2]*e[3]-i[3]*e[2],i[0]*e[2]-i[1]*e[3]+i[2]*e[0]+i[3]*e[1],i[0]*e[3]+i[1]*e[2]-i[2]*e[1]+i[3]*e[0]],Or=(i,e)=>[i[1]*e[2]-i[2]*e[1],i[2]*e[0]-i[0]*e[2],i[0]*e[1]-i[1]*e[0]],md=(i,e)=>[i[0]+e[0],i[1]+e[1],i[2]+e[2]],gd=(i,e,t)=>Math.min(t,Math.max(e,i));function Hc(i,e,t){let n=[0,0,0],r=[1,0,0,0],s=[],a=[];return i.forEach((c,u)=>{n=md(n,Bs(r,c.p)),r=pd(r,c.q),s.push(n),a.push(Bs(r,c.axis));let d=Math.sin(t[u]/2);r=pd(r,[Math.cos(t[u]/2),c.axis[0]*d,c.axis[1]*d,c.axis[2]*d])}),{at:s,axis:a,p:md(n,Bs(r,e.p)),z:Bs(r,e.z),x:Bs(r,e.x)}}function _d(i,e,t,n,r,s,a=4){let c=i.length,u=Or(r,s),d=Array.from({length:c},()=>new Float64Array(c+1)),f=.3,_=0;for(let m=0;m<a;m++){let g=Hc(i,e,t),M=[n[0]-g.p[0],n[1]-g.p[1],n[2]-g.p[2]];_=Math.hypot(...M);let C=Math.min(1,.12/(_||1)),v=Or(g.x,s),S=Or(Or(g.z,g.x),u),E=Or(g.z,r),P=[...M.map(A=>A*C),...v.map((A,y)=>(A+S[y]+E[y])*.5*f)],T=g.at.map((A,y)=>{let b=g.axis[y];return[...Or(b,[g.p[0]-A[0],g.p[1]-A[1],g.p[2]-A[2]]),b[0]*f,b[1]*f,b[2]*f]});for(let A=0;A<c;A++){for(let y=0;y<c;y++){let b=0;for(let k=0;k<6;k++)b+=T[A][k]*T[y][k];d[A][y]=b}d[A][A]+=4e-4+i[A].pull,d[A][c]=i[A].pull*(i[A].easy-t[A]);for(let y=0;y<6;y++)d[A][c]+=T[A][y]*P[y]}for(let A=0;A<c;A++)for(let y=A+1;y<c;y++){let b=d[y][A]/d[A][A];for(let k=A;k<=c;k++)d[y][k]-=b*d[A][k]}let D=new Float64Array(c);for(let A=c-1;A>=0;A--){let y=d[A][c];for(let b=A+1;b<c;b++)y-=d[A][b]*D[b];D[A]=y/d[A][A]}for(let A=0;A<c;A++)t[A]=gd(t[A]+gd(D[A],-.25,.25),i[A].min,i[A].max)}return _}var pa=.005,ev=.85,tv=6,fa=(i,e,t)=>Math.min(t,Math.max(e,i)),Gc=i=>Math.atan2(Math.sin(i),Math.cos(i));function nv(i){let e=_=>`${Math.cos(_/2)} 0 0 ${Math.sin(_/2)}`,{body:t,lift:n,chain:r}=Kt,[s,a]=t.half,c=r.length,u=i.map((_,m)=>`<body name="prop${m}" pos="${_.x} ${_.y} ${_.z+.002}" quat="${e(_.yaw)}"><freejoint/><geom type="${_.kind==="bucket"?"cylinder":"box"}" size="${_.size.join(" ")}" mass="${_.mass}" contype="2" conaffinity="7" friction="0.45 0.01 0.001" condim="4" solref="0.012 1"/></body>`).join(""),d=[[1,1],[1,-1],[-1,1],[-1,-1]].map(([_,m])=>`<body pos="${_*s*.8} ${m*a*.75} 0.05"><joint type="slide" axis="0 0 1" stiffness="42000" damping="2600" range="-0.05 0.05" springref="-0.018"/><geom type="sphere" size="0.05" mass="2" contype="0" conaffinity="1" condim="1" priority="2"/></body>`).join(""),f=r.reduceRight((_,m,g)=>{let M=r[g+1]?.p??Kt.tips.stud.p,C=M.map(P=>P/2),v=Math.max(.12,Math.hypot(...M)),S=m.mass,E=S*(v*v/12+.004);return`<body name="link${g+1}" gravcomp="1" pos="${m.p.join(" ")}" quat="${m.q.join(" ")}"><inertial mass="${S}" pos="${C.join(" ")}" diaginertia="${E} ${E} ${E}"/><joint name="joint${g+1}" axis="${m.axis.join(" ")}" armature="0.4" damping="3"/>${_}</body>`},`<body name="hand"><geom type="sphere" size="0.07" pos="${Kt.tips.stud.p.map(_=>_*.7).join(" ")}" mass="1" contype="4" conaffinity="0"/></body><body name="load" gravcomp="0"><geom name="load" type="sphere" size="0.05" pos="${Kt.tips.board.p.join(" ")}" mass="0.05" contype="0" conaffinity="0"/></body>`);return`<mujoco><compiler angle="radian" autolimits="true"/><option timestep="${pa}" integrator="implicitfast" iterations="30" ls_iterations="20"><flag sleep="enable"/></option><worldbody>
    <geom name="floor" type="plane" size="0 0 .01" contype="1" conaffinity="0" friction="0.7"/>
    <body name="base"><freejoint/><geom name="body" type="box" size="${s} ${a} ${(t.high-t.low)/2}" pos="0 0 ${(t.high+t.low)/2}" mass="${t.mass}" contype="2" conaffinity="3" friction="0.3"/>${d}
      <body name="deck" pos="${n.p.join(" ")}"><joint name="lift" type="slide" axis="0 0 1" range="-0.02 ${n.rise}" armature="4"/><geom type="sphere" size="0.15" mass="${n.mass}" contype="0" conaffinity="0"/>${f}</body></body>
    ${u}</worldbody><actuator><position joint="lift" kp="45000" kv="4200" forcerange="-7000 7000"/>
    ${r.map((_,m)=>{let g=[9e3,9e3,7e3,4e3,4e3,2e3,2e3][m];return`<position joint="joint${m+1}" kp="${g}" kv="${g*.06}"/>`}).join("")}</actuator></mujoco>`}var iv=.06;function vd(i,e){let t=i.MjModel.from_xml_string(nv(e)),n=new i.MjData(t),r=Kt.chain.length,s=(N,z)=>{let B=t[N](z),V=B.id;return B.delete(),V},a=N=>s("body",N),c=a("base"),u=a("deck"),d=a("load"),f=s("geom","body"),_=t.jnt("joint1"),m=t.jnt_qposadr[_.id];_.delete();let g=t.jnt("lift"),M=t.jnt_qposadr[g.id];g.delete();let C=Float64Array.from(Kt.chain,N=>N.easy),v=Float64Array.from(C),S=Kt.body.mass+Kt.lift.mass+Kt.chain.reduce((N,z)=>N+z.mass,0)+9,E={x:0,y:0,heading:0,vx:0,vy:0},P={x:0,y:0,heading:0,lift:0,speed:0,off:0},T=0,D=0;function A(){let N=n.qpos,z=n.qvel;P.x=N[0],P.y=N[1],P.speed=Math.hypot(z[0],z[1]),P.lift=N[M],P.heading=Math.atan2(2*(N[3]*N[6]+N[4]*N[5]),1-2*(N[5]**2+N[6]**2))}function y(){let N=n.xfrc_applied,z=c*6,B=n.qpos,V=n.qvel,G=Math.hypot(E.vx,E.vy),X=G>tv;if(t.geom_contype[f]=t.geom_conaffinity[f]=X?0:2,X||Math.hypot(E.x-B[0],E.y-B[1])>2.5){B[0]=E.x,B[1]=E.y,B[3]=Math.cos(E.heading/2),B[4]=B[5]=0,B[6]=Math.sin(E.heading/2),V[0]=E.vx,V[1]=E.vy,V[3]=V[4]=V[5]=0,N.fill(0,z,z+6);return}let Y=ev*S*9.81,W=(fe,Re,He)=>E[Re]+fa((E[fe]-B[fe==="x"?0:1])*7,-1.2,1.2)-He,te=S*16*W("x","vx",V[0]),re=S*16*W("y","vy",V[1]),Z=Math.hypot(te,re)/Y;Z>1&&(te/=Z,re/=Z);let de=n.xipos,ye=de[c*3+2],We=fa(Gc(E.heading-P.heading)*6,-3,3)-V[5];N[z]=te,N[z+1]=re,N[z+2]=0,N[z+3]=ye*re,N[z+4]=-ye*te,N[z+5]=fa(S*.35*16*We,-900,900)}let b={model:t,data:n,state:P,lead:E,firstProp:e.length?a("prop0"):-1,ids:{base:c,deck:u,first:a("link1"),last:a(`link${r}`)},aim:{tip:Kt.tips.stud,p:[.4,0,.3],z:[1,0,0],x:[0,0,1],lift:0},before:()=>{},place(N,z,B){i.mj_resetData(t,n),n.qpos.set([N,z,0,Math.cos(B/2),0,0,Math.sin(B/2)]),Object.assign(E,{x:N,y:z,heading:B,vx:0,vy:0});for(let V=0;V<r;V++)n.qpos[m+V]=C[V],n.ctrl[1+V]=C[V];i.mj_forward(t,n),A()},step(N){for(D=Math.min(D+N,.05);D>=pa;){if(D-=pa,T++%2===0){let z=2*pa,{tip:B,p:V,z:G,x:X}=b.aim;b.before(z),y(),P.off=_d(Kt.chain,B,C,V,G,X);for(let Y=0;Y<r;Y++)n.ctrl[1+Y]=C[Y]+fa((C[Y]-v[Y])/z,-6,6)*iv,v[Y]=C[Y];n.ctrl[0]=b.aim.lift}i.mj_step(t,n),A()}},carry(N){t.body_mass[d]={stud:2.4,board:11}[N]??.05},onDeck(N,z){let B=n.xpos,V=n.xmat,G=u*3,X=u*9,Y=[N[0]-B[G],N[1]-B[G+1],N[2]-B[G+2]],W=te=>[0,1,2].map(re=>V[X+re]*te[0]+V[X+3+re]*te[1]+V[X+6+re]*te[2]);return{p:W(Y),d:W(z)}},fromBase(N,z){let B=n.xpos,V=n.xmat,G=c*3,X=c*9,Y=W=>[0,3,6].map(te=>V[X+te]*W[0]+V[X+te+1]*W[1]+V[X+te+2]*W[2]);return{p:Y(N).map((W,te)=>W+B[G+te]),d:Y(z)}},point(N,z=[0,0,0]){let B=n.xpos,V=n.xmat,G=N*3,X=N*9;return[0,1,2].map(Y=>B[G+Y]+V[X+Y*3]*z[0]+V[X+Y*3+1]*z[1]+V[X+Y*3+2]*z[2])}},k=Hc(Kt.chain,Kt.tips.stud,C);return Object.assign(b.aim,{p:k.p,z:k.z,x:k.x}),b}var nf=0,Au=1,rf=2;var wr=1,sf=2,gs=3,tr=0,gn=1,cn=2,Er=0,_s=1,Ru=2,Cu=3,Pu=4,of=5;var Tr=100,af=101,lf=102,cf=103,uf=104,hf=200,df=201,ff=202,pf=203,Iu=204,Lu=205,mf=206,gf=207,_f=208,vf=209,xf=210,yf=211,Mf=212,Sf=213,bf=214,Xa=0,$a=1,qa=2,Qr=3,Ya=4,Za=5,Ja=6,Ka=7,wl=0,wf=1,Ef=2,yi=0,Du=1,Fu=2,Nu=3,Po=4,Uu=5,Ou=6,Bu=7;var ku=300,Oi=301,nr=302,Io=303,Lo=304,ja=1e3,ui=1001,Qa=1002,en=1003,El=1004;var zu=1005;var wn=1006,Tf=1007;var Ar=1008;var Cn=1009,Hu=1010,Gu=1011,vs=1012,Tl=1013,Kn=1014,Rn=1015,jn=1016,Al=1017,Rl=1018,Rr=1020,Vu=35902,Wu=35899,Xu=1021,$u=1022,Qn=1023,fi=1026,Mi=1027,Cl=1028,Pl=1029,ir=1030,Il=1031;var Ll=1033,Do=33776,Fo=33777,No=33778,Uo=33779,Dl=35840,Fl=35841,Nl=35842,Ul=35843,Ol=36196,Bl=37492,kl=37496,zl=37488,Hl=37489,Oo=37490,Gl=37491,Vl=37808,Wl=37809,Xl=37810,$l=37811,ql=37812,Yl=37813,Zl=37814,Jl=37815,Kl=37816,jl=37817,Ql=37818,ec=37819,tc=37820,nc=37821,ic=36492,rc=36494,sc=36495,oc=36283,ac=36284,Bo=36285,lc=36286;var Js=2300,el=2301,Va=2302,pu=2303,mu=2400,gu=2401,_u=2402;var Af=3200;var ko=0,Rf=1,Bi="",Dn="srgb",Ks="srgb-linear",js="linear",Gt="srgb";var Wa=7680;var Cf=519,Pf=512,If=513,Lf=514,qu=515,Df=516,Ff=517,Yu=518,Zu=519,Nf=35044;var Ju="300 es",Hn=2e3,es=2001;function rv(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var sv={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(sv.Float16Array=Float16Array);function ov(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Qs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Uf(){let i=Qs("canvas");return i.style.display="block",i}var xd={},ts=null;function Ku(...i){let e="THREE."+i.shift();ts?ts("log",e,...i):console.log(e,...i)}function Of(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ht(...i){i=Of(i);let e="THREE."+i.shift();if(ts)ts("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function ut(...i){i=Of(i);let e="THREE."+i.shift();if(ts)ts("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function hi(...i){let e=i.join(" ");e in xd||(xd[e]=!0,ht(...i))}function Bf(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var kf={[Xa]:Xa,[qa]:Ja,[Ya]:Ya,[Qr]:Za,[$a]:$a,[Ja]:qa,[Ka]:Ka,[Za]:Qr},pi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},_n=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],yd=1234567,$s=Math.PI/180,ns=180/Math.PI;function Cr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(_n[i&255]+_n[i>>8&255]+_n[i>>16&255]+_n[i>>24&255]+"-"+_n[e&255]+_n[e>>8&255]+"-"+_n[e>>16&15|64]+_n[e>>24&255]+"-"+_n[t&63|128]+_n[t>>8&255]+"-"+_n[t>>16&255]+_n[t>>24&255]+_n[n&255]+_n[n>>8&255]+_n[n>>16&255]+_n[n>>24&255]).toLowerCase()}function Tt(i,e,t){return Math.max(e,Math.min(t,i))}function ju(i,e){return(i%e+e)%e}function av(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function lv(i,e,t){return i!==e?(t-i)/(e-i):0}function qs(i,e,t){return(1-t)*i+t*e}function cv(i,e,t,n){return qs(i,e,1-Math.exp(-t*n))}function uv(i,e=1){return e-Math.abs(ju(i,e*2)-e)}function hv(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function dv(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function fv(i,e){return i+Math.floor(Math.random()*(e-i+1))}function pv(i,e){return i+Math.random()*(e-i)}function mv(i){return i*(.5-Math.random())}function gv(i){i!==void 0&&(yd=i);let e=yd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function _v(i){return i*$s}function vv(i){return i*ns}function xv(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function yv(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function zo(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Mv(i,e,t,n,r){let s=Math.cos,a=Math.sin,c=s(t/2),u=a(t/2),d=s((e+n)/2),f=a((e+n)/2),_=s((e-n)/2),m=a((e-n)/2),g=s((n-e)/2),M=a((n-e)/2);switch(r){case"XYX":i.set(c*f,u*_,u*m,c*d);break;case"YZY":i.set(u*m,c*f,u*_,c*d);break;case"ZXZ":i.set(u*_,u*m,c*f,c*d);break;case"XZX":i.set(c*f,u*M,u*g,c*d);break;case"YXY":i.set(u*g,c*f,u*M,c*d);break;case"ZYZ":i.set(u*M,u*g,c*f,c*d);break;default:ht("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Qu(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function zf(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Qu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Hf(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Qu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var rr={DEG2RAD:$s,RAD2DEG:ns,generateUUID:Cr,clamp:Tt,euclideanModulo:ju,mapLinear:av,inverseLerp:lv,lerp:qs,damp:cv,pingpong:uv,smoothstep:hv,smootherstep:dv,randInt:fv,randFloat:pv,randFloatSpread:mv,seededRandom:gv,degToRad:_v,radToDeg:vv,isPowerOfTwo:xv,ceilPowerOfTwo:yv,floorPowerOfTwo:zo,setQuaternionFromProperEuler:Mv,normalize:Hf,denormalize:zf},Ce=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Tt(this.x,e.x,t.x),this.y=Tt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Tt(this.x,e,t),this.y=Tt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Tt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*r+e.x,this.y=s*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},En=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,a,c){let u=n[r+0],d=n[r+1],f=n[r+2],_=n[r+3],m=s[a+0],g=s[a+1],M=s[a+2],C=s[a+3];if(_!==C||u!==m||d!==g||f!==M){let v=u*m+d*g+f*M+_*C;v<0&&(m=-m,g=-g,M=-M,C=-C,v=-v);let S=1-c;if(v<.9995){let E=Math.acos(v),P=Math.sin(E);S=Math.sin(S*E)/P,c=Math.sin(c*E)/P,u=u*S+m*c,d=d*S+g*c,f=f*S+M*c,_=_*S+C*c}else{u=u*S+m*c,d=d*S+g*c,f=f*S+M*c,_=_*S+C*c;let E=1/Math.sqrt(u*u+d*d+f*f+_*_);u*=E,d*=E,f*=E,_*=E}}e[t]=u,e[t+1]=d,e[t+2]=f,e[t+3]=_}static multiplyQuaternionsFlat(e,t,n,r,s,a){let c=n[r],u=n[r+1],d=n[r+2],f=n[r+3],_=s[a],m=s[a+1],g=s[a+2],M=s[a+3];return e[t]=c*M+f*_+u*g-d*m,e[t+1]=u*M+f*m+d*_-c*g,e[t+2]=d*M+f*g+c*m-u*_,e[t+3]=f*M-c*_-u*m-d*g,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,a=e._order,c=Math.cos,u=Math.sin,d=c(n/2),f=c(r/2),_=c(s/2),m=u(n/2),g=u(r/2),M=u(s/2);switch(a){case"XYZ":this._x=m*f*_+d*g*M,this._y=d*g*_-m*f*M,this._z=d*f*M+m*g*_,this._w=d*f*_-m*g*M;break;case"YXZ":this._x=m*f*_+d*g*M,this._y=d*g*_-m*f*M,this._z=d*f*M-m*g*_,this._w=d*f*_+m*g*M;break;case"ZXY":this._x=m*f*_-d*g*M,this._y=d*g*_+m*f*M,this._z=d*f*M+m*g*_,this._w=d*f*_-m*g*M;break;case"ZYX":this._x=m*f*_-d*g*M,this._y=d*g*_+m*f*M,this._z=d*f*M-m*g*_,this._w=d*f*_+m*g*M;break;case"YZX":this._x=m*f*_+d*g*M,this._y=d*g*_+m*f*M,this._z=d*f*M-m*g*_,this._w=d*f*_-m*g*M;break;case"XZY":this._x=m*f*_-d*g*M,this._y=d*g*_-m*f*M,this._z=d*f*M+m*g*_,this._w=d*f*_+m*g*M;break;default:ht("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],a=t[1],c=t[5],u=t[9],d=t[2],f=t[6],_=t[10],m=n+c+_;if(m>0){let g=.5/Math.sqrt(m+1);this._w=.25/g,this._x=(f-u)*g,this._y=(s-d)*g,this._z=(a-r)*g}else if(n>c&&n>_){let g=2*Math.sqrt(1+n-c-_);this._w=(f-u)/g,this._x=.25*g,this._y=(r+a)/g,this._z=(s+d)/g}else if(c>_){let g=2*Math.sqrt(1+c-n-_);this._w=(s-d)/g,this._x=(r+a)/g,this._y=.25*g,this._z=(u+f)/g}else{let g=2*Math.sqrt(1+_-n-c);this._w=(a-r)/g,this._x=(s+d)/g,this._y=(u+f)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Tt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,a=e._w,c=t._x,u=t._y,d=t._z,f=t._w;return this._x=n*f+a*c+r*d-s*u,this._y=r*f+a*u+s*c-n*d,this._z=s*f+a*d+n*u-r*c,this._w=a*f-n*c-r*u-s*d,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,s=e._z,a=e._w,c=this.dot(e);c<0&&(n=-n,r=-r,s=-s,a=-a,c=-c);let u=1-t;if(c<.9995){let d=Math.acos(c),f=Math.sin(d);u=Math.sin(u*d)/f,t=Math.sin(t*d)/f,this._x=this._x*u+n*t,this._y=this._y*u+r*t,this._z=this._z*u+s*t,this._w=this._w*u+a*t,this._onChangeCallback()}else this._x=this._x*u+n*t,this._y=this._y*u+r*t,this._z=this._z*u+s*t,this._w=this._w*u+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},J=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Md.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Md.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,a=e.y,c=e.z,u=e.w,d=2*(a*r-c*n),f=2*(c*t-s*r),_=2*(s*n-a*t);return this.x=t+u*d+a*_-c*f,this.y=n+u*f+c*d-s*_,this.z=r+u*_+s*f-a*d,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Tt(this.x,e.x,t.x),this.y=Tt(this.y,e.y,t.y),this.z=Tt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Tt(this.x,e,t),this.y=Tt(this.y,e,t),this.z=Tt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,a=t.x,c=t.y,u=t.z;return this.x=r*u-s*c,this.y=s*a-n*u,this.z=n*c-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Vc.copy(this).projectOnVector(e),this.sub(Vc)}reflect(e){return this.sub(Vc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Tt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Vc=new J,Md=new En,mt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,s,a,c,u,d){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,c,u,d)}set(e,t,n,r,s,a,c,u,d){let f=this.elements;return f[0]=e,f[1]=r,f[2]=c,f[3]=t,f[4]=s,f[5]=u,f[6]=n,f[7]=a,f[8]=d,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],c=n[3],u=n[6],d=n[1],f=n[4],_=n[7],m=n[2],g=n[5],M=n[8],C=r[0],v=r[3],S=r[6],E=r[1],P=r[4],T=r[7],D=r[2],A=r[5],y=r[8];return s[0]=a*C+c*E+u*D,s[3]=a*v+c*P+u*A,s[6]=a*S+c*T+u*y,s[1]=d*C+f*E+_*D,s[4]=d*v+f*P+_*A,s[7]=d*S+f*T+_*y,s[2]=m*C+g*E+M*D,s[5]=m*v+g*P+M*A,s[8]=m*S+g*T+M*y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],c=e[5],u=e[6],d=e[7],f=e[8];return t*a*f-t*c*d-n*s*f+n*c*u+r*s*d-r*a*u}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],c=e[5],u=e[6],d=e[7],f=e[8],_=f*a-c*d,m=c*u-f*s,g=d*s-a*u,M=t*_+n*m+r*g;if(M===0)return this.set(0,0,0,0,0,0,0,0,0);let C=1/M;return e[0]=_*C,e[1]=(r*d-f*n)*C,e[2]=(c*n-r*a)*C,e[3]=m*C,e[4]=(f*t-r*u)*C,e[5]=(r*s-c*t)*C,e[6]=g*C,e[7]=(n*u-d*t)*C,e[8]=(a*t-n*s)*C,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,a,c){let u=Math.cos(s),d=Math.sin(s);return this.set(n*u,n*d,-n*(u*a+d*c)+a+e,-r*d,r*u,-r*(-d*a+u*c)+c+t,0,0,1),this}scale(e,t){return hi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Wc.makeScale(e,t)),this}rotate(e){return hi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Wc.makeRotation(-e)),this}translate(e,t){return hi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Wc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Wc=new mt,Sd=new mt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),bd=new mt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Sv(){let i={enabled:!0,workingColorSpace:Ks,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===Gt&&(r.r=Di(r.r),r.g=Di(r.g),r.b=Di(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Gt&&(r.r=jr(r.r),r.g=jr(r.g),r.b=jr(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Bi?js:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ks]:{primaries:e,whitePoint:n,transfer:js,toXYZ:Sd,fromXYZ:bd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Dn},outputColorSpaceConfig:{drawingBufferColorSpace:Dn}},[Dn]:{primaries:e,whitePoint:n,transfer:Gt,toXYZ:Sd,fromXYZ:bd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Dn}}}),i}var Lt=Sv();function Di(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function jr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Br,tl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Br===void 0&&(Br=Qs("canvas")),Br.width=e.width,Br.height=e.height;let r=Br.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=Br}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Qs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Di(s[a]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Di(t[n]/255)*255):t[n]=Di(t[n]);return{data:t,width:e.width,height:e.height}}else return ht("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},bv=0,is=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:bv++}),this.uuid=Cr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,c=r.length;a<c;a++)r[a].isDataTexture?s.push(Xc(r[a].image)):s.push(Xc(r[a]))}else s=Xc(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function Xc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?tl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ht("Texture: Unable to serialize Texture."),{})}var wv=0,$c=new J,Tn=class i extends pi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ui,r=ui,s=wn,a=Ar,c=Qn,u=Cn,d=i.DEFAULT_ANISOTROPY,f=Bi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:wv++}),this.uuid=Cr(),this.name="",this.source=new is(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=d,this.format=c,this.internalFormat=null,this.type=u,this.offset=new Ce(0,0),this.repeat=new Ce(1,1),this.center=new Ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new mt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize($c).x}get height(){return this.source.getSize($c).y}get depth(){return this.source.getSize($c).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){ht(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){ht(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ku)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ja:e.x=e.x-Math.floor(e.x);break;case ui:e.x=e.x<0?0:1;break;case Qa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ja:e.y=e.y-Math.floor(e.y);break;case ui:e.y=e.y<0?0:1;break;case Qa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Tn.DEFAULT_IMAGE=null;Tn.DEFAULT_MAPPING=ku;Tn.DEFAULT_ANISOTROPY=1;var $t=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Tt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,u=e.elements,d=u[0],f=u[4],_=u[8],m=u[1],g=u[5],M=u[9],C=u[2],v=u[6],S=u[10];if(Math.abs(f-m)<.01&&Math.abs(_-C)<.01&&Math.abs(M-v)<.01){if(Math.abs(f+m)<.1&&Math.abs(_+C)<.1&&Math.abs(M+v)<.1&&Math.abs(d+g+S-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let P=(d+1)/2,T=(g+1)/2,D=(S+1)/2,A=(f+m)/4,y=(_+C)/4,b=(M+v)/4;return P>T&&P>D?P<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(P),r=A/n,s=y/n):T>D?T<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(T),n=A/r,s=b/r):D<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(D),n=y/s,r=b/s),this.set(n,r,s,t),this}let E=Math.sqrt((v-M)*(v-M)+(_-C)*(_-C)+(m-f)*(m-f));return Math.abs(E)<.001&&(E=1),this.x=(v-M)/E,this.y=(_-C)/E,this.z=(m-f)/E,this.w=Math.acos((d+g+S-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Tt(this.x,e.x,t.x),this.y=Tt(this.y,e.y,t.y),this.z=Tt(this.z,e.z,t.z),this.w=Tt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Tt(this.x,e,t),this.y=Tt(this.y,e,t),this.z=Tt(this.z,e,t),this.w=Tt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},nl=class extends pi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:wn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new $t(0,0,e,t),this.scissorTest=!1,this.viewport=new $t(0,0,e,t),this.textures=[];let r=n.count;for(let s=0;s<r;s++)this.textures[s]=new Tn({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:wn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,a=this.textures.length;s<a;s++){let c=this.textures[s],u=c.images?c.images[0]:c.image;u.width=e,u.height=t,u.depth=n,c.isData3DTexture!==!0&&(c.isArrayTexture=u.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new is(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Nn=class extends nl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},eo=class extends Tn{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=en,this.minFilter=en,this.wrapR=ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var il=class extends Tn{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=en,this.minFilter=en,this.wrapR=ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var rt=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,s,a,c,u,d,f,_,m,g,M,C,v){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,c,u,d,f,_,m,g,M,C,v)}set(e,t,n,r,s,a,c,u,d,f,_,m,g,M,C,v){let S=this.elements;return S[0]=e,S[4]=t,S[8]=n,S[12]=r,S[1]=s,S[5]=a,S[9]=c,S[13]=u,S[2]=d,S[6]=f,S[10]=_,S[14]=m,S[3]=g,S[7]=M,S[11]=C,S[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/kr.setFromMatrixColumn(e,0).length(),s=1/kr.setFromMatrixColumn(e,1).length(),a=1/kr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,a=Math.cos(n),c=Math.sin(n),u=Math.cos(r),d=Math.sin(r),f=Math.cos(s),_=Math.sin(s);if(e.order==="XYZ"){let m=a*f,g=a*_,M=c*f,C=c*_;t[0]=u*f,t[4]=-u*_,t[8]=d,t[1]=g+M*d,t[5]=m-C*d,t[9]=-c*u,t[2]=C-m*d,t[6]=M+g*d,t[10]=a*u}else if(e.order==="YXZ"){let m=u*f,g=u*_,M=d*f,C=d*_;t[0]=m+C*c,t[4]=M*c-g,t[8]=a*d,t[1]=a*_,t[5]=a*f,t[9]=-c,t[2]=g*c-M,t[6]=C+m*c,t[10]=a*u}else if(e.order==="ZXY"){let m=u*f,g=u*_,M=d*f,C=d*_;t[0]=m-C*c,t[4]=-a*_,t[8]=M+g*c,t[1]=g+M*c,t[5]=a*f,t[9]=C-m*c,t[2]=-a*d,t[6]=c,t[10]=a*u}else if(e.order==="ZYX"){let m=a*f,g=a*_,M=c*f,C=c*_;t[0]=u*f,t[4]=M*d-g,t[8]=m*d+C,t[1]=u*_,t[5]=C*d+m,t[9]=g*d-M,t[2]=-d,t[6]=c*u,t[10]=a*u}else if(e.order==="YZX"){let m=a*u,g=a*d,M=c*u,C=c*d;t[0]=u*f,t[4]=C-m*_,t[8]=M*_+g,t[1]=_,t[5]=a*f,t[9]=-c*f,t[2]=-d*f,t[6]=g*_+M,t[10]=m-C*_}else if(e.order==="XZY"){let m=a*u,g=a*d,M=c*u,C=c*d;t[0]=u*f,t[4]=-_,t[8]=d*f,t[1]=m*_+C,t[5]=a*f,t[9]=g*_-M,t[2]=M*_-g,t[6]=c*f,t[10]=C*_+m}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ev,e,Tv)}lookAt(e,t,n){let r=this.elements;return In.subVectors(e,t),In.lengthSq()===0&&(In.z=1),In.normalize(),Xi.crossVectors(n,In),Xi.lengthSq()===0&&(Math.abs(n.z)===1?In.x+=1e-4:In.z+=1e-4,In.normalize(),Xi.crossVectors(n,In)),Xi.normalize(),ma.crossVectors(In,Xi),r[0]=Xi.x,r[4]=ma.x,r[8]=In.x,r[1]=Xi.y,r[5]=ma.y,r[9]=In.y,r[2]=Xi.z,r[6]=ma.z,r[10]=In.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],c=n[4],u=n[8],d=n[12],f=n[1],_=n[5],m=n[9],g=n[13],M=n[2],C=n[6],v=n[10],S=n[14],E=n[3],P=n[7],T=n[11],D=n[15],A=r[0],y=r[4],b=r[8],k=r[12],N=r[1],z=r[5],B=r[9],V=r[13],G=r[2],X=r[6],Y=r[10],W=r[14],te=r[3],re=r[7],Z=r[11],de=r[15];return s[0]=a*A+c*N+u*G+d*te,s[4]=a*y+c*z+u*X+d*re,s[8]=a*b+c*B+u*Y+d*Z,s[12]=a*k+c*V+u*W+d*de,s[1]=f*A+_*N+m*G+g*te,s[5]=f*y+_*z+m*X+g*re,s[9]=f*b+_*B+m*Y+g*Z,s[13]=f*k+_*V+m*W+g*de,s[2]=M*A+C*N+v*G+S*te,s[6]=M*y+C*z+v*X+S*re,s[10]=M*b+C*B+v*Y+S*Z,s[14]=M*k+C*V+v*W+S*de,s[3]=E*A+P*N+T*G+D*te,s[7]=E*y+P*z+T*X+D*re,s[11]=E*b+P*B+T*Y+D*Z,s[15]=E*k+P*V+T*W+D*de,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],a=e[1],c=e[5],u=e[9],d=e[13],f=e[2],_=e[6],m=e[10],g=e[14],M=e[3],C=e[7],v=e[11],S=e[15],E=u*g-d*m,P=c*g-d*_,T=c*m-u*_,D=a*g-d*f,A=a*m-u*f,y=a*_-c*f;return t*(C*E-v*P+S*T)-n*(M*E-v*D+S*A)+r*(M*P-C*D+S*y)-s*(M*T-C*A+v*y)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[1],a=e[5],c=e[9],u=e[2],d=e[6],f=e[10];return t*(a*f-c*d)-n*(s*f-c*u)+r*(s*d-a*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],c=e[5],u=e[6],d=e[7],f=e[8],_=e[9],m=e[10],g=e[11],M=e[12],C=e[13],v=e[14],S=e[15],E=t*c-n*a,P=t*u-r*a,T=t*d-s*a,D=n*u-r*c,A=n*d-s*c,y=r*d-s*u,b=f*C-_*M,k=f*v-m*M,N=f*S-g*M,z=_*v-m*C,B=_*S-g*C,V=m*S-g*v,G=E*V-P*B+T*z+D*N-A*k+y*b;if(G===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let X=1/G;return e[0]=(c*V-u*B+d*z)*X,e[1]=(r*B-n*V-s*z)*X,e[2]=(C*y-v*A+S*D)*X,e[3]=(m*A-_*y-g*D)*X,e[4]=(u*N-a*V-d*k)*X,e[5]=(t*V-r*N+s*k)*X,e[6]=(v*T-M*y-S*P)*X,e[7]=(f*y-m*T+g*P)*X,e[8]=(a*B-c*N+d*b)*X,e[9]=(n*N-t*B-s*b)*X,e[10]=(M*A-C*T+S*E)*X,e[11]=(_*T-f*A-g*E)*X,e[12]=(c*k-a*z-u*b)*X,e[13]=(t*z-n*k+r*b)*X,e[14]=(C*P-M*D-v*E)*X,e[15]=(f*D-_*P+m*E)*X,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,a=e.x,c=e.y,u=e.z,d=s*a,f=s*c;return this.set(d*a+n,d*c-r*u,d*u+r*c,0,d*c+r*u,f*c+n,f*u-r*a,0,d*u-r*c,f*u+r*a,s*u*u+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,a){return this.set(1,n,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,a=t._y,c=t._z,u=t._w,d=s+s,f=a+a,_=c+c,m=s*d,g=s*f,M=s*_,C=a*f,v=a*_,S=c*_,E=u*d,P=u*f,T=u*_,D=n.x,A=n.y,y=n.z;return r[0]=(1-(C+S))*D,r[1]=(g+T)*D,r[2]=(M-P)*D,r[3]=0,r[4]=(g-T)*A,r[5]=(1-(m+S))*A,r[6]=(v+E)*A,r[7]=0,r[8]=(M+P)*y,r[9]=(v-E)*y,r[10]=(1-(m+C))*y,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let a=kr.set(r[0],r[1],r[2]).length(),c=kr.set(r[4],r[5],r[6]).length(),u=kr.set(r[8],r[9],r[10]).length();s<0&&(a=-a),Xn.copy(this);let d=1/a,f=1/c,_=1/u;return Xn.elements[0]*=d,Xn.elements[1]*=d,Xn.elements[2]*=d,Xn.elements[4]*=f,Xn.elements[5]*=f,Xn.elements[6]*=f,Xn.elements[8]*=_,Xn.elements[9]*=_,Xn.elements[10]*=_,t.setFromRotationMatrix(Xn),n.x=a,n.y=c,n.z=u,this}makePerspective(e,t,n,r,s,a,c=Hn,u=!1){let d=this.elements,f=2*s/(t-e),_=2*s/(n-r),m=(t+e)/(t-e),g=(n+r)/(n-r),M,C;if(u)M=s/(a-s),C=a*s/(a-s);else if(c===Hn)M=-(a+s)/(a-s),C=-2*a*s/(a-s);else if(c===es)M=-a/(a-s),C=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+c);return d[0]=f,d[4]=0,d[8]=m,d[12]=0,d[1]=0,d[5]=_,d[9]=g,d[13]=0,d[2]=0,d[6]=0,d[10]=M,d[14]=C,d[3]=0,d[7]=0,d[11]=-1,d[15]=0,this}makeOrthographic(e,t,n,r,s,a,c=Hn,u=!1){let d=this.elements,f=2/(t-e),_=2/(n-r),m=-(t+e)/(t-e),g=-(n+r)/(n-r),M,C;if(u)M=1/(a-s),C=a/(a-s);else if(c===Hn)M=-2/(a-s),C=-(a+s)/(a-s);else if(c===es)M=-1/(a-s),C=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+c);return d[0]=f,d[4]=0,d[8]=0,d[12]=m,d[1]=0,d[5]=_,d[9]=0,d[13]=g,d[2]=0,d[6]=0,d[10]=M,d[14]=C,d[3]=0,d[7]=0,d[11]=0,d[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},kr=new J,Xn=new rt,Ev=new J(0,0,0),Tv=new J(1,1,1),Xi=new J,ma=new J,In=new J,wd=new rt,Ed=new En,mi=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],a=r[4],c=r[8],u=r[1],d=r[5],f=r[9],_=r[2],m=r[6],g=r[10];switch(t){case"XYZ":this._y=Math.asin(Tt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,g),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(m,d),this._z=0);break;case"YXZ":this._x=Math.asin(-Tt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(c,g),this._z=Math.atan2(u,d)):(this._y=Math.atan2(-_,s),this._z=0);break;case"ZXY":this._x=Math.asin(Tt(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-_,g),this._z=Math.atan2(-a,d)):(this._y=0,this._z=Math.atan2(u,s));break;case"ZYX":this._y=Math.asin(-Tt(_,-1,1)),Math.abs(_)<.9999999?(this._x=Math.atan2(m,g),this._z=Math.atan2(u,s)):(this._x=0,this._z=Math.atan2(-a,d));break;case"YZX":this._z=Math.asin(Tt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(-f,d),this._y=Math.atan2(-_,s)):(this._x=0,this._y=Math.atan2(c,g));break;case"XZY":this._z=Math.asin(-Tt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(m,d),this._y=Math.atan2(c,s)):(this._x=Math.atan2(-f,g),this._y=0);break;default:ht("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return wd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(wd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ed.setFromEuler(this),this.setFromQuaternion(Ed,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};mi.DEFAULT_ORDER="XYZ";var rs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Av=0,Td=new J,zr=new En,Ri=new rt,ga=new J,ks=new J,Rv=new J,Cv=new En,Ad=new J(1,0,0),Rd=new J(0,1,0),Cd=new J(0,0,1),Pd={type:"added"},Pv={type:"removed"},Hr={type:"childadded",child:null},qc={type:"childremoved",child:null},Yc=!0,Zc=!0,yn=class i extends pi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Av++}),this.uuid=Cr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new J,t=new mi,n=new En,r=new J(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new rt},normalMatrix:{value:new mt}}),this.matrix=new rt,this.matrixWorld=new rt,this.matrixAutoUpdate=Yc,this.matrixWorldAutoUpdate=Zc,this.matrixWorldNeedsUpdate=!1,this.layers=new rs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return zr.setFromAxisAngle(e,t),this.quaternion.multiply(zr),this}rotateOnWorldAxis(e,t){return zr.setFromAxisAngle(e,t),this.quaternion.premultiply(zr),this}rotateX(e){return this.rotateOnAxis(Ad,e)}rotateY(e){return this.rotateOnAxis(Rd,e)}rotateZ(e){return this.rotateOnAxis(Cd,e)}translateOnAxis(e,t){return Td.copy(e).applyQuaternion(this.quaternion),this.position.add(Td.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ad,e)}translateY(e){return this.translateOnAxis(Rd,e)}translateZ(e){return this.translateOnAxis(Cd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ri.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ga.copy(e):ga.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ks.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ri.lookAt(ks,ga,this.up):Ri.lookAt(ga,ks,this.up),this.quaternion.setFromRotationMatrix(Ri),r&&(Ri.extractRotation(r.matrixWorld),zr.setFromRotationMatrix(Ri),this.quaternion.premultiply(zr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ut("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Pd),Hr.child=e,this.dispatchEvent(Hr),Hr.child=null):ut("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Pv),qc.child=e,this.dispatchEvent(qc),qc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ri.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ri.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ri),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Pd),Hr.child=e,this.dispatchEvent(Hr),Hr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ks,e,Rv),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ks,Cv,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*r,s[13]+=n-s[1]*t-s[5]*n-s[9]*r,s[14]+=r-s[2]*t-s[6]*n-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let s=this.children;for(let a=0,c=s.length;a<c;a++)s[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type="InstancedMesh",r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(c=>({...c,boundingBox:c.boundingBox?c.boundingBox.toJSON():void 0,boundingSphere:c.boundingSphere?c.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(c=>({...c})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(c,u){return c[u.uuid]===void 0&&(c[u.uuid]=u.toJSON(e)),u.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let c=this.geometry.parameters;if(c!==void 0&&c.shapes!==void 0){let u=c.shapes;if(Array.isArray(u))for(let d=0,f=u.length;d<f;d++){let _=u[d];s(e.shapes,_)}else s(e.shapes,u)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let c=[];for(let u=0,d=this.material.length;u<d;u++)c.push(s(e.materials,this.material[u]));r.material=c}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let c=0;c<this.children.length;c++)r.children.push(this.children[c].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let c=0;c<this.animations.length;c++){let u=this.animations[c];r.animations.push(s(e.animations,u))}}if(t){let c=a(e.geometries),u=a(e.materials),d=a(e.textures),f=a(e.images),_=a(e.shapes),m=a(e.skeletons),g=a(e.animations),M=a(e.nodes);c.length>0&&(n.geometries=c),u.length>0&&(n.materials=u),d.length>0&&(n.textures=d),f.length>0&&(n.images=f),_.length>0&&(n.shapes=_),m.length>0&&(n.skeletons=m),g.length>0&&(n.animations=g),M.length>0&&(n.nodes=M)}return n.object=r,n;function a(c){let u=[];for(let d in c){let f=c[d];delete f.metadata,u.push(f)}return u}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return hi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Yc}static set DEFAULT_MATRIX_AUTO_UPDATE(e){hi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Yc=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return hi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Zc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){hi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Zc=e}};yn.DEFAULT_UP=new J(0,1,0);var Fn=class extends yn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Iv={type:"move"},ss=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Fn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Fn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new J,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new J),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Fn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new J,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new J,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,a=null,c=this._targetRay,u=this._grip,d=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(d&&e.hand){a=!0;for(let C of e.hand.values()){let v=t.getJointPose(C,n),S=this._getHandJoint(d,C);v!==null&&(S.matrix.fromArray(v.transform.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale),S.matrixWorldNeedsUpdate=!0,S.jointRadius=v.radius),S.visible=v!==null}let f=d.joints["index-finger-tip"],_=d.joints["thumb-tip"],m=f.position.distanceTo(_.position),g=.02,M=.005;d.inputState.pinching&&m>g+M?(d.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!d.inputState.pinching&&m<=g-M&&(d.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else u!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(u.matrix.fromArray(s.transform.matrix),u.matrix.decompose(u.position,u.quaternion,u.scale),u.matrixWorldNeedsUpdate=!0,s.linearVelocity?(u.hasLinearVelocity=!0,u.linearVelocity.copy(s.linearVelocity)):u.hasLinearVelocity=!1,s.angularVelocity?(u.hasAngularVelocity=!0,u.angularVelocity.copy(s.angularVelocity)):u.hasAngularVelocity=!1,u.eventsEnabled&&u.dispatchEvent({type:"gripUpdated",data:e,target:this})));c!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,this.dispatchEvent(Iv)))}return c!==null&&(c.visible=r!==null),u!==null&&(u.visible=s!==null),d!==null&&(d.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Fn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Gf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$n={h:0,s:0,l:0},pr={h:0,s:0,l:0};function Jc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var gt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Dn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Lt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Lt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Lt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Lt.workingColorSpace){if(e=ju(e,1),t=Tt(t,0,1),n=Tt(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=Jc(a,s,e+1/3),this.g=Jc(a,s,e),this.b=Jc(a,s,e-1/3)}return Lt.colorSpaceToWorking(this,r),this}setStyle(e,t=Dn){function n(s){s!==void 0&&parseFloat(s)<1&&ht("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],c=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:ht("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);ht("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Dn){let n=Gf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):ht("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Di(e.r),this.g=Di(e.g),this.b=Di(e.b),this}copyLinearToSRGB(e){return this.r=jr(e.r),this.g=jr(e.g),this.b=jr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Dn){return Lt.workingToColorSpace(vn.copy(this),e),Math.round(Tt(vn.r*255,0,255))*65536+Math.round(Tt(vn.g*255,0,255))*256+Math.round(Tt(vn.b*255,0,255))}getHexString(e=Dn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Lt.workingColorSpace){Lt.workingToColorSpace(vn.copy(this),t);let n=vn.r,r=vn.g,s=vn.b,a=Math.max(n,r,s),c=Math.min(n,r,s),u,d,f=(c+a)/2;if(c===a)u=0,d=0;else{let _=a-c;switch(d=f<=.5?_/(a+c):_/(2-a-c),a){case n:u=(r-s)/_+(r<s?6:0);break;case r:u=(s-n)/_+2;break;case s:u=(n-r)/_+4;break}u/=6}return e.h=u,e.s=d,e.l=f,e}getRGB(e,t=Lt.workingColorSpace){return Lt.workingToColorSpace(vn.copy(this),t),e.r=vn.r,e.g=vn.g,e.b=vn.b,e}getStyle(e=Dn){Lt.workingToColorSpace(vn.copy(this),e);let t=vn.r,n=vn.g,r=vn.b;return e!==Dn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL($n),this.setHSL($n.h+e,$n.s+t,$n.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL($n),e.getHSL(pr),$n.s===0&&($n.h=pr.h),pr.s===0&&(pr.h=$n.h);let n=qs($n.h,pr.h,t),r=qs($n.s,pr.s,t),s=qs($n.l,pr.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},vn=new gt;gt.NAMES=Gf;var xr=class extends yn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new mi,this.environmentIntensity=1,this.environmentRotation=new mi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},qn=new J,Ci=new J,Kc=new J,Pi=new J,Gr=new J,Vr=new J,Id=new J,jc=new J,Qc=new J,eu=new J,tu=new $t,nu=new $t,iu=new $t,to=class i{constructor(e=new J,t=new J,n=new J){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),qn.subVectors(e,t),r.cross(qn);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){qn.subVectors(r,t),Ci.subVectors(n,t),Kc.subVectors(e,t);let a=qn.dot(qn),c=qn.dot(Ci),u=qn.dot(Kc),d=Ci.dot(Ci),f=Ci.dot(Kc),_=a*d-c*c;if(_===0)return s.set(0,0,0),null;let m=1/_,g=(d*u-c*f)*m,M=(a*f-c*u)*m;return s.set(1-g-M,M,g)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Pi)===null?!1:Pi.x>=0&&Pi.y>=0&&Pi.x+Pi.y<=1}static getInterpolation(e,t,n,r,s,a,c,u){return this.getBarycoord(e,t,n,r,Pi)===null?(u.x=0,u.y=0,"z"in u&&(u.z=0),"w"in u&&(u.w=0),null):(u.setScalar(0),u.addScaledVector(s,Pi.x),u.addScaledVector(a,Pi.y),u.addScaledVector(c,Pi.z),u)}static getInterpolatedAttribute(e,t,n,r,s,a){return tu.setScalar(0),nu.setScalar(0),iu.setScalar(0),tu.fromBufferAttribute(e,t),nu.fromBufferAttribute(e,n),iu.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(tu,s.x),a.addScaledVector(nu,s.y),a.addScaledVector(iu,s.z),a}static isFrontFacing(e,t,n,r){return qn.subVectors(n,t),Ci.subVectors(e,t),qn.cross(Ci).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return qn.subVectors(this.c,this.b),Ci.subVectors(this.a,this.b),qn.cross(Ci).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,a,c;Gr.subVectors(r,n),Vr.subVectors(s,n),jc.subVectors(e,n);let u=Gr.dot(jc),d=Vr.dot(jc);if(u<=0&&d<=0)return t.copy(n);Qc.subVectors(e,r);let f=Gr.dot(Qc),_=Vr.dot(Qc);if(f>=0&&_<=f)return t.copy(r);let m=u*_-f*d;if(m<=0&&u>=0&&f<=0&&u-f>0)return a=u/(u-f),t.copy(n).addScaledVector(Gr,a);eu.subVectors(e,s);let g=Gr.dot(eu),M=Vr.dot(eu);if(M>=0&&g<=M)return t.copy(s);let C=g*d-u*M;if(C<=0&&d>=0&&M<=0)return c=d/(d-M),t.copy(n).addScaledVector(Vr,c);let v=f*M-g*_;if(v<=0&&_-f>=0&&g-M>=0)return Id.subVectors(s,r),c=(_-f)/(_-f+(g-M)),t.copy(r).addScaledVector(Id,c);let S=1/(v+C+m);return a=C*S,c=m*S,t.copy(n).addScaledVector(Gr,a).addScaledVector(Vr,c)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},gi=class{constructor(e=new J(1/0,1/0,1/0),t=new J(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Yn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Yn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Yn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,c=s.count;a<c;a++)e.isMesh===!0?e.getVertexPosition(a,Yn):Yn.fromBufferAttribute(s,a),Yn.applyMatrix4(e.matrixWorld),this.expandByPoint(Yn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),_a.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),_a.copy(n.boundingBox)),_a.applyMatrix4(e.matrixWorld),this.union(_a)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Yn),Yn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(zs),va.subVectors(this.max,zs),Wr.subVectors(e.a,zs),Xr.subVectors(e.b,zs),$r.subVectors(e.c,zs),!ru(Lv,Wr,Xr,$r,va)))return!1;$i.subVectors(Xr,Wr),qi.subVectors($r,Xr),mr.subVectors(Wr,$r);let t=[0,-$i.z,$i.y,0,-qi.z,qi.y,0,-mr.z,mr.y,$i.z,0,-$i.x,qi.z,0,-qi.x,mr.z,0,-mr.x,-$i.y,$i.x,0,-qi.y,qi.x,0,-mr.y,mr.x,0];return ru(t,Wr,Xr,$r,va)?(xa.crossVectors($i,qi),t=[xa.x,xa.y,xa.z],ru(t,Wr,Xr,$r,va)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Yn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Yn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ii[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ii[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ii[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ii[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ii[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ii[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ii[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ii[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ii),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ii=[new J,new J,new J,new J,new J,new J,new J,new J],Yn=new J,_a=new gi,Wr=new J,Xr=new J,$r=new J,$i=new J,qi=new J,mr=new J,zs=new J,va=new J,xa=new J,gr=new J,Lv=[1,0,0,0,1,0,0,0,1];function ru(i,e,t,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){gr.fromArray(i,s);let c=r.x*Math.abs(gr.x)+r.y*Math.abs(gr.y)+r.z*Math.abs(gr.z),u=e.dot(gr),d=t.dot(gr),f=n.dot(gr);if(Math.max(-Math.max(u,d,f),Math.min(u,d,f))>c)return!1}return!0}var an=new J,ya=new Ce,Dv=0,bn=class extends pi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Dv++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Nf,this.updateRanges=[],this.gpuType=Rn,this.version=0,this._normalizationScale=e!==void 0?Qu(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ya.fromBufferAttribute(this,t),ya.applyMatrix3(e),this.setXY(t,ya.x,ya.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.applyMatrix3(e),this.setXYZ(t,an.x,an.y,an.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.applyMatrix4(e),this.setXYZ(t,an.x,an.y,an.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.applyNormalMatrix(e),this.setXYZ(t,an.x,an.y,an.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.transformDirection(e),this.setXYZ(t,an.x,an.y,an.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):zf(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Hf(e,this.array)}};var os=class extends bn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var as=class extends bn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ft=class extends bn{constructor(e,t,n){super(new Float32Array(e),t,n)}},Fv=new gi,Hs=new J,su=new J,Zi=class{constructor(e=new J,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Fv.setFromPoints(e).getCenter(n);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Hs.subVectors(e,this.center);let t=Hs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(Hs,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(su.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Hs.copy(e.center).add(su)),this.expandByPoint(Hs.copy(e.center).sub(su))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Nv=0,zn=new rt,ou=new yn,qr=new J,Ln=new gi,Gs=new gi,li=new J,Ma=new J,Sa=new J,qt=class i extends pi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Nv++}),this.uuid=Cr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(rv(e)?as:os)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new mt().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return zn.makeRotationFromQuaternion(e),this.applyMatrix4(zn),this}rotateX(e){return zn.makeRotationX(e),this.applyMatrix4(zn),this}rotateY(e){return zn.makeRotationY(e),this.applyMatrix4(zn),this}rotateZ(e){return zn.makeRotationZ(e),this.applyMatrix4(zn),this}translate(e,t,n){return zn.makeTranslation(e,t,n),this.applyMatrix4(zn),this}scale(e,t,n){return zn.makeScale(e,t,n),this.applyMatrix4(zn),this}lookAt(e){return ou.lookAt(e),ou.updateMatrix(),this.applyMatrix4(ou.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(qr).negate(),this.translate(qr.x,qr.y,qr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ft(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&ht("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new gi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ut("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new J(-1/0,-1/0,-1/0),new J(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];Ln.setFromBufferAttribute(s),this.morphTargetsRelative?(Ma.addVectors(this.boundingBox.min,Ln.min),Sa.addVectors(this.boundingBox.max,Ln.max),this.boundingBox.expandByPoint(Ma),this.boundingBox.expandByPoint(Sa)):(this.boundingBox.expandByPoint(Ln.min),this.boundingBox.expandByPoint(Ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ut('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Zi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ut("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new J,1/0);return}if(e){let n=this.boundingSphere.center;if(Ln.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let c=t[s];Gs.setFromBufferAttribute(c),this.morphTargetsRelative?(Ma.addVectors(Ln.min,Gs.min),Sa.addVectors(Ln.max,Gs.max),Ln.expandByPoint(Ma),Ln.expandByPoint(Sa)):(Ln.expandByPoint(Gs.min),Ln.expandByPoint(Gs.max))}Ln.getCenter(n);let r=0;for(let s=0,a=e.count;s<a;s++)li.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(li));if(t)for(let s=0,a=t.length;s<a;s++){let c=t[s],u=this.morphTargetsRelative;for(let d=0,f=c.count;d<f;d++)li.fromBufferAttribute(c,d),u&&(qr.fromBufferAttribute(e,d),li.add(qr)),r=Math.max(r,n.distanceToSquared(li))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&ut('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ut("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new bn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let c=[],u=[],d=new Uint8Array(n.count);for(let k=0;k<n.count;k++)c[k]=new J,u[k]=new J;let f=new J,_=new J,m=new J,g=new Ce,M=new Ce,C=new Ce,v=new J,S=new J;function E(k,N,z){d[k]=d[N]=d[z]=1,f.fromBufferAttribute(n,k),_.fromBufferAttribute(n,N),m.fromBufferAttribute(n,z),g.fromBufferAttribute(s,k),M.fromBufferAttribute(s,N),C.fromBufferAttribute(s,z),_.sub(f),m.sub(f),M.sub(g),C.sub(g);let B=1/(M.x*C.y-C.x*M.y);isFinite(B)&&(v.copy(_).multiplyScalar(C.y).addScaledVector(m,-M.y).multiplyScalar(B),S.copy(m).multiplyScalar(M.x).addScaledVector(_,-C.x).multiplyScalar(B),c[k].add(v),c[N].add(v),c[z].add(v),u[k].add(S),u[N].add(S),u[z].add(S))}let P=this.groups;P.length===0&&(P=[{start:0,count:e.count}]);for(let k=0,N=P.length;k<N;++k){let z=P[k],B=z.start,V=z.count;for(let G=B,X=Math.min(e.count,B+V);G<X;G+=3)E(e.getX(G+0),e.getX(G+1),e.getX(G+2))}let T=new J,D=new J,A=new J,y=new J;function b(k){A.fromBufferAttribute(r,k),y.copy(A);let N=c[k];T.copy(N),T.sub(A.multiplyScalar(A.dot(N))).normalize(),T.lengthSq()===0&&(Math.abs(y.x)<.9?T.set(1,0,0):T.set(0,1,0),T.crossVectors(y,T).normalize()),D.crossVectors(y,N);let B=D.dot(u[k])<0?-1:1;a.setXYZW(k,T.x,T.y,T.z,B)}for(let k=0,N=n.count;k<N;++k)d[k]&&b(k);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new bn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let m=0,g=n.count;m<g;m++)n.setXYZ(m,0,0,0);let r=new J,s=new J,a=new J,c=new J,u=new J,d=new J,f=new J,_=new J;if(e)for(let m=0,g=e.count;m<g;m+=3){let M=e.getX(m+0),C=e.getX(m+1),v=e.getX(m+2);r.fromBufferAttribute(t,M),s.fromBufferAttribute(t,C),a.fromBufferAttribute(t,v),f.subVectors(a,s),_.subVectors(r,s),f.cross(_),c.fromBufferAttribute(n,M),u.fromBufferAttribute(n,C),d.fromBufferAttribute(n,v),c.add(f),u.add(f),d.add(f),n.setXYZ(M,c.x,c.y,c.z),n.setXYZ(C,u.x,u.y,u.z),n.setXYZ(v,d.x,d.y,d.z)}else for(let m=0,g=t.count;m<g;m+=3)r.fromBufferAttribute(t,m+0),s.fromBufferAttribute(t,m+1),a.fromBufferAttribute(t,m+2),f.subVectors(a,s),_.subVectors(r,s),f.cross(_),n.setXYZ(m+0,f.x,f.y,f.z),n.setXYZ(m+1,f.x,f.y,f.z),n.setXYZ(m+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)li.fromBufferAttribute(e,t),li.normalize(),e.setXYZ(t,li.x,li.y,li.z)}toNonIndexed(){function e(c,u){let d=c.array,f=c.itemSize,_=c.normalized,m=new d.constructor(u.length*f),g=0,M=0;for(let C=0,v=u.length;C<v;C++){c.isInterleavedBufferAttribute?g=u[C]*c.data.stride+c.offset:g=u[C]*f;for(let S=0;S<f;S++)m[M++]=d[g++]}return new bn(m,f,_)}if(this.index===null)return ht("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let c in r){let u=r[c],d=e(u,n);t.setAttribute(c,d)}let s=this.morphAttributes;for(let c in s){let u=[],d=s[c];for(let f=0,_=d.length;f<_;f++){let m=d[f],g=e(m,n);u.push(g)}t.morphAttributes[c]=u}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let c=0,u=a.length;c<u;c++){let d=a[c];t.addGroup(d.start,d.count,d.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let u=this.parameters;for(let d in u)u[d]!==void 0&&(e[d]=u[d]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let u in n){let d=n[u];e.data.attributes[u]=d.toJSON(e.data)}let r={},s=!1;for(let u in this.morphAttributes){let d=this.morphAttributes[u],f=[];for(let _=0,m=d.length;_<m;_++){let g=d[_];f.push(g.toJSON(e.data))}f.length>0&&(r[u]=f,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let c=this.boundingSphere;return c!==null&&(e.data.boundingSphere=c.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let d in r){let f=r[d];this.setAttribute(d,f.clone(t))}let s=e.morphAttributes;for(let d in s){let f=[],_=s[d];for(let m=0,g=_.length;m<g;m++)f.push(_[m].clone(t));this.morphAttributes[d]=f}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let d=0,f=a.length;d<f;d++){let _=a[d];this.addGroup(_.start,_.count,_.materialIndex)}let c=e.boundingBox;c!==null&&(this.boundingBox=c.clone());let u=e.boundingSphere;return u!==null&&(this.boundingSphere=u.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var au=new J,Uv=new J,Ov=new mt,Zn=class{constructor(e=new J(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=au.subVectors(n,t).cross(Uv.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(au),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/s;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Ov.getNormalMatrix(e),r=this.coplanarPoint(au).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Bv=0,_i=class extends pi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Bv++}),this.uuid=Cr(),this.name="",this.type="Material",this.blending=_s,this.side=tr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Iu,this.blendDst=Lu,this.blendEquation=Tr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new gt(0,0,0),this.blendAlpha=0,this.depthFunc=Qr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Cf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Wa,this.stencilZFail=Wa,this.stencilZPass=Wa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){ht(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){ht(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let a=[];for(let c in s){let u=s[c];delete u.metadata,a.push(u)}return a}if(t){let s=r(e.textures),a=r(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new gt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Zn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ce().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ce().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Li=new J,lu=new J,ba=new J,wa=new J,no=class{constructor(e=new J,t=new J(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Li)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Li.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Li.copy(this.origin).addScaledVector(this.direction,t),Li.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){lu.copy(e).add(t).multiplyScalar(.5),ba.copy(t).sub(e).normalize(),wa.copy(this.origin).sub(lu);let s=e.distanceTo(t)*.5,a=-this.direction.dot(ba),c=wa.dot(this.direction),u=-wa.dot(ba),d=wa.lengthSq(),f=Math.abs(1-a*a),_,m,g,M;if(f>0)if(_=a*u-c,m=a*c-u,M=s*f,_>=0)if(m>=-M)if(m<=M){let C=1/f;_*=C,m*=C,g=_*(_+a*m+2*c)+m*(a*_+m+2*u)+d}else m=s,_=Math.max(0,-(a*m+c)),g=-_*_+m*(m+2*u)+d;else m=-s,_=Math.max(0,-(a*m+c)),g=-_*_+m*(m+2*u)+d;else m<=-M?(_=Math.max(0,-(-a*s+c)),m=_>0?-s:Math.min(Math.max(-s,-u),s),g=-_*_+m*(m+2*u)+d):m<=M?(_=0,m=Math.min(Math.max(-s,-u),s),g=m*(m+2*u)+d):(_=Math.max(0,-(a*s+c)),m=_>0?s:Math.min(Math.max(-s,-u),s),g=-_*_+m*(m+2*u)+d);else m=a>0?-s:s,_=Math.max(0,-(a*m+c)),g=-_*_+m*(m+2*u)+d;return n&&n.copy(this.origin).addScaledVector(this.direction,_),r&&r.copy(lu).addScaledVector(ba,m),g}intersectSphere(e,t){if(e.radius<0)return null;Li.subVectors(e.center,this.origin);let n=Li.dot(this.direction),r=Li.dot(Li)-n*n,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),c=n-a,u=n+a;return u<0?null:c<0?this.at(u,t):this.at(c,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,a,c,u,d=1/this.direction.x,f=1/this.direction.y,_=1/this.direction.z,m=this.origin;return d>=0?(n=(e.min.x-m.x)*d,r=(e.max.x-m.x)*d):(n=(e.max.x-m.x)*d,r=(e.min.x-m.x)*d),f>=0?(s=(e.min.y-m.y)*f,a=(e.max.y-m.y)*f):(s=(e.max.y-m.y)*f,a=(e.min.y-m.y)*f),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),_>=0?(c=(e.min.z-m.z)*_,u=(e.max.z-m.z)*_):(c=(e.max.z-m.z)*_,u=(e.min.z-m.z)*_),n>u||c>r)||((c>n||n!==n)&&(n=c),(u<r||r!==r)&&(r=u),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Li)!==null}intersectTriangle(e,t,n,r,s){let a=this.origin,c=this.direction,u=c.x,d=c.y,f=c.z,_=e.x-a.x,m=e.y-a.y,g=e.z-a.z,M=t.x-a.x,C=t.y-a.y,v=t.z-a.z,S=n.x-a.x,E=n.y-a.y,P=n.z-a.z,T=Math.abs(u),D=Math.abs(d),A=Math.abs(f),y,b,k,N,z,B,V,G,X,Y,W,te;if(T>=D&&T>=A?(k=u,B=_,X=M,te=S,u>=0?(y=d,b=f,N=m,z=g,V=C,G=v,Y=E,W=P):(y=f,b=d,N=g,z=m,V=v,G=C,Y=P,W=E)):D>=A?(k=d,B=m,X=C,te=E,d>=0?(y=f,b=u,N=g,z=_,V=v,G=M,Y=P,W=S):(y=u,b=f,N=_,z=g,V=M,G=v,Y=S,W=P)):(k=f,B=g,X=v,te=P,f>=0?(y=u,b=d,N=_,z=m,V=M,G=C,Y=S,W=E):(y=d,b=u,N=m,z=_,V=C,G=M,Y=E,W=S)),k===0)return null;let re=y/k,Z=b/k,de=1/k,ye=N-re*B,We=z-Z*B,fe=V-re*X,Re=G-Z*X,He=Y-re*te,$e=W-Z*te,De=He*Re-$e*fe,Ke=ye*$e-We*He,Ct=fe*We-Re*ye;if(r){if(De<0||Ke<0||Ct<0)return null}else if((De<0||Ke<0||Ct<0)&&(De>0||Ke>0||Ct>0))return null;let Se=De+Ke+Ct;if(Se===0)return null;let Ne=de*(De*B+Ke*X+Ct*te);return(Se>0?Ne<0:Ne>0)?null:this.at(Ne/Se,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},vi=class extends _i{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mi,this.combine=wl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Ld=new rt,_r=new no,Ea=new Zi,Dd=new J,Ta=new J,Aa=new J,Ra=new J,Fd=new J,Nd=new J,Ud=new J,Ca=new Ce,Pa=new Ce,Ia=new Ce,cu=new $t,La=new $t,Od=new J,Da=new J,Ut=class extends yn{constructor(e=new qt,t=new vi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let c=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=s}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let r=this.geometry,s=r.attributes[e],a=r.morphAttributes[e],c=r.morphTargetsRelative;n.fromBufferAttribute(s,t);let u=this.morphTargetInfluences;if(a&&u){La.setScalar(0);for(let d=0,f=a.length;d<f;d++){let _=u[d];_!==0&&(cu.fromBufferAttribute(a[d],t),c?La.addScaledVector(cu,_):La.addScaledVector(cu.sub(n),_))}n.add(La)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ea.copy(n.boundingSphere),Ea.applyMatrix4(s),_r.copy(e.ray).recast(e.near),!(Ea.containsPoint(_r.origin)===!1&&(_r.intersectSphere(Ea,Dd)===null||_r.origin.distanceToSquared(Dd)>(e.far-e.near)**2))&&(Ld.copy(s).invert(),_r.copy(e.ray).applyMatrix4(Ld),!(n.boundingBox!==null&&_r.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,_r)))}_computeIntersections(e,t,n){let r,s=this.geometry,a=this.material,c=s.index,u=s.attributes.position,d=s.attributes.uv,f=s.attributes.uv1,_=s.attributes.normal,m=s.groups,g=s.drawRange;if(c!==null)if(Array.isArray(a))for(let M=0,C=m.length;M<C;M++){let v=m[M],S=a[v.materialIndex],E=Math.max(v.start,g.start),P=Math.min(c.count,Math.min(v.start+v.count,g.start+g.count));for(let T=E,D=P;T<D;T+=3){let A=c.getX(T),y=c.getX(T+1),b=c.getX(T+2);r=Fa(this,S,e,n,d,f,_,A,y,b),r&&(r.faceIndex=Math.floor(T/3),r.face.materialIndex=v.materialIndex,t.push(r))}}else{let M=Math.max(0,g.start),C=Math.min(c.count,g.start+g.count);for(let v=M,S=C;v<S;v+=3){let E=c.getX(v),P=c.getX(v+1),T=c.getX(v+2);r=Fa(this,a,e,n,d,f,_,E,P,T),r&&(r.faceIndex=Math.floor(v/3),t.push(r))}}else if(u!==void 0)if(Array.isArray(a))for(let M=0,C=m.length;M<C;M++){let v=m[M],S=a[v.materialIndex],E=Math.max(v.start,g.start),P=Math.min(u.count,Math.min(v.start+v.count,g.start+g.count));for(let T=E,D=P;T<D;T+=3){let A=T,y=T+1,b=T+2;r=Fa(this,S,e,n,d,f,_,A,y,b),r&&(r.faceIndex=Math.floor(T/3),r.face.materialIndex=v.materialIndex,t.push(r))}}else{let M=Math.max(0,g.start),C=Math.min(u.count,g.start+g.count);for(let v=M,S=C;v<S;v+=3){let E=v,P=v+1,T=v+2;r=Fa(this,a,e,n,d,f,_,E,P,T),r&&(r.faceIndex=Math.floor(v/3),t.push(r))}}}};function kv(i,e,t,n,r,s,a,c){let u;if(e.side===gn?u=n.intersectTriangle(a,s,r,!0,c):u=n.intersectTriangle(r,s,a,e.side===tr,c),u===null)return null;Da.copy(c),Da.applyMatrix4(i.matrixWorld);let d=t.ray.origin.distanceTo(Da);return d<t.near||d>t.far?null:{distance:d,point:Da.clone(),object:i}}function Fa(i,e,t,n,r,s,a,c,u,d){i.getVertexAttribute("position",c,Ta),i.getVertexAttribute("position",u,Aa),i.getVertexAttribute("position",d,Ra);let f=kv(i,e,t,n,Ta,Aa,Ra,Od);if(f){let _=new J;to.getBarycoord(Od,Ta,Aa,Ra,_),r&&(i.getVertexAttribute("uv",c,Ca),i.getVertexAttribute("uv",u,Pa),i.getVertexAttribute("uv",d,Ia),f.uv=new Ce().addScaledVector(Ca,_.x).addScaledVector(Pa,_.y).addScaledVector(Ia,_.z)),s&&(i.getVertexAttribute("uv1",c,Ca),i.getVertexAttribute("uv1",u,Pa),i.getVertexAttribute("uv1",d,Ia),f.uv1=new Ce().addScaledVector(Ca,_.x).addScaledVector(Pa,_.y).addScaledVector(Ia,_.z)),a&&(i.getVertexAttribute("normal",c,Fd),i.getVertexAttribute("normal",u,Nd),i.getVertexAttribute("normal",d,Ud),f.normal=new J().addScaledVector(Fd,_.x).addScaledVector(Nd,_.y).addScaledVector(Ud,_.z),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let m={a:c,b:u,c:d,normal:new J,materialIndex:0};to.getNormal(Ta,Aa,Ra,m.normal),f.face=m,f.barycoord=_}return f}var io=class extends Tn{constructor(e=null,t=1,n=1,r,s,a,c,u,d=en,f=en,_,m){super(null,a,c,u,d,f,r,s,_,m),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Fi=class extends bn{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Yr=new rt,Bd=new rt,Na=[],kd=new gi,zv=new rt,Vs=new Ut,Ws=new Zi,Ni=class extends Ut{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Fi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,zv)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new gi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Yr),kd.copy(e.boundingBox).applyMatrix4(Yr),this.boundingBox.union(kd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Zi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Yr),Ws.copy(e.boundingSphere).applyMatrix4(Yr),this.boundingSphere.union(Ws)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,a=e*s+1;for(let c=0;c<n.length;c++)n[c]=r[a+c]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Vs.geometry=this.geometry,Vs.material=this.material,Vs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ws.copy(this.boundingSphere),Ws.applyMatrix4(n),e.ray.intersectsSphere(Ws)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Yr),Bd.multiplyMatrices(n,Yr),Vs.matrixWorld=Bd,Vs.raycast(e,Na);for(let a=0,c=Na.length;a<c;a++){let u=Na[a];u.instanceId=s,u.object=this,t.push(u)}Na.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Fi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new io(new Float32Array(r*this.count),r,this.count,Cl,Rn));let s=this.morphTexture.source.data.data,a=0;for(let d=0;d<n.length;d++)a+=n[d];let c=this.geometry.morphTargetsRelative?1:1-a,u=r*e;return s[u]=c,s.set(n,u+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},vr=new Zi,Hv=new Ce(.5,.5),Ua=new J,Ji=class{constructor(e=new Zn,t=new Zn,n=new Zn,r=new Zn,s=new Zn,a=new Zn){this.planes=[e,t,n,r,s,a]}set(e,t,n,r,s,a){let c=this.planes;return c[0].copy(e),c[1].copy(t),c[2].copy(n),c[3].copy(r),c[4].copy(s),c[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Hn,n=!1){let r=this.planes,s=e.elements,a=s[0],c=s[1],u=s[2],d=s[3],f=s[4],_=s[5],m=s[6],g=s[7],M=s[8],C=s[9],v=s[10],S=s[11],E=s[12],P=s[13],T=s[14],D=s[15];if(r[0].setComponents(d-a,g-f,S-M,D-E).normalize(),r[1].setComponents(d+a,g+f,S+M,D+E).normalize(),r[2].setComponents(d+c,g+_,S+C,D+P).normalize(),r[3].setComponents(d-c,g-_,S-C,D-P).normalize(),n)r[4].setComponents(u,m,v,T).normalize(),r[5].setComponents(d-u,g-m,S-v,D-T).normalize();else if(r[4].setComponents(d-u,g-m,S-v,D-T).normalize(),t===Hn)r[5].setComponents(d+u,g+m,S+v,D+T).normalize();else if(t===es)r[5].setComponents(u,m,v,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),vr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),vr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(vr)}intersectsSprite(e){vr.center.set(0,0,0);let t=Hv.distanceTo(e.center);return vr.radius=.7071067811865476+t,vr.applyMatrix4(e.matrixWorld),this.intersectsSphere(vr)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Ua.x=r.normal.x>0?e.max.x:e.min.x,Ua.y=r.normal.y>0?e.max.y:e.min.y,Ua.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Ua)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},zd=new rt,rl=class i{constructor(){this.coordinateSystem=Hn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let r=0;r<t.length;r++){let s=t[r];zd.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[r]===void 0&&(n[r]=new Ji),n[r].setFromProjectionMatrix(zd,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Ji),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new i().copy(this)}};var ro=class extends Tn{constructor(e=[],t=Oi,n,r,s,a,c,u,d,f){super(e,t,n,r,s,a,c,u,d,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},so=class extends Tn{constructor(e,t,n,r,s,a,c,u,d){super(e,t,n,r,s,a,c,u,d),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ui=class extends Tn{constructor(e,t,n=Kn,r,s,a,c=en,u=en,d,f=fi,_=1){if(f!==fi&&f!==Mi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let m={width:e,height:t,depth:_};super(m,r,s,a,c,u,f,n,d),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new is(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},oo=class extends Ui{constructor(e,t=Kn,n=Oi,r,s,a=en,c=en,u,d=fi){let f={width:e,height:e,depth:1},_=[f,f,f,f,f,f];super(e,e,t,n,r,s,a,c,u,d),this.image=_,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ao=class extends Tn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Vt=class i extends qt{constructor(e=1,t=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};let c=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let u=[],d=[],f=[],_=[],m=0,g=0;M("z","y","x",-1,-1,n,t,e,a,s,0),M("z","y","x",1,-1,n,t,-e,a,s,1),M("x","z","y",1,1,e,n,t,r,a,2),M("x","z","y",1,-1,e,n,-t,r,a,3),M("x","y","z",1,-1,e,t,n,r,s,4),M("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(u),this.setAttribute("position",new ft(d,3)),this.setAttribute("normal",new ft(f,3)),this.setAttribute("uv",new ft(_,2));function M(C,v,S,E,P,T,D,A,y,b,k){let N=T/y,z=D/b,B=T/2,V=D/2,G=A/2,X=y+1,Y=b+1,W=0,te=0,re=new J;for(let Z=0;Z<Y;Z++){let de=Z*z-V;for(let ye=0;ye<X;ye++){let We=ye*N-B;re[C]=We*E,re[v]=de*P,re[S]=G,d.push(re.x,re.y,re.z),re[C]=0,re[v]=0,re[S]=A>0?1:-1,f.push(re.x,re.y,re.z),_.push(ye/y),_.push(1-Z/b),W+=1}}for(let Z=0;Z<b;Z++)for(let de=0;de<y;de++){let ye=m+de+X*Z,We=m+de+X*(Z+1),fe=m+(de+1)+X*(Z+1),Re=m+(de+1)+X*Z;u.push(ye,We,Re),u.push(We,fe,Re),te+=6}c.addGroup(g,te,k),g+=te,m+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},ls=class i extends qt{constructor(e=1,t=1,n=4,r=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:s},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),s=Math.max(1,Math.floor(s));let a=[],c=[],u=[],d=[],f=t/2,_=Math.PI/2*e,m=t,g=2*_+m,M=n*2+s,C=r+1,v=new J,S=new J;for(let E=0;E<=M;E++){let P=0,T=0,D=0,A=0;if(E<=n){let k=E/n,N=k*Math.PI/2;T=-f-e*Math.cos(N),D=e*Math.sin(N),A=-e*Math.cos(N),P=k*_}else if(E<=n+s){let k=(E-n)/s;T=-f+k*t,D=e,A=0,P=_+k*m}else{let k=(E-n-s)/n,N=k*Math.PI/2;T=f+e*Math.sin(N),D=e*Math.cos(N),A=e*Math.sin(N),P=_+m+k*_}let y=Math.max(0,Math.min(1,P/g)),b=0;E===0?b=-.5/r:E===M&&(b=.5/r);for(let k=0;k<=r;k++){let N=k/r,z=N*Math.PI*2,B=Math.sin(z),V=Math.cos(z);S.x=-D*V,S.y=T,S.z=D*B,c.push(S.x,S.y,S.z),v.set(-D*V,A,D*B),v.normalize(),u.push(v.x,v.y,v.z),d.push(N+b,y)}if(E>0){let k=(E-1)*C;for(let N=0;N<r;N++){let z=k+N,B=k+N+1,V=E*C+N,G=E*C+N+1;a.push(z,B,V),a.push(B,G,V)}}}this.setIndex(a),this.setAttribute("position",new ft(c,3)),this.setAttribute("normal",new ft(u,3)),this.setAttribute("uv",new ft(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}};var An=class i extends qt{constructor(e=1,t=1,n=1,r=32,s=1,a=!1,c=0,u=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:c,thetaLength:u};let d=this;r=Math.floor(r),s=Math.floor(s);let f=[],_=[],m=[],g=[],M=0,C=[],v=n/2,S=0;E(),a===!1&&(e>0&&P(!0),t>0&&P(!1)),this.setIndex(f),this.setAttribute("position",new ft(_,3)),this.setAttribute("normal",new ft(m,3)),this.setAttribute("uv",new ft(g,2));function E(){let T=new J,D=new J,A=0,y=(t-e)/n;for(let b=0;b<=s;b++){let k=[],N=b/s,z=N*(t-e)+e;for(let B=0;B<=r;B++){let V=B/r,G=V*u+c,X=Math.sin(G),Y=Math.cos(G);D.x=z*X,D.y=-N*n+v,D.z=z*Y,_.push(D.x,D.y,D.z),T.set(X,y,Y).normalize(),m.push(T.x,T.y,T.z),g.push(V,1-N),k.push(M++)}C.push(k)}for(let b=0;b<r;b++)for(let k=0;k<s;k++){let N=C[k][b],z=C[k+1][b],B=C[k+1][b+1],V=C[k][b+1];(e>0||k!==0)&&(f.push(N,z,V),A+=3),(t>0||k!==s-1)&&(f.push(z,B,V),A+=3)}d.addGroup(S,A,0),S+=A}function P(T){let D=M,A=new Ce,y=new J,b=0,k=T===!0?e:t,N=T===!0?1:-1;for(let B=1;B<=r;B++)_.push(0,v*N,0),m.push(0,N,0),g.push(.5,.5),M++;let z=M;for(let B=0;B<=r;B++){let G=B/r*u+c,X=Math.cos(G),Y=Math.sin(G);y.x=k*Y,y.y=v*N,y.z=k*X,_.push(y.x,y.y,y.z),m.push(0,N,0),A.x=X*.5+.5,A.y=Y*.5*N+.5,g.push(A.x,A.y),M++}for(let B=0;B<r;B++){let V=D+B,G=z+B;T===!0?f.push(G,G+1,V):f.push(G+1,G,V),b+=3}d.addGroup(S,b,T===!0?1:2),S+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},lo=class i extends An{constructor(e=1,t=1,n=32,r=1,s=!1,a=0,c=Math.PI*2){super(0,e,t,n,r,s,a,c),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:c}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},sl=class i extends qt{constructor(e=[],t=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:r};let s=[],a=[];c(r),d(n),f(),this.setAttribute("position",new ft(s,3)),this.setAttribute("normal",new ft(s.slice(),3)),this.setAttribute("uv",new ft(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function c(E){let P=new J,T=new J,D=new J;for(let A=0;A<t.length;A+=3)g(t[A+0],P),g(t[A+1],T),g(t[A+2],D),u(P,T,D,E)}function u(E,P,T,D){let A=D+1,y=[];for(let b=0;b<=A;b++){y[b]=[];let k=E.clone().lerp(T,b/A),N=P.clone().lerp(T,b/A),z=A-b;for(let B=0;B<=z;B++)B===0&&b===A?y[b][B]=k:y[b][B]=k.clone().lerp(N,B/z)}for(let b=0;b<A;b++)for(let k=0;k<2*(A-b)-1;k++){let N=Math.floor(k/2);k%2===0?(m(y[b][N+1]),m(y[b+1][N]),m(y[b][N])):(m(y[b][N+1]),m(y[b+1][N+1]),m(y[b+1][N]))}}function d(E){let P=new J;for(let T=0;T<s.length;T+=3)P.x=s[T+0],P.y=s[T+1],P.z=s[T+2],P.normalize().multiplyScalar(E),s[T+0]=P.x,s[T+1]=P.y,s[T+2]=P.z}function f(){let E=new J;for(let P=0;P<s.length;P+=3){E.x=s[P+0],E.y=s[P+1],E.z=s[P+2];let T=v(E)/2/Math.PI+.5,D=S(E)/Math.PI+.5;a.push(T,1-D)}M(),_()}function _(){for(let E=0;E<a.length;E+=6){let P=a[E+0],T=a[E+2],D=a[E+4],A=Math.max(P,T,D),y=Math.min(P,T,D);A>.9&&y<.1&&(P<.2&&(a[E+0]+=1),T<.2&&(a[E+2]+=1),D<.2&&(a[E+4]+=1))}}function m(E){s.push(E.x,E.y,E.z)}function g(E,P){let T=E*3;P.x=e[T+0],P.y=e[T+1],P.z=e[T+2]}function M(){let E=new J,P=new J,T=new J,D=new J,A=new Ce,y=new Ce,b=new Ce;for(let k=0,N=0;k<s.length;k+=9,N+=6){E.set(s[k+0],s[k+1],s[k+2]),P.set(s[k+3],s[k+4],s[k+5]),T.set(s[k+6],s[k+7],s[k+8]),A.set(a[N+0],a[N+1]),y.set(a[N+2],a[N+3]),b.set(a[N+4],a[N+5]),D.copy(E).add(P).add(T).divideScalar(3);let z=v(D);C(A,N+0,E,z),C(y,N+2,P,z),C(b,N+4,T,z)}}function C(E,P,T,D){D<0&&E.x===1&&(a[P]=E.x-1),T.x===0&&T.z===0&&(a[P]=D/2/Math.PI+.5)}function v(E){return Math.atan2(E.z,-E.x)}function S(E){return Math.atan2(-E.y,Math.sqrt(E.x*E.x+E.z*E.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var Un=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ht("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,s=n.length,a;t?a=t:a=e*n[s-1];let c=0,u=s-1,d;for(;c<=u;)if(r=Math.floor(c+(u-c)/2),d=n[r]-a,d<0)c=r+1;else if(d>0)u=r-1;else{u=r;break}if(r=u,n[r]===a)return r/(s-1);let f=n[r],m=n[r+1]-f,g=(a-f)/m;return(r+g)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let a=this.getPoint(r),c=this.getPoint(s),u=t||(a.isVector2?new Ce:new J);return u.copy(c).sub(a).normalize(),u}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new J,r=[],s=[],a=[],c=new J,u=new rt;for(let g=0;g<=e;g++){let M=g/e;r[g]=this.getTangentAt(M,new J)}s[0]=new J,a[0]=new J;let d=Number.MAX_VALUE,f=Math.abs(r[0].x),_=Math.abs(r[0].y),m=Math.abs(r[0].z);f<=d&&(d=f,n.set(1,0,0)),_<=d&&(d=_,n.set(0,1,0)),m<=d&&n.set(0,0,1),c.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],c),a[0].crossVectors(r[0],s[0]);for(let g=1;g<=e;g++){if(s[g]=s[g-1].clone(),a[g]=a[g-1].clone(),c.crossVectors(r[g-1],r[g]),c.length()>Number.EPSILON){c.normalize();let M=Math.acos(Tt(r[g-1].dot(r[g]),-1,1));s[g].applyMatrix4(u.makeRotationAxis(c,M))}a[g].crossVectors(r[g],s[g])}if(t===!0){let g=Math.acos(Tt(s[0].dot(s[e]),-1,1));g/=e,r[0].dot(c.crossVectors(s[0],s[e]))>0&&(g=-g);for(let M=1;M<=e;M++)s[M].applyMatrix4(u.makeRotationAxis(r[M],g*M)),a[M].crossVectors(r[M],s[M])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},cs=class extends Un{constructor(e=0,t=0,n=1,r=1,s=0,a=Math.PI*2,c=!1,u=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=c,this.aRotation=u}getPoint(e,t=new Ce){let n=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(a?s=0:s=r),this.aClockwise===!0&&!a&&(s===r?s=-r:s=s-r);let c=this.aStartAngle+e*s,u=this.aX+this.xRadius*Math.cos(c),d=this.aY+this.yRadius*Math.sin(c);if(this.aRotation!==0){let f=Math.cos(this.aRotation),_=Math.sin(this.aRotation),m=u-this.aX,g=d-this.aY;u=m*f-g*_+this.aX,d=m*_+g*f+this.aY}return n.set(u,d)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ol=class extends cs{constructor(e,t,n,r,s,a){super(e,t,n,n,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function eh(){let i=0,e=0,t=0,n=0;function r(s,a,c,u){i=s,e=c,t=-3*s+3*a-2*c-u,n=2*s-2*a+c+u}return{initCatmullRom:function(s,a,c,u,d){r(a,c,d*(c-s),d*(u-a))},initNonuniformCatmullRom:function(s,a,c,u,d,f,_){let m=(a-s)/d-(c-s)/(d+f)+(c-a)/f,g=(c-a)/f-(u-a)/(f+_)+(u-c)/_;m*=f,g*=f,r(a,c,m,g)},calc:function(s){let a=s*s,c=a*s;return i+e*s+t*a+n*c}}}var Hd=new J,Gd=new J,uu=new eh,hu=new eh,du=new eh,us=class extends Un{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new J){let n=t,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e,c=Math.floor(a),u=a-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/s)+1)*s:u===0&&c===s-1&&(c=s-2,u=1);let d,f;this.closed||c>0?d=r[(c-1)%s]:(Gd.subVectors(r[0],r[1]).add(r[0]),d=Gd);let _=r[c%s],m=r[(c+1)%s];if(this.closed||c+2<s?f=r[(c+2)%s]:(Hd.subVectors(r[s-1],r[s-2]).add(r[s-1]),f=Hd),this.curveType==="centripetal"||this.curveType==="chordal"){let g=this.curveType==="chordal"?.5:.25,M=Math.pow(d.distanceToSquared(_),g),C=Math.pow(_.distanceToSquared(m),g),v=Math.pow(m.distanceToSquared(f),g);C<1e-4&&(C=1),M<1e-4&&(M=C),v<1e-4&&(v=C),uu.initNonuniformCatmullRom(d.x,_.x,m.x,f.x,M,C,v),hu.initNonuniformCatmullRom(d.y,_.y,m.y,f.y,M,C,v),du.initNonuniformCatmullRom(d.z,_.z,m.z,f.z,M,C,v)}else this.curveType==="catmullrom"&&(uu.initCatmullRom(d.x,_.x,m.x,f.x,this.tension),hu.initCatmullRom(d.y,_.y,m.y,f.y,this.tension),du.initCatmullRom(d.z,_.z,m.z,f.z,this.tension));return n.set(uu.calc(u),hu.calc(u),du.calc(u)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new J().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Vd(i,e,t,n,r){let s=(n-e)*.5,a=(r-t)*.5,c=i*i,u=i*c;return(2*t-2*n+s+a)*u+(-3*t+3*n-2*s-a)*c+s*i+t}function Gv(i,e){let t=1-i;return t*t*e}function Vv(i,e){return 2*(1-i)*i*e}function Wv(i,e){return i*i*e}function Ys(i,e,t,n){return Gv(i,e)+Vv(i,t)+Wv(i,n)}function Xv(i,e){let t=1-i;return t*t*t*e}function $v(i,e){let t=1-i;return 3*t*t*i*e}function qv(i,e){return 3*(1-i)*i*i*e}function Yv(i,e){return i*i*i*e}function Zs(i,e,t,n,r){return Xv(i,e)+$v(i,t)+qv(i,n)+Yv(i,r)}var co=class extends Un{constructor(e=new Ce,t=new Ce,n=new Ce,r=new Ce){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new Ce){let n=t,r=this.v0,s=this.v1,a=this.v2,c=this.v3;return n.set(Zs(e,r.x,s.x,a.x,c.x),Zs(e,r.y,s.y,a.y,c.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},al=class extends Un{constructor(e=new J,t=new J,n=new J,r=new J){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new J){let n=t,r=this.v0,s=this.v1,a=this.v2,c=this.v3;return n.set(Zs(e,r.x,s.x,a.x,c.x),Zs(e,r.y,s.y,a.y,c.y),Zs(e,r.z,s.z,a.z,c.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},uo=class extends Un{constructor(e=new Ce,t=new Ce){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ce){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ce){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ll=class extends Un{constructor(e=new J,t=new J){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new J){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new J){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ho=class extends Un{constructor(e=new Ce,t=new Ce,n=new Ce){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ce){let n=t,r=this.v0,s=this.v1,a=this.v2;return n.set(Ys(e,r.x,s.x,a.x),Ys(e,r.y,s.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},cl=class extends Un{constructor(e=new J,t=new J,n=new J){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new J){let n=t,r=this.v0,s=this.v1,a=this.v2;return n.set(Ys(e,r.x,s.x,a.x),Ys(e,r.y,s.y,a.y),Ys(e,r.z,s.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},fo=class extends Un{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ce){let n=t,r=this.points,s=(r.length-1)*e,a=Math.floor(s),c=s-a,u=r[a===0?a:a-1],d=r[a],f=r[a>r.length-2?r.length-1:a+1],_=r[a>r.length-3?r.length-1:a+2];return n.set(Vd(c,u.x,d.x,f.x,_.x),Vd(c,u.y,d.y,f.y,_.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new Ce().fromArray(r))}return this}},vu=Object.freeze({__proto__:null,ArcCurve:ol,CatmullRomCurve3:us,CubicBezierCurve:co,CubicBezierCurve3:al,EllipseCurve:cs,LineCurve:uo,LineCurve3:ll,QuadraticBezierCurve:ho,QuadraticBezierCurve3:cl,SplineCurve:fo}),ul=class extends Un{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new vu[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=n){let a=r[s]-n,c=this.curves[s],u=c.getLength(),d=u===0?0:1-a/u;return c.getPointAt(d,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,s=this.curves;r<s.length;r++){let a=s[r],c=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,u=a.getPoints(c);for(let d=0;d<u.length;d++){let f=u[d];n&&n.equals(f)||(t.push(f),n=f)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(new vu[r.type]().fromJSON(r))}return this.cacheLengths=null,this}},Ki=class extends ul{constructor(e){super(),this.type="Path",this.currentPoint=new Ce,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new uo(this.currentPoint.clone(),new Ce(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let s=new ho(this.currentPoint.clone(),new Ce(e,t),new Ce(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,s,a){let c=new co(this.currentPoint.clone(),new Ce(e,t),new Ce(n,r),new Ce(s,a));return this.curves.push(c),this.currentPoint.set(s,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new fo(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,s,a){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absarc(e+c,t+u,n,r,s,a),this}absarc(e,t,n,r,s,a){return this.absellipse(e,t,n,n,r,s,a),this}ellipse(e,t,n,r,s,a,c,u){let d=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(e+d,t+f,n,r,s,a,c,u),this}absellipse(e,t,n,r,s,a,c,u){let d=new cs(e,t,n,r,s,a,c,u);if(this.curves.length>0){let _=d.getPoint(0);_.equals(this.currentPoint)||this.lineTo(_.x,_.y)}this.curves.push(d);let f=d.getPoint(1);return this.currentPoint.copy(f),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Jn=class extends Ki{constructor(e){super(e),this.uuid=Cr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(new Ki().fromJSON(r))}return this}};function Zv(i,e,t=2){let n=e&&e.length,r=n?e[0]*t:i.length,s=Vf(i,0,r,t,!0),a=[];if(!s||s.next===s.prev)return a;let c,u,d;if(n&&(s=ex(i,e,s,t)),i.length>80*t){c=i[0],u=i[1];let f=c,_=u;for(let m=t;m<r;m+=t){let g=i[m],M=i[m+1];g<c&&(c=g),M<u&&(u=M),g>f&&(f=g),M>_&&(_=M)}d=Math.max(f-c,_-u),d=d!==0?32767/d:0}return po(s,a,t,c,u,d,0),a}function Vf(i,e,t,n,r){let s;if(r===hx(i,e,t,n)>0)for(let a=e;a<t;a+=n)s=Wd(a/n|0,i[a],i[a+1],s);else for(let a=t-n;a>=e;a-=n)s=Wd(a/n|0,i[a],i[a+1],s);return s&&hs(s,s.next)&&(go(s),s=s.next),s}function yr(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(hs(t,t.next)||Qt(t.prev,t,t.next)===0)){if(go(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function po(i,e,t,n,r,s,a){if(!i)return;!a&&s&&sx(i,n,r,s);let c=i;for(;i.prev!==i.next;){let u=i.prev,d=i.next;if(s?Kv(i,n,r,s):Jv(i)){e.push(u.i,i.i,d.i),go(i),i=d.next,c=d.next;continue}if(i=d,i===c){a?a===1?(i=jv(yr(i),e),po(i,e,t,n,r,s,2)):a===2&&Qv(i,e,t,n,r,s):po(yr(i),e,t,n,r,s,1);break}}}function Jv(i){let e=i.prev,t=i,n=i.next;if(Qt(e,t,n)>=0)return!1;let r=e.x,s=t.x,a=n.x,c=e.y,u=t.y,d=n.y,f=Math.min(r,s,a),_=Math.min(c,u,d),m=Math.max(r,s,a),g=Math.max(c,u,d),M=n.next;for(;M!==e;){if(M.x>=f&&M.x<=m&&M.y>=_&&M.y<=g&&Xs(r,c,s,u,a,d,M.x,M.y)&&Qt(M.prev,M,M.next)>=0)return!1;M=M.next}return!0}function Kv(i,e,t,n){let r=i.prev,s=i,a=i.next;if(Qt(r,s,a)>=0)return!1;let c=r.x,u=s.x,d=a.x,f=r.y,_=s.y,m=a.y,g=Math.min(c,u,d),M=Math.min(f,_,m),C=Math.max(c,u,d),v=Math.max(f,_,m),S=xu(g,M,e,t,n),E=xu(C,v,e,t,n),P=i.prevZ,T=i.nextZ;for(;P&&P.z>=S&&T&&T.z<=E;){if(P.x>=g&&P.x<=C&&P.y>=M&&P.y<=v&&P!==r&&P!==a&&Xs(c,f,u,_,d,m,P.x,P.y)&&Qt(P.prev,P,P.next)>=0||(P=P.prevZ,T.x>=g&&T.x<=C&&T.y>=M&&T.y<=v&&T!==r&&T!==a&&Xs(c,f,u,_,d,m,T.x,T.y)&&Qt(T.prev,T,T.next)>=0))return!1;T=T.nextZ}for(;P&&P.z>=S;){if(P.x>=g&&P.x<=C&&P.y>=M&&P.y<=v&&P!==r&&P!==a&&Xs(c,f,u,_,d,m,P.x,P.y)&&Qt(P.prev,P,P.next)>=0)return!1;P=P.prevZ}for(;T&&T.z<=E;){if(T.x>=g&&T.x<=C&&T.y>=M&&T.y<=v&&T!==r&&T!==a&&Xs(c,f,u,_,d,m,T.x,T.y)&&Qt(T.prev,T,T.next)>=0)return!1;T=T.nextZ}return!0}function jv(i,e){let t=i;do{let n=t.prev,r=t.next.next;!hs(n,r)&&Xf(n,t,t.next,r)&&mo(n,r)&&mo(r,n)&&(e.push(n.i,t.i,r.i),go(t),go(t.next),t=i=r),t=t.next}while(t!==i);return yr(t)}function Qv(i,e,t,n,r,s){let a=i;do{let c=a.next.next;for(;c!==a.prev;){if(a.i!==c.i&&lx(a,c)){let u=$f(a,c);a=yr(a,a.next),u=yr(u,u.next),po(a,e,t,n,r,s,0),po(u,e,t,n,r,s,0);return}c=c.next}a=a.next}while(a!==i)}function ex(i,e,t,n){let r=[];for(let s=0,a=e.length;s<a;s++){let c=e[s]*n,u=s<a-1?e[s+1]*n:i.length,d=Vf(i,c,u,n,!1);d===d.next&&(d.steiner=!0),r.push(ax(d))}r.sort(tx);for(let s=0;s<r.length;s++)t=nx(r[s],t);return t}function tx(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=n-r}return t}function nx(i,e){let t=ix(i,e);if(!t)return e;let n=$f(t,i);return yr(n,n.next),yr(t,t.next)}function ix(i,e){let t=e,n=i.x,r=i.y,s=-1/0,a;if(hs(i,t))return t;do{if(hs(i,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let _=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(_<=n&&_>s&&(s=_,a=t.x<t.next.x?t:t.next,_===n))return a}t=t.next}while(t!==e);if(!a)return null;let c=a,u=a.x,d=a.y,f=1/0;t=a;do{if(n>=t.x&&t.x>=u&&n!==t.x&&Wf(r<d?n:s,r,u,d,r<d?s:n,r,t.x,t.y)){let _=Math.abs(r-t.y)/(n-t.x);mo(t,i)&&(_<f||_===f&&(t.x>a.x||t.x===a.x&&rx(a,t)))&&(a=t,f=_)}t=t.next}while(t!==c);return a}function rx(i,e){return Qt(i.prev,i,e.prev)<0&&Qt(e.next,i,i.next)<0}function sx(i,e,t,n){let r=i;do r.z===0&&(r.z=xu(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,ox(r)}function ox(i){let e,t=1;do{let n=i,r;i=null;let s=null;for(e=0;n;){e++;let a=n,c=0;for(let d=0;d<t&&(c++,a=a.nextZ,!!a);d++);let u=t;for(;c>0||u>0&&a;)c!==0&&(u===0||!a||n.z<=a.z)?(r=n,n=n.nextZ,c--):(r=a,a=a.nextZ,u--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;n=a}s.nextZ=null,t*=2}while(e>1);return i}function xu(i,e,t,n,r){return i=(i-t)*r|0,e=(e-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function ax(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Wf(i,e,t,n,r,s,a,c){return(r-a)*(e-c)>=(i-a)*(s-c)&&(i-a)*(n-c)>=(t-a)*(e-c)&&(t-a)*(s-c)>=(r-a)*(n-c)}function Xs(i,e,t,n,r,s,a,c){return!(i===a&&e===c)&&Wf(i,e,t,n,r,s,a,c)}function lx(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!cx(i,e)&&(mo(i,e)&&mo(e,i)&&ux(i,e)&&(Qt(i.prev,i,e.prev)||Qt(i,e.prev,e))||hs(i,e)&&Qt(i.prev,i,i.next)>0&&Qt(e.prev,e,e.next)>0)}function Qt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function hs(i,e){return i.x===e.x&&i.y===e.y}function Xf(i,e,t,n){let r=Ba(Qt(i,e,t)),s=Ba(Qt(i,e,n)),a=Ba(Qt(t,n,i)),c=Ba(Qt(t,n,e));return!!(r!==s&&a!==c||r===0&&Oa(i,t,e)||s===0&&Oa(i,n,e)||a===0&&Oa(t,i,n)||c===0&&Oa(t,e,n))}function Oa(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Ba(i){return i>0?1:i<0?-1:0}function cx(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Xf(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function mo(i,e){return Qt(i.prev,i,i.next)<0?Qt(i,e,i.next)>=0&&Qt(i,i.prev,e)>=0:Qt(i,e,i.prev)<0||Qt(i,i.next,e)<0}function ux(i,e){let t=i,n=!1,r=(i.x+e.x)/2,s=(i.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function $f(i,e){let t=yu(i.i,i.x,i.y),n=yu(e.i,e.x,e.y),r=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function Wd(i,e,t,n){let r=yu(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function go(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function yu(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function hx(i,e,t,n){let r=0;for(let s=e,a=t-n;s<t;s+=n)r+=(i[a]-i[s])*(i[s+1]+i[a+1]),a=s;return r}var Mu=class{static triangulate(e,t,n=2){return Zv(e,t,n)}},di=class i{static area(e){let t=e.length,n=0;for(let r=t-1,s=0;s<t;r=s++)n+=e[r].x*e[s].y-e[s].x*e[r].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],r=[],s=[];Xd(e),$d(n,e);let a=e.length;t.forEach(Xd);for(let u=0;u<t.length;u++)r.push(a),a+=t[u].length,$d(n,t[u]);let c=Mu.triangulate(n,r);for(let u=0;u<c.length;u+=3)s.push(c.slice(u,u+3));return s}};function Xd(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function $d(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var ds=class i extends qt{constructor(e=new Jn([new Ce(.5,.5),new Ce(-.5,.5),new Ce(-.5,-.5),new Ce(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],s=[];for(let c=0,u=e.length;c<u;c++){let d=e[c];a(d)}this.setAttribute("position",new ft(r,3)),this.setAttribute("uv",new ft(s,2)),this.computeVertexNormals();function a(c){let u=[],d=t.curveSegments!==void 0?t.curveSegments:12,f=t.steps!==void 0?t.steps:1,_=t.depth!==void 0?t.depth:1,m=t.bevelEnabled!==void 0?t.bevelEnabled:!0,g=t.bevelThickness!==void 0?t.bevelThickness:.2,M=t.bevelSize!==void 0?t.bevelSize:g-.1,C=t.bevelOffset!==void 0?t.bevelOffset:0,v=t.bevelSegments!==void 0?t.bevelSegments:3,S=t.extrudePath,E=t.UVGenerator!==void 0?t.UVGenerator:dx,P,T=!1,D,A,y,b;if(S){P=S.getSpacedPoints(f),T=!0,m=!1;let Me=S.isCatmullRomCurve3?S.closed:!1;D=S.computeFrenetFrames(f,Me),A=new J,y=new J,b=new J}m||(v=0,g=0,M=0,C=0);let k=c.extractPoints(d),N=k.shape,z=k.holes;!di.isClockWise(N)&&(N=N.reverse());for(let Me=0,Fe=z.length;Me<Fe;Me++){let Ue=z[Me];di.isClockWise(Ue)&&(z[Me]=Ue.reverse())}function V(Me){let Ue=10000000000000001e-36,qe=Me[0];for(let Be=1;Be<=Me.length;Be++){let dt=Be%Me.length,et=Me[dt],Mt=et.x-qe.x,pt=et.y-qe.y,wt=Mt*Mt+pt*pt,j=Math.max(Math.abs(et.x),Math.abs(et.y),Math.abs(qe.x),Math.abs(qe.y)),Bt=Ue*j*j;if(wt<=Bt){Me.splice(dt,1),Be--;continue}qe=et}}V(N),z.forEach(V);let G=z.length,X=N;for(let Me=0;Me<G;Me++){let Fe=z[Me];N=N.concat(Fe)}function Y(Me,Fe,Ue){return Fe||ut("ExtrudeGeometry: vec does not exist"),Me.clone().addScaledVector(Fe,Ue)}let W=N.length;function te(Me,Fe,Ue){let qe,Be,dt,et=Me.x-Fe.x,Mt=Me.y-Fe.y,pt=Ue.x-Me.x,wt=Ue.y-Me.y,j=et*et+Mt*Mt,Bt=et*wt-Mt*pt;if(Math.abs(Bt)>Number.EPSILON){let at=Math.sqrt(j),Pt=Math.sqrt(pt*pt+wt*wt),Te=Fe.x-Mt/at,xt=Fe.y+et/at,K=Ue.x-wt/Pt,ae=Ue.y+pt/Pt,F=((K-Te)*wt-(ae-xt)*pt)/(et*wt-Mt*pt);qe=Te+et*F-Me.x,Be=xt+Mt*F-Me.y;let R=qe*qe+Be*Be;if(R<=2)return new Ce(qe,Be);dt=Math.sqrt(R/2)}else{let at=!1;et>Number.EPSILON?pt>Number.EPSILON&&(at=!0):et<-Number.EPSILON?pt<-Number.EPSILON&&(at=!0):Math.sign(Mt)===Math.sign(wt)&&(at=!0),at?(qe=-Mt,Be=et,dt=Math.sqrt(j)):(qe=et,Be=Mt,dt=Math.sqrt(j/2))}return new Ce(qe/dt,Be/dt)}let re=[];for(let Me=0,Fe=X.length,Ue=Fe-1,qe=Me+1;Me<Fe;Me++,Ue++,qe++)Ue===Fe&&(Ue=0),qe===Fe&&(qe=0),re[Me]=te(X[Me],X[Ue],X[qe]);let Z=[],de,ye=re.concat();for(let Me=0,Fe=G;Me<Fe;Me++){let Ue=z[Me];de=[];for(let qe=0,Be=Ue.length,dt=Be-1,et=qe+1;qe<Be;qe++,dt++,et++)dt===Be&&(dt=0),et===Be&&(et=0),de[qe]=te(Ue[qe],Ue[dt],Ue[et]);Z.push(de),ye=ye.concat(de)}let We;if(v===0)We=di.triangulateShape(X,z);else{let Me=[],Fe=[];for(let Ue=0;Ue<v;Ue++){let qe=Ue/v,Be=g*Math.cos(qe*Math.PI/2),dt=M*Math.sin(qe*Math.PI/2)+C;for(let et=0,Mt=X.length;et<Mt;et++){let pt=Y(X[et],re[et],dt);Ke(pt.x,pt.y,-Be),qe===0&&Me.push(pt)}for(let et=0,Mt=G;et<Mt;et++){let pt=z[et];de=Z[et];let wt=[];for(let j=0,Bt=pt.length;j<Bt;j++){let at=Y(pt[j],de[j],dt);Ke(at.x,at.y,-Be),qe===0&&wt.push(at)}qe===0&&Fe.push(wt)}}We=di.triangulateShape(Me,Fe)}let fe=We.length,Re=M+C;for(let Me=0;Me<W;Me++){let Fe=m?Y(N[Me],ye[Me],Re):N[Me];T?(y.copy(D.normals[0]).multiplyScalar(Fe.x),A.copy(D.binormals[0]).multiplyScalar(Fe.y),b.copy(P[0]).add(y).add(A),Ke(b.x,b.y,b.z)):Ke(Fe.x,Fe.y,0)}for(let Me=1;Me<=f;Me++)for(let Fe=0;Fe<W;Fe++){let Ue=m?Y(N[Fe],ye[Fe],Re):N[Fe];T?(y.copy(D.normals[Me]).multiplyScalar(Ue.x),A.copy(D.binormals[Me]).multiplyScalar(Ue.y),b.copy(P[Me]).add(y).add(A),Ke(b.x,b.y,b.z)):Ke(Ue.x,Ue.y,_/f*Me)}for(let Me=v-1;Me>=0;Me--){let Fe=Me/v,Ue=g*Math.cos(Fe*Math.PI/2),qe=M*Math.sin(Fe*Math.PI/2)+C;for(let Be=0,dt=X.length;Be<dt;Be++){let et=Y(X[Be],re[Be],qe);Ke(et.x,et.y,_+Ue)}for(let Be=0,dt=z.length;Be<dt;Be++){let et=z[Be];de=Z[Be];for(let Mt=0,pt=et.length;Mt<pt;Mt++){let wt=Y(et[Mt],de[Mt],qe);T?Ke(wt.x,wt.y+P[f-1].y,P[f-1].x+Ue):Ke(wt.x,wt.y,_+Ue)}}}He(),$e();function He(){let Me=r.length/3;if(m){let Fe=0,Ue=W*Fe;for(let qe=0;qe<fe;qe++){let Be=We[qe];Ct(Be[2]+Ue,Be[1]+Ue,Be[0]+Ue)}Fe=f+v*2,Ue=W*Fe;for(let qe=0;qe<fe;qe++){let Be=We[qe];Ct(Be[0]+Ue,Be[1]+Ue,Be[2]+Ue)}}else{for(let Fe=0;Fe<fe;Fe++){let Ue=We[Fe];Ct(Ue[2],Ue[1],Ue[0])}for(let Fe=0;Fe<fe;Fe++){let Ue=We[Fe];Ct(Ue[0]+W*f,Ue[1]+W*f,Ue[2]+W*f)}}n.addGroup(Me,r.length/3-Me,0)}function $e(){let Me=r.length/3,Fe=0;De(X,Fe),Fe+=X.length;for(let Ue=0,qe=z.length;Ue<qe;Ue++){let Be=z[Ue];De(Be,Fe),Fe+=Be.length}n.addGroup(Me,r.length/3-Me,1)}function De(Me,Fe){let Ue=Me.length;for(;--Ue>=0;){let qe=Ue,Be=Ue-1;Be<0&&(Be=Me.length-1);for(let dt=0,et=f+v*2;dt<et;dt++){let Mt=W*dt,pt=W*(dt+1),wt=Fe+qe+Mt,j=Fe+Be+Mt,Bt=Fe+Be+pt,at=Fe+qe+pt;Se(wt,j,Bt,at)}}}function Ke(Me,Fe,Ue){u.push(Me),u.push(Fe),u.push(Ue)}function Ct(Me,Fe,Ue){Ne(Me),Ne(Fe),Ne(Ue);let qe=r.length/3,Be=E.generateTopUV(n,r,qe-3,qe-2,qe-1);yt(Be[0]),yt(Be[1]),yt(Be[2])}function Se(Me,Fe,Ue,qe){Ne(Me),Ne(Fe),Ne(qe),Ne(Fe),Ne(Ue),Ne(qe);let Be=r.length/3,dt=E.generateSideWallUV(n,r,Be-6,Be-3,Be-2,Be-1);yt(dt[0]),yt(dt[1]),yt(dt[3]),yt(dt[1]),yt(dt[2]),yt(dt[3])}function Ne(Me){r.push(u[Me*3+0]),r.push(u[Me*3+1]),r.push(u[Me*3+2])}function yt(Me){s.push(Me.x),s.push(Me.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return fx(t,n,e)}static fromJSON(e,t){let n=[];for(let s=0,a=e.shapes.length;s<a;s++){let c=t[e.shapes[s]];n.push(c)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new vu[r.type]().fromJSON(r)),new i(n,e.options)}},dx={generateTopUV:function(i,e,t,n,r){let s=e[t*3],a=e[t*3+1],c=e[n*3],u=e[n*3+1],d=e[r*3],f=e[r*3+1];return[new Ce(s,a),new Ce(c,u),new Ce(d,f)]},generateSideWallUV:function(i,e,t,n,r,s){let a=e[t*3],c=e[t*3+1],u=e[t*3+2],d=e[n*3],f=e[n*3+1],_=e[n*3+2],m=e[r*3],g=e[r*3+1],M=e[r*3+2],C=e[s*3],v=e[s*3+1],S=e[s*3+2];return Math.abs(c-f)<Math.abs(a-d)?[new Ce(a,1-u),new Ce(d,1-_),new Ce(m,1-M),new Ce(C,1-S)]:[new Ce(c,1-u),new Ce(f,1-_),new Ce(g,1-M),new Ce(v,1-S)]}};function fx(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){let s=i[n];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var _o=class i extends sl{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},vo=class i extends qt{constructor(e=[new Ce(0,-.5),new Ce(.5,0),new Ce(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=Tt(r,0,Math.PI*2);let s=[],a=[],c=[],u=[],d=[],f=1/t,_=new J,m=new Ce,g=new J,M=new J,C=new J,v=0,S=0;for(let E=0;E<=e.length-1;E++)switch(E){case 0:v=e[E+1].x-e[E].x,S=e[E+1].y-e[E].y,g.x=S*1,g.y=-v,g.z=S*0,C.copy(g),g.normalize(),u.push(g.x,g.y,g.z);break;case e.length-1:C.normalize(),u.push(C.x,C.y,C.z);break;default:v=e[E+1].x-e[E].x,S=e[E+1].y-e[E].y,g.x=S*1,g.y=-v,g.z=S*0,M.copy(g),g.x+=C.x,g.y+=C.y,g.z+=C.z,g.normalize(),u.push(g.x,g.y,g.z),C.copy(M)}for(let E=0;E<=t;E++){let P=n+E*f*r,T=Math.sin(P),D=Math.cos(P);for(let A=0;A<=e.length-1;A++){_.x=e[A].x*T,_.y=e[A].y,_.z=e[A].x*D,a.push(_.x,_.y,_.z),m.x=E/t,m.y=A/(e.length-1),c.push(m.x,m.y);let y=u[3*A+0]*T,b=u[3*A+1],k=u[3*A+0]*D;d.push(y,b,k)}}for(let E=0;E<t;E++)for(let P=0;P<e.length-1;P++){let T=P+E*e.length,D=T,A=T+e.length,y=T+e.length+1,b=T+1;s.push(D,A,b),s.push(y,b,A)}this.setIndex(s),this.setAttribute("position",new ft(a,3)),this.setAttribute("uv",new ft(c,2)),this.setAttribute("normal",new ft(d,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var Mr=class i extends qt{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,a=t/2,c=Math.floor(n),u=Math.floor(r),d=c+1,f=u+1,_=e/c,m=t/u,g=[],M=[],C=[],v=[];for(let S=0;S<f;S++){let E=S*m-a;for(let P=0;P<d;P++){let T=P*_-s;M.push(T,-E,0),C.push(0,0,1),v.push(P/c),v.push(1-S/u)}}for(let S=0;S<u;S++)for(let E=0;E<c;E++){let P=E+d*S,T=E+d*(S+1),D=E+1+d*(S+1),A=E+1+d*S;g.push(P,T,A),g.push(T,D,A)}this.setIndex(g),this.setAttribute("position",new ft(M,3)),this.setAttribute("normal",new ft(C,3)),this.setAttribute("uv",new ft(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},xo=class i extends qt{constructor(e=.5,t=1,n=32,r=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:s,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let c=[],u=[],d=[],f=[],_=e,m=(t-e)/r,g=new J,M=new Ce;for(let C=0;C<=r;C++){for(let v=0;v<=n;v++){let S=s+v/n*a;g.x=_*Math.cos(S),g.y=_*Math.sin(S),u.push(g.x,g.y,g.z),d.push(0,0,1),M.x=(g.x/t+1)/2,M.y=(g.y/t+1)/2,f.push(M.x,M.y)}_+=m}for(let C=0;C<r;C++){let v=C*(n+1);for(let S=0;S<n;S++){let E=S+v,P=E,T=E+n+1,D=E+n+2,A=E+1;c.push(P,T,A),c.push(T,D,A)}}this.setIndex(c),this.setAttribute("position",new ft(u,3)),this.setAttribute("normal",new ft(d,3)),this.setAttribute("uv",new ft(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Sr=class i extends qt{constructor(e=new Jn([new Ce(0,.5),new Ce(-.5,-.5),new Ce(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],r=[],s=[],a=[],c=0,u=0;if(Array.isArray(e)===!1)d(e);else for(let f=0;f<e.length;f++)d(e[f]),this.addGroup(c,u,f),c+=u,u=0;this.setIndex(n),this.setAttribute("position",new ft(r,3)),this.setAttribute("normal",new ft(s,3)),this.setAttribute("uv",new ft(a,2));function d(f){let _=r.length/3,m=f.extractPoints(t),g=m.shape,M=m.holes;di.isClockWise(g)===!1&&(g=g.reverse());for(let v=0,S=M.length;v<S;v++){let E=M[v];di.isClockWise(E)===!0&&(M[v]=E.reverse())}let C=di.triangulateShape(g,M);for(let v=0,S=M.length;v<S;v++){let E=M[v];g=g.concat(E)}for(let v=0,S=g.length;v<S;v++){let E=g[v];r.push(E.x,E.y,0),s.push(0,0,1),a.push(E.x,E.y)}for(let v=0,S=C.length;v<S;v++){let E=C[v],P=E[0]+_,T=E[1]+_,D=E[2]+_;n.push(P,T,D),u+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return px(t,e)}static fromJSON(e,t){let n=[];for(let r=0,s=e.shapes.length;r<s;r++){let a=t[e.shapes[r]];n.push(a)}return new i(n,e.curveSegments)}};function px(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let r=i[t];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e}var br=class i extends qt{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,a=0,c=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:a,thetaLength:c},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let u=Math.min(a+c,Math.PI),d=0,f=[],_=new J,m=new J,g=[],M=[],C=[],v=[];for(let S=0;S<=n;S++){let E=[],P=S/n,T=a+P*c,D=e*Math.cos(T),A=Math.sqrt(e*e-D*D),y=0;S===0&&a===0?y=.5/t:S===n&&u===Math.PI&&(y=-.5/t);for(let b=0;b<=t;b++){let k=b/t,N=r+k*s;_.x=-A*Math.cos(N),_.y=D,_.z=A*Math.sin(N),M.push(_.x,_.y,_.z),m.copy(_).normalize(),C.push(m.x,m.y,m.z),v.push(k+y,1-P),E.push(d++)}f.push(E)}for(let S=0;S<n;S++)for(let E=0;E<t;E++){let P=f[S][E+1],T=f[S][E],D=f[S+1][E],A=f[S+1][E+1];(S!==0||a>0)&&g.push(P,T,A),(S!==n-1||u<Math.PI)&&g.push(T,D,A)}this.setIndex(g),this.setAttribute("position",new ft(M,3)),this.setAttribute("normal",new ft(C,3)),this.setAttribute("uv",new ft(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var yo=class extends _i{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new gt(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};function Pr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];if(qd(r))r.isRenderTargetTexture?(ht("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone();else if(Array.isArray(r))if(qd(r[0])){let s=[];for(let a=0,c=r.length;a<c;a++)s[a]=r[a].clone();e[t][n]=s}else e[t][n]=r.slice();else e[t][n]=r}}return e}function Mn(i){let e={};for(let t=0;t<i.length;t++){let n=Pr(i[t]);for(let r in n)e[r]=n[r]}return e}function qd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function mx(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function th(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Lt.workingColorSpace}var qf={clone:Pr,merge:Mn},gx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,_x=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,xi=class extends _i{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=gx,this.fragmentShader=_x,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Pr(e.uniforms),this.uniformsGroups=mx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case"t":this.uniforms[n].value=t[r.value]||null;break;case"c":this.uniforms[n].value=new gt().setHex(r.value);break;case"v2":this.uniforms[n].value=new Ce().fromArray(r.value);break;case"v3":this.uniforms[n].value=new J().fromArray(r.value);break;case"v4":this.uniforms[n].value=new $t().fromArray(r.value);break;case"m3":this.uniforms[n].value=new mt().fromArray(r.value);break;case"m4":this.uniforms[n].value=new rt().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},hl=class extends xi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ln=class extends _i{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new gt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ko,this.normalScale=new Ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Mo=class extends _i{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ko,this.normalScale=new Ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mi,this.combine=wl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},fs=class extends _i{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Af,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},dl=class extends _i{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Zr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function ka(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ji=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];e:{t:{let a;n:{i:if(!(e<r)){for(let c=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===c)break;if(s=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=s)){let c=t[1];e<c&&(n=2,s=c);for(let u=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===u)break;if(r=s,s=t[--n-1],e>=s)break t}a=n,n=0;break n}break e}for(;n<a;){let c=n+a>>>1;e<t[c]?a=c:n=c+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},fl=class extends ji{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:mu,endingEnd:mu}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,a=e+1,c=r[s],u=r[a];if(c===void 0)switch(this.getSettings_().endingStart){case gu:s=e,c=2*t-n;break;case _u:s=r.length-2,c=t+r[s]-r[s+1];break;default:s=e,c=n}if(u===void 0)switch(this.getSettings_().endingEnd){case gu:a=e,u=2*n-t;break;case _u:a=1,u=n+r[1]-r[0];break;default:a=e-1,u=t}let d=(n-t)*.5,f=this.valueSize;this._weightPrev=d/(t-c),this._weightNext=d/(u-n),this._offsetPrev=s*f,this._offsetNext=a*f}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,c=this.valueSize,u=e*c,d=u-c,f=this._offsetPrev,_=this._offsetNext,m=this._weightPrev,g=this._weightNext,M=(n-t)/(r-t),C=M*M,v=C*M,S=-m*v+2*m*C-m*M,E=(1+m)*v+(-1.5-2*m)*C+(-.5+m)*M+1,P=(-1-g)*v+(1.5+g)*C+.5*M,T=g*v-g*C;for(let D=0;D!==c;++D)s[D]=S*a[f+D]+E*a[d+D]+P*a[u+D]+T*a[_+D];return s}},pl=class extends ji{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,c=this.valueSize,u=e*c,d=u-c,f=(n-t)/(r-t),_=1-f;for(let m=0;m!==c;++m)s[m]=a[d+m]*_+a[u+m]*f;return s}},ml=class extends ji{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},gl=class extends ji{interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,c=this.valueSize,u=e*c,d=u-c,f=this.inTangents,_=this.outTangents;if(!f||!_){let M=(n-t)/(r-t),C=1-M;for(let v=0;v!==c;++v)s[v]=a[d+v]*C+a[u+v]*M;return s}let m=c*2,g=e-1;for(let M=0;M!==c;++M){let C=a[d+M],v=a[u+M],S=g*m+M*2,E=_[S],P=_[S+1],T=e*m+M*2,D=f[T],A=f[T+1],y=xx(n,t,E,D,r);s[M]=Yf(y,C,P,A,v)}return s}};function Yf(i,e,t,n,r){let s=1-i;return s*s*s*e+3*s*s*i*t+3*s*i*i*n+i*i*i*r}function vx(i,e,t,n,r){let s=1-i;return 3*s*s*(t-e)+6*s*i*(n-t)+3*i*i*(r-n)}function xx(i,e,t,n,r){let s=(i-e)/(r-e);for(let a=0;a<8;a++){let c=Yf(s,e,t,n,r)-i;if(Math.abs(c)<1e-10)break;let u=vx(s,e,t,n,r);if(Math.abs(u)<1e-10)break;s=Math.max(0,Math.min(1,s-c/u))}return s}var On=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Zr(t,this.TimeBufferType),this.values=Zr(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Zr(e.times,Array),values:Zr(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r),ka(e.settings)&&(n.settings={inTangents:Zr(e.settings.inTangents,Array),outTangents:Zr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ml(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new pl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new fl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new gl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Js:t=this.InterpolantFactoryMethodDiscrete;break;case el:t=this.InterpolantFactoryMethodLinear;break;case Va:t=this.InterpolantFactoryMethodSmooth;break;case pu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ht("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Js;case this.InterpolantFactoryMethodLinear:return el;case this.InterpolantFactoryMethodSmooth:return Va;case this.InterpolantFactoryMethodBezier:return pu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;ka(this.settings)&&(Yd(this.settings.inTangents,e),Yd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;ka(this.settings)&&(Zd(this.settings.inTangents,e),Zd(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,s=0,a=r-1;for(;s!==r&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let c=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*c,a*c)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ut("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(ut("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let c=0;c!==s;c++){let u=n[c];if(typeof u=="number"&&isNaN(u)){ut("KeyframeTrack: Time is not a valid number.",this,c,u),e=!1;break}if(a!==null&&a>u){ut("KeyframeTrack: Out of order keys.",this,c,u,a),e=!1;break}a=u}if(r!==void 0&&ov(r))for(let c=0,u=r.length;c!==u;++c){let d=r[c];if(isNaN(d)){ut("KeyframeTrack: Value is not a valid number.",this,c,d),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Va,s=e.length-1,a=1;for(let c=1;c<s;++c){let u=!1,d=e[c],f=e[c+1];if(d!==f&&(c!==1||d!==e[0]))if(r)u=!0;else{let _=c*n,m=_-n,g=_+n;for(let M=0;M!==n;++M){let C=t[_+M];if(C!==t[m+M]||C!==t[g+M]){u=!0;break}}}if(u){if(c!==a){e[a]=e[c];let _=c*n,m=a*n;for(let g=0;g!==n;++g)t[m+g]=t[_+g]}++a}}if(s>0){e[a]=e[s];for(let c=s*n,u=a*n,d=0;d!==n;++d)t[u+d]=t[c+d];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,ka(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function Yd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Zd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}On.prototype.ValueTypeName="";On.prototype.TimeBufferType=Float32Array;On.prototype.ValueBufferType=Float32Array;On.prototype.DefaultInterpolation=el;var Qi=class extends On{constructor(e,t,n){super(e,t,n)}};Qi.prototype.ValueTypeName="bool";Qi.prototype.ValueBufferType=Array;Qi.prototype.DefaultInterpolation=Js;Qi.prototype.InterpolantFactoryMethodLinear=void 0;Qi.prototype.InterpolantFactoryMethodSmooth=void 0;var _l=class extends On{constructor(e,t,n,r){super(e,t,n,r)}};_l.prototype.ValueTypeName="color";var vl=class extends On{constructor(e,t,n,r){super(e,t,n,r)}};vl.prototype.ValueTypeName="number";var xl=class extends ji{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,c=this.valueSize,u=(n-t)/(r-t),d=e*c;for(let f=d+c;d!==f;d+=4)En.slerpFlat(s,0,a,d-c,a,d,u);return s}},So=class extends On{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new xl(this.times,this.values,this.getValueSize(),e)}};So.prototype.ValueTypeName="quaternion";So.prototype.InterpolantFactoryMethodSmooth=void 0;var er=class extends On{constructor(e,t,n){super(e,t,n)}};er.prototype.ValueTypeName="string";er.prototype.ValueBufferType=Array;er.prototype.DefaultInterpolation=Js;er.prototype.InterpolantFactoryMethodLinear=void 0;er.prototype.InterpolantFactoryMethodSmooth=void 0;var yl=class extends On{constructor(e,t,n,r){super(e,t,n,r)}};yl.prototype.ValueTypeName="vector";var Ml=class{constructor(e,t,n){let r=this,s=!1,a=0,c=0,u,d=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(f){c++,s===!1&&r.onStart!==void 0&&r.onStart(f,a,c),s=!0},this.itemEnd=function(f){a++,r.onProgress!==void 0&&r.onProgress(f,a,c),a===c&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(f){r.onError!==void 0&&r.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),u?u(f):f},this.setURLModifier=function(f){return u=f,this},this.addHandler=function(f,_){return d.push(f,_),this},this.removeHandler=function(f){let _=d.indexOf(f);return _!==-1&&d.splice(_,2),this},this.getHandler=function(f){for(let _=0,m=d.length;_<m;_+=2){let g=d[_],M=d[_+1];if(g.global&&(g.lastIndex=0),g.test(f))return M}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Zf=new Ml,Sl=class{constructor(e){this.manager=e!==void 0?e:Zf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Sl.DEFAULT_MATERIAL_NAME="__DEFAULT";var ps=class extends yn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new gt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},bo=class extends ps{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(yn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new gt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},fu=new rt,Jd=new J,Kd=new J,wo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ce(512,512),this.mapType=Cn,this.map=null,this.mapPass=null,this.matrix=new rt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ji,this._frameExtents=new Ce(1,1),this._viewportCount=1,this._viewports=[new $t(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Jd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Jd),Kd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Kd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){fu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(fu,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,a=r?r.z/s.x:1,c=r?r.w/s.y:1,u=r?r.x/s.x:0,d=r?r.y/s.y:0;e.coordinateSystem===es||e.reversedDepth?t.set(.5*a,0,0,.5*a+u,0,.5*c,0,.5*c+d,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+u,0,.5*c,0,.5*c+d,0,0,.5,.5,0,0,0,1),t.multiply(fu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},za=new J,Ha=new En,ci=new J,Eo=class extends yn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new rt,this.projectionMatrix=new rt,this.projectionMatrixInverse=new rt,this.coordinateSystem=Hn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(za,Ha,ci),ci.x===1&&ci.y===1&&ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(za,Ha,ci.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(za,Ha,ci),ci.x===1&&ci.y===1&&ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(za,Ha,ci.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},Yi=new J,jd=new Ce,Qd=new Ce,xn=class extends Eo{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ns*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan($s*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ns*2*Math.atan(Math.tan($s*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Yi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Yi.x,Yi.y).multiplyScalar(-e/Yi.z),Yi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Yi.x,Yi.y).multiplyScalar(-e/Yi.z)}getViewSize(e,t){return this.getViewBounds(e,jd,Qd),t.subVectors(Qd,jd)}setViewOffset(e,t,n,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan($s*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let u=a.fullWidth,d=a.fullHeight;s+=a.offsetX*r/u,t-=a.offsetY*n/d,r*=a.width/u,n*=a.height/d}let c=this.filmOffset;c!==0&&(s+=e*c/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Su=class extends wo{constructor(){super(new xn(90,1,.5,500)),this.isPointLightShadow=!0}},To=class extends ps{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new Su}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Ao=class extends Eo{constructor(e=-1,t=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,a=n+e,c=r+t,u=r-t;if(this.view!==null&&this.view.enabled){let d=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=d*this.view.offsetX,a=s+d*this.view.width,c-=f*this.view.offsetY,u=c-f*this.view.height}this.projectionMatrix.makeOrthographic(s,a,c,u,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},bu=class extends wo{constructor(){super(new Ao(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ro=class extends ps{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(yn.DEFAULT_UP),this.updateMatrix(),this.target=new yn,this.shadow=new bu}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Jr=-90,Kr=1,ms=class extends yn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new xn(Jr,Kr,e,t);r.layers=this.layers,this.add(r);let s=new xn(Jr,Kr,e,t);s.layers=this.layers,this.add(s);let a=new xn(Jr,Kr,e,t);a.layers=this.layers,this.add(a);let c=new xn(Jr,Kr,e,t);c.layers=this.layers,this.add(c);let u=new xn(Jr,Kr,e,t);u.layers=this.layers,this.add(u);let d=new xn(Jr,Kr,e,t);d.layers=this.layers,this.add(d)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,a,c,u]=t;for(let d of t)this.remove(d);if(e===Hn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),c.up.set(0,1,0),c.lookAt(0,0,1),u.up.set(0,1,0),u.lookAt(0,0,-1);else if(e===es)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),c.up.set(0,-1,0),c.lookAt(0,0,1),u.up.set(0,-1,0),u.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let d of t)this.add(d),d.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,c,u,d,f]=this.children,_=e.getRenderTarget(),m=e.getActiveCubeFace(),g=e.getActiveMipmapLevel(),M=e.xr.enabled;e.xr.enabled=!1;let C=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let v=!1;e.isWebGLRenderer===!0?v=e.state.buffers.depth.getReversed():v=e.reversedDepthBuffer,e.setRenderTarget(n,0,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,1,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,3,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(n,4,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),n.texture.mipmapsAutoUpdate=C,e.setRenderTarget(n,5,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),e.setRenderTarget(_,m,g),e.xr.enabled=M,n.texture.needsPMREMUpdate=!0}},bl=class extends xn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var nh="\\[\\]\\.:\\/",yx=new RegExp("["+nh+"]","g"),ih="[^"+nh+"]",Mx="[^"+nh.replace("\\.","")+"]",Sx=/((?:WC+[\/:])*)/.source.replace("WC",ih),bx=/(WCOD+)?/.source.replace("WCOD",Mx),wx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ih),Ex=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ih),Tx=new RegExp("^"+Sx+bx+wx+Ex+"$"),Ax=["material","materials","bones","map"],Ga=["__proto__","constructor","prototype"],wu=class{constructor(e,t,n){let r=n||Jt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Jt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(yx,"")}static parseTrackName(e){let t=Tx.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);Ax.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let c=s[a];if(c.name===t||c.uuid===t)return c;let u=n(c.children);if(u)return u}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ht("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ga.includes(n)||Ga.includes(t.objectIndex)||Ga.includes(r)||Ga.includes(s)){ut("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let d=t.objectIndex;switch(n){case"materials":if(!e.material){ut("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ut("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ut("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let f=0;f<e.length;f++)if(e[f].name===d){d=f;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ut("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ut("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){ut("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(d!==void 0){if(e[d]===void 0){ut("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[d]}}let a=e[r];if(a===void 0){let d=t.nodeName;ut("PropertyBinding: Trying to update property for track: "+d+"."+r+" but it wasn't found.",e);return}let c=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?c=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(c=this.Versioning.MatrixWorldNeedsUpdate);let u=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){ut("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ut("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}if(a[s]===void 0){ut("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}u=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(u=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(u=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[u],this.setValue=this.SetterByBindingTypeAndVersioning[u][c]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Jt.Composite=wu;Jt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Jt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Jt.prototype.GetterByBindingType=[Jt.prototype._getValue_direct,Jt.prototype._getValue_array,Jt.prototype._getValue_arrayElement,Jt.prototype._getValue_toArray];Jt.prototype.SetterByBindingTypeAndVersioning=[[Jt.prototype._setValue_direct,Jt.prototype._setValue_direct_setNeedsUpdate,Jt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Jt.prototype._setValue_array,Jt.prototype._setValue_array_setNeedsUpdate,Jt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Jt.prototype._setValue_arrayElement,Jt.prototype._setValue_arrayElement_setNeedsUpdate,Jt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Jt.prototype._setValue_fromArray,Jt.prototype._setValue_fromArray_setNeedsUpdate,Jt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ow=new Float32Array(1);var ef=new rt,Co=class{constructor(e,t,n=0,r=1/0){this.ray=new no(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new rs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):ut("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return ef.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ef),this}intersectObject(e,t=!0,n=[]){return Eu(e,this,n,t),n.sort(tf),n}intersectObjects(e,t=!0,n=[]){for(let r=0,s=e.length;r<s;r++)Eu(e[r],this,n,t);return n.sort(tf),n}};function tf(i,e){return i.distance-e.distance}function Eu(i,e,t,n){let r=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(r=!1),r===!0&&n===!0){let s=i.children;for(let a=0,c=s.length;a<c;a++)Eu(s[a],e,t,!0)}}var Tu=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=r,this}};function rh(i,e,t,n){let r=Rx(n);switch(t){case Xu:return i*e;case Cl:return i*e/r.components*r.byteLength;case Pl:return i*e/r.components*r.byteLength;case ir:return i*e*2/r.components*r.byteLength;case Il:return i*e*2/r.components*r.byteLength;case $u:return i*e*3/r.components*r.byteLength;case Qn:return i*e*4/r.components*r.byteLength;case Ll:return i*e*4/r.components*r.byteLength;case Do:case Fo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case No:case Uo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Fl:case Ul:return Math.max(i,16)*Math.max(e,8)/4;case Dl:case Nl:return Math.max(i,8)*Math.max(e,8)/2;case Ol:case Bl:case zl:case Hl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case kl:case Oo:case Gl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Vl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Wl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Xl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case $l:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ql:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Yl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Zl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Jl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Kl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case jl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ql:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case ec:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case tc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case nc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case ic:case rc:case sc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case oc:case ac:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Bo:case lc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Rx(i){switch(i){case Cn:case Hu:return{byteLength:1,components:1};case vs:case Gu:case jn:return{byteLength:2,components:1};case Al:case Rl:return{byteLength:2,components:4};case Kn:case Tl:case Rn:return{byteLength:4,components:1};case Vu:case Wu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ht("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function _p(){let i=null,e=!1,t=null,n=null;function r(s,a){n=i.requestAnimationFrame(r),t(s,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function Nx(i){let e=new WeakMap;function t(u,d){let f=u.array,_=u.usage,m=f.byteLength,g=i.createBuffer();i.bindBuffer(d,g),i.bufferData(d,f,_),u.onUploadCallback();let M;if(f instanceof Float32Array)M=i.FLOAT;else if(typeof Float16Array<"u"&&f instanceof Float16Array)M=i.HALF_FLOAT;else if(f instanceof Uint16Array)M=i.UNSIGNED_SHORT;else if(f instanceof Int16Array)M=i.SHORT;else if(f instanceof Uint32Array)M=i.UNSIGNED_INT;else if(f instanceof Int32Array)M=i.INT;else if(f instanceof Int8Array)M=i.BYTE;else if(f instanceof Uint8Array)M=i.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)M=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:g,type:M,bytesPerElement:f.BYTES_PER_ELEMENT,version:u.version,size:m}}function n(u,d,f){let _=d.array,m=d.updateRanges;if(i.bindBuffer(f,u),m.length===0)i.bufferSubData(f,0,_);else{m.sort(r);let g=0;for(let M=1;M<m.length;M++){let C=m[g],v=m[M];v.start<=C.start+C.count+1?C.count=Math.max(C.count,v.start+v.count-C.start):(++g,m[g]=v)}m.length=g+1;for(let M=0,C=m.length;M<C;M++){let v=m[M];i.bufferSubData(f,v.start*_.BYTES_PER_ELEMENT,_,v.start,v.count)}d.clearUpdateRanges()}d.onUploadCallback()}function r(u,d){return u.start-d.start}function s(u){return u.isInterleavedBufferAttribute&&(u=u.data),e.get(u)}function a(u){u.isInterleavedBufferAttribute&&(u=u.data);let d=e.get(u);d&&(i.deleteBuffer(d.buffer),e.delete(u))}function c(u,d){if(u.isInterleavedBufferAttribute&&(u=u.data),u.isGLBufferAttribute){let _=e.get(u);(!_||_.version<u.version)&&e.set(u,{buffer:u.buffer,type:u.type,bytesPerElement:u.elementSize,version:u.version});return}let f=e.get(u);if(f===void 0)e.set(u,t(u,d));else if(f.version<u.version){if(f.size!==u.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(f.buffer,u,d),f.version=u.version}}return{get:s,remove:a,update:c}}var Ux=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ox=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Bx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,kx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,zx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Hx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Gx=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Vx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Wx=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Xx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,$x=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,qx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Yx=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Zx=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Jx=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Kx=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,jx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Qx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ey=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ty=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,ny=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,iy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ry=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,sy=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,oy=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,ay=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ly=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,cy=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,uy=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,hy="gl_FragColor = linearToOutputTexel( gl_FragColor );",dy=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,fy=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,py=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,my=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,gy=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,_y=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,vy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,xy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,yy=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,My=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Sy=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,by=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,wy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ey=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ty=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,Ay=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Ry=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Cy=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Py=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Iy=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ly=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Dy=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Fy=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Ny=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Uy=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Oy=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,By=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ky=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Gy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Vy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Wy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Xy=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,$y=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,qy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Yy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Zy=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Jy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ky=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,jy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,eM=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,tM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,nM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,iM=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,rM=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,sM=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,oM=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,aM=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,lM=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,cM=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,uM=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,hM=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,dM=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,fM=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,pM=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,mM=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,gM=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,_M=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,vM=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,xM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,yM=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,MM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,SM=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,bM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,wM=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,EM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,TM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,AM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,RM=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,CM=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,PM=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,IM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,LM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,DM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,FM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,NM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,UM=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,OM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,BM=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,HM=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,GM=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,VM=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,WM=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,XM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,$M=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qM=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,YM=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,ZM=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,JM=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,KM=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,jM=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,QM=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,eS=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,tS=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,nS=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,iS=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,rS=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,sS=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,oS=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,aS=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,lS=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,cS=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,uS=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,hS=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,dS=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,fS=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,pS=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,At={alphahash_fragment:Ux,alphahash_pars_fragment:Ox,alphamap_fragment:Bx,alphamap_pars_fragment:kx,alphatest_fragment:zx,alphatest_pars_fragment:Hx,aomap_fragment:Gx,aomap_pars_fragment:Vx,batching_pars_vertex:Wx,batching_vertex:Xx,begin_vertex:$x,beginnormal_vertex:qx,bsdfs:Yx,iridescence_fragment:Zx,bumpmap_pars_fragment:Jx,clipping_planes_fragment:Kx,clipping_planes_pars_fragment:jx,clipping_planes_pars_vertex:Qx,clipping_planes_vertex:ey,color_fragment:ty,color_pars_fragment:ny,color_pars_vertex:iy,color_vertex:ry,common:sy,defaultnormal_vertex:oy,displacementmap_pars_vertex:ay,displacementmap_vertex:ly,emissivemap_fragment:cy,emissivemap_pars_fragment:uy,colorspace_fragment:hy,colorspace_pars_fragment:dy,envmap_fragment:fy,envmap_common_pars_fragment:py,envmap_pars_fragment:my,envmap_pars_vertex:gy,envmap_physical_pars_fragment:Ay,envmap_vertex:_y,fog_vertex:vy,fog_pars_vertex:xy,fog_fragment:yy,fog_pars_fragment:My,gradientmap_pars_fragment:Sy,lightmap_pars_fragment:by,lights_lambert_fragment:wy,lights_lambert_pars_fragment:Ey,lights_pars_begin:Ty,lights_toon_fragment:Ry,lights_toon_pars_fragment:Cy,lights_phong_fragment:Py,lights_phong_pars_fragment:Iy,lights_physical_fragment:Ly,lights_physical_pars_fragment:Dy,lights_fragment_begin:Fy,lights_fragment_maps:Ny,lights_fragment_end:Uy,lightprobes_pars_fragment:Oy,logdepthbuf_fragment:By,logdepthbuf_pars_fragment:ky,logdepthbuf_pars_vertex:zy,logdepthbuf_vertex:Hy,map_fragment:Gy,map_pars_fragment:Vy,map_particle_fragment:Wy,map_particle_pars_fragment:Xy,metalnessmap_fragment:$y,metalnessmap_pars_fragment:qy,morphinstance_vertex:Yy,morphcolor_vertex:Zy,morphnormal_vertex:Jy,morphtarget_pars_vertex:Ky,morphtarget_vertex:jy,normal_fragment_begin:Qy,normal_fragment_maps:eM,normal_pars_fragment:tM,normal_pars_vertex:nM,normal_vertex:iM,normalmap_pars_fragment:rM,clearcoat_normal_fragment_begin:sM,clearcoat_normal_fragment_maps:oM,clearcoat_pars_fragment:aM,iridescence_pars_fragment:lM,opaque_fragment:cM,packing:uM,premultiplied_alpha_fragment:hM,project_vertex:dM,dithering_fragment:fM,dithering_pars_fragment:pM,roughnessmap_fragment:mM,roughnessmap_pars_fragment:gM,shadowmap_pars_fragment:_M,shadowmap_pars_vertex:vM,shadowmap_vertex:xM,shadowmask_pars_fragment:yM,skinbase_vertex:MM,skinning_pars_vertex:SM,skinning_vertex:bM,skinnormal_vertex:wM,specularmap_fragment:EM,specularmap_pars_fragment:TM,tonemapping_fragment:AM,tonemapping_pars_fragment:RM,transmission_fragment:CM,transmission_pars_fragment:PM,uv_pars_fragment:IM,uv_pars_vertex:LM,uv_vertex:DM,worldpos_vertex:FM,background_vert:NM,background_frag:UM,backgroundCube_vert:OM,backgroundCube_frag:BM,cube_vert:kM,cube_frag:zM,depth_vert:HM,depth_frag:GM,distance_vert:VM,distance_frag:WM,equirect_vert:XM,equirect_frag:$M,linedashed_vert:qM,linedashed_frag:YM,meshbasic_vert:ZM,meshbasic_frag:JM,meshlambert_vert:KM,meshlambert_frag:jM,meshmatcap_vert:QM,meshmatcap_frag:eS,meshnormal_vert:tS,meshnormal_frag:nS,meshphong_vert:iS,meshphong_frag:rS,meshphysical_vert:sS,meshphysical_frag:oS,meshtoon_vert:aS,meshtoon_frag:lS,points_vert:cS,points_frag:uS,shadow_vert:hS,shadow_frag:dS,sprite_vert:fS,sprite_frag:pS},Vo=class extends Nn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new ro(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new Vt(5,5,5),s=new xi({name:"CubemapFromEquirect",uniforms:Pr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:gn,blending:Er});s.uniforms.tEquirect.value=t;let a=new Ut(r,s),c=t.minFilter;return t.minFilter===Ar&&(t.minFilter=wn),new ms(1,10,this).update(e,a),t.minFilter=c,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,r);e.setRenderTarget(s)}},hc=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new ms(1,10,null),this._boxMesh=new Ut(new Vt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Oi||e.mapping===nr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Kf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Jf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,s=this._cubeCamera;r.material=n,s.renderTarget=e,s.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Kf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Jf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function dc(i,e,t){return new Vo(i,{minFilter:Ar,generateMipmaps:e,type:jn,colorSpace:Ks,depthBuffer:t})}function Ms(i,e,t){return new xi({name:i,uniforms:e,vertexShader:At.cube_vert,fragmentShader:t,side:gn,blending:Er,depthTest:!1,depthWrite:!1})}function Jf(i){return Ms(i+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Kf(i){return Ms(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var mS=256,jf=256,gS=512,ah=class{constructor(e){this._cubeMapGenerator=new hc(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,s=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,a=Math.min(Math.max(zo(6/s),16),mS),c=Math.min(2*a,jf),u=2/c,d=2/a,f=Math.max(Math.sqrt(Math.max(s*s-d*d/3-u*u/6,0)),.25*d);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=dc(a,!1,!1),n.texture.minFilter=wn);let _=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=_S());let m=this._blurMaterial.uniforms;return m.envMap.value=_.texture,m.falloff.value=-.5/(f*f),m.level.value=Math.log2(_.width/c),m.sourceSize.value=c,m.radius.value=a>16?Math.ceil(4*f/u):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,r=e.mapping===Oi||e.mapping===nr?t[0].width||t[0].image.width:t.width/8,s=Math.min(Math.max(zo(r),jf),gS);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=dc(s,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function _S(){return Ms("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Ye={common:{diffuse:{value:new gt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new mt},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new mt}},envmap:{envMap:{value:null},envMapRotation:{value:new mt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new mt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new mt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new mt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new mt},normalScale:{value:new Ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new mt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new mt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new mt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new mt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new gt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new gt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0},uvTransform:{value:new mt}},sprite:{diffuse:{value:new gt(16777215)},opacity:{value:1},center:{value:new Ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new mt},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0}}},bi={basic:{uniforms:Mn([Ye.common,Ye.specularmap,Ye.envmap,Ye.aomap,Ye.lightmap,Ye.fog]),vertexShader:At.meshbasic_vert,fragmentShader:At.meshbasic_frag},lambert:{uniforms:Mn([Ye.common,Ye.specularmap,Ye.envmap,Ye.aomap,Ye.lightmap,Ye.emissivemap,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.fog,Ye.lights,{emissive:{value:new gt(0)},envMapIntensity:{value:1}}]),vertexShader:At.meshlambert_vert,fragmentShader:At.meshlambert_frag},phong:{uniforms:Mn([Ye.common,Ye.specularmap,Ye.envmap,Ye.aomap,Ye.lightmap,Ye.emissivemap,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.fog,Ye.lights,{emissive:{value:new gt(0)},specular:{value:new gt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:At.meshphong_vert,fragmentShader:At.meshphong_frag},standard:{uniforms:Mn([Ye.common,Ye.envmap,Ye.aomap,Ye.lightmap,Ye.emissivemap,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.roughnessmap,Ye.metalnessmap,Ye.fog,Ye.lights,{emissive:{value:new gt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:At.meshphysical_vert,fragmentShader:At.meshphysical_frag},toon:{uniforms:Mn([Ye.common,Ye.aomap,Ye.lightmap,Ye.emissivemap,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.gradientmap,Ye.fog,Ye.lights,{emissive:{value:new gt(0)}}]),vertexShader:At.meshtoon_vert,fragmentShader:At.meshtoon_frag},matcap:{uniforms:Mn([Ye.common,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.fog,{matcap:{value:null}}]),vertexShader:At.meshmatcap_vert,fragmentShader:At.meshmatcap_frag},points:{uniforms:Mn([Ye.points,Ye.fog]),vertexShader:At.points_vert,fragmentShader:At.points_frag},dashed:{uniforms:Mn([Ye.common,Ye.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:At.linedashed_vert,fragmentShader:At.linedashed_frag},depth:{uniforms:Mn([Ye.common,Ye.displacementmap]),vertexShader:At.depth_vert,fragmentShader:At.depth_frag},normal:{uniforms:Mn([Ye.common,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,{opacity:{value:1}}]),vertexShader:At.meshnormal_vert,fragmentShader:At.meshnormal_frag},sprite:{uniforms:Mn([Ye.sprite,Ye.fog]),vertexShader:At.sprite_vert,fragmentShader:At.sprite_frag},background:{uniforms:{uvTransform:{value:new mt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:At.background_vert,fragmentShader:At.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new mt}},vertexShader:At.backgroundCube_vert,fragmentShader:At.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:At.cube_vert,fragmentShader:At.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:At.equirect_vert,fragmentShader:At.equirect_frag},distance:{uniforms:Mn([Ye.common,Ye.displacementmap,{referencePosition:{value:new J},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:At.distance_vert,fragmentShader:At.distance_frag},shadow:{uniforms:Mn([Ye.lights,Ye.fog,{color:{value:new gt(0)},opacity:{value:1}}]),vertexShader:At.shadow_vert,fragmentShader:At.shadow_frag}};bi.physical={uniforms:Mn([bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new mt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new mt},clearcoatNormalScale:{value:new Ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new mt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new mt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new mt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new mt},sheen:{value:0},sheenColor:{value:new gt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new mt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new mt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new mt},transmissionSamplerSize:{value:new Ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new mt},attenuationDistance:{value:0},attenuationColor:{value:new gt(0)},specularColor:{value:new gt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new mt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new mt},anisotropyVector:{value:new Ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new mt}}]),vertexShader:At.meshphysical_vert,fragmentShader:At.meshphysical_frag};var cc={r:0,b:0,g:0},vS=new rt,vp=new mt;vp.set(-1,0,0,0,1,0,0,0,1);function xS(i,e,t,n,r,s){let a=new gt(0),c=r===!0?0:1,u,d,f=null,_=0,m=null,g=new WeakMap,M=null;function C(D){let A=D.isScene===!0?D.background:null;if(A&&A.isTexture){let y=A.mapping;(y===Oi||y===nr||y===Io||y===Lo)&&D.backgroundBlurriness>0&&A.isPMREMTexture===!1?A=v(D):A=e.get(A)}return A}function v(D){let A=D.background,y=g.get(D);y===void 0&&(y={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){y.texture.removeEventListener("dispose",y.onTextureDispose),y.texture=null,y.renderTarget.dispose(),y.renderTarget=null}},g.set(D,y));let b=D.backgroundBlurriness;if(y.texture!==A||y.version!==A.pmremVersion||y.blurriness!==b){let k=A.image;if(!(k&&(A.isCubeTexture===!0?k.length===6&&k.includes(void 0)===!1:k.height>0)))return null;M===null&&(M=new ah(i)),y.renderTarget=M.fromTexture(A,b,y.renderTarget),y.texture!==A&&(y.texture!==null&&y.texture.removeEventListener("dispose",y.onTextureDispose),A.addEventListener("dispose",y.onTextureDispose),y.texture=A),y.version=A.pmremVersion,y.blurriness=b}return y.renderTarget.texture}function S(D){let A=!1,y=C(D);y===null?P(a,c):y&&y.isColor&&(P(y,1),A=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,s):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(i.autoClear||A)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function E(D,A){let y=C(A);y&&y.isCubeTexture?(d===void 0&&(d=new Ut(new Vt(1,1,1),new xi({name:"BackgroundCubeMaterial",uniforms:Pr(bi.backgroundCube.uniforms),vertexShader:bi.backgroundCube.vertexShader,fragmentShader:bi.backgroundCube.fragmentShader,side:gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(b,k,N){this.matrixWorld.copyPosition(N.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(d)),d.material.uniforms.envMap.value=y,d.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(vS.makeRotationFromEuler(A.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&d.material.uniforms.backgroundRotation.value.premultiply(vp),d.material.toneMapped=Lt.getTransfer(y.colorSpace)!==Gt,(f!==y||_!==y.version||m!==i.toneMapping)&&(d.material.needsUpdate=!0,f=y,_=y.version,m=i.toneMapping),d.layers.enableAll(),D.unshift(d,d.geometry,d.material,0,0,null)):y&&y.isTexture&&(u===void 0&&(u=new Ut(new Mr(2,2),new xi({name:"BackgroundMaterial",uniforms:Pr(bi.background.uniforms),vertexShader:bi.background.vertexShader,fragmentShader:bi.background.fragmentShader,side:tr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(u)),u.material.uniforms.t2D.value=y,u.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,u.material.toneMapped=Lt.getTransfer(y.colorSpace)!==Gt,y.matrixAutoUpdate===!0&&y.updateMatrix(),u.material.uniforms.uvTransform.value.copy(y.matrix),(f!==y||_!==y.version||m!==i.toneMapping)&&(u.material.needsUpdate=!0,f=y,_=y.version,m=i.toneMapping),u.layers.enableAll(),D.unshift(u,u.geometry,u.material,0,0,null))}function P(D,A){D.getRGB(cc,th(i)),t.buffers.color.setClear(cc.r,cc.g,cc.b,A,s)}function T(){d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),g=new WeakMap,M!==null&&(M.dispose(),M=null)}return{getClearColor:function(){return a},setClearColor:function(D,A=1){a.set(D),c=A,P(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(D){c=D,P(a,c)},render:S,addToRenderList:E,dispose:T}}function yS(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=m(null),s=r,a=!1;function c(z,B,V,G,X){let Y=!1,W=_(z,G,V,B);s!==W&&(s=W,d(s.object)),Y=g(z,G,V,X),Y&&M(z,G,V,X),X!==null&&e.update(X,i.ELEMENT_ARRAY_BUFFER),(Y||a)&&(a=!1,T(z,B,V,G),X!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(X).buffer))}function u(){return i.createVertexArray()}function d(z){return i.bindVertexArray(z)}function f(z){return i.deleteVertexArray(z)}function _(z,B,V,G){let X=G.wireframe===!0,Y=n[B.id];Y===void 0&&(Y={},n[B.id]=Y);let W=z.isInstancedMesh===!0?z.id:0,te=Y[W];te===void 0&&(te={},Y[W]=te);let re=te[V.id];re===void 0&&(re={},te[V.id]=re);let Z=re[X];return Z===void 0&&(Z=m(u()),re[X]=Z),Z}function m(z){let B=[],V=[],G=[];for(let X=0;X<t;X++)B[X]=0,V[X]=0,G[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:V,attributeDivisors:G,object:z,attributes:{},index:null}}function g(z,B,V,G){let X=s.attributes,Y=B.attributes,W=0,te=V.getAttributes();for(let re in te)if(te[re].location>=0){let de=X[re],ye=Y[re];if(ye===void 0&&(re==="instanceMatrix"&&z.instanceMatrix&&(ye=z.instanceMatrix),re==="instanceColor"&&z.instanceColor&&(ye=z.instanceColor)),de===void 0||de.attribute!==ye||ye&&de.data!==ye.data)return!0;W++}return s.attributesNum!==W||s.index!==G}function M(z,B,V,G){let X={},Y=B.attributes,W=0,te=V.getAttributes();for(let re in te)if(te[re].location>=0){let de=Y[re];de===void 0&&(re==="instanceMatrix"&&z.instanceMatrix&&(de=z.instanceMatrix),re==="instanceColor"&&z.instanceColor&&(de=z.instanceColor));let ye={};ye.attribute=de,de&&de.data&&(ye.data=de.data),X[re]=ye,W++}s.attributes=X,s.attributesNum=W,s.index=G}function C(){let z=s.newAttributes;for(let B=0,V=z.length;B<V;B++)z[B]=0}function v(z){S(z,0)}function S(z,B){let V=s.newAttributes,G=s.enabledAttributes,X=s.attributeDivisors;V[z]=1,G[z]===0&&(i.enableVertexAttribArray(z),G[z]=1),X[z]!==B&&(i.vertexAttribDivisor(z,B),X[z]=B)}function E(){let z=s.newAttributes,B=s.enabledAttributes;for(let V=0,G=B.length;V<G;V++)B[V]!==z[V]&&(i.disableVertexAttribArray(V),B[V]=0)}function P(z,B,V,G,X,Y,W){W===!0?i.vertexAttribIPointer(z,B,V,X,Y):i.vertexAttribPointer(z,B,V,G,X,Y)}function T(z,B,V,G){C();let X=G.attributes,Y=V.getAttributes(),W=B.defaultAttributeValues;for(let te in Y){let re=Y[te];if(re.location>=0){let Z=X[te];if(Z===void 0&&(te==="instanceMatrix"&&z.instanceMatrix&&(Z=z.instanceMatrix),te==="instanceColor"&&z.instanceColor&&(Z=z.instanceColor)),Z!==void 0){let de=Z.normalized,ye=Z.itemSize,We=e.get(Z);if(We===void 0)continue;let fe=We.buffer,Re=We.type,He=We.bytesPerElement,$e=Re===i.INT||Re===i.UNSIGNED_INT||Z.gpuType===Tl;if(Z.isInterleavedBufferAttribute){let De=Z.data,Ke=De.isInterleavedBuffer===!0?De.stride:De.itemSize,Ct=Z.offset;if(De.isInstancedInterleavedBuffer||De.isInstancedBufferAttribute){for(let Se=0;Se<re.locationSize;Se++)S(re.location+Se,De.meshPerAttribute);z.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=De.meshPerAttribute*De.count)}else for(let Se=0;Se<re.locationSize;Se++)v(re.location+Se);i.bindBuffer(i.ARRAY_BUFFER,fe);for(let Se=0;Se<re.locationSize;Se++)P(re.location+Se,ye/re.locationSize,Re,de,Ke*He,(Ct+ye/re.locationSize*Se)*He,$e)}else{if(Z.isInstancedBufferAttribute){for(let De=0;De<re.locationSize;De++)S(re.location+De,Z.meshPerAttribute);z.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let De=0;De<re.locationSize;De++)v(re.location+De);i.bindBuffer(i.ARRAY_BUFFER,fe);for(let De=0;De<re.locationSize;De++)P(re.location+De,ye/re.locationSize,Re,de,ye*He,ye/re.locationSize*De*He,$e)}}else if(W!==void 0){let de=W[te];if(de!==void 0)switch(de.length){case 2:i.vertexAttrib2fv(re.location,de);break;case 3:i.vertexAttrib3fv(re.location,de);break;case 4:i.vertexAttrib4fv(re.location,de);break;default:i.vertexAttrib1fv(re.location,de)}}}}E()}function D(){k();for(let z in n){let B=n[z];for(let V in B){let G=B[V];for(let X in G){let Y=G[X];for(let W in Y)f(Y[W].object),delete Y[W];delete G[X]}}delete n[z]}}function A(z){if(n[z.id]===void 0)return;let B=n[z.id];for(let V in B){let G=B[V];for(let X in G){let Y=G[X];for(let W in Y)f(Y[W].object),delete Y[W];delete G[X]}}delete n[z.id]}function y(z){for(let B in n){let V=n[B];for(let G in V){let X=V[G];if(X[z.id]===void 0)continue;let Y=X[z.id];for(let W in Y)f(Y[W].object),delete Y[W];delete X[z.id]}}}function b(z){for(let B in n){let V=n[B],G=z.isInstancedMesh===!0?z.id:0,X=V[G];if(X!==void 0){for(let Y in X){let W=X[Y];for(let te in W)f(W[te].object),delete W[te];delete X[Y]}delete V[G],Object.keys(V).length===0&&delete n[B]}}}function k(){N(),a=!0,s!==r&&(s=r,d(s.object))}function N(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:c,reset:k,resetDefaultState:N,dispose:D,releaseStatesOfGeometry:A,releaseStatesOfObject:b,releaseStatesOfProgram:y,initAttributes:C,enableAttribute:v,disableUnusedAttributes:E}}function MS(i,e,t){let n;function r(u){n=u}function s(u,d){i.drawArrays(n,u,d),t.update(d,n,1)}function a(u,d,f){f!==0&&(i.drawArraysInstanced(n,u,d,f),t.update(d,n,f))}function c(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,u,0,d,0,f);let m=0;for(let g=0;g<f;g++)m+=d[g];t.update(m,n,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=c}function SS(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let y=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(y){return!(y!==Qn&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function c(y){let b=y===jn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(y!==Cn&&y!==Rn&&!b&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function u(y){if(y==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let d=t.precision!==void 0?t.precision:"highp",f=u(d);f!==d&&(ht("WebGLRenderer:",d,"not supported, using",f,"instead."),d=f);let _=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),m=t.logarithmicDepthBuffer===!0&&_===!1;t.reversedDepthBuffer===!0&&_===!1&&ht("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&_===!0&&ht("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let g=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),C=i.getParameter(i.MAX_TEXTURE_SIZE),v=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),S=i.getParameter(i.MAX_VERTEX_ATTRIBS),E=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),P=i.getParameter(i.MAX_VARYING_VECTORS),T=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),D=i.getParameter(i.MAX_SAMPLES),A=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:u,textureFormatReadable:a,textureTypeReadable:c,precision:d,logarithmicDepthBuffer:m,reversedDepthBuffer:_,maxTextures:g,maxVertexTextures:M,maxTextureSize:C,maxCubemapSize:v,maxAttributes:S,maxVertexUniforms:E,maxVaryings:P,maxFragmentUniforms:T,maxSamples:D,samples:A}}function bS(i){let e=this,t=null,n=0,r=!1,s=!1,a=new Zn,c=new mt,u={value:null,needsUpdate:!1};this.uniform=u,this.numPlanes=0,this.numIntersection=0,this.init=function(_,m){let g=_.length!==0||m||n!==0||r;return r=m,n=_.length,g},this.beginShadows=function(){s=!0,f(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(_,m){t=f(_,m,0)},this.setState=function(_,m,g){let M=_.clippingPlanes,C=_.clipIntersection,v=_.clipShadows,S=i.get(_);if(!r||M===null||M.length===0||s&&!v)s?f(null):d();else{let E=s?0:n,P=E*4,T=S.clippingState||null;u.value=T,T=f(M,m,P,g);for(let D=0;D!==P;++D)T[D]=t[D];S.clippingState=T,this.numIntersection=C?this.numPlanes:0,this.numPlanes+=E}};function d(){u.value!==t&&(u.value=t,u.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function f(_,m,g,M){let C=_!==null?_.length:0,v=null;if(C!==0){if(v=u.value,M!==!0||v===null){let S=g+C*4,E=m.matrixWorldInverse;c.getNormalMatrix(E),(v===null||v.length<S)&&(v=new Float32Array(S));for(let P=0,T=g;P!==C;++P,T+=4)a.copy(_[P]).applyMatrix4(E,c),a.normal.toArray(v,T),v[T+3]=a.constant}u.value=v,u.needsUpdate=!0}return e.numPlanes=C,e.numIntersection=0,v}}var Qf=256,wS=3,ES=20,xp=256,yp=16,TS=3,AS=new J,RS=new gt,ys=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new hc(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,s={}){let{size:a=256,position:c=AS}=s,u=this._renderer;this._setSize(a);let d=this._allocateTarget(),f=this._getSourceTarget(!0);t>0&&(f.texture.mipmapsAutoUpdate=!1);let _=u.autoClear,m=u.autoClearColor,g=u.autoClearDepth,M=u.autoClearStencil,C=e.background;u.autoClear=!0,u.autoClearColor=!0,u.autoClearDepth=!0,u.autoClearStencil=!0,C===null&&(e.background=u.getClearColor(RS));let v=new ms(n,r,f);return v.position.copy(c),v.update(u,e),u.autoClear=_,u.autoClearColor=m,u.autoClearDepth=g,u.autoClearStencil=M,e.background=C,t>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(d,t)),this._applyPMREM(d),d}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Qf,zo(e))}_fromTexture(e,t){e.mapping===Oi||e.mapping===nr?this._setSize(e.image.length===0?Qf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=dc(e,!1,!1),n=Math.log2(e)-wS;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=dc(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=CS(),this._integrationMaterial=PS());let t=this._cubeSize,n=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/yp);for(let a=0;a<=n;a++){let c=i.lodToRoughness(a,n);if(a>n-TS)s.roughness.value=c,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let u=c>0?Math.log2(t)+.5*Math.log2(6/(xp*Math.pow(c,4)))+.5:0;r.roughness.value=c,r.lodBias.value=u,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=IS());let n=this._blurMaterial,r=n.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,n)}};function CS(){return Ms("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${xp}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function PS(){return Ms("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:yp}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function IS(){return Ms("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ES}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function LS(i){let e=new WeakMap,t=new WeakMap,n=null;function r(m,g=!1){return m==null?null:g?a(m):s(m)}function s(m){if(m&&m.isTexture){let g=m.mapping;if(g===Io||g===Lo)if(e.has(m)){let M=e.get(m).texture;return c(M,m.mapping)}else{let M=m.image;if(M&&M.height>0){let C=new Vo(M.height);return C.fromEquirectangularTexture(i,m),e.set(m,C),m.addEventListener("dispose",d),c(C.texture,m.mapping)}else return null}}return m}function a(m){if(m&&m.isTexture&&m.isPMREMTexture!==!0){let g=m.mapping,M=g===Io||g===Lo,C=g===Oi||g===nr;if(M||C){let v=t.get(m),S=v!==void 0?v.texture.pmremVersion:0;if(m.isRenderTargetTexture&&m.pmremVersion!==S)return n===null&&(n=new ys(i)),v=M?n.fromEquirectangular(m,v):n.fromCubemap(m,v),v.texture.pmremVersion=m.pmremVersion,t.set(m,v),v.texture;if(v!==void 0)return v.texture;{let E=m.image;return M&&E&&E.height>0||C&&E&&u(E)?(n===null&&(n=new ys(i)),v=M?n.fromEquirectangular(m):n.fromCubemap(m),v.texture.pmremVersion=m.pmremVersion,t.set(m,v),m.addEventListener("dispose",f),v.texture):null}}}return m}function c(m,g){return g===Io?m.mapping=Oi:g===Lo&&(m.mapping=nr),m}function u(m){let g=0,M=6;for(let C=0;C<M;C++)m[C]!==void 0&&g++;return g===M}function d(m){let g=m.target;g.removeEventListener("dispose",d);let M=e.get(g);M!==void 0&&(e.delete(g),M.dispose())}function f(m){let g=m.target;g.removeEventListener("dispose",f);let M=t.get(g);M!==void 0&&(t.delete(g),M.dispose())}function _(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:_}}function DS(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r=i.getExtension(n);return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&hi("WebGLRenderer: "+n+" extension not supported."),r}}}function FS(i,e,t,n){let r={},s=new WeakMap,a=new FinalizationRegistry(M=>delete r[M]);function c(M){u(M.target)}function u(M){M.index!==null&&e.remove(M.index);for(let v in M.attributes)e.remove(M.attributes[v]);M.removeEventListener("dispose",c),delete r[M.id],a.unregister(M);let C=s.get(M);C&&(e.remove(C),s.delete(M)),n.releaseStatesOfGeometry(M),M.isInstancedBufferGeometry===!0&&delete M._maxInstanceCount,t.memory.geometries--}function d(M,C){return r[C.id]!==void 0||(C.addEventListener("dispose",c),r[C.id]=new WeakRef(C),a.register(C,C.id,C),t.memory.geometries++),C}function f(M){let C=M.attributes;for(let v in C)e.update(C[v],i.ARRAY_BUFFER)}function _(M){let C=M.index,v=M.attributes.position,S=0;if(v===void 0)return;let E=C!==null?C.count:v.count-1,P=v.count>=65535?as:os,T=new P(Math.ceil(E/3)*6,1),D=T.array;if(C!==null){let y=C.array;S=C.version;for(let b=0,k=0;b<E;b+=3){let N=y[b+0],z=y[b+1],B=y[b+2];D[k++]=N,D[k++]=z,D[k++]=z,D[k++]=B,D[k++]=B,D[k++]=N}}else{S=v.version;for(let y=0,b=0;y<E;y+=3){let k=y+0,N=y+1,z=y+2;D[b++]=k,D[b++]=N,D[b++]=N,D[b++]=z,D[b++]=z,D[b++]=k}}T.version=S;let A=s.get(M);A&&e.remove(A),s.set(M,T)}function m(M){let C=s.get(M);if(C){let v=M.index;v!==null&&C.version<v.version&&_(M)}else _(M);return s.get(M)}function g(){for(let M in r){let C=r[M].deref();C!==void 0&&u(C)}}return{get:d,update:f,getWireframeAttribute:m,dispose:g}}function NS(i,e,t){let n;function r(_){n=_}let s,a;function c(_){s=_.type,a=_.bytesPerElement}function u(_,m){i.drawElements(n,m,s,_*a),t.update(m,n,1)}function d(_,m,g){g!==0&&(i.drawElementsInstanced(n,m,s,_*a,g),t.update(m,n,g))}function f(_,m,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,s,_,0,g);let C=0;for(let v=0;v<g;v++)C+=m[v];t.update(C,n,1)}this.setMode=r,this.setIndex=c,this.render=u,this.renderInstances=d,this.renderMultiDraw=f}function US(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,c){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=c*(s/3);break;case i.LINES:t.lines+=c*(s/2);break;case i.LINE_STRIP:t.lines+=c*(s-1);break;case i.LINE_LOOP:t.lines+=c*s;break;case i.POINTS:t.points+=c*s;break;default:ut("WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function OS(i,e,t){let n=new WeakMap,r=new $t;function s(a,c,u){let d=a.morphTargetInfluences,f=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,_=f!==void 0?f.length:0,m=n.get(c);if(m===void 0||m.count!==_){let k=function(){y.dispose(),n.delete(c),c.removeEventListener("dispose",k)};m!==void 0&&m.texture.dispose();let g=c.morphAttributes.position!==void 0,M=c.morphAttributes.normal!==void 0,C=c.morphAttributes.color!==void 0,v=c.morphAttributes.position||[],S=c.morphAttributes.normal||[],E=c.morphAttributes.color||[],P=0;g===!0&&(P=1),M===!0&&(P=2),C===!0&&(P=3);let T=c.attributes.position.count*P,D=1;T>e.maxTextureSize&&(D=Math.ceil(T/e.maxTextureSize),T=e.maxTextureSize);let A=new Float32Array(T*D*4*_),y=new eo(A,T,D,_);y.type=Rn,y.needsUpdate=!0;let b=P*4;for(let N=0;N<_;N++){let z=v[N],B=S[N],V=E[N],G=T*D*4*N;for(let X=0;X<z.count;X++){let Y=X*b;g===!0&&(r.fromBufferAttribute(z,X),A[G+Y+0]=r.x,A[G+Y+1]=r.y,A[G+Y+2]=r.z,A[G+Y+3]=0),M===!0&&(r.fromBufferAttribute(B,X),A[G+Y+4]=r.x,A[G+Y+5]=r.y,A[G+Y+6]=r.z,A[G+Y+7]=0),C===!0&&(r.fromBufferAttribute(V,X),A[G+Y+8]=r.x,A[G+Y+9]=r.y,A[G+Y+10]=r.z,A[G+Y+11]=V.itemSize===4?r.w:1)}}m={count:_,texture:y,size:new Ce(T,D)},n.set(c,m),c.addEventListener("dispose",k)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)u.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let g=0;for(let C=0;C<d.length;C++)g+=d[C];let M=c.morphTargetsRelative?1:1-g;u.getUniforms().setValue(i,"morphTargetBaseInfluence",M),u.getUniforms().setValue(i,"morphTargetInfluences",d)}u.getUniforms().setValue(i,"morphTargetsTexture",m.texture,t),u.getUniforms().setValue(i,"morphTargetsTextureSize",m.size)}return{update:s}}function BS(i,e,t,n,r){let s=new WeakMap;function a(d){let f=r.render.frame,_=d.geometry,m=e.get(d,_);if(s.get(m)!==f&&(e.update(m),s.set(m,f)),d.isInstancedMesh&&(d.hasEventListener("dispose",u)===!1&&d.addEventListener("dispose",u),s.get(d)!==f&&(t.update(d.instanceMatrix,i.ARRAY_BUFFER),d.instanceColor!==null&&t.update(d.instanceColor,i.ARRAY_BUFFER),s.set(d,f))),d.isSkinnedMesh){let g=d.skeleton;s.get(g)!==f&&(g.update(),s.set(g,f))}return m}function c(){s=new WeakMap}function u(d){let f=d.target;f.removeEventListener("dispose",u),n.releaseStatesOfObject(f),t.remove(f.instanceMatrix),f.instanceColor!==null&&t.remove(f.instanceColor)}return{update:a,dispose:c}}var kS={[Du]:"LINEAR_TONE_MAPPING",[Fu]:"REINHARD_TONE_MAPPING",[Nu]:"CINEON_TONE_MAPPING",[Po]:"ACES_FILMIC_TONE_MAPPING",[Ou]:"AGX_TONE_MAPPING",[Bu]:"NEUTRAL_TONE_MAPPING",[Uu]:"CUSTOM_TONE_MAPPING"};function zS(i,e,t,n,r,s){let a=new Nn(e,t,{type:i,depthBuffer:r,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),c=null,u=null,d=null,f=new qt;f.setAttribute("position",new ft([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new ft([0,2,0,0,2,0],2));let _=new hl({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),m=new Ut(f,_),g=new Ao(-1,1,1,-1,0,1),M=null,C=null,v=!1,S,E=null,P=[],T=!1,D=performance.now();this.setSize=function(A,y){a.setSize(A,y),c!==null&&c.setSize(A,y),u!==null&&u.setSize(A,y);for(let b=0;b<P.length;b++){let k=P[b];k.setSize&&k.setSize(A,y)}},this.setEffects=function(A){P=A,T=P.length>0&&P[0].isRenderPass===!0;let y=a.width,b=a.height;P.length>0&&c===null&&(c=new Nn(y,b,{type:jn,depthBuffer:!1,stencilBuffer:!1}),u=new Nn(y,b,{type:jn,depthBuffer:!1,stencilBuffer:!1}));let k=r===!0&&P.some(N=>N.needsDepthTexture===!0);k!==(a.depthTexture!==null)&&(k===!0&&d===null&&(d=new Ui(y,b),s===!0&&(d.format=Mi,d.type=Rr)),a.dispose(),a.depthTexture=k?d:null,a.resolveDepthBuffer=k,a.storeMultisampledDepthBuffer=k);for(let N=0;N<P.length;N++){let z=P[N];z.setSize&&z.setSize(y,b),k&&z.needsDepthTexture===!0&&z.setDepthTexture&&z.setDepthTexture(d)}},this.begin=function(A,y){if(v||A.toneMapping===yi&&P.length===0)return!1;if(E=y,y!==null){let b=y.width,k=y.height;(a.width!==b||a.height!==k)&&this.setSize(b,k)}return T===!1&&A.setRenderTarget(a),S=A.toneMapping,A.toneMapping=yi,!0},this.hasRenderPass=function(){return T},this.end=function(A){A.toneMapping=S,v=!0;let y=performance.now(),b=(y-D)/1e3;D=y;let k=a,N=c;for(let z=0;z<P.length;z++){let B=P[z];B.enabled!==!1&&(B.render(A,N,k,b),B.needsSwap!==!1&&(k=N,N=N===c?u:c))}if(M!==A.outputColorSpace||C!==A.toneMapping){M=A.outputColorSpace,C=A.toneMapping,_.defines={},Lt.getTransfer(M)===Gt&&(_.defines.SRGB_TRANSFER="");let z=kS[C];z&&(_.defines[z]=""),_.needsUpdate=!0}_.uniforms.tDiffuse.value=k.texture,A.setRenderTarget(E),A.render(m,g),E=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){a.dispose(),c!==null&&c.dispose(),u!==null&&u.dispose(),d!==null&&d.dispose(),f.dispose(),_.dispose()}}var Mp=new Tn,Sp=new Ui(1,1),bp=new oo(1),wp=new eo,Ep=new il,Tp=new ro,ep=[],tp=[],np=new Float32Array(16),ip=new Float32Array(9),rp=new Float32Array(4);function Ss(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=ep[r];if(s===void 0&&(s=new Float32Array(r),ep[r]=s),e!==0){n.toArray(s,0);for(let a=1,c=0;a!==e;++a)c+=t,i[a].toArray(s,c)}return s}function un(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function hn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function pc(i,e){let t=tp[e];t===void 0&&(t=new Int32Array(e),tp[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function HS(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function GS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(un(t,e))return;i.uniform2fv(this.addr,e),hn(t,e)}}function VS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(un(t,e))return;i.uniform3fv(this.addr,e),hn(t,e)}}function WS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(un(t,e))return;i.uniform4fv(this.addr,e),hn(t,e)}}function XS(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(un(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),hn(t,e)}else{if(un(t,n))return;rp.set(n),i.uniformMatrix2fv(this.addr,!1,rp),hn(t,n)}}function $S(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(un(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),hn(t,e)}else{if(un(t,n))return;ip.set(n),i.uniformMatrix3fv(this.addr,!1,ip),hn(t,n)}}function qS(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(un(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),hn(t,e)}else{if(un(t,n))return;np.set(n),i.uniformMatrix4fv(this.addr,!1,np),hn(t,n)}}function YS(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function ZS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(un(t,e))return;i.uniform2iv(this.addr,e),hn(t,e)}}function JS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(un(t,e))return;i.uniform3iv(this.addr,e),hn(t,e)}}function KS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(un(t,e))return;i.uniform4iv(this.addr,e),hn(t,e)}}function jS(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function QS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(un(t,e))return;i.uniform2uiv(this.addr,e),hn(t,e)}}function e1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(un(t,e))return;i.uniform3uiv(this.addr,e),hn(t,e)}}function t1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(un(t,e))return;i.uniform4uiv(this.addr,e),hn(t,e)}}function mc(i){return i.version===0&&(i.compareFunction=Zu,i.needsUpdate=!0),i}function n1(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?s=mc(Sp):s=Mp,t.setTexture2D(e||s,r)}function i1(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||Ep,r)}function r1(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_CUBE_SHADOW?s=mc(bp):s=Tp,t.setTextureCube(e||s,r)}function s1(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||wp,r)}function o1(i){switch(i){case 5126:return HS;case 35664:return GS;case 35665:return VS;case 35666:return WS;case 35674:return XS;case 35675:return $S;case 35676:return qS;case 5124:case 35670:return YS;case 35667:case 35671:return ZS;case 35668:case 35672:return JS;case 35669:case 35673:return KS;case 5125:return jS;case 36294:return QS;case 36295:return e1;case 36296:return t1;case 35678:case 36198:case 36298:case 36306:case 35682:return n1;case 35679:case 36299:case 36307:return i1;case 35680:case 36300:case 36308:case 36293:return r1;case 36289:case 36303:case 36311:case 36292:return s1}}function a1(i,e){i.uniform1fv(this.addr,e)}function l1(i,e){let t=Ss(e,this.size,2);i.uniform2fv(this.addr,t)}function c1(i,e){let t=Ss(e,this.size,3);i.uniform3fv(this.addr,t)}function u1(i,e){let t=Ss(e,this.size,4);i.uniform4fv(this.addr,t)}function h1(i,e){let t=Ss(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function d1(i,e){let t=Ss(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function f1(i,e){let t=Ss(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function p1(i,e){i.uniform1iv(this.addr,e)}function m1(i,e){i.uniform2iv(this.addr,e)}function g1(i,e){i.uniform3iv(this.addr,e)}function _1(i,e){i.uniform4iv(this.addr,e)}function v1(i,e){i.uniform1uiv(this.addr,e)}function x1(i,e){i.uniform2uiv(this.addr,e)}function y1(i,e){i.uniform3uiv(this.addr,e)}function M1(i,e){i.uniform4uiv(this.addr,e)}function S1(i,e,t){let n=this.cache,r=e.length,s=pc(t,r);un(n,s)||(i.uniform1iv(this.addr,s),hn(n,s));let a;this.type===i.SAMPLER_2D_SHADOW?a=mc(Sp):a=Mp;for(let c=0;c!==r;++c)t.setTexture2D(e[c]||a,s[c])}function b1(i,e,t){let n=this.cache,r=e.length,s=pc(t,r);un(n,s)||(i.uniform1iv(this.addr,s),hn(n,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||Ep,s[a])}function w1(i,e,t){let n=this.cache,r=e.length,s=pc(t,r);un(n,s)||(i.uniform1iv(this.addr,s),hn(n,s));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=mc(bp):a=Tp;for(let c=0;c!==r;++c)t.setTextureCube(e[c]||a,s[c])}function E1(i,e,t){let n=this.cache,r=e.length,s=pc(t,r);un(n,s)||(i.uniform1iv(this.addr,s),hn(n,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||wp,s[a])}function T1(i){switch(i){case 5126:return a1;case 35664:return l1;case 35665:return c1;case 35666:return u1;case 35674:return h1;case 35675:return d1;case 35676:return f1;case 5124:case 35670:return p1;case 35667:case 35671:return m1;case 35668:case 35672:return g1;case 35669:case 35673:return _1;case 5125:return v1;case 36294:return x1;case 36295:return y1;case 36296:return M1;case 35678:case 36198:case 36298:case 36306:case 35682:return S1;case 35679:case 36299:case 36307:return b1;case 35680:case 36300:case 36308:case 36293:return w1;case 36289:case 36303:case 36311:case 36292:return E1}}var lh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=o1(t.type)}},ch=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=T1(t.type)}},uh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let c=r[s];c.setValue(e,t[c.id],n)}}},sh=/(\w+)(\])?(\[|\.)?/g;function sp(i,e){i.seq.push(e),i.map[e.id]=e}function A1(i,e,t){let n=i.name,r=n.length;for(sh.lastIndex=0;;){let s=sh.exec(n),a=sh.lastIndex,c=s[1],u=s[2]==="]",d=s[3];if(u&&(c=c|0),d===void 0||d==="["&&a+2===r){sp(t,d===void 0?new lh(c,i,e):new ch(c,i,e));break}else{let _=t.map[c];_===void 0&&(_=new uh(c),sp(t,_)),t=_}}}var xs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let c=e.getActiveUniform(t,a),u=e.getUniformLocation(t,c.name);A1(c,u,this)}let r=[],s=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,a=t.length;s!==a;++s){let c=t[s],u=n[c.id];u.needsUpdate!==!1&&c.setValue(e,u.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&n.push(a)}return n}};function op(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var R1=37297,C1=0;function P1(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){let c=a+1;n.push(`${c===e?">":" "} ${c}: ${t[a]}`)}return n.join(`
`)}var ap=new mt;function I1(i){Lt._getMatrix(ap,Lt.workingColorSpace,i);let e=`mat3( ${ap.elements.map(t=>t.toFixed(4))} )`;switch(Lt.getTransfer(i)){case js:return[e,"LinearTransferOETF"];case Gt:return[e,"sRGBTransferOETF"];default:return ht("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function lp(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let c=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+P1(i.getShaderSource(e),c)}else return s}function L1(i,e){let t=I1(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var D1={[Du]:"Linear",[Fu]:"Reinhard",[Nu]:"Cineon",[Po]:"ACESFilmic",[Ou]:"AgX",[Bu]:"Neutral",[Uu]:"Custom"};function F1(i,e){let t=D1[e];return t===void 0?(ht("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var uc=new J;function N1(){Lt.getLuminanceCoefficients(uc);let i=uc.x.toFixed(4),e=uc.y.toFixed(4),t=uc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function U1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Go).join(`
`)}function O1(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function B1(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),a=s.name,c=1;s.type===i.FLOAT_MAT2&&(c=2),s.type===i.FLOAT_MAT3&&(c=3),s.type===i.FLOAT_MAT4&&(c=4),t[a]={type:s.type,location:i.getAttribLocation(e,a),locationSize:c}}return t}function Go(i){return i!==""}function cp(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function up(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var k1=/^[ \t]*#include +<([\w\d./]+)>/gm;function hh(i){return i.replace(k1,z1)}function z1(i,e){let t=At[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return hh(t)}var H1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function hp(i){return i.replace(H1,G1)}function G1(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function dp(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var V1={[wr]:"SHADOWMAP_TYPE_PCF",[gs]:"SHADOWMAP_TYPE_VSM"};function W1(i){return V1[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var X1={[nr]:"ENVMAP_MODE_REFRACTION"};function $1(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":X1[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var q1={[wl]:"ENVMAP_BLENDING_MULTIPLY",[wf]:"ENVMAP_BLENDING_MIX",[Ef]:"ENVMAP_BLENDING_ADD"};function Y1(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":q1[i.combine]||"ENVMAP_BLENDING_NONE"}function Z1(i,e,t,n){let r=i.getContext(),s=t.defines,a=t.vertexShader,c=t.fragmentShader,u=W1(t),d=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=$1(t),_=Y1(t),m=U1(t),g=O1(s),M=r.createProgram(),C,v,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(C=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Go).join(`
`),C.length>0&&(C+=`
`),v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Go).join(`
`),v.length>0&&(v+=`
`)):(C=[dp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+u:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Go).join(`
`),v=[dp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.envMap?"#define "+f:"",t.envMap?"#define "+_:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+u:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==yi?"#define TONE_MAPPING":"",t.toneMapping!==yi?At.tonemapping_pars_fragment:"",t.toneMapping!==yi?F1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",At.colorspace_pars_fragment,L1("linearToOutputTexel",t.outputColorSpace),N1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Go).join(`
`)),a=hh(a),a=cp(a,t),a=up(a,t),c=hh(c),c=cp(c,t),c=up(c,t),a=hp(a),c=hp(c),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,C=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+C,v=["#define varying in",t.glslVersion===Ju?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ju?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);let E=S+C+a,P=S+v+c,T=op(r,r.VERTEX_SHADER,E),D=op(r,r.FRAGMENT_SHADER,P);r.attachShader(M,T),r.attachShader(M,D),t.index0AttributeName!==void 0?r.bindAttribLocation(M,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(M,0,"position"),r.linkProgram(M);function A(N){if(i.debug.checkShaderErrors){let z=r.getProgramInfoLog(M)||"",B=r.getShaderInfoLog(T)||"",V=r.getShaderInfoLog(D)||"",G=z.trim(),X=B.trim(),Y=V.trim(),W=!0,te=!0;if(r.getProgramParameter(M,r.LINK_STATUS)===!1)if(W=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,M,T,D);else{let re=lp(r,T,"vertex"),Z=lp(r,D,"fragment");ut("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(M,r.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+G+`
`+re+`
`+Z)}else G!==""?ht("WebGLProgram: Program Info Log:",G):(X===""||Y==="")&&(te=!1);te&&(N.diagnostics={runnable:W,programLog:G,vertexShader:{log:X,prefix:C},fragmentShader:{log:Y,prefix:v}})}r.deleteShader(T),r.deleteShader(D),y=new xs(r,M),b=B1(r,M)}let y;this.getUniforms=function(){return y===void 0&&A(this),y};let b;this.getAttributes=function(){return b===void 0&&A(this),b};let k=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return k===!1&&(k=r.getProgramParameter(M,R1)),k},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(M),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=C1++,this.cacheKey=e,this.usedTimes=1,this.program=M,this.vertexShader=T,this.fragmentShader=D,this}var J1=0,dh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new fh(e),t.set(e,n)),n}},fh=class{constructor(e){this.id=J1++,this.code=e,this.usedTimes=0}};function K1(i){return i===ir||i===Oo||i===Bo}function j1(i,e,t,n,r,s){let a=new rs,c=new dh,u=new Set,d=[],f=new Map,_=n.logarithmicDepthBuffer,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(y){return u.add(y),y===0?"uv":`uv${y}`}function M(y,b,k,N,z,B){let V=N.fog,G=z.geometry,X=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?N.environment:null,Y=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,W=e.get(y.envMap||X,Y),te=m[y.type],re=n.precision;y.precision!==null&&(re=n.getMaxPrecision(y.precision),re!==y.precision&&ht("WebGLProgram.getParameters:",y.precision,"not supported, using",re,"instead."));let Z=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,de=Z!==void 0?Z.length:0,ye=0;G.morphAttributes.position!==void 0&&(ye=1),G.morphAttributes.normal!==void 0&&(ye=2),G.morphAttributes.color!==void 0&&(ye=3);let We,fe,Re,He;if(te){let ke=bi[te];We=ke.vertexShader,fe=ke.fragmentShader}else{We=y.vertexShader,fe=y.fragmentShader;let ke=c.getVertexShaderStage(y),vt=c.getFragmentShaderStage(y);c.update(y,ke,vt),Re=ke.id,He=vt.id}let $e=i.getRenderTarget(),De=i.state.buffers.depth.getReversed(),Ke=z.isInstancedMesh===!0,Ct=z.isBatchedMesh===!0,Se=!!y.map,Ne=!!y.matcap,yt=!!W,Me=yt&&W.isPMREMTexture===!0,Fe=!!y.aoMap,Ue=!!y.lightMap,qe=!!y.bumpMap&&y.wireframe===!1,Be=!!y.normalMap,dt=!!y.displacementMap,et=!!y.emissiveMap,Mt=!!y.metalnessMap,pt=!!y.roughnessMap,wt=y.anisotropy>0,j=y.clearcoat>0,Bt=y.diffuseRoughness>0,at=y.dispersion>0,Pt=y.retroreflectivity>0,Te=y.iridescence>0,xt=y.sheen>0,K=y.transmission>0,ae=wt&&!!y.anisotropyMap,F=j&&!!y.clearcoatMap,R=j&&!!y.clearcoatNormalMap,$=j&&!!y.clearcoatRoughnessMap,ce=Bt&&!!y.diffuseRoughnessMap,ue=Te&&!!y.iridescenceMap,Le=Te&&!!y.iridescenceThicknessMap,Ae=xt&&!!y.sheenColorMap,pe=xt&&!!y.sheenRoughnessMap,ge=!!y.specularMap,Oe=!!y.specularColorMap,Ze=!!y.specularIntensityMap,q=K&&!!y.transmissionMap,_e=K&&!!y.thicknessMap,be=!!y.gradientMap,ie=!!y.alphaMap,se=y.alphaTest>0,ze=!!y.alphaHash,st=!!y.extensions,we=yi;y.toneMapped&&($e===null||$e.isXRRenderTarget===!0)&&(we=i.toneMapping);let lt=Me?W.isCompressedCubeTexture?W.image[0].mipmaps:W.mipmaps:null,tt={shaderID:te,shaderType:y.type,shaderName:y.name,vertexShader:We,fragmentShader:fe,defines:y.defines,customVertexShaderID:Re,customFragmentShaderID:He,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:re,batching:Ct,batchingColor:Ct&&z._colorsTexture!==null,instancing:Ke,instancingColor:Ke&&z.instanceColor!==null,instancingMorph:Ke&&z.morphTexture!==null,outputColorSpace:$e===null?i.outputColorSpace:$e.isXRRenderTarget===!0?$e.texture.colorSpace:Lt.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:Se,matcap:Ne,envMap:yt,envMapMode:yt&&W.mapping,envMapPMREM:Me,envMapMaxLod:Me?lt.length-1:null,envMapSize:Me?lt[0].width:null,aoMap:Fe,lightMap:Ue,bumpMap:qe,normalMap:Be,displacementMap:dt,emissiveMap:et,normalMapObjectSpace:Be&&y.normalMapType===Rf,normalMapTangentSpace:Be&&y.normalMapType===ko,packedNormalMap:Be&&y.normalMapType===ko&&K1(y.normalMap.format),metalnessMap:Mt,roughnessMap:pt,anisotropy:wt,anisotropyMap:ae,clearcoat:j,clearcoatMap:F,clearcoatNormalMap:R,clearcoatRoughnessMap:$,diffuseRoughness:Bt,diffuseRoughnessMap:ce,dispersion:at,retroreflection:Pt,iridescence:Te,iridescenceMap:ue,iridescenceThicknessMap:Le,sheen:xt,sheenColorMap:Ae,sheenRoughnessMap:pe,specularMap:ge,specularColorMap:Oe,specularIntensityMap:Ze,transmission:K,transmissionMap:q,thicknessMap:_e,gradientMap:be,opaque:y.transparent===!1&&y.blending===_s&&y.alphaToCoverage===!1,alphaMap:ie,alphaTest:se,alphaHash:ze,combine:y.combine,mapUv:Se&&g(y.map.channel),aoMapUv:Fe&&g(y.aoMap.channel),lightMapUv:Ue&&g(y.lightMap.channel),bumpMapUv:qe&&g(y.bumpMap.channel),normalMapUv:Be&&g(y.normalMap.channel),displacementMapUv:dt&&g(y.displacementMap.channel),emissiveMapUv:et&&g(y.emissiveMap.channel),metalnessMapUv:Mt&&g(y.metalnessMap.channel),roughnessMapUv:pt&&g(y.roughnessMap.channel),anisotropyMapUv:ae&&g(y.anisotropyMap.channel),clearcoatMapUv:F&&g(y.clearcoatMap.channel),clearcoatNormalMapUv:R&&g(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&g(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ce&&g(y.diffuseRoughnessMap.channel),iridescenceMapUv:ue&&g(y.iridescenceMap.channel),iridescenceThicknessMapUv:Le&&g(y.iridescenceThicknessMap.channel),sheenColorMapUv:Ae&&g(y.sheenColorMap.channel),sheenRoughnessMapUv:pe&&g(y.sheenRoughnessMap.channel),specularMapUv:ge&&g(y.specularMap.channel),specularColorMapUv:Oe&&g(y.specularColorMap.channel),specularIntensityMapUv:Ze&&g(y.specularIntensityMap.channel),transmissionMapUv:q&&g(y.transmissionMap.channel),thicknessMapUv:_e&&g(y.thicknessMap.channel),alphaMapUv:ie&&g(y.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(Be||wt),vertexNormals:!!G.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!G.attributes.uv&&(Se||ie),fog:!!V,useFog:y.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||G.attributes.normal===void 0&&Be===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:_,reversedDepthBuffer:De,skinning:z.isSkinnedMesh===!0,hasPositionAttribute:G.attributes.position!==void 0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:de,morphTextureStride:ye,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:B.filter(ke=>ke.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&k.length>0,shadowMapType:i.shadowMap.type,toneMapping:we,decodeVideoTexture:Se&&y.map.isVideoTexture===!0&&Lt.getTransfer(y.map.colorSpace)===Gt,decodeVideoTextureEmissive:et&&y.emissiveMap.isVideoTexture===!0&&Lt.getTransfer(y.emissiveMap.colorSpace)===Gt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===cn,flipSided:y.side===gn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:st&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(st&&y.extensions.multiDraw===!0||Ct)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return tt.vertexUv1s=u.has(1),tt.vertexUv2s=u.has(2),tt.vertexUv3s=u.has(3),u.clear(),tt}function C(y){let b=[];if(y.shaderID?b.push(y.shaderID):(b.push(y.customVertexShaderID),b.push(y.customFragmentShaderID)),y.defines!==void 0)for(let k in y.defines)b.push(k),b.push(y.defines[k]);return y.isRawShaderMaterial===!1&&(v(b,y),S(b,y)),b.push(y.customProgramCacheKey),b.join()}function v(y,b){y.push(b.precision),y.push(b.outputColorSpace),y.push(b.envMapMode),y.push(b.envMapPMREM),y.push(b.envMapMaxLod),y.push(b.envMapSize),y.push(b.mapUv),y.push(b.alphaMapUv),y.push(b.lightMapUv),y.push(b.aoMapUv),y.push(b.bumpMapUv),y.push(b.normalMapUv),y.push(b.displacementMapUv),y.push(b.emissiveMapUv),y.push(b.metalnessMapUv),y.push(b.roughnessMapUv),y.push(b.anisotropyMapUv),y.push(b.clearcoatMapUv),y.push(b.clearcoatNormalMapUv),y.push(b.clearcoatRoughnessMapUv),y.push(b.diffuseRoughnessMapUv),y.push(b.iridescenceMapUv),y.push(b.iridescenceThicknessMapUv),y.push(b.sheenColorMapUv),y.push(b.sheenRoughnessMapUv),y.push(b.specularMapUv),y.push(b.specularColorMapUv),y.push(b.specularIntensityMapUv),y.push(b.transmissionMapUv),y.push(b.thicknessMapUv),y.push(b.combine),y.push(b.fogExp2),y.push(b.sizeAttenuation),y.push(b.morphTargetsCount),y.push(b.numSunLights),y.push(b.numDirLights),y.push(b.numPointLights),y.push(b.numSpotLights),y.push(b.numSpotLightMaps),y.push(b.numHemiLights),y.push(b.numRectAreaLights),y.push(b.numSunLightShadows),y.push(b.numDirLightShadows),y.push(b.numPointLightShadows),y.push(b.numSpotLightShadows),y.push(b.numSpotLightShadowsWithMaps),y.push(b.numLightProbeGrids),y.push(b.shadowMapType),y.push(b.toneMapping),y.push(b.numClippingPlanes),y.push(b.numClipIntersection),y.push(b.depthPacking)}function S(y,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),y.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),y.push(a.mask)}function E(y){let b=m[y.type],k;if(b){let N=bi[b];k=qf.clone(N.uniforms)}else k=y.uniforms;return k}function P(y,b){let k=f.get(b);return k!==void 0?++k.usedTimes:(k=new Z1(i,b,y,r),d.push(k),f.set(b,k)),k}function T(y){if(--y.usedTimes===0){let b=d.indexOf(y);d[b]=d[d.length-1],d.pop(),f.delete(y.cacheKey),y.destroy()}}function D(y){c.remove(y)}function A(){c.dispose()}return{getParameters:M,getProgramCacheKey:C,getUniforms:E,acquireProgram:P,releaseProgram:T,releaseShaderCache:D,programs:d,dispose:A}}function Q1(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let c=i.get(a);return c===void 0&&(c={},i.set(a,c)),c}function n(a){i.delete(a)}function r(a,c,u){i.get(a)[c]=u}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function eb(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function fp(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function pp(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function a(m){let g=0;return m.isInstancedMesh&&(g+=2),m.isSkinnedMesh&&(g+=1),g}function c(m,g,M,C,v,S){let E=i[e];return E===void 0?(E={id:m.id,object:m,geometry:g,material:M,materialVariant:a(m),groupOrder:C,renderOrder:m.renderOrder,z:v,group:S},i[e]=E):(E.id=m.id,E.object=m,E.geometry=g,E.material=M,E.materialVariant=a(m),E.groupOrder=C,E.renderOrder=m.renderOrder,E.z=v,E.group=S),e++,E}function u(m,g,M,C,v,S,E){E.reversedDepth===!0&&(v=-v);let P=c(m,g,M,C,v,S);M.transmission>0?n.push(P):M.transparent===!0?r.push(P):t.push(P)}function d(m,g,M,C,v,S){let E=c(m,g,M,C,v,S);M.transmission>0?n.unshift(E):M.transparent===!0?r.unshift(E):t.unshift(E)}function f(m,g){t.length>1&&t.sort(m||eb),n.length>1&&n.sort(g||fp),r.length>1&&r.sort(g||fp)}function _(){for(let m=e,g=i.length;m<g;m++){let M=i[m];if(M.id===null)break;M.id=null,M.object=null,M.geometry=null,M.material=null,M.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:u,unshift:d,finish:_,sort:f}}function tb(){let i=new WeakMap;function e(n,r){let s=i.get(n),a;return s===void 0?(a=new pp,i.set(n,[a])):r>=s.length?(a=new pp,s.push(a)):a=s[r],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function nb(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new J,color:new gt};break;case"SpotLight":t={position:new J,direction:new J,color:new gt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new J,color:new gt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new J,skyColor:new gt,groundColor:new gt};break;case"RectAreaLight":t={color:new gt,position:new J,halfWidth:new J,halfHeight:new J};break}return i[e.id]=t,t}}}function ib(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var rb=0;function sb(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function ob(i){let e=new nb,t=ib(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},r=new J,s=new rt,a=new rt;function c(d){let f=0,_=0,m=0,g=0,M=0,C=0,v=0,S=0,E=0,P=0,T=0,D=0,A=0,y=0,b=0,k=0;d.sort(sb);for(let z=0,B=d.length;z<B;z++){let V=d[z],G=V.color,X=V.intensity,Y=V.distance,W=null;if(V.shadow&&V.shadow.map&&(V.shadow.map.texture.format===ir?W=V.shadow.map.texture:W=V.shadow.map.depthTexture||V.shadow.map.texture),V.isAmbientLight)f+=G.r*X,_+=G.g*X,m+=G.b*X;else if(V.isSunLight){let te=e.get(V);if(te.color.copy(V.color).multiplyScalar(V.intensity),V.castShadow){let re=V.shadow,Z=t.get(V);Z.shadowIntensity=re.intensity,Z.shadowBias=re.bias,Z.shadowNormalBias=re.normalBias,Z.shadowRadius=re.radius,Z.shadowMapSize.copy(re.mapSize).multiply(re.getFrameExtents()),n.sunShadow[M]=Z,n.sunShadowMap[M]=W;let de=re.getViewportCount();for(let ye=0;ye<de;ye++)n.sunShadowMatrix[C+ye]=re.getMatrix(ye),n.sunShadowCascade[C+ye]=re._cascadeData[ye];C+=de,M++}n.sun[g]=te,g++}else if(V.isDirectionalLight){let te=e.get(V);if(te.color.copy(V.color).multiplyScalar(V.intensity),V.castShadow){let re=V.shadow,Z=t.get(V);Z.shadowIntensity=re.intensity,Z.shadowBias=re.bias,Z.shadowNormalBias=re.normalBias,Z.shadowRadius=re.radius,Z.shadowMapSize=re.mapSize,n.directionalShadow[v]=Z,n.directionalShadowMap[v]=W,n.directionalShadowMatrix[v]=V.shadow.matrix,D++}n.directional[v]=te,v++}else if(V.isSpotLight){let te=e.get(V);te.position.setFromMatrixPosition(V.matrixWorld),te.color.copy(G).multiplyScalar(X),te.distance=Y,te.coneCos=Math.cos(V.angle),te.penumbraCos=Math.cos(V.angle*(1-V.penumbra)),te.decay=V.decay,n.spot[E]=te;let re=V.shadow;if(V.map&&(n.spotLightMap[b]=V.map,b++,re.updateMatrices(V),V.castShadow&&k++),n.spotLightMatrix[E]=re.matrix,V.castShadow){let Z=t.get(V);Z.shadowIntensity=re.intensity,Z.shadowBias=re.bias,Z.shadowNormalBias=re.normalBias,Z.shadowRadius=re.radius,Z.shadowMapSize=re.mapSize,n.spotShadow[E]=Z,n.spotShadowMap[E]=W,y++}E++}else if(V.isRectAreaLight){let te=e.get(V);te.color.copy(G).multiplyScalar(X),te.halfWidth.set(V.width*.5,0,0),te.halfHeight.set(0,V.height*.5,0),n.rectArea[P]=te,P++}else if(V.isPointLight){let te=e.get(V);if(te.color.copy(V.color).multiplyScalar(V.intensity),te.distance=V.distance,te.decay=V.decay,V.castShadow){let re=V.shadow,Z=t.get(V);Z.shadowIntensity=re.intensity,Z.shadowBias=re.bias,Z.shadowNormalBias=re.normalBias,Z.shadowRadius=re.radius,Z.shadowMapSize=re.mapSize,Z.shadowCameraNear=re.camera.near,Z.shadowCameraFar=re.camera.far,n.pointShadow[S]=Z,n.pointShadowMap[S]=W,n.pointShadowMatrix[S]=V.shadow.matrix,A++}n.point[S]=te,S++}else if(V.isHemisphereLight){let te=e.get(V);te.skyColor.copy(V.color).multiplyScalar(X),te.groundColor.copy(V.groundColor).multiplyScalar(X),n.hemi[T]=te,T++}}P>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ye.LTC_FLOAT_1,n.rectAreaLTC2=Ye.LTC_FLOAT_2):(n.rectAreaLTC1=Ye.LTC_HALF_1,n.rectAreaLTC2=Ye.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=_,n.ambient[2]=m;let N=n.hash;(N.sunLength!==g||N.directionalLength!==v||N.pointLength!==S||N.spotLength!==E||N.rectAreaLength!==P||N.hemiLength!==T||N.numSunShadows!==M||N.numDirectionalShadows!==D||N.numPointShadows!==A||N.numSpotShadows!==y||N.numSpotMaps!==b)&&(n.sun.length=g,n.directional.length=v,n.spot.length=E,n.rectArea.length=P,n.point.length=S,n.hemi.length=T,n.sunShadow.length=M,n.sunShadowMap.length=M,n.sunShadowMatrix.length=C,n.sunShadowCascade.length=C,n.directionalShadow.length=D,n.directionalShadowMap.length=D,n.directionalShadowMatrix.length=D,n.pointShadow.length=A,n.pointShadowMap.length=A,n.pointShadowMatrix.length=A,n.spotShadow.length=y,n.spotShadowMap.length=y,n.spotLightMatrix.length=y+b-k,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=k,N.sunLength=g,N.directionalLength=v,N.pointLength=S,N.spotLength=E,N.rectAreaLength=P,N.hemiLength=T,N.numSunShadows=M,N.numDirectionalShadows=D,N.numPointShadows=A,N.numSpotShadows=y,N.numSpotMaps=b,n.version=rb++)}function u(d,f){let _=0,m=0,g=0,M=0,C=0,v=0,S=f.matrixWorldInverse;for(let E=0,P=d.length;E<P;E++){let T=d[E];if(T.isSunLight){let D=n.sun[_];D.direction.setFromMatrixPosition(T.matrixWorld),D.direction.transformDirection(S),_++}else if(T.isDirectionalLight){let D=n.directional[m];D.direction.setFromMatrixPosition(T.matrixWorld),r.setFromMatrixPosition(T.target.matrixWorld),D.direction.sub(r),D.direction.transformDirection(S),m++}else if(T.isSpotLight){let D=n.spot[M];D.position.setFromMatrixPosition(T.matrixWorld),D.position.applyMatrix4(S),D.direction.setFromMatrixPosition(T.matrixWorld),r.setFromMatrixPosition(T.target.matrixWorld),D.direction.sub(r),D.direction.transformDirection(S),M++}else if(T.isRectAreaLight){let D=n.rectArea[C];D.position.setFromMatrixPosition(T.matrixWorld),D.position.applyMatrix4(S),a.identity(),s.copy(T.matrixWorld),s.premultiply(S),a.extractRotation(s),D.halfWidth.set(T.width*.5,0,0),D.halfHeight.set(0,T.height*.5,0),D.halfWidth.applyMatrix4(a),D.halfHeight.applyMatrix4(a),C++}else if(T.isPointLight){let D=n.point[g];D.position.setFromMatrixPosition(T.matrixWorld),D.position.applyMatrix4(S),g++}else if(T.isHemisphereLight){let D=n.hemi[v];D.direction.setFromMatrixPosition(T.matrixWorld),D.direction.transformDirection(S),v++}}}return{setup:c,setupView:u,state:n}}function mp(i){let e=new ob(i),t=[],n=[],r=[];function s(_){f.camera=_,t.length=0,n.length=0,r.length=0}function a(_){_.isLightProbeGrid?r.push(_):t.push(_)}function c(_){n.push(_)}function u(){e.setup(t),r.sort((_,m)=>_.priority-m.priority||_.id-m.id)}function d(_){e.setupView(t,_)}let f={lightsArray:t,shadowsArray:n,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:f,setupLights:u,setupLightsView:d,pushLight:a,pushShadow:c}}function ab(i){let e=new WeakMap;function t(r,s=0){let a=e.get(r),c;return a===void 0?(c=new mp(i),e.set(r,[c])):s>=a.length?(c=new mp(i),a.push(c)):c=a[s],c}function n(){e=new WeakMap}return{get:t,dispose:n}}var lb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,cb=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,ub=[new J(1,0,0),new J(-1,0,0),new J(0,1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1)],hb=[new J(0,-1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1),new J(0,-1,0),new J(0,-1,0)],gp=new rt,Ho=new J,oh=new J;function db(i,e,t){let n=new Ji,r=new Ce,s=new Ce,a=new $t,c=new fs,u=new dl,d={},f=t.maxTextureSize,_={[tr]:gn,[gn]:tr,[cn]:cn},m=new xi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ce},radius:{value:4}},vertexShader:lb,fragmentShader:cb}),g=m.clone();g.defines.HORIZONTAL_PASS=1;let M=new qt;M.setAttribute("position",new bn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let C=new Ut(M,m),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=wr;let S=this.type;this.render=function(A,y,b){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||A.length===0)return;this.type===sf&&(ht("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=wr);let k=i.getRenderTarget(),N=i.getActiveCubeFace(),z=i.getActiveMipmapLevel(),B=i.state;B.setBlending(Er),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let V=S!==this.type;V&&y.traverse(function(G){G.material&&(Array.isArray(G.material)?G.material.forEach(X=>X.needsUpdate=!0):G.material.needsUpdate=!0)});for(let G=0,X=A.length;G<X;G++){let Y=A[G],W=Y.shadow;if(W===void 0){ht("WebGLShadowMap:",Y,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;r.copy(W.mapSize);let te=W.getFrameExtents();r.multiply(te),s.copy(W.mapSize),(r.x>f||r.y>f)&&(r.x>f&&(s.x=Math.floor(f/te.x),r.x=s.x*te.x,W.mapSize.x=s.x),r.y>f&&(s.y=Math.floor(f/te.y),r.y=s.y*te.y,W.mapSize.y=s.y));let re=i.state.buffers.depth.getReversed();if(W.camera._reversedDepth=re,W.map===null||V===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===gs){if(Y.isPointLight){ht("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new Nn(r.x,r.y,{format:ir,type:jn,minFilter:wn,magFilter:wn,generateMipmaps:!1}),W.map.texture.name=Y.name+".shadowMap",W.map.depthTexture=new Ui(r.x,r.y,Rn),W.map.depthTexture.name=Y.name+".shadowMapDepth",W.map.depthTexture.format=fi,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=en,W.map.depthTexture.magFilter=en}else Y.isPointLight?(W.map=new Vo(r.x),W.map.depthTexture=new oo(r.x,Kn)):(W.map=new Nn(r.x,r.y),W.map.depthTexture=new Ui(r.x,r.y,Kn)),W.map.depthTexture.name=Y.name+".shadowMap",W.map.depthTexture.format=fi,this.type===wr?(W.map.depthTexture.compareFunction=re?Yu:qu,W.map.depthTexture.minFilter=wn,W.map.depthTexture.magFilter=wn):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=en,W.map.depthTexture.magFilter=en);W.camera.updateProjectionMatrix()}W.map.isWebGLCubeRenderTarget!==!0&&(W.map.width!==r.x||W.map.height!==r.y)&&W.map.setSize(r.x,r.y);let Z=W.map.isWebGLCubeRenderTarget?6:W.getViewportCount();Y.isPointLight!==!0&&W.updateMatrices(Y,b);let de=(W.camera.layers.mask&4294967294)!==0?W.camera.layers:b.layers;for(let ye=0;ye<Z;ye++){let We=W.getCamera(ye);if(Y.isPointLight){let fe=W.camera,Re=W.matrix,He=Y.distance||fe.far;He!==fe.far&&(fe.far=He,fe.updateProjectionMatrix()),Ho.setFromMatrixPosition(Y.matrixWorld),fe.position.copy(Ho),oh.copy(fe.position),oh.add(ub[ye]),fe.up.copy(hb[ye]),fe.lookAt(oh),fe.updateMatrixWorld(),Re.makeTranslation(-Ho.x,-Ho.y,-Ho.z),gp.multiplyMatrices(fe.projectionMatrix,fe.matrixWorldInverse),W._frustum.setFromProjectionMatrix(gp,fe.coordinateSystem,fe.reversedDepth)}if(W.map.isWebGLCubeRenderTarget)i.setRenderTarget(W.map,ye),i.clear();else{ye===0&&(i.setRenderTarget(W.map),i.clear());let fe=W.getViewport(ye);a.set(s.x*fe.x,s.y*fe.y,s.x*fe.z,s.y*fe.w),B.viewport(a)}n=W.getFrustum(ye),T(y,b,We,Y,de,this.type)}W.isPointLightShadow!==!0&&this.type===gs&&E(W,b),W.needsUpdate=!1}S=this.type,v.needsUpdate=!1,i.setRenderTarget(k,N,z)};function E(A,y){let b=e.update(C);m.defines.VSM_SAMPLES!==A.blurSamples&&(m.defines.VSM_SAMPLES=A.blurSamples,g.defines.VSM_SAMPLES=A.blurSamples,m.needsUpdate=!0,g.needsUpdate=!0),A.mapPass===null?A.mapPass=new Nn(r.x,r.y,{format:ir,type:jn}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),m.uniforms.shadow_pass.value=A.map.depthTexture,m.uniforms.resolution.value.set(A.map.width,A.map.height),m.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(y,null,b,m,C,null),g.uniforms.shadow_pass.value=A.mapPass.texture,g.uniforms.resolution.value.set(A.map.width,A.map.height),g.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(y,null,b,g,C,null)}function P(A,y,b,k){let N=null,z=b.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(z!==void 0)N=z;else if(N=b.isPointLight===!0?u:c,i.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let B=N.uuid,V=y.uuid,G=d[B];G===void 0&&(G={},d[B]=G);let X=G[V];X===void 0&&(X=N.clone(),G[V]=X,y.addEventListener("dispose",D)),N=X}if(N.visible=y.visible,N.wireframe=y.wireframe,k===gs?N.side=y.shadowSide!==null?y.shadowSide:y.side:N.side=y.shadowSide!==null?y.shadowSide:_[y.side],N.alphaMap=y.alphaMap,N.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,N.map=y.map,N.clipShadows=y.clipShadows,N.clippingPlanes=y.clippingPlanes,N.clipIntersection=y.clipIntersection,N.displacementMap=y.displacementMap,N.displacementScale=y.displacementScale,N.displacementBias=y.displacementBias,N.wireframeLinewidth=y.wireframeLinewidth,N.linewidth=y.linewidth,b.isPointLight===!0&&N.isMeshDistanceMaterial===!0){let B=i.properties.get(N);B.light=b}return N}function T(A,y,b,k,N,z){if(A.visible===!1)return;if(A.layers.test(N)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&z===gs)&&(!A.frustumCulled||A.intersectsFrustum(n))){A.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,A.matrixWorld);let G=e.update(A),X=A.material;if(Array.isArray(X)){let Y=G.groups;for(let W=0,te=Y.length;W<te;W++){let re=Y[W],Z=X[re.materialIndex];if(Z&&Z.visible){let de=P(A,Z,k,z);A.onBeforeShadow(i,A,y,b,G,de,re),i.renderBufferDirect(b,null,G,de,A,re),A.onAfterShadow(i,A,y,b,G,de,re)}}}else if(X.visible){let Y=P(A,X,k,z);A.onBeforeShadow(i,A,y,b,G,Y,null),i.renderBufferDirect(b,null,G,Y,A,null),A.onAfterShadow(i,A,y,b,G,Y,null)}}let V=A.children;for(let G=0,X=V.length;G<X;G++)T(V[G],y,b,k,N,z)}function D(A){A.target.removeEventListener("dispose",D);for(let b in d){let k=d[b],N=A.target.uuid;N in k&&(k[N].dispose(),delete k[N])}}}function fb(i,e){function t(){let q=!1,_e=new $t,be=null,ie=new $t(0,0,0,0);return{setMask:function(se){be!==se&&!q&&(i.colorMask(se,se,se,se),be=se)},setLocked:function(se){q=se},setClear:function(se,ze,st,we,lt){lt===!0&&(se*=we,ze*=we,st*=we),_e.set(se,ze,st,we),ie.equals(_e)===!1&&(i.clearColor(se,ze,st,we),ie.copy(_e))},reset:function(){q=!1,be=null,ie.set(-1,0,0,0)}}}function n(){let q=!1,_e=!1,be=null,ie=null,se=null;return{setReversed:function(ze){if(_e!==ze){let st=e.get("EXT_clip_control");ze?st.clipControlEXT(st.LOWER_LEFT_EXT,st.ZERO_TO_ONE_EXT):st.clipControlEXT(st.LOWER_LEFT_EXT,st.NEGATIVE_ONE_TO_ONE_EXT),_e=ze;let we=se;se=null,this.setClear(we)}},getReversed:function(){return _e},setTest:function(ze){ze?De(i.DEPTH_TEST):Ke(i.DEPTH_TEST)},setMask:function(ze){be!==ze&&!q&&(i.depthMask(ze),be=ze)},setFunc:function(ze){if(_e&&(ze=kf[ze]),ie!==ze){switch(ze){case Xa:i.depthFunc(i.NEVER);break;case $a:i.depthFunc(i.ALWAYS);break;case qa:i.depthFunc(i.LESS);break;case Qr:i.depthFunc(i.LEQUAL);break;case Ya:i.depthFunc(i.EQUAL);break;case Za:i.depthFunc(i.GEQUAL);break;case Ja:i.depthFunc(i.GREATER);break;case Ka:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ie=ze}},setLocked:function(ze){q=ze},setClear:function(ze){se!==ze&&(se=ze,_e&&(ze=1-ze),i.clearDepth(ze))},reset:function(){q=!1,be=null,ie=null,se=null,_e=!1}}}function r(){let q=!1,_e=null,be=null,ie=null,se=null,ze=null,st=null,we=null,lt=null;return{setTest:function(tt){q||(tt?De(i.STENCIL_TEST):Ke(i.STENCIL_TEST))},setMask:function(tt){_e!==tt&&!q&&(i.stencilMask(tt),_e=tt)},setFunc:function(tt,ke,vt){(be!==tt||ie!==ke||se!==vt)&&(i.stencilFunc(tt,ke,vt),be=tt,ie=ke,se=vt)},setOp:function(tt,ke,vt){(ze!==tt||st!==ke||we!==vt)&&(i.stencilOp(tt,ke,vt),ze=tt,st=ke,we=vt)},setLocked:function(tt){q=tt},setClear:function(tt){lt!==tt&&(i.clearStencil(tt),lt=tt)},reset:function(){q=!1,_e=null,be=null,ie=null,se=null,ze=null,st=null,we=null,lt=null}}}let s=new t,a=new n,c=new r,u={},d=new WeakMap,f={},_={},m={},g=new WeakMap,M=[],C=null,v=!1,S=null,E=null,P=null,T=null,D=null,A=null,y=null,b=new gt(0,0,0),k=0,N=!1,z=null,B=null,V=null,G=null,X=null,Y=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,te=0,re=i.getParameter(i.VERSION);re.indexOf("WebGL")!==-1?(te=parseFloat(/^WebGL (\d)/.exec(re)[1]),W=te>=1):re.indexOf("OpenGL ES")!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(re)[1]),W=te>=2);let Z=null,de={},ye=i.getParameter(i.SCISSOR_BOX),We=i.getParameter(i.VIEWPORT),fe=new $t().fromArray(ye),Re=new $t().fromArray(We);function He(q,_e,be,ie){let se=new Uint8Array(4),ze=i.createTexture();i.bindTexture(q,ze),i.texParameteri(q,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(q,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let st=0;st<be;st++)q===i.TEXTURE_3D||q===i.TEXTURE_2D_ARRAY?i.texImage3D(_e,0,i.RGBA,1,1,ie,0,i.RGBA,i.UNSIGNED_BYTE,se):i.texImage2D(_e+st,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,se);return ze}let $e={};$e[i.TEXTURE_2D]=He(i.TEXTURE_2D,i.TEXTURE_2D,1),$e[i.TEXTURE_CUBE_MAP]=He(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),$e[i.TEXTURE_2D_ARRAY]=He(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),$e[i.TEXTURE_3D]=He(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),c.setClear(0),De(i.DEPTH_TEST),a.setFunc(Qr),Be(!1),dt(Au),De(i.CULL_FACE),Ue(Er);function De(q){f[q]!==!0&&(i.enable(q),f[q]=!0)}function Ke(q){f[q]!==!1&&(i.disable(q),f[q]=!1)}function Ct(q,_e){return q===i.FRAMEBUFFER?m[i.DRAW_FRAMEBUFFER]===_e&&m[i.READ_FRAMEBUFFER]===_e?!1:(i.bindFramebuffer(i.FRAMEBUFFER,_e),m[i.DRAW_FRAMEBUFFER]=_e,m[i.READ_FRAMEBUFFER]=_e,!0):m[q]===_e?!1:(i.bindFramebuffer(q,_e),m[q]=_e,!0)}function Se(q){return q===i.FRAMEBUFFER&&(q=i.DRAW_FRAMEBUFFER),m[q]||null}function Ne(q,_e){let be=M,ie=!1;if(q){be=g.get(_e),be===void 0&&(be=[],g.set(_e,be));let se=q.textures;if(be.length!==se.length||be[0]!==i.COLOR_ATTACHMENT0){for(let ze=0,st=se.length;ze<st;ze++)be[ze]=i.COLOR_ATTACHMENT0+ze;be.length=se.length,ie=!0}}else be[0]!==i.BACK&&(be[0]=i.BACK,ie=!0);ie&&i.drawBuffers(be)}function yt(q){return C!==q?(i.useProgram(q),C=q,!0):!1}let Me={[Tr]:i.FUNC_ADD,[af]:i.FUNC_SUBTRACT,[lf]:i.FUNC_REVERSE_SUBTRACT};Me[cf]=i.MIN,Me[uf]=i.MAX;let Fe={[hf]:i.ZERO,[df]:i.ONE,[ff]:i.SRC_COLOR,[Iu]:i.SRC_ALPHA,[xf]:i.SRC_ALPHA_SATURATE,[_f]:i.DST_COLOR,[mf]:i.DST_ALPHA,[pf]:i.ONE_MINUS_SRC_COLOR,[Lu]:i.ONE_MINUS_SRC_ALPHA,[vf]:i.ONE_MINUS_DST_COLOR,[gf]:i.ONE_MINUS_DST_ALPHA,[yf]:i.CONSTANT_COLOR,[Mf]:i.ONE_MINUS_CONSTANT_COLOR,[Sf]:i.CONSTANT_ALPHA,[bf]:i.ONE_MINUS_CONSTANT_ALPHA};function Ue(q,_e,be,ie,se,ze,st,we,lt,tt){if(q===Er){v===!0&&(Ke(i.BLEND),v=!1);return}if(v===!1&&(De(i.BLEND),v=!0),q!==of){if(q!==S||tt!==N){if((E!==Tr||D!==Tr)&&(i.blendEquation(i.FUNC_ADD),E=Tr,D=Tr),tt)switch(q){case _s:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ru:i.blendFunc(i.ONE,i.ONE);break;case Cu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Pu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ut("WebGLState: Invalid blending: ",q);break}else switch(q){case _s:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ru:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Cu:ut("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Pu:ut("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ut("WebGLState: Invalid blending: ",q);break}P=null,T=null,A=null,y=null,b.set(0,0,0),k=0,S=q,N=tt}return}se=se||_e,ze=ze||be,st=st||ie,(_e!==E||se!==D)&&(i.blendEquationSeparate(Me[_e],Me[se]),E=_e,D=se),(be!==P||ie!==T||ze!==A||st!==y)&&(i.blendFuncSeparate(Fe[be],Fe[ie],Fe[ze],Fe[st]),P=be,T=ie,A=ze,y=st),(we.equals(b)===!1||lt!==k)&&(i.blendColor(we.r,we.g,we.b,lt),b.copy(we),k=lt),S=q,N=!1}function qe(q,_e){q.side===cn?Ke(i.CULL_FACE):De(i.CULL_FACE);let be=q.side===gn;_e&&(be=!be),Be(be),q.blending===_s&&q.transparent===!1?Ue(Er):Ue(q.blending,q.blendEquation,q.blendSrc,q.blendDst,q.blendEquationAlpha,q.blendSrcAlpha,q.blendDstAlpha,q.blendColor,q.blendAlpha,q.premultipliedAlpha),a.setFunc(q.depthFunc),a.setTest(q.depthTest),a.setMask(q.depthWrite),s.setMask(q.colorWrite);let ie=q.stencilWrite;c.setTest(ie),ie&&(c.setMask(q.stencilWriteMask),c.setFunc(q.stencilFunc,q.stencilRef,q.stencilFuncMask),c.setOp(q.stencilFail,q.stencilZFail,q.stencilZPass)),Mt(q.polygonOffset,q.polygonOffsetFactor,q.polygonOffsetUnits),q.alphaToCoverage===!0?De(i.SAMPLE_ALPHA_TO_COVERAGE):Ke(i.SAMPLE_ALPHA_TO_COVERAGE)}function Be(q){z!==q&&(q?i.frontFace(i.CW):i.frontFace(i.CCW),z=q)}function dt(q){q!==nf?(De(i.CULL_FACE),q!==B&&(q===Au?i.cullFace(i.BACK):q===rf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ke(i.CULL_FACE),B=q}function et(q){q!==V&&(W&&i.lineWidth(q),V=q)}function Mt(q,_e,be){q?(De(i.POLYGON_OFFSET_FILL),(G!==_e||X!==be)&&(G=_e,X=be,a.getReversed()&&(_e=-_e,be=-be),i.polygonOffset(_e,be))):Ke(i.POLYGON_OFFSET_FILL)}function pt(q){q?De(i.SCISSOR_TEST):Ke(i.SCISSOR_TEST)}function wt(q){q===void 0&&(q=i.TEXTURE0+Y-1),Z!==q&&(i.activeTexture(q),Z=q)}function j(q,_e,be){be===void 0&&(Z===null?be=i.TEXTURE0+Y-1:be=Z);let ie=de[be];ie===void 0&&(ie={type:void 0,texture:void 0},de[be]=ie),(ie.type!==q||ie.texture!==_e)&&(Z!==be&&(i.activeTexture(be),Z=be),i.bindTexture(q,_e||$e[q]),ie.type=q,ie.texture=_e)}function Bt(){let q=de[Z];q!==void 0&&q.type!==void 0&&(i.bindTexture(q.type,null),q.type=void 0,q.texture=void 0)}function at(){try{i.compressedTexImage2D(...arguments)}catch(q){ut("WebGLState:",q)}}function Pt(){try{i.compressedTexImage3D(...arguments)}catch(q){ut("WebGLState:",q)}}function Te(){try{i.texSubImage2D(...arguments)}catch(q){ut("WebGLState:",q)}}function xt(){try{i.texSubImage3D(...arguments)}catch(q){ut("WebGLState:",q)}}function K(){try{i.compressedTexSubImage2D(...arguments)}catch(q){ut("WebGLState:",q)}}function ae(){try{i.compressedTexSubImage3D(...arguments)}catch(q){ut("WebGLState:",q)}}function F(){try{i.texStorage2D(...arguments)}catch(q){ut("WebGLState:",q)}}function R(){try{i.texStorage3D(...arguments)}catch(q){ut("WebGLState:",q)}}function $(){try{i.texImage2D(...arguments)}catch(q){ut("WebGLState:",q)}}function ce(){try{i.texImage3D(...arguments)}catch(q){ut("WebGLState:",q)}}function ue(q){return _[q]!==void 0?_[q]:i.getParameter(q)}function Le(q,_e){_[q]!==_e&&(i.pixelStorei(q,_e),_[q]=_e)}function Ae(q){fe.equals(q)===!1&&(i.scissor(q.x,q.y,q.z,q.w),fe.copy(q))}function pe(q){Re.equals(q)===!1&&(i.viewport(q.x,q.y,q.z,q.w),Re.copy(q))}function ge(q,_e){let be=d.get(_e);be===void 0&&(be=new WeakMap,d.set(_e,be));let ie=be.get(q);ie===void 0&&(ie=i.getUniformBlockIndex(_e,q.name),i.uniformBlockBinding(_e,ie,ie),be.set(q,ie))}function Oe(q,_e,be){let se=d.get(_e).get(q);u[se]!==be&&(i.bindBufferBase(i.UNIFORM_BUFFER,se,be),u[se]=be)}function Ze(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),f={},_={},Z=null,de={},m={},u={},g=new WeakMap,M=[],C=null,v=!1,S=null,E=null,P=null,T=null,D=null,A=null,y=null,b=new gt(0,0,0),k=0,N=!1,z=null,B=null,V=null,G=null,X=null,fe.set(0,0,i.canvas.width,i.canvas.height),Re.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),c.reset()}return{buffers:{color:s,depth:a,stencil:c},enable:De,disable:Ke,bindFramebuffer:Ct,getBoundFramebuffer:Se,drawBuffers:Ne,useProgram:yt,setBlending:Ue,setMaterial:qe,setFlipSided:Be,setCullFace:dt,setLineWidth:et,setPolygonOffset:Mt,setScissorTest:pt,activeTexture:wt,bindTexture:j,unbindTexture:Bt,compressedTexImage2D:at,compressedTexImage3D:Pt,texImage2D:$,texImage3D:ce,pixelStorei:Le,getParameter:ue,updateUBOMapping:ge,uniformBlockBinding:Oe,texStorage2D:F,texStorage3D:R,texSubImage2D:Te,texSubImage3D:xt,compressedTexSubImage2D:K,compressedTexSubImage3D:ae,scissor:Ae,viewport:pe,reset:Ze}}function pb(i,e,t,n,r,s,a){let c=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,u=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),d=new Ce,f=new WeakMap,_=new Set,m,g=new WeakMap,M=new Set,C=new FinalizationRegistry(F=>M.delete(F)),v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function S(F,R){return v?new OffscreenCanvas(F,R):Qs("canvas")}function E(F,R,$){let ce=1,ue=ae(F);if((ue.width>$||ue.height>$)&&(ce=$/Math.max(ue.width,ue.height)),ce<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){let Le=Math.floor(ce*ue.width),Ae=Math.floor(ce*ue.height);m===void 0&&(m=S(Le,Ae));let pe=R?S(Le,Ae):m;return pe.width=Le,pe.height=Ae,pe.getContext("2d").drawImage(F,0,0,Le,Ae),ht("WebGLRenderer: Texture has been resized from ("+ue.width+"x"+ue.height+") to ("+Le+"x"+Ae+")."),pe}else return"data"in F&&ht("WebGLRenderer: Image in DataTexture is too big ("+ue.width+"x"+ue.height+")."),F;return F}function P(F){return F.type===Rn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:F.generateMipmaps}function T(F){i.generateMipmap(F)}function D(F){return F.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?i.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function A(F,R,$,ce,ue,Le=!1){if(F!==null){if(i[F]!==void 0)return i[F];ht("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let Ae;ce&&(Ae=e.get("EXT_texture_norm16"),Ae||ht("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let pe=R;if(R===i.RED&&($===i.FLOAT&&(pe=i.R32F),$===i.HALF_FLOAT&&(pe=i.R16F),$===i.UNSIGNED_BYTE&&(pe=i.R8),$===i.UNSIGNED_SHORT&&Ae&&(pe=Ae.R16_EXT),$===i.SHORT&&Ae&&(pe=Ae.R16_SNORM_EXT)),R===i.RED_INTEGER&&($===i.UNSIGNED_BYTE&&(pe=i.R8UI),$===i.UNSIGNED_SHORT&&(pe=i.R16UI),$===i.UNSIGNED_INT&&(pe=i.R32UI),$===i.BYTE&&(pe=i.R8I),$===i.SHORT&&(pe=i.R16I),$===i.INT&&(pe=i.R32I)),R===i.RG&&($===i.FLOAT&&(pe=i.RG32F),$===i.HALF_FLOAT&&(pe=i.RG16F),$===i.UNSIGNED_BYTE&&(pe=i.RG8),$===i.UNSIGNED_SHORT&&Ae&&(pe=Ae.RG16_EXT),$===i.SHORT&&Ae&&(pe=Ae.RG16_SNORM_EXT)),R===i.RG_INTEGER&&($===i.UNSIGNED_BYTE&&(pe=i.RG8UI),$===i.UNSIGNED_SHORT&&(pe=i.RG16UI),$===i.UNSIGNED_INT&&(pe=i.RG32UI),$===i.BYTE&&(pe=i.RG8I),$===i.SHORT&&(pe=i.RG16I),$===i.INT&&(pe=i.RG32I)),R===i.RGB_INTEGER&&($===i.UNSIGNED_BYTE&&(pe=i.RGB8UI),$===i.UNSIGNED_SHORT&&(pe=i.RGB16UI),$===i.UNSIGNED_INT&&(pe=i.RGB32UI),$===i.BYTE&&(pe=i.RGB8I),$===i.SHORT&&(pe=i.RGB16I),$===i.INT&&(pe=i.RGB32I)),R===i.RGBA_INTEGER&&($===i.UNSIGNED_BYTE&&(pe=i.RGBA8UI),$===i.UNSIGNED_SHORT&&(pe=i.RGBA16UI),$===i.UNSIGNED_INT&&(pe=i.RGBA32UI),$===i.BYTE&&(pe=i.RGBA8I),$===i.SHORT&&(pe=i.RGBA16I),$===i.INT&&(pe=i.RGBA32I)),R===i.RGB&&($===i.UNSIGNED_SHORT&&Ae&&(pe=Ae.RGB16_EXT),$===i.SHORT&&Ae&&(pe=Ae.RGB16_SNORM_EXT),$===i.UNSIGNED_INT_5_9_9_9_REV&&(pe=i.RGB9_E5),$===i.UNSIGNED_INT_10F_11F_11F_REV&&(pe=i.R11F_G11F_B10F)),R===i.RGBA){let ge=Le?js:Lt.getTransfer(ue);$===i.FLOAT&&(pe=i.RGBA32F),$===i.HALF_FLOAT&&(pe=i.RGBA16F),$===i.UNSIGNED_BYTE&&(pe=ge===Gt?i.SRGB8_ALPHA8:i.RGBA8),$===i.UNSIGNED_SHORT&&Ae&&(pe=Ae.RGBA16_EXT),$===i.SHORT&&Ae&&(pe=Ae.RGBA16_SNORM_EXT),$===i.UNSIGNED_SHORT_4_4_4_4&&(pe=i.RGBA4),$===i.UNSIGNED_SHORT_5_5_5_1&&(pe=i.RGB5_A1)}return(pe===i.R16F||pe===i.R32F||pe===i.RG16F||pe===i.RG32F||pe===i.RGBA16F||pe===i.RGBA32F)&&e.get("EXT_color_buffer_float"),pe}function y(F,R){let $;return F?R===null||R===Kn||R===Rr?$=i.DEPTH24_STENCIL8:R===Rn?$=i.DEPTH32F_STENCIL8:R===vs&&($=i.DEPTH24_STENCIL8,ht("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===Kn||R===Rr?$=i.DEPTH_COMPONENT24:R===Rn?$=i.DEPTH_COMPONENT32F:R===vs&&($=i.DEPTH_COMPONENT16),$}function b(F,R){return P(F)===!0||F.isFramebufferTexture&&F.minFilter!==en&&F.minFilter!==wn?Math.log2(Math.max(R.width,R.height))+1:F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?R.mipmaps.length:1}function k(F){let R=new WeakRef(F);n.get(F).__ref=R,M.add(R),C.register(F,R,R)}function N(F){let R=n.get(F).__ref;R!==void 0&&(M.delete(R),C.unregister(R))}function z(F){V(F.target)}function B(F){G(F.target)}function V(F){F.removeEventListener("dispose",z),N(F),Y(F),F.isVideoTexture&&f.delete(F),F.isHTMLTexture&&_.delete(F)}function G(F){F.removeEventListener("dispose",B),N(F),te(F)}function X(){for(let F of M){let R=F.deref();R!==void 0&&(R.isRenderTarget===!0?G(R):V(R))}M.clear(),_.clear()}function Y(F){let R=n.get(F);if(R.__webglInit===void 0)return;let $=F.source,ce=g.get($);if(ce){let ue=ce[R.__cacheKey];ue.usedTimes--,ue.usedTimes===0&&W(F),Object.keys(ce).length===0&&g.delete($)}n.remove(F)}function W(F){let R=n.get(F);i.deleteTexture(R.__webglTexture);let $=F.source,ce=g.get($);delete ce[R.__cacheKey],a.memory.textures--}function te(F){let R=n.get(F);R.__depthDisposeCallback&&R.__depthDisposeCallback();let $=F.depthTexture;if($&&$.renderTarget===F&&V($),F.isWebGLCubeRenderTarget)for(let ue=0;ue<6;ue++){if(Array.isArray(R.__webglFramebuffer[ue]))for(let Le=0;Le<R.__webglFramebuffer[ue].length;Le++)i.deleteFramebuffer(R.__webglFramebuffer[ue][Le]);else i.deleteFramebuffer(R.__webglFramebuffer[ue]);R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer[ue])}else{if(Array.isArray(R.__webglFramebuffer))for(let ue=0;ue<R.__webglFramebuffer.length;ue++)i.deleteFramebuffer(R.__webglFramebuffer[ue]);else i.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&i.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let ue=0;ue<R.__webglColorRenderbuffer.length;ue++)R.__webglColorRenderbuffer[ue]&&i.deleteRenderbuffer(R.__webglColorRenderbuffer[ue]);R.__webglDepthRenderbuffer&&i.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let ce=F.textures;for(let ue=0,Le=ce.length;ue<Le;ue++){let Ae=n.get(ce[ue]);Ae.__webglTexture&&(i.deleteTexture(Ae.__webglTexture),a.memory.textures--),n.remove(ce[ue])}n.remove(F)}let re=0;function Z(){re=0}function de(){return re}function ye(F){re=F}function We(){let F=re;return F>=r.maxTextures&&ht("WebGLTextures: Trying to use "+(F+1)+" texture units while this GPU supports only "+r.maxTextures),re+=1,F}function fe(F){let R=[];return R.push(F.wrapS),R.push(F.wrapT),R.push(F.wrapR||0),R.push(F.magFilter),R.push(F.minFilter),R.push(F.anisotropy),R.push(F.internalFormat),R.push(F.format),R.push(F.type),R.push(F.generateMipmaps),R.push(F.mipmapsAutoUpdate),R.push(F.premultiplyAlpha),R.push(F.flipY),R.push(F.unpackAlignment),R.push(F.colorSpace),R.join()}function Re(F,R){let $=n.get(F);if(F.isVideoTexture&&xt(F),F.isRenderTargetTexture===!1&&F.isExternalTexture!==!0&&F.version>0&&$.__version!==F.version){let ce=F.image;if(ce===null)ht("WebGLRenderer: Texture marked for update but no image data found.");else if(ce.complete===!1)ht("WebGLRenderer: Texture marked for update but image is incomplete");else{Ue($,F,R);return}}else F.isExternalTexture&&($.__webglTexture=F.sourceTexture?F.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,$.__webglTexture,i.TEXTURE0+R)}function He(F,R){let $=n.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&$.__version!==F.version){Ue($,F,R);return}else F.isExternalTexture&&($.__webglTexture=F.sourceTexture?F.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,$.__webglTexture,i.TEXTURE0+R)}function $e(F,R){let $=n.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&$.__version!==F.version){Ue($,F,R);return}t.bindTexture(i.TEXTURE_3D,$.__webglTexture,i.TEXTURE0+R)}function De(F,R){let $=n.get(F);if(F.version>0&&$.__version!==F.version){qe($,F,R);return}t.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture,i.TEXTURE0+R)}let Ke={[ja]:i.REPEAT,[ui]:i.CLAMP_TO_EDGE,[Qa]:i.MIRRORED_REPEAT},Ct={[en]:i.NEAREST,[El]:i.NEAREST_MIPMAP_NEAREST,[zu]:i.NEAREST_MIPMAP_LINEAR,[wn]:i.LINEAR,[Tf]:i.LINEAR_MIPMAP_NEAREST,[Ar]:i.LINEAR_MIPMAP_LINEAR},Se={[Pf]:i.NEVER,[Zu]:i.ALWAYS,[If]:i.LESS,[qu]:i.LEQUAL,[Lf]:i.EQUAL,[Yu]:i.GEQUAL,[Df]:i.GREATER,[Ff]:i.NOTEQUAL};function Ne(F,R){let $=R.magFilter,ce=R.minFilter;if(R.type===Rn&&R.format!==fi&&R.format!==Mi&&e.has("OES_texture_float_linear")===!1&&(($!==en||ce!==en&&ce!==El)&&hi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),$=en,ce=ce!==en&&ce!==wn&&R.mipmaps.length>0?El:en),i.texParameteri(F,i.TEXTURE_WRAP_S,Ke[R.wrapS]),i.texParameteri(F,i.TEXTURE_WRAP_T,Ke[R.wrapT]),(F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY)&&i.texParameteri(F,i.TEXTURE_WRAP_R,Ke[R.wrapR]),i.texParameteri(F,i.TEXTURE_MAG_FILTER,Ct[$]),i.texParameteri(F,i.TEXTURE_MIN_FILTER,Ct[ce]),R.compareFunction&&(i.texParameteri(F,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(F,i.TEXTURE_COMPARE_FUNC,Se[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===en||R.minFilter!==zu&&R.minFilter!==Ar||R.type===Rn&&e.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||n.get(R).__currentAnisotropy){let ue=e.get("EXT_texture_filter_anisotropic");i.texParameterf(F,ue.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,r.getMaxAnisotropy())),n.get(R).__currentAnisotropy=R.anisotropy}}}function yt(F,R){let $=!1;F.__webglInit===void 0&&(F.__webglInit=!0,R.addEventListener("dispose",z),k(R));let ce=R.source,ue=g.get(ce);ue===void 0&&(ue={},g.set(ce,ue));let Le=fe(R);if(Le!==F.__cacheKey){ue[Le]===void 0&&(ue[Le]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,$=!0),ue[Le].usedTimes++;let Ae=ue[F.__cacheKey];Ae!==void 0&&(ue[F.__cacheKey].usedTimes--,Ae.usedTimes===0&&W(R)),F.__cacheKey=Le,F.__webglTexture=ue[Le].texture}return $}function Me(F,R,$){return Math.floor(Math.floor(F/$)/R)}function Fe(F,R,$,ce){let Le=F.updateRanges;if(Le.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,R.width,R.height,$,ce,R.data);else{Le.sort((Ze,q)=>Ze.start-q.start);let Ae=0;for(let Ze=1;Ze<Le.length;Ze++){let q=Le[Ae],_e=Le[Ze],be=q.start+q.count,ie=Me(_e.start,R.width,4),se=Me(q.start,R.width,4);_e.start<=be+1&&ie===se&&Me(_e.start+_e.count-1,R.width,4)===ie?q.count=Math.max(q.count,_e.start+_e.count-q.start):(++Ae,Le[Ae]=_e)}Le.length=Ae+1;let pe=t.getParameter(i.UNPACK_ROW_LENGTH),ge=t.getParameter(i.UNPACK_SKIP_PIXELS),Oe=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,R.width);for(let Ze=0,q=Le.length;Ze<q;Ze++){let _e=Le[Ze],be=Math.floor(_e.start/4),ie=Math.ceil(_e.count/4),se=be%R.width,ze=Math.floor(be/R.width),st=ie,we=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,se),t.pixelStorei(i.UNPACK_SKIP_ROWS,ze),t.texSubImage2D(i.TEXTURE_2D,0,se,ze,st,we,$,ce,R.data)}F.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,pe),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ge),t.pixelStorei(i.UNPACK_SKIP_ROWS,Oe)}}function Ue(F,R,$){let ce=i.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(ce=i.TEXTURE_2D_ARRAY),R.isData3DTexture&&(ce=i.TEXTURE_3D);let ue=yt(F,R),Le=R.source;t.bindTexture(ce,F.__webglTexture,i.TEXTURE0+$);let Ae=n.get(Le);if(Le.version!==Ae.__version||ue===!0){if(t.activeTexture(i.TEXTURE0+$),(typeof ImageBitmap<"u"&&R.image instanceof ImageBitmap)===!1){let we=Lt.getPrimaries(Lt.workingColorSpace),lt=R.colorSpace===Bi?null:Lt.getPrimaries(R.colorSpace),tt=R.colorSpace===Bi||we===lt?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt)}t.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment);let ge=E(R.image,!1,r.maxTextureSize);ge=K(R,ge);let Oe=s.convert(R.format,R.colorSpace),Ze=s.convert(R.type),q=A(R.internalFormat,Oe,Ze,R.normalized,R.colorSpace,R.isVideoTexture);Ne(ce,R);let _e,be=R.mipmaps,ie=R.isVideoTexture!==!0,se=Ae.__version===void 0||ue===!0,ze=Le.dataReady,st=b(R,ge);if(R.isDepthTexture)q=y(R.format===Mi,R.type),se&&(ie?t.texStorage2D(i.TEXTURE_2D,1,q,ge.width,ge.height):t.texImage2D(i.TEXTURE_2D,0,q,ge.width,ge.height,0,Oe,Ze,null));else if(R.isDataTexture)if(be.length>0){ie&&se&&t.texStorage2D(i.TEXTURE_2D,st,q,be[0].width,be[0].height);for(let we=0,lt=be.length;we<lt;we++)_e=be[we],ie?ze&&t.texSubImage2D(i.TEXTURE_2D,we,0,0,_e.width,_e.height,Oe,Ze,_e.data):t.texImage2D(i.TEXTURE_2D,we,q,_e.width,_e.height,0,Oe,Ze,_e.data);R.generateMipmaps=!1}else ie?(se&&t.texStorage2D(i.TEXTURE_2D,st,q,ge.width,ge.height),ze&&Fe(R,ge,Oe,Ze)):t.texImage2D(i.TEXTURE_2D,0,q,ge.width,ge.height,0,Oe,Ze,ge.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){ie&&se&&t.texStorage3D(i.TEXTURE_2D_ARRAY,st,q,be[0].width,be[0].height,ge.depth);for(let we=0,lt=be.length;we<lt;we++)if(_e=be[we],R.format!==Qn)if(Oe!==null)if(ie){if(ze)if(R.layerUpdates.size>0){let tt=rh(_e.width,_e.height,R.format,R.type);for(let ke of R.layerUpdates){let vt=_e.data.subarray(ke*tt/_e.data.BYTES_PER_ELEMENT,(ke+1)*tt/_e.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,we,0,0,ke,_e.width,_e.height,1,Oe,vt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,we,0,0,0,_e.width,_e.height,ge.depth,Oe,_e.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,we,q,_e.width,_e.height,ge.depth,0,_e.data,0,0);else ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ie?ze&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,we,0,0,0,_e.width,_e.height,ge.depth,Oe,Ze,_e.data):t.texImage3D(i.TEXTURE_2D_ARRAY,we,q,_e.width,_e.height,ge.depth,0,Oe,Ze,_e.data);R.layerUpdates.size>0&&R.clearLayerUpdates()}else{ie&&se&&t.texStorage2D(i.TEXTURE_2D,st,q,be[0].width,be[0].height);for(let we=0,lt=be.length;we<lt;we++)_e=be[we],R.format!==Qn?Oe!==null?ie?ze&&t.compressedTexSubImage2D(i.TEXTURE_2D,we,0,0,_e.width,_e.height,Oe,_e.data):t.compressedTexImage2D(i.TEXTURE_2D,we,q,_e.width,_e.height,0,_e.data):ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ie?ze&&t.texSubImage2D(i.TEXTURE_2D,we,0,0,_e.width,_e.height,Oe,Ze,_e.data):t.texImage2D(i.TEXTURE_2D,we,q,_e.width,_e.height,0,Oe,Ze,_e.data)}else if(R.isDataArrayTexture)if(ie){if(se&&t.texStorage3D(i.TEXTURE_2D_ARRAY,st,q,ge.width,ge.height,ge.depth),ze)if(R.layerUpdates.size>0){let we=rh(ge.width,ge.height,R.format,R.type);for(let lt of R.layerUpdates){let tt=ge.data.subarray(lt*we/ge.data.BYTES_PER_ELEMENT,(lt+1)*we/ge.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,lt,ge.width,ge.height,1,Oe,Ze,tt)}R.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ge.width,ge.height,ge.depth,Oe,Ze,ge.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,q,ge.width,ge.height,ge.depth,0,Oe,Ze,ge.data);else if(R.isData3DTexture)ie?(se&&t.texStorage3D(i.TEXTURE_3D,st,q,ge.width,ge.height,ge.depth),ze&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ge.width,ge.height,ge.depth,Oe,Ze,ge.data)):t.texImage3D(i.TEXTURE_3D,0,q,ge.width,ge.height,ge.depth,0,Oe,Ze,ge.data);else if(R.isFramebufferTexture){if(se)if(ie)t.texStorage2D(i.TEXTURE_2D,st,q,ge.width,ge.height);else{let we=ge.width,lt=ge.height;for(let tt=0;tt<st;tt++)t.texImage2D(i.TEXTURE_2D,tt,q,we,lt,0,Oe,Ze,null),we>>=1,lt>>=1}}else if(R.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let we=i.canvas;if(we.getAttribute("content")!=="drawable"&&we.setAttribute("content","drawable"),ge.hasAttribute("drawable")||ge.setAttribute("drawable",""),ge.parentNode!==we){we.appendChild(ge),_.add(R),we.onpaint=vt=>{let tn=vt.changedElements;for(let Pn of _)tn.includes(Pn.image)&&(Pn.needsUpdate=!0)},we.requestPaint();return}let lt;try{lt=we.getElementImageDefaultSize(ge)}catch(vt){if(vt.name!=="InvalidStateError")throw vt;we.requestPaint();return}let tt=Math.ceil(lt.width),ke=Math.ceil(lt.height);if(tt===0||ke===0)return;(se||F.__width!==tt||F.__height!==ke)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,tt,ke,0,i.RGBA,i.UNSIGNED_BYTE,null),F.__width=tt,F.__height=ke),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,ge,{width:tt,height:ke}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(be.length>0){if(ie&&se){let we=ae(be[0]);t.texStorage2D(i.TEXTURE_2D,st,q,we.width,we.height)}for(let we=0,lt=be.length;we<lt;we++)_e=be[we],ie?ze&&t.texSubImage2D(i.TEXTURE_2D,we,0,0,Oe,Ze,_e):t.texImage2D(i.TEXTURE_2D,we,q,Oe,Ze,_e);R.generateMipmaps=!1}else if(ie){if(se){let we=ae(ge);t.texStorage2D(i.TEXTURE_2D,st,q,we.width,we.height)}ze&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Oe,Ze,ge)}else t.texImage2D(i.TEXTURE_2D,0,q,Oe,Ze,ge);P(R)&&R.mipmapsAutoUpdate===!0&&T(ce),Ae.__version=Le.version,R.onUpdate&&R.onUpdate(R)}F.__version=R.version}function qe(F,R,$){if(R.image.length!==6)return;let ce=yt(F,R),ue=R.source;t.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+$);let Le=n.get(ue);if(ue.version!==Le.__version||ce===!0){t.activeTexture(i.TEXTURE0+$);let Ae=Lt.getPrimaries(Lt.workingColorSpace),pe=R.colorSpace===Bi?null:Lt.getPrimaries(R.colorSpace),ge=R.colorSpace===Bi||Ae===pe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ge);let Oe=R.isCompressedTexture||R.image[0].isCompressedTexture,Ze=R.image[0]&&R.image[0].isDataTexture,q=[];for(let ke=0;ke<6;ke++)!Oe&&!Ze?q[ke]=E(R.image[ke],!0,r.maxCubemapSize):q[ke]=Ze?R.image[ke].image:R.image[ke],q[ke]=K(R,q[ke]);let _e=q[0],be=s.convert(R.format,R.colorSpace),ie=s.convert(R.type),se=A(R.internalFormat,be,ie,R.normalized,R.colorSpace),ze=R.isVideoTexture!==!0,st=Le.__version===void 0||ce===!0,we=ue.dataReady,lt=b(R,_e);Ne(i.TEXTURE_CUBE_MAP,R);let tt;if(R.isDepthTexture){if(se=y(R.format===Mi,R.type),st)if(ze)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,se,_e.width,_e.height);else for(let ke=0;ke<6;ke++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,se,_e.width,_e.height,0,be,ie,null)}else if(Oe){ze&&st&&t.texStorage2D(i.TEXTURE_CUBE_MAP,lt,se,_e.width,_e.height);for(let ke=0;ke<6;ke++){tt=q[ke].mipmaps;for(let vt=0;vt<tt.length;vt++){let tn=tt[vt];R.format!==Qn?be!==null?ze?we&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,vt,0,0,tn.width,tn.height,be,tn.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,vt,se,tn.width,tn.height,0,tn.data):ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ze?we&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,vt,0,0,tn.width,tn.height,be,ie,tn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,vt,se,tn.width,tn.height,0,be,ie,tn.data)}}}else{if(tt=R.mipmaps,ze&&st){tt.length>0&&lt++;let ke=ae(q[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,lt,se,ke.width,ke.height)}for(let ke=0;ke<6;ke++)if(Ze){ze?we&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,0,0,q[ke].width,q[ke].height,be,ie,q[ke].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,se,q[ke].width,q[ke].height,0,be,ie,q[ke].data);for(let vt=0;vt<tt.length;vt++){let Pn=tt[vt].image[ke].image;ze?we&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,vt+1,0,0,Pn.width,Pn.height,be,ie,Pn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,vt+1,se,Pn.width,Pn.height,0,be,ie,Pn.data)}}else{ze?we&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,0,0,be,ie,q[ke]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,se,be,ie,q[ke]);for(let vt=0;vt<tt.length;vt++){let tn=tt[vt];ze?we&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,vt+1,0,0,be,ie,tn.image[ke]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,vt+1,se,be,ie,tn.image[ke])}}}P(R)&&R.mipmapsAutoUpdate===!0&&T(i.TEXTURE_CUBE_MAP),Le.__version=ue.version,R.onUpdate&&R.onUpdate(R)}F.__version=R.version}function Be(F,R,$,ce,ue,Le){let Ae=s.convert($.format,$.colorSpace),pe=s.convert($.type),ge=A($.internalFormat,Ae,pe,$.normalized,$.colorSpace),Oe=n.get(R),Ze=n.get($);if(Ze.__renderTarget=R,!Oe.__hasExternalTextures){let q=Math.max(1,R.width>>Le),_e=Math.max(1,R.height>>Le);ue===i.TEXTURE_3D||ue===i.TEXTURE_2D_ARRAY?t.texImage3D(ue,Le,ge,q,_e,R.depth,0,Ae,pe,null):t.texImage2D(ue,Le,ge,q,_e,0,Ae,pe,null)}t.bindFramebuffer(i.FRAMEBUFFER,F),Te(R)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ce,ue,Ze.__webglTexture,0,Pt(R)):(ue===i.TEXTURE_2D||ue>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ue<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ce,ue,Ze.__webglTexture,Le),t.bindFramebuffer(i.FRAMEBUFFER,null)}function dt(F,R,$){if(i.bindRenderbuffer(i.RENDERBUFFER,F),R.depthBuffer){let ce=R.depthTexture,ue=ce&&ce.isDepthTexture?ce.type:null,Le=y(R.stencilBuffer,ue),Ae=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Te(R)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Pt(R),Le,R.width,R.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,Pt(R),Le,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,Le,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ae,i.RENDERBUFFER,F)}else{let ce=R.textures;for(let ue=0;ue<ce.length;ue++){let Le=ce[ue],Ae=s.convert(Le.format,Le.colorSpace),pe=s.convert(Le.type),ge=A(Le.internalFormat,Ae,pe,Le.normalized,Le.colorSpace);Te(R)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Pt(R),ge,R.width,R.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,Pt(R),ge,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,ge,R.width,R.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function et(F,R,$){let ce=R.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,F),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ue=n.get(R.depthTexture);ue.__renderTarget=R;let Le=ce?R.depthTexture.image[0]:R.depthTexture.image;(!ue.__webglTexture||Le.width!==R.width||Le.height!==R.height)&&(Le.width=R.width,Le.height=R.height,R.depthTexture.needsUpdate=!0),ce?De(R.depthTexture,0):Re(R.depthTexture,0);let Ae=ue.__webglTexture,pe=Pt(R),ge=ce?i.TEXTURE_CUBE_MAP_POSITIVE_X+$:i.TEXTURE_2D,Oe=R.depthTexture.format===Mi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(R.depthTexture.format===fi)Te(R)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Oe,ge,Ae,0,pe):i.framebufferTexture2D(i.FRAMEBUFFER,Oe,ge,Ae,0);else if(R.depthTexture.format===Mi)Te(R)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Oe,ge,Ae,0,pe):i.framebufferTexture2D(i.FRAMEBUFFER,Oe,ge,Ae,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Mt(F){let R=n.get(F),$=F.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==F.depthTexture){let ce=F.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),ce){let ue=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,ce.removeEventListener("dispose",ue)};ce.addEventListener("dispose",ue),R.__depthDisposeCallback=ue}R.__boundDepthTexture=ce}if(F.depthTexture&&!R.__autoAllocateDepthBuffer)if($)for(let ce=0;ce<6;ce++)et(R.__webglFramebuffer[ce],F,ce);else F.texture.mipmaps.length>0?et(R.__webglFramebuffer[0],F,0):et(R.__webglFramebuffer,F,0);else if($){R.__webglDepthbuffer=[];for(let ce=0;ce<6;ce++)if(t.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[ce]),R.__webglDepthbuffer[ce]===void 0)R.__webglDepthbuffer[ce]=i.createRenderbuffer(),dt(R.__webglDepthbuffer[ce],F,!1);else{let ue=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Le=R.__webglDepthbuffer[ce];i.bindRenderbuffer(i.RENDERBUFFER,Le),i.framebufferRenderbuffer(i.FRAMEBUFFER,ue,i.RENDERBUFFER,Le)}}else if(F.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=i.createRenderbuffer(),dt(R.__webglDepthbuffer,F,!1);else{let ue=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Le=R.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Le),i.framebufferRenderbuffer(i.FRAMEBUFFER,ue,i.RENDERBUFFER,Le)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function pt(F,R,$){let ce=n.get(F);R!==void 0&&Be(ce.__webglFramebuffer,F,F.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),$!==void 0&&Mt(F)}function wt(F){let R=F.texture,$=n.get(F),ce=n.get(R);F.addEventListener("dispose",B),k(F);let ue=F.textures,Le=F.isWebGLCubeRenderTarget===!0,Ae=ue.length>1;if(Ae||(ce.__webglTexture===void 0&&(ce.__webglTexture=i.createTexture()),ce.__version=R.version,a.memory.textures++),Le){$.__webglFramebuffer=[];for(let pe=0;pe<6;pe++)if(R.mipmaps.length>0){$.__webglFramebuffer[pe]=[];for(let ge=0;ge<R.mipmaps.length;ge++)$.__webglFramebuffer[pe][ge]=i.createFramebuffer()}else $.__webglFramebuffer[pe]=i.createFramebuffer()}else{if(R.mipmaps.length>0){$.__webglFramebuffer=[];for(let pe=0;pe<R.mipmaps.length;pe++)$.__webglFramebuffer[pe]=i.createFramebuffer()}else $.__webglFramebuffer=i.createFramebuffer();if(Ae)for(let pe=0,ge=ue.length;pe<ge;pe++){let Oe=n.get(ue[pe]);Oe.__webglTexture===void 0&&(Oe.__webglTexture=i.createTexture(),a.memory.textures++)}if(F.samples>0&&Te(F)===!1){$.__webglMultisampledFramebuffer=i.createFramebuffer(),$.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let pe=0;pe<ue.length;pe++){let ge=ue[pe];$.__webglColorRenderbuffer[pe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,$.__webglColorRenderbuffer[pe]);let Oe=s.convert(ge.format,ge.colorSpace),Ze=s.convert(ge.type),q=A(ge.internalFormat,Oe,Ze,ge.normalized,ge.colorSpace,F.isXRRenderTarget===!0),_e=Pt(F);i.renderbufferStorageMultisample(i.RENDERBUFFER,_e,q,F.width,F.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.RENDERBUFFER,$.__webglColorRenderbuffer[pe])}i.bindRenderbuffer(i.RENDERBUFFER,null),F.depthBuffer&&($.__webglDepthRenderbuffer=i.createRenderbuffer(),dt($.__webglDepthRenderbuffer,F,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Le){t.bindTexture(i.TEXTURE_CUBE_MAP,ce.__webglTexture),Ne(i.TEXTURE_CUBE_MAP,R);for(let pe=0;pe<6;pe++)if(R.mipmaps.length>0)for(let ge=0;ge<R.mipmaps.length;ge++)Be($.__webglFramebuffer[pe][ge],F,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,ge);else Be($.__webglFramebuffer[pe],F,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0);P(R)?T(i.TEXTURE_CUBE_MAP):R.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),t.unbindTexture()}else if(Ae){for(let pe=0,ge=ue.length;pe<ge;pe++){let Oe=ue[pe],Ze=n.get(Oe),q=i.TEXTURE_2D;(F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(q=F.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(q,Ze.__webglTexture),Ne(q,Oe),Be($.__webglFramebuffer,F,Oe,i.COLOR_ATTACHMENT0+pe,q,0),P(Oe)&&T(q)}t.unbindTexture()}else{let pe=i.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(pe=F.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(pe,ce.__webglTexture),Ne(pe,R),R.mipmaps.length>0)for(let ge=0;ge<R.mipmaps.length;ge++)Be($.__webglFramebuffer[ge],F,R,i.COLOR_ATTACHMENT0,pe,ge);else Be($.__webglFramebuffer,F,R,i.COLOR_ATTACHMENT0,pe,0);P(R)?T(pe):R.mipmaps.length>0&&i.texParameteri(pe,i.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),t.unbindTexture()}F.depthBuffer&&Mt(F)}function j(F){let R=F.textures;for(let $=0,ce=R.length;$<ce;$++){let ue=R[$];if(P(ue)&&ue.mipmapsAutoUpdate===!0){let Le=D(F),Ae=n.get(ue).__webglTexture;t.bindTexture(Le,Ae),T(Le),t.unbindTexture()}}}let Bt=[];function at(F){if(F.samples>0){if(Te(F)===!1){let R=F.textures,$=F.width,ce=F.height,ue=i.COLOR_BUFFER_BIT,Le=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ae=n.get(F),pe=R.length>1;if(pe)for(let Oe=0;Oe<R.length;Oe++)t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Oe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Oe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),F.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer);for(let Oe=0;Oe<R.length;Oe++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(ue|=i.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(ue|=i.STENCIL_BUFFER_BIT)),pe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ae.__webglColorRenderbuffer[Oe]);let Ze=n.get(R[Oe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ze,0)}i.blitFramebuffer(0,0,$,ce,0,0,$,ce,ue,i.NEAREST),u===!0&&(Bt.length=0,Bt.push(i.COLOR_ATTACHMENT0+Oe),F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&Bt.push(Le),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Bt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),pe)for(let Oe=0;Oe<R.length;Oe++){t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Oe,i.RENDERBUFFER,Ae.__webglColorRenderbuffer[Oe]);let Ze=n.get(R[Oe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Oe,i.TEXTURE_2D,Ze,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&u){let R=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[R])}}}function Pt(F){return Math.min(r.maxSamples,F.samples)}function Te(F){let R=n.get(F);return F.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function xt(F){let R=a.render.frame;f.get(F)!==R&&(f.set(F,R),F.update())}function K(F,R){let $=F.colorSpace,ce=F.format,ue=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||$!==Ks&&$!==Bi&&(Lt.getTransfer($)===Gt?(ce!==Qn||ue!==Cn)&&ht("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ut("WebGLTextures: Unsupported texture color space:",$)),R}function ae(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(d.width=F.naturalWidth||F.width,d.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(d.width=F.displayWidth,d.height=F.displayHeight):(d.width=F.width,d.height=F.height),d}this.allocateTextureUnit=We,this.resetTextureUnits=Z,this.getTextureUnits=de,this.setTextureUnits=ye,this.setTexture2D=Re,this.setTexture2DArray=He,this.setTexture3D=$e,this.setTextureCube=De,this.rebindTextures=pt,this.setupRenderTarget=wt,this.updateRenderTargetMipmap=j,this.updateMultisampleRenderTarget=at,this.setupDepthRenderbuffer=Mt,this.setupFrameBufferTexture=Be,this.useMultisampledRTT=Te,this.dispose=X}function mb(i,e){function t(n,r=Bi){let s,a=Lt.getTransfer(r);if(n===Cn)return i.UNSIGNED_BYTE;if(n===Al)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Rl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Vu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Wu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Hu)return i.BYTE;if(n===Gu)return i.SHORT;if(n===vs)return i.UNSIGNED_SHORT;if(n===Tl)return i.INT;if(n===Kn)return i.UNSIGNED_INT;if(n===Rn)return i.FLOAT;if(n===jn)return i.HALF_FLOAT;if(n===Xu)return i.ALPHA;if(n===$u)return i.RGB;if(n===Qn)return i.RGBA;if(n===fi)return i.DEPTH_COMPONENT;if(n===Mi)return i.DEPTH_STENCIL;if(n===Cl)return i.RED;if(n===Pl)return i.RED_INTEGER;if(n===ir)return i.RG;if(n===Il)return i.RG_INTEGER;if(n===Ll)return i.RGBA_INTEGER;if(n===Do||n===Fo||n===No||n===Uo)if(a===Gt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Do)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Fo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===No)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Uo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Do)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Fo)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===No)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Uo)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Dl||n===Fl||n===Nl||n===Ul)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Dl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Fl)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Nl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ul)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ol||n===Bl||n===kl||n===zl||n===Hl||n===Oo||n===Gl)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Ol||n===Bl)return a===Gt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===kl)return a===Gt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===zl)return s.COMPRESSED_R11_EAC;if(n===Hl)return s.COMPRESSED_SIGNED_R11_EAC;if(n===Oo)return s.COMPRESSED_RG11_EAC;if(n===Gl)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Vl||n===Wl||n===Xl||n===$l||n===ql||n===Yl||n===Zl||n===Jl||n===Kl||n===jl||n===Ql||n===ec||n===tc||n===nc)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Vl)return a===Gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Wl)return a===Gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Xl)return a===Gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===$l)return a===Gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ql)return a===Gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Yl)return a===Gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Zl)return a===Gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Jl)return a===Gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Kl)return a===Gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===jl)return a===Gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ql)return a===Gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ec)return a===Gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===tc)return a===Gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===nc)return a===Gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ic||n===rc||n===sc)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===ic)return a===Gt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===rc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===sc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===oc||n===ac||n===Bo||n===lc)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===oc)return s.COMPRESSED_RED_RGTC1_EXT;if(n===ac)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Bo)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===lc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Rr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var gb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,_b=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,ph=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ao(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new xi({vertexShader:gb,fragmentShader:_b,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ut(new Mr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},mh=class extends pi{constructor(e,t){super();let n=this,r=null,s=1,a=null,c="local-floor",u=1,d=null,f=null,_=null,m=null,g=null,M=null,C=typeof XRWebGLBinding<"u",v=new ph,S={},E=t.getContextAttributes(),P=null,T=null,D=[],A=[],y=new Ce,b=null,k=null,N=new xn;N.viewport=new $t;let z=new xn;z.viewport=new $t;let B=[N,z],V=new bl,G=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(fe){let Re=D[fe];return Re===void 0&&(Re=new ss,D[fe]=Re),Re.getTargetRaySpace()},this.getControllerGrip=function(fe){let Re=D[fe];return Re===void 0&&(Re=new ss,D[fe]=Re),Re.getGripSpace()},this.getHand=function(fe){let Re=D[fe];return Re===void 0&&(Re=new ss,D[fe]=Re),Re.getHandSpace()};function Y(fe){let Re=A.indexOf(fe.inputSource);if(Re===-1)return;let He=D[Re];He!==void 0&&(He.update(fe.inputSource,fe.frame,d||a),He.dispatchEvent({type:fe.type,data:fe.inputSource}))}function W(){r.removeEventListener("select",Y),r.removeEventListener("selectstart",Y),r.removeEventListener("selectend",Y),r.removeEventListener("squeeze",Y),r.removeEventListener("squeezestart",Y),r.removeEventListener("squeezeend",Y),r.removeEventListener("end",W),r.removeEventListener("inputsourceschange",te);for(let fe=0;fe<D.length;fe++){let Re=A[fe];Re!==null&&(A[fe]=null,D[fe].disconnect(Re))}G=null,X=null,v.reset();for(let fe in S)delete S[fe];if(e.setRenderTarget(P),g=null,m=null,_=null,r=null,T=null,We.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(y.width,y.height,!1),k!==null){let fe=k.camera;fe.fov=k.fov,fe.zoom=k.zoom,fe.updateProjectionMatrix(),k=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(fe){s=fe,n.isPresenting===!0&&ht("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(fe){c=fe,n.isPresenting===!0&&ht("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return d||a},this.setReferenceSpace=function(fe){d=fe},this.getBaseLayer=function(){return m!==null?m:g},this.getBinding=function(){return _===null&&C&&(_=new XRWebGLBinding(r,t)),_},this.getFrame=function(){return M},this.getSession=function(){return r},this.setSession=async function(fe){if(r=fe,r!==null){if(P=e.getRenderTarget(),r.addEventListener("select",Y),r.addEventListener("selectstart",Y),r.addEventListener("selectend",Y),r.addEventListener("squeeze",Y),r.addEventListener("squeezestart",Y),r.addEventListener("squeezeend",Y),r.addEventListener("end",W),r.addEventListener("inputsourceschange",te),E.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(y),C&&"createProjectionLayer"in XRWebGLBinding.prototype){let He=null,$e=null,De=null;E.depth&&(De=E.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,He=E.stencil?Mi:fi,$e=E.stencil?Rr:Kn);let Ke={colorFormat:t.RGBA8,depthFormat:De,scaleFactor:s};_=this.getBinding(),m=_.createProjectionLayer(Ke),r.updateRenderState({layers:[m]}),e.setPixelRatio(1),e.setSize(m.textureWidth,m.textureHeight,!1),T=new Nn(m.textureWidth,m.textureHeight,{format:Qn,type:Cn,depthTexture:new Ui(m.textureWidth,m.textureHeight,$e,void 0,void 0,void 0,void 0,void 0,void 0,He),stencilBuffer:E.stencil,colorSpace:e.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}else{let He={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:s};g=new XRWebGLLayer(r,t,He),r.updateRenderState({baseLayer:g}),e.setPixelRatio(1),e.setSize(g.framebufferWidth,g.framebufferHeight,!1),T=new Nn(g.framebufferWidth,g.framebufferHeight,{format:Qn,type:Cn,colorSpace:e.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(u),d=null,a=await r.requestReferenceSpace(c),We.setContext(r),We.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function te(fe){for(let Re=0;Re<fe.removed.length;Re++){let He=fe.removed[Re],$e=A.indexOf(He);$e>=0&&(A[$e]=null,D[$e].disconnect(He))}for(let Re=0;Re<fe.added.length;Re++){let He=fe.added[Re],$e=A.indexOf(He);if($e===-1){for(let Ke=0;Ke<D.length;Ke++)if(Ke>=A.length){A.push(He),$e=Ke;break}else if(A[Ke]===null){A[Ke]=He,$e=Ke;break}if($e===-1)break}let De=D[$e];De&&De.connect(He)}}function re(fe,Re){Re===null?fe.matrixWorld.copy(fe.matrix):fe.matrixWorld.multiplyMatrices(Re.matrixWorld,fe.matrix),fe.matrixWorldInverse.copy(fe.matrixWorld).invert()}this.updateCamera=function(fe){if(r===null)return;let Re=fe.near,He=fe.far;v.texture!==null&&(v.depthNear>0&&(Re=v.depthNear),v.depthFar>0&&(He=v.depthFar)),V.near=z.near=N.near=Re,V.far=z.far=N.far=He,(G!==V.near||X!==V.far)&&(r.updateRenderState({depthNear:V.near,depthFar:V.far}),G=V.near,X=V.far),V.layers.mask=fe.layers.mask|6,N.layers.mask=V.layers.mask&-5,z.layers.mask=V.layers.mask&-3;let $e=fe.parent,De=V.cameras;re(V,$e);for(let Ke=0;Ke<De.length;Ke++)re(De[Ke],$e);V.projectionMatrix.copy(N.projectionMatrix),V.projectionMatrixInverse.copy(N.projectionMatrixInverse),k===null&&fe.isPerspectiveCamera&&(k={camera:fe,fov:fe.fov,zoom:fe.zoom}),Z(fe,V,$e)};function Z(fe,Re,He){He===null?fe.matrix.copy(Re.matrixWorld):(fe.matrix.copy(He.matrixWorld),fe.matrix.invert(),fe.matrix.multiply(Re.matrixWorld)),fe.matrix.decompose(fe.position,fe.quaternion,fe.scale),fe.updateMatrixWorld(!0),fe.projectionMatrix.copy(Re.projectionMatrix),fe.projectionMatrixInverse.copy(Re.projectionMatrixInverse),fe.isPerspectiveCamera&&(fe.fov=ns*2*Math.atan(1/fe.projectionMatrix.elements[5]),fe.zoom=1)}this.getCamera=function(){return V},this.getFoveation=function(){if(!(m===null&&g===null))return u},this.setFoveation=function(fe){u=fe,m!==null&&(m.fixedFoveation=fe),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=fe)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(V)},this.getCameraTexture=function(fe){return S[fe]};let de=null;function ye(fe,Re){if(f=Re.getViewerPose(d||a),M=Re,f!==null){let He=f.views;g!==null&&(e.setRenderTargetFramebuffer(T,g.framebuffer),e.setRenderTarget(T));let $e=!1;He.length!==V.cameras.length&&(V.cameras.length=0,$e=!0);for(let Se=0;Se<He.length;Se++){let Ne=He[Se],yt=null;if(g!==null)yt=g.getViewport(Ne);else{let Fe=_.getViewSubImage(m,Ne);yt=Fe.viewport,Se===0&&(e.setRenderTargetTextures(T,Fe.colorTexture,Fe.depthStencilTexture),e.setRenderTarget(T))}let Me=B[Se];Me===void 0&&(Me=new xn,Me.layers.enable(Se),Me.viewport=new $t,B[Se]=Me),Me.matrix.fromArray(Ne.transform.matrix),Me.matrix.decompose(Me.position,Me.quaternion,Me.scale),Me.projectionMatrix.fromArray(Ne.projectionMatrix),Me.projectionMatrixInverse.copy(Me.projectionMatrix).invert(),Me.viewport.set(yt.x,yt.y,yt.width,yt.height),Se===0&&(V.matrix.copy(Me.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale)),$e===!0&&V.cameras.push(Me)}let De=r.enabledFeatures;if(De&&De.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&C){_=n.getBinding();let Se=_.getDepthInformation(He[0]);Se&&Se.isValid&&Se.texture&&v.init(Se,r.renderState)}if(De&&De.includes("camera-access")&&C){e.state.unbindTexture(),_=n.getBinding();for(let Se=0;Se<He.length;Se++){let Ne=He[Se].camera;if(Ne){let yt=S[Ne];yt||(yt=new ao,S[Ne]=yt);let Me=_.getCameraImage(Ne);yt.sourceTexture=Me}}}}for(let He=0;He<D.length;He++){let $e=A[He],De=D[He];$e!==null&&De!==void 0&&De.update($e,Re,d||a)}de&&de(fe,Re),Re.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Re}),M=null}let We=new _p;We.setAnimationLoop(ye),this.setAnimationLoop=function(fe){de=fe},this.dispose=function(){}}},vb=new rt,Ap=new mt;Ap.set(-1,0,0,0,1,0,0,0,1);function xb(i,e){function t(v,S){v.matrixAutoUpdate===!0&&v.updateMatrix(),S.value.copy(v.matrix)}function n(v,S){S.color.getRGB(v.fogColor.value,th(i)),S.isFog?(v.fogNear.value=S.near,v.fogFar.value=S.far):S.isFogExp2&&(v.fogDensity.value=S.density)}function r(v,S,E,P,T){S.isNodeMaterial?S.uniformsNeedUpdate=!1:S.isMeshBasicMaterial?s(v,S):S.isMeshLambertMaterial?(s(v,S),S.envMap&&(v.envMapIntensity.value=S.envMapIntensity)):S.isMeshToonMaterial?(s(v,S),_(v,S)):S.isMeshPhongMaterial?(s(v,S),f(v,S),S.envMap&&(v.envMapIntensity.value=S.envMapIntensity)):S.isMeshStandardMaterial?(s(v,S),m(v,S),S.isMeshPhysicalMaterial&&g(v,S,T)):S.isMeshMatcapMaterial?(s(v,S),M(v,S)):S.isMeshDepthMaterial?s(v,S):S.isMeshDistanceMaterial?(s(v,S),C(v,S)):S.isMeshNormalMaterial?s(v,S):S.isLineBasicMaterial?(a(v,S),S.isLineDashedMaterial&&c(v,S)):S.isPointsMaterial?u(v,S,E,P):S.isSpriteMaterial?d(v,S):S.isShadowMaterial?(v.color.value.copy(S.color),v.opacity.value=S.opacity):S.isShaderMaterial&&(S.uniformsNeedUpdate=!1)}function s(v,S){v.opacity.value=S.opacity,S.color&&v.diffuse.value.copy(S.color),S.emissive&&v.emissive.value.copy(S.emissive).multiplyScalar(S.emissiveIntensity),S.map&&(v.map.value=S.map,t(S.map,v.mapTransform)),S.alphaMap&&(v.alphaMap.value=S.alphaMap,t(S.alphaMap,v.alphaMapTransform)),S.bumpMap&&(v.bumpMap.value=S.bumpMap,t(S.bumpMap,v.bumpMapTransform),v.bumpScale.value=S.bumpScale,S.side===gn&&(v.bumpScale.value*=-1)),S.normalMap&&(v.normalMap.value=S.normalMap,t(S.normalMap,v.normalMapTransform),v.normalScale.value.copy(S.normalScale),S.side===gn&&v.normalScale.value.negate()),S.displacementMap&&(v.displacementMap.value=S.displacementMap,t(S.displacementMap,v.displacementMapTransform),v.displacementScale.value=S.displacementScale,v.displacementBias.value=S.displacementBias),S.emissiveMap&&(v.emissiveMap.value=S.emissiveMap,t(S.emissiveMap,v.emissiveMapTransform)),S.specularMap&&(v.specularMap.value=S.specularMap,t(S.specularMap,v.specularMapTransform)),S.alphaTest>0&&(v.alphaTest.value=S.alphaTest);let E=e.get(S),P=E.envMap,T=E.envMapRotation;P&&(v.envMap.value=P,v.envMapRotation.value.setFromMatrix4(vb.makeRotationFromEuler(T)).transpose(),P.isCubeTexture&&P.isRenderTargetTexture===!1&&v.envMapRotation.value.premultiply(Ap),v.reflectivity.value=S.reflectivity,v.ior.value=S.ior,v.refractionRatio.value=S.refractionRatio),S.lightMap&&(v.lightMap.value=S.lightMap,v.lightMapIntensity.value=S.lightMapIntensity,t(S.lightMap,v.lightMapTransform)),S.aoMap&&(v.aoMap.value=S.aoMap,v.aoMapIntensity.value=S.aoMapIntensity,t(S.aoMap,v.aoMapTransform))}function a(v,S){v.diffuse.value.copy(S.color),v.opacity.value=S.opacity,S.map&&(v.map.value=S.map,t(S.map,v.mapTransform))}function c(v,S){v.dashSize.value=S.dashSize,v.totalSize.value=S.dashSize+S.gapSize,v.scale.value=S.scale}function u(v,S,E,P){v.diffuse.value.copy(S.color),v.opacity.value=S.opacity,v.size.value=S.size*E,v.scale.value=P*.5,S.map&&(v.map.value=S.map,t(S.map,v.uvTransform)),S.alphaMap&&(v.alphaMap.value=S.alphaMap,t(S.alphaMap,v.alphaMapTransform)),S.alphaTest>0&&(v.alphaTest.value=S.alphaTest)}function d(v,S){v.diffuse.value.copy(S.color),v.opacity.value=S.opacity,v.rotation.value=S.rotation,S.map&&(v.map.value=S.map,t(S.map,v.mapTransform)),S.alphaMap&&(v.alphaMap.value=S.alphaMap,t(S.alphaMap,v.alphaMapTransform)),S.alphaTest>0&&(v.alphaTest.value=S.alphaTest)}function f(v,S){v.specular.value.copy(S.specular),v.shininess.value=Math.max(S.shininess,1e-4)}function _(v,S){S.gradientMap&&(v.gradientMap.value=S.gradientMap)}function m(v,S){v.metalness.value=S.metalness,S.metalnessMap&&(v.metalnessMap.value=S.metalnessMap,t(S.metalnessMap,v.metalnessMapTransform)),v.roughness.value=S.roughness,S.roughnessMap&&(v.roughnessMap.value=S.roughnessMap,t(S.roughnessMap,v.roughnessMapTransform)),S.envMap&&(v.envMapIntensity.value=S.envMapIntensity)}function g(v,S,E){v.ior.value=S.ior,S.diffuseRoughness>0&&(v.diffuseRoughness.value=S.diffuseRoughness,S.diffuseRoughnessMap&&(v.diffuseRoughnessMap.value=S.diffuseRoughnessMap,t(S.diffuseRoughnessMap,v.diffuseRoughnessMapTransform))),S.sheen>0&&(v.sheenColor.value.copy(S.sheenColor).multiplyScalar(S.sheen),v.sheenRoughness.value=S.sheenRoughness,S.sheenColorMap&&(v.sheenColorMap.value=S.sheenColorMap,t(S.sheenColorMap,v.sheenColorMapTransform)),S.sheenRoughnessMap&&(v.sheenRoughnessMap.value=S.sheenRoughnessMap,t(S.sheenRoughnessMap,v.sheenRoughnessMapTransform))),S.clearcoat>0&&(v.clearcoat.value=S.clearcoat,v.clearcoatRoughness.value=S.clearcoatRoughness,S.clearcoatMap&&(v.clearcoatMap.value=S.clearcoatMap,t(S.clearcoatMap,v.clearcoatMapTransform)),S.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=S.clearcoatRoughnessMap,t(S.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),S.clearcoatNormalMap&&(v.clearcoatNormalMap.value=S.clearcoatNormalMap,t(S.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(S.clearcoatNormalScale),S.side===gn&&v.clearcoatNormalScale.value.negate())),S.dispersion>0&&(v.dispersion.value=S.dispersion),S.retroreflectivity>0&&(v.retroreflectivity.value=S.retroreflectivity),S.iridescence>0&&(v.iridescence.value=S.iridescence,v.iridescenceIOR.value=S.iridescenceIOR,v.iridescenceThicknessMinimum.value=S.iridescenceThicknessMinimum,v.iridescenceThicknessMaximum.value=S.iridescenceThicknessMaximum,S.iridescenceMap&&(v.iridescenceMap.value=S.iridescenceMap,t(S.iridescenceMap,v.iridescenceMapTransform)),S.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=S.iridescenceThicknessMap,t(S.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),S.transmission>0&&(v.transmission.value=S.transmission,v.transmissionSamplerMap.value=E.texture,v.transmissionSamplerSize.value.set(E.width,E.height),S.transmissionMap&&(v.transmissionMap.value=S.transmissionMap,t(S.transmissionMap,v.transmissionMapTransform)),v.thickness.value=S.thickness,S.thicknessMap&&(v.thicknessMap.value=S.thicknessMap,t(S.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=S.attenuationDistance,v.attenuationColor.value.copy(S.attenuationColor)),S.anisotropy>0&&(v.anisotropyVector.value.set(S.anisotropy*Math.cos(S.anisotropyRotation),S.anisotropy*Math.sin(S.anisotropyRotation)),S.anisotropyMap&&(v.anisotropyMap.value=S.anisotropyMap,t(S.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=S.specularIntensity,v.specularColor.value.copy(S.specularColor),S.specularColorMap&&(v.specularColorMap.value=S.specularColorMap,t(S.specularColorMap,v.specularColorMapTransform)),S.specularIntensityMap&&(v.specularIntensityMap.value=S.specularIntensityMap,t(S.specularIntensityMap,v.specularIntensityMapTransform))}function M(v,S){S.matcap&&(v.matcap.value=S.matcap)}function C(v,S){let E=e.get(S).light;v.referencePosition.value.setFromMatrixPosition(E.matrixWorld),v.nearDistance.value=E.shadow.camera.near,v.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function yb(i,e,t,n){let r={},s={};function a(E,P){let T=P.program;n.uniformBlockBinding(E,T,r[E.id])}function c(E,P){let T=r[E.id];T===void 0&&(M(E),T=u(E),r[E.id]=T,E.addEventListener("dispose",v));let D=P.program;n.updateUBOMapping(E,D);let A=e.render.frame;s[E.id]!==A&&(d(E),s[E.id]=A)}function u(E){let P=i.createBuffer(),T=E.__size,D=E.usage;return i.bindBuffer(i.UNIFORM_BUFFER,P),i.bufferData(i.UNIFORM_BUFFER,T,D),i.bindBuffer(i.UNIFORM_BUFFER,null),P}function d(E){let P=r[E.id],T=E.uniforms,D=E.__cache;i.bindBuffer(i.UNIFORM_BUFFER,P);for(let A=0,y=T.length;A<y;A++){let b=T[A];if(Array.isArray(b))for(let k=0,N=b.length;k<N;k++)f(b[k],A,k,D);else f(b,A,0,D)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(E,P,T,D){if(m(E,P,T,D)===!0){let A=E.__offset,y=E.value;if(Array.isArray(y)){let b=0;for(let k=0;k<y.length;k++){let N=y[k],z=C(N,!0);_(N,E.__data,b),b+=z.storage/Float32Array.BYTES_PER_ELEMENT}}else _(y,E.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,A,E.__data)}}function _(E,P,T){typeof E=="number"||typeof E=="boolean"?P[T]=E:E.isMatrix3?(P[T]=E.elements[0],P[T+1]=E.elements[1],P[T+2]=E.elements[2],P[T+3]=0,P[T+4]=E.elements[3],P[T+5]=E.elements[4],P[T+6]=E.elements[5],P[T+7]=0,P[T+8]=E.elements[6],P[T+9]=E.elements[7],P[T+10]=E.elements[8],P[T+11]=0):ArrayBuffer.isView(E)?P.set(E.subarray(0,P.length-T),T):E.toArray(P,T)}function m(E,P,T,D){let A=E.value,y=P+"_"+T;if(Array.isArray(A)){D[y]===void 0&&(D[y]=[]);let b=D[y],k=!1;for(let N=0;N<A.length;N++)g(A[N],b,N)===!0&&(k=!0);return k}return g(A,D,y)}function g(E,P,T){if(P[T]===void 0)return typeof E=="number"||typeof E=="boolean"?P[T]=E:ArrayBuffer.isView(E)?P[T]=E.slice():P[T]=E.clone(),!0;{let D=P[T];if(typeof E=="number"||typeof E=="boolean"){if(D!==E)return P[T]=E,!0}else{if(ArrayBuffer.isView(E))return!0;if(D.equals(E)===!1)return D.copy(E),!0}}return!1}function M(E){let P=E.uniforms,T=0,D=16;for(let y=0,b=P.length;y<b;y++){let k=Array.isArray(P[y])?P[y]:[P[y]];for(let N=0,z=k.length;N<z;N++){let B=k[N],V=Array.isArray(B.value)?B.value:[B.value],G=Array.isArray(P[y])||Array.isArray(B.value),X=T;for(let W=0,te=V.length;W<te;W++){let re=V[W],Z=C(re,G),de=T%D,ye=de%Z.boundary,We=de+ye;T+=ye,We!==0&&D-We<Z.storage&&(T+=D-We),W===0&&(X=T),T+=Z.storage}let Y=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new Y((T-X)/Float32Array.BYTES_PER_ELEMENT),B.__offset=X}}let A=T%D;return A>0&&(T+=D-A),E.__size=T,E.__cache={},this}function C(E,P){let T={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(T.boundary=4,T.storage=4):E.isVector2?(T.boundary=8,T.storage=8):E.isVector3||E.isColor?(T.boundary=16,T.storage=12):E.isVector4?(T.boundary=16,T.storage=16):E.isMatrix3?(T.boundary=16,T.storage=48):E.isMatrix4?(T.boundary=16,T.storage=64):E.isTexture?ht("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(E)?(T.boundary=16,T.storage=E.byteLength):ht("WebGLRenderer: Unsupported uniform value type.",E),P===!0&&(T.boundary=16,T.storage=Math.ceil(T.storage/16)*16),T}function v(E){let P=E.target;P.removeEventListener("dispose",v),i.deleteBuffer(r[P.id]),delete r[P.id],delete s[P.id]}function S(){for(let E in r)i.deleteBuffer(r[E]);r={},s={}}return{bind:a,update:c,dispose:S}}var Mb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Si=null;function Sb(){return Si===null&&(Si=new io(Mb,16,16,ir,jn),Si.name="DFG_LUT",Si.minFilter=wn,Si.magFilter=wn,Si.wrapS=ui,Si.wrapT=ui,Si.generateMipmaps=!1,Si.needsUpdate=!0),Si}var fc=class{constructor(e={}){let{canvas:t=Uf(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:c=!1,premultipliedAlpha:u=!0,preserveDrawingBuffer:d=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:_=!1,reversedDepthBuffer:m=!1,outputBufferType:g=Cn}=e;this.isWebGLRenderer=!0;let M;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");M=n.getContextAttributes().alpha}else M=a;let C=g,v=new Set([Ll,Il,Pl]),S=new Set([Cn,Kn,vs,Rr,Al,Rl]),E=new Uint32Array(4),P=new Int32Array(4),T={textures:[],min:[],max:[],resolution:[],intensity:[]},D=null,A=null,y=[],b=[],k=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=yi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let N=this,z=!1,B=null,V=null,G=null,X=null;this._outputColorSpace=Dn;let Y=0,W=0,te=null,re=-1,Z=null,de=new $t,ye=new $t,We=null,fe=new gt(0),Re=0,He=t.width,$e=t.height,De=1,Ke=null,Ct=null,Se=new $t(0,0,He,$e),Ne=new $t(0,0,He,$e),yt=!1,Me=new Ji,Fe=new rl,Ue=!1,qe=!1,Be=new rt,dt=new J,et=new $t,Mt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},pt=!1;function wt(){return te===null?De:1}let j=n;function Bt(O,Q){return t.getContext(O,Q)}let at,Pt,Te,xt,K,ae,F,R,$,ce,ue,Le,Ae,pe,ge,Oe,Ze,q,_e,be,ie,se,ze;try{let O={alpha:!0,depth:r,stencil:s,antialias:c,premultipliedAlpha:u,preserveDrawingBuffer:d,powerPreference:f,failIfMajorPerformanceCaveat:_};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",lt,!1),t.addEventListener("webglcontextrestored",tt,!1),t.addEventListener("webglcontextcreationerror",ke,!1),j===null){let Q="webgl2";if(j=Bt(Q,O),j===null)throw Bt(Q)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}st()}catch(O){throw t.removeEventListener("webglcontextlost",lt,!1),t.removeEventListener("webglcontextrestored",tt,!1),t.removeEventListener("webglcontextcreationerror",ke,!1),ut("WebGLRenderer: "+O.message),O}function st(){at=new DS(j),at.init(),ie=new mb(j,at),Pt=new SS(j,at,e,ie),Te=new fb(j,at),Pt.reversedDepthBuffer&&m&&Te.buffers.depth.setReversed(!0),V=j.createFramebuffer(),G=j.createFramebuffer(),X=j.createFramebuffer(),xt=new US(j),K=new Q1,ae=new pb(j,at,Te,K,Pt,ie,xt),F=new LS(N),R=new Nx(j),se=new yS(j,R),$=new FS(j,R,xt,se),ce=new BS(j,$,R,se,xt),q=new OS(j,Pt,ae),ge=new bS(K),ue=new j1(N,F,at,Pt,se,ge),Le=new xb(N,K),Ae=new tb,pe=new ab(at),Ze=new xS(N,F,Te,ce,M,u),Oe=new db(N,ce,Pt),ze=new yb(j,xt,Pt,Te),_e=new MS(j,at,xt),be=new NS(j,at,xt),xt.programs=ue.programs,N.capabilities=Pt,N.extensions=at,N.properties=K,N.renderLists=Ae,N.shadowMap=Oe,N.state=Te,N.info=xt}C!==Cn&&(k=new zS(C,t.width,t.height,c,r,s));let we=new mh(N,j);this.xr=we,this.getContext=function(){return j},this.getContextAttributes=function(){return j.getContextAttributes()},this.forceContextLoss=function(){let O=at.get("WEBGL_lose_context");O&&O.loseContext()},this.forceContextRestore=function(){let O=at.get("WEBGL_lose_context");O&&O.restoreContext()},this.getPixelRatio=function(){return De},this.setPixelRatio=function(O){O===void 0||O===De||(De=O,this.setSize(He,$e,!1))},this.getSize=function(O){return O.set(He,$e)},this.setSize=function(O,Q,he=!0){if(we.isPresenting){ht("WebGLRenderer: Can't change size while VR device is presenting.");return}He=O,$e=Q,t.width=Math.floor(O*De),t.height=Math.floor(Q*De),he===!0&&(t.style.width=O+"px",t.style.height=Q+"px"),k!==null&&k.setSize(t.width,t.height),this.setViewport(0,0,O,Q)},this.getDrawingBufferSize=function(O){return O.set(He*De,$e*De).floor()},this.setDrawingBufferSize=function(O,Q,he){He=O,$e=Q,De=he,t.width=Math.floor(O*he),t.height=Math.floor(Q*he),k!==null&&k.setSize(t.width,t.height),this.setViewport(0,0,O,Q)},this.setEffects=function(O){if(C===Cn){ut("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(O){for(let Q=0;Q<O.length;Q++)if(O[Q].isOutputPass===!0){ht("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}k.setEffects(O||[])},this.getCurrentViewport=function(O){return O.copy(de)},this.getViewport=function(O){return O.copy(Se)},this.setViewport=function(O,Q,he,le){O.isVector4?Se.set(O.x,O.y,O.z,O.w):Se.set(O,Q,he,le),Te.viewport(de.copy(Se).multiplyScalar(wt()).round())},this.getScissor=function(O){return O.copy(Ne)},this.setScissor=function(O,Q,he,le){O.isVector4?Ne.set(O.x,O.y,O.z,O.w):Ne.set(O,Q,he,le),Te.scissor(ye.copy(Ne).multiplyScalar(wt()).round())},this.getScissorTest=function(){return yt},this.setScissorTest=function(O){Te.setScissorTest(yt=O)},this.setOpaqueSort=function(O){Ke=O},this.setTransparentSort=function(O){Ct=O},this.getClearColor=function(O){return O.copy(Ze.getClearColor())},this.setClearColor=function(){Ze.setClearColor(...arguments)},this.getClearAlpha=function(){return Ze.getClearAlpha()},this.setClearAlpha=function(){Ze.setClearAlpha(...arguments)},this.clear=function(O=!0,Q=!0,he=!0){let le=0;if(O){let ee=!1;if(te!==null){let Ge=te.texture.format;ee=v.has(Ge)}if(ee){let Ge=te.texture.type,je=S.has(Ge),Ve=Ze.getClearColor(),Xe=Ze.getClearAlpha(),nt=Ve.r,ct=Ve.g,Rt=Ve.b;je?(E[0]=nt,E[1]=ct,E[2]=Rt,E[3]=Xe,j.clearBufferuiv(j.COLOR,0,E)):(P[0]=nt,P[1]=ct,P[2]=Rt,P[3]=Xe,j.clearBufferiv(j.COLOR,0,P))}else le|=j.COLOR_BUFFER_BIT}Q&&(le|=j.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),he&&(le|=j.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),le!==0&&j.clear(le)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(O){O.setRenderer(this),B=O},this.dispose=function(){t.removeEventListener("webglcontextlost",lt,!1),t.removeEventListener("webglcontextrestored",tt,!1),t.removeEventListener("webglcontextcreationerror",ke,!1),k!==null&&k.dispose(),Ze.dispose(),Ae.dispose(),pe.dispose(),ae.dispose(),K.dispose(),F.dispose(),ce.dispose(),$.dispose(),se.dispose(),ze.dispose(),ue.dispose(),we.dispose(),we.removeEventListener("sessionstart",lr),we.removeEventListener("sessionend",Dr),Ei.stop()};function lt(O){O.preventDefault(),Ku("WebGLRenderer: Context Lost."),z=!0}function tt(){Ku("WebGLRenderer: Context Restored."),z=!1;let O=xt.autoReset,Q=Oe.enabled,he=Oe.autoUpdate,le=Oe.needsUpdate,ee=Oe.type;st(),xt.autoReset=O,Oe.enabled=Q,Oe.autoUpdate=he,Oe.needsUpdate=le,Oe.type=ee}function ke(O){ut("WebGLRenderer: A WebGL context could not be created. Reason: ",O.statusMessage)}function vt(O){let Q=O.target;Q.removeEventListener("dispose",vt),tn(Q)}function tn(O){Pn(O),K.remove(O)}function Pn(O){let Q=K.get(O).programs;Q!==void 0&&(Q.forEach(function(he){ue.releaseProgram(he)}),(O.isShaderMaterial||O.isNodeMaterial)&&ue.releaseShaderCache(O))}this.renderBufferDirect=function(O,Q,he,le,ee,Ge){Q===null&&(Q=Mt);let je=ee.isMesh&&ee.matrixWorld.determinantAffine()<0,Ve=Gi(O,Q,he,le,ee);Te.setMaterial(le,je);let Xe=he.index,nt=1;if(le.wireframe===!0){if(Xe=$.getWireframeAttribute(he),Xe===void 0)return;nt=2}let ct=he.drawRange,Rt=he.attributes.position,Qe=ct.start*nt,Et=(ct.start+ct.count)*nt;Ge!==null&&(Qe=Math.max(Qe,Ge.start*nt),Et=Math.min(Et,(Ge.start+Ge.count)*nt)),Xe!==null?(Qe=Math.max(Qe,0),Et=Math.min(Et,Xe.count)):Rt!=null&&(Qe=Math.max(Qe,0),Et=Math.min(Et,Rt.count));let Zt=Et-Qe;if(Zt<0||Zt===1/0)return;se.setup(ee,le,Ve,he,Xe);let I,ot=_e;if(Xe!==null&&(I=R.get(Xe),ot=be,ot.setIndex(I)),ee.isMesh)le.wireframe===!0?(Te.setLineWidth(le.wireframeLinewidth*wt()),ot.setMode(j.LINES)):ot.setMode(j.TRIANGLES);else if(ee.isLine){let dn=le.linewidth;dn===void 0&&(dn=1),Te.setLineWidth(dn*wt()),ee.isLineSegments?ot.setMode(j.LINES):ee.isLineLoop?ot.setMode(j.LINE_LOOP):ot.setMode(j.LINE_STRIP)}else ee.isPoints?ot.setMode(j.POINTS):ee.isSprite&&ot.setMode(j.TRIANGLES);if(ee.isBatchedMesh)if(at.get("WEBGL_multi_draw"))ot.renderMultiDraw(ee._multiDrawStarts,ee._multiDrawCounts,ee._multiDrawCount);else{let dn=ee._multiDrawStarts,Je=ee._multiDrawCounts,nn=ee._multiDrawCount,Nt=Xe?R.get(Xe).bytesPerElement:1,Ti=K.get(le).currentProgram.getUniforms();for(let fn=0;fn<nn;fn++)Ti.setValue(j,"_gl_DrawID",fn),ot.render(dn[fn]/Nt,Je[fn])}else if(ee.isInstancedMesh)ot.renderInstances(Qe,Zt,ee.count);else if(he.isInstancedBufferGeometry){let dn=he._maxInstanceCount!==void 0?he._maxInstanceCount:1/0,Je=Math.min(he.instanceCount,dn);ot.renderInstances(Qe,Zt,Je)}else ot.render(Qe,Zt)};function Bn(O,Q,he,le){B!==null&&O.isNodeMaterial&&B.setObject(le,O),Ue===!0&&ge.setState(O,he,!1),O.transparent===!0&&O.side===cn&&O.forceSinglePass===!1?(O.side=gn,O.needsUpdate=!0,cr(O,Q,le),O.side=tr,O.needsUpdate=!0,cr(O,Q,le),O.side=cn):cr(O,Q,le)}this.compile=function(O,Q,he=null){he===null&&(he=O),B!==null&&B.renderStart(O,Q,he),A=pe.get(he),A.init(Q),b.push(A),he.traverseVisible(function(ee){ee.isLight&&ee.layers.test(Q.layers)&&(A.pushLight(ee),ee.castShadow&&A.pushShadow(ee))}),O!==he&&O.traverseVisible(function(ee){ee.isLight&&ee.layers.test(Q.layers)&&(A.pushLight(ee),ee.castShadow&&A.pushShadow(ee))}),A.setupLights(),B!==null&&B.updateLights(A.state.lightsArray),qe=this.localClippingEnabled,Ue=ge.init(this.clippingPlanes,qe),Ue===!0&&ge.setGlobalState(this.clippingPlanes,Q),B!==null&&Oe.render(A.state.shadowsArray,he,Q);let le=new Set;return O.traverse(function(ee){if(!(ee.isMesh||ee.isPoints||ee.isLine||ee.isSprite))return;let Ge=ee.material;if(Ge)if(Array.isArray(Ge))for(let je=0;je<Ge.length;je++){let Ve=Ge[je];Bn(Ve,he,Q,ee),le.add(Ve)}else Bn(Ge,he,Q,ee),le.add(Ge)}),A=b.pop(),B!==null&&B.renderEnd(),le},this.compileAsync=function(O,Q,he=null){let le=this.compile(O,Q,he);return new Promise(ee=>{function Ge(){if(le.forEach(function(je){let Xe=K.get(je).currentProgram;(Xe===void 0||Xe.isReady())&&le.delete(je)}),le.size===0){ee(O);return}setTimeout(Ge,10)}at.get("KHR_parallel_shader_compile")!==null?Ge():setTimeout(Ge,10)})};let Cs=null;function Lr(O){Cs&&Cs(O)}function lr(){Ei.stop()}function Dr(){Ei.start()}let Ei=new _p;Ei.setAnimationLoop(Lr),typeof self<"u"&&Ei.setContext(self),this.setAnimationLoop=function(O){Cs=O,we.setAnimationLoop(O),O===null?Ei.stop():Ei.start()},we.addEventListener("sessionstart",lr),we.addEventListener("sessionend",Dr),this.render=function(O,Q){if(Q!==void 0&&Q.isCamera!==!0){ut("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(z===!0)return;B!==null&&B.renderStart(O,Q);let he=we.enabled===!0&&we.isPresenting===!0,le=k!==null&&(te===null||he)&&k.begin(N,te);if(O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),Q.parent===null&&Q.matrixWorldAutoUpdate===!0&&Q.updateMatrixWorld(),we.enabled===!0&&we.isPresenting===!0&&(k===null||k.isCompositing()===!1)&&(we.cameraAutoUpdate===!0&&we.updateCamera(Q),Q=we.getCamera()),O.isScene===!0&&O.onBeforeRender(N,O,Q,te),A=pe.get(O,b.length),A.init(Q),A.state.textureUnits=ae.getTextureUnits(),b.push(A),Be.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),Q.isArrayCamera?Fe.setFromArrayCamera(Q):Me.setFromProjectionMatrix(Be,Hn,Q.reversedDepth),qe=this.localClippingEnabled,Ue=ge.init(this.clippingPlanes,qe),D=Ae.get(O,y.length),D.init(),y.push(D),this.info.render.frame++,we.enabled===!0&&we.isPresenting===!0){let je=N.xr.getDepthSensingMesh();je!==null&&Ps(je,Q,-1/0,N.sortObjects)}Ps(O,Q,0,N.sortObjects),D.finish(),B!==null&&B.updateLights(A.state.lightsArray),N.sortObjects===!0&&D.sort(Ke,Ct),pt=we.enabled===!1||we.isPresenting===!1||we.hasDepthSensing()===!1,pt&&Ze.addToRenderList(D,O),this.info.autoReset===!0&&this.info.reset(),Ue===!0&&ge.beginShadows();let ee=A.state.shadowsArray;if(Oe.render(ee,O,Q),Ue===!0&&ge.endShadows(),(le&&k.hasRenderPass())===!1){let je=D.opaque,Ve=D.transmissive;if(A.setupLights(),Q.isArrayCamera){let Xe=Q.cameras;if(Ve.length>0)for(let nt=0,ct=Xe.length;nt<ct;nt++){let Rt=Xe[nt];Is(je,Ve,O,Rt)}pt&&Ze.render(O);for(let nt=0,ct=Xe.length;nt<ct;nt++){let Rt=Xe[nt];qo(D,O,Rt,Rt.viewport)}}else Ve.length>0&&Is(je,Ve,O,Q),pt&&Ze.render(O),qo(D,O,Q)}te!==null&&W===0&&(ae.updateMultisampleRenderTarget(te),ae.updateRenderTargetMipmap(te)),le&&k.end(N),O.isScene===!0&&O.onAfterRender(N,O,Q),se.resetDefaultState(),re=-1,Z=null,b.pop(),b.length>0?(A=b[b.length-1],ae.setTextureUnits(A.state.textureUnits),Ue===!0&&ge.setGlobalState(N.clippingPlanes,A.state.camera)):A=null,y.pop(),y.length>0?D=y[y.length-1]:D=null,B!==null&&B.renderEnd()};function Ps(O,Q,he,le){if(O.visible===!1)return;if(O.layers.test(Q.layers)){if(O.isGroup)he=O.renderOrder;else if(O.isLOD)O.autoUpdate===!0&&O.update(Q);else if(O.isLight)A.pushLight(O),O.castShadow&&A.pushShadow(O);else if(O.isSprite){let je=Q.isArrayCamera?Fe:Me;if(!O.frustumCulled||O.intersectsFrustum(je)){le&&et.setFromMatrixPosition(O.matrixWorld).applyMatrix4(Be);let Ve=ce.update(O),Xe=O.material;Xe.visible&&D.push(O,Ve,Xe,he,et.z,null,Q)}}else if(O.isMesh||O.isLine||O.isPoints){let je=Q.isArrayCamera?Fe:Me;if(!O.frustumCulled||O.intersectsFrustum(je)){let Ve=ce.update(O),Xe=O.material;if(le&&(O.boundingSphere!==void 0?(O.boundingSphere===null&&O.computeBoundingSphere(),et.copy(O.boundingSphere.center)):(Ve.boundingSphere===null&&Ve.computeBoundingSphere(),et.copy(Ve.boundingSphere.center)),et.applyMatrix4(O.matrixWorld).applyMatrix4(Be)),Array.isArray(Xe)){let nt=Ve.groups;for(let ct=0,Rt=nt.length;ct<Rt;ct++){let Qe=nt[ct],Et=Xe[Qe.materialIndex];Et&&Et.visible&&D.push(O,Ve,Et,he,et.z,Qe,Q)}}else Xe.visible&&D.push(O,Ve,Xe,he,et.z,null,Q)}}}let Ge=O.children;for(let je=0,Ve=Ge.length;je<Ve;je++)Ps(Ge[je],Q,he,le)}function qo(O,Q,he,le){let{opaque:ee,transmissive:Ge,transparent:je}=O;A.setupLightsView(he),Ue===!0&&ge.setGlobalState(N.clippingPlanes,he),le&&Te.viewport(de.copy(le)),ee.length>0&&Fr(ee,Q,he),Ge.length>0&&Fr(Ge,Q,he),je.length>0&&Fr(je,Q,he),Te.buffers.depth.setTest(!0),Te.buffers.depth.setMask(!0),Te.buffers.color.setMask(!0),Te.setPolygonOffset(!1)}function Is(O,Q,he,le){if((he.isScene===!0?he.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[le.id]===void 0){let Qe=at.has("EXT_color_buffer_half_float")||at.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[le.id]=new Nn(1,1,{generateMipmaps:!0,type:Qe?jn:Cn,minFilter:Ar,samples:Math.max(4,Pt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Lt.workingColorSpace})}let Ge=A.state.transmissionRenderTarget[le.id],je=le.viewport||de;Ge.setSize(je.z*N.transmissionResolutionScale,je.w*N.transmissionResolutionScale);let Ve=N.getRenderTarget(),Xe=N.getActiveCubeFace(),nt=N.getActiveMipmapLevel();N.setRenderTarget(Ge),N.getClearColor(fe),Re=N.getClearAlpha(),Re<1&&N.setClearColor(16777215,.5),N.clear(),pt&&Ze.render(he);let ct=N.toneMapping;N.toneMapping=yi;let Rt=le.viewport;if(le.viewport!==void 0&&(le.viewport=void 0),A.setupLightsView(le),Ue===!0&&ge.setGlobalState(N.clippingPlanes,le),Fr(O,he,le),ae.updateMultisampleRenderTarget(Ge),ae.updateRenderTargetMipmap(Ge),at.has("WEBGL_multisampled_render_to_texture")===!1){let Qe=!1;for(let Et=0,Zt=Q.length;Et<Zt;Et++){let I=Q[Et],{object:ot,geometry:dn,material:Je,group:nn}=I;if(Je.side===cn&&ot.layers.test(le.layers)){let Nt=Je.side;Je.side=gn,Je.needsUpdate=!0,Yo(ot,he,le,dn,Je,nn),Je.side=Nt,Je.needsUpdate=!0,Qe=!0}}Qe===!0&&(ae.updateMultisampleRenderTarget(Ge),ae.updateRenderTargetMipmap(Ge))}N.setRenderTarget(Ve,Xe,nt),N.setClearColor(fe,Re),Rt!==void 0&&(le.viewport=Rt),N.toneMapping=ct}function Fr(O,Q,he){let le=Q.isScene===!0?Q.overrideMaterial:null;for(let ee=0,Ge=O.length;ee<Ge;ee++){let je=O[ee],{object:Ve,geometry:Xe,group:nt}=je,ct=je.material;ct.allowOverride===!0&&le!==null&&(ct=le),Ve.layers.test(he.layers)&&Yo(Ve,Q,he,Xe,ct,nt)}}function Yo(O,Q,he,le,ee,Ge){B!==null&&ee.isNodeMaterial&&B.setObject(O,ee),O.onBeforeRender(N,Q,he,le,ee,Ge),O.modelViewMatrix.multiplyMatrices(he.matrixWorldInverse,O.matrixWorld),O.normalMatrix.getNormalMatrix(O.modelViewMatrix),ee.onBeforeRender(N,Q,he,le,O,Ge),ee.transparent===!0&&ee.side===cn&&ee.forceSinglePass===!1?(ee.side=gn,ee.needsUpdate=!0,N.renderBufferDirect(he,Q,le,ee,O,Ge),ee.side=tr,ee.needsUpdate=!0,N.renderBufferDirect(he,Q,le,ee,O,Ge),ee.side=cn):N.renderBufferDirect(he,Q,le,ee,O,Ge),O.onAfterRender(N,Q,he,le,ee,Ge)}function Zo(O){let Q=0;for(let he of O)he.texture!==null&&Q++;return Q}function cr(O,Q,he){Q.isScene!==!0&&(Q=Mt);let le=K.get(O),ee=A.state.lights,Ge=A.state.shadowsArray,je=ee.state.version,Ve=ue.getParameters(O,ee.state,Ge,Q,he,A.state.lightProbeGridArray),Xe=ue.getProgramCacheKey(Ve),nt=le.programs;le.environment=O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial?Q.environment:null,le.fog=Q.fog;let ct=O.isMeshStandardMaterial||O.isMeshLambertMaterial&&!O.envMap||O.isMeshPhongMaterial&&!O.envMap;le.envMap=F.get(O.envMap||le.environment,ct),le.envMapRotation=le.environment!==null&&O.envMap===null?Q.environmentRotation:O.envMapRotation,nt===void 0&&(O.addEventListener("dispose",vt),nt=new Map,le.programs=nt,le.programVariants=new Map);let Rt=nt.get(Xe);if(Rt!==void 0){if(le.currentProgram===Rt&&le.lightsStateVersion===je)return Ls(O,Ve),Rt}else Ve.uniforms=ue.getUniforms(O),B!==null&&O.isNodeMaterial&&B.build(O,he,Ve),O.onBeforeCompile(Ve,N),Rt=ue.acquireProgram(Ve,Xe),nt.set(Xe,Rt),le.uniforms=Ve.uniforms;let Qe=le.uniforms;return(!O.isShaderMaterial&&!O.isRawShaderMaterial||O.clipping===!0)&&(Qe.clippingPlanes=ge.uniform),Ls(O,Ve),le.needsLights=Vi(O),le.lightsStateVersion=je,le.needsLights&&(Qe.ambientLightColor.value=ee.state.ambient,Qe.sunLights.value=ee.state.sun,Qe.sunLightShadows.value=ee.state.sunShadow,Qe.directionalLights.value=ee.state.directional,Qe.directionalLightShadows.value=ee.state.directionalShadow,Qe.spotLights.value=ee.state.spot,Qe.spotLightShadows.value=ee.state.spotShadow,Qe.rectAreaLights.value=ee.state.rectArea,Qe.ltc_1.value=ee.state.rectAreaLTC1,Qe.ltc_2.value=ee.state.rectAreaLTC2,Qe.pointLights.value=ee.state.point,Qe.pointLightShadows.value=ee.state.pointShadow,Qe.hemisphereLights.value=ee.state.hemi,Qe.sunShadowMatrix.value=ee.state.sunShadowMatrix,Qe.sunShadowCascade.value=ee.state.sunShadowCascade,Qe.directionalShadowMatrix.value=ee.state.directionalShadowMatrix,Qe.spotLightMatrix.value=ee.state.spotLightMatrix,Qe.spotLightMap.value=ee.state.spotLightMap,Qe.pointShadowMatrix.value=ee.state.pointShadowMatrix),le.numLightProbeGrids=Zo(A.state.lightProbeGridArray),le.currentProgram=Rt,le.uniformsList=null,Rt}function zt(O,Q,he,le,ee){let Ge=K.get(O),je=Ge.currentProgram.id+","+le+","+ee,Ve=Ge.programVariants.get(je);return Ve===void 0?(Ve=cr(O,Q,he),Ge.programVariants.set(je,Ve)):(Ge.currentProgram=Ve,Ge.uniformsList=null,Ge.outputColorSpace=le,Ge.toneMapping=ee),Ve}function Jo(O){if(O.uniformsList===null){let Q=O.currentProgram.getUniforms();O.uniformsList=xs.seqWithValue(Q.seq,O.uniforms)}return O.uniformsList}function Ls(O,Q){let he=K.get(O);he.outputColorSpace=Q.outputColorSpace,he.batching=Q.batching,he.batchingColor=Q.batchingColor,he.instancing=Q.instancing,he.instancingColor=Q.instancingColor,he.instancingMorph=Q.instancingMorph,he.skinning=Q.skinning,he.morphTargets=Q.morphTargets,he.morphNormals=Q.morphNormals,he.morphColors=Q.morphColors,he.morphTargetsCount=Q.morphTargetsCount,he.numClippingPlanes=Q.numClippingPlanes,he.numIntersection=Q.numClipIntersection,he.vertexAlphas=Q.vertexAlphas,he.vertexTangents=Q.vertexTangents,he.toneMapping=Q.toneMapping}function Gi(O,Q,he,le,ee){Q.isScene!==!0&&(Q=Mt),ae.resetTextureUnits();let Ge=Q.fog,je=le.isMeshStandardMaterial||le.isMeshLambertMaterial||le.isMeshPhongMaterial?Q.environment:null,Ve=te===null?N.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:Lt.workingColorSpace,Xe=le.isMeshStandardMaterial||le.isMeshLambertMaterial&&!le.envMap||le.isMeshPhongMaterial&&!le.envMap,nt=F.get(le.envMap||je,Xe),ct=le.vertexColors===!0&&!!he.attributes.color&&he.attributes.color.itemSize===4,Rt=!!he.attributes.tangent&&(!!le.normalMap||le.anisotropy>0),Qe=!!he.morphAttributes.position,Et=!!he.morphAttributes.normal,Zt=!!he.morphAttributes.color,I=yi;le.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(I=N.toneMapping);let ot=he.morphAttributes.position||he.morphAttributes.normal||he.morphAttributes.color,dn=ot!==void 0?ot.length:0,Je=K.get(le),nn=A.state.lights;if(Ue===!0&&(qe===!0||O!==Z)){let Ot=O===Z&&le.id===re;ge.setState(le,O,Ot)}let Nt=!1,Ti=!1;le.version===Je.__version?Je.needsLights&&Je.lightsStateVersion!==nn.state.version||ee.isBatchedMesh&&Je.batching===!1||!ee.isBatchedMesh&&Je.batching===!0||ee.isBatchedMesh&&Je.batchingColor===!0&&ee._colorsTexture===null||ee.isBatchedMesh&&Je.batchingColor===!1&&ee._colorsTexture!==null||ee.isInstancedMesh&&Je.instancing===!1||!ee.isInstancedMesh&&Je.instancing===!0||ee.isSkinnedMesh&&Je.skinning===!1||!ee.isSkinnedMesh&&Je.skinning===!0||ee.isInstancedMesh&&Je.instancingColor===!0&&ee.instanceColor===null||ee.isInstancedMesh&&Je.instancingColor===!1&&ee.instanceColor!==null||ee.isInstancedMesh&&Je.instancingMorph===!0&&ee.morphTexture===null||ee.isInstancedMesh&&Je.instancingMorph===!1&&ee.morphTexture!==null||Je.envMap!==nt||le.fog===!0&&Je.fog!==Ge||Je.numClippingPlanes!==void 0&&(Je.numClippingPlanes!==ge.numPlanes||Je.numIntersection!==ge.numIntersection)||Je.vertexAlphas!==ct||Je.vertexTangents!==Rt||Je.morphTargets!==Qe||Je.morphNormals!==Et||Je.morphColors!==Zt||Je.morphTargetsCount!==dn||Je.numLightProbeGrids!==Zo(A.state.lightProbeGridArray)?Nt=!0:(Je.outputColorSpace!==Ve||Je.toneMapping!==I)&&(Ti=!0):(Nt=!0,Je.__version=le.version);let fn=Je.currentProgram;(Nt===!0||Ti===!0)&&(fn=Ti===!0?zt(le,Q,ee,Ve,I):cr(le,Q,ee),B&&le.isNodeMaterial&&B.onUpdateProgram(le,fn,Je));let Nr=!1,ii=!1,Ai=!1,Dt=fn.getUniforms(),sn=Je.uniforms;if(Te.useProgram(fn.program)&&(Nr=!0,ii=!0,Ai=!0),le.id!==re&&(re=le.id,ii=!0),Nr||Z!==O){Te.buffers.depth.getReversed()&&O.reversedDepth!==!0&&(O._reversedDepth=!0,O.updateProjectionMatrix()),Dt.setValue(j,"projectionMatrix",O.projectionMatrix),Dt.setValue(j,"viewMatrix",O.matrixWorldInverse);let Xt=Dt.map.cameraPosition;Xt!==void 0&&Xt.setValue(j,dt.setFromMatrixPosition(O.matrixWorld)),Pt.logarithmicDepthBuffer&&Dt.setValue(j,"logDepthBufFC",2/(Math.log(O.far+1)/Math.LN2)),(le.isMeshPhongMaterial||le.isMeshToonMaterial||le.isMeshLambertMaterial||le.isMeshBasicMaterial||le.isMeshStandardMaterial||le.isShaderMaterial)&&Dt.setValue(j,"isOrthographic",O.isOrthographicCamera===!0),Z!==O&&(Z=O,ii=!0,Ai=!0)}if(Je.needsLights&&(nn.state.sunShadowMap.length>0&&Dt.setValue(j,"sunShadowMap",nn.state.sunShadowMap,ae),nn.state.directionalShadowMap.length>0&&Dt.setValue(j,"directionalShadowMap",nn.state.directionalShadowMap,ae),nn.state.spotShadowMap.length>0&&Dt.setValue(j,"spotShadowMap",nn.state.spotShadowMap,ae),nn.state.pointShadowMap.length>0&&Dt.setValue(j,"pointShadowMap",nn.state.pointShadowMap,ae)),ee.isSkinnedMesh){Dt.setOptional(j,ee,"bindMatrix"),Dt.setOptional(j,ee,"bindMatrixInverse");let Ot=ee.skeleton;Ot&&(Ot.boneTexture===null&&Ot.computeBoneTexture(),Dt.setValue(j,"boneTexture",Ot.boneTexture,ae))}ee.isBatchedMesh&&(Dt.setOptional(j,ee,"batchingTexture"),Dt.setValue(j,"batchingTexture",ee._matricesTexture,ae),Dt.setOptional(j,ee,"batchingIdTexture"),Dt.setValue(j,"batchingIdTexture",ee._indirectTexture,ae),Dt.setOptional(j,ee,"batchingColorTexture"),ee._colorsTexture!==null&&Dt.setValue(j,"batchingColorTexture",ee._colorsTexture,ae));let kt=he.morphAttributes;if((kt.position!==void 0||kt.normal!==void 0||kt.color!==void 0)&&q.update(ee,he,fn),(ii||Je.receiveShadow!==ee.receiveShadow)&&(Je.receiveShadow=ee.receiveShadow,Dt.setValue(j,"receiveShadow",ee.receiveShadow)),(le.isMeshStandardMaterial||le.isMeshLambertMaterial||le.isMeshPhongMaterial)&&le.envMap===null&&Q.environment!==null&&(sn.envMapIntensity.value=Q.environmentIntensity),sn.dfgLUT!==void 0&&(sn.dfgLUT.value=Sb()),ii){if(Dt.setValue(j,"toneMappingExposure",N.toneMappingExposure),Je.needsLights&&Ds(sn,Ai),Ge&&le.fog===!0&&Le.refreshFogUniforms(sn,Ge),Le.refreshMaterialUniforms(sn,le,De,$e,A.state.transmissionRenderTarget[O.id]),Je.needsLights&&Je.numLightProbeGrids>0){let Ot=T,Xt=0;for(let Sn of A.state.lightProbeGridArray)Sn.texture!==null&&(Ot.textures[Xt]=Sn.texture,Ot.min[Xt]=Sn.boundingBox.min,Ot.max[Xt]=Sn.boundingBox.max,Ot.resolution[Xt]=Sn.resolution,Ot.intensity[Xt]=Sn.intensity,Xt++);for(let Sn in Ot)Ot[Sn].length=Xt;sn.probesSH.value=Ot.textures,sn.probesMin.value=Ot.min,sn.probesMax.value=Ot.max,sn.probesResolution.value=Ot.resolution,sn.probesIntensity.value=Ot.intensity}xs.upload(j,Jo(Je),sn,ae)}if(le.isShaderMaterial&&le.uniformsNeedUpdate===!0&&(xs.upload(j,Jo(Je),sn,ae),le.uniformsNeedUpdate=!1),le.isSpriteMaterial&&Dt.setValue(j,"center",ee.center),Dt.setValue(j,"modelViewMatrix",ee.modelViewMatrix),Dt.setValue(j,"normalMatrix",ee.normalMatrix),Dt.setValue(j,"modelMatrix",ee.matrixWorld),le.uniformsGroups!==void 0){let Ot=le.uniformsGroups;for(let Xt=0,Sn=Ot.length;Xt<Sn;Xt++){let Wi=Ot[Xt];ze.update(Wi,fn),ze.bind(Wi,fn)}}return fn}function Ds(O,Q){O.ambientLightColor.needsUpdate=Q,O.sunLights.needsUpdate=Q,O.sunLightShadows.needsUpdate=Q,O.directionalLights.needsUpdate=Q,O.directionalLightShadows.needsUpdate=Q,O.pointLights.needsUpdate=Q,O.pointLightShadows.needsUpdate=Q,O.spotLights.needsUpdate=Q,O.spotLightShadows.needsUpdate=Q,O.rectAreaLights.needsUpdate=Q,O.hemisphereLights.needsUpdate=Q}function Vi(O){return O.isMeshLambertMaterial||O.isMeshToonMaterial||O.isMeshPhongMaterial||O.isMeshStandardMaterial||O.isShadowMaterial||O.isShaderMaterial&&O.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return te},this.setRenderTargetTextures=function(O,Q,he){let le=K.get(O);le.__autoAllocateDepthBuffer=O.resolveDepthBuffer===!1,le.__autoAllocateDepthBuffer===!1&&(le.__useRenderToTexture=!1),K.get(O.texture).__webglTexture=Q,K.get(O.depthTexture).__webglTexture=le.__autoAllocateDepthBuffer?void 0:he,le.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(O,Q){let he=K.get(O);he.__webglFramebuffer=Q,he.__useDefaultFramebuffer=Q===void 0},this.setRenderTarget=function(O,Q=0,he=0){te=O,Y=Q,W=he;let le=null,ee=!1,Ge=!1;if(O){let Ve=K.get(O);if(Ve.__useDefaultFramebuffer!==void 0){Te.bindFramebuffer(j.FRAMEBUFFER,Ve.__webglFramebuffer),de.copy(O.viewport),ye.copy(O.scissor),We=O.scissorTest,Te.viewport(de),Te.scissor(ye),Te.setScissorTest(We),re=-1;return}else if(Ve.__webglFramebuffer===void 0)ae.setupRenderTarget(O);else if(Ve.__hasExternalTextures)ae.rebindTextures(O,K.get(O.texture).__webglTexture,K.get(O.depthTexture).__webglTexture);else if(O.depthBuffer){let ct=O.depthTexture;if(Ve.__boundDepthTexture!==ct){if(ct!==null&&K.has(ct)&&(O.width!==ct.image.width||O.height!==ct.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ae.setupDepthRenderbuffer(O)}}let Xe=O.texture;(Xe.isData3DTexture||Xe.isDataArrayTexture||Xe.isCompressedArrayTexture)&&(Ge=!0);let nt=K.get(O).__webglFramebuffer;O.isWebGLCubeRenderTarget?(Array.isArray(nt[Q])?le=nt[Q][he]:le=nt[Q],ee=!0):O.samples>0&&ae.useMultisampledRTT(O)===!1?le=K.get(O).__webglMultisampledFramebuffer:Array.isArray(nt)?le=nt[he]:le=nt,de.copy(O.viewport),ye.copy(O.scissor),We=O.scissorTest}else de.copy(Se).multiplyScalar(De).round(),ye.copy(Ne).multiplyScalar(De).round(),We=yt;if(he!==0&&(le=V),Te.bindFramebuffer(j.FRAMEBUFFER,le)&&Te.drawBuffers(O,le),Te.viewport(de),Te.scissor(ye),Te.setScissorTest(We),ee){let Ve=K.get(O.texture);j.framebufferTexture2D(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ve.__webglTexture,he)}else if(Ge){let Ve=Q;for(let Xe=0;Xe<O.textures.length;Xe++){let nt=K.get(O.textures[Xe]);j.framebufferTextureLayer(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0+Xe,nt.__webglTexture,he,Ve)}}else if(O!==null&&he!==0){let Ve=K.get(O.texture);j.framebufferTexture2D(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,Ve.__webglTexture,he)}re=-1};function Fs(O){let Q=K.get(O);return(Q.__readFormat!==O.format||Q.__readType!==O.type)&&(Q.__readFormat=O.format,Q.__readType=O.type,Q.__formatReadable=Pt.textureFormatReadable(O.format),Q.__typeReadable=Pt.textureTypeReadable(O.type)),Q}this.readRenderTargetPixels=function(O,Q,he,le,ee,Ge,je,Ve=0){if(!(O&&O.isWebGLRenderTarget)){ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Xe=K.get(O).__webglFramebuffer;if(O.isWebGLCubeRenderTarget&&je!==void 0&&(Xe=Xe[je]),Array.isArray(Xe)&&(Xe=Xe[0]),Xe){let nt=Te.getBoundFramebuffer(j.READ_FRAMEBUFFER);Te.bindFramebuffer(j.READ_FRAMEBUFFER,Xe);try{let ct=O.textures[Ve],Rt=ct.format,Qe=ct.type;O.textures.length>1&&j.readBuffer(j.COLOR_ATTACHMENT0+Ve);let Et=Fs(ct);if(Et.__formatReadable===!1){ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Et.__typeReadable===!1){ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Q>=0&&Q<=O.width-le&&he>=0&&he<=O.height-ee&&j.readPixels(Q,he,le,ee,ie.convert(Rt),ie.convert(Qe),Ge)}finally{Te.bindFramebuffer(j.READ_FRAMEBUFFER,nt)}}},this.readRenderTargetPixelsAsync=async function(O,Q,he,le,ee,Ge,je,Ve=0){if(!(O&&O.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Xe=K.get(O).__webglFramebuffer;if(O.isWebGLCubeRenderTarget&&je!==void 0&&(Xe=Xe[je]),Array.isArray(Xe)&&(Xe=Xe[0]),Xe)if(Q>=0&&Q<=O.width-le&&he>=0&&he<=O.height-ee){let nt=Te.getBoundFramebuffer(j.READ_FRAMEBUFFER);Te.bindFramebuffer(j.READ_FRAMEBUFFER,Xe);let ct=O.textures[Ve],Rt=ct.format,Qe=ct.type;O.textures.length>1&&j.readBuffer(j.COLOR_ATTACHMENT0+Ve);let Et=Fs(ct);if(Et.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Et.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Zt=j.createBuffer();j.bindBuffer(j.PIXEL_PACK_BUFFER,Zt),j.bufferData(j.PIXEL_PACK_BUFFER,Ge.byteLength,j.STREAM_READ),j.readPixels(Q,he,le,ee,ie.convert(Rt),ie.convert(Qe),0),j.bindBuffer(j.PIXEL_PACK_BUFFER,null),Te.bindFramebuffer(j.READ_FRAMEBUFFER,nt);let I=j.fenceSync(j.SYNC_GPU_COMMANDS_COMPLETE,0);return j.flush(),await Bf(j,I,4),j.bindBuffer(j.PIXEL_PACK_BUFFER,Zt),j.getBufferSubData(j.PIXEL_PACK_BUFFER,0,Ge),j.bindBuffer(j.PIXEL_PACK_BUFFER,null),j.deleteBuffer(Zt),j.deleteSync(I),Ge}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(O,Q=null,he=0){let le=Math.pow(2,-he),ee=Math.floor(O.image.width*le),Ge=Math.floor(O.image.height*le),je=Q!==null?Q.x:0,Ve=Q!==null?Q.y:0;ae.setTexture2D(O,0),Te.activeTexture(j.TEXTURE0),j.copyTexSubImage2D(j.TEXTURE_2D,he,0,0,je,Ve,ee,Ge),Te.unbindTexture()},this.copyTextureToTexture=function(O,Q,he=null,le=null,ee=0,Ge=0){let je,Ve,Xe,nt,ct,Rt,Qe,Et,Zt,I=O.isCompressedTexture?O.mipmaps[Ge]:O.image;if(he!==null)je=he.max.x-he.min.x,Ve=he.max.y-he.min.y,Xe=he.isBox3?he.max.z-he.min.z:1,nt=he.min.x,ct=he.min.y,Rt=he.isBox3?he.min.z:0;else{let Dt=Math.pow(2,-ee);je=Math.floor(O.width*Dt),Ve=Math.floor(O.height*Dt),O.isDataArrayTexture?Xe=I.depth:O.isData3DTexture?Xe=Math.floor(I.depth*Dt):Xe=1,nt=0,ct=0,Rt=0}le!==null?(Qe=le.x,Et=le.y,Zt=le.z):(Qe=0,Et=0,Zt=0);let ot=ie.convert(Q.format),dn=ie.convert(Q.type),Je;Q.isData3DTexture?(ae.setTexture3D(Q,0),Je=j.TEXTURE_3D):Q.isDataArrayTexture||Q.isCompressedArrayTexture?(ae.setTexture2DArray(Q,0),Je=j.TEXTURE_2D_ARRAY):(ae.setTexture2D(Q,0),Je=j.TEXTURE_2D),Te.activeTexture(j.TEXTURE0),Te.pixelStorei(j.UNPACK_FLIP_Y_WEBGL,Q.flipY),Te.pixelStorei(j.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Q.premultiplyAlpha),Te.pixelStorei(j.UNPACK_ALIGNMENT,Q.unpackAlignment);let nn=Te.getParameter(j.UNPACK_ROW_LENGTH),Nt=Te.getParameter(j.UNPACK_IMAGE_HEIGHT),Ti=Te.getParameter(j.UNPACK_SKIP_PIXELS),fn=Te.getParameter(j.UNPACK_SKIP_ROWS),Nr=Te.getParameter(j.UNPACK_SKIP_IMAGES);Te.pixelStorei(j.UNPACK_ROW_LENGTH,I.width),Te.pixelStorei(j.UNPACK_IMAGE_HEIGHT,I.height),Te.pixelStorei(j.UNPACK_SKIP_PIXELS,nt),Te.pixelStorei(j.UNPACK_SKIP_ROWS,ct),Te.pixelStorei(j.UNPACK_SKIP_IMAGES,Rt);let ii=O.isDataArrayTexture||O.isData3DTexture,Ai=Q.isDataArrayTexture||Q.isData3DTexture;if(O.isDepthTexture){let Dt=K.get(O),sn=K.get(Q),kt=K.get(Dt.__renderTarget),Ot=K.get(sn.__renderTarget);Te.bindFramebuffer(j.READ_FRAMEBUFFER,kt.__webglFramebuffer),Te.bindFramebuffer(j.DRAW_FRAMEBUFFER,Ot.__webglFramebuffer);for(let Xt=0;Xt<Xe;Xt++)ii&&(j.framebufferTextureLayer(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,K.get(O).__webglTexture,ee,Rt+Xt),j.framebufferTextureLayer(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,K.get(Q).__webglTexture,Ge,Zt+Xt)),j.blitFramebuffer(nt,ct,nt+je,ct+Ve,Qe,Et,Qe+je,Et+Ve,j.DEPTH_BUFFER_BIT,j.NEAREST);Te.bindFramebuffer(j.READ_FRAMEBUFFER,null),Te.bindFramebuffer(j.DRAW_FRAMEBUFFER,null)}else if(ee!==0||O.isRenderTargetTexture||K.has(O)){let Dt=K.get(O),sn=K.get(Q);Te.bindFramebuffer(j.READ_FRAMEBUFFER,G),Te.bindFramebuffer(j.DRAW_FRAMEBUFFER,X);for(let kt=0;kt<Xe;kt++)ii?j.framebufferTextureLayer(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,Dt.__webglTexture,ee,Rt+kt):j.framebufferTexture2D(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,Dt.__webglTexture,ee),Ai?j.framebufferTextureLayer(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,sn.__webglTexture,Ge,Zt+kt):j.framebufferTexture2D(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,sn.__webglTexture,Ge),ee!==0?j.blitFramebuffer(nt,ct,nt+je,ct+Ve,Qe,Et,Qe+je,Et+Ve,j.COLOR_BUFFER_BIT,j.NEAREST):Ai?j.copyTexSubImage3D(Je,Ge,Qe,Et,Zt+kt,nt,ct,je,Ve):j.copyTexSubImage2D(Je,Ge,Qe,Et,nt,ct,je,Ve);Te.bindFramebuffer(j.READ_FRAMEBUFFER,null),Te.bindFramebuffer(j.DRAW_FRAMEBUFFER,null)}else Ai?O.isDataTexture||O.isData3DTexture?j.texSubImage3D(Je,Ge,Qe,Et,Zt,je,Ve,Xe,ot,dn,I.data):Q.isCompressedArrayTexture?j.compressedTexSubImage3D(Je,Ge,Qe,Et,Zt,I.width,I.height,Xe,ot,I.data):j.texSubImage3D(Je,Ge,Qe,Et,Zt,je,Ve,Xe,ot,dn,I):O.isDataTexture?j.texSubImage2D(j.TEXTURE_2D,Ge,Qe,Et,je,Ve,ot,dn,I.data):O.isCompressedTexture?j.compressedTexSubImage2D(j.TEXTURE_2D,Ge,Qe,Et,I.width,I.height,ot,I.data):j.texSubImage2D(j.TEXTURE_2D,Ge,Qe,Et,je,Ve,ot,dn,I);Te.pixelStorei(j.UNPACK_ROW_LENGTH,nn),Te.pixelStorei(j.UNPACK_IMAGE_HEIGHT,Nt),Te.pixelStorei(j.UNPACK_SKIP_PIXELS,Ti),Te.pixelStorei(j.UNPACK_SKIP_ROWS,fn),Te.pixelStorei(j.UNPACK_SKIP_IMAGES,Nr),Ge===0&&Q.generateMipmaps===!0&&Q.mipmapsAutoUpdate===!0&&j.generateMipmap(Je),Te.unbindTexture()},this.initRenderTarget=function(O){K.get(O).__webglFramebuffer===void 0&&ae.setupRenderTarget(O)},this.initTexture=function(O){O.isCubeTexture?ae.setTextureCube(O,0):O.isData3DTexture?ae.setTexture3D(O,0):O.isDataArrayTexture||O.isCompressedArrayTexture?ae.setTexture2DArray(O,0):ae.setTexture2D(O,0),Te.unbindTexture()},this.resetState=function(){Y=0,W=0,te=null,Te.reset(),se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Hn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Lt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Lt._getUnpackColorSpace()}};var gh=[.72,.6],sr={white:[.93,.92,.89],stone:[.86,.8,.7],sand:[.8,.61,.46],brick:[.6,.27,.18],roof:[.62,.27,.15],concrete:[.8,.79,.75],dark:[.16,.18,.22],copper:[.42,.6,.53],wood:[.62,.46,.3],blue:[.1,.22,.85],leaf:[.45,.53,.42]},ki=class{constructor(e){this.height=e,this.skin={p:[],n:[],a:[],t:[]},this.steel={p:[],n:[],a:[]},this.glass={p:[],n:[],a:[]},this.ink=[]}order(e){return Math.min(1,Math.max(0,e/this.height))}put(e,t,n,{into:r=this.skin,map:s,order:a}={}){let c=e.index?e.toNonIndexed():e;t&&(c=c.clone().applyMatrix4(t));let u=c.attributes.position,d=c.attributes.normal;for(let f=0;f<u.count;f++){let _=u.getX(f),m=u.getY(f),g=u.getZ(f),M=d.getX(f),C=d.getY(f);r.p.push(_,m,g),r.n.push(M,C,d.getZ(f));let v=s?s(_,m,g):Math.abs(M)>Math.abs(C)?m:_;r.a.push(v,g,a??this.order(g)),r.t?.push(...n)}return this}wall(e,t,n,r,{tint:s=sr.white,holes:a=[],thick:c=.1,open:u=!1,steel:d=!0,line:f=!0}={}){let _=t[0]-e[0],m=t[1]-e[1],g=Math.hypot(_,m),M=_/g,C=m/g,v=new rt().makeBasis(new J(M,C,0),new J(0,0,1),new J(C,-M,0)).setPosition(e[0]-C*c/2*1,e[1]+M*c/2,0),S=(T,D,A=0)=>{let y=D.s-D.w/2-A,b=D.s+D.w/2+A,k=D.z0-A,N=D.w/2+A,z=D.arch?D.z1+A-N:D.z1+A;return T.moveTo(y,k),T.lineTo(b,k),T.lineTo(b,z),D.arch?T.absarc(D.s,z,N,0,Math.PI,!1):T.lineTo(y,z),T.closePath(),T},E=new Jn([new Ce(0,n),new Ce(g,n),new Ce(g,r),new Ce(0,r)]);for(let T of a)E.holes.push(S(new Ki,T));let P=(T,D)=>(T-e[0])*M+(D-e[1])*C;if(this.put(new ds(E,{depth:c,bevelEnabled:!1,curveSegments:10}),v,s,{map:P}),!u)for(let T of a)this.put(new Sr(S(new Jn,T),10),v.clone().multiply(new rt().makeTranslation(0,0,c*.35)),null,{into:this.glass});if(d){let T=Math.max(1,Math.round(g/.42));for(let D=0;D<=T;D++){let A=g*D/T;a.some(y=>A>y.s-y.w/2&&A<y.s+y.w/2)||this.bar([e[0]+M*A,e[1]+C*A,n],[e[0]+M*A,e[1]+C*A,r],.026,.05,M,C)}for(let D of[n+.015,r-.015])this.bar([e[0],e[1],D],[t[0],t[1],D],.05,.03,M,C);for(let D of a)for(let A of[D.s-D.w/2-.02,D.s+D.w/2+.02])this.bar([e[0]+M*A,e[1]+C*A,n],[e[0]+M*A,e[1]+C*A,r],.026,.05,M,C)}return f&&this.ink.push([e[0]-C*c/2,e[1]+M*c/2,t[0]-C*c/2,t[1]+M*c/2],[e[0]+C*c/2,e[1]-M*c/2,t[0]+C*c/2,t[1]-M*c/2]),this}bar(e,t,n,r,s=1,a=0){let c=new J(...e),u=new J(...t),d=c.distanceTo(u),f=u.clone().sub(c).divideScalar(d),_=Math.abs(f.z)>.9?new J(s,a,0):new J(0,0,1),m=f.clone().cross(_).normalize(),g=m.clone().cross(f);return this.put(new Vt(n,r,d),new rt().makeBasis(g,m,f).setPosition(c.add(u).multiplyScalar(.5)),null,{into:this.steel})}room(e,t,n,r,s,a,{sides:c=[],skip:u=[],...d}={}){return[[[e,t],[n,t]],[[n,t],[n,r]],[[n,r],[e,r]],[[e,r],[e,t]]].forEach(([f,_],m)=>{u.includes(m)||this.wall(f,_,s,a,{...d,holes:c[m]??[]})}),this}slab(e,t,n,r=sr.concrete,s=[]){let a=new Jn(e.map(c=>new Ce(...c)));for(let c of s)a.holes.push(new Ki(c.map(u=>new Ce(...u))));return this.put(new ds(a,{depth:n,bevelEnabled:!1}),new rt().makeTranslation(0,0,t),r,{order:this.order(t)})}faces(e,t,n){for(let r of e)for(let s=1;s+1<r.length;s++){let[a,c,u]=[r[0],r[s],r[s+1]].map(f=>new J(...f)),d=c.clone().sub(a).cross(u.clone().sub(a)).normalize();for(let f of[a,c,u])this.skin.p.push(f.x,f.y,f.z),this.skin.n.push(d.x,d.y,d.z),this.skin.a.push(Math.abs(d.x)>Math.abs(d.y)?f.y:f.x,f.z,n??this.order(f.z)),this.skin.t.push(...t)}return this}gable(e,t,n,r,s,a,c,u="x",d=.12,f=c){e-=d,n+=d,t-=d,r+=d;let _=.05,m=u==="x"?(t+r)/2:(e+n)/2,g=(v,S,E,P)=>[v,S,E,P],M=u==="x"?[g([e,t,s],[n,t,s],[n,m,s+a],[e,m,s+a]),g([n,r,s],[e,r,s],[e,m,s+a],[n,m,s+a]),[[n,t,s],[n,r,s],[n,m,s+a]],[[e,r,s],[e,t,s],[e,m,s+a]]]:[g([n,t,s],[n,r,s],[m,r,s+a],[m,t,s+a]),g([e,r,s],[e,t,s],[m,t,s+a],[m,r,s+a]),[[e,t,s],[n,t,s],[m,t,s+a]],[[n,r,s],[e,r,s],[m,r,s+a]]];this.faces(M.slice(0,2),c),this.faces(M.slice(2),f),this.faces([[[e,r,s-_],[n,r,s-_],[n,t,s-_],[e,t,s-_]]],c);let C=Math.round((u==="x"?n-e:r-t)/.5);for(let v=0;v<=C;v++){let S=v/C;if(u==="x"){let E=e+(n-e)*S;this.bar([E,t,s-.03],[E,m,s+a-.03],.03,.03),this.bar([E,r,s-.03],[E,m,s+a-.03],.03,.03)}else{let E=t+(r-t)*S;this.bar([e,E,s-.03],[m,E,s+a-.03],.03,.03),this.bar([n,E,s-.03],[m,E,s+a-.03],.03,.03)}}return this}hip(e,t,n,r,s,a,c=4,u=0,d=Math.PI/4){return this.put(new An(u,n,s,c,1,!1).toNonIndexed(),new rt().makeRotationZ(d-Math.PI/2+0).multiply(new rt().makeRotationX(Math.PI/2)).setPosition(e,t,r+s/2),a)}geometry(e){let t=new qt;return t.setAttribute("position",new ft(e.p,3)),t.setAttribute("normal",new ft(e.n,3)),t.setAttribute("built",new ft(e.a,3)),e.t&&t.setAttribute("tint",new ft(e.t,3)),t}},bb=`
  float cellAt(vec3 b) { vec2 c = floor(b.xy / vec2(${gh.join(", ")})); return b.z * 0.88 + 0.12 * fract(sin(dot(c, vec2(12.9898, 78.233))) * 43758.5453); }
  bool missing(vec3 b, float done) { float f = clamp((done - 0.2 - 0.38 * cellAt(b)) / 0.045, 0.0, 1.0); return f <= 0.0 || (f < 1.0 && fract(b.y / ${gh[1]}) > f); }`,wb=`
  float hash(vec2 p) { return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5); }
  float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f *= f * (3.0 - 2.0 * f); return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + 1.0), f.x), f.y); }`,Eb="transformed.z *= clamp(done / 0.2, 0.0, 1.0) < 1.0 ? (1.0 - pow(1.0 - clamp(done / 0.2, 0.0, 1.0), 3.0)) : 1.0;";function Rp(i,e,t){return i.customProgramCacheKey=()=>`${t}${i.type}`,i.onBeforeCompile=n=>{n.uniforms.done=e,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 built; varying vec3 vBuilt; uniform float done; ${t==="skin"?"attribute vec3 tint; varying vec3 vTint;":""}`).replace("#include <begin_vertex>",`#include <begin_vertex>
vBuilt = built; ${t==="skin"?"vTint = tint;":""} ${t==="steel"?Eb:""}`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vBuilt; uniform float done; ${t==="skin"?"varying vec3 vTint;":""} ${bb} ${wb}`).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
${{skin:"if (missing(vBuilt, done)) discard;",glass:"if (done < 0.7 + 0.25 * vBuilt.z) discard;",steel:"if (done <= 0.0 || done >= 1.0) discard;"}[t]}`),t==="skin"&&(n.fragmentShader=n.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      { vec2 size = vec2(${gh.join(", ")}), c = fract(vBuilt.xy / size), px = fwidth(vBuilt.xy) / size, e = min(c, 1.0 - c); vec2 m = e * size;
        float joint = min(m.x, m.y), wide = max(fwidth(vBuilt.x), fwidth(vBuilt.y));
        vec3 tone = vec3(0.66, 0.615, 0.53) * (0.97 + 0.06 * noise(vBuilt.xy * vec2(9.0, 40.0)));
        tone *= 1.0 - 0.4 * (1.0 - smoothstep(0.004, 0.006 + wide, joint));
        float mud = smoothstep(0.6, 0.64, done - 0.1 * vBuilt.z) * (1.0 - smoothstep(0.045, 0.06, joint + 0.02 * noise(vBuilt.xy * 14.0)));
        tone = mix(tone, vec3(0.84, 0.83, 0.79), mud);
        float smoothed = smoothstep(0.0, 0.03, done - 0.74 - 0.22 * (1.0 - vBuilt.z) - 0.02 * noise(vBuilt.xy * 5.0));
        diffuseColor.rgb = mix(tone, vTint, smoothed); }`))},i}function Cp(i,e){let t=new Fn,n=(r,s,a)=>{if(!r.p.length)return;let c=new Ut(i.geometry(r),Rp(s,e,a));return c.castShadow=c.receiveShadow=!0,c.customDepthMaterial=Rp(new fs({side:cn}),e,a),t.add(c),c};return n(i.skin,new ln({roughness:.9,side:cn}),"skin"),t.steel=n(i.steel,new ln({color:11844804,roughness:.42,metalness:.55}),"steel"),n(i.glass,new ln({color:4481404,roughness:.18,metalness:.35,side:cn}),"glass"),t}var _t=sr,jt=(i,e,t,n,r,s,a)=>Array.from({length:i},(c,u)=>({s:e+(t-e)*(u+.5)/i,w:n,z0:r,z1:s,arch:a})),Ir=(i,e,t,n=0)=>n?[[-t,-t+n],[-t+n,-t],[t-n,-t],[t,-t+n],[t,t-n],[t-n,t],[-t+n,t],[-t,t-n]].map(([r,s])=>[i+r,e+s]):[[-t,-t],[t,-t],[t,t],[-t,t]].map(([r,s])=>[i+r,e+s]);function Tb(i,e){let t=new ki(5.6),n=2.15,r=3.4,s=1.5;t.wall([i-n,e],[i+n,e],0,3.3,{tint:_t.sand,holes:[...jt(3,.35,2*n-.35,.72,0,1.25,!0),...jt(7,.3,2*n-.3,.34,1.65,2.6,!0)]}),t.wall([i+n,e+r],[i-n,e+r],0,3.3,{tint:_t.sand,holes:jt(6,.3,2*n-.3,.4,.8,2.3,!0)}),t.gable(i-n,e,i+n,e+r,3.3,.95,_t.roof,"y",.06,_t.sand),t.put(new An(.24,.24,.04,28),new rt().makeRotationX(0).setPosition(i,e-.075,3.62),_t.dark);for(let a of[1.42,2.82])t.put(new Vt(2*n,.1,.07),new rt().makeTranslation(i,e-.08,a),_t.white);for(let a of[-1,1]){let c=i+a*(n+s/2),u=s/2,d=5,f=[...jt(1,0,s,.42,.5,1.5,!0),...jt(2,.25,s-.25,.2,2.1,2.9,!0),...jt(3,.2,s-.2,.27,3.75,4.6,!0)];t.room(c-u,e-.18,c+u,e-.18+s,0,d,{tint:_t.sand,sides:[f,f,f,f]});for(let M of[1.8,3.4,4.82])t.put(new Vt(s+.16,s+.16,.08),new rt().makeTranslation(c,e-.18+u,M),_t.white);t.hip(c,e-.18+u,u*1.52,d,.62,_t.roof);let _=a<0?i-n-s-3.7:i+n+s,m=_+3.7,g=e+.05;t.wall([m,g+2.4],[_,g+2.4],0,2.44,{tint:_t.sand,holes:jt(5,.2,3.5,.4,.7,1.9,!0)}),t.wall(a<0?[_,g+2.4]:[m,g],a<0?[_,g]:[m,g+2.4],0,2.44,{tint:_t.sand,holes:jt(3,.2,2.2,.4,.7,1.9,!0)}),a<0&&t.wall([_,g],[m,g],0,2.44,{tint:_t.sand,holes:[...jt(5,.15,3.55,.5,0,1.15,!0),...jt(5,.15,3.55,.3,1.5,2.15,!0)]}),t.gable(_,g,m,g+2.4,2.46,.6,_t.roof,"x",.12,_t.sand)}return t}function Ab(i,e){let t=new ki(4.6),n=1.5,r=3;t.room(i-n,e-r,i+n,e,0,2.7,{tint:_t.brick,sides:[jt(4,.2,2.8,.36,.7,1.9,!0),[],[{s:n,w:1.15,z0:0,z1:1.75,arch:!0},...jt(5,.2,2.8,.26,2.02,2.45,!0)],[]]}),t.slab([[i-n-.08,e-r-.08],[i+n+.08,e-r-.08],[i+n+.08,e+.08],[i-n-.08,e+.08]],2.7,.08,_t.stone);for(let d of[-1,1]){let f=d<0?i-n-3:i+n,_=f+3;t.room(f,e-r+.4,_,e-.3,0,1.75,{tint:_t.brick,skip:[d<0?1:3],sides:[jt(5,.1,2.9,.32,.4,1.35,!0),jt(3,.2,2.1,.32,.4,1.35,!0),jt(5,.1,2.9,.32,.4,1.35,!0),jt(3,.2,2.1,.32,.4,1.35,!0)]}),t.gable(f,e-r+.4,_,e-.3,1.77,.5,_t.roof,"x",.12,_t.brick)}let s=[i,e-1.5],a=1.12,c=d=>[s[0]+a*Math.cos((d+.5)*Math.PI/4),s[1]+a*Math.sin((d+.5)*Math.PI/4)],u=2*a*Math.sin(Math.PI/8);for(let d=0;d<8;d++)t.wall(c(d),c(d+1),2.78,3.75,{tint:_t.brick,thick:.07,line:!1,holes:[{s:u/2,w:.4,z0:2.98,z1:3.55,arch:!0}]});return t.put(new An(a+.1,a+.1,.08,8),new rt().makeRotationX(Math.PI/2).premultiply(new rt().makeRotationZ(0)).setPosition(s[0],s[1],3.79),_t.stone),t.put(new br(a*.98,32,10,0,2*Math.PI,0,Math.PI/2),new rt().makeRotationX(Math.PI/2).multiply(new rt().makeScale(1,.62,1)).setPosition(s[0],s[1],3.83),_t.roof),t.put(new An(.13,.16,.26,12),new rt().makeRotationX(Math.PI/2).setPosition(s[0],s[1],4.6),_t.stone),t}function Rb(i,e,t){let n=new ki(5.6),r=.42,s=_t.concrete,a=(v,S,E,P)=>[[v,S],[E,S],[E,P],[v,P]],c=[[-3.75,-3.7,-1.6,-2.75],[1.3,-3.7,3.6,-2.75],[-3.75,2.75,-1.2,3.7],[1.7,2.75,3.6,3.7],[-3.8,-1.5,-2.95,1.5]].map(v=>[i+v[0],e+v[1],i+v[2],e+v[3]]);n.room(i-t,e-t,i+t,e+t,0,r,{tint:s,sides:[[1.4,3.1,5.6,7.3].map(v=>({s:v,w:1.3,z0:.1,z1:.34})),[],[1.4,3.1,5.6,7.3].map(v=>({s:v,w:1.3,z0:.1,z1:.34})),[]]}),n.slab(Ir(i,e,t+.05),r,.07,s,c.map(v=>a(...v)));for(let[v,S,E,P]of c){n.put(new Vt(E-v,P-S,.12),new rt().makeTranslation((v+E)/2,(S+P)/2,.16),_t.leaf);for(let[T,D]of[[[v,S],[E,S]],[[E,S],[E,P]],[[E,P],[v,P]],[[v,P],[v,S]]]){let A=Math.hypot(D[0]-T[0],D[1]-T[1]);n.put(new Vt(D[0]===T[0]?.015:A,D[0]===T[0]?A:.015,.15),new rt().makeTranslation((T[0]+D[0])/2,(T[1]+D[1])/2,r+.15),null,{into:n.glass})}}for(let[v,S,E,P]of[[t,-3.25,1.7,!0],[t,3.25,1.7,!0],[0,-t,2.6,!1]])for(let T=0;T<4;T++){let D=.22*(4-T),A=(r+.07)*(T+1)/5;n.put(new Vt(P?D:E,P?E:D,A),new rt().makeTranslation(i+v+(P?D/2:0),e+S-(P?0:D/2),A/2),s)}let u=i+t,d=u+1.48;for(let v of[-1,1])n.wall([v<0?u:d,e+v*1.9],[v<0?d:u,e+v*1.9],0,1.22,{tint:s,thick:.07,holes:[{s:.74,w:1.24,z0:.08,z1:1.1}]});n.slab(a(u-.1,e-2.02,d+.07,e+2.02),1.22,.07,s,[a(u+.3,e-1.5,u+.95,e+1.5)]),n.put(new Vt(.65,3,.03),new rt().makeTranslation(u+.625,e,1.27),null,{into:n.glass}),n.room(i-.9,e-.9,i+.9,e+.9,r+.07,1.8,{tint:s,line:!1});let f=.66,_=[2.05,3.1,4,3.2,2.2].map((v,S)=>[v,1.72+S*f]),m=.12;_.forEach(([v,S],E)=>{let P=v*.25,T=Ir(i,e,v+.14,P),D=Ir(i,e,v-.2,P);n.slab(T,S,m,s);for(let A=0;A<8;A++){let y=D[A],b=D[(A+1)%8],k=Math.hypot(b[0]-y[0],b[1]-y[1]),N=Math.max(2,Math.round(k/.36));n.wall(y,b,S+m,S+f,{tint:_t.dark,thick:.04,line:!1,holes:jt(N,.01,k-.01,k/N-.035,S+m+.02,S+f-.02)})}E===_.length-1&&n.slab(T,S+f,m,s)});let g=_[4][1]+f+m;n.room(i-.8,e-.8,i+.8,e+.8,g,g+.3,{tint:s,line:!1}),n.slab(Ir(i,e,.86),g+.3,.05,s);let M=(v,S,E)=>{let T=[1.5,1.6,3.88],D=[r+.07,1,_[2][1]],A=(y,b,k,N)=>{let z=y+k*(b===D[2]?.36:.17);return[i+v*z+(S?E:0)+(S?N*.13:0),e+S*z+(v?E:0)+(v?N*.13:0),b]};for(let y=0;y<2;y++){let[b,k]=[[T[y],D[y]],[T[y+1],D[y+1]]],N=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([G,X])=>A(...b,G,X)),z=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([G,X])=>A(...k,G,X)),B=v+S>0!=!!S;n.faces([0,1,2,3].map(G=>{let X=[N[G],N[(G+1)%4],z[(G+1)%4],z[G]];return B?X:X.reverse()}),s,.08+.2*y);let V=G=>[0,1,2].map(X=>G.reduce((Y,W)=>Y+W[X],0)/4);n.bar(V(N),V(z),.05,.05)}};for(let[v,S]of[[1,0],[-1,0],[0,1],[0,-1]])for(let E of[-1.6,-.55,.55,1.6])M(v,S,E);let C=Ir(i,e,4.14,1);return C.forEach((v,S)=>{let E=C[(S+1)%8],P=Math.ceil(Math.hypot(E[0]-v[0],E[1]-v[1])/.4);for(let T=0;T<P;T++)n.ink.push([v[0]+(E[0]-v[0])*T/P,v[1]+(E[1]-v[1])*T/P,v[0]+(E[0]-v[0])*(T+.6)/P,v[1]+(E[1]-v[1])*(T+.6)/P,.012])}),n}function Cb(i,e,t,n,r){let s=new ki(4.2),a=3.66;s.wall([i+t,e],[i+t,e+n],0,a,{holes:jt(3,.4,n-.4,1,2.5,3.2)}),s.wall([i+t,e+n],[i,e+n],0,a,{holes:jt(4,.5,t-.5,1.6,2.5,3.2)}),s.wall([i,e+n],[i,e],0,a,{holes:[{s:n-1.6,w:1.5,z0:0,z1:1.8}]});for(let c=0;c<=5;c++){let u=i+.1+(t-.2)*c/5;for(let d of[e+.06,e+n-.12])s.bar([u,d,0],[u,d,a+.05],.1,.1)}return s.front=r,s}function Wo(i,e,t,n,r,s){let c=jt(2,.15,n-.15,.42,.55,1.15).concat(jt(2,.15,n-.15,.42,1.55,2.2),r>3?jt(2,.15,n-.15,.42,2.55,3.05):[]);if(i.wall([e,t],[e,t+n],0,r,{tint:_t.brick,holes:s?[]:c}),i.wall([e,t+n],[e-3,t+n],0,r,{tint:_t.brick}),i.wall([e-3,t+n],[e-3,t],0,r,{tint:_t.brick,holes:c}),i.wall([e-3,t],[e,t],0,r,{tint:_t.brick}),s){let u=t+n/2,d=n*.36,f=_=>[e+.02+Math.cos(-Math.PI/2+_*Math.PI/5)*d*.75,u+Math.sin(-Math.PI/2+_*Math.PI/5)*d];for(let _=0;_<5;_++){let m=f(_),g=f(_+1),M=Math.hypot(m[0]-g[0],m[1]-g[1]);i.wall(m,g,0,r-.25,{tint:_t.brick,thick:.06,holes:[[.5,1.15],[1.5,2.2],...r>3?[[2.5,3]]:[]].map(([C,v])=>({s:M/2,w:M*.6,z0:C,z1:v}))})}i.slab([0,1,2,3,4,5].map(f),r-.25,.06,_t.stone)}i.put(new Vt(.18,n+.04,.12),new rt().makeTranslation(e+.05,t+n/2,r),_t.stone),i.faces([[[e,t,r],[e,t+n,r],[e-.35,t+n,r+.6],[e-.35,t,r+.6]],[[e-.35,t,r+.6],[e-.35,t+n,r+.6],[e-3+.35,t+n,r+.6],[e-3+.35,t,r+.6]],[[e-3,t+n,r],[e-3,t,r],[e-3+.35,t,r+.6],[e-3+.35,t+n,r+.6]],[[e-3,t,r],[e,t,r],[e-.35,t,r+.6],[e-3+.35,t,r+.6]],[[e,t+n,r],[e-3,t+n,r],[e-3+.35,t+n,r+.6],[e-.35,t+n,r+.6]]],_t.dark),i.put(new Vt(.3,.55,.7),new rt().makeTranslation(e-3/2,t+n,r+.75),_t.brick)}function Pb(i,e){let t=new ki(4.4);Wo(t,i,e-4.2,2,3.3,!0),Wo(t,i,e-2.2,2,3,!1),Wo(t,i,e+1.9,2,3.3,!0),Wo(t,i,e+3.9,2,3,!0),Wo(t,i,e+5.9,2,3.4,!1);let n=3;return t.wall([i,e+1.85],[i-n,e+1.85],0,2.44,{tint:_t.brick}),t.wall([i-n,e+1.85],[i-n,e-.15],0,2.44,{tint:_t.brick}),t.wall([i-n,e-.15],[i,e-.15],0,2.44,{tint:_t.brick}),t.slab([[i+.12,e-.2],[i+.12,e+1.9],[i-n,e+1.9],[i-n,e-.2]],2.44,.1,_t.stone),t}function Ib(i,e){let t=new ki(7.6),n=jt(3,.2,1.8,.26,.5,1.3),r=[[.5,1.2],[1.6,2.3],[2.7,3.4],[3.8,4.4]].flatMap(([s,a])=>jt(3,.15,1.35,.22,s+1.5,a+1.5));t.room(i-1,e-1,i+1,e+1,0,1.7,{tint:_t.stone,sides:[n,n,n,n]}),t.slab(Ir(i,e,1.08),1.7,.08,_t.white),t.room(i-.75,e-.75,i+.75,e+.75,1.78,6,{tint:_t.stone,line:!1,sides:[r,r,r,r]});for(let[s,a]of[[1,0],[-1,0],[0,1],[0,-1]])t.put(new An(.34,.34,.05,32),new rt().makeRotationZ(s?Math.PI/2:0).setPosition(i+s*.81,e+a*.81,6.25),_t.white);return t.room(i-.75,e-.75,i+.75,e+.75,6,6.55,{tint:_t.stone,line:!1}),t.slab(Ir(i,e,.86),6.55,.09,_t.white),t.hip(i,e,1.08,6.64,1.5,_t.copper),t}var Pp=4.3,_h=[{stop:0,kit:()=>Tb(-60.5,-10)},{stop:0,kit:()=>Ab(-53.4,-18.2),wait:.16},{stop:1,kit:()=>Cb(53.7,14.5,9.6,6.2)},{stop:2,kit:()=>Rb(-54.5-Pp,-38.4,Pp)},{stop:3,kit:()=>Pb(72.98,19.4)},{stop:3,kit:()=>Ib(69.6,28.6),wait:.1}],Ip=2.44,or=[{stop:0,from:[-53.15,-9.95],to:[-56.85,-9.95],t:.09,h:Ip,tint:sr.sand},{stop:1,from:[63.25,14.5],to:[59.55,14.5],t:.09,h:3.66,tint:sr.white},{stop:2,from:[-53.02,-40.3],to:[-53.02,-36.5],t:.09,h:1.22,tint:sr.concrete},{stop:3,from:[72.98,19.3],to:[72.98,21.2],t:.09,h:Ip,tint:sr.brick}];for(let i of or)i.sides=[i.stop<2?1:-1],i.doors=[],i.windows=[];var _c={gum:[[-60.6,-31.4],[-62.8,-32.4],[-64.2,-34.2],[-64.6,-42.8],[-63.4,-45.2],[-60.6,-45.8],[-57.2,-46.4],[-57.4,-30.8],[-54.6,-31.4],[-65.4,-30.6],[-62,-47.6],[-54.6,-45.6]],round:[[-69.6,-15],[-66.4,-18.6],[-63.6,-20.6],[-59.8,-19.6],[-69.4,-20.4],[-47.6,-14.4],[-46.4,-18],[-70.4,-8.6],[-71,-14.6],[66.6,17],[67.4,20],[70.8,12.6],[52,10.4],[48.4,17.6],[47.6,11],[68.6,24.4],[76.4,25.8],[76.2,13.6]],palm:[[-68.6,-13.4],[-64.6,-13.4],[-50.4,-13.2],[-49.4,-8.4],[-72.4,-11.8],[-70.2,-8.2]]},vh=[...[[-58.6,-11.9,.2],[-58.1,-12.3,.9],[-51.6,-12.1,.4],[57.6,12.4,.15],[57.1,12.1,.8],[-50.9,-41.2,.5],[-50.6,-35.2,.1],[75.2,22.4,.3],[75.1,16.6,1.1]].map(([i,e,t],n)=>({kind:"box",x:i,y:e,z:.17+n%2*.03,yaw:t,size:[.2+n%2*.05,.17+n%3*.03,.17+n%2*.03],mass:3})),...[[-61.6,-12.2],[59,12.1],[-50.8,-36.6],[75.3,20.4]].map(([i,e])=>({kind:"bucket",x:i,y:e,z:.15,yaw:0,size:[.13,.15],mass:2}))];var zi=1.22,ei=.0125,xh=.041,Lb=.4064,vc=i=>{let e=i.to[0]-i.from[0],t=i.to[1]-i.from[1],n=Math.hypot(e,t),r=e/n,s=t/n;return{length:n,ux:r,uy:s,angle:Math.atan2(s,r),at:a=>[i.from[0]+r*a,i.from[1]+s*a]}};function Db(){let i=[];return or.forEach((e,t)=>{let n=vc(e),r=(c,u,d,f,_)=>{let[m,g]=n.at(u);i.push({kind:c,wall:t,s:u,x:m,y:g,z:d,hs:f,hd:e.t/2,hz:_,angle:n.angle})},s=Math.max(1,Math.round(n.length/1.25));for(let c=0;c<s;c++)for(let[u,d]of[["track",.02],["top",e.h-.02]])r(u,n.length*(c+.5)/s,d,n.length/s/2,.02);let a=Math.round(n.length/Lb);for(let c=0;c<=a;c++)r("stud",Math.min(n.length-xh/2,Math.max(xh/2,n.length*c/a)),e.h/2,xh/2,e.h/2-.004)}),i}function Lp(){let i=Db().map(a=>({...a,time:-1,wait:null})),e=[],t=[],n=or.map((a,c)=>{let u=vc(a),d=Math.max(1,Math.round(u.length/zi)),f=u.length/d,_=a.sides[0],m=-u.uy*_,g=u.ux*_,M=a.t/2,C=Math.round(a.h/zi),v={id:c,stop:a.stop,wall:c,side:_,nx:m,ny:g,angle:u.angle,h:a.h,a:0,b:u.length,tint:a.tint,step:0,self:!1,done:!1,state:0,at:S=>{let[E,P]=u.at(S);return[E+m*M,P+g*M]}};return v.steps=["frame",...Array.from({length:C},(S,E)=>`board${E}`),"screw","tape","sand"],v.sections=Array.from({length:d},(S,E)=>{let P=E*f,T=P+f,[D,A]=v.at((P+T)/2),y={panel:v,a:P,b:T,x:D,y:A,screw:a.h+.1,tape:-.1,smooth:a.h+.1,dirty:!0};return y.boards=Array.from({length:C},(b,k)=>{let N={section:y,course:k,a:P,b:T,z0:k*zi,z1:(k+1)*zi,time:-1};return e.push(N),N}),y}),v}),r=(a,c,u)=>t.push({t:-a,length:c,tick:u}),s={pieces:i,parts:e,panels:n,frame(a,c,u){for(let d of i)d.wall===a.wall&&d.time<0&&d.wait===null&&(d.wait=Math.abs(d.s-c)*.17);u&&(u.time=9,u.wait=null)},work(a,c,u=0,d=1){let f=a.panel.h,_=(m,g,M,C)=>r(u,C*d,v=>{a[m]=g+(M-g)*v,a.dirty=!0});if(c.startsWith("board")){let m=a.boards[+c.slice(5)];m.time<0&&r(u,.45*d,g=>{m.time=Math.max(m.time,g)})}else c==="screw"?_("screw",f+.1,0,.35*f):c==="tape"?_("tape",-.1,f+.4,.33*f):c==="sand"&&_("smooth",f+.1,-.1,.33*f)},set(a,c){a.boards[c].time=1},next(a){a.step++,a.done=a.step>=a.steps.length},finish(a){if(a.self||a.done)return;a.self=!0;let c=(a.a+a.b)/2,u=0;for(let d=a.step;d<a.steps.length;d++){let f=a.steps[d];if(r(u,.01,()=>{a.step=d,f==="frame"&&s.frame(a,c)}),f==="frame")u+=1.3;else{for(let _ of a.sections)s.work(_,f,u+Math.abs((_.a+_.b)/2-c)*.12,.8);u+=f.startsWith("board")?.4:.6}}r(u+.9,.01,()=>{a.step=a.steps.length,a.done=!0})},tick(a){for(let c=t.length-1;c>=0;c--){let u=t[c];u.t+=a,!(u.t<0)&&(u.tick(Math.min(1,u.t/u.length)),u.t>=u.length&&t.splice(c,1))}for(let c of i)c.wait!==null&&(c.wait-=a)<=0&&(c.wait=null,c.time=0);for(let c of n){let u=c.steps.length,d=c.done?1:c.step===0?i.some(f=>f.wall===c.wall&&f.time>=0)?.2:0:c.step>=u-1?.97:c.step>=u-2?.76:c.step>=u-3?.66:.24+.4*c.step/(u-3);c.state<d&&(c.state=Math.min(d,c.state+a*Math.max(.075,(d-c.state)*.9)))}}};return s}var xc=(i,e,t)=>Math.min(t,Math.max(e,i)),Fb=i=>i*i*i*(i*(6*i-15)+10),Nb=.85,Ub=(i,e)=>i+Math.round((e-i)/(2*Math.PI))*2*Math.PI;function Dp(i,e){let{slots:t,fold:n}=Kt,r=Kt.lift.p[2],s=i.aim.p,a={az:Math.atan2(s[1],s[0]),r:Math.hypot(s[0],s[1]),z:s[2],yaw:0,pitch:Math.asin(xc(i.aim.z[2],-1,1)),lift:0},c={tool:"stud",load:null,grip:1,panel:null,at:0,busy:!1,look:null,course:0,tcp:[0,0,0]},u=null,d=null;function f(P){let T=[Math.cos(P.yaw),Math.sin(P.yaw),0],D=P.base?i.fromBase(P.base,T):{p:P.world,d:T},{p:A,d:y}=P.deck?{p:P.deck,d:T}:i.onDeck(D.p,D.d),b=Ub(Math.atan2(A[1],A[0]),a.az);Math.abs(b)>4&&(b-=Math.sign(b)*2*Math.PI);let k=P.lift??(P.deck?0:xc(D.p[2]-r+.1,0,Kt.lift.rise));return{az:b,r:Math.min(Kt.far,Math.hypot(A[0],A[1])),z:A[2],yaw:b+Gc(Math.atan2(y[1],y[0])-b),pitch:P.pitch??0,lift:k}}function _(P){if(d){d.t+=P/d.time;let k=f(d.to()),N=Fb(Math.min(1,d.t));for(let z in a)a[z]=d.from[z]+(k[z]-d.from[z])*N;if(a.r=Math.max(.25,a.r-(d.tuck??0)*Math.sin(Math.PI*Math.min(1,d.t))),d.t>=1){let{end:z}=d;d=null,z?.()}}else{let k={deck:[n.r,0,n.z],yaw:0,pitch:n.pitch,lift:0};if(Math.hypot(i.lead.vx,i.lead.vy)<.3&&c.look){let{p:V}=i.onDeck([...c.look,.1],[1,0,0]),G=Math.atan2(V[1],V[0]),X=n.r+.14,Y=n.z+.16;k={deck:[Math.cos(G)*X,Math.sin(G)*X,Y],yaw:G,pitch:xc(Math.atan2(V[2]-Y,Math.hypot(V[0],V[1])-X),-1.2,.3),lift:.12}}let z=f(k),B=1-Math.exp(-P*6);for(let V in a)a[V]+=(z[V]-a[V])*B}let{aim:T}=i,D=Math.cos(a.yaw),A=Math.sin(a.yaw),y=Math.cos(a.pitch),b=Math.sin(a.pitch);T.tip=Kt.tips[c.tool],T.lift=a.lift,T.p=[Math.cos(a.az)*a.r,Math.sin(a.az)*a.r,a.z],T.z=[y*D,y*A,b],T.x=[-b*D,-b*A,y],c.tcp=i.point(i.ids.last,T.tip.p)}let m=(P,T,D)=>({time:P,to:T,...D}),g=P=>{c.load=P,i.carry(P)},M=(P,T=0,D=0)=>{let{p:A,yaw:y,pitch:b}=t[P],k=Math.cos(b);return()=>({base:[A[0]-Math.cos(y)*k*T,A[1]-Math.sin(y)*k*T,A[2]-Math.sin(b)*T+D],yaw:y,pitch:b})},C=P=>{c.tool=P};function*v(P,T){let D=P.sections[T],A=(D.a+D.b)/2,y=P.h,b=Math.atan2(-P.ny,-P.nx),k=(G,X,Y)=>()=>{let[W,te]=P.at(G);return{world:[W+P.nx*Y,te+P.ny*Y,X],yaw:b}},N=G=>P.sections.forEach((X,Y)=>{Y!==T&&e.work(X,G,.12+Math.abs(Y-T)*.22)});if(P.step===0){let G=e.pieces.filter(X=>X.wall===P.wall&&X.kind==="stud").reduce((X,Y)=>Math.abs(Y.s-A)<Math.abs(X.s-A)?Y:X);C("stud"),c.grip=1,yield m(.4,M("stud",.2)),yield m(.16,M("stud"),{end:()=>{c.grip=0}}),yield m(.08,M("stud")),g("stud"),yield m(.2,M("stud",.22)),yield m(.62,k(G.s,y/2+.06,.24),{tuck:.06}),yield m(.24,k(G.s,y/2,-or[P.wall].t/2)),g(null),c.grip=1,e.frame(P,G.s,G),yield m(.2,k(G.s,y/2,.24)),e.next(P)}for(let G=P.step-1;G<D.boards.length;G++){let X=(G+.5)*1.22;C("board"),yield m(G?.42:.5,M("board",.2),{tuck:.08}),yield m(.14,M("board")),c.course=G,c.section=D,g("board"),yield m(.2,M("board",.16,.2)),yield m(.62+G*.1,k(A,X+.03,.2),{tuck:.04}),yield m(.17,k(A,X,ei)),g(null),e.set(D,G),N(`board${G}`),e.next(P),yield m(.1,k(A,X,.14))}let z=y-.3,B=Math.min(.48,y/2),V={screw:["screw",z,B,.4,"screw",y+.1,0],tape:["finish",B,z,.36,"tape",-.1,y+.4],sand:["finish",z,B,.36,"smooth",y+.1,-.1]};for(let G of["screw","tape","sand"]){if(P.steps.indexOf(G)<P.step)continue;let[X,Y,W,te,re,Z,de]=V[G];C(X),yield m(.5,k(A,Y,.14)),yield m(.1,k(A,Y,ei)),N(G),c.press=()=>{let ye=xc((c.tcp[2]-Y)/(W-Y),0,1);D[re]=Z+(de-Z)*ye,D.dirty=!0},yield m(te*Math.max(1,y-.6),k(A,W,ei)),c.press=null,D[re]=de,D.dirty=!0,e.next(P),yield m(.12,k(A,W,.14))}}function*S(P){let T=i.point(i.firstProp+P),D=T[0]-i.state.x,A=T[1]-i.state.y,y=Math.hypot(D,A)||1,b=[D/y,A/y],k=Math.atan2(b[1],b[0]),N=(z,B)=>()=>({world:[T[0]+b[0]*z,T[1]+b[1]*z,B],yaw:k,pitch:-.75,lift:0});C("stud"),c.grip=0,yield m(.45,N(-.42,.5)),yield m(.2,N(-.3,.28)),yield m(.24,N(.35,.28)),yield m(.25,N(-.2,.55)),c.grip=1}let E=()=>{u=null,d=null,c.press=null,c.panel=null,c.busy=!1,c.load&&g(null)};return Object.assign(c,{stop:E,begin(P,T){E(),c.panel=P,c.at=T,c.busy=!0,u=v(P,T)},shove(P){E(),c.busy=!0,u=S(P)}}),i.before=P=>{if(u&&!d){let{value:T,done:D}=u.next();D?E():d={...T,t:0,from:{...a},time:T.time*Nb}}_(P),c.press?.()},c}var Fp=(i,e,t)=>Math.min(t,Math.max(e,i)),Ob=(i,e,t)=>{let n=Fp((t-i)/(e-i),0,1);return n*n*(3-2*n)},Bb=[[25,-60],[32.5,-53],[33.3,-31],[34,-19],[34.6,-4],[36,1],[38,6],[42,20],[49.1,47]],kb=(i,e)=>{for(let t=1;t<i.length;t++)if(e<=i[t][0]||t===i.length-1){let[n,r]=i[t-1],[s,a]=i[t];return r+(a-r)*(e-n)/(s-n)}},ws=(i,e)=>{let t=1-Ob(-117,-97,i);return[(i+96)*3.3,(e-38)*4.2*(1-t)+kb(Bb,e)*t]},yh=[-124.7,48.4,-124.1,46.9,-124,45,-124.5,42.8,-124.2,41,-123.8,39.3,-122.6,37.9,-121.9,36.6,-120.7,35,-119.6,34.4,-118.7,34.05,-118.4,33.75,-117.9,33.55,-116.75,33.2,-116.45,33,-116.4,32.8,-117,32.5,-114.7,32.7,-111.1,31.4,-108.2,31.5,-106.5,31.8,-104.6,29.7,-103.1,29,-102.3,29.8,-101.3,29.7,-99.5,27.5,-97.3,25.9,-97.4,27.4,-95.2,29,-93.8,29.7,-91.3,29.4,-89.4,29.2,-89.4,30.2,-88,30.4,-86,30.4,-84.2,30,-82.8,29,-82.7,27.8,-81.8,26.1,-81,25.2,-80.2,25.7,-80.1,27,-81.2,29.6,-81.2,31.5,-79.3,33.2,-77.9,33.9,-76.5,34.7,-75.5,35.3,-75.9,36.9,-75.1,38.3,-74.1,39.5,-73.6,40.5,-72.2,41,-71,41.3,-70.7,41.3,-70.3,41.45,-70.5,41.65,-71.3,41.72,-72.05,42.1,-72.15,42.6,-72,43,-71.2,43.4,-70.3,43.55,-69.6,43.9,-67,44.8,-67.8,47.1,-69.2,47.4,-70.3,45.9,-71.5,45,-74.7,45,-76.4,44.1,-76.6,43.5,-79,43.3,-79,42.8,-81.5,41.8,-83.2,41.8,-82.5,43,-83.5,44,-83.4,45.2,-84.7,45.7,-86.1,44.8,-86.4,43.2,-87.1,41.8,-87.8,42.3,-87.7,43.8,-87.2,45.1,-85,46,-84.8,46.5,-87.5,46.6,-90.4,46.7,-92,46.8,-90,47.8,-93,48.6,-95.2,49,-104,49,-114,49,-122.7,49,-122.4,47.6,-123.1,48.1],ti=(()=>{let i=[];for(let n=0;n<yh.length;n+=2)i.push(ws(yh[n],yh[n+1]));let e=[],t=i.length;for(let n=0;n<t;n++){let[r,s,a,c]=[i[(n+t-1)%t],i[n],i[(n+1)%t],i[(n+2)%t]],u=Math.max(1,Math.round(Math.hypot(a[0]-s[0],a[1]-s[1])/1.6));for(let d=0;d<u;d++){let f=d/u,_=g=>.5*(2*s[g]+(a[g]-r[g])*f+(2*r[g]-5*s[g]+4*a[g]-c[g])*f*f+(3*s[g]-r[g]-3*a[g]+c[g])*f**3),m=Math.sin(e.length*12.9898)*43758.5453;e.push([_(0)*.8+(s[0]+(a[0]-s[0])*f)*.2+(m-Math.floor(m)-.5)*.35,_(1)*.8+(s[1]+(a[1]-s[1])*f)*.2])}}return e})(),zb=ti.reduce((i,[e,t],n)=>{let[r,s]=ti[(n+1)%ti.length];return i+e*s-r*t},0);function yc(i){let e=ti.length,t=Math.sign(zb),n=Math.max(1,Math.round(i));return ti.map(([r,s],a)=>{let[c,u]=ti[(a+e-n)%e],[d,f]=ti[(a+n)%e],_=Math.hypot(d-c,f-u)||1;return[r+(f-u)/_*i*t,s-(d-c)/_*i*t]})}var bs=[[-71,-11],[-67,-11],[-61,-11],[-55,-11],[-49,-10.6],[-38,-4],[-18,9],[6,15],[32,15],[47,13.6],[54,13.5],[59,13.5],[64,13.3],[66.5,11],[65,7.5],[58,4.5],[40,1.5],[14,-6],[-14,-14],[-34,-23],[-46,-29],[-51,-33],[-52,-37],[-52,-40],[-51.5,-44],[-47.4,-46],[-39,-41.5],[-18,-31.5],[8,-23],[32,-23],[50,-15],[61,-4],[69,6],[73.2,12],[74,16],[74,20],[74,24]],Yt=(()=>{let i=[],e=bs.length;for(let r=0;r<e-1;r++){let[s,a,c,u]=[bs[Math.max(0,r-1)],bs[r],bs[r+1],bs[Math.min(e-1,r+2)]],d=Math.ceil(Math.hypot(c[0]-a[0],c[1]-a[1])/.25);for(let f=0;f<d;f++){let _=f/d,m=g=>.5*(2*a[g]+(c[g]-s[g])*_+(2*s[g]-5*a[g]+4*c[g]-u[g])*_*_+(3*a[g]-s[g]-3*c[g]+u[g])*_**3);i.push([m(0),m(1)])}}i.push(bs[e-1]);let t=[0];for(let r=1;r<i.length;r++)t.push(t[r-1]+Math.hypot(i[r][0]-i[r-1][0],i[r][1]-i[r-1][1]));let n=t[t.length-1];return{at:i,far:t,length:n,point(r){r=Fp(r,0,n-.01);let s=0,a=t.length-1;for(;a-s>1;){let m=s+a>>1;t[m]<=r?s=m:a=m}let c=(r-t[s])/(t[a]-t[s]),u=i[s],d=i[a],f=i[Math.max(0,s-2)],_=i[Math.min(i.length-1,a+2)];return{x:u[0]+(d[0]-u[0])*c,y:u[1]+(d[1]-u[1])*c,heading:Math.atan2(_[1]-f[1],_[0]-f[0])}},near(r,s,a,c=1/0){let u=0,d=1/0;for(let f=0;f<i.length;f++){if(a!==void 0&&Math.abs(t[f]-a)>c)continue;let _=(i[f][0]-r)**2+(i[f][1]-s)**2;_<d&&(d=_,u=f)}return t[u]}}})(),Np=[[-124,46.2,-119,45.9,-117,46],[-117,49,-117,46,-116.5,45.5,-117,44.2,-117,42],[-124.2,42,-111,42],[-120,42,-120,39,-114.6,35,-114.5,34,-114.7,32.7],[-114,42,-114,36.2,-114.6,35],[-114,37,-94.6,37],[-109,41,-109,31.4],[-111,42,-111,41,-102,41,-102,37],[-111,42,-111,44.5,-113,44.5,-114.5,45.6,-114.6,46.7,-116,48,-116,49],[-111,45,-104,45],[-104,49,-104,41],[-102,40,-95.3,40],[-104,45.94,-96.6,45.94],[-104,43,-98.5,43,-96.5,42.5],[-97.2,49,-96.6,46,-96.5,43.5,-96.5,42.5,-95.8,40.6,-94.6,39.1,-94.6,36.5,-94.4,33.5,-94,33,-94,31,-93.7,29.8],[-96.5,43.5,-91.2,43.5],[-95.8,40.6,-91.5,40.6],[-94.6,36.5,-89.5,36.5,-81.7,36.6,-76,36.55],[-103,37,-103,32,-106.6,32],[-103,36.5,-100,36.5,-100,34.6,-96,33.8,-94.4,33.5],[-94,33,-91.2,33],[-90.2,35,-83.1,35,-81,35.1,-78.6,33.9],[-88.2,35,-88.4,30.4],[-85.6,35,-85,32.3,-85,31],[-87.6,31,-85,31,-84.9,30.7,-82,30.5,-81.5,30.7],[-83.1,35,-81.2,32.2],[-87.5,41.6,-87.5,38],[-84.8,41.7,-84.8,39.1],[-80.5,42,-80.5,40.6,-82,38.6,-84.8,39.1,-87.5,37.9,-89.2,37],[-80.5,39.7,-75.8,39.7],[-79.8,42,-75.4,42,-74.7,41.4],[-82,37.5,-80.3,37.5,-78.3,39.4],[-73.3,45,-73.3,41.2],[-73.3,42.05,-72.2,42.05],[-90.6,42.5,-87.8,42.5],[-92.2,46.6,-92.8,45,-91.2,43.5],[-90.4,46.5,-87.8,45.2],[-87,41.75,-83.4,41.75]],ni=[{id:"ucla",at:[-55,-11],name:"LOS ANGELES",label:[-60,-26.5],eye:{turn:.36,tilt:.4,far:24,look:[-60.4,-11.4,2.9]}},{id:"boston",at:[61.4,13.5],name:"BOSTON",label:[50,9.4],eye:{turn:.3,tilt:.5,far:19.5,look:[58.8,15.8,1.4]}},{id:"la-jolla",at:[-52,-38.4],name:"LA JOLLA",label:[-60,-48.4],eye:{turn:-1.16,tilt:.22,far:22,look:[-57.4,-38,2.5]}},{id:"harbour",at:[74,19.4],eye:{turn:-1.12,tilt:.3,far:25,look:[74.6,21,2.2]}}].map(i=>({...i,s:Yt.near(...i.at)}));var Xo=(i,e,t)=>Math.min(t,Math.max(e,i));function Up(i,e,t){let{lead:n}=i,{ahead:r}=Kt.stand,s=ni.map(({s:M,at:C},v)=>{let S=e.panels.find(T=>T.stop===v),E=Yt.point(M).heading,P=S.sections[Math.floor(S.sections.length/2)];return{s:M+(P.x-C[0])*Math.cos(E)+(P.y-C[1])*Math.sin(E)-r,panel:S,i:Math.floor(S.sections.length/2)}}),a=s[0].s,c=0,u=a,d=null,f=0,_=()=>s.reduce((M,C,v)=>Math.abs(C.s-a)<Math.abs(s[M].s-a)?v:M,0),m={marks:s,get s(){return a},get speed(){return c},get stop(){return _()},get away(){return Math.abs(s[_()].s-a)},go(M){u=Xo(M,1,Yt.length-1),d=null},push(M){let C=i.point(i.firstProp+M);u=Yt.near(C[0],C[1],a,12),d=M},tick(M,C){let v=m.away,S;if(C)f+=M,d=null,u=Xo(a+c*.35,1,Yt.length-1),S=C*Math.min(48,2.4+Math.max(0,v-7)*1.5)*Math.min(1,.4+f);else{f=0;let T=u-a,D=Math.abs(T),A=Xo(Math.abs(T)/1.6,34,120);S=Math.sign(T)*(D<.01?0:D<7?Math.min(6.5,Math.sqrt(5*D)):Math.min(A,6.5+(D-7)*1.7))}let E=Math.abs(S)>Math.abs(c)?3.2+Math.abs(c)*2.2:6+Math.abs(c)*3.4;c+=Xo(S-c,-E*M,E*M),!C&&Math.abs(u-a)<Math.abs(c)*M?(a=u,c=0):a=Xo(a+c*M,1,Yt.length-1);let P=Yt.point(a);if(Object.assign(n,{x:P.x,y:P.y,heading:P.heading,vx:Math.cos(P.heading)*c,vy:Math.sin(P.heading)*c}),s.forEach((T,D)=>{let A=Math.abs(T.s-a),{panel:y}=T;if(y.done||y.self)return;let b=!C&&Math.abs(u-T.s)<.6;b&&A<.05&&Math.abs(c)<.1?t.panel!==y&&d===null&&t.begin(y,T.i):(!b&&A<9||t.panel===y&&A>.35)&&(t.panel===y&&t.stop(),e.finish(y))}),t.panel&&t.panel!==s[_()].panel&&t.stop(),d!==null&&Math.abs(u-a)<.05&&!t.busy){let T=d;d=null,t.shove(T)}i.step(Math.min(M,1/24)),e.tick(M)}},g=Yt.point(a);return i.place(g.x,g.y,g.heading),m}var $o=new J;function Gn(i,e,t,n,r,s){let a=2*Math.PI*r/4,c=Math.max(s-2*r,0),u=Math.PI/4;$o.copy(e),$o[n]=0,$o.normalize();let d=.5*a/(a+c),f=1-$o.angleTo(i)/u;return Math.sign($o[t])===1?f*d:c/(a+c)+d+d*(1-f)}var Hi=class i extends Vt{constructor(e=1,t=1,n=1,r=2,s=.1){let a=r*2+1;if(s=Math.min(e/2,t/2,n/2,s),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:r,radius:s},a===1)return;let c=this.toNonIndexed();this.index=null,this.attributes.position=c.attributes.position,this.attributes.normal=c.attributes.normal,this.attributes.uv=c.attributes.uv;let u=new J,d=new J,f=new J(e,t,n).divideScalar(2).subScalar(s),_=this.attributes.position.array,m=this.attributes.normal.array,g=this.attributes.uv.array,M=_.length/6,C=new J,v=.5/a;for(let S=0,E=0;S<_.length;S+=3,E+=2)switch(u.fromArray(_,S),d.copy(u),d.x-=Math.sign(d.x)*v,d.y-=Math.sign(d.y)*v,d.z-=Math.sign(d.z)*v,d.normalize(),_[S+0]=f.x*Math.sign(u.x)+d.x*s,_[S+1]=f.y*Math.sign(u.y)+d.y*s,_[S+2]=f.z*Math.sign(u.z)+d.z*s,m[S+0]=d.x,m[S+1]=d.y,m[S+2]=d.z,Math.floor(S/M)){case 0:C.set(1,0,0),g[E+0]=Gn(C,d,"z","y",s,n),g[E+1]=1-Gn(C,d,"y","z",s,t);break;case 1:C.set(-1,0,0),g[E+0]=1-Gn(C,d,"z","y",s,n),g[E+1]=1-Gn(C,d,"y","z",s,t);break;case 2:C.set(0,1,0),g[E+0]=1-Gn(C,d,"x","z",s,e),g[E+1]=Gn(C,d,"z","x",s,n);break;case 3:C.set(0,-1,0),g[E+0]=1-Gn(C,d,"x","z",s,e),g[E+1]=1-Gn(C,d,"z","x",s,n);break;case 4:C.set(0,0,1),g[E+0]=1-Gn(C,d,"x","y",s,e),g[E+1]=1-Gn(C,d,"y","x",s,t);break;case 5:C.set(0,0,-1),g[E+0]=Gn(C,d,"x","y",s,e),g[E+1]=1-Gn(C,d,"y","x",s,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var Mc=class extends xr{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new Vt;e.deleteAttribute("uv");let t=new ln({side:gn}),n=new ln,r=new To(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let s=new Ut(e,t);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);let a=new Ni(e,n,6),c=new yn;c.position.set(-10.906,2.009,1.846),c.rotation.set(0,-.195,0),c.scale.set(2.328,7.905,4.651),c.updateMatrix(),a.setMatrixAt(0,c.matrix),c.position.set(-5.607,-.754,-.758),c.rotation.set(0,.994,0),c.scale.set(1.97,1.534,3.955),c.updateMatrix(),a.setMatrixAt(1,c.matrix),c.position.set(6.167,.857,7.803),c.rotation.set(0,.561,0),c.scale.set(3.927,6.285,3.687),c.updateMatrix(),a.setMatrixAt(2,c.matrix),c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),c.updateMatrix(),a.setMatrixAt(3,c.matrix),c.position.set(2.291,-.756,-2.621),c.rotation.set(0,-.286,0),c.scale.set(1.546,1.552,1.496),c.updateMatrix(),a.setMatrixAt(4,c.matrix),c.position.set(-2.193,-.369,-5.547),c.rotation.set(0,.516,0),c.scale.set(3.875,3.487,2.986),c.updateMatrix(),a.setMatrixAt(5,c.matrix),this.add(a);let u=new Ut(e,Es(50));u.position.set(-16.116,14.37,8.208),u.scale.set(.1,2.428,2.739),this.add(u);let d=new Ut(e,Es(50));d.position.set(-16.109,18.021,-8.207),d.scale.set(.1,2.425,2.751),this.add(d);let f=new Ut(e,Es(17));f.position.set(14.904,12.198,-1.832),f.scale.set(.15,4.265,6.331),this.add(f);let _=new Ut(e,Es(43));_.position.set(-.462,8.89,14.52),_.scale.set(4.38,5.441,.088),this.add(_);let m=new Ut(e,Es(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);let g=new Ut(e,Es(100));g.position.set(0,20,0),g.scale.set(1,.1,1),this.add(g)}dispose(){super.dispose();let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Es(i){return new Mo({color:0,emissive:16777215,emissiveIntensity:i})}function Mh(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},a={},c=i[0].morphTargetsRelative,u=new qt;u.morphTargetsRelative=c;let d=0;for(let f=0;f<i.length;++f){let _=i[f],m=0,g=0;if(t!==(_.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let M in _.attributes){if(!n.has(M))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have compatible attributes; make sure "'+M+'" attribute exists among all geometries, or in none of them.'),null;s[M]===void 0&&(s[M]=[]),s[M].push(_.attributes[M]),m++}if(m!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of attributes."),null;if(c!==_.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let M in _.morphAttributes){if(!r.has(M))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+".  .morphAttributes must be consistent throughout all geometries."),null;if(_.morphAttributes[M].length!==i[0].morphAttributes[M].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have the same number of morph targets for the "'+M+'" morph attribute.'),null;a[M]===void 0&&(a[M]=[]),a[M].push(_.morphAttributes[M]),g++}if(g!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of morph attributes."),null;if(e){let M;if(t)M=_.index.count;else if(_.attributes.position!==void 0)M=_.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". The geometry must have either an index or a position attribute"),null;u.addGroup(d,M,f),d+=M}}if(t){let f=0,_=[];for(let m=0;m<i.length;++m){let g=i[m].index;for(let M=0;M<g.count;++M)_.push(g.getX(M)+f);f+=i[m].attributes.position.count}u.setIndex(_)}for(let f in s){let _=Op(s[f]);if(!_)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" attribute."),null;u.setAttribute(f,_)}for(let f in a){let _=a[f][0].length;if(_!==0){u.morphAttributes=u.morphAttributes||{},u.morphAttributes[f]=[];for(let m=0;m<_;++m){let g=[];for(let C=0;C<a[f].length;++C)g.push(a[f][C][m]);let M=Op(g);if(!M)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" morphAttribute."),null;u.morphAttributes[f].push(M)}}}return u}function Op(i){let e,t,n,r=-1,s=0;for(let d=0;d<i.length;++d){let f=i[d];if(e===void 0&&(e=f.array.constructor),e!==f.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=f.itemSize),t!==f.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=f.normalized),n!==f.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let _=f.isInterleavedBufferAttribute?Rn:f.gpuType;if(r===-1&&(r=_),r!==_)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=f.count*t}let a=new e(s),c=new bn(a,t,n),u=0;for(let d=0;d<i.length;++d){let f=i[d];if(f.isInterleavedBufferAttribute){let _=u/t;for(let m=0,g=f.count;m<g;m++)for(let M=0;M<t;M++){let C=f.getComponent(m,M);c.setComponent(m+_,M,C)}}else a.set(f.array,u);u+=f.count*t}return r!==void 0&&(c.gpuType=r),c}var Hb=new Float64Array(1),TA=new Int32Array(Hb.buffer);var Gb={light:{paper:15724265,glow:16447731,sea:12177628,deep:14476776,shade:8358566,ink:2503242,grid:5994696,gridAlpha:.13,sun:16773078,sunPower:3,sky:14674175,ground:15260872,fill:1.15,env:.34,blue:2444282,card:15260095},dark:{paper:1318970,glow:1912402,sea:725794,deep:857380,shade:330260,ink:12176885,grid:8364789,gridAlpha:.12,sun:16769725,sunPower:2.7,sky:8363744,ground:1581107,fill:.75,env:.2,blue:8166399,card:2372698}},Vb=i=>i<=0?0:i>=1?1:1-Math.exp(-6.5*i)*Math.cos(5.2*i)*(1-i)**.6,Ts=new J(0,0,1),Sh=new rt().makeRotationX(Math.PI/2),Wb=i=>()=>(i=i*16807%2147483647)/2147483647,wi=2.3,ar=class{constructor(){this.xy=[]}line(e,t,n,r,s=.018){let a=Math.hypot(n-e,r-t)||1,c=-(r-t)/a*s/2,u=(n-e)/a*s/2;this.xy.push(e+c,t+u,e-c,t-u,n-c,r-u,e+c,t+u,n-c,r-u,n+c,r+u)}path(e,t,n){for(let r=0;r+(n?0:1)<e.length;r++){let s=e[r],a=e[(r+1)%e.length];this.line(s[0],s[1],a[0],a[1],t)}}arc(e,t,n,r,s,a=.012){let c=Math.ceil(Math.abs(s-r)*12);for(let u=0;u<c;u++){let d=r+(s-r)*u/c,f=r+(s-r)*(u+1)/c;this.line(e+n*Math.cos(d),t+n*Math.sin(d),e+n*Math.cos(f),t+n*Math.sin(f),a)}}geometry(){let e=this.xy.length/2,t=new Float32Array(e*3);for(let n=0;n<e;n++)t[n*3]=this.xy[n*2],t[n*3+1]=this.xy[n*2+1];return new qt().setAttribute("position",new bn(t,3))}};function Bp(i,e){let t=document.createElement("canvas"),n=t.getContext("2d"),r=96,s=128;t.width=2048,t.height=1024,n.font=`500 ${r}px "IBM Plex Mono", ui-monospace, monospace`,n.textBaseline="middle",n.fillStyle="#fff";let a=[],c=[],u=8,d=0;for(let[_,m,g,M,C=0]of i){let v=n.measureText(_).width+16;u+v>t.width&&(u=8,d+=s),n.fillText(_,u+8,d+s/2);let S=v/r*M/2,E=s/r*M/2,P=Math.cos(C),T=Math.sin(C),D=(A,y)=>{a.push(m+A*S*P-y*E*T,g+A*S*T+y*E*P,0),c.push((u+(A+1)/2*v)/t.width,1-(d+(1-y)/2*s)/t.height)};D(-1,-1),D(1,-1),D(1,1),D(-1,-1),D(1,1),D(-1,1),u+=v+8}let f=new so(t);return f.anisotropy=e,new Ut(new qt().setAttribute("position",new ft(a,3)).setAttribute("uv",new ft(c,2)),new vi({alphaMap:f,transparent:!0,depthWrite:!1,toneMapped:!1}))}function bh(i){let t=(n,r,s,a,c,u)=>new Vt(n,r,s).translate(a,c,u);return i==="stud"?Mh([t(.12,2,2,-1+.12/2,0,0),t(2,.05,2,0,-.975,0),t(2,.05,2,0,.975,0),t(.12,.2,2,1-.12/2,-.9,0),t(.12,.2,2,1-.12/2,.9,0)]):Mh([t(2,2,.12,0,0,-1+.12/2),t(2,.05,2,0,-.975,0),t(2,.05,2,0,.975,0)])}function wh(){let i=new ln({color:16777215,roughness:.4,metalness:.5});return i.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWeb;`).replace("#include <begin_vertex>",`#include <begin_vertex>
      vec3 size = vec3(1.0);
      #ifdef USE_INSTANCING
        size = vec3(length(instanceMatrix[0].xyz), length(instanceMatrix[1].xyz), length(instanceMatrix[2].xyz));
      #endif
      vWeb = vec3(position.y * size.y, (position.z + 1.0) * size.z, abs(normal.x) > 0.5 && size.z > size.x && abs(position.y) < 1.01 ? 1.0 : 0.0);`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWeb;`).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
      vec2 slot = vec2(vWeb.x, mod(vWeb.y, 0.61) - 0.305); slot.y -= clamp(slot.y, -0.032, 0.032);
      if (vWeb.z > 0.99 && length(slot) < 0.0185) discard;`)},i}function Xb(){let i=new ln({color:16777215,roughness:.92});return i.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
        attribute vec4 rect; attribute vec3 front; attribute vec4 span; attribute vec3 paint; varying vec2 vAt; varying vec3 vFront; varying vec4 vSpan; varying vec3 vPaint; varying float vFace;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vAt = vec2(mix(rect.x, rect.y, position.x * 0.5 + 0.5), mix(rect.z, rect.w, position.z * 0.5 + 0.5)); vFront = front; vSpan = span; vPaint = paint; vFace = normal.y * span.w;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
        varying vec2 vAt; varying vec3 vFront; varying vec4 vSpan; varying vec3 vPaint; varying float vFace;
        float h2(vec2 p) { return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5); }
        float n2(vec2 p) { vec2 i = floor(p), f = fract(p); f *= f * (3.0 - 2.0 * f); return mix(mix(h2(i), h2(i + vec2(1, 0)), f.x), mix(h2(i + vec2(0, 1)), h2(i + 1.0), f.x), f.y); }`).replace("#include <color_fragment>",`#include <color_fragment>
        vec3 tone = vec3(0.66, 0.615, 0.53) * (0.965 + 0.07 * n2(vAt * vec2(60.0, 9.0)));
        if (vFace > 0.5) {
          float s = vAt.x - vSpan.x, wide = vSpan.y - vSpan.x, z = vAt.y, top = vSpan.z, stud = wide / 3.0;
          float column = clamp(clamp(floor(s / stud + 0.5), 0.0, 3.0) * stud, 0.035, wide - 0.035);
          float row = clamp((floor(z / 0.244) + 0.5) * 0.244, 0.05, top - 0.05), screw = length(vec2(s - column, z - row)), px = fwidth(z);
          float course = floor(z / ${zi.toFixed(2)} + 0.5) * ${zi.toFixed(2)}, level = course > 0.1 && course < top - 0.1 ? abs(z - course) : 9.0;
          float joint = min(min(s, wide - s), level);
          tone *= 1.0 - 0.35 * (1.0 - smoothstep(0.003, 0.003 + px, joint)); // the gap between boards
          float driven = step(vFront.x, z), taped = step(z, vFront.y), coated = 1.0 - smoothstep(-0.1, 0.02, z - vFront.y + 0.22 + 0.05 * n2(vAt * 23.0));
          tone = mix(tone, vec3(0.16, 0.17, 0.2), driven * (1.0 - smoothstep(0.011, 0.011 + px, screw)));
          tone = mix(tone, vec3(0.86, 0.84, 0.76), taped * (1.0 - smoothstep(0.027, 0.027 + px, joint)));
          float rough = 0.02 * n2(vAt * vec2(38.0, 7.0)) + 0.012 * n2(vAt * 90.0);
          float mud = max(1.0 - smoothstep(0.115, 0.135, joint + rough), 1.0 - smoothstep(0.04, 0.052, screw + rough * 0.6));
          tone = mix(tone, vec3(0.83, 0.82, 0.785) * (0.97 + 0.05 * n2(vAt * vec2(9.0, 70.0))), coated * mud);
        }
        tone = mix(tone, vPaint, smoothstep(-0.02, 0.06, vAt.y - vFront.z) * step(-0.5, vFace));
        diffuseColor.rgb = tone;`)},i}var zp=new gt,As=new rt,kp=new En,Sc=new J,Rs=new J;function $b(i){let e=[],t=(G,X,Y)=>{let W=new Ni(G,X,Y.length);return Y.forEach((te,re)=>{W.setMatrixAt(re,As.compose(Sc.set(...te.p),kp.setFromAxisAngle(te.axis??Ts,te.turn??0),Rs.set(...te.s??[1,1,1]))),te.c&&W.setColorAt(re,zp.set(te.c))}),W.castShadow=W.receiveShadow=!0,W.computeBoundingSphere(),i.add(W),e.push(W),W},n=(G,X=.9,Y)=>new ln({color:G,roughness:X,...Y}),r=Wb(7),s=[],a=[],c=[];for(let[G,X]of _c.gum){let Y=2.4+r()*1.5,W=(r()-.5)*.25;s.push({p:[G+W*.4,X,Y/2],s:[.05,.05,Y]});for(let te=0;te<6;te++){let re=.45+te*.11;a.push({p:[G+W+(r()-.5)*.95,X+(r()-.5)*.95,Y*re+.55],s:[.3+r()*.28,.3+r()*.28,.2+r()*.2],turn:r()*6,c:["#8fa28d","#9dae98","#7f9582"][te%3]})}}for(let[G,X]of _c.round){let Y=.55+r()*.3,W=.5+r()*.3;s.push({p:[G,X,Y/2],s:[.05,.05,Y]});for(let te=0;te<4;te++)a.push({p:[G+(r()-.5)*W,X+(r()-.5)*W,Y+W*(.5+r()*.6)],s:[W*(.6+r()*.3),W*(.6+r()*.3),W*.62],turn:r()*6,c:["#9db28f","#8ba482","#aabd99"][te%3]})}for(let[G,X]of _c.palm){let Y=2.6+r()*.9;s.push({p:[G,X,Y/2],s:[.04,.04,Y]});for(let W=0;W<9;W++)c.push({p:[G,X,Y],turn:W*.7+r(),s:[.75+r()*.2,1,1],c:W%2?"#86a07e":"#93ab88"})}t(new An(.75,1,1,7).applyMatrix4(Sh),n(13221288),s),t(new _o(1,1),n(16777215,.95,{flatShading:!0}),a);let u=new qt().setAttribute("position",new ft([0,0,0,.5,-.1,.16,.5,.1,.16,.5,.1,.16,.5,-.1,.16,1,0,-.22],3));u.computeVertexNormals(),t(u,n(16777215,.9,{side:cn}),c);let d=[],f=(G,X,Y)=>ni.every(W=>Math.hypot(G-W.at[0],X-W.at[1])>17)&&Yt.at.every((W,te)=>te%6||Math.hypot(W[0]-G,W[1]-X)>Y),_=(G,X,Y,W)=>{for(let te=0;te<X;te++){let re=r()*(G.length-1),Z=G[Math.floor(re)],de=G[Math.floor(re)+1],ye=re%1,We=ws(Z[0]+(de[0]-Z[0])*ye+(r()-.5)*Y,Z[1]+(de[1]-Z[1])*ye+(r()-.5)*Y*.5),fe=W*(.45+r()*.75),Re=fe*(.75+r()*.4);f(We[0],We[1],Re+1)&&d.push({p:[We[0],We[1],0],s:[Re,Re*(.8+r()*.5),fe],turn:r()*6})}};_([[-114,48],[-110.5,44.5],[-107,40.5],[-106,37.5],[-106,34]],120,4.4,2.7),_([[-121.6,48],[-121.8,43.5],[-120,39],[-118.4,36.6]],60,1.4,2.3),_([[-83.5,35.5],[-80.5,37.6],[-78,40.3],[-74.5,43.6]],46,2,1.1);let m=new lo(1,1,5,1,!0).toNonIndexed().applyMatrix4(Sh).translate(0,0,.5);m.computeVertexNormals();let g=t(m,n(15921128,.95),d),M=[],C=[],v=[];for(let G of[15.4,19.6,23.8]){M.push({p:[81.4,G,-.6],s:[4.8,.55,.07]});for(let X=0;X<5;X++)for(let Y of[-.24,.24])M.push({p:[79.6+X,G+Y,-1.4],s:[.08,.08,1.8]})}for(let[G,X,Y,W]of[[81.4,16.9,.1,1],[82.6,21.3,.05,1.15],[85.6,18.6,1.2,1.3],[88.4,23.4,2.1,1.1],[-73.6,-34.2,.8,1.25],[-79.5,-40.6,1.9,1.5],[-84,-30.5,2.6,1.3],[-91,-36.4,.5,1.4]])C.push({p:[G,X,-wi+.12],turn:Y,s:[W,W,W]}),v.push({p:[G,X,-wi+.2],turn:Y,s:[W,W,W]});t(new Vt(1,1,1),n(13481103),M);let S=new br(.62,18,8,0,2*Math.PI,Math.PI/2,Math.PI/2).applyMatrix4(Sh).scale(1,.34,.42).translate(0,0,.1);t(S,n(16447731,.6,{side:cn}),C);let E=new qt().setAttribute("position",new ft([.04,0,.12,-.52,0,.16,.04,0,1.5,.1,0,.12,.1,0,1.25,.56,0,.14],3));E.computeVertexNormals(),t(E,n(16777215,.9,{side:cn}),v);let P=["#e8c14c","#6f8fd8","#e6e2d8","#d98a5b","#b9c4cf"],T=[],D=[],A=[];for(let G=0;G<8;G++)for(let X=0;X<4;X++)X!==1&&G!==4&&A.push([55+G*1.02,15.5+X*1.25]);let y=A.map(([G,X],Y)=>{let W=[T.length,D.length];for(let[te,re]of[[-1,-1],[1,-1],[1,1],[-1,1]])T.push({p:[G+te*.36,X+re*.36,.95],s:[.03,.03,1.7]});for(let te=0;te<5;te++)T.push({p:[G,X,.36+te*.34],s:[.76,.76,.02]});for(let te=0;te<4;te++)for(let[re,Z]of[[-1,-1],[1,-1],[1,1],[-1,1]])r()>.2&&D.push({p:[G+re*.18,X+Z*.18,.36+te*.34+.12],s:[.3,.3,.16+r()*.06],c:P[Math.floor(r()*5)]});return{x:G,y:X,shelf:[W[0],T.length],bin:[W[1],D.length]}}),b=t(new Vt(1,1,1),n(10465476,.5,{metalness:.3}),T),k=t(new Vt(1,1,1),n(16777215,.8),D),N=t(new Hi(.52,.44,.17,4,.06),n(2444282,.45),Array.from({length:6},()=>({p:[0,0,.12]})));N.frustumCulled=b.frustumCulled=k.frustumCulled=!1;let z=[b,k,N],B=[...T.map(G=>G.p),...D.map(G=>G.p)],V=G=>{let[X,Y,W,te]=[55,62.14,16.75,19.9],re=Y-X,Z=te-W,de=(G%(2*(re+Z))+2*(re+Z))%(2*(re+Z));return de<re?[X+de,W,0]:de<re+Z?[Y,W+de-re,Math.PI/2]:de<2*re+Z?[Y-(de-re-Z),te,0]:[X,te-(de-2*re-Z),Math.PI/2]};return{paper:g,tick(G,X){let Y=X>.55?Math.min(1,(X-.55)*4):0;for(let W of z)W.visible=Y>0;if(!(!Y||!z[2].visible)){for(let W=0;W<6;W++){let[te,re,Z]=V(G*.55+W*3.4);N.setMatrixAt(W,As.compose(Sc.set(te,W%2?16.75:re,.12),kp.setFromAxisAngle(Ts,Z),Rs.set(Y,Y,Y)))}N.instanceMatrix.needsUpdate=!0}},full:B}}async function Hp(i,e,t,n){let r=new fc({canvas:i,antialias:!0,powerPreference:"high-performance"});r.shadowMap.enabled=!0,r.shadowMap.type=wr,r.toneMapping=Po;let s=new xr,a=new xn(30,1,.5,700);a.up.copy(Ts);let c=new ys(r);s.environment=c.fromScene(new Mc,.05).texture,s.environmentRotation.x=Math.PI/2,c.dispose();let u=new Ro,d=new bo;u.castShadow=!0,u.shadow.mapSize.set(2048,2048),u.shadow.radius=2.6,u.shadow.bias=-5e-4,u.shadow.normalBias=.03,d.position.copy(Ts),s.add(u,u.target,d);let f=Object.fromEntries(["paper","glow","sea","deep","shade","grid"].map(K=>[K,{value:new gt}]));Object.assign(f,{gridAlpha:{value:0},middle:{value:new Ce},wide:{value:1}});let _=(K,ae)=>{let F=new yo({toneMapped:!1});return F.transparent=!1,F.customProgramCacheKey=()=>`sheet${K}${ae}`,F.onBeforeCompile=R=>{Object.assign(R.uniforms,f),R.vertexShader=R.vertexShader.replace("void main() {",`varying vec2 vAt;
void main() {`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
vAt = (modelMatrix * vec4(position, 1.0)).xy;`),R.fragmentShader=R.fragmentShader.replace("void main() {",`uniform vec3 paper, glow, sea, deep, shade, grid; uniform float gridAlpha, wide; uniform vec2 middle; varying vec2 vAt;
        float rule(float every, float w) { vec2 p = vAt / every, d = fwidth(p), a = abs(fract(p - 0.5) - 0.5); vec2 l = 1.0 - smoothstep(vec2(w), vec2(w) + 1.0, a / d); return max(l.x, l.y) * clamp(0.3 / max(d.x, d.y), 0.0, 1.0); }
        void main() {`).replace("gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );",`
          float far = length(vAt - middle) / wide;
          vec3 c = ${K==="sea"?"mix(sea, deep, smoothstep(4.0, 42.0, far))":`mix(glow, paper, smoothstep(3.0, 26.0, far)) * ${ae.toFixed(2)}`};
          ${K==="sea"?`{ float y = vAt.y + 0.35 * sin(vAt.x * 0.55) + 0.2 * sin(vAt.x * 1.3 + 2.0), row = floor(y / 1.3), px = fwidth(y), run = sin(vAt.x * 0.42 + row * 2.4) + 0.6 * sin(vAt.x * 0.17 + row * 5.1);
            c = mix(c, mix(shade, vec3(1.0), 0.5), 0.55 * (1.0 - smoothstep(0.018, 0.018 + px, abs(fract(y / 1.3) - 0.5) * 1.3)) * smoothstep(0.55, 0.9, run) * clamp(0.12 / px, 0.0, 1.0)); }`:""}
          ${K==="land"?"c = mix(c, grid, gridAlpha * max(max(rule(0.25, 0.0) * 0.4, rule(1.0, 0.1)) * (1.0 - smoothstep(1.6, 4.5, wide)), rule(10.0, 0.2) * smoothstep(1.4, 3.0, wide) * 0.9));":""}
          c = mix(c, shade, 0.6 * (1.0 - getShadowMask()));
          gl_FragColor = vec4(c, 1.0);`)},F},m=K=>new Jn(K.map(ae=>new Ce(...ae))),g=(K,ae,F)=>{let R=new Ut(K,ae);return R.position.z=F,R.receiveShadow=!0,s.add(R),R},M=new ln({roughness:.95,side:cn}),C=(K,ae,F,R)=>{g(new Sr(m(K)),_("land",F),ae);let $=[],ce=K.length;for(let Le=0;Le<ce;Le++){let[Ae,pe]=K[Le],[ge,Oe]=K[(Le+1)%ce];$.push(Ae,pe,ae,Ae,pe,ae-R,ge,Oe,ae-R,Ae,pe,ae,ge,Oe,ae-R,ge,Oe,ae)}let ue=new Ut(new qt().setAttribute("position",new ft($,3)),M);ue.geometry.computeVertexNormals(),ue.castShadow=ue.receiveShadow=!0,s.add(ue)};C(ti,0,1,wi/3),C(yc(.6),-wi/3,.965,wi/3),C(yc(1.4),-wi/1.5,.93,wi/3),g(new Mr(1600,1600),_("sea",1),-wi);let v=new ar,S=new ar,E=new ar,P=new ar,T=new ar,D=new ar,A=_h.map(K=>K.kit());v.path(ti,.07,!0);for(let K of[-.72,.72]){let ae=Yt.at.map((F,R)=>{let $=Yt.at[Math.min(Yt.at.length-1,R+1)],ce=Yt.at[Math.max(0,R-1)],ue=Math.hypot($[0]-ce[0],$[1]-ce[1])||1;return[F[0]-($[1]-ce[1])/ue*K,F[1]+($[0]-ce[0])/ue*K]});for(let F=0;F+1<ae.length;F++)v.line(...ae[F],...ae[F+1],.05)}Yt.at.forEach((K,ae)=>{ae%5<3&&ae+1<Yt.at.length&&v.line(...K,...Yt.at[ae+1],.04)});for(let K of A)for(let ae of K.ink)v.line(...ae.slice(0,4),ae[4]??.022);for(let K of or){let ae=vc(K);for(let F of[-K.t/2,K.t/2]){let[R,$]=[ae.at(0),ae.at(ae.length)];v.line(R[0]-ae.uy*F,R[1]+ae.ux*F,$[0]-ae.uy*F,$[1]+ae.ux*F,.028)}}for(let K of ni)v.arc(K.at[0],K.at[1],.34,0,2*Math.PI,.03),v.line(K.at[0]-.5,K.at[1],K.at[0]+.5,K.at[1],.014),v.line(K.at[0],K.at[1]-.5,K.at[0],K.at[1]+.5,.014);for(let[K,ae,F,R]of[[-71.5,-17.4,-46.5,-17.4],[-71.5,-12.9,-46.5,-12.9]])v.line(K,ae,F,R,.02);for(let K of[-68,-60.5,-53.4])v.line(K,-12.9,K,-17.4,.014);v.line(-68,-12.9,-53.4,-17.4,.014),v.line(-68,-17.4,-53.4,-12.9,.014),[2.2,3.6,5.6,8.4].forEach((K,ae)=>{let F=yc(K),R=F.map($=>ti.every(ce=>($[0]-ce[0])**2+($[1]-ce[1])**2>(K*.8)**2));for(let $=0;$+1<F.length;$++)if(($*7+ae*5)%13>2+ae*2&&R[$]&&R[$+1]){let[ce,ue]=[F[$],F[$+1]];Math.hypot(ce[0]-ue[0],ce[1]-ue[1])<5&&E.line(...ce,...ue,.05+.02*ae)}});let y=[[-93.3,46],[-92.6,44.4],[-91.2,43],[-90.4,41.5],[-91.2,40],[-90.2,38.7],[-89.2,37],[-90,35],[-91.1,33.2],[-91.5,31.3],[-90,29.7]].map(K=>ws(...K)),b=[[-111.5,46.5],[-104,47.9],[-100.6,46],[-98,42.8],[-95.8,41],[-94.6,39.1],[-90.3,38.8]].map(K=>ws(...K)),k=K=>new us(K.map(([ae,F])=>new J(ae,F,0))).getPoints(K.length*8).map(ae=>[ae.x,ae.y]);for(let K of[y,b])P.path(k(K),.16);for(let K of Np){let ae=[];for(let F=0;F<K.length;F+=2)ae.push(ws(K[F],K[F+1]));for(let F=0;F+1<ae.length;F++){let[R,$]=[ae[F],ae[F+1]],ce=Math.hypot($[0]-R[0],$[1]-R[1]),ue=Math.max(1,Math.round(ce/1.5));for(let Le=0;Le<ue;Le++){let Ae=Le/ue,pe=(Le+.62)/ue;T.line(R[0]+($[0]-R[0])*Ae,R[1]+($[1]-R[1])*Ae,R[0]+($[0]-R[0])*pe,R[1]+($[1]-R[1])*pe,.11)}}}let N=[33,-49],z=[40,-52];D.arc(...N,2.5,0,2*Math.PI,.12),D.line(N[0],N[1]-3.3,N[0],N[1]+3.6,.1),D.line(N[0],N[1]+3.6,N[0]-.9,N[1]-1.2,.14),D.line(N[0],N[1]+3.6,N[0]+.9,N[1]-1.2,.14),D.line(N[0]-.9,N[1]-1.2,N[0],N[1]-.3,.14),D.line(N[0]+.9,N[1]-1.2,N[0],N[1]-.3,.14);for(let K=0;K<4;K++)D.line(z[0]+K*5,z[1],z[0]+(K+1)*5,z[1],K%2?.12:.55),D.line(z[0]+K*5,z[1]+.27,z[0]+(K+1)*5,z[1]+.27,.07),D.line(z[0]+K*5,z[1]-.27,z[0]+(K+1)*5,z[1]-.27,.07);for(let K=0;K<=4;K++)D.line(z[0]+K*5,z[1]-.27,z[0]+K*5,z[1]+.7,.08);let B=(K,ae,F)=>{let R=new Ut(K.geometry(),new vi({transparent:!0,depthWrite:!1,toneMapped:!1,opacity:F}));return R.position.z=ae,s.add(R),R},V=B(v,.004,.88),G=B(T,.003,.2),X=B(D,-wi+.02,.7),Y=[B(P,.003,.4),B(E,-wi+.01,.4)],W=r.capabilities.getMaxAnisotropy(),te=Bp([...ni.filter(K=>K.name).map(K=>[K.name,...K.label,3.6]),["PACIFIC",-84,-14,2.6,Math.PI/2],["ATLANTIC",88,-9,2.6,Math.PI/2.6],["N",33,-43.6,2],["0",40,-50.2,1.3],["20 m",60,-50.2,1.3]],W),re=Bp([["ROYCE HALL",-60.5,-5.3,.42],["POWELL LIBRARY",-53.4,-22,.42],["GEISEL LIBRARY",-57.6,-44,.42]],W);re.position.z=.006,te.position.z=.02,te.renderOrder=4,s.add(re,te);let Z=new Ut(new qt,new vi({toneMapped:!1,transparent:!0,depthWrite:!1}));Z.position.z=.005,Z.frustumCulled=!1,s.add(Z);{let K=[];for(let ae=0;ae+1<Yt.at.length;ae++){let F=Yt.at[ae],R=Yt.at[ae+1],$=Math.hypot(R[0]-F[0],R[1]-F[1])||1,ce=-(R[1]-F[1])/$,ue=(R[0]-F[0])/$;for(let[Le,Ae]of[[F,1],[F,-1],[R,-1],[F,1],[R,-1],[R,1]])K.push(Le[0]+ce*Ae*.5,Le[1]+ue*Ae*.5,Ae)}Z.geometry.setAttribute("position",new ft(K,3)),Z.material.onBeforeCompile=ae=>{ae.uniforms.wide=f.wide,ae.vertexShader=ae.vertexShader.replace("#include <common>",`#include <common>
uniform float wide;`).replace("#include <begin_vertex>","vec3 transformed = vec3(position.xy, 0.0);")}}let de=new Ut(Z.geometry.clone(),new vi({toneMapped:!1,transparent:!0,depthWrite:!1}));de.position.z=.0045,s.add(de);let ye=A.map(()=>({value:0})),We=A.map((K,ae)=>{let F=Cp(K,ye[ae]);return s.add(F),F}),fe=$b(s),{pieces:Re,parts:He}=t,$e=wh(),De={stud:[],track:[],top:[]},Ke=new gt,Ct=new gt(12831441);Re.forEach(K=>{K.slot=De[K.kind].push(K)-1,K.drawn=-1,K.turn=new En().setFromAxisAngle(Ts,K.angle),K.kind==="top"&&K.turn.multiply(new En().setFromAxisAngle(new J(1,0,0),Math.PI))});let Se=Object.fromEntries(Object.entries(De).map(([K,ae])=>{let F=new Ni(bh(K),$e,ae.length);return F.castShadow=F.receiveShadow=!0,F.frustumCulled=!1,s.add(F),[K,F]})),Ne=K=>{let ae=K.time<0?0:Vb(K.time/1.3),F=Se[K.kind];As.compose(Sc.set(K.x,K.y,Math.max(K.z*ae,.001)),K.turn,ae?Rs.set(K.hs,K.hd,Math.max(K.hz*ae,5e-4)):Rs.set(0,0,0)),F.setMatrixAt(K.slot,As),F.setColorAt(K.slot,zp.copy(Ke).lerp(Ct,Math.min(1,ae*1.4))),F.instanceMatrix.needsUpdate=!0,F.instanceColor.needsUpdate=!0},yt=new Vt(2,2,2),Me=[],Fe=[],Ue=[],qe=new Float32Array(He.length*3),Be=new Ni(yt,Xb(),He.length);Be.castShadow=Be.receiveShadow=!0,Be.frustumCulled=!1,s.add(Be),He.forEach(K=>{let{panel:ae,a:F,b:R}=K.section;Me.push(K.a,K.b,K.z0,K.z1),Fe.push(F,R,ae.h,ae.side),Ue.push(...ae.tint),K.turn=new En().setFromAxisAngle(Ts,ae.angle),K.drawn=-2});let dt=new Fi(qe,3),et=(K,ae)=>new Fi(new Float32Array(K),ae);yt.setAttribute("rect",et(Me,4)),yt.setAttribute("span",et(Fe,4)),yt.setAttribute("paint",et(Ue,3)),yt.setAttribute("front",dt);let Mt=(K,ae)=>{let{panel:F}=K.section,R=K.time<0?0:1-(1-Math.min(1,K.time))**3,[$,ce]=F.at((K.a+K.b)/2),ue=(K.z1-K.z0)/2*R;As.compose(Sc.set($+F.nx*ei/2,ce+F.ny*ei/2,K.z0+ue),K.turn,R?Rs.set((K.b-K.a)/2,ei/2,ue):Rs.set(0,0,0)),Be.setMatrixAt(ae,As),Be.instanceMatrix.needsUpdate=!0},pt=new ln({color:13081187,roughness:.9}),wt=new ln({color:15260088,roughness:.6}),j=new ln({color:2444282,roughness:.42,side:cn}),Bt=n.map((K,ae)=>{let F=new Fn,R=($,ce)=>{let ue=new Ut($,ce);return ue.castShadow=ue.receiveShadow=!0,ue.userData.prop=ae,F.add(ue),ue};if(K.kind==="bucket"){let[$,ce]=K.size;R(new vo([[0,-ce],[$*.86,-ce],[$,ce],[$*.93,ce],[$*.8,-ce+.02],[0,-ce+.02]].map(ue=>new Ce(...ue)),40),j).rotation.x=Math.PI/2}else{let[$,ce,ue]=K.size;R(new Hi($*2,ce*2,ue*2,2,.008),pt),R(new Vt($*2+.002,.05,ue*2+.002),wt).castShadow=!1}return s.add(F),F}),at=new Ut(new xo(.8,1,48),new vi({transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1}));at.renderOrder=5,s.add(at);let Pt=new Co,Te=new Ce,xt={scene:s,renderer:r,wide:1,ratio:Math.min(devicePixelRatio,2),eye:{turn:0,tilt:1,far:200,x:0,y:0,z:0,dx:0,dy:0},accents:[j],dress(K){let ae=Gb[K];for(let F of["paper","glow","sea","deep","shade","grid"])f[F].value.set(ae[F]);f.gridAlpha.value=ae.gridAlpha,s.background=new gt(ae.deep),M.color.set(ae.card);for(let F of[V,re,te,G,X,de])F.material.color.set(ae.ink);for(let F of Y)F.material.color.set(ae.blue);Z.material.color.set(ae.blue),at.material.color.set(ae.blue),Ke.set(ae.ink);for(let F of xt.accents)F.color.set(ae.blue);fe.paper.material.color.set(ae.card),u.color.set(ae.sun),u.intensity=ae.sunPower,d.color.set(ae.sky),d.groundColor.set(ae.ground),d.intensity=ae.fill,s.environmentIntensity=ae.env,Re.forEach(Ne),He.forEach(Mt)},size(){let K=i.clientWidth,ae=i.clientHeight,F=document.querySelector(".note")?.getBoundingClientRect(),R=K>900&&F?F.right+12:0;r.setPixelRatio(xt.ratio),r.setSize(K,ae,!1),a.aspect=K/ae,a.fov=R?30:46,a.setViewOffset(K,ae,-R/2,R?-ae*.02:ae*.23,K,ae),xt.wide=R?Math.max(1,1.02/((K-R)/ae)):Math.max(.8,.62*ae/K)},centre(){a.clearViewOffset()},grow(K,ae,F){for(let $ of Re){$.time>=0&&$.time<1.3&&($.time+=K);let ce=$.time<0?-1:Math.min($.time,1.3);ce!==$.drawn&&($.drawn=ce,Ne($))}let R=!1;He.forEach(($,ce)=>{$.time!==$.drawn&&($.drawn=$.time,Mt($,ce)),$.section.dirty&&(qe.set([$.section.screw,$.section.tape,$.section.smooth],ce*3),R=!0)});for(let{section:$}of He)$.dirty=!1;R&&(dt.needsUpdate=!0),_h.forEach(($,ce)=>{let ue=F[$.stop];ye[ce].value=$.wait?Math.max(0,Math.min(1,(ue-$.wait)/(1-$.wait))):ue,We[ce].steel&&(We[ce].steel.visible=ye[ce].value>0&&ye[ce].value<1)}),fe.tick(ae,F[1])},things(K){let ae=K.data.xpos,F=K.data.xquat;Bt.forEach((R,$)=>{let ce=K.firstProp+$;R.position.set(ae[ce*3],ae[ce*3+1],ae[ce*3+2]),R.quaternion.set(F[ce*4+1],F[ce*4+2],F[ce*4+3],F[ce*4])})},shoot(K,ae,F){let{eye:R}=xt,$=R.turn+R.dx,ce=rr.clamp(R.tilt+R.dy,.1,1.55),ue=Math.cos(ce)*R.far,Le=Math.max(1,R.far/22);a.position.set(R.x-Math.sin($)*ue,R.y-Math.cos($)*ue,R.z+Math.sin(ce)*R.far),a.near=Math.max(.4,R.far*.04),a.far=R.far*6+260,a.lookAt(R.x,R.y,R.z),a.updateProjectionMatrix(),a.updateMatrixWorld(),f.middle.value.set(R.x,R.y),f.wide.value=Le;let Ae=Math.min(110,13*Math.max(1,R.far/24)),pe=u.shadow.camera;Math.abs(pe.right-Ae)>Ae*.02&&(Object.assign(pe,{left:-Ae,right:Ae,top:Ae,bottom:-Ae,near:1,far:60+Ae*4}),pe.updateProjectionMatrix(),u.shadow.normalBias=.03*Ae/13);let ge=Ae*2/2048*8,Oe=Math.round(R.x/ge)*ge,Ze=Math.round(R.y/ge)*ge,q=18+Ae*1.6;u.target.position.set(Oe,Ze,0),u.position.set(Oe-.54*q,Ze-.47*q,.7*q),Z.geometry.setDrawRange(0,Math.max(0,Yt.at.length*F/Yt.length|0)*6),Z.material.opacity=rr.clamp((R.far-24)/50,.1,.95),te.material.opacity=rr.clamp((R.far-45)/45,0,1),te.visible=te.material.opacity>0,de.material.opacity=rr.clamp((R.far-35)/70,0,1)*.55,de.visible=de.material.opacity>0,G.visible=R.far>30;let _e=R.far*.011;at.scale.setScalar(_e*(1+.15*Math.sin(performance.now()/260))),at.position.set(K,ae,.3),at.material.opacity=rr.clamp((R.far-40)/30,0,1),at.visible=at.material.opacity>0},pick(K,ae){let F=i.getBoundingClientRect();Te.set((K-F.left)/F.width*2-1,1-(ae-F.top)/F.height*2),Pt.setFromCamera(Te,a);let R=Pt.intersectObjects(Bt,!0)[0];if(R)return{prop:R.object.userData.prop};let $=Pt.ray.origin,ce=Pt.ray.direction,ue=-$.z/ce.z;return ue>0?{place:[$.x+ce.x*ue,$.y+ce.y*ue]}:{}},draw(){r.render(s,a)}};return xt.dress(e),xt.size(),xt}async function Gp(i){let e=(b,k,N=0)=>new ln({color:b,roughness:k,metalness:N}),t=e(15987180,.5),n=e(2369583,.6,.1),r=e(2444282,.45),s=wh(),a=e(13814715,.92),{body:c,lift:u,chain:d,tips:f}=Kt;s.color.set(12831441);let _=()=>{let b=new Fn;return i.add(b),b},m=(b,k,N,z=0,B=0,V=0)=>{let G=new Ut(k,N);return G.position.set(z,B,V),G.castShadow=G.receiveShadow=!0,b.add(G),G},g=(b,k,N,z)=>{let B=new J(...k),V=B.length(),G=m(b,new ls(N,V,8,28),z);return G.position.copy(B).multiplyScalar(.5),G.quaternion.setFromUnitVectors(new J(0,1,0),B.normalize()),G},M=_(),C=_(),[v,S]=c.half,E=u.p[2];m(M,new Hi(v*2,S*2,c.high-c.low,8,.14),t,0,0,(c.high+c.low)/2),m(M,new Hi(v*2-.08,S*2-.08,.12,4,.05),n,0,0,c.low+.01),m(M,new Hi(.02,S*1.3,.035,3,.009),r,v,0,.56);let P=[.17,.15,.13].map(b=>m(M,new An(b,b,1,40).rotateX(Math.PI/2),t,u.p[0],u.p[1],0));m(C,new ls(.125,.1,8,32).rotateX(Math.PI/2),t);let T=d.map((b,k)=>{let N=_(),z=d[k+1]?.p??f.stud.p;return Math.hypot(...z)>.08&&g(N,k===d.length-1?z.map(B=>B*.75):z,.085-k*.007,k===d.length-1?n:t),N}),D=T[T.length-1],A=m(D,bh("stud"),s),y=m(D,new Vt(ei,1,1),a);return A.position.set(...f.stud.p),A.quaternion.setFromAxisAngle(new J(0,0,1),Math.PI/2),A.scale.set(.0205,.045,1.2),{accents:[r],pose(b,k){let N=b.data.xpos,z=b.data.xquat,B=(X,Y)=>{X.position.set(N[Y*3],N[Y*3+1],N[Y*3+2]),X.quaternion.set(z[Y*4+1],z[Y*4+2],z[Y*4+3],z[Y*4])};B(M,b.ids.base),B(C,b.ids.deck),T.forEach((X,Y)=>B(X,b.ids.first+Y));let V=E+b.state.lift,G=c.high-.1;if(P.forEach((X,Y)=>{let W=G+(V-G)*(Y+1)/P.length,te=c.low+.2;X.scale.z=W-te,X.position.z=(W+te)/2}),A.visible=k.load==="stud",y.visible=k.load==="board",y.visible){let X=k.section;y.scale.set(1,X.b-X.a-.004,zi-.004),y.position.set(f.board.p[0]+ei/2,0,0)}}}}var bc=(i,e,t)=>Math.min(t,Math.max(e,i)),Vp=i=>(i=bc(i,0,1),i*i*(3-2*i)),qb=i=>Math.atan2(Math.sin(i),Math.cos(i)),Wp=new Set(["KeyW","ArrowUp"]),Xp=new Set(["KeyS","ArrowDown"]),$p=new Set(["KeyD","ArrowRight"]),Yb=new Set(["KeyA","ArrowLeft"]);async function JA(i,e){let t=i.querySelector("canvas"),n=[...i.querySelectorAll(".chapter[data-stop]:not(.opening)")],r=Z=>new URL(Z,e).href,s=()=>document.documentElement.dataset.theme==="dark"?"dark":"light",a=Lp();await document.fonts.load('500 20px "IBM Plex Mono"').catch(()=>{});let[c,u]=await Promise.all([fetch(r("mujoco.wasm.gz")).then(Z=>new Response(Z.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()).then(Z=>dd({wasmBinary:Z})),Hp(t,s(),a,vh)]),d=await Gp(u.scene),f=vd(c,vh),_=Dp(f,a),m=Up(f,a,_),{eye:g}=u;u.accents.push(...d.accents),u.dress(s());let M=new Set,C=0,v=!1,S=!0,E=!1,P=0,T=0,D=0,A=0,y=0,b=0,k=()=>n.map(Z=>{let de=Z.getBoundingClientRect();return de.top+de.height/2-innerHeight/2});function N(){let Z=k(),de=m.marks;if(Z[0]>=0)return de[0].s;for(let ye=0;ye+1<Z.length;ye++)if(Z[ye+1]>0)return de[ye].s+(de[ye+1].s-de[ye].s)*Vp((-Z[ye]/(Z[ye+1]-Z[ye])-.3)/.4);return de[de.length-1].s}function z(){let Z=k(),de=m.marks,ye=m.s,We=Math.max(0,de.findLastIndex(He=>He.s<=ye+.5));if(We>=de.length-1)return Z[de.length-1];let fe=bc((ye-de[We].s)/(de[We+1].s-de[We].s),0,1),Re=.5-Math.sin(Math.asin(1-2*fe)/3);return Z[We]+(Z[We+1]-Z[We])*(fe<.003?bc(-Z[We]/(Z[We+1]-Z[We]),-.3,.3):.3+Re*.4)}let B=()=>{v||m.go(N())};addEventListener("scroll",B,{passive:!0});function V(){let Z=C,de=0;for(let ye of M)Wp.has(ye)?Z++:Xp.has(ye)?Z--:de+=$p.has(ye)?1:-1;if(de){let ye=Yt.point(m.s).heading,We=g.turn+g.dx,fe=Math.cos(ye)*Math.cos(We)-Math.sin(ye)*Math.sin(We);Z+=de*(Math.abs(fe)>.25?Math.sign(fe):1)}return Math.sign(Z)}function G(Z,de){let ye=Yt.point(m.s),We=ni[m.stop].eye,fe=m.away,Re=Vp((fe-3)/24),He=Math.exp(Math.log(We.far)*(1-Re)+Math.log(30+Math.min(190,fe*2.5))*Re)*u.wide,$e=We.tilt*(1-Re)+(.72+Math.min(.4,fe/160))*Re,De=We.turn*(1-Re),[Ke,Ct,Se]=[We.look[0]*(1-Re)+ye.x*Re,We.look[1]*(1-Re)+ye.y*Re,We.look[2]*(1-Re)],Ne=de?1:1-Math.exp(-Z*Math.min(3,.7+D*.35));g.far*=Math.exp(Math.log(He/g.far)*Ne),g.tilt+=($e-g.tilt)*Ne,g.turn+=qb(De-g.turn)*Ne,g.x+=(Ke-g.x)*Ne,g.y+=(Ct-g.y)*Ne,g.z+=(Se-g.z)*Ne,Math.abs(m.speed)>3&&(g.dx*=1-Ne,g.dy*=1-Ne),u.shoot(f.state.x,f.state.y,m.s)}function X(Z){D+=Z;let de=V();de&&(v=!0),m.tick(Z,de),v&&(scrollBy({top:z(),behavior:"instant"}),!de&&Math.abs(m.speed)<.05&&(v=!1)),u.grow(Z,D,ni.map((ye,We)=>a.panels.find(fe=>fe.stop===We).state)),u.things(f),d.pose(f,_,Z),G(Z),i.dataset.stop=m.away<12?ni[m.stop].id:"road"}function Y(Z){P=requestAnimationFrame(Y);let de=Math.min((Z-T)/1e3,.1),ye=performance.now();T=Z,X(de),u.draw(),b+=performance.now()-ye,A++,y+=de,A===90&&(i.dataset.fps=(A/y).toFixed(1),i.dataset.ms=(b/A).toFixed(2),y/A>1/50&&u.ratio>1&&(u.ratio=Math.max(1,u.ratio-.25),u.size()),A=y=b=0)}let W=()=>{let Z=S&&!document.hidden&&!E;Z&&!P&&(T=performance.now(),P=requestAnimationFrame(Y)),!Z&&P&&(cancelAnimationFrame(P),P=0,M.clear())};new IntersectionObserver(([Z])=>{S=Z.isIntersecting,W()}).observe(t),document.addEventListener("visibilitychange",W),new ResizeObserver(()=>{u.size(),P||u.draw()}).observe(t),new MutationObserver(()=>{u.dress(s()),P||u.draw()}).observe(document.documentElement,{attributeFilter:["data-theme"]}),addEventListener("keydown",Z=>{![Wp,Xp,Yb,$p].some(de=>de.has(Z.code))||Z.metaKey||Z.ctrlKey||Z.altKey||!S||E||Z.target.closest?.("input, textarea, select, [contenteditable]")||Z.code.startsWith("Arrow")&&document.activeElement!==t||(M.add(Z.code),Z.preventDefault())}),addEventListener("keyup",Z=>M.delete(Z.code)),addEventListener("blur",()=>M.clear());let te=null;t.addEventListener("pointerdown",Z=>{te={x:Z.clientX,y:Z.clientY,dx:g.dx,dy:g.dy,moved:!1}}),addEventListener("pointermove",Z=>{if(Z.pointerType==="touch")return;if(!te){_.look=Z.target===t?u.pick(Z.clientX,Z.clientY).place??_.look:null;return}let de=Z.clientX-te.x,ye=Z.clientY-te.y;Math.hypot(de,ye)>6&&(te.moved=!0),te.moved&&(g.dx=te.dx+de*.005,g.dy=bc(te.dy+ye*.004,-.4,.9))}),addEventListener("pointercancel",()=>{te=null}),addEventListener("pointerup",Z=>{let de=te;if(te=null,!de||de.moved||E||Math.hypot(Z.clientX-de.x,Z.clientY-de.y)>10)return;let ye=u.pick(Z.clientX,Z.clientY);ye.prop!==void 0&&m.away<12?m.push(ye.prop):ye.place&&(v=!0,m.go(Yt.near(...ye.place)))});for(let Z of i.querySelectorAll("[data-drive]")){let de=Number(Z.dataset.drive);Z.addEventListener("pointerdown",ye=>{Z.setPointerCapture(ye.pointerId),C=de});for(let ye of["pointerup","pointercancel"])Z.addEventListener(ye,()=>{C=0})}Object.assign(g,{turn:0,tilt:1.2,far:215*u.wide,x:0,y:-8,z:0});let re=N();return Math.abs(re-m.s)>1&&m.go(re),X(1/60),u.draw(),i.classList.add("live"),W(),{sim:f,drywall:a,work:_,view:u,pilot:m,stops:ni,pause(){return E=!E,W(),E},play(Z){for(let de=0;de<Z;de+=1/60)X(1/60);u.draw()}}}export{JA as start};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
