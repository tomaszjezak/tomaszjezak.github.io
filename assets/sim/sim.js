var J_=(async function(i={}){var e,t=i,n=typeof window=="object",r=typeof WorkerGlobalScope<"u",s=typeof process=="object"&&process.versions?.node&&process.type!="renderer",a=!n&&!s&&!r;if(s){let{createRequire:o}=await import("module");var c=o(import.meta.url)}var u=[],d="./this.program",f=(o,l)=>{throw l},g=import.meta.url,m="";function _(o){return t.locateFile?t.locateFile(o,m):m+o}var x,R;if(s){if(!(typeof process=="object"&&process.versions?.node&&process.type!="renderer"))throw new Error("not compiled for this environment (did you build to HTML and try to run it not on the web, or set ENVIRONMENT to something - like node - and run it someplace else - like on the web?)");var M=process.versions.node,S=M.split(".").slice(0,3);if(S=S[0]*1e4+S[1]*100+S[2].split("-")[0]*1,S<16e4)throw new Error("This emscripten-generated code requires node v16.0.0 (detected v"+M+")");var A=c("fs");g.startsWith("file:")&&(m=c("path").dirname(c("url").fileURLToPath(g))+"/"),R=l=>{l=B(l)?new URL(l):l;var h=A.readFileSync(l);return b(Buffer.isBuffer(h)),h},x=async(l,h=!0)=>{l=B(l)?new URL(l):l;var p=A.readFileSync(l,h?void 0:"utf8");return b(h?Buffer.isBuffer(p):typeof p=="string"),p},process.argv.length>1&&(d=process.argv[1].replace(/\\/g,"/")),u=process.argv.slice(2),f=(l,h)=>{throw process.exitCode=l,h}}else if(a){if(typeof process=="object"&&process.versions?.node&&process.type!="renderer"||typeof window=="object"||typeof WorkerGlobalScope<"u")throw new Error("not compiled for this environment (did you build to HTML and try to run it not on the web, or set ENVIRONMENT to something - like node - and run it someplace else - like on the web?)")}else if(n||r){try{m=new URL(".",g).href}catch{}if(!(typeof window=="object"||typeof WorkerGlobalScope<"u"))throw new Error("not compiled for this environment (did you build to HTML and try to run it not on the web, or set ENVIRONMENT to something - like node - and run it someplace else - like on the web?)");r&&(R=o=>{var l=new XMLHttpRequest;return l.open("GET",o,!1),l.responseType="arraybuffer",l.send(null),new Uint8Array(l.response)}),x=async o=>{if(B(o))return new Promise((h,p)=>{var v=new XMLHttpRequest;v.open("GET",o,!0),v.responseType="arraybuffer",v.onload=()=>{if(v.status==200||v.status==0&&v.response){h(v.response);return}p(v.status)},v.onerror=p,v.send(null)});var l=await fetch(o,{credentials:"same-origin"});if(l.ok)return l.arrayBuffer();throw new Error(l.status+" : "+l.url)}}else throw new Error("environment detection error");var P=console.log.bind(console),E=console.error.bind(console);b(!a,"shell environment detected but not enabled at build time.  Add `shell` to `-sENVIRONMENT` to enable.");var F;typeof WebAssembly!="object"&&E("no native wasm support detected");var T=!1,y;function b(o,l){o||be("Assertion failed"+(l?": "+l:""))}var B=o=>o.startsWith("file://");function U(){var o=Uc();b((o&3)==0),o==0&&(o+=4),Oe[o>>2]=34821223,Oe[o+4>>2]=2310721022,Oe[0]=1668509029}function G(){if(!T){var o=Uc();o==0&&(o+=4);var l=Oe[o>>2],h=Oe[o+4>>2];(l!=34821223||h!=2310721022)&&be(`Stack overflow! Stack cookie has been overwritten at ${we(o)}, expected hex dwords 0x89BACDFE and 0x2135467, but received ${we(h)} ${we(l)}`),Oe[0]!=1668509029&&be("Runtime error: The application has corrupted its heap memory area (address zero)!")}}class O extends Error{}class X extends O{}class V extends O{constructor(l){super(l),this.excPtr=l;let h=Kh(l);this.name=h[0],this.message=h[1]}}var $=!0;(()=>{var o=new Int16Array(1),l=new Int8Array(o.buffer);if(o[0]=25459,l[0]!==115||l[1]!==99)throw"Runtime error: expected the system to be little-endian! (Run with -sSUPPORT_BIG_ENDIAN to bypass)"})();function Y(o){Object.getOwnPropertyDescriptor(t,o)||Object.defineProperty(t,o,{configurable:!0,set(){be(`Attempt to set \`Module.${o}\` after it has already been processed.  This can happen, for example, when code is injected via '--post-js' rather than '--pre-js'`)}})}function W(o){return()=>b(!1,`call to '${o}' via reference taken before Wasm module initialization`)}function te(o){Object.getOwnPropertyDescriptor(t,o)&&be(`\`Module.${o}\` was supplied but \`${o}\` not included in INCOMING_MODULE_JS_API`)}function ie(o){return o==="FS_createPath"||o==="FS_createDataFile"||o==="FS_createPreloadedFile"||o==="FS_unlink"||o==="addRunDependency"||o==="FS_createLazyFile"||o==="FS_createDevice"||o==="removeRunDependency"}function Z(o,l){typeof globalThis<"u"&&!Object.getOwnPropertyDescriptor(globalThis,o)&&Object.defineProperty(globalThis,o,{configurable:!0,get(){l()}})}function he(o,l){Z(o,()=>{Ge(`\`${o}\` is not longer defined by emscripten. ${l}`)})}he("buffer","Please use HEAP8.buffer or wasmMemory.buffer"),he("asm","Please use wasmExports instead");function Me(o){Z(o,()=>{var l=`\`${o}\` is a library symbol and not included by default; add it to your library.js __deps or to DEFAULT_LIBRARY_FUNCS_TO_INCLUDE on the command line`,h=o;h.startsWith("_")||(h="$"+o),l+=` (e.g. -sDEFAULT_LIBRARY_FUNCS_TO_INCLUDE='${h}')`,ie(o)&&(l+=". Alternatively, forcing filesystem support (-sFORCE_FILESYSTEM) can export this for you"),Ge(l)}),$e(o)}function $e(o){Object.getOwnPropertyDescriptor(t,o)||Object.defineProperty(t,o,{configurable:!0,get(){var l=`'${o}' was not exported. add it to EXPORTED_RUNTIME_METHODS (see the Emscripten FAQ)`;ie(o)&&(l+=". Alternatively, forcing filesystem support (-sFORCE_FILESYSTEM) can export this for you"),be(l)}})}var ue,Ce,Ye,Ze,Le,je,Pt,Se,Oe,yt,ye,De,Ne,qe=!1;function Be(){var o=Ye.buffer;Ze=new Int8Array(o),je=new Int16Array(o),Le=new Uint8Array(o),Pt=new Uint16Array(o),Se=new Int32Array(o),Oe=new Uint32Array(o),yt=new Float32Array(o),ye=new Float64Array(o),De=new BigInt64Array(o),Ne=new BigUint64Array(o)}b(typeof Int32Array<"u"&&typeof Float64Array<"u"&&Int32Array.prototype.subarray!=null&&Int32Array.prototype.set!=null,"JS engine does not provide full typed array support");function xt(){if(t.preRun)for(typeof t.preRun=="function"&&(t.preRun=[t.preRun]);t.preRun.length;)q(t.preRun.shift());Y("preRun"),pe(et)}function tt(){b(!qe),qe=!0,G(),!t.noFSInit&&!C.initialized&&C.init(),ce.init(),ur.__wasm_call_ctors(),C.ignorePermissions=!1}function re(){if(G(),t.postRun)for(typeof t.postRun=="function"&&(t.postRun=[t.postRun]);t.postRun.length;)He(t.postRun.shift());Y("postRun"),pe(me)}var le=0,ge=null,z={},Ue=null;function Fe(o){le++,t.monitorRunDependencies?.(le),o?(b(!z[o]),z[o]=1,Ue===null&&typeof setInterval<"u"&&(Ue=setInterval(()=>{if(T){clearInterval(Ue),Ue=null;return}var l=!1;for(var h in z)l||(l=!0,E("still waiting on run dependencies:")),E(`dependency: ${h}`);l&&E("(end of list)")},1e4))):E("warning: run dependency added without ID")}function nt(o){if(le--,t.monitorRunDependencies?.(le),o?(b(z[o]),delete z[o]):E("warning: run dependency removed without ID"),le==0&&(Ue!==null&&(clearInterval(Ue),Ue=null),ge)){var l=ge;ge=null,l()}}function be(o){t.onAbort?.(o),o="Aborted("+o+")",E(o),T=!0;var l=new WebAssembly.RuntimeError(o);throw Ce?.(l),l}function ut(o,l){return(...h)=>{b(qe,`native function \`${o}\` called before runtime initialization`);var p=ur[o];return b(p,`exported native function \`${o}\` not found`),b(h.length<=l,`native function \`${o}\` called with ${h.length} args but expects ${l}`),p(...h)}}var rt;function at(){return t.locateFile?_("mujoco.wasm"):new URL("mujoco.wasm",import.meta.url).href}function k(o){if(o==rt&&F)return new Uint8Array(F);if(R)return R(o);throw"both async and sync fetching of the wasm failed"}async function L(o){if(!F)try{var l=await x(o);return new Uint8Array(l)}catch{}return k(o)}async function oe(o,l){try{var h=await L(o),p=await WebAssembly.instantiate(h,l);return p}catch(v){E(`failed to asynchronously prepare wasm: ${v}`),B(rt)&&E(`warning: Loading from a file URI (${rt}) is not supported in most browsers. See https://emscripten.org/docs/getting_started/FAQ.html#how-do-i-run-a-local-webserver-for-testing-why-does-my-program-stall-in-downloading-or-preparing`),be(v)}}async function Ae(o,l,h){if(!o&&typeof WebAssembly.instantiateStreaming=="function"&&!B(l)&&!s)try{var p=fetch(l,{credentials:"same-origin"}),v=await WebAssembly.instantiateStreaming(p,h);return v}catch(w){E(`wasm streaming compile failed: ${w}`),E("falling back to ArrayBuffer instantiation")}return oe(l,h)}function xe(){return{env:cd,wasi_snapshot_preview1:cd}}async function ke(){function o(I,D){return ur=I.exports,Ye=ur.memory,b(Ye,"memory not found in wasm exports"),Be(),ra=ur.__indirect_function_table,b(ra,"table not found in wasm exports"),Q0(ur),nt("wasm-instantiate"),ur}Fe("wasm-instantiate");var l=t;function h(I){return b(t===l,"the Module object should not be replaced during async compilation - perhaps the order of HTML elements is wrong?"),l=null,o(I.instance)}var p=xe();if(t.instantiateWasm)return new Promise((I,D)=>{try{t.instantiateWasm(p,(H,Q)=>{I(o(H,Q))})}catch(H){E(`Module.instantiateWasm callback failed with error: ${H}`),D(H)}});rt??=at();var v=await Ae(F,rt,p),w=h(v);return w}class Ve{name="ExitStatus";constructor(l){this.message=`Program terminated with exit(${l})`,this.status=l}}var pe=o=>{for(;o.length>0;)o.shift()(t)},me=[],He=o=>me.push(o),et=[],q=o=>et.push(o),fe=!0,we=o=>(b(typeof o=="number"),o>>>=0,"0x"+o.toString(16).padStart(8,"0")),ee=o=>id(o),ne=()=>sd(),Ge=o=>{Ge.shown||={},Ge.shown[o]||(Ge.shown[o]=1,s&&(o="warning: "+o),E(o))},ht=typeof TextDecoder<"u"?new TextDecoder:void 0,Ee=(o,l=0,h=NaN)=>{for(var p=l+h,v=l;o[v]&&!(v>=p);)++v;if(v-l>16&&o.buffer&&ht)return ht.decode(o.subarray(l,v));for(var w="";l<v;){var I=o[l++];if(!(I&128)){w+=String.fromCharCode(I);continue}var D=o[l++]&63;if((I&224)==192){w+=String.fromCharCode((I&31)<<6|D);continue}var H=o[l++]&63;if((I&240)==224?I=(I&15)<<12|D<<6|H:((I&248)!=240&&Ge("Invalid UTF-8 leading byte "+we(I)+" encountered when deserializing a UTF-8 string in wasm memory to a JS string!"),I=(I&7)<<18|D<<12|H<<6|o[l++]&63),I<65536)w+=String.fromCharCode(I);else{var Q=I-65536;w+=String.fromCharCode(55296|Q>>10,56320|Q&1023)}}return w},ft=(o,l)=>(b(typeof o=="number",`UTF8ToString expects a number (got ${typeof o})`),o?Ee(Le,o,l):""),ot=(o,l,h,p)=>be(`Assertion failed: ${ft(o)}, at: `+[l?ft(l):"unknown filename",h,p?ft(p):"unknown function"]),ze=[],wt=0,tn=o=>{var l=new Cr(o);return l.get_caught()||(l.set_caught(!0),wt--),l.set_rethrown(!1),ze.push(l),ua(o),ld(o)},Pn=()=>{if(!ze.length)return 0;var o=ze[ze.length-1];return ua(o.excPtr),o.excPtr},Bn=0,Ts=()=>{Pe(0,0),b(ze.length>0);var o=ze.pop();Oc(o.excPtr),Bn=0};class Cr{constructor(l){this.excPtr=l,this.ptr=l-24}set_type(l){Oe[this.ptr+4>>2]=l}get_type(){return Oe[this.ptr+4>>2]}set_destructor(l){Oe[this.ptr+8>>2]=l}get_destructor(){return Oe[this.ptr+8>>2]}set_caught(l){l=l?1:0,Ze[this.ptr+12]=l}get_caught(){return Ze[this.ptr+12]!=0}set_rethrown(l){l=l?1:0,Ze[this.ptr+13]=l}get_rethrown(){return Ze[this.ptr+13]!=0}init(l,h){this.set_adjusted_ptr(0),this.set_type(l),this.set_destructor(h)}set_adjusted_ptr(l){Oe[this.ptr+16>>2]=l}get_adjusted_ptr(){return Oe[this.ptr+16>>2]}}var sr=o=>td(o),Pr=o=>{var l=Bn?.excPtr;if(!l)return sr(0),0;var h=new Cr(l);h.set_adjusted_ptr(l);var p=h.get_type();if(!p)return sr(0),l;for(var v of o){if(v===0||v===p)break;var w=h.ptr+16;if(ad(v,p,w))return sr(v),l}return sr(p),l},bi=()=>Pr([]),As=o=>Pr([o]),$o=(o,l)=>Pr([o,l]),Rs=()=>{var o=ze.pop();o||be("no exception to throw");var l=o.excPtr;throw o.get_rethrown()||(ze.push(o),o.set_rethrown(!0),o.set_caught(!1),wt++),Bn=new V(l),Bn},Ir=o=>{if(o){var l=new Cr(o);ze.push(l),l.set_rethrown(!0),Rs()}},qo=(o,l,h)=>{var p=new Cr(o);throw p.init(l,h),Bn=new V(o),wt++,Bn},Yo=()=>wt,or=o=>{throw Bn||(Bn=new V(o)),Bn},zt={isAbs:o=>o.charAt(0)==="/",splitPath:o=>{var l=/^(\/?|)([\s\S]*?)((?:\.{1,2}|[^\/]+?|)(\.[^.\/]*|))(?:[\/]*)$/;return l.exec(o).slice(1)},normalizeArray:(o,l)=>{for(var h=0,p=o.length-1;p>=0;p--){var v=o[p];v==="."?o.splice(p,1):v===".."?(o.splice(p,1),h++):h&&(o.splice(p,1),h--)}if(l)for(;h;h--)o.unshift("..");return o},normalize:o=>{var l=zt.isAbs(o),h=o.slice(-1)==="/";return o=zt.normalizeArray(o.split("/").filter(p=>!!p),!l).join("/"),!o&&!l&&(o="."),o&&h&&(o+="/"),(l?"/":"")+o},dirname:o=>{var l=zt.splitPath(o),h=l[0],p=l[1];return!h&&!p?".":(p&&(p=p.slice(0,-1)),h+p)},basename:o=>o&&o.match(/([^\/]+|\/)\/*$/)[1],join:(...o)=>zt.normalize(o.join("/")),join2:(o,l)=>zt.normalize(o+"/"+l)},Zo=()=>{if(s){var o=c("crypto");return l=>o.randomFillSync(l)}return l=>crypto.getRandomValues(l)},Cs=o=>{(Cs=Zo())(o)},Hi={resolve:(...o)=>{for(var l="",h=!1,p=o.length-1;p>=-1&&!h;p--){var v=p>=0?o[p]:C.cwd();if(typeof v!="string")throw new TypeError("Arguments to path.resolve must be strings");if(!v)return"";l=v+"/"+l,h=zt.isAbs(v)}return l=zt.normalizeArray(l.split("/").filter(w=>!!w),!h).join("/"),(h?"/":"")+l||"."},relative:(o,l)=>{o=Hi.resolve(o).slice(1),l=Hi.resolve(l).slice(1);function h(Q){for(var se=0;se<Q.length&&Q[se]==="";se++);for(var de=Q.length-1;de>=0&&Q[de]==="";de--);return se>de?[]:Q.slice(se,de-se+1)}for(var p=h(o.split("/")),v=h(l.split("/")),w=Math.min(p.length,v.length),I=w,D=0;D<w;D++)if(p[D]!==v[D]){I=D;break}for(var H=[],D=I;D<p.length;D++)H.push("..");return H=H.concat(v.slice(I)),H.join("/")}},Ps=[],Gi=o=>{for(var l=0,h=0;h<o.length;++h){var p=o.charCodeAt(h);p<=127?l++:p<=2047?l+=2:p>=55296&&p<=57343?(l+=4,++h):l+=3}return l},Is=(o,l,h,p)=>{if(b(typeof o=="string",`stringToUTF8Array expects a string (got ${typeof o})`),!(p>0))return 0;for(var v=h,w=h+p-1,I=0;I<o.length;++I){var D=o.codePointAt(I);if(D<=127){if(h>=w)break;l[h++]=D}else if(D<=2047){if(h+1>=w)break;l[h++]=192|D>>6,l[h++]=128|D&63}else if(D<=65535){if(h+2>=w)break;l[h++]=224|D>>12,l[h++]=128|D>>6&63,l[h++]=128|D&63}else{if(h+3>=w)break;D>1114111&&Ge("Invalid Unicode code point "+we(D)+" encountered when serializing a JS string to a UTF-8 string in wasm memory! (Valid unicode code points should be in range 0-0x10FFFF)."),l[h++]=240|D>>18,l[h++]=128|D>>12&63,l[h++]=128|D>>6&63,l[h++]=128|D&63,I++}}return l[h]=0,h-v},N=(o,l,h)=>{var p=h>0?h:Gi(o)+1,v=new Array(p),w=Is(o,v,0,v.length);return l&&(v.length=w),v},K=()=>{if(!Ps.length){var o=null;if(s){var l=256,h=Buffer.alloc(l),p=0,v=process.stdin.fd;try{p=A.readSync(v,h,0,l)}catch(w){if(w.toString().includes("EOF"))p=0;else throw w}p>0&&(o=h.slice(0,p).toString("utf-8"))}else typeof window<"u"&&typeof window.prompt=="function"&&(o=window.prompt("Input: "),o!==null&&(o+=`
`));if(!o)return null;Ps=N(o,!0)}return Ps.shift()},ce={ttys:[],init(){},shutdown(){},register(o,l){ce.ttys[o]={input:[],output:[],ops:l},C.registerDevice(o,ce.stream_ops)},stream_ops:{open(o){var l=ce.ttys[o.node.rdev];if(!l)throw new C.ErrnoError(43);o.tty=l,o.seekable=!1},close(o){o.tty.ops.fsync(o.tty)},fsync(o){o.tty.ops.fsync(o.tty)},read(o,l,h,p,v){if(!o.tty||!o.tty.ops.get_char)throw new C.ErrnoError(60);for(var w=0,I=0;I<p;I++){var D;try{D=o.tty.ops.get_char(o.tty)}catch{throw new C.ErrnoError(29)}if(D===void 0&&w===0)throw new C.ErrnoError(6);if(D==null)break;w++,l[h+I]=D}return w&&(o.node.atime=Date.now()),w},write(o,l,h,p,v){if(!o.tty||!o.tty.ops.put_char)throw new C.ErrnoError(60);try{for(var w=0;w<p;w++)o.tty.ops.put_char(o.tty,l[h+w])}catch{throw new C.ErrnoError(29)}return p&&(o.node.mtime=o.node.ctime=Date.now()),w}},default_tty_ops:{get_char(o){return K()},put_char(o,l){l===null||l===10?(P(Ee(o.output)),o.output=[]):l!=0&&o.output.push(l)},fsync(o){o.output?.length>0&&(P(Ee(o.output)),o.output=[])},ioctl_tcgets(o){return{c_iflag:25856,c_oflag:5,c_cflag:191,c_lflag:35387,c_cc:[3,28,127,21,4,0,1,0,17,19,26,0,18,15,23,22,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]}},ioctl_tcsets(o,l,h){return 0},ioctl_tiocgwinsz(o){return[24,80]}},default_tty1_ops:{put_char(o,l){l===null||l===10?(E(Ee(o.output)),o.output=[]):l!=0&&o.output.push(l)},fsync(o){o.output?.length>0&&(E(Ee(o.output)),o.output=[])}}},ae=o=>{be("internal error: mmapAlloc called but `emscripten_builtin_memalign` native symbol not exported")},j={ops_table:null,mount(o){return j.createNode(null,"/",16895,0)},createNode(o,l,h,p){if(C.isBlkdev(h)||C.isFIFO(h))throw new C.ErrnoError(63);j.ops_table||={dir:{node:{getattr:j.node_ops.getattr,setattr:j.node_ops.setattr,lookup:j.node_ops.lookup,mknod:j.node_ops.mknod,rename:j.node_ops.rename,unlink:j.node_ops.unlink,rmdir:j.node_ops.rmdir,readdir:j.node_ops.readdir,symlink:j.node_ops.symlink},stream:{llseek:j.stream_ops.llseek}},file:{node:{getattr:j.node_ops.getattr,setattr:j.node_ops.setattr},stream:{llseek:j.stream_ops.llseek,read:j.stream_ops.read,write:j.stream_ops.write,mmap:j.stream_ops.mmap,msync:j.stream_ops.msync}},link:{node:{getattr:j.node_ops.getattr,setattr:j.node_ops.setattr,readlink:j.node_ops.readlink},stream:{}},chrdev:{node:{getattr:j.node_ops.getattr,setattr:j.node_ops.setattr},stream:C.chrdev_stream_ops}};var v=C.createNode(o,l,h,p);return C.isDir(v.mode)?(v.node_ops=j.ops_table.dir.node,v.stream_ops=j.ops_table.dir.stream,v.contents={}):C.isFile(v.mode)?(v.node_ops=j.ops_table.file.node,v.stream_ops=j.ops_table.file.stream,v.usedBytes=0,v.contents=null):C.isLink(v.mode)?(v.node_ops=j.ops_table.link.node,v.stream_ops=j.ops_table.link.stream):C.isChrdev(v.mode)&&(v.node_ops=j.ops_table.chrdev.node,v.stream_ops=j.ops_table.chrdev.stream),v.atime=v.mtime=v.ctime=Date.now(),o&&(o.contents[l]=v,o.atime=o.mtime=o.ctime=v.atime),v},getFileDataAsTypedArray(o){return o.contents?o.contents.subarray?o.contents.subarray(0,o.usedBytes):new Uint8Array(o.contents):new Uint8Array(0)},expandFileStorage(o,l){var h=o.contents?o.contents.length:0;if(!(h>=l)){var p=1024*1024;l=Math.max(l,h*(h<p?2:1.125)>>>0),h!=0&&(l=Math.max(l,256));var v=o.contents;o.contents=new Uint8Array(l),o.usedBytes>0&&o.contents.set(v.subarray(0,o.usedBytes),0)}},resizeFileStorage(o,l){if(o.usedBytes!=l)if(l==0)o.contents=null,o.usedBytes=0;else{var h=o.contents;o.contents=new Uint8Array(l),h&&o.contents.set(h.subarray(0,Math.min(l,o.usedBytes))),o.usedBytes=l}},node_ops:{getattr(o){var l={};return l.dev=C.isChrdev(o.mode)?o.id:1,l.ino=o.id,l.mode=o.mode,l.nlink=1,l.uid=0,l.gid=0,l.rdev=o.rdev,C.isDir(o.mode)?l.size=4096:C.isFile(o.mode)?l.size=o.usedBytes:C.isLink(o.mode)?l.size=o.link.length:l.size=0,l.atime=new Date(o.atime),l.mtime=new Date(o.mtime),l.ctime=new Date(o.ctime),l.blksize=4096,l.blocks=Math.ceil(l.size/l.blksize),l},setattr(o,l){for(let h of["mode","atime","mtime","ctime"])l[h]!=null&&(o[h]=l[h]);l.size!==void 0&&j.resizeFileStorage(o,l.size)},lookup(o,l){throw new C.ErrnoError(44)},mknod(o,l,h,p){return j.createNode(o,l,h,p)},rename(o,l,h){var p;try{p=C.lookupNode(l,h)}catch{}if(p){if(C.isDir(o.mode))for(var v in p.contents)throw new C.ErrnoError(55);C.hashRemoveNode(p)}delete o.parent.contents[o.name],l.contents[h]=o,o.name=h,l.ctime=l.mtime=o.parent.ctime=o.parent.mtime=Date.now()},unlink(o,l){delete o.contents[l],o.ctime=o.mtime=Date.now()},rmdir(o,l){var h=C.lookupNode(o,l);for(var p in h.contents)throw new C.ErrnoError(55);delete o.contents[l],o.ctime=o.mtime=Date.now()},readdir(o){return[".","..",...Object.keys(o.contents)]},symlink(o,l,h){var p=j.createNode(o,l,41471,0);return p.link=h,p},readlink(o){if(!C.isLink(o.mode))throw new C.ErrnoError(28);return o.link}},stream_ops:{read(o,l,h,p,v){var w=o.node.contents;if(v>=o.node.usedBytes)return 0;var I=Math.min(o.node.usedBytes-v,p);if(b(I>=0),I>8&&w.subarray)l.set(w.subarray(v,v+I),h);else for(var D=0;D<I;D++)l[h+D]=w[v+D];return I},write(o,l,h,p,v,w){if(b(!(l instanceof ArrayBuffer)),l.buffer===Ze.buffer&&(w=!1),!p)return 0;var I=o.node;if(I.mtime=I.ctime=Date.now(),l.subarray&&(!I.contents||I.contents.subarray)){if(w)return b(v===0,"canOwn must imply no weird position inside the file"),I.contents=l.subarray(h,h+p),I.usedBytes=p,p;if(I.usedBytes===0&&v===0)return I.contents=l.slice(h,h+p),I.usedBytes=p,p;if(v+p<=I.usedBytes)return I.contents.set(l.subarray(h,h+p),v),p}if(j.expandFileStorage(I,v+p),I.contents.subarray&&l.subarray)I.contents.set(l.subarray(h,h+p),v);else for(var D=0;D<p;D++)I.contents[v+D]=l[h+D];return I.usedBytes=Math.max(I.usedBytes,v+p),p},llseek(o,l,h){var p=l;if(h===1?p+=o.position:h===2&&C.isFile(o.node.mode)&&(p+=o.node.usedBytes),p<0)throw new C.ErrnoError(28);return p},mmap(o,l,h,p,v){if(!C.isFile(o.node.mode))throw new C.ErrnoError(43);var w,I,D=o.node.contents;if(!(v&2)&&D&&D.buffer===Ze.buffer)I=!1,w=D.byteOffset;else{if(I=!0,w=ae(l),!w)throw new C.ErrnoError(48);D&&((h>0||h+l<D.length)&&(D.subarray?D=D.subarray(h,h+l):D=Array.prototype.slice.call(D,h,h+l)),Ze.set(D,w))}return{ptr:w,allocated:I}},msync(o,l,h,p,v){return j.stream_ops.write(o,l,0,p,h,!1),0}}},We=async o=>{var l=await x(o);return b(l,`Loading data file "${o}" failed (no arrayBuffer).`),new Uint8Array(l)},it=(...o)=>C.createDataFile(...o),Xe=o=>{for(var l=o;;){if(!z[o])return o;o=l+Math.random()}},Je=[],lt=(o,l,h,p)=>{typeof Browser<"u"&&Browser.init();var v=!1;return Je.forEach(w=>{v||w.canHandle(l)&&(w.handle(o,l,h,p),v=!0)}),v},pt=(o,l,h,p,v,w,I,D,H,Q)=>{var se=l?Hi.resolve(zt.join2(o,l)):o,de=Xe(`cp ${se}`);function _e(ve){function Te(ct){Q?.(),D||it(o,l,ct,p,v,H),w?.(),nt(de)}lt(ve,se,Te,()=>{I?.(),nt(de)})||Te(ve)}Fe(de),typeof h=="string"?We(h).then(_e,I):_e(h)},It=o=>{var l={r:0,"r+":2,w:577,"w+":578,a:1089,"a+":1090},h=l[o];if(typeof h>"u")throw new Error(`Unknown file open mode: ${o}`);return h},st=(o,l)=>{var h=0;return o&&(h|=365),l&&(h|=146),h},At=o=>ft(ed(o)),Jt={EPERM:63,ENOENT:44,ESRCH:71,EINTR:27,EIO:29,ENXIO:60,E2BIG:1,ENOEXEC:45,EBADF:8,ECHILD:12,EAGAIN:6,EWOULDBLOCK:6,ENOMEM:48,EACCES:2,EFAULT:21,ENOTBLK:105,EBUSY:10,EEXIST:20,EXDEV:75,ENODEV:43,ENOTDIR:54,EISDIR:31,EINVAL:28,ENFILE:41,EMFILE:33,ENOTTY:59,ETXTBSY:74,EFBIG:22,ENOSPC:51,ESPIPE:70,EROFS:69,EMLINK:34,EPIPE:64,EDOM:18,ERANGE:68,ENOMSG:49,EIDRM:24,ECHRNG:106,EL2NSYNC:156,EL3HLT:107,EL3RST:108,ELNRNG:109,EUNATCH:110,ENOCSI:111,EL2HLT:112,EDEADLK:16,ENOLCK:46,EBADE:113,EBADR:114,EXFULL:115,ENOANO:104,EBADRQC:103,EBADSLT:102,EDEADLOCK:16,EBFONT:101,ENOSTR:100,ENODATA:116,ETIME:117,ENOSR:118,ENONET:119,ENOPKG:120,EREMOTE:121,ENOLINK:47,EADV:122,ESRMNT:123,ECOMM:124,EPROTO:65,EMULTIHOP:36,EDOTDOT:125,EBADMSG:9,ENOTUNIQ:126,EBADFD:127,EREMCHG:128,ELIBACC:129,ELIBBAD:130,ELIBSCN:131,ELIBMAX:132,ELIBEXEC:133,ENOSYS:52,ENOTEMPTY:55,ENAMETOOLONG:37,ELOOP:32,EOPNOTSUPP:138,EPFNOSUPPORT:139,ECONNRESET:15,ENOBUFS:42,EAFNOSUPPORT:5,EPROTOTYPE:67,ENOTSOCK:57,ENOPROTOOPT:50,ESHUTDOWN:140,ECONNREFUSED:14,EADDRINUSE:3,ECONNABORTED:13,ENETUNREACH:40,ENETDOWN:38,ETIMEDOUT:73,EHOSTDOWN:142,EHOSTUNREACH:23,EINPROGRESS:26,EALREADY:7,EDESTADDRREQ:17,EMSGSIZE:35,EPROTONOSUPPORT:66,ESOCKTNOSUPPORT:137,EADDRNOTAVAIL:4,ENETRESET:39,EISCONN:30,ENOTCONN:53,ETOOMANYREFS:141,EUSERS:136,EDQUOT:19,ESTALE:72,ENOTSUP:138,ENOMEDIUM:148,EILSEQ:25,EOVERFLOW:61,ECANCELED:11,ENOTRECOVERABLE:56,EOWNERDEAD:62,ESTRPIPE:135},C={root:null,mounts:[],devices:{},streams:[],nextInode:1,nameTable:null,currentPath:"/",initialized:!1,ignorePermissions:!0,filesystems:null,syncFSRequests:0,readFiles:{},ErrnoError:class extends Error{name="ErrnoError";constructor(o){super(qe?At(o):""),this.errno=o;for(var l in Jt)if(Jt[l]===o){this.code=l;break}}},FSStream:class{shared={};get object(){return this.node}set object(o){this.node=o}get isRead(){return(this.flags&2097155)!==1}get isWrite(){return(this.flags&2097155)!==0}get isAppend(){return this.flags&1024}get flags(){return this.shared.flags}set flags(o){this.shared.flags=o}get position(){return this.shared.position}set position(o){this.shared.position=o}},FSNode:class{node_ops={};stream_ops={};readMode=365;writeMode=146;mounted=null;constructor(o,l,h,p){o||(o=this),this.parent=o,this.mount=o.mount,this.id=C.nextInode++,this.name=l,this.mode=h,this.rdev=p,this.atime=this.mtime=this.ctime=Date.now()}get read(){return(this.mode&this.readMode)===this.readMode}set read(o){o?this.mode|=this.readMode:this.mode&=~this.readMode}get write(){return(this.mode&this.writeMode)===this.writeMode}set write(o){o?this.mode|=this.writeMode:this.mode&=~this.writeMode}get isFolder(){return C.isDir(this.mode)}get isDevice(){return C.isChrdev(this.mode)}},lookupPath(o,l={}){if(!o)throw new C.ErrnoError(44);l.follow_mount??=!0,zt.isAbs(o)||(o=C.cwd()+"/"+o);e:for(var h=0;h<40;h++){for(var p=o.split("/").filter(Q=>!!Q),v=C.root,w="/",I=0;I<p.length;I++){var D=I===p.length-1;if(D&&l.parent)break;if(p[I]!=="."){if(p[I]===".."){if(w=zt.dirname(w),C.isRoot(v)){o=w+"/"+p.slice(I+1).join("/");continue e}else v=v.parent;continue}w=zt.join2(w,p[I]);try{v=C.lookupNode(v,p[I])}catch(Q){if(Q?.errno===44&&D&&l.noent_okay)return{path:w};throw Q}if(C.isMountpoint(v)&&(!D||l.follow_mount)&&(v=v.mounted.root),C.isLink(v.mode)&&(!D||l.follow)){if(!v.node_ops.readlink)throw new C.ErrnoError(52);var H=v.node_ops.readlink(v);zt.isAbs(H)||(H=zt.dirname(w)+"/"+H),o=H+"/"+p.slice(I+1).join("/");continue e}}}return{path:w,node:v}}throw new C.ErrnoError(32)},getPath(o){for(var l;;){if(C.isRoot(o)){var h=o.mount.mountpoint;return l?h[h.length-1]!=="/"?`${h}/${l}`:h+l:h}l=l?`${o.name}/${l}`:o.name,o=o.parent}},hashName(o,l){for(var h=0,p=0;p<l.length;p++)h=(h<<5)-h+l.charCodeAt(p)|0;return(o+h>>>0)%C.nameTable.length},hashAddNode(o){var l=C.hashName(o.parent.id,o.name);o.name_next=C.nameTable[l],C.nameTable[l]=o},hashRemoveNode(o){var l=C.hashName(o.parent.id,o.name);if(C.nameTable[l]===o)C.nameTable[l]=o.name_next;else for(var h=C.nameTable[l];h;){if(h.name_next===o){h.name_next=o.name_next;break}h=h.name_next}},lookupNode(o,l){var h=C.mayLookup(o);if(h)throw new C.ErrnoError(h);for(var p=C.hashName(o.id,l),v=C.nameTable[p];v;v=v.name_next){var w=v.name;if(v.parent.id===o.id&&w===l)return v}return C.lookup(o,l)},createNode(o,l,h,p){b(typeof o=="object");var v=new C.FSNode(o,l,h,p);return C.hashAddNode(v),v},destroyNode(o){C.hashRemoveNode(o)},isRoot(o){return o===o.parent},isMountpoint(o){return!!o.mounted},isFile(o){return(o&61440)===32768},isDir(o){return(o&61440)===16384},isLink(o){return(o&61440)===40960},isChrdev(o){return(o&61440)===8192},isBlkdev(o){return(o&61440)===24576},isFIFO(o){return(o&61440)===4096},isSocket(o){return(o&49152)===49152},flagsToPermissionString(o){var l=["r","w","rw"][o&3];return o&512&&(l+="w"),l},nodePermissions(o,l){return C.ignorePermissions?0:l.includes("r")&&!(o.mode&292)||l.includes("w")&&!(o.mode&146)||l.includes("x")&&!(o.mode&73)?2:0},mayLookup(o){if(!C.isDir(o.mode))return 54;var l=C.nodePermissions(o,"x");return l||(o.node_ops.lookup?0:2)},mayCreate(o,l){if(!C.isDir(o.mode))return 54;try{var h=C.lookupNode(o,l);return 20}catch{}return C.nodePermissions(o,"wx")},mayDelete(o,l,h){var p;try{p=C.lookupNode(o,l)}catch(w){return w.errno}var v=C.nodePermissions(o,"wx");if(v)return v;if(h){if(!C.isDir(p.mode))return 54;if(C.isRoot(p)||C.getPath(p)===C.cwd())return 10}else if(C.isDir(p.mode))return 31;return 0},mayOpen(o,l){return o?C.isLink(o.mode)?32:C.isDir(o.mode)&&(C.flagsToPermissionString(l)!=="r"||l&576)?31:C.nodePermissions(o,C.flagsToPermissionString(l)):44},checkOpExists(o,l){if(!o)throw new C.ErrnoError(l);return o},MAX_OPEN_FDS:4096,nextfd(){for(var o=0;o<=C.MAX_OPEN_FDS;o++)if(!C.streams[o])return o;throw new C.ErrnoError(33)},getStreamChecked(o){var l=C.getStream(o);if(!l)throw new C.ErrnoError(8);return l},getStream:o=>C.streams[o],createStream(o,l=-1){return b(l>=-1),o=Object.assign(new C.FSStream,o),l==-1&&(l=C.nextfd()),o.fd=l,C.streams[l]=o,o},closeStream(o){C.streams[o]=null},dupStream(o,l=-1){var h=C.createStream(o,l);return h.stream_ops?.dup?.(h),h},doSetAttr(o,l,h){var p=o?.stream_ops.setattr,v=p?o:l;p??=l.node_ops.setattr,C.checkOpExists(p,63),p(v,h)},chrdev_stream_ops:{open(o){var l=C.getDevice(o.node.rdev);o.stream_ops=l.stream_ops,o.stream_ops.open?.(o)},llseek(){throw new C.ErrnoError(70)}},major:o=>o>>8,minor:o=>o&255,makedev:(o,l)=>o<<8|l,registerDevice(o,l){C.devices[o]={stream_ops:l}},getDevice:o=>C.devices[o],getMounts(o){for(var l=[],h=[o];h.length;){var p=h.pop();l.push(p),h.push(...p.mounts)}return l},syncfs(o,l){typeof o=="function"&&(l=o,o=!1),C.syncFSRequests++,C.syncFSRequests>1&&E(`warning: ${C.syncFSRequests} FS.syncfs operations in flight at once, probably just doing extra work`);var h=C.getMounts(C.root.mount),p=0;function v(I){return b(C.syncFSRequests>0),C.syncFSRequests--,l(I)}function w(I){if(I)return w.errored?void 0:(w.errored=!0,v(I));++p>=h.length&&v(null)}h.forEach(I=>{if(!I.type.syncfs)return w(null);I.type.syncfs(I,o,w)})},mount(o,l,h){if(typeof o=="string")throw o;var p=h==="/",v=!h,w;if(p&&C.root)throw new C.ErrnoError(10);if(!p&&!v){var I=C.lookupPath(h,{follow_mount:!1});if(h=I.path,w=I.node,C.isMountpoint(w))throw new C.ErrnoError(10);if(!C.isDir(w.mode))throw new C.ErrnoError(54)}var D={type:o,opts:l,mountpoint:h,mounts:[]},H=o.mount(D);return H.mount=D,D.root=H,p?C.root=H:w&&(w.mounted=D,w.mount&&w.mount.mounts.push(D)),H},unmount(o){var l=C.lookupPath(o,{follow_mount:!1});if(!C.isMountpoint(l.node))throw new C.ErrnoError(28);var h=l.node,p=h.mounted,v=C.getMounts(p);Object.keys(C.nameTable).forEach(I=>{for(var D=C.nameTable[I];D;){var H=D.name_next;v.includes(D.mount)&&C.destroyNode(D),D=H}}),h.mounted=null;var w=h.mount.mounts.indexOf(p);b(w!==-1),h.mount.mounts.splice(w,1)},lookup(o,l){return o.node_ops.lookup(o,l)},mknod(o,l,h){var p=C.lookupPath(o,{parent:!0}),v=p.node,w=zt.basename(o);if(!w)throw new C.ErrnoError(28);if(w==="."||w==="..")throw new C.ErrnoError(20);var I=C.mayCreate(v,w);if(I)throw new C.ErrnoError(I);if(!v.node_ops.mknod)throw new C.ErrnoError(63);return v.node_ops.mknod(v,w,l,h)},statfs(o){return C.statfsNode(C.lookupPath(o,{follow:!0}).node)},statfsStream(o){return C.statfsNode(o.node)},statfsNode(o){var l={bsize:4096,frsize:4096,blocks:1e6,bfree:5e5,bavail:5e5,files:C.nextInode,ffree:C.nextInode-1,fsid:42,flags:2,namelen:255};return o.node_ops.statfs&&Object.assign(l,o.node_ops.statfs(o.mount.opts.root)),l},create(o,l=438){return l&=4095,l|=32768,C.mknod(o,l,0)},mkdir(o,l=511){return l&=1023,l|=16384,C.mknod(o,l,0)},mkdirTree(o,l){var h=o.split("/"),p="";for(var v of h)if(v){(p||zt.isAbs(o))&&(p+="/"),p+=v;try{C.mkdir(p,l)}catch(w){if(w.errno!=20)throw w}}},mkdev(o,l,h){return typeof h>"u"&&(h=l,l=438),l|=8192,C.mknod(o,l,h)},symlink(o,l){if(!Hi.resolve(o))throw new C.ErrnoError(44);var h=C.lookupPath(l,{parent:!0}),p=h.node;if(!p)throw new C.ErrnoError(44);var v=zt.basename(l),w=C.mayCreate(p,v);if(w)throw new C.ErrnoError(w);if(!p.node_ops.symlink)throw new C.ErrnoError(63);return p.node_ops.symlink(p,v,o)},rename(o,l){var h=zt.dirname(o),p=zt.dirname(l),v=zt.basename(o),w=zt.basename(l),I,D,H;if(I=C.lookupPath(o,{parent:!0}),D=I.node,I=C.lookupPath(l,{parent:!0}),H=I.node,!D||!H)throw new C.ErrnoError(44);if(D.mount!==H.mount)throw new C.ErrnoError(75);var Q=C.lookupNode(D,v),se=Hi.relative(o,p);if(se.charAt(0)!==".")throw new C.ErrnoError(28);if(se=Hi.relative(l,h),se.charAt(0)!==".")throw new C.ErrnoError(55);var de;try{de=C.lookupNode(H,w)}catch{}if(Q!==de){var _e=C.isDir(Q.mode),ve=C.mayDelete(D,v,_e);if(ve)throw new C.ErrnoError(ve);if(ve=de?C.mayDelete(H,w,_e):C.mayCreate(H,w),ve)throw new C.ErrnoError(ve);if(!D.node_ops.rename)throw new C.ErrnoError(63);if(C.isMountpoint(Q)||de&&C.isMountpoint(de))throw new C.ErrnoError(10);if(H!==D&&(ve=C.nodePermissions(D,"w"),ve))throw new C.ErrnoError(ve);C.hashRemoveNode(Q);try{D.node_ops.rename(Q,H,w),Q.parent=H}catch(Te){throw Te}finally{C.hashAddNode(Q)}}},rmdir(o){var l=C.lookupPath(o,{parent:!0}),h=l.node,p=zt.basename(o),v=C.lookupNode(h,p),w=C.mayDelete(h,p,!0);if(w)throw new C.ErrnoError(w);if(!h.node_ops.rmdir)throw new C.ErrnoError(63);if(C.isMountpoint(v))throw new C.ErrnoError(10);h.node_ops.rmdir(h,p),C.destroyNode(v)},readdir(o){var l=C.lookupPath(o,{follow:!0}),h=l.node,p=C.checkOpExists(h.node_ops.readdir,54);return p(h)},unlink(o){var l=C.lookupPath(o,{parent:!0}),h=l.node;if(!h)throw new C.ErrnoError(44);var p=zt.basename(o),v=C.lookupNode(h,p),w=C.mayDelete(h,p,!1);if(w)throw new C.ErrnoError(w);if(!h.node_ops.unlink)throw new C.ErrnoError(63);if(C.isMountpoint(v))throw new C.ErrnoError(10);h.node_ops.unlink(h,p),C.destroyNode(v)},readlink(o){var l=C.lookupPath(o),h=l.node;if(!h)throw new C.ErrnoError(44);if(!h.node_ops.readlink)throw new C.ErrnoError(28);return h.node_ops.readlink(h)},stat(o,l){var h=C.lookupPath(o,{follow:!l}),p=h.node,v=C.checkOpExists(p.node_ops.getattr,63);return v(p)},fstat(o){var l=C.getStreamChecked(o),h=l.node,p=l.stream_ops.getattr,v=p?l:h;return p??=h.node_ops.getattr,C.checkOpExists(p,63),p(v)},lstat(o){return C.stat(o,!0)},doChmod(o,l,h,p){C.doSetAttr(o,l,{mode:h&4095|l.mode&-4096,ctime:Date.now(),dontFollow:p})},chmod(o,l,h){var p;if(typeof o=="string"){var v=C.lookupPath(o,{follow:!h});p=v.node}else p=o;C.doChmod(null,p,l,h)},lchmod(o,l){C.chmod(o,l,!0)},fchmod(o,l){var h=C.getStreamChecked(o);C.doChmod(h,h.node,l,!1)},doChown(o,l,h){C.doSetAttr(o,l,{timestamp:Date.now(),dontFollow:h})},chown(o,l,h,p){var v;if(typeof o=="string"){var w=C.lookupPath(o,{follow:!p});v=w.node}else v=o;C.doChown(null,v,p)},lchown(o,l,h){C.chown(o,l,h,!0)},fchown(o,l,h){var p=C.getStreamChecked(o);C.doChown(p,p.node,!1)},doTruncate(o,l,h){if(C.isDir(l.mode))throw new C.ErrnoError(31);if(!C.isFile(l.mode))throw new C.ErrnoError(28);var p=C.nodePermissions(l,"w");if(p)throw new C.ErrnoError(p);C.doSetAttr(o,l,{size:h,timestamp:Date.now()})},truncate(o,l){if(l<0)throw new C.ErrnoError(28);var h;if(typeof o=="string"){var p=C.lookupPath(o,{follow:!0});h=p.node}else h=o;C.doTruncate(null,h,l)},ftruncate(o,l){var h=C.getStreamChecked(o);if(l<0||(h.flags&2097155)===0)throw new C.ErrnoError(28);C.doTruncate(h,h.node,l)},utime(o,l,h){var p=C.lookupPath(o,{follow:!0}),v=p.node,w=C.checkOpExists(v.node_ops.setattr,63);w(v,{atime:l,mtime:h})},open(o,l,h=438){if(o==="")throw new C.ErrnoError(44);l=typeof l=="string"?It(l):l,l&64?h=h&4095|32768:h=0;var p,v;if(typeof o=="object")p=o;else{v=o.endsWith("/");var w=C.lookupPath(o,{follow:!(l&131072),noent_okay:!0});p=w.node,o=w.path}var I=!1;if(l&64)if(p){if(l&128)throw new C.ErrnoError(20)}else{if(v)throw new C.ErrnoError(31);p=C.mknod(o,h|511,0),I=!0}if(!p)throw new C.ErrnoError(44);if(C.isChrdev(p.mode)&&(l&=-513),l&65536&&!C.isDir(p.mode))throw new C.ErrnoError(54);if(!I){var D=C.mayOpen(p,l);if(D)throw new C.ErrnoError(D)}l&512&&!I&&C.truncate(p,0),l&=-131713;var H=C.createStream({node:p,path:C.getPath(p),flags:l,seekable:!0,position:0,stream_ops:p.stream_ops,ungotten:[],error:!1});return H.stream_ops.open&&H.stream_ops.open(H),I&&C.chmod(p,h&511),t.logReadFiles&&!(l&1)&&(o in C.readFiles||(C.readFiles[o]=1)),H},close(o){if(C.isClosed(o))throw new C.ErrnoError(8);o.getdents&&(o.getdents=null);try{o.stream_ops.close&&o.stream_ops.close(o)}catch(l){throw l}finally{C.closeStream(o.fd)}o.fd=null},isClosed(o){return o.fd===null},llseek(o,l,h){if(C.isClosed(o))throw new C.ErrnoError(8);if(!o.seekable||!o.stream_ops.llseek)throw new C.ErrnoError(70);if(h!=0&&h!=1&&h!=2)throw new C.ErrnoError(28);return o.position=o.stream_ops.llseek(o,l,h),o.ungotten=[],o.position},read(o,l,h,p,v){if(b(h>=0),p<0||v<0)throw new C.ErrnoError(28);if(C.isClosed(o))throw new C.ErrnoError(8);if((o.flags&2097155)===1)throw new C.ErrnoError(8);if(C.isDir(o.node.mode))throw new C.ErrnoError(31);if(!o.stream_ops.read)throw new C.ErrnoError(28);var w=typeof v<"u";if(!w)v=o.position;else if(!o.seekable)throw new C.ErrnoError(70);var I=o.stream_ops.read(o,l,h,p,v);return w||(o.position+=I),I},write(o,l,h,p,v,w){if(b(h>=0),p<0||v<0)throw new C.ErrnoError(28);if(C.isClosed(o))throw new C.ErrnoError(8);if((o.flags&2097155)===0)throw new C.ErrnoError(8);if(C.isDir(o.node.mode))throw new C.ErrnoError(31);if(!o.stream_ops.write)throw new C.ErrnoError(28);o.seekable&&o.flags&1024&&C.llseek(o,0,2);var I=typeof v<"u";if(!I)v=o.position;else if(!o.seekable)throw new C.ErrnoError(70);var D=o.stream_ops.write(o,l,h,p,v,w);return I||(o.position+=D),D},mmap(o,l,h,p,v){if((p&2)!==0&&(v&2)===0&&(o.flags&2097155)!==2)throw new C.ErrnoError(2);if((o.flags&2097155)===1)throw new C.ErrnoError(2);if(!o.stream_ops.mmap)throw new C.ErrnoError(43);if(!l)throw new C.ErrnoError(28);return o.stream_ops.mmap(o,l,h,p,v)},msync(o,l,h,p,v){return b(h>=0),o.stream_ops.msync?o.stream_ops.msync(o,l,h,p,v):0},ioctl(o,l,h){if(!o.stream_ops.ioctl)throw new C.ErrnoError(59);return o.stream_ops.ioctl(o,l,h)},readFile(o,l={}){if(l.flags=l.flags||0,l.encoding=l.encoding||"binary",l.encoding!=="utf8"&&l.encoding!=="binary")throw new Error(`Invalid encoding type "${l.encoding}"`);var h=C.open(o,l.flags),p=C.stat(o),v=p.size,w=new Uint8Array(v);return C.read(h,w,0,v,0),l.encoding==="utf8"&&(w=Ee(w)),C.close(h),w},writeFile(o,l,h={}){h.flags=h.flags||577;var p=C.open(o,h.flags,h.mode);if(typeof l=="string"&&(l=new Uint8Array(N(l,!0))),ArrayBuffer.isView(l))C.write(p,l,0,l.byteLength,void 0,h.canOwn);else throw new Error("Unsupported data type");C.close(p)},cwd:()=>C.currentPath,chdir(o){var l=C.lookupPath(o,{follow:!0});if(l.node===null)throw new C.ErrnoError(44);if(!C.isDir(l.node.mode))throw new C.ErrnoError(54);var h=C.nodePermissions(l.node,"x");if(h)throw new C.ErrnoError(h);C.currentPath=l.path},createDefaultDirectories(){C.mkdir("/tmp"),C.mkdir("/home"),C.mkdir("/home/web_user")},createDefaultDevices(){C.mkdir("/dev"),C.registerDevice(C.makedev(1,3),{read:()=>0,write:(p,v,w,I,D)=>I,llseek:()=>0}),C.mkdev("/dev/null",C.makedev(1,3)),ce.register(C.makedev(5,0),ce.default_tty_ops),ce.register(C.makedev(6,0),ce.default_tty1_ops),C.mkdev("/dev/tty",C.makedev(5,0)),C.mkdev("/dev/tty1",C.makedev(6,0));var o=new Uint8Array(1024),l=0,h=()=>(l===0&&(Cs(o),l=o.byteLength),o[--l]);C.createDevice("/dev","random",h),C.createDevice("/dev","urandom",h),C.mkdir("/dev/shm"),C.mkdir("/dev/shm/tmp")},createSpecialDirectories(){C.mkdir("/proc");var o=C.mkdir("/proc/self");C.mkdir("/proc/self/fd"),C.mount({mount(){var l=C.createNode(o,"fd",16895,73);return l.stream_ops={llseek:j.stream_ops.llseek},l.node_ops={lookup(h,p){var v=+p,w=C.getStreamChecked(v),I={parent:null,mount:{mountpoint:"fake"},node_ops:{readlink:()=>w.path},id:v+1};return I.parent=I,I},readdir(){return Array.from(C.streams.entries()).filter(([h,p])=>p).map(([h,p])=>h.toString())}},l}},{},"/proc/self/fd")},createStandardStreams(o,l,h){o?C.createDevice("/dev","stdin",o):C.symlink("/dev/tty","/dev/stdin"),l?C.createDevice("/dev","stdout",null,l):C.symlink("/dev/tty","/dev/stdout"),h?C.createDevice("/dev","stderr",null,h):C.symlink("/dev/tty1","/dev/stderr");var p=C.open("/dev/stdin",0),v=C.open("/dev/stdout",1),w=C.open("/dev/stderr",1);b(p.fd===0,`invalid handle for stdin (${p.fd})`),b(v.fd===1,`invalid handle for stdout (${v.fd})`),b(w.fd===2,`invalid handle for stderr (${w.fd})`)},staticInit(){C.nameTable=new Array(4096),C.mount(j,{},"/"),C.createDefaultDirectories(),C.createDefaultDevices(),C.createSpecialDirectories(),C.filesystems={MEMFS:j}},init(o,l,h){b(!C.initialized,"FS.init was previously called. If you want to initialize later with custom parameters, remove any earlier calls (note that one is automatically added to the generated code)"),C.initialized=!0,o??=t.stdin,l??=t.stdout,h??=t.stderr,C.createStandardStreams(o,l,h)},quit(){C.initialized=!1,Nc(0);for(var o of C.streams)o&&C.close(o)},findObject(o,l){var h=C.analyzePath(o,l);return h.exists?h.object:null},analyzePath(o,l){try{var h=C.lookupPath(o,{follow:!l});o=h.path}catch{}var p={isRoot:!1,exists:!1,error:0,name:null,path:null,object:null,parentExists:!1,parentPath:null,parentObject:null};try{var h=C.lookupPath(o,{parent:!0});p.parentExists=!0,p.parentPath=h.path,p.parentObject=h.node,p.name=zt.basename(o),h=C.lookupPath(o,{follow:!l}),p.exists=!0,p.path=h.path,p.object=h.node,p.name=h.node.name,p.isRoot=h.path==="/"}catch(v){p.error=v.errno}return p},createPath(o,l,h,p){o=typeof o=="string"?o:C.getPath(o);for(var v=l.split("/").reverse();v.length;){var w=v.pop();if(w){var I=zt.join2(o,w);try{C.mkdir(I)}catch(D){if(D.errno!=20)throw D}o=I}}return I},createFile(o,l,h,p,v){var w=zt.join2(typeof o=="string"?o:C.getPath(o),l),I=st(p,v);return C.create(w,I)},createDataFile(o,l,h,p,v,w){var I=l;o&&(o=typeof o=="string"?o:C.getPath(o),I=l?zt.join2(o,l):o);var D=st(p,v),H=C.create(I,D);if(h){if(typeof h=="string"){for(var Q=new Array(h.length),se=0,de=h.length;se<de;++se)Q[se]=h.charCodeAt(se);h=Q}C.chmod(H,D|146);var _e=C.open(H,577);C.write(_e,h,0,h.length,0,w),C.close(_e),C.chmod(H,D)}},createDevice(o,l,h,p){var v=zt.join2(typeof o=="string"?o:C.getPath(o),l),w=st(!!h,!!p);C.createDevice.major??=64;var I=C.makedev(C.createDevice.major++,0);return C.registerDevice(I,{open(D){D.seekable=!1},close(D){p?.buffer?.length&&p(10)},read(D,H,Q,se,de){for(var _e=0,ve=0;ve<se;ve++){var Te;try{Te=h()}catch{throw new C.ErrnoError(29)}if(Te===void 0&&_e===0)throw new C.ErrnoError(6);if(Te==null)break;_e++,H[Q+ve]=Te}return _e&&(D.node.atime=Date.now()),_e},write(D,H,Q,se,de){for(var _e=0;_e<se;_e++)try{p(H[Q+_e])}catch{throw new C.ErrnoError(29)}return se&&(D.node.mtime=D.node.ctime=Date.now()),_e}}),C.mkdev(v,w,I)},forceLoadFile(o){if(o.isDevice||o.isFolder||o.link||o.contents)return!0;if(typeof XMLHttpRequest<"u")throw new Error("Lazy loading should have been performed (contents set) in createLazyFile, but it was not. Lazy loading only works in web workers. Use --embed-file or --preload-file in emcc on the main thread.");try{o.contents=R(o.url),o.usedBytes=o.contents.length}catch{throw new C.ErrnoError(29)}},createLazyFile(o,l,h,p,v){class w{lengthKnown=!1;chunks=[];get(ve){if(!(ve>this.length-1||ve<0)){var Te=ve%this.chunkSize,ct=ve/this.chunkSize|0;return this.getter(ct)[Te]}}setDataGetter(ve){this.getter=ve}cacheLength(){var ve=new XMLHttpRequest;if(ve.open("HEAD",h,!1),ve.send(null),!(ve.status>=200&&ve.status<300||ve.status===304))throw new Error("Couldn't load "+h+". Status: "+ve.status);var Te=Number(ve.getResponseHeader("Content-length")),ct,Tt=(ct=ve.getResponseHeader("Accept-Ranges"))&&ct==="bytes",Et=(ct=ve.getResponseHeader("Content-Encoding"))&&ct==="gzip",Vt=1024*1024;Tt||(Vt=Te);var Nt=(rn,mn)=>{if(rn>mn)throw new Error("invalid range ("+rn+", "+mn+") or no bytes requested!");if(mn>Te-1)throw new Error("only "+Te+" bytes available! programmer error!");var Ht=new XMLHttpRequest;if(Ht.open("GET",h,!1),Te!==Vt&&Ht.setRequestHeader("Range","bytes="+rn+"-"+mn),Ht.responseType="arraybuffer",Ht.overrideMimeType&&Ht.overrideMimeType("text/plain; charset=x-user-defined"),Ht.send(null),!(Ht.status>=200&&Ht.status<300||Ht.status===304))throw new Error("Couldn't load "+h+". Status: "+Ht.status);return Ht.response!==void 0?new Uint8Array(Ht.response||[]):N(Ht.responseText||"",!0)},pn=this;pn.setDataGetter(rn=>{var mn=rn*Vt,Ht=(rn+1)*Vt-1;if(Ht=Math.min(Ht,Te-1),typeof pn.chunks[rn]>"u"&&(pn.chunks[rn]=Nt(mn,Ht)),typeof pn.chunks[rn]>"u")throw new Error("doXHR failed!");return pn.chunks[rn]}),(Et||!Te)&&(Vt=Te=1,Te=this.getter(0).length,Vt=Te,P("LazyFiles on gzip forces download of the whole file when length is accessed")),this._length=Te,this._chunkSize=Vt,this.lengthKnown=!0}get length(){return this.lengthKnown||this.cacheLength(),this._length}get chunkSize(){return this.lengthKnown||this.cacheLength(),this._chunkSize}}if(typeof XMLHttpRequest<"u"){if(!r)throw"Cannot do synchronous binary XHRs outside webworkers in modern browsers. Use --embed-file or --preload-file in emcc";var I=new w,D={isDevice:!1,contents:I}}else var D={isDevice:!1,url:h};var H=C.createFile(o,l,D,p,v);D.contents?H.contents=D.contents:D.url&&(H.contents=null,H.url=D.url),Object.defineProperties(H,{usedBytes:{get:function(){return this.contents.length}}});var Q={},se=Object.keys(H.stream_ops);se.forEach(_e=>{var ve=H.stream_ops[_e];Q[_e]=(...Te)=>(C.forceLoadFile(H),ve(...Te))});function de(_e,ve,Te,ct,Tt){var Et=_e.node.contents;if(Tt>=Et.length)return 0;var Vt=Math.min(Et.length-Tt,ct);if(b(Vt>=0),Et.slice)for(var Nt=0;Nt<Vt;Nt++)ve[Te+Nt]=Et[Tt+Nt];else for(var Nt=0;Nt<Vt;Nt++)ve[Te+Nt]=Et.get(Tt+Nt);return Vt}return Q.read=(_e,ve,Te,ct,Tt)=>(C.forceLoadFile(H),de(_e,ve,Te,ct,Tt)),Q.mmap=(_e,ve,Te,ct,Tt)=>{C.forceLoadFile(H);var Et=ae(ve);if(!Et)throw new C.ErrnoError(48);return de(_e,Ze,Et,ve,Te),{ptr:Et,allocated:!0}},H.stream_ops=Q,H},absolutePath(){be("FS.absolutePath has been removed; use PATH_FS.resolve instead")},createFolder(){be("FS.createFolder has been removed; use FS.mkdir instead")},createLink(){be("FS.createLink has been removed; use FS.symlink instead")},joinPath(){be("FS.joinPath has been removed; use PATH.join instead")},mmapAlloc(){be("FS.mmapAlloc has been replaced by the top level function mmapAlloc")},standardizePath(){be("FS.standardizePath has been removed; use PATH.normalize instead")}},dt={DEFAULT_POLLMASK:5,calculateAt(o,l,h){if(zt.isAbs(l))return l;var p;if(o===-100)p=C.cwd();else{var v=dt.getStreamFromFD(o);p=v.path}if(l.length==0){if(!h)throw new C.ErrnoError(44);return p}return p+"/"+l},writeStat(o,l){Se[o>>2]=l.dev,Se[o+4>>2]=l.mode,Oe[o+8>>2]=l.nlink,Se[o+12>>2]=l.uid,Se[o+16>>2]=l.gid,Se[o+20>>2]=l.rdev,De[o+24>>3]=BigInt(l.size),Se[o+32>>2]=4096,Se[o+36>>2]=l.blocks;var h=l.atime.getTime(),p=l.mtime.getTime(),v=l.ctime.getTime();return De[o+40>>3]=BigInt(Math.floor(h/1e3)),Oe[o+48>>2]=h%1e3*1e3*1e3,De[o+56>>3]=BigInt(Math.floor(p/1e3)),Oe[o+64>>2]=p%1e3*1e3*1e3,De[o+72>>3]=BigInt(Math.floor(v/1e3)),Oe[o+80>>2]=v%1e3*1e3*1e3,De[o+88>>3]=BigInt(l.ino),0},writeStatFs(o,l){Se[o+4>>2]=l.bsize,Se[o+40>>2]=l.bsize,Se[o+8>>2]=l.blocks,Se[o+12>>2]=l.bfree,Se[o+16>>2]=l.bavail,Se[o+20>>2]=l.files,Se[o+24>>2]=l.ffree,Se[o+28>>2]=l.fsid,Se[o+44>>2]=l.flags,Se[o+36>>2]=l.namelen},doMsync(o,l,h,p,v){if(!C.isFile(l.node.mode))throw new C.ErrnoError(43);if(p&2)return 0;var w=Le.slice(o,o+h);C.msync(l,w,v,h,p)},getStreamFromFD(o){var l=C.getStreamChecked(o);return l},varargs:void 0,getStr(o){var l=ft(o);return l}};function dn(o,l,h){try{var p=dt.getStreamFromFD(o);if(b(!h),p.fd===l)return-28;if(l<0||l>=C.MAX_OPEN_FDS)return-8;var v=C.getStream(l);return v&&C.close(v),C.dupStream(p,l).fd}catch(w){if(typeof C>"u"||w.name!=="ErrnoError")throw w;return-w.errno}}var Qe=()=>{b(dt.varargs!=null);var o=Se[+dt.varargs>>2];return dt.varargs+=4,o},nn=Qe;function Ut(o,l,h){dt.varargs=h;try{var p=dt.getStreamFromFD(o);switch(l){case 0:{var v=Qe();if(v<0)return-28;for(;C.streams[v];)v++;var w;return w=C.dupStream(p,v),w.fd}case 1:case 2:return 0;case 3:return p.flags;case 4:{var v=Qe();return p.flags|=v,0}case 12:{var v=nn(),I=0;return je[v+I>>1]=2,0}case 13:case 14:return 0}return-28}catch(D){if(typeof C>"u"||D.name!=="ErrnoError")throw D;return-D.errno}}function wi(o,l){try{return dt.writeStat(l,C.fstat(o))}catch(h){if(typeof C>"u"||h.name!=="ErrnoError")throw h;return-h.errno}}function fn(o,l,h){dt.varargs=h;try{var p=dt.getStreamFromFD(o);switch(l){case 21509:return p.tty?0:-59;case 21505:{if(!p.tty)return-59;if(p.tty.ops.ioctl_tcgets){var v=p.tty.ops.ioctl_tcgets(p),w=nn();Se[w>>2]=v.c_iflag||0,Se[w+4>>2]=v.c_oflag||0,Se[w+8>>2]=v.c_cflag||0,Se[w+12>>2]=v.c_lflag||0;for(var I=0;I<32;I++)Ze[w+I+17]=v.c_cc[I]||0;return 0}return 0}case 21510:case 21511:case 21512:return p.tty?0:-59;case 21506:case 21507:case 21508:{if(!p.tty)return-59;if(p.tty.ops.ioctl_tcsets){for(var w=nn(),D=Se[w>>2],H=Se[w+4>>2],Q=Se[w+8>>2],se=Se[w+12>>2],de=[],I=0;I<32;I++)de.push(Ze[w+I+17]);return p.tty.ops.ioctl_tcsets(p.tty,l,{c_iflag:D,c_oflag:H,c_cflag:Q,c_lflag:se,c_cc:de})}return 0}case 21519:{if(!p.tty)return-59;var w=nn();return Se[w>>2]=0,0}case 21520:return p.tty?-28:-59;case 21531:{var w=nn();return C.ioctl(p,l,w)}case 21523:{if(!p.tty)return-59;if(p.tty.ops.ioctl_tiocgwinsz){var _e=p.tty.ops.ioctl_tiocgwinsz(p.tty),w=nn();je[w>>1]=_e[0],je[w+2>>1]=_e[1]}return 0}case 21524:return p.tty?0:-59;case 21515:return p.tty?0:-59;default:return-28}}catch(ve){if(typeof C>"u"||ve.name!=="ErrnoError")throw ve;return-ve.errno}}function Lr(o,l){try{return o=dt.getStr(o),dt.writeStat(l,C.lstat(o))}catch(h){if(typeof C>"u"||h.name!=="ErrnoError")throw h;return-h.errno}}function ni(o,l,h,p){try{l=dt.getStr(l);var v=p&256,w=p&4096;return p=p&-6401,b(!p,`unknown flags in __syscall_newfstatat: ${p}`),l=dt.calculateAt(o,l,w),dt.writeStat(h,v?C.lstat(l):C.stat(l))}catch(I){if(typeof C>"u"||I.name!=="ErrnoError")throw I;return-I.errno}}function Ei(o,l,h,p){dt.varargs=p;try{l=dt.getStr(l),l=dt.calculateAt(o,l);var v=p?Qe():0;return C.open(l,h,v).fd}catch(w){if(typeof C>"u"||w.name!=="ErrnoError")throw w;return-w.errno}}function Ft(o,l){try{return o=dt.getStr(o),dt.writeStat(l,C.stat(o))}catch(h){if(typeof C>"u"||h.name!=="ErrnoError")throw h;return-h.errno}}var sn=()=>be("native code called abort()"),kt=o=>{for(var l="";;){var h=Le[o++];if(!h)return l;l+=String.fromCharCode(h)}},Ot={},Wt={},Sn={},Vi=class extends Error{constructor(l){super(l),this.name="BindingError"}},Lt=o=>{throw new Vi(o)};function Xp(o,l,h={}){var p=l.name;if(o||Lt(`type "${p}" must have a positive integer typeid pointer`),Wt.hasOwnProperty(o)){if(h.ignoreDuplicateRegistrations)return;Lt(`Cannot register type '${p}' twice`)}if(Wt[o]=l,delete Sn[o],Ot.hasOwnProperty(o)){var v=Ot[o];delete Ot[o],v.forEach(w=>w())}}function kn(o,l,h={}){if(l.argPackAdvance===void 0)throw new TypeError("registerType registeredInstance requires argPackAdvance");return Xp(o,l,h)}var Eh=(o,l,h)=>{switch(l){case 1:return h?p=>Ze[p]:p=>Le[p];case 2:return h?p=>je[p>>1]:p=>Pt[p>>1];case 4:return h?p=>Se[p>>2]:p=>Oe[p>>2];case 8:return h?p=>De[p>>3]:p=>Ne[p>>3];default:throw new TypeError(`invalid integer width (${l}): ${o}`)}},ar=o=>{if(o===null)return"null";var l=typeof o;return l==="object"||l==="array"||l==="function"?o.toString():""+o},Th=(o,l,h,p)=>{if(l<h||l>p)throw new TypeError(`Passing a number "${ar(l)}" from JS side to C/C++ side to an argument of type "${o}", which is outside the valid range [${h}, ${p}]!`)},$p=(o,l,h,p,v)=>{l=kt(l);let w=p===0n,I=D=>D;if(w){let D=h*8;I=H=>BigInt.asUintN(D,H),v=I(v)}kn(o,{name:l,fromWireType:I,toWireType:(D,H)=>{if(typeof H=="number")H=BigInt(H);else if(typeof H!="bigint")throw new TypeError(`Cannot convert "${ar(H)}" to ${this.name}`);return Th(l,H,p,v),H},argPackAdvance:ii,readValueFromPointer:Eh(l,h,!w),destructorFunction:null})},ii=8,qp=(o,l,h,p)=>{l=kt(l),kn(o,{name:l,fromWireType:function(v){return!!v},toWireType:function(v,w){return w?h:p},argPackAdvance:ii,readValueFromPointer:function(v){return this.fromWireType(Le[v])},destructorFunction:null})},Yp=o=>({count:o.count,deleteScheduled:o.deleteScheduled,preservePointerOnDelete:o.preservePointerOnDelete,ptr:o.ptr,ptrType:o.ptrType,smartPtr:o.smartPtr,smartPtrType:o.smartPtrType}),wc=o=>{function l(h){return h.$$.ptrType.registeredClass.name}Lt(l(o)+" instance already deleted")},Ec=!1,Ah=o=>{},Zp=o=>{o.smartPtr?o.smartPtrType.rawDestructor(o.smartPtr):o.ptrType.registeredClass.rawDestructor(o.ptr)},Rh=o=>{o.count.value-=1;var l=o.count.value===0;l&&Zp(o)},Ch=(o,l,h)=>{if(l===h)return o;if(h.baseClass===void 0)return null;var p=Ch(o,l,h.baseClass);return p===null?null:h.downcast(p)},Ph={},Jp={},Kp=(o,l)=>{for(l===void 0&&Lt("ptr should not be undefined");o.baseClass;)l=o.upcast(l),o=o.baseClass;return l},jp=(o,l)=>(l=Kp(o,l),Jp[l]),Qp=class extends Error{constructor(l){super(l),this.name="InternalError"}},Jo=o=>{throw new Qp(o)},Ko=(o,l)=>{(!l.ptrType||!l.ptr)&&Jo("makeClassHandle requires ptr and ptrType");var h=!!l.smartPtrType,p=!!l.smartPtr;return h!==p&&Jo("Both smartPtrType and smartPtr must be specified"),l.count={value:1},Ls(Object.create(o,{$$:{value:l,writable:!0}}))};function Ih(o){var l=this.getPointee(o);if(!l)return this.destructor(o),null;var h=jp(this.registeredClass,l);if(h!==void 0){if(h.$$.count.value===0)return h.$$.ptr=l,h.$$.smartPtr=o,h.clone();var p=h.clone();return this.destructor(o),p}function v(){return this.isSmartPointer?Ko(this.registeredClass.instancePrototype,{ptrType:this.pointeeType,ptr:l,smartPtrType:this,smartPtr:o}):Ko(this.registeredClass.instancePrototype,{ptrType:this,ptr:o})}var w=this.registeredClass.getActualType(l),I=Ph[w];if(!I)return v.call(this);var D;this.isConst?D=I.constPointerType:D=I.pointerType;var H=Ch(l,this.registeredClass,D.registeredClass);return H===null?v.call(this):this.isSmartPointer?Ko(D.registeredClass.instancePrototype,{ptrType:D,ptr:H,smartPtrType:this,smartPtr:o}):Ko(D.registeredClass.instancePrototype,{ptrType:D,ptr:H})}var Ls=o=>typeof FinalizationRegistry>"u"?(Ls=l=>l,o):(Ec=new FinalizationRegistry(l=>{console.warn(l.leakWarning),Rh(l.$$)}),Ls=l=>{var h=l.$$,p=!!h.smartPtr;if(p){var v={$$:h},w=h.ptrType.registeredClass,I=new Error(`Embind found a leaked C++ instance ${w.name} <${we(h.ptr)}>.
We'll free it automatically in this case, but this functionality is not reliable across various environments.
Make sure to invoke .delete() manually once you're done with the instance instead.
Originally allocated`);"captureStackTrace"in Error&&Error.captureStackTrace(I,Ih),v.leakWarning=I.stack.replace(/^Error: /,""),Ec.register(l,v,l)}return l},Ah=l=>Ec.unregister(l),Ls(o)),jo=[],em=()=>{for(;jo.length;){var o=jo.pop();o.$$.deleteScheduled=!1,o.delete()}},Lh,tm=()=>{let o=Qo.prototype;Object.assign(o,{isAliasOf(h){if(!(this instanceof Qo)||!(h instanceof Qo))return!1;var p=this.$$.ptrType.registeredClass,v=this.$$.ptr;h.$$=h.$$;for(var w=h.$$.ptrType.registeredClass,I=h.$$.ptr;p.baseClass;)v=p.upcast(v),p=p.baseClass;for(;w.baseClass;)I=w.upcast(I),w=w.baseClass;return p===w&&v===I},clone(){if(this.$$.ptr||wc(this),this.$$.preservePointerOnDelete)return this.$$.count.value+=1,this;var h=Ls(Object.create(Object.getPrototypeOf(this),{$$:{value:Yp(this.$$)}}));return h.$$.count.value+=1,h.$$.deleteScheduled=!1,h},delete(){this.$$.ptr||wc(this),this.$$.deleteScheduled&&!this.$$.preservePointerOnDelete&&Lt("Object already scheduled for deletion"),Ah(this),Rh(this.$$),this.$$.preservePointerOnDelete||(this.$$.smartPtr=void 0,this.$$.ptr=void 0)},isDeleted(){return!this.$$.ptr},deleteLater(){return this.$$.ptr||wc(this),this.$$.deleteScheduled&&!this.$$.preservePointerOnDelete&&Lt("Object already scheduled for deletion"),jo.push(this),jo.length===1&&Lh&&Lh(em),this.$$.deleteScheduled=!0,this}});let l=Symbol.dispose;l&&(o[l]=o.delete)};function Qo(){}var ea=(o,l)=>Object.defineProperty(l,"name",{value:o}),Tc=(o,l,h)=>{if(o[l].overloadTable===void 0){var p=o[l];o[l]=function(...v){return o[l].overloadTable.hasOwnProperty(v.length)||Lt(`Function '${h}' called with an invalid number of arguments (${v.length}) - expects one of (${o[l].overloadTable})!`),o[l].overloadTable[v.length].apply(this,v)},o[l].overloadTable=[],o[l].overloadTable[p.argCount]=p}},Ac=(o,l,h)=>{t.hasOwnProperty(o)?((h===void 0||t[o].overloadTable!==void 0&&t[o].overloadTable[h]!==void 0)&&Lt(`Cannot register public name '${o}' twice`),Tc(t,o,o),t[o].overloadTable.hasOwnProperty(h)&&Lt(`Cannot register multiple overloads of a function with the same number of arguments (${h})!`),t[o].overloadTable[h]=l):(t[o]=l,t[o].argCount=h)},nm=48,im=57,rm=o=>{b(typeof o=="string"),o=o.replace(/[^a-zA-Z0-9_]/g,"$");var l=o.charCodeAt(0);return l>=nm&&l<=im?`_${o}`:o};function sm(o,l,h,p,v,w,I,D){this.name=o,this.constructor=l,this.instancePrototype=h,this.rawDestructor=p,this.baseClass=v,this.getActualType=w,this.upcast=I,this.downcast=D,this.pureVirtualFunctions=[]}var ta=(o,l,h)=>{for(;l!==h;)l.upcast||Lt(`Expected null or instance of ${h.name}, got an instance of ${l.name}`),o=l.upcast(o),l=l.baseClass;return o};function om(o,l){if(l===null)return this.isReference&&Lt(`null is not a valid ${this.name}`),0;l.$$||Lt(`Cannot pass "${ar(l)}" as a ${this.name}`),l.$$.ptr||Lt(`Cannot pass deleted object as a pointer of type ${this.name}`);var h=l.$$.ptrType.registeredClass,p=ta(l.$$.ptr,h,this.registeredClass);return p}function am(o,l){var h;if(l===null)return this.isReference&&Lt(`null is not a valid ${this.name}`),this.isSmartPointer?(h=this.rawConstructor(),o!==null&&o.push(this.rawDestructor,h),h):0;(!l||!l.$$)&&Lt(`Cannot pass "${ar(l)}" as a ${this.name}`),l.$$.ptr||Lt(`Cannot pass deleted object as a pointer of type ${this.name}`),!this.isConst&&l.$$.ptrType.isConst&&Lt(`Cannot convert argument of type ${l.$$.smartPtrType?l.$$.smartPtrType.name:l.$$.ptrType.name} to parameter type ${this.name}`);var p=l.$$.ptrType.registeredClass;if(h=ta(l.$$.ptr,p,this.registeredClass),this.isSmartPointer)switch(l.$$.smartPtr===void 0&&Lt("Passing raw pointer to smart pointer is illegal"),this.sharingPolicy){case 0:l.$$.smartPtrType===this?h=l.$$.smartPtr:Lt(`Cannot convert argument of type ${l.$$.smartPtrType?l.$$.smartPtrType.name:l.$$.ptrType.name} to parameter type ${this.name}`);break;case 1:h=l.$$.smartPtr;break;case 2:if(l.$$.smartPtrType===this)h=l.$$.smartPtr;else{var v=l.clone();h=this.rawShare(h,on.toHandle(()=>v.delete())),o!==null&&o.push(this.rawDestructor,h)}break;default:Lt("Unsupporting sharing policy")}return h}function lm(o,l){if(l===null)return this.isReference&&Lt(`null is not a valid ${this.name}`),0;l.$$||Lt(`Cannot pass "${ar(l)}" as a ${this.name}`),l.$$.ptr||Lt(`Cannot pass deleted object as a pointer of type ${this.name}`),l.$$.ptrType.isConst&&Lt(`Cannot convert argument of type ${l.$$.ptrType.name} to parameter type ${this.name}`);var h=l.$$.ptrType.registeredClass,p=ta(l.$$.ptr,h,this.registeredClass);return p}function na(o){return this.fromWireType(Oe[o>>2])}var cm=()=>{Object.assign(ia.prototype,{getPointee(o){return this.rawGetPointee&&(o=this.rawGetPointee(o)),o},destructor(o){this.rawDestructor?.(o)},argPackAdvance:ii,readValueFromPointer:na,fromWireType:Ih})};function ia(o,l,h,p,v,w,I,D,H,Q,se){this.name=o,this.registeredClass=l,this.isReference=h,this.isConst=p,this.isSmartPointer=v,this.pointeeType=w,this.sharingPolicy=I,this.rawGetPointee=D,this.rawConstructor=H,this.rawShare=Q,this.rawDestructor=se,!v&&l.baseClass===void 0?p?(this.toWireType=om,this.destructorFunction=null):(this.toWireType=lm,this.destructorFunction=null):this.toWireType=am}var Dh=(o,l,h)=>{t.hasOwnProperty(o)||Jo("Replacing nonexistent public symbol"),t[o].overloadTable!==void 0&&h!==void 0?t[o].overloadTable[h]=l:(t[o]=l,t[o].argCount=h)},Fh=[],ra,Ie=o=>{var l=Fh[o];return l||(Fh[o]=l=ra.get(o)),b(ra.get(o)==l,"JavaScript-side Wasm function table mirror is out of date!"),l},ri=(o,l,h=!1)=>{b(!h,"Async bindings are only supported with JSPI."),o=kt(o);function p(){var w=Ie(l);return w}var v=p();return typeof v!="function"&&Lt(`unknown function pointer with signature ${o}: ${l}`),v};class um extends Error{}var Nh=o=>{var l=Qh(o),h=kt(l);return Wn(l),h},lr=(o,l)=>{var h=[],p={};function v(w){if(!p[w]&&!Wt[w]){if(Sn[w]){Sn[w].forEach(v);return}h.push(w),p[w]=!0}}throw l.forEach(v),new um(`${o}: `+h.map(Nh).join([", "]))},Vn=(o,l,h)=>{o.forEach(D=>Sn[D]=l);function p(D){var H=h(D);H.length!==o.length&&Jo("Mismatched type converter count");for(var Q=0;Q<o.length;++Q)kn(o[Q],H[Q])}var v=new Array(l.length),w=[],I=0;l.forEach((D,H)=>{Wt.hasOwnProperty(D)?v[H]=Wt[D]:(w.push(D),Ot.hasOwnProperty(D)||(Ot[D]=[]),Ot[D].push(()=>{v[H]=Wt[D],++I,I===w.length&&p(v)}))}),w.length===0&&p(v)},hm=(o,l,h,p,v,w,I,D,H,Q,se,de,_e)=>{se=kt(se),w=ri(v,w),D&&=ri(I,D),Q&&=ri(H,Q),_e=ri(de,_e);var ve=rm(se);Ac(ve,function(){lr(`Cannot construct ${se} due to unbound types`,[p])}),Vn([o,l,h],p?[p]:[],Te=>{Te=Te[0];var ct,Tt;p?(ct=Te.registeredClass,Tt=ct.instancePrototype):Tt=Qo.prototype;var Et=ea(se,function(...Ht){if(Object.getPrototypeOf(this)!==Vt)throw new Vi(`Use 'new' to construct ${se}`);if(Nt.constructor_body===void 0)throw new Vi(`${se} has no accessible constructor`);var oi=Nt.constructor_body[Ht.length];if(oi===void 0)throw new Vi(`Tried to invoke ctor of ${se} with invalid number of parameters (${Ht.length}) - expected (${Object.keys(Nt.constructor_body).toString()}) parameters instead!`);return oi.apply(this,Ht)}),Vt=Object.create(Tt,{constructor:{value:Et}});Et.prototype=Vt;var Nt=new sm(se,Et,Vt,_e,ct,w,D,Q);Nt.baseClass&&(Nt.baseClass.__derivedClasses??=[],Nt.baseClass.__derivedClasses.push(Nt));var pn=new ia(se,Nt,!0,!1,!1),rn=new ia(se+"*",Nt,!1,!1,!1),mn=new ia(se+" const*",Nt,!1,!0,!1);return Ph[o]={pointerType:rn,constPointerType:mn},Dh(ve,Et),[pn,rn,mn]})},Rc=o=>{for(;o.length;){var l=o.pop(),h=o.pop();h(l)}};function Uh(o){for(var l=1;l<o.length;++l)if(o[l]!==null&&o[l].destructorFunction===void 0)return!0;return!1}function dm(o,l,h,p,v){if(o<l||o>h){var w=l==h?l:`${l} to ${h}`;v(`function ${p} called with ${o} arguments, expected ${w}`)}}function fm(o,l,h,p){var v=Uh(o),w=o.length-2,I=[],D=["fn"];l&&D.push("thisWired");for(var H=0;H<w;++H)I.push(`arg${H}`),D.push(`arg${H}Wired`);I=I.join(","),D=D.join(",");var Q=`return function (${I}) {
`;Q+=`checkArgCount(arguments.length, minArgs, maxArgs, humanName, throwBindingError);
`,v&&(Q+=`var destructors = [];
`);var se=v?"destructors":"null",de=["humanName","throwBindingError","invoker","fn","runDestructors","retType","classParam"];l&&(Q+=`var thisWired = classParam['toWireType'](${se}, this);
`);for(var H=0;H<w;++H)Q+=`var arg${H}Wired = argType${H}['toWireType'](${se}, arg${H});
`,de.push(`argType${H}`);if(Q+=(h||p?"var rv = ":"")+`invoker(${D});
`,v)Q+=`runDestructors(destructors);
`;else for(var H=l?1:2;H<o.length;++H){var _e=H===1?"thisWired":"arg"+(H-2)+"Wired";o[H].destructorFunction!==null&&(Q+=`${_e}_dtor(${_e});
`,de.push(`${_e}_dtor`))}return h&&(Q+=`var ret = retType['fromWireType'](rv);
return ret;
`),Q+=`}
`,de.push("checkArgCount","minArgs","maxArgs"),Q=`if (arguments.length !== ${de.length}){ throw new Error(humanName + "Expected ${de.length} closure arguments " + arguments.length + " given."); }
${Q}`,[de,Q]}function pm(o){for(var l=o.length-2,h=o.length-1;h>=2&&o[h].optional;--h)l--;return l}function sa(o,l,h,p,v,w){var I=l.length;I<2&&Lt("argTypes array size mismatch! Must at least get return value and 'this' types!"),b(!w,"Async bindings are only supported with JSPI.");for(var D=l[1]!==null&&h!==null,H=Uh(l),Q=l[0].name!=="void",se=I-2,de=pm(l),_e=[o,Lt,p,v,Rc,l[0],l[1]],ve=0;ve<I-2;++ve)_e.push(l[ve+2]);if(!H)for(var ve=D?1:2;ve<l.length;++ve)l[ve].destructorFunction!==null&&_e.push(l[ve].destructorFunction);_e.push(dm,de,se);let[Te,ct]=fm(l,D,Q,w);var Tt=new Function(...Te,ct)(..._e);return ea(o,Tt)}var oa=(o,l)=>{for(var h=[],p=0;p<o;p++)h.push(Oe[l+p*4>>2]);return h},Cc=o=>{o=o.trim();let l=o.indexOf("(");return l===-1?o:(b(o.endsWith(")"),"Parentheses for argument names should match."),o.slice(0,l))},mm=(o,l,h,p,v,w,I,D,H)=>{var Q=oa(h,p);l=kt(l),l=Cc(l),w=ri(v,w,D),Vn([],[o],se=>{se=se[0];var de=`${se.name}.${l}`;function _e(){lr(`Cannot call ${de} due to unbound types`,Q)}l.startsWith("@@")&&(l=Symbol[l.substring(2)]);var ve=se.registeredClass.constructor;return ve[l]===void 0?(_e.argCount=h-1,ve[l]=_e):(Tc(ve,l,de),ve[l].overloadTable[h-1]=_e),Vn([],Q,Te=>{var ct=[Te[0],null].concat(Te.slice(1)),Tt=sa(de,ct,null,w,I,D);if(ve[l].overloadTable===void 0?(Tt.argCount=h-1,ve[l]=Tt):ve[l].overloadTable[h-1]=Tt,se.registeredClass.__derivedClasses)for(let Et of se.registeredClass.__derivedClasses)Et.constructor.hasOwnProperty(l)||(Et.constructor[l]=Tt);return[]}),[]})},gm=(o,l,h,p,v,w)=>{b(l>0);var I=oa(l,h);v=ri(p,v),Vn([],[o],D=>{D=D[0];var H=`constructor ${D.name}`;if(D.registeredClass.constructor_body===void 0&&(D.registeredClass.constructor_body=[]),D.registeredClass.constructor_body[l-1]!==void 0)throw new Vi(`Cannot register multiple constructors with identical number of parameters (${l-1}) for class '${D.name}'! Overload resolution is currently only performed using the parameter count, not actual type info!`);return D.registeredClass.constructor_body[l-1]=()=>{lr(`Cannot construct ${D.name} due to unbound types`,I)},Vn([],I,Q=>(Q.splice(1,0,null),D.registeredClass.constructor_body[l-1]=sa(H,Q,null,v,w),[])),[]})},_m=(o,l,h,p,v,w,I,D,H,Q)=>{var se=oa(h,p);l=kt(l),l=Cc(l),w=ri(v,w,H),Vn([],[o],de=>{de=de[0];var _e=`${de.name}.${l}`;l.startsWith("@@")&&(l=Symbol[l.substring(2)]),D&&de.registeredClass.pureVirtualFunctions.push(l);function ve(){lr(`Cannot call ${_e} due to unbound types`,se)}var Te=de.registeredClass.instancePrototype,ct=Te[l];return ct===void 0||ct.overloadTable===void 0&&ct.className!==de.name&&ct.argCount===h-2?(ve.argCount=h-2,ve.className=de.name,Te[l]=ve):(Tc(Te,l,_e),Te[l].overloadTable[h-2]=ve),Vn([],se,Tt=>{var Et=sa(_e,Tt,de,w,I,H);return Te[l].overloadTable===void 0?(Et.argCount=h-2,Te[l]=Et):Te[l].overloadTable[h-2]=Et,[]}),[]})},Oh=(o,l,h)=>(o instanceof Object||Lt(`${h} with invalid "this": ${o}`),o instanceof l.registeredClass.constructor||Lt(`${h} incompatible with "this" of type ${o.constructor.name}`),o.$$.ptr||Lt(`cannot call emscripten binding method ${h} on deleted object`),ta(o.$$.ptr,o.$$.ptrType.registeredClass,l.registeredClass)),vm=(o,l,h,p,v,w,I,D,H,Q)=>{l=kt(l),v=ri(p,v),Vn([],[o],se=>{se=se[0];var de=`${se.name}.${l}`,_e={get(){lr(`Cannot access ${de} due to unbound types`,[h,I])},enumerable:!0,configurable:!0};return H?_e.set=()=>lr(`Cannot access ${de} due to unbound types`,[h,I]):_e.set=ve=>Lt(de+" is a read-only property"),Object.defineProperty(se.registeredClass.instancePrototype,l,_e),Vn([],H?[h,I]:[h],ve=>{var Te=ve[0],ct={get(){var Et=Oh(this,se,de+" getter");return Te.fromWireType(v(w,Et))},enumerable:!0};if(H){H=ri(D,H);var Tt=ve[1];ct.set=function(Et){var Vt=Oh(this,se,de+" setter"),Nt=[];H(Q,Vt,Tt.toWireType(Nt,Et)),Rc(Nt)}}return Object.defineProperty(se.registeredClass.instancePrototype,l,ct),[]}),[]})},xm=(o,l,h)=>{o=kt(o),Vn([],[l],p=>(p=p[0],t[o]=p.fromWireType(h),[]))},Bh=[],si=[0,1,,1,null,1,!0,1,!1,1],Pc=o=>{o>9&&--si[o+1]===0&&(b(si[o]!==void 0,"Decref for unallocated handle."),si[o]=void 0,Bh.push(o))},on={toValue:o=>(o||Lt(`Cannot use deleted val. handle = ${o}`),b(o===2||si[o]!==void 0&&o%2===0,`invalid handle: ${o}`),si[o]),toHandle:o=>{switch(o){case void 0:return 2;case null:return 4;case!0:return 6;case!1:return 8;default:{let l=Bh.pop()||si.length;return si[l]=o,si[l+1]=1,l}}}},kh={name:"emscripten::val",fromWireType:o=>{var l=on.toValue(o);return Pc(o),l},toWireType:(o,l)=>on.toHandle(l),argPackAdvance:ii,readValueFromPointer:na,destructorFunction:null},zh=o=>kn(o,kh),ym=(o,l,h)=>{switch(l){case 1:return h?function(p){return this.fromWireType(Ze[p])}:function(p){return this.fromWireType(Le[p])};case 2:return h?function(p){return this.fromWireType(je[p>>1])}:function(p){return this.fromWireType(Pt[p>>1])};case 4:return h?function(p){return this.fromWireType(Se[p>>2])}:function(p){return this.fromWireType(Oe[p>>2])};default:throw new TypeError(`invalid integer width (${l}): ${o}`)}},Mm=(o,l,h,p)=>{l=kt(l);function v(){}v.values={},kn(o,{name:l,constructor:v,fromWireType:function(w){return this.constructor.values[w]},toWireType:(w,I)=>I.value,argPackAdvance:ii,readValueFromPointer:ym(l,h,p),destructorFunction:null}),Ac(l,v)},Ds=(o,l)=>{var h=Wt[o];return h===void 0&&Lt(`${l} has unknown type ${Nh(o)}`),h},Sm=(o,l,h)=>{var p=Ds(o,"enum");l=kt(l);var v=p.constructor,w=Object.create(p.constructor.prototype,{value:{value:h},constructor:{value:ea(`${p.name}_${l}`,function(){})}});v.values[h]=w,v[l]=w},bm=(o,l)=>{switch(l){case 4:return function(h){return this.fromWireType(yt[h>>2])};case 8:return function(h){return this.fromWireType(ye[h>>3])};default:throw new TypeError(`invalid float width (${l}): ${o}`)}},wm=(o,l,h)=>{l=kt(l),kn(o,{name:l,fromWireType:p=>p,toWireType:(p,v)=>{if(typeof v!="number"&&typeof v!="boolean")throw new TypeError(`Cannot convert ${ar(v)} to ${this.name}`);return v},argPackAdvance:ii,readValueFromPointer:bm(l,h),destructorFunction:null})},Em=(o,l,h,p,v,w,I,D)=>{var H=oa(l,h);o=kt(o),o=Cc(o),v=ri(p,v,I),Ac(o,function(){lr(`Cannot call ${o} due to unbound types`,H)},l-1),Vn([],H,Q=>{var se=[Q[0],null].concat(Q.slice(1));return Dh(o,sa(o,se,null,v,w,I),l-1),[]})},Tm=(o,l,h,p,v)=>{l=kt(l);let w=p===0,I=H=>H;if(w){var D=32-8*h;I=H=>H<<D>>>D,v=I(v)}kn(o,{name:l,fromWireType:I,toWireType:(H,Q)=>{if(typeof Q!="number"&&typeof Q!="boolean")throw new TypeError(`Cannot convert "${ar(Q)}" to ${l}`);return Th(l,Q,p,v),Q},argPackAdvance:ii,readValueFromPointer:Eh(l,h,p!==0),destructorFunction:null})},Am=(o,l,h)=>{var p=[Int8Array,Uint8Array,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array,BigInt64Array,BigUint64Array],v=p[l];function w(I){var D=Oe[I>>2],H=Oe[I+4>>2];return new v(Ze.buffer,H,D)}h=kt(h),kn(o,{name:h,fromWireType:w,argPackAdvance:ii,readValueFromPointer:w},{ignoreDuplicateRegistrations:!0})},Rm=Object.assign({optional:!0},kh),Cm=(o,l)=>{kn(o,Rm)},cr=(o,l,h)=>(b(typeof h=="number","stringToUTF8(str, outPtr, maxBytesToWrite) is missing the third parameter that specifies the length of the output buffer!"),Is(o,Le,l,h)),Pm=(o,l)=>{l=kt(l);var h=!0;kn(o,{name:l,fromWireType(p){var v=Oe[p>>2],w=p+4,I;if(h)for(var D=w,H=0;H<=v;++H){var Q=w+H;if(H==v||Le[Q]==0){var se=Q-D,de=ft(D,se);I===void 0?I=de:(I+="\0",I+=de),D=Q+1}}else{for(var _e=new Array(v),H=0;H<v;++H)_e[H]=String.fromCharCode(Le[w+H]);I=_e.join("")}return Wn(p),I},toWireType(p,v){v instanceof ArrayBuffer&&(v=new Uint8Array(v));var w,I=typeof v=="string";I||ArrayBuffer.isView(v)&&v.BYTES_PER_ELEMENT==1||Lt("Cannot pass non-string to std::string"),h&&I?w=Gi(v):w=v.length;var D=Fc(4+w+1),H=D+4;if(Oe[D>>2]=w,I)if(h)cr(v,H,w+1);else for(var Q=0;Q<w;++Q){var se=v.charCodeAt(Q);se>255&&(Wn(D),Lt("String has UTF-16 code units that do not fit in 8 bits")),Le[H+Q]=se}else Le.set(v,H);return p!==null&&p.push(Wn,D),D},argPackAdvance:ii,readValueFromPointer:na,destructorFunction(p){Wn(p)}})},Hh=typeof TextDecoder<"u"?new TextDecoder("utf-16le"):void 0,Im=(o,l)=>{b(o%2==0,"Pointer passed to UTF16ToString must be aligned to two bytes!");for(var h=o>>1,p=h+l/2,v=h;!(v>=p)&&Pt[v];)++v;if(v-h>16&&Hh)return Hh.decode(Pt.subarray(h,v));for(var w="",I=h;!(I>=p);++I){var D=Pt[I];if(D==0)break;w+=String.fromCharCode(D)}return w},Lm=(o,l,h)=>{if(b(l%2==0,"Pointer passed to stringToUTF16 must be aligned to two bytes!"),b(typeof h=="number","stringToUTF16(str, outPtr, maxBytesToWrite) is missing the third parameter that specifies the length of the output buffer!"),h??=2147483647,h<2)return 0;h-=2;for(var p=l,v=h<o.length*2?h/2:o.length,w=0;w<v;++w){var I=o.charCodeAt(w);je[l>>1]=I,l+=2}return je[l>>1]=0,l-p},Dm=o=>o.length*2,Fm=(o,l)=>{b(o%4==0,"Pointer passed to UTF32ToString must be aligned to four bytes!");for(var h="",p=0;!(p>=l/4);p++){var v=Se[o+p*4>>2];if(!v)break;h+=String.fromCodePoint(v)}return h},Nm=(o,l,h)=>{if(b(l%4==0,"Pointer passed to stringToUTF32 must be aligned to four bytes!"),b(typeof h=="number","stringToUTF32(str, outPtr, maxBytesToWrite) is missing the third parameter that specifies the length of the output buffer!"),h??=2147483647,h<4)return 0;for(var p=l,v=p+h-4,w=0;w<o.length;++w){var I=o.codePointAt(w);if(I>65535&&w++,Se[l>>2]=I,l+=4,l+4>v)break}return Se[l>>2]=0,l-p},Um=o=>{for(var l=0,h=0;h<o.length;++h){var p=o.codePointAt(h);p>65535&&h++,l+=4}return l},Om=(o,l,h)=>{h=kt(h);var p,v,w,I;l===2?(p=Im,v=Lm,I=Dm,w=D=>Pt[D>>1]):l===4&&(p=Fm,v=Nm,I=Um,w=D=>Oe[D>>2]),kn(o,{name:h,fromWireType:D=>{for(var H=Oe[D>>2],Q,se=D+4,de=0;de<=H;++de){var _e=D+4+de*l;if(de==H||w(_e)==0){var ve=_e-se,Te=p(se,ve);Q===void 0?Q=Te:(Q+="\0",Q+=Te),se=_e+l}}return Wn(D),Q},toWireType:(D,H)=>{typeof H!="string"&&Lt(`Cannot pass non-string to C++ string type ${h}`);var Q=I(H),se=Fc(4+Q+l);return Oe[se>>2]=Q/l,v(H,se+4,Q+l),D!==null&&D.push(Wn,se),se},argPackAdvance:ii,readValueFromPointer:na,destructorFunction(D){Wn(D)}})},Bm=(o,l)=>{zh(o)},km=(o,l)=>{l=kt(l),kn(o,{isVoid:!0,name:l,argPackAdvance:0,fromWireType:()=>{},toWireType:(h,p)=>{}})},zm=()=>{throw new X},Gh=(o,l,h)=>{var p=[],v=o.toWireType(p,h);return p.length&&(Oe[l>>2]=on.toHandle(p)),v},Hm=(o,l,h)=>(o=on.toValue(o),l=Ds(l,"emval::as"),Gh(l,h,o)),Gm=(o,l)=>(o=on.toValue(o),l=Ds(l,"emval::as"),l.toWireType(null,o)),aa=[],Vm=(o,l,h,p)=>(o=aa[o],l=on.toValue(l),o(null,l,h,p)),Wm={},Ic=o=>{var l=Wm[o];return l===void 0?kt(o):l},Xm=(o,l,h,p,v)=>(o=aa[o],l=on.toValue(l),h=Ic(h),o(l,l[h],p,v)),Vh=()=>globalThis,$m=o=>o===0?on.toHandle(Vh()):(o=Ic(o),on.toHandle(Vh()[o])),qm=o=>{var l=aa.length;return aa.push(o),l},Ym=(o,l)=>{for(var h=new Array(o),p=0;p<o;++p)h[p]=Ds(Oe[l+p*4>>2],`parameter ${p}`);return h},Zm=(o,l,h)=>{var p=Ym(o,l),v=p.shift();o--;var w=`return function (obj, func, destructorsRef, args) {
`,I=0,D=[];h===0&&D.push("obj");for(var H=["retType"],Q=[v],se=0;se<o;++se)D.push(`arg${se}`),H.push(`argType${se}`),Q.push(p[se]),w+=`  var arg${se} = argType${se}.readValueFromPointer(args${I?"+"+I:""});
`,I+=p[se].argPackAdvance;var de=h===1?"new func":"func.call";w+=`  var rv = ${de}(${D.join(", ")});
`,v.isVoid||(H.push("emval_returnValue"),Q.push(Gh),w+=`  return emval_returnValue(retType, destructorsRef, rv);
`),w+=`};
`;var _e=new Function(...H,w)(...Q),ve=`methodCaller<(${p.map(Te=>Te.name).join(", ")}) => ${v.name}>`;return qm(ea(ve,_e))},Jm=(o,l)=>(o=on.toValue(o),l=on.toValue(l),on.toHandle(o[l])),Km=o=>{o>9&&(si[o+1]+=1)},jm=o=>(o=on.toValue(o),typeof o=="number"),Qm=o=>(o=on.toValue(o),typeof o=="string"),e0=()=>on.toHandle([]),t0=o=>on.toHandle(Ic(o)),n0=o=>{var l=on.toValue(o);Rc(l),Pc(o)},i0=(o,l)=>{o=Ds(o,"_emval_take_value");var h=o.readValueFromPointer(l);return on.toHandle(h)},r0=o=>{throw o=on.toValue(o),o},s0=o=>o%4===0&&(o%100!==0||o%400===0),o0=[0,31,60,91,121,152,182,213,244,274,305,335],a0=[0,31,59,90,120,151,181,212,243,273,304,334],Wh=o=>{var l=s0(o.getFullYear()),h=l?o0:a0,p=h[o.getMonth()]+o.getDate()-1;return p},l0=9007199254740992,c0=-9007199254740992,Lc=o=>o<c0||o>l0?NaN:Number(o);function u0(o,l){o=Lc(o);var h=new Date(o*1e3);Se[l>>2]=h.getSeconds(),Se[l+4>>2]=h.getMinutes(),Se[l+8>>2]=h.getHours(),Se[l+12>>2]=h.getDate(),Se[l+16>>2]=h.getMonth(),Se[l+20>>2]=h.getFullYear()-1900,Se[l+24>>2]=h.getDay();var p=Wh(h)|0;Se[l+28>>2]=p,Se[l+36>>2]=-(h.getTimezoneOffset()*60);var v=new Date(h.getFullYear(),0,1),w=new Date(h.getFullYear(),6,1).getTimezoneOffset(),I=v.getTimezoneOffset(),D=(w!=I&&h.getTimezoneOffset()==Math.min(I,w))|0;Se[l+32>>2]=D}var h0=function(o){var l=(()=>{var h=new Date(Se[o+20>>2]+1900,Se[o+16>>2],Se[o+12>>2],Se[o+8>>2],Se[o+4>>2],Se[o>>2],0),p=Se[o+32>>2],v=h.getTimezoneOffset(),w=new Date(h.getFullYear(),0,1),I=new Date(h.getFullYear(),6,1).getTimezoneOffset(),D=w.getTimezoneOffset(),H=Math.min(D,I);if(p<0)Se[o+32>>2]=+(I!=D&&H==v);else if(p>0!=(H==v)){var Q=Math.max(D,I),se=p>0?H:Q;h.setTime(h.getTime()+(se-v)*6e4)}Se[o+24>>2]=h.getDay();var de=Wh(h)|0;Se[o+28>>2]=de,Se[o>>2]=h.getSeconds(),Se[o+4>>2]=h.getMinutes(),Se[o+8>>2]=h.getHours(),Se[o+12>>2]=h.getDate(),Se[o+16>>2]=h.getMonth(),Se[o+20>>2]=h.getYear();var _e=h.getTime();return isNaN(_e)?-1:_e/1e3})();return BigInt(l)},d0=(o,l,h,p)=>{var v=new Date().getFullYear(),w=new Date(v,0,1),I=new Date(v,6,1),D=w.getTimezoneOffset(),H=I.getTimezoneOffset(),Q=Math.max(D,H);Oe[o>>2]=Q*60,Se[l>>2]=+(D!=H);var se=ve=>{var Te=ve>=0?"-":"+",ct=Math.abs(ve),Tt=String(Math.floor(ct/60)).padStart(2,"0"),Et=String(ct%60).padStart(2,"0");return`UTC${Te}${Tt}${Et}`},de=se(D),_e=se(H);b(de),b(_e),b(Gi(de)<=16,`timezone name truncated to fit in TZNAME_MAX (${de})`),b(Gi(_e)<=16,`timezone name truncated to fit in TZNAME_MAX (${_e})`),H<D?(cr(de,h,17),cr(_e,p,17)):(cr(de,p,17),cr(_e,h,17))},Xh=()=>performance.now(),$h=()=>Date.now(),f0=1,p0=o=>o>=0&&o<=3;function m0(o,l,h){if(l=Lc(l),!p0(o))return 28;var p;if(o===0)p=$h();else if(f0)p=Xh();else return 52;var v=Math.round(p*1e3*1e3);return De[h>>3]=BigInt(v),0}var la=[],g0=(o,l)=>{b(Array.isArray(la)),b(l%16==0),la.length=0;for(var h;h=Le[o++];){var p=String.fromCharCode(h),v=["d","f","i","p"];v.push("j"),b(v.includes(p),`Invalid character ${h}("${p}") in readEmAsmArgs! Use only [${v}], and do not specify "v" for void return argument.`);var w=h!=105;w&=h!=112,l+=w&&l%8?4:0,la.push(h==112?Oe[l>>2]:h==106?De[l>>3]:h==105?Se[l>>2]:ye[l>>3]),l+=w?8:4}return la},_0=(o,l,h)=>{var p=g0(l,h);return b(jh.hasOwnProperty(o),`No EM_ASM constant found at address ${o}.  The loaded WebAssembly file is likely out of sync with the generated JavaScript.`),jh[o](...p)},v0=(o,l,h)=>_0(o,l,h),qh=()=>2147483648,x0=()=>qh(),y0=(o,l)=>(b(l,"alignment argument is required"),Math.ceil(o/l)*l),M0=o=>{var l=Ye.buffer,h=(o-l.byteLength+65535)/65536|0;try{return Ye.grow(h),Be(),1}catch(p){E(`growMemory: Attempted to grow heap from ${l.byteLength} bytes to ${o} bytes, but got error: ${p}`)}},S0=o=>{var l=Le.length;o>>>=0,b(o>l);var h=qh();if(o>h)return E(`Cannot enlarge memory, requested ${o} bytes, but the limit is ${h} bytes!`),!1;for(var p=1;p<=4;p*=2){var v=l*(1+.2/p);v=Math.min(v,o+100663296);var w=Math.min(h,y0(Math.max(o,v),65536)),I=M0(w);if(I)return!0}return E(`Failed to grow the heap from ${l} bytes to ${w} bytes, not enough memory!`),!1},Dc={},b0=()=>d||"./this.program",Fs=()=>{if(!Fs.strings){var o=(typeof navigator=="object"&&navigator.language||"C").replace("-","_")+".UTF-8",l={USER:"web_user",LOGNAME:"web_user",PATH:"/",PWD:"/",HOME:"/home/web_user",LANG:o,_:b0()};for(var h in Dc)Dc[h]===void 0?delete l[h]:l[h]=Dc[h];var p=[];for(var h in l)p.push(`${h}=${l[h]}`);Fs.strings=p}return Fs.strings},w0=(o,l)=>{var h=0,p=0;for(var v of Fs()){var w=l+h;Oe[o+p>>2]=w,h+=cr(v,w,1/0)+1,p+=4}return 0},E0=(o,l)=>{var h=Fs();Oe[o>>2]=h.length;var p=0;for(var v of h)p+=Gi(v)+1;return Oe[l>>2]=p,0},Yh=0,Zh=()=>fe||Yh>0,T0=o=>{y=o,Zh()||(t.onExit?.(o),T=!0),f(o,new Ve(o))},A0=(o,l)=>{if(y=o,Y_(),Zh()&&!l){var h=`program exited (with status: ${o}), but keepRuntimeAlive() is set (counter=${Yh}) due to an async operation, so halting execution but not exiting the runtime or preventing further async execution (you can use emscripten_force_exit, if you want to force a true shutdown)`;Ce?.(h),E(h)}T0(o)},R0=A0;function C0(o){try{var l=dt.getStreamFromFD(o);return C.close(l),0}catch(h){if(typeof C>"u"||h.name!=="ErrnoError")throw h;return h.errno}}var P0=(o,l,h,p)=>{for(var v=0,w=0;w<h;w++){var I=Oe[l>>2],D=Oe[l+4>>2];l+=8;var H=C.read(o,Ze,I,D,p);if(H<0)return-1;if(v+=H,H<D)break;typeof p<"u"&&(p+=H)}return v};function I0(o,l,h,p){try{var v=dt.getStreamFromFD(o),w=P0(v,l,h);return Oe[p>>2]=w,0}catch(I){if(typeof C>"u"||I.name!=="ErrnoError")throw I;return I.errno}}function L0(o,l,h,p){l=Lc(l);try{if(isNaN(l))return 61;var v=dt.getStreamFromFD(o);return C.llseek(v,l,h),De[p>>3]=BigInt(v.position),v.getdents&&l===0&&h===0&&(v.getdents=null),0}catch(w){if(typeof C>"u"||w.name!=="ErrnoError")throw w;return w.errno}}var D0=(o,l,h,p)=>{for(var v=0,w=0;w<h;w++){var I=Oe[l>>2],D=Oe[l+4>>2];l+=8;var H=C.write(o,Ze,I,D,p);if(H<0)return-1;if(v+=H,H<D)break;typeof p<"u"&&(p+=H)}return v};function F0(o,l,h,p){try{var v=dt.getStreamFromFD(o),w=D0(v,l,h);return Oe[p>>2]=w,0}catch(I){if(typeof C>"u"||I.name!=="ErrnoError")throw I;return I.errno}}var N0=o=>o,U0=o=>{var l=t["_"+o];return b(l,"Cannot call unknown function "+o+", make sure it is exported"),l},O0=(o,l)=>{b(o.length>=0,"writeArrayToMemory array must have a length (should be an array or typed array)"),Ze.set(o,l)},ca=o=>rd(o),B0=o=>{var l=Gi(o)+1,h=ca(l);return cr(o,h,l),h},Jh=(o,l,h,p,v)=>{var w={string:Te=>{var ct=0;return Te!=null&&Te!==0&&(ct=B0(Te)),ct},array:Te=>{var ct=ca(Te.length);return O0(Te,ct),ct}};function I(Te){return l==="string"?ft(Te):l==="boolean"?!!Te:Te}var D=U0(o),H=[],Q=0;if(b(l!=="array",'Return type should not be "array".'),p)for(var se=0;se<p.length;se++){var de=w[h[se]];de?(Q===0&&(Q=ne()),H[se]=de(p[se])):H[se]=p[se]}var _e=D(...H);function ve(Te){return Q!==0&&ee(Q),I(Te)}return _e=ve(_e),_e},k0=(o,l,h,p)=>(...v)=>Jh(o,l,h,v,p),z0=(...o)=>C.createPath(...o),H0=(...o)=>C.unlink(...o),G0=(...o)=>C.createLazyFile(...o),V0=(...o)=>C.createDevice(...o),W0=o=>ua(o),X0=o=>Oc(o),$0=o=>{var l=ne(),h=ca(4),p=ca(4);od(o,h,p);var v=Oe[h>>2],w=Oe[p>>2],I=ft(v);Wn(v);var D;return w&&(D=ft(w),Wn(w)),ee(l),[I,D]},Kh=o=>$0(o);C.createPreloadedFile=pt,C.staticInit(),tm(),cm(),b(si.length===10),t.noExitRuntime&&(fe=t.noExitRuntime),t.preloadPlugins&&(Je=t.preloadPlugins),t.print&&(P=t.print),t.printErr&&(E=t.printErr),t.wasmBinary&&(F=t.wasmBinary),Z0(),t.arguments&&(u=t.arguments),t.thisProgram&&(d=t.thisProgram),b(typeof t.memoryInitializerPrefixURL>"u","Module.memoryInitializerPrefixURL option was removed, use Module.locateFile instead"),b(typeof t.pthreadMainPrefixURL>"u","Module.pthreadMainPrefixURL option was removed, use Module.locateFile instead"),b(typeof t.cdInitializerPrefixURL>"u","Module.cdInitializerPrefixURL option was removed, use Module.locateFile instead"),b(typeof t.filePackagePrefixURL>"u","Module.filePackagePrefixURL option was removed, use Module.locateFile instead"),b(typeof t.read>"u","Module.read option was removed"),b(typeof t.readAsync>"u","Module.readAsync option was removed (modify readAsync in JS)"),b(typeof t.readBinary>"u","Module.readBinary option was removed (modify readBinary in JS)"),b(typeof t.setWindowTitle>"u","Module.setWindowTitle option was removed (modify emscripten_set_window_title in JS)"),b(typeof t.TOTAL_MEMORY>"u","Module.TOTAL_MEMORY has been renamed Module.INITIAL_MEMORY"),b(typeof t.ENVIRONMENT>"u","Module.ENVIRONMENT has been deprecated. To force the environment, use the ENVIRONMENT compile-time option (for example, -sENVIRONMENT=web or -sENVIRONMENT=node)"),b(typeof t.STACK_SIZE>"u","STACK_SIZE can no longer be set at runtime.  Use -sSTACK_SIZE at link time"),b(typeof t.wasmMemory>"u","Use of `wasmMemory` detected.  Use -sIMPORTED_MEMORY to define wasmMemory externally"),b(typeof t.INITIAL_MEMORY>"u","Detected runtime INITIAL_MEMORY setting.  Use -sIMPORTED_MEMORY to define wasmMemory dynamically"),t.addRunDependency=Fe,t.removeRunDependency=nt,t.ccall=Jh,t.cwrap=k0,t.FS_createPreloadedFile=pt,t.FS_unlink=H0,t.FS_createPath=z0,t.FS_createDevice=V0,t.FS=C,t.FS_createDataFile=it,t.FS_createLazyFile=G0,t.MEMFS=j;var q0=["writeI53ToI64","writeI53ToI64Clamped","writeI53ToI64Signaling","writeI53ToU64Clamped","writeI53ToU64Signaling","readI53FromI64","readI53FromU64","convertI32PairToI53","convertI32PairToI53Checked","convertU32PairToI53","getTempRet0","zeroMemory","withStackSave","inetPton4","inetNtop4","inetPton6","inetNtop6","readSockaddr","writeSockaddr","emscriptenLog","runMainThreadEmAsm","jstoi_q","autoResumeAudioContext","getDynCaller","dynCall","handleException","runtimeKeepalivePush","runtimeKeepalivePop","callUserCallback","maybeExit","asmjsMangle","HandleAllocator","getNativeTypeSize","addOnInit","addOnPostCtor","addOnPreMain","addOnExit","STACK_SIZE","STACK_ALIGN","POINTER_SIZE","ASSERTIONS","uleb128Encode","sigToWasmTypes","generateFuncType","convertJsFunctionToWasm","getEmptyTableSlot","updateTableMap","getFunctionAddress","addFunction","removeFunction","reallyNegative","unSign","strLen","reSign","formatString","intArrayToString","stringToAscii","stringToNewUTF8","registerKeyEventCallback","maybeCStringToJsString","findEventTarget","getBoundingClientRect","fillMouseEventData","registerMouseEventCallback","registerWheelEventCallback","registerUiEventCallback","registerFocusEventCallback","fillDeviceOrientationEventData","registerDeviceOrientationEventCallback","fillDeviceMotionEventData","registerDeviceMotionEventCallback","screenOrientation","fillOrientationChangeEventData","registerOrientationChangeEventCallback","fillFullscreenChangeEventData","registerFullscreenChangeEventCallback","JSEvents_requestFullscreen","JSEvents_resizeCanvasForFullscreen","registerRestoreOldStyle","hideEverythingExceptGivenElement","restoreHiddenElements","setLetterbox","softFullscreenResizeWebGLRenderTarget","doRequestFullscreen","fillPointerlockChangeEventData","registerPointerlockChangeEventCallback","registerPointerlockErrorEventCallback","requestPointerLock","fillVisibilityChangeEventData","registerVisibilityChangeEventCallback","registerTouchEventCallback","fillGamepadEventData","registerGamepadEventCallback","registerBeforeUnloadEventCallback","fillBatteryEventData","battery","registerBatteryEventCallback","setCanvasElementSize","getCanvasElementSize","jsStackTrace","getCallstack","convertPCtoSourceLocation","wasiRightsToMuslOFlags","wasiOFlagsToMuslOFlags","safeSetTimeout","setImmediateWrapped","safeRequestAnimationFrame","clearImmediateWrapped","registerPostMainLoop","registerPreMainLoop","getPromise","makePromise","idsToPromises","makePromiseCallback","Browser_asyncPrepareDataCounter","arraySum","addDays","getSocketFromFD","getSocketAddress","FS_mkdirTree","_setNetworkCallback","heapObjectForWebGLType","toTypedArrayIndex","webgl_enable_ANGLE_instanced_arrays","webgl_enable_OES_vertex_array_object","webgl_enable_WEBGL_draw_buffers","webgl_enable_WEBGL_multi_draw","webgl_enable_EXT_polygon_offset_clamp","webgl_enable_EXT_clip_control","webgl_enable_WEBGL_polygon_mode","emscriptenWebGLGet","computeUnpackAlignedImageSize","colorChannelsInGlTextureFormat","emscriptenWebGLGetTexPixelData","emscriptenWebGLGetUniform","webglGetUniformLocation","webglPrepareUniformLocationsBeforeFirstUse","webglGetLeftBracePos","emscriptenWebGLGetVertexAttrib","__glGetActiveAttribOrUniform","writeGLArray","registerWebGlEventCallback","runAndAbortIfError","ALLOC_NORMAL","ALLOC_STACK","allocate","writeStringToMemory","writeAsciiToMemory","demangle","stackTrace","getFunctionArgsName","createJsInvokerSignature","PureVirtualError","registerInheritedInstance","unregisterInheritedInstance","getInheritedInstanceCount","getLiveInheritedInstances","setDelayFunction","count_emval_handles"];q0.forEach(Me);var Y0=["run","out","err","callMain","abort","wasmMemory","wasmExports","HEAPF32","HEAPF64","HEAP8","HEAPU8","HEAP16","HEAPU16","HEAP32","HEAPU32","HEAP64","HEAPU64","writeStackCookie","checkStackCookie","INT53_MAX","INT53_MIN","bigintToI53Checked","stackSave","stackRestore","stackAlloc","setTempRet0","ptrToString","exitJS","getHeapMax","growMemory","ENV","ERRNO_CODES","strError","DNS","Protocols","Sockets","timers","warnOnce","readEmAsmArgsArray","readEmAsmArgs","runEmAsmFunction","getExecutableName","keepRuntimeAlive","asyncLoad","alignMemory","mmapAlloc","wasmTable","getUniqueRunDependency","noExitRuntime","addOnPreRun","addOnPostRun","freeTableIndexes","functionsInTableMap","setValue","getValue","PATH","PATH_FS","UTF8Decoder","UTF8ArrayToString","UTF8ToString","stringToUTF8Array","stringToUTF8","lengthBytesUTF8","intArrayFromString","AsciiToString","UTF16Decoder","UTF16ToString","stringToUTF16","lengthBytesUTF16","UTF32ToString","stringToUTF32","lengthBytesUTF32","stringToUTF8OnStack","writeArrayToMemory","JSEvents","specialHTMLTargets","findCanvasEventTarget","currentFullscreenStrategy","restoreOldWindowedStyle","UNWIND_CACHE","ExitStatus","getEnvStrings","checkWasiClock","doReadv","doWritev","initRandomFill","randomFill","emSetImmediate","emClearImmediate_deps","emClearImmediate","promiseMap","uncaughtExceptionCount","exceptionLast","exceptionCaught","ExceptionInfo","findMatchingCatch","getExceptionMessageCommon","Browser","requestFullscreen","requestFullScreen","setCanvasSize","getUserMedia","createContext","getPreloadedImageData__data","wget","MONTH_DAYS_REGULAR","MONTH_DAYS_LEAP","MONTH_DAYS_REGULAR_CUMULATIVE","MONTH_DAYS_LEAP_CUMULATIVE","isLeapYear","ydayFromDate","SYSCALLS","preloadPlugins","FS_modeStringToFlags","FS_getMode","FS_stdin_getChar_buffer","FS_stdin_getChar","FS_readFile","FS_root","FS_mounts","FS_devices","FS_streams","FS_nextInode","FS_nameTable","FS_currentPath","FS_initialized","FS_ignorePermissions","FS_filesystems","FS_syncFSRequests","FS_readFiles","FS_lookupPath","FS_getPath","FS_hashName","FS_hashAddNode","FS_hashRemoveNode","FS_lookupNode","FS_createNode","FS_destroyNode","FS_isRoot","FS_isMountpoint","FS_isFile","FS_isDir","FS_isLink","FS_isChrdev","FS_isBlkdev","FS_isFIFO","FS_isSocket","FS_flagsToPermissionString","FS_nodePermissions","FS_mayLookup","FS_mayCreate","FS_mayDelete","FS_mayOpen","FS_checkOpExists","FS_nextfd","FS_getStreamChecked","FS_getStream","FS_createStream","FS_closeStream","FS_dupStream","FS_doSetAttr","FS_chrdev_stream_ops","FS_major","FS_minor","FS_makedev","FS_registerDevice","FS_getDevice","FS_getMounts","FS_syncfs","FS_mount","FS_unmount","FS_lookup","FS_mknod","FS_statfs","FS_statfsStream","FS_statfsNode","FS_create","FS_mkdir","FS_mkdev","FS_symlink","FS_rename","FS_rmdir","FS_readdir","FS_readlink","FS_stat","FS_fstat","FS_lstat","FS_doChmod","FS_chmod","FS_lchmod","FS_fchmod","FS_doChown","FS_chown","FS_lchown","FS_fchown","FS_doTruncate","FS_truncate","FS_ftruncate","FS_utime","FS_open","FS_close","FS_isClosed","FS_llseek","FS_read","FS_write","FS_mmap","FS_msync","FS_ioctl","FS_writeFile","FS_cwd","FS_chdir","FS_createDefaultDirectories","FS_createDefaultDevices","FS_createSpecialDirectories","FS_createStandardStreams","FS_staticInit","FS_init","FS_quit","FS_findObject","FS_analyzePath","FS_createFile","FS_forceLoadFile","FS_absolutePath","FS_createFolder","FS_createLink","FS_joinPath","FS_mmapAlloc","FS_standardizePath","TTY","PIPEFS","SOCKFS","tempFixedLengthArray","miniTempWebGLFloatBuffers","miniTempWebGLIntBuffers","GL","AL","GLUT","EGL","GLEW","IDBStore","SDL","SDL_gfx","allocateUTF8","allocateUTF8OnStack","print","printErr","jstoi_s","InternalError","BindingError","throwInternalError","throwBindingError","registeredTypes","awaitingDependencies","typeDependencies","tupleRegistrations","structRegistrations","sharedRegisterType","whenDependentTypesAreResolved","getTypeName","getFunctionName","heap32VectorToArray","requireRegisteredType","usesDestructorStack","checkArgCount","getRequiredArgCount","createJsInvoker","UnboundTypeError","GenericWireTypeSize","EmValType","EmValOptionalType","throwUnboundTypeError","ensureOverloadTable","exposePublicSymbol","replacePublicSymbol","createNamedFunction","embindRepr","registeredInstances","getBasestPointer","getInheritedInstance","registeredPointers","registerType","integerReadValueFromPointer","enumReadValueFromPointer","floatReadValueFromPointer","assertIntegerRange","readPointer","runDestructors","craftInvokerFunction","embind__requireFunction","genericPointerToWireType","constNoSmartPtrRawPointerToWireType","nonConstNoSmartPtrRawPointerToWireType","init_RegisteredPointer","RegisteredPointer","RegisteredPointer_fromWireType","runDestructor","releaseClassHandle","finalizationRegistry","detachFinalizer_deps","detachFinalizer","attachFinalizer","makeClassHandle","init_ClassHandle","ClassHandle","throwInstanceAlreadyDeleted","deletionQueue","flushPendingDeletes","delayFunction","RegisteredClass","shallowCopyInternalPointer","downcastPointer","upcastPointer","validateThis","char_0","char_9","makeLegalFunctionName","emval_freelist","emval_handles","emval_symbols","getStringOrSymbol","Emval","emval_get_global","emval_returnValue","emval_lookupTypes","emval_methodCallers","emval_addMethodCaller"];Y0.forEach($e),t.incrementExceptionRefcount=W0,t.decrementExceptionRefcount=X0,t.getExceptionMessage=Kh;function Z0(){te("fetchSettings")}var jh={704648:()=>{typeof t<"u"&&"mjDISABLESTRING mjENABLESTRING mjFRAMESTRING mjLABELSTRING mjRNDSTRING mjTIMERSTRING mjVISSTRING".split(" ").forEach(function(o){Object.defineProperty(t,o,{get:function(){return t["get_"+o]()},set:function(l){},enumerable:!0,configurable:!0})})}},Qh=W("___getTypeName"),Fc=W("_malloc"),J0=W("___cxa_free_exception"),Nc=W("_fflush"),Wn=W("_free"),Uc=W("_emscripten_stack_get_end"),K0=W("_emscripten_stack_get_base"),ed=W("_strerror"),Pe=W("_setThrew"),td=W("__emscripten_tempret_set"),nd=W("_emscripten_stack_init"),j0=W("_emscripten_stack_get_free"),id=W("__emscripten_stack_restore"),rd=W("__emscripten_stack_alloc"),sd=W("_emscripten_stack_get_current"),Oc=W("___cxa_decrement_exception_refcount"),ua=W("___cxa_increment_exception_refcount"),od=W("___get_exception_message"),ad=W("___cxa_can_catch"),ld=W("___cxa_get_exception_ptr");function Q0(o){Qh=ut("__getTypeName",1),Fc=ut("malloc",1),J0=ut("__cxa_free_exception",1),Nc=ut("fflush",1),Wn=ut("free",1),Uc=o.emscripten_stack_get_end,K0=o.emscripten_stack_get_base,ed=ut("strerror",1),Pe=ut("setThrew",2),td=ut("_emscripten_tempret_set",1),nd=o.emscripten_stack_init,j0=o.emscripten_stack_get_free,id=o._emscripten_stack_restore,rd=o._emscripten_stack_alloc,sd=o.emscripten_stack_get_current,Oc=ut("__cxa_decrement_exception_refcount",1),ua=ut("__cxa_increment_exception_refcount",1),od=ut("__get_exception_message",3),ad=ut("__cxa_can_catch",3),ld=ut("__cxa_get_exception_ptr",1)}var cd={__assert_fail:ot,__cxa_begin_catch:tn,__cxa_current_primary_exception:Pn,__cxa_end_catch:Ts,__cxa_find_matching_catch_2:bi,__cxa_find_matching_catch_3:As,__cxa_find_matching_catch_4:$o,__cxa_rethrow:Rs,__cxa_rethrow_primary_exception:Ir,__cxa_throw:qo,__cxa_uncaught_exceptions:Yo,__resumeException:or,__syscall_dup3:dn,__syscall_fcntl64:Ut,__syscall_fstat64:wi,__syscall_ioctl:fn,__syscall_lstat64:Lr,__syscall_newfstatat:ni,__syscall_openat:Ei,__syscall_stat64:Ft,_abort_js:sn,_embind_register_bigint:$p,_embind_register_bool:qp,_embind_register_class:hm,_embind_register_class_class_function:mm,_embind_register_class_constructor:gm,_embind_register_class_function:_m,_embind_register_class_property:vm,_embind_register_constant:xm,_embind_register_emval:zh,_embind_register_enum:Mm,_embind_register_enum_value:Sm,_embind_register_float:wm,_embind_register_function:Em,_embind_register_integer:Tm,_embind_register_memory_view:Am,_embind_register_optional:Cm,_embind_register_std_string:Pm,_embind_register_std_wstring:Om,_embind_register_user_type:Bm,_embind_register_void:km,_emscripten_throw_longjmp:zm,_emval_as:Hm,_emval_as_int64:Gm,_emval_call:Vm,_emval_call_method:Xm,_emval_decref:Pc,_emval_get_global:$m,_emval_get_method_caller:Zm,_emval_get_property:Jm,_emval_incref:Km,_emval_is_number:jm,_emval_is_string:Qm,_emval_new_array:e0,_emval_new_cstring:t0,_emval_run_destructors:n0,_emval_take_value:i0,_emval_throw:r0,_localtime_js:u0,_mktime_js:h0,_tzset_js:d0,clock_time_get:m0,emscripten_asm_const_int:v0,emscripten_date_now:$h,emscripten_get_heap_max:x0,emscripten_get_now:Xh,emscripten_resize_heap:S0,environ_get:w0,environ_sizes_get:E0,exit:R0,fd_close:C0,fd_read:I0,fd_seek:L0,fd_write:F0,invoke_ddd:N_,invoke_dddi:Xg,invoke_dddidi:$g,invoke_ddidi:Wg,invoke_di:qg,invoke_didd:E_,invoke_dii:Ng,invoke_diii:pg,invoke_diiii:Vg,invoke_diiiidd:Hg,invoke_diiiidi:_g,invoke_diiiii:lg,invoke_diiiiii:bg,invoke_diiiiiii:Yg,invoke_diiiiiiiii:Mg,invoke_diiiiiiiiiiii:Sg,invoke_fiii:W_,invoke_i:cg,invoke_id:l_,invoke_ii:ng,invoke_iid:s_,invoke_iidiii:Lg,invoke_iidiiid:Pg,invoke_iidiiiiidi:Dg,invoke_iif:B_,invoke_iii:eg,invoke_iiid:Fg,invoke_iiididdddddd:Ig,invoke_iiidiiiiiiii:Cg,invoke_iiii:sg,invoke_iiiidddiiiii:Jg,invoke_iiiii:fg,invoke_iiiiid:b_,invoke_iiiiii:f_,invoke_iiiiiii:a_,invoke_iiiiiiii:r_,invoke_iiiiiiiidd:y_,invoke_iiiiiiiii:zg,invoke_iiiiiiiiid:F_,invoke_iiiiiiiiii:h_,invoke_iiiiiiiiiidddiiiiiiiii:Ag,invoke_iiiiiiiiiidddiiiiiiiiii:Rg,invoke_iiiiiiiiiii:c_,invoke_iiiiiiiiiiii:X_,invoke_iiiiiiiiiiiii:V_,invoke_iiij:d_,invoke_iiji:u_,invoke_j:H_,invoke_ji:D_,invoke_jiiii:p_,invoke_jij:R_,invoke_v:rg,invoke_vi:ig,invoke_vid:o_,invoke_viddd:m_,invoke_vidddd:g_,invoke_vidi:Gg,invoke_vidiii:Eg,invoke_vif:k_,invoke_vii:ag,invoke_viid:Bg,invoke_viiddii:Zg,invoke_viidi:Og,invoke_viidii:gg,invoke_viidiii:n_,invoke_viidiiid:e_,invoke_viidiiiii:Tg,invoke_viidiiiiidi:i_,invoke_viidiiiiiiii:wg,invoke_viii:tg,invoke_viiid:xg,invoke_viiidd:v_,invoke_viiidi:Ug,invoke_viiididdddddd:t_,invoke_viiidiiiiiiii:Qg,invoke_viiii:hg,invoke_viiiid:M_,invoke_viiiiddddii:S_,invoke_viiiidi:U_,invoke_viiiifi:O_,invoke_viiiii:og,invoke_viiiiid:vg,invoke_viiiiidd:w_,invoke_viiiiii:ug,invoke_viiiiiii:mg,invoke_viiiiiiii:kg,invoke_viiiiiiiii:x_,invoke_viiiiiiiiii:T_,invoke_viiiiiiiiiidddiiiiiiiii:Kg,invoke_viiiiiiiiiidddiiiiiiiiii:jg,invoke_viiiiiiiiiiid:yg,invoke_viiiiiiiiiiii:P_,invoke_viiiiiiiiiiiii:I_,invoke_viiiiiiiiiiiiii:C_,invoke_viiiiiiiiiiiiiii:$_,invoke_viiiiiiiiiiiiiiiiii:L_,invoke_viiij:dg,invoke_viij:z_,invoke_viijii:G_,invoke_vij:A_,invoke_vijji:__,llvm_eh_typeid_for:N0},ur=await ke();function eg(o,l,h){var p=ne();try{return Ie(o)(l,h)}catch(v){if(ee(p),!(v instanceof O))throw v;Pe(1,0)}}function tg(o,l,h,p){var v=ne();try{Ie(o)(l,h,p)}catch(w){if(ee(v),!(w instanceof O))throw w;Pe(1,0)}}function ng(o,l){var h=ne();try{return Ie(o)(l)}catch(p){if(ee(h),!(p instanceof O))throw p;Pe(1,0)}}function ig(o,l){var h=ne();try{Ie(o)(l)}catch(p){if(ee(h),!(p instanceof O))throw p;Pe(1,0)}}function rg(o){var l=ne();try{Ie(o)()}catch(h){if(ee(l),!(h instanceof O))throw h;Pe(1,0)}}function sg(o,l,h,p){var v=ne();try{return Ie(o)(l,h,p)}catch(w){if(ee(v),!(w instanceof O))throw w;Pe(1,0)}}function og(o,l,h,p,v,w){var I=ne();try{Ie(o)(l,h,p,v,w)}catch(D){if(ee(I),!(D instanceof O))throw D;Pe(1,0)}}function ag(o,l,h){var p=ne();try{Ie(o)(l,h)}catch(v){if(ee(p),!(v instanceof O))throw v;Pe(1,0)}}function lg(o,l,h,p,v,w){var I=ne();try{return Ie(o)(l,h,p,v,w)}catch(D){if(ee(I),!(D instanceof O))throw D;Pe(1,0)}}function cg(o){var l=ne();try{return Ie(o)()}catch(h){if(ee(l),!(h instanceof O))throw h;Pe(1,0)}}function ug(o,l,h,p,v,w,I){var D=ne();try{Ie(o)(l,h,p,v,w,I)}catch(H){if(ee(D),!(H instanceof O))throw H;Pe(1,0)}}function hg(o,l,h,p,v){var w=ne();try{Ie(o)(l,h,p,v)}catch(I){if(ee(w),!(I instanceof O))throw I;Pe(1,0)}}function dg(o,l,h,p,v){var w=ne();try{Ie(o)(l,h,p,v)}catch(I){if(ee(w),!(I instanceof O))throw I;Pe(1,0)}}function fg(o,l,h,p,v){var w=ne();try{return Ie(o)(l,h,p,v)}catch(I){if(ee(w),!(I instanceof O))throw I;Pe(1,0)}}function pg(o,l,h,p){var v=ne();try{return Ie(o)(l,h,p)}catch(w){if(ee(v),!(w instanceof O))throw w;Pe(1,0)}}function mg(o,l,h,p,v,w,I,D){var H=ne();try{Ie(o)(l,h,p,v,w,I,D)}catch(Q){if(ee(H),!(Q instanceof O))throw Q;Pe(1,0)}}function gg(o,l,h,p,v,w){var I=ne();try{Ie(o)(l,h,p,v,w)}catch(D){if(ee(I),!(D instanceof O))throw D;Pe(1,0)}}function _g(o,l,h,p,v,w,I){var D=ne();try{return Ie(o)(l,h,p,v,w,I)}catch(H){if(ee(D),!(H instanceof O))throw H;Pe(1,0)}}function vg(o,l,h,p,v,w,I){var D=ne();try{Ie(o)(l,h,p,v,w,I)}catch(H){if(ee(D),!(H instanceof O))throw H;Pe(1,0)}}function xg(o,l,h,p,v){var w=ne();try{Ie(o)(l,h,p,v)}catch(I){if(ee(w),!(I instanceof O))throw I;Pe(1,0)}}function yg(o,l,h,p,v,w,I,D,H,Q,se,de,_e){var ve=ne();try{Ie(o)(l,h,p,v,w,I,D,H,Q,se,de,_e)}catch(Te){if(ee(ve),!(Te instanceof O))throw Te;Pe(1,0)}}function Mg(o,l,h,p,v,w,I,D,H,Q){var se=ne();try{return Ie(o)(l,h,p,v,w,I,D,H,Q)}catch(de){if(ee(se),!(de instanceof O))throw de;Pe(1,0)}}function Sg(o,l,h,p,v,w,I,D,H,Q,se,de,_e){var ve=ne();try{return Ie(o)(l,h,p,v,w,I,D,H,Q,se,de,_e)}catch(Te){if(ee(ve),!(Te instanceof O))throw Te;Pe(1,0)}}function bg(o,l,h,p,v,w,I){var D=ne();try{return Ie(o)(l,h,p,v,w,I)}catch(H){if(ee(D),!(H instanceof O))throw H;Pe(1,0)}}function wg(o,l,h,p,v,w,I,D,H,Q,se,de){var _e=ne();try{Ie(o)(l,h,p,v,w,I,D,H,Q,se,de)}catch(ve){if(ee(_e),!(ve instanceof O))throw ve;Pe(1,0)}}function Eg(o,l,h,p,v,w){var I=ne();try{Ie(o)(l,h,p,v,w)}catch(D){if(ee(I),!(D instanceof O))throw D;Pe(1,0)}}function Tg(o,l,h,p,v,w,I,D,H){var Q=ne();try{Ie(o)(l,h,p,v,w,I,D,H)}catch(se){if(ee(Q),!(se instanceof O))throw se;Pe(1,0)}}function Ag(o,l,h,p,v,w,I,D,H,Q,se,de,_e,ve,Te,ct,Tt,Et,Vt,Nt,pn,rn){var mn=ne();try{return Ie(o)(l,h,p,v,w,I,D,H,Q,se,de,_e,ve,Te,ct,Tt,Et,Vt,Nt,pn,rn)}catch(Ht){if(ee(mn),!(Ht instanceof O))throw Ht;Pe(1,0)}}function Rg(o,l,h,p,v,w,I,D,H,Q,se,de,_e,ve,Te,ct,Tt,Et,Vt,Nt,pn,rn,mn){var Ht=ne();try{return Ie(o)(l,h,p,v,w,I,D,H,Q,se,de,_e,ve,Te,ct,Tt,Et,Vt,Nt,pn,rn,mn)}catch(oi){if(ee(Ht),!(oi instanceof O))throw oi;Pe(1,0)}}function Cg(o,l,h,p,v,w,I,D,H,Q,se,de){var _e=ne();try{return Ie(o)(l,h,p,v,w,I,D,H,Q,se,de)}catch(ve){if(ee(_e),!(ve instanceof O))throw ve;Pe(1,0)}}function Pg(o,l,h,p,v,w,I){var D=ne();try{return Ie(o)(l,h,p,v,w,I)}catch(H){if(ee(D),!(H instanceof O))throw H;Pe(1,0)}}function Ig(o,l,h,p,v,w,I,D,H,Q,se,de){var _e=ne();try{return Ie(o)(l,h,p,v,w,I,D,H,Q,se,de)}catch(ve){if(ee(_e),!(ve instanceof O))throw ve;Pe(1,0)}}function Lg(o,l,h,p,v,w){var I=ne();try{return Ie(o)(l,h,p,v,w)}catch(D){if(ee(I),!(D instanceof O))throw D;Pe(1,0)}}function Dg(o,l,h,p,v,w,I,D,H,Q){var se=ne();try{return Ie(o)(l,h,p,v,w,I,D,H,Q)}catch(de){if(ee(se),!(de instanceof O))throw de;Pe(1,0)}}function Fg(o,l,h,p){var v=ne();try{return Ie(o)(l,h,p)}catch(w){if(ee(v),!(w instanceof O))throw w;Pe(1,0)}}function Ng(o,l,h){var p=ne();try{return Ie(o)(l,h)}catch(v){if(ee(p),!(v instanceof O))throw v;Pe(1,0)}}function Ug(o,l,h,p,v,w){var I=ne();try{Ie(o)(l,h,p,v,w)}catch(D){if(ee(I),!(D instanceof O))throw D;Pe(1,0)}}function Og(o,l,h,p,v){var w=ne();try{Ie(o)(l,h,p,v)}catch(I){if(ee(w),!(I instanceof O))throw I;Pe(1,0)}}function Bg(o,l,h,p){var v=ne();try{Ie(o)(l,h,p)}catch(w){if(ee(v),!(w instanceof O))throw w;Pe(1,0)}}function kg(o,l,h,p,v,w,I,D,H){var Q=ne();try{Ie(o)(l,h,p,v,w,I,D,H)}catch(se){if(ee(Q),!(se instanceof O))throw se;Pe(1,0)}}function zg(o,l,h,p,v,w,I,D,H){var Q=ne();try{return Ie(o)(l,h,p,v,w,I,D,H)}catch(se){if(ee(Q),!(se instanceof O))throw se;Pe(1,0)}}function Hg(o,l,h,p,v,w,I){var D=ne();try{return Ie(o)(l,h,p,v,w,I)}catch(H){if(ee(D),!(H instanceof O))throw H;Pe(1,0)}}function Gg(o,l,h,p){var v=ne();try{Ie(o)(l,h,p)}catch(w){if(ee(v),!(w instanceof O))throw w;Pe(1,0)}}function Vg(o,l,h,p,v){var w=ne();try{return Ie(o)(l,h,p,v)}catch(I){if(ee(w),!(I instanceof O))throw I;Pe(1,0)}}function Wg(o,l,h,p,v){var w=ne();try{return Ie(o)(l,h,p,v)}catch(I){if(ee(w),!(I instanceof O))throw I;Pe(1,0)}}function Xg(o,l,h,p){var v=ne();try{return Ie(o)(l,h,p)}catch(w){if(ee(v),!(w instanceof O))throw w;Pe(1,0)}}function $g(o,l,h,p,v,w){var I=ne();try{return Ie(o)(l,h,p,v,w)}catch(D){if(ee(I),!(D instanceof O))throw D;Pe(1,0)}}function qg(o,l){var h=ne();try{return Ie(o)(l)}catch(p){if(ee(h),!(p instanceof O))throw p;Pe(1,0)}}function Yg(o,l,h,p,v,w,I,D){var H=ne();try{return Ie(o)(l,h,p,v,w,I,D)}catch(Q){if(ee(H),!(Q instanceof O))throw Q;Pe(1,0)}}function Zg(o,l,h,p,v,w,I){var D=ne();try{Ie(o)(l,h,p,v,w,I)}catch(H){if(ee(D),!(H instanceof O))throw H;Pe(1,0)}}function Jg(o,l,h,p,v,w,I,D,H,Q,se,de){var _e=ne();try{return Ie(o)(l,h,p,v,w,I,D,H,Q,se,de)}catch(ve){if(ee(_e),!(ve instanceof O))throw ve;Pe(1,0)}}function Kg(o,l,h,p,v,w,I,D,H,Q,se,de,_e,ve,Te,ct,Tt,Et,Vt,Nt,pn,rn,mn){var Ht=ne();try{Ie(o)(l,h,p,v,w,I,D,H,Q,se,de,_e,ve,Te,ct,Tt,Et,Vt,Nt,pn,rn,mn)}catch(oi){if(ee(Ht),!(oi instanceof O))throw oi;Pe(1,0)}}function jg(o,l,h,p,v,w,I,D,H,Q,se,de,_e,ve,Te,ct,Tt,Et,Vt,Nt,pn,rn,mn,Ht){var oi=ne();try{Ie(o)(l,h,p,v,w,I,D,H,Q,se,de,_e,ve,Te,ct,Tt,Et,Vt,Nt,pn,rn,mn,Ht)}catch(hd){if(ee(oi),!(hd instanceof O))throw hd;Pe(1,0)}}function Qg(o,l,h,p,v,w,I,D,H,Q,se,de,_e){var ve=ne();try{Ie(o)(l,h,p,v,w,I,D,H,Q,se,de,_e)}catch(Te){if(ee(ve),!(Te instanceof O))throw Te;Pe(1,0)}}function e_(o,l,h,p,v,w,I,D){var H=ne();try{Ie(o)(l,h,p,v,w,I,D)}catch(Q){if(ee(H),!(Q instanceof O))throw Q;Pe(1,0)}}function t_(o,l,h,p,v,w,I,D,H,Q,se,de,_e){var ve=ne();try{Ie(o)(l,h,p,v,w,I,D,H,Q,se,de,_e)}catch(Te){if(ee(ve),!(Te instanceof O))throw Te;Pe(1,0)}}function n_(o,l,h,p,v,w,I){var D=ne();try{Ie(o)(l,h,p,v,w,I)}catch(H){if(ee(D),!(H instanceof O))throw H;Pe(1,0)}}function i_(o,l,h,p,v,w,I,D,H,Q,se){var de=ne();try{Ie(o)(l,h,p,v,w,I,D,H,Q,se)}catch(_e){if(ee(de),!(_e instanceof O))throw _e;Pe(1,0)}}function r_(o,l,h,p,v,w,I,D){var H=ne();try{return Ie(o)(l,h,p,v,w,I,D)}catch(Q){if(ee(H),!(Q instanceof O))throw Q;Pe(1,0)}}function s_(o,l,h){var p=ne();try{return Ie(o)(l,h)}catch(v){if(ee(p),!(v instanceof O))throw v;Pe(1,0)}}function o_(o,l,h){var p=ne();try{Ie(o)(l,h)}catch(v){if(ee(p),!(v instanceof O))throw v;Pe(1,0)}}function a_(o,l,h,p,v,w,I){var D=ne();try{return Ie(o)(l,h,p,v,w,I)}catch(H){if(ee(D),!(H instanceof O))throw H;Pe(1,0)}}function l_(o,l){var h=ne();try{return Ie(o)(l)}catch(p){if(ee(h),!(p instanceof O))throw p;Pe(1,0)}}function c_(o,l,h,p,v,w,I,D,H,Q,se){var de=ne();try{return Ie(o)(l,h,p,v,w,I,D,H,Q,se)}catch(_e){if(ee(de),!(_e instanceof O))throw _e;Pe(1,0)}}function u_(o,l,h,p){var v=ne();try{return Ie(o)(l,h,p)}catch(w){if(ee(v),!(w instanceof O))throw w;Pe(1,0)}}function h_(o,l,h,p,v,w,I,D,H,Q){var se=ne();try{return Ie(o)(l,h,p,v,w,I,D,H,Q)}catch(de){if(ee(se),!(de instanceof O))throw de;Pe(1,0)}}function d_(o,l,h,p){var v=ne();try{return Ie(o)(l,h,p)}catch(w){if(ee(v),!(w instanceof O))throw w;Pe(1,0)}}function f_(o,l,h,p,v,w){var I=ne();try{return Ie(o)(l,h,p,v,w)}catch(D){if(ee(I),!(D instanceof O))throw D;Pe(1,0)}}function p_(o,l,h,p,v){var w=ne();try{return Ie(o)(l,h,p,v)}catch(I){if(ee(w),!(I instanceof O))throw I;return Pe(1,0),0n}}function m_(o,l,h,p,v){var w=ne();try{Ie(o)(l,h,p,v)}catch(I){if(ee(w),!(I instanceof O))throw I;Pe(1,0)}}function g_(o,l,h,p,v,w){var I=ne();try{Ie(o)(l,h,p,v,w)}catch(D){if(ee(I),!(D instanceof O))throw D;Pe(1,0)}}function __(o,l,h,p,v){var w=ne();try{Ie(o)(l,h,p,v)}catch(I){if(ee(w),!(I instanceof O))throw I;Pe(1,0)}}function v_(o,l,h,p,v,w){var I=ne();try{Ie(o)(l,h,p,v,w)}catch(D){if(ee(I),!(D instanceof O))throw D;Pe(1,0)}}function x_(o,l,h,p,v,w,I,D,H,Q){var se=ne();try{Ie(o)(l,h,p,v,w,I,D,H,Q)}catch(de){if(ee(se),!(de instanceof O))throw de;Pe(1,0)}}function y_(o,l,h,p,v,w,I,D,H,Q){var se=ne();try{return Ie(o)(l,h,p,v,w,I,D,H,Q)}catch(de){if(ee(se),!(de instanceof O))throw de;Pe(1,0)}}function M_(o,l,h,p,v,w){var I=ne();try{Ie(o)(l,h,p,v,w)}catch(D){if(ee(I),!(D instanceof O))throw D;Pe(1,0)}}function S_(o,l,h,p,v,w,I,D,H,Q,se){var de=ne();try{Ie(o)(l,h,p,v,w,I,D,H,Q,se)}catch(_e){if(ee(de),!(_e instanceof O))throw _e;Pe(1,0)}}function b_(o,l,h,p,v,w){var I=ne();try{return Ie(o)(l,h,p,v,w)}catch(D){if(ee(I),!(D instanceof O))throw D;Pe(1,0)}}function w_(o,l,h,p,v,w,I,D){var H=ne();try{Ie(o)(l,h,p,v,w,I,D)}catch(Q){if(ee(H),!(Q instanceof O))throw Q;Pe(1,0)}}function E_(o,l,h,p){var v=ne();try{return Ie(o)(l,h,p)}catch(w){if(ee(v),!(w instanceof O))throw w;Pe(1,0)}}function T_(o,l,h,p,v,w,I,D,H,Q,se){var de=ne();try{Ie(o)(l,h,p,v,w,I,D,H,Q,se)}catch(_e){if(ee(de),!(_e instanceof O))throw _e;Pe(1,0)}}function A_(o,l,h){var p=ne();try{Ie(o)(l,h)}catch(v){if(ee(p),!(v instanceof O))throw v;Pe(1,0)}}function R_(o,l,h){var p=ne();try{return Ie(o)(l,h)}catch(v){if(ee(p),!(v instanceof O))throw v;return Pe(1,0),0n}}function C_(o,l,h,p,v,w,I,D,H,Q,se,de,_e,ve,Te){var ct=ne();try{Ie(o)(l,h,p,v,w,I,D,H,Q,se,de,_e,ve,Te)}catch(Tt){if(ee(ct),!(Tt instanceof O))throw Tt;Pe(1,0)}}function P_(o,l,h,p,v,w,I,D,H,Q,se,de,_e){var ve=ne();try{Ie(o)(l,h,p,v,w,I,D,H,Q,se,de,_e)}catch(Te){if(ee(ve),!(Te instanceof O))throw Te;Pe(1,0)}}function I_(o,l,h,p,v,w,I,D,H,Q,se,de,_e,ve){var Te=ne();try{Ie(o)(l,h,p,v,w,I,D,H,Q,se,de,_e,ve)}catch(ct){if(ee(Te),!(ct instanceof O))throw ct;Pe(1,0)}}function L_(o,l,h,p,v,w,I,D,H,Q,se,de,_e,ve,Te,ct,Tt,Et,Vt){var Nt=ne();try{Ie(o)(l,h,p,v,w,I,D,H,Q,se,de,_e,ve,Te,ct,Tt,Et,Vt)}catch(pn){if(ee(Nt),!(pn instanceof O))throw pn;Pe(1,0)}}function D_(o,l){var h=ne();try{return Ie(o)(l)}catch(p){if(ee(h),!(p instanceof O))throw p;return Pe(1,0),0n}}function F_(o,l,h,p,v,w,I,D,H,Q){var se=ne();try{return Ie(o)(l,h,p,v,w,I,D,H,Q)}catch(de){if(ee(se),!(de instanceof O))throw de;Pe(1,0)}}function N_(o,l,h){var p=ne();try{return Ie(o)(l,h)}catch(v){if(ee(p),!(v instanceof O))throw v;Pe(1,0)}}function U_(o,l,h,p,v,w,I){var D=ne();try{Ie(o)(l,h,p,v,w,I)}catch(H){if(ee(D),!(H instanceof O))throw H;Pe(1,0)}}function O_(o,l,h,p,v,w,I){var D=ne();try{Ie(o)(l,h,p,v,w,I)}catch(H){if(ee(D),!(H instanceof O))throw H;Pe(1,0)}}function B_(o,l,h){var p=ne();try{return Ie(o)(l,h)}catch(v){if(ee(p),!(v instanceof O))throw v;Pe(1,0)}}function k_(o,l,h){var p=ne();try{Ie(o)(l,h)}catch(v){if(ee(p),!(v instanceof O))throw v;Pe(1,0)}}function z_(o,l,h,p){var v=ne();try{Ie(o)(l,h,p)}catch(w){if(ee(v),!(w instanceof O))throw w;Pe(1,0)}}function H_(o){var l=ne();try{return Ie(o)()}catch(h){if(ee(l),!(h instanceof O))throw h;return Pe(1,0),0n}}function G_(o,l,h,p,v,w){var I=ne();try{Ie(o)(l,h,p,v,w)}catch(D){if(ee(I),!(D instanceof O))throw D;Pe(1,0)}}function V_(o,l,h,p,v,w,I,D,H,Q,se,de,_e){var ve=ne();try{return Ie(o)(l,h,p,v,w,I,D,H,Q,se,de,_e)}catch(Te){if(ee(ve),!(Te instanceof O))throw Te;Pe(1,0)}}function W_(o,l,h,p){var v=ne();try{return Ie(o)(l,h,p)}catch(w){if(ee(v),!(w instanceof O))throw w;Pe(1,0)}}function X_(o,l,h,p,v,w,I,D,H,Q,se,de){var _e=ne();try{return Ie(o)(l,h,p,v,w,I,D,H,Q,se,de)}catch(ve){if(ee(_e),!(ve instanceof O))throw ve;Pe(1,0)}}function $_(o,l,h,p,v,w,I,D,H,Q,se,de,_e,ve,Te,ct){var Tt=ne();try{Ie(o)(l,h,p,v,w,I,D,H,Q,se,de,_e,ve,Te,ct)}catch(Et){if(ee(Tt),!(Et instanceof O))throw Et;Pe(1,0)}}var ud;function q_(){nd(),U()}function Bc(){if(le>0){ge=Bc;return}if(q_(),xt(),le>0){ge=Bc;return}function o(){b(!ud),ud=!0,t.calledRun=!0,!T&&(tt(),ue?.(t),t.onRuntimeInitialized?.(),Y("onRuntimeInitialized"),b(!t._main,'compiled without a main, but one is present. if you added it from JS, use Module["onRuntimeInitialized"]'),re())}t.setStatus?(t.setStatus("Running..."),setTimeout(()=>{setTimeout(()=>t.setStatus(""),1),o()},1)):o(),G()}function Y_(){var o=P,l=E,h=!1;P=E=p=>{h=!0};try{Nc(0),["stdout","stderr"].forEach(p=>{var v=C.analyzePath("/dev/"+p);if(v){var w=v.object,I=w.rdev,D=ce.ttys[I];D?.output?.length&&(h=!0)}})}catch{}P=o,E=l,h&&Ge("stdio streams had content in them that was not flushed. you should set EXIT_RUNTIME to 1 (see the Emscripten FAQ), or make sure to emit a newline when you printf etc.")}function Z_(){if(t.preInit)for(typeof t.preInit=="function"&&(t.preInit=[t.preInit]);t.preInit.length>0;)t.preInit.shift()();Y("preInit")}Z_(),Bc(),qe?e=t:e=new Promise((o,l)=>{ue=o,Ce=l});for(let o of Object.keys(t))o in i||Object.defineProperty(i,o,{configurable:!0,get(){be(`Access to module property ('${o}') is no longer possible via the module constructor argument; Instead, use the result of the module constructor.`)}});return e}),dd=J_;var K_=[1,0,0,0],zc=[1,0,0],kc=[0,1,0],fd=[0,0,1],Dr=(i,e,t,n,r,s,a)=>({p:i,q:K_,axis:e,min:t,max:n,easy:r,pull:s,mass:a}),ha={p:[.2,0,0],z:zc,x:fd},jt={body:{half:[.5,.38],low:.06,high:.8,mass:250},lift:{p:[.12,0,.95],rise:1.7,mass:30},chain:[Dr([0,0,0],fd,-6.2,6.2,0,0,9),Dr([0,0,.05],kc,-2,2.2,-.5,3e-4,8),Dr([0,0,.62],kc,-.2,2.9,1.9,3e-4,6),Dr([.3,0,0],zc,-3,3,0,.003,4),Dr([.28,0,0],kc,-2.3,2.3,0,0,3),Dr([.06,0,0],zc,-6.2,6.2,0,4e-4,3)],tips:{stud:ha,board:ha,screw:ha,finish:ha},slots:{board:{p:[-.42,0,.95],yaw:Math.PI,pitch:-.1},stud:{p:[.1,.36,.86],yaw:0,pitch:-Math.PI/2}},fold:{r:.42,z:.3,pitch:-.5},stand:{out:.95,ahead:.12},far:1.35};var Ns=(i,e)=>{let[t,n,r,s]=i,a=2*(r*e[2]-s*e[1]),c=2*(s*e[0]-n*e[2]),u=2*(n*e[1]-r*e[0]);return[e[0]+t*a+r*u-s*c,e[1]+t*c+s*a-n*u,e[2]+t*u+n*c-r*a]},pd=(i,e)=>[i[0]*e[0]-i[1]*e[1]-i[2]*e[2]-i[3]*e[3],i[0]*e[1]+i[1]*e[0]+i[2]*e[3]-i[3]*e[2],i[0]*e[2]-i[1]*e[3]+i[2]*e[0]+i[3]*e[1],i[0]*e[3]+i[1]*e[2]-i[2]*e[1]+i[3]*e[0]],Fr=(i,e)=>[i[1]*e[2]-i[2]*e[1],i[2]*e[0]-i[0]*e[2],i[0]*e[1]-i[1]*e[0]],md=(i,e)=>[i[0]+e[0],i[1]+e[1],i[2]+e[2]],gd=(i,e,t)=>Math.min(t,Math.max(e,i));function Hc(i,e,t){let n=[0,0,0],r=[1,0,0,0],s=[],a=[];return i.forEach((c,u)=>{n=md(n,Ns(r,c.p)),r=pd(r,c.q),s.push(n),a.push(Ns(r,c.axis));let d=Math.sin(t[u]/2);r=pd(r,[Math.cos(t[u]/2),c.axis[0]*d,c.axis[1]*d,c.axis[2]*d])}),{at:s,axis:a,p:md(n,Ns(r,e.p)),z:Ns(r,e.z),x:Ns(r,e.x)}}function _d(i,e,t,n,r,s,a=4){let c=i.length,u=Fr(r,s),d=Array.from({length:c},()=>new Float64Array(c+1)),f=.3,g=0;for(let m=0;m<a;m++){let _=Hc(i,e,t),x=[n[0]-_.p[0],n[1]-_.p[1],n[2]-_.p[2]];g=Math.hypot(...x);let R=Math.min(1,.12/(g||1)),M=Fr(_.x,s),S=Fr(Fr(_.z,_.x),u),A=Fr(_.z,r),P=[...x.map(T=>T*R),...M.map((T,y)=>(T+S[y]+A[y])*.5*f)],E=_.at.map((T,y)=>{let b=_.axis[y];return[...Fr(b,[_.p[0]-T[0],_.p[1]-T[1],_.p[2]-T[2]]),b[0]*f,b[1]*f,b[2]*f]});for(let T=0;T<c;T++){for(let y=0;y<c;y++){let b=0;for(let B=0;B<6;B++)b+=E[T][B]*E[y][B];d[T][y]=b}d[T][T]+=4e-4+i[T].pull,d[T][c]=i[T].pull*(i[T].easy-t[T]);for(let y=0;y<6;y++)d[T][c]+=E[T][y]*P[y]}for(let T=0;T<c;T++)for(let y=T+1;y<c;y++){let b=d[y][T]/d[T][T];for(let B=T;B<=c;B++)d[y][B]-=b*d[T][B]}let F=new Float64Array(c);for(let T=c-1;T>=0;T--){let y=d[T][c];for(let b=T+1;b<c;b++)y-=d[T][b]*F[b];F[T]=y/d[T][T]}for(let T=0;T<c;T++)t[T]=gd(t[T]+gd(F[T],-.25,.25),i[T].min,i[T].max)}return g}var fa=.005,j_=.85,Q_=6,da=(i,e,t)=>Math.min(t,Math.max(e,i)),Gc=i=>Math.atan2(Math.sin(i),Math.cos(i));function ev(i){let e=g=>`${Math.cos(g/2)} 0 0 ${Math.sin(g/2)}`,{body:t,lift:n,chain:r}=jt,[s,a]=t.half,c=r.length,u=i.map((g,m)=>`<body name="prop${m}" pos="${g.x} ${g.y} ${g.z+.002}" quat="${e(g.yaw)}"><freejoint/><geom type="${g.kind==="bucket"?"cylinder":"box"}" size="${g.size.join(" ")}" mass="${g.mass}" contype="2" conaffinity="7" friction="0.45 0.01 0.001" condim="4" solref="0.012 1"/></body>`).join(""),d=[[1,1],[1,-1],[-1,1],[-1,-1]].map(([g,m])=>`<body pos="${g*s*.8} ${m*a*.75} 0.05"><joint type="slide" axis="0 0 1" stiffness="42000" damping="2600" range="-0.05 0.05" springref="-0.018"/><geom type="sphere" size="0.05" mass="2" contype="0" conaffinity="1" condim="1" priority="2"/></body>`).join(""),f=r.reduceRight((g,m,_)=>{let x=r[_+1]?.p??jt.tips.stud.p,R=x.map(P=>P/2),M=Math.max(.12,Math.hypot(...x)),S=m.mass,A=S*(M*M/12+.004);return`<body name="link${_+1}" gravcomp="1" pos="${m.p.join(" ")}" quat="${m.q.join(" ")}"><inertial mass="${S}" pos="${R.join(" ")}" diaginertia="${A} ${A} ${A}"/><joint name="joint${_+1}" axis="${m.axis.join(" ")}" armature="0.4" damping="3"/>${g}</body>`},`<body name="hand"><geom type="sphere" size="0.07" pos="${jt.tips.stud.p.map(g=>g*.7).join(" ")}" mass="1" contype="4" conaffinity="0"/></body><body name="load" gravcomp="0"><geom name="load" type="sphere" size="0.05" pos="${jt.tips.board.p.join(" ")}" mass="0.05" contype="0" conaffinity="0"/></body>`);return`<mujoco><compiler angle="radian" autolimits="true"/><option timestep="${fa}" integrator="implicitfast" iterations="30" ls_iterations="20"><flag sleep="enable"/></option><worldbody>
    <geom name="floor" type="plane" size="0 0 .01" contype="1" conaffinity="0" friction="0.7"/>
    <body name="base"><freejoint/><geom name="body" type="box" size="${s} ${a} ${(t.high-t.low)/2}" pos="0 0 ${(t.high+t.low)/2}" mass="${t.mass}" contype="2" conaffinity="3" friction="0.3"/>${d}
      <body name="deck" pos="${n.p.join(" ")}"><joint name="lift" type="slide" axis="0 0 1" range="-0.02 ${n.rise}" armature="4"/><geom type="sphere" size="0.15" mass="${n.mass}" contype="0" conaffinity="0"/>${f}</body></body>
    ${u}</worldbody><actuator><position joint="lift" kp="45000" kv="4200" forcerange="-7000 7000"/>
    ${r.map((g,m)=>{let _=[9e3,9e3,7e3,4e3,4e3,2e3,2e3][m];return`<position joint="joint${m+1}" kp="${_}" kv="${_*.06}"/>`}).join("")}</actuator></mujoco>`}var tv=.06;function vd(i,e){let t=i.MjModel.from_xml_string(ev(e)),n=new i.MjData(t),r=jt.chain.length,s=(U,G)=>{let O=t[U](G),X=O.id;return O.delete(),X},a=U=>s("body",U),c=a("base"),u=a("deck"),d=a("load"),f=s("geom","body"),g=t.jnt("joint1"),m=t.jnt_qposadr[g.id];g.delete();let _=t.jnt("lift"),x=t.jnt_qposadr[_.id];_.delete();let R=Float64Array.from(jt.chain,U=>U.easy),M=Float64Array.from(R),S=jt.body.mass+jt.lift.mass+jt.chain.reduce((U,G)=>U+G.mass,0)+9,A={x:0,y:0,heading:0,vx:0,vy:0},P={x:0,y:0,heading:0,lift:0,speed:0,off:0},E=0,F=0;function T(){let U=n.qpos,G=n.qvel;P.x=U[0],P.y=U[1],P.speed=Math.hypot(G[0],G[1]),P.lift=U[x],P.heading=Math.atan2(2*(U[3]*U[6]+U[4]*U[5]),1-2*(U[5]**2+U[6]**2))}function y(){let U=n.xfrc_applied,G=c*6,O=n.qpos,X=n.qvel,V=Math.hypot(A.vx,A.vy),$=V>Q_;if(t.geom_contype[f]=t.geom_conaffinity[f]=$?0:2,$||Math.hypot(A.x-O[0],A.y-O[1])>2.5){O[0]=A.x,O[1]=A.y,O[3]=Math.cos(A.heading/2),O[4]=O[5]=0,O[6]=Math.sin(A.heading/2),X[0]=A.vx,X[1]=A.vy,X[3]=X[4]=X[5]=0,U.fill(0,G,G+6);return}let Y=j_*S*9.81,W=(ue,Ce,Ye)=>A[Ce]+da((A[ue]-O[ue==="x"?0:1])*7,-1.2,1.2)-Ye,te=S*16*W("x","vx",X[0]),ie=S*16*W("y","vy",X[1]),Z=Math.hypot(te,ie)/Y;Z>1&&(te/=Z,ie/=Z);let he=n.xipos,Me=he[c*3+2],$e=da(Gc(A.heading-P.heading)*6,-3,3)-X[5];U[G]=te,U[G+1]=ie,U[G+2]=0,U[G+3]=Me*ie,U[G+4]=-Me*te,U[G+5]=da(S*.35*16*$e,-900,900)}let b={model:t,data:n,state:P,lead:A,firstProp:e.length?a("prop0"):-1,ids:{base:c,deck:u,first:a("link1"),last:a(`link${r}`)},aim:{tip:jt.tips.stud,p:[.4,0,.3],z:[1,0,0],x:[0,0,1],lift:0},before:()=>{},place(U,G,O){i.mj_resetData(t,n),n.qpos.set([U,G,0,Math.cos(O/2),0,0,Math.sin(O/2)]),Object.assign(A,{x:U,y:G,heading:O,vx:0,vy:0});for(let X=0;X<r;X++)n.qpos[m+X]=R[X],n.ctrl[1+X]=R[X];i.mj_forward(t,n),T()},step(U){for(F=Math.min(F+U,.05);F>=fa;){if(F-=fa,E++%2===0){let G=2*fa,{tip:O,p:X,z:V,x:$}=b.aim;b.before(G),y(),P.off=_d(jt.chain,O,R,X,V,$);for(let Y=0;Y<r;Y++)n.ctrl[1+Y]=R[Y]+da((R[Y]-M[Y])/G,-6,6)*tv,M[Y]=R[Y];n.ctrl[0]=b.aim.lift}i.mj_step(t,n),T()}},carry(U){t.body_mass[d]={stud:2.4,board:11}[U]??.05},onDeck(U,G){let O=n.xpos,X=n.xmat,V=u*3,$=u*9,Y=[U[0]-O[V],U[1]-O[V+1],U[2]-O[V+2]],W=te=>[0,1,2].map(ie=>X[$+ie]*te[0]+X[$+3+ie]*te[1]+X[$+6+ie]*te[2]);return{p:W(Y),d:W(G)}},fromBase(U,G){let O=n.xpos,X=n.xmat,V=c*3,$=c*9,Y=W=>[0,3,6].map(te=>X[$+te]*W[0]+X[$+te+1]*W[1]+X[$+te+2]*W[2]);return{p:Y(U).map((W,te)=>W+O[V+te]),d:Y(G)}},point(U,G=[0,0,0]){let O=n.xpos,X=n.xmat,V=U*3,$=U*9;return[0,1,2].map(Y=>O[V+Y]+X[$+Y*3]*G[0]+X[$+Y*3+1]*G[1]+X[$+Y*3+2]*G[2])}},B=Hc(jt.chain,jt.tips.stud,R);return Object.assign(b.aim,{p:B.p,z:B.z,x:B.x}),b}var nf=0,Au=1,rf=2;var Mr=1,sf=2,fs=3,er=0,gn=1,cn=2,Sr=0,ps=1,Ru=2,Cu=3,Pu=4,of=5;var br=100,af=101,lf=102,cf=103,uf=104,hf=200,df=201,ff=202,pf=203,Iu=204,Lu=205,mf=206,gf=207,_f=208,vf=209,xf=210,yf=211,Mf=212,Sf=213,bf=214,Wa=0,Xa=1,$a=2,Jr=3,qa=4,Ya=5,Za=6,Ja=7,bl=0,wf=1,Ef=2,vi=0,Du=1,Fu=2,Nu=3,Ao=4,Uu=5,Ou=6,Bu=7;var ku=300,Ui=301,tr=302,Ro=303,Co=304,Ka=1e3,ci=1001,ja=1002,en=1003,wl=1004;var zu=1005;var wn=1006,Tf=1007;var wr=1008;var Cn=1009,Hu=1010,Gu=1011,ms=1012,El=1013,Kn=1014,Rn=1015,jn=1016,Tl=1017,Al=1018,Er=1020,Vu=35902,Wu=35899,Xu=1021,$u=1022,Qn=1023,di=1026,xi=1027,Rl=1028,Cl=1029,nr=1030,Pl=1031;var Il=1033,Po=33776,Io=33777,Lo=33778,Do=33779,Ll=35840,Dl=35841,Fl=35842,Nl=35843,Ul=36196,Ol=37492,Bl=37496,kl=37488,zl=37489,Fo=37490,Hl=37491,Gl=37808,Vl=37809,Wl=37810,Xl=37811,$l=37812,ql=37813,Yl=37814,Zl=37815,Jl=37816,Kl=37817,jl=37818,Ql=37819,ec=37820,tc=37821,nc=36492,ic=36494,rc=36495,sc=36283,oc=36284,No=36285,ac=36286;var qs=2300,Qa=2301,Ga=2302,pu=2303,mu=2400,gu=2401,_u=2402;var Af=3200;var Uo=0,Rf=1,Oi="",Dn="srgb",Ys="srgb-linear",Zs="linear",Gt="srgb";var Va=7680;var Cf=519,Pf=512,If=513,Lf=514,qu=515,Df=516,Ff=517,Yu=518,Zu=519,Nf=35044;var Ju="300 es",Hn=2e3,Kr=2001;function nv(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var iv={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(iv.Float16Array=Float16Array);function rv(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Js(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Uf(){let i=Js("canvas");return i.style.display="block",i}var xd={},jr=null;function Ku(...i){let e="THREE."+i.shift();jr?jr("log",e,...i):console.log(e,...i)}function Of(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function vt(...i){i=Of(i);let e="THREE."+i.shift();if(jr)jr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function mt(...i){i=Of(i);let e="THREE."+i.shift();if(jr)jr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function ui(...i){let e=i.join(" ");e in xd||(xd[e]=!0,vt(...i))}function Bf(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var kf={[Wa]:Wa,[$a]:Za,[qa]:qa,[Jr]:Ya,[Xa]:Xa,[Za]:$a,[Ja]:Ja,[Ya]:Jr},fi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},_n=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],yd=1234567,Vs=Math.PI/180,Qr=180/Math.PI;function Tr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(_n[i&255]+_n[i>>8&255]+_n[i>>16&255]+_n[i>>24&255]+"-"+_n[e&255]+_n[e>>8&255]+"-"+_n[e>>16&15|64]+_n[e>>24&255]+"-"+_n[t&63|128]+_n[t>>8&255]+"-"+_n[t>>16&255]+_n[t>>24&255]+_n[n&255]+_n[n>>8&255]+_n[n>>16&255]+_n[n>>24&255]).toLowerCase()}function Rt(i,e,t){return Math.max(e,Math.min(t,i))}function ju(i,e){return(i%e+e)%e}function sv(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function ov(i,e,t){return i!==e?(t-i)/(e-i):0}function Ws(i,e,t){return(1-t)*i+t*e}function av(i,e,t,n){return Ws(i,e,1-Math.exp(-t*n))}function lv(i,e=1){return e-Math.abs(ju(i,e*2)-e)}function cv(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function uv(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function hv(i,e){return i+Math.floor(Math.random()*(e-i+1))}function dv(i,e){return i+Math.random()*(e-i)}function fv(i){return i*(.5-Math.random())}function pv(i){i!==void 0&&(yd=i);let e=yd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function mv(i){return i*Vs}function gv(i){return i*Qr}function _v(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function vv(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function Oo(i){return Math.pow(2,Math.floor(Math.log2(i)))}function xv(i,e,t,n,r){let s=Math.cos,a=Math.sin,c=s(t/2),u=a(t/2),d=s((e+n)/2),f=a((e+n)/2),g=s((e-n)/2),m=a((e-n)/2),_=s((n-e)/2),x=a((n-e)/2);switch(r){case"XYX":i.set(c*f,u*g,u*m,c*d);break;case"YZY":i.set(u*m,c*f,u*g,c*d);break;case"ZXZ":i.set(u*g,u*m,c*f,c*d);break;case"XZX":i.set(c*f,u*x,u*_,c*d);break;case"YXY":i.set(u*_,c*f,u*x,c*d);break;case"ZYZ":i.set(u*x,u*_,c*f,c*d);break;default:vt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Qu(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function zf(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Qu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Hf(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Qu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var gs={DEG2RAD:Vs,RAD2DEG:Qr,generateUUID:Tr,clamp:Rt,euclideanModulo:ju,mapLinear:sv,inverseLerp:ov,lerp:Ws,damp:av,pingpong:lv,smoothstep:cv,smootherstep:uv,randInt:hv,randFloat:dv,randFloatSpread:fv,seededRandom:pv,degToRad:mv,radToDeg:gv,isPowerOfTwo:_v,ceilPowerOfTwo:vv,floorPowerOfTwo:Oo,setQuaternionFromProperEuler:xv,normalize:Hf,denormalize:zf},Re=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Rt(this.x,e.x,t.x),this.y=Rt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Rt(this.x,e,t),this.y=Rt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Rt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*r+e.x,this.y=s*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},En=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,a,c){let u=n[r+0],d=n[r+1],f=n[r+2],g=n[r+3],m=s[a+0],_=s[a+1],x=s[a+2],R=s[a+3];if(g!==R||u!==m||d!==_||f!==x){let M=u*m+d*_+f*x+g*R;M<0&&(m=-m,_=-_,x=-x,R=-R,M=-M);let S=1-c;if(M<.9995){let A=Math.acos(M),P=Math.sin(A);S=Math.sin(S*A)/P,c=Math.sin(c*A)/P,u=u*S+m*c,d=d*S+_*c,f=f*S+x*c,g=g*S+R*c}else{u=u*S+m*c,d=d*S+_*c,f=f*S+x*c,g=g*S+R*c;let A=1/Math.sqrt(u*u+d*d+f*f+g*g);u*=A,d*=A,f*=A,g*=A}}e[t]=u,e[t+1]=d,e[t+2]=f,e[t+3]=g}static multiplyQuaternionsFlat(e,t,n,r,s,a){let c=n[r],u=n[r+1],d=n[r+2],f=n[r+3],g=s[a],m=s[a+1],_=s[a+2],x=s[a+3];return e[t]=c*x+f*g+u*_-d*m,e[t+1]=u*x+f*m+d*g-c*_,e[t+2]=d*x+f*_+c*m-u*g,e[t+3]=f*x-c*g-u*m-d*_,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,a=e._order,c=Math.cos,u=Math.sin,d=c(n/2),f=c(r/2),g=c(s/2),m=u(n/2),_=u(r/2),x=u(s/2);switch(a){case"XYZ":this._x=m*f*g+d*_*x,this._y=d*_*g-m*f*x,this._z=d*f*x+m*_*g,this._w=d*f*g-m*_*x;break;case"YXZ":this._x=m*f*g+d*_*x,this._y=d*_*g-m*f*x,this._z=d*f*x-m*_*g,this._w=d*f*g+m*_*x;break;case"ZXY":this._x=m*f*g-d*_*x,this._y=d*_*g+m*f*x,this._z=d*f*x+m*_*g,this._w=d*f*g-m*_*x;break;case"ZYX":this._x=m*f*g-d*_*x,this._y=d*_*g+m*f*x,this._z=d*f*x-m*_*g,this._w=d*f*g+m*_*x;break;case"YZX":this._x=m*f*g+d*_*x,this._y=d*_*g+m*f*x,this._z=d*f*x-m*_*g,this._w=d*f*g-m*_*x;break;case"XZY":this._x=m*f*g-d*_*x,this._y=d*_*g-m*f*x,this._z=d*f*x+m*_*g,this._w=d*f*g+m*_*x;break;default:vt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],a=t[1],c=t[5],u=t[9],d=t[2],f=t[6],g=t[10],m=n+c+g;if(m>0){let _=.5/Math.sqrt(m+1);this._w=.25/_,this._x=(f-u)*_,this._y=(s-d)*_,this._z=(a-r)*_}else if(n>c&&n>g){let _=2*Math.sqrt(1+n-c-g);this._w=(f-u)/_,this._x=.25*_,this._y=(r+a)/_,this._z=(s+d)/_}else if(c>g){let _=2*Math.sqrt(1+c-n-g);this._w=(s-d)/_,this._x=(r+a)/_,this._y=.25*_,this._z=(u+f)/_}else{let _=2*Math.sqrt(1+g-n-c);this._w=(a-r)/_,this._x=(s+d)/_,this._y=(u+f)/_,this._z=.25*_}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Rt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,a=e._w,c=t._x,u=t._y,d=t._z,f=t._w;return this._x=n*f+a*c+r*d-s*u,this._y=r*f+a*u+s*c-n*d,this._z=s*f+a*d+n*u-r*c,this._w=a*f-n*c-r*u-s*d,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,s=e._z,a=e._w,c=this.dot(e);c<0&&(n=-n,r=-r,s=-s,a=-a,c=-c);let u=1-t;if(c<.9995){let d=Math.acos(c),f=Math.sin(d);u=Math.sin(u*d)/f,t=Math.sin(t*d)/f,this._x=this._x*u+n*t,this._y=this._y*u+r*t,this._z=this._z*u+s*t,this._w=this._w*u+a*t,this._onChangeCallback()}else this._x=this._x*u+n*t,this._y=this._y*u+r*t,this._z=this._z*u+s*t,this._w=this._w*u+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},J=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Md.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Md.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,a=e.y,c=e.z,u=e.w,d=2*(a*r-c*n),f=2*(c*t-s*r),g=2*(s*n-a*t);return this.x=t+u*d+a*g-c*f,this.y=n+u*f+c*d-s*g,this.z=r+u*g+s*f-a*d,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Rt(this.x,e.x,t.x),this.y=Rt(this.y,e.y,t.y),this.z=Rt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Rt(this.x,e,t),this.y=Rt(this.y,e,t),this.z=Rt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,a=t.x,c=t.y,u=t.z;return this.x=r*u-s*c,this.y=s*a-n*u,this.z=n*c-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Vc.copy(this).projectOnVector(e),this.sub(Vc)}reflect(e){return this.sub(Vc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Rt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Vc=new J,Md=new En,St=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,s,a,c,u,d){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,c,u,d)}set(e,t,n,r,s,a,c,u,d){let f=this.elements;return f[0]=e,f[1]=r,f[2]=c,f[3]=t,f[4]=s,f[5]=u,f[6]=n,f[7]=a,f[8]=d,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],c=n[3],u=n[6],d=n[1],f=n[4],g=n[7],m=n[2],_=n[5],x=n[8],R=r[0],M=r[3],S=r[6],A=r[1],P=r[4],E=r[7],F=r[2],T=r[5],y=r[8];return s[0]=a*R+c*A+u*F,s[3]=a*M+c*P+u*T,s[6]=a*S+c*E+u*y,s[1]=d*R+f*A+g*F,s[4]=d*M+f*P+g*T,s[7]=d*S+f*E+g*y,s[2]=m*R+_*A+x*F,s[5]=m*M+_*P+x*T,s[8]=m*S+_*E+x*y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],c=e[5],u=e[6],d=e[7],f=e[8];return t*a*f-t*c*d-n*s*f+n*c*u+r*s*d-r*a*u}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],c=e[5],u=e[6],d=e[7],f=e[8],g=f*a-c*d,m=c*u-f*s,_=d*s-a*u,x=t*g+n*m+r*_;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let R=1/x;return e[0]=g*R,e[1]=(r*d-f*n)*R,e[2]=(c*n-r*a)*R,e[3]=m*R,e[4]=(f*t-r*u)*R,e[5]=(r*s-c*t)*R,e[6]=_*R,e[7]=(n*u-d*t)*R,e[8]=(a*t-n*s)*R,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,a,c){let u=Math.cos(s),d=Math.sin(s);return this.set(n*u,n*d,-n*(u*a+d*c)+a+e,-r*d,r*u,-r*(-d*a+u*c)+c+t,0,0,1),this}scale(e,t){return ui("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Wc.makeScale(e,t)),this}rotate(e){return ui("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Wc.makeRotation(-e)),this}translate(e,t){return ui("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Wc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Wc=new St,Sd=new St().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),bd=new St().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function yv(){let i={enabled:!0,workingColorSpace:Ys,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===Gt&&(r.r=Ii(r.r),r.g=Ii(r.g),r.b=Ii(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Gt&&(r.r=Zr(r.r),r.g=Zr(r.g),r.b=Zr(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Oi?Zs:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ys]:{primaries:e,whitePoint:n,transfer:Zs,toXYZ:Sd,fromXYZ:bd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Dn},outputColorSpaceConfig:{drawingBufferColorSpace:Dn}},[Dn]:{primaries:e,whitePoint:n,transfer:Gt,toXYZ:Sd,fromXYZ:bd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Dn}}}),i}var Dt=yv();function Ii(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Zr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Nr,el=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Nr===void 0&&(Nr=Js("canvas")),Nr.width=e.width,Nr.height=e.height;let r=Nr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=Nr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Js("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Ii(s[a]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ii(t[n]/255)*255):t[n]=Ii(t[n]);return{data:t,width:e.width,height:e.height}}else return vt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Mv=0,es=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Mv++}),this.uuid=Tr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,c=r.length;a<c;a++)r[a].isDataTexture?s.push(Xc(r[a].image)):s.push(Xc(r[a]))}else s=Xc(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function Xc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?el.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(vt("Texture: Unable to serialize Texture."),{})}var Sv=0,$c=new J,Tn=class i extends fi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ci,r=ci,s=wn,a=wr,c=Qn,u=Cn,d=i.DEFAULT_ANISOTROPY,f=Oi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Sv++}),this.uuid=Tr(),this.name="",this.source=new es(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=d,this.format=c,this.internalFormat=null,this.type=u,this.offset=new Re(0,0),this.repeat=new Re(1,1),this.center=new Re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new St,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize($c).x}get height(){return this.source.getSize($c).y}get depth(){return this.source.getSize($c).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){vt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){vt(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ku)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ka:e.x=e.x-Math.floor(e.x);break;case ci:e.x=e.x<0?0:1;break;case ja:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ka:e.y=e.y-Math.floor(e.y);break;case ci:e.y=e.y<0?0:1;break;case ja:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Tn.DEFAULT_IMAGE=null;Tn.DEFAULT_MAPPING=ku;Tn.DEFAULT_ANISOTROPY=1;var Xt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Rt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,u=e.elements,d=u[0],f=u[4],g=u[8],m=u[1],_=u[5],x=u[9],R=u[2],M=u[6],S=u[10];if(Math.abs(f-m)<.01&&Math.abs(g-R)<.01&&Math.abs(x-M)<.01){if(Math.abs(f+m)<.1&&Math.abs(g+R)<.1&&Math.abs(x+M)<.1&&Math.abs(d+_+S-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let P=(d+1)/2,E=(_+1)/2,F=(S+1)/2,T=(f+m)/4,y=(g+R)/4,b=(x+M)/4;return P>E&&P>F?P<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(P),r=T/n,s=y/n):E>F?E<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(E),n=T/r,s=b/r):F<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(F),n=y/s,r=b/s),this.set(n,r,s,t),this}let A=Math.sqrt((M-x)*(M-x)+(g-R)*(g-R)+(m-f)*(m-f));return Math.abs(A)<.001&&(A=1),this.x=(M-x)/A,this.y=(g-R)/A,this.z=(m-f)/A,this.w=Math.acos((d+_+S-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Rt(this.x,e.x,t.x),this.y=Rt(this.y,e.y,t.y),this.z=Rt(this.z,e.z,t.z),this.w=Rt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Rt(this.x,e,t),this.y=Rt(this.y,e,t),this.z=Rt(this.z,e,t),this.w=Rt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},tl=class extends fi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:wn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Xt(0,0,e,t),this.scissorTest=!1,this.viewport=new Xt(0,0,e,t),this.textures=[];let r=n.count;for(let s=0;s<r;s++)this.textures[s]=new Tn({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:wn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,a=this.textures.length;s<a;s++){let c=this.textures[s],u=c.images?c.images[0]:c.image;u.width=e,u.height=t,u.depth=n,c.isData3DTexture!==!0&&(c.isArrayTexture=u.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new es(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Nn=class extends tl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ks=class extends Tn{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=en,this.minFilter=en,this.wrapR=ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var nl=class extends Tn{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=en,this.minFilter=en,this.wrapR=ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var gt=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,s,a,c,u,d,f,g,m,_,x,R,M){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,c,u,d,f,g,m,_,x,R,M)}set(e,t,n,r,s,a,c,u,d,f,g,m,_,x,R,M){let S=this.elements;return S[0]=e,S[4]=t,S[8]=n,S[12]=r,S[1]=s,S[5]=a,S[9]=c,S[13]=u,S[2]=d,S[6]=f,S[10]=g,S[14]=m,S[3]=_,S[7]=x,S[11]=R,S[15]=M,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/Ur.setFromMatrixColumn(e,0).length(),s=1/Ur.setFromMatrixColumn(e,1).length(),a=1/Ur.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,a=Math.cos(n),c=Math.sin(n),u=Math.cos(r),d=Math.sin(r),f=Math.cos(s),g=Math.sin(s);if(e.order==="XYZ"){let m=a*f,_=a*g,x=c*f,R=c*g;t[0]=u*f,t[4]=-u*g,t[8]=d,t[1]=_+x*d,t[5]=m-R*d,t[9]=-c*u,t[2]=R-m*d,t[6]=x+_*d,t[10]=a*u}else if(e.order==="YXZ"){let m=u*f,_=u*g,x=d*f,R=d*g;t[0]=m+R*c,t[4]=x*c-_,t[8]=a*d,t[1]=a*g,t[5]=a*f,t[9]=-c,t[2]=_*c-x,t[6]=R+m*c,t[10]=a*u}else if(e.order==="ZXY"){let m=u*f,_=u*g,x=d*f,R=d*g;t[0]=m-R*c,t[4]=-a*g,t[8]=x+_*c,t[1]=_+x*c,t[5]=a*f,t[9]=R-m*c,t[2]=-a*d,t[6]=c,t[10]=a*u}else if(e.order==="ZYX"){let m=a*f,_=a*g,x=c*f,R=c*g;t[0]=u*f,t[4]=x*d-_,t[8]=m*d+R,t[1]=u*g,t[5]=R*d+m,t[9]=_*d-x,t[2]=-d,t[6]=c*u,t[10]=a*u}else if(e.order==="YZX"){let m=a*u,_=a*d,x=c*u,R=c*d;t[0]=u*f,t[4]=R-m*g,t[8]=x*g+_,t[1]=g,t[5]=a*f,t[9]=-c*f,t[2]=-d*f,t[6]=_*g+x,t[10]=m-R*g}else if(e.order==="XZY"){let m=a*u,_=a*d,x=c*u,R=c*d;t[0]=u*f,t[4]=-g,t[8]=d*f,t[1]=m*g+R,t[5]=a*f,t[9]=_*g-x,t[2]=x*g-_,t[6]=c*f,t[10]=R*g+m}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(bv,e,wv)}lookAt(e,t,n){let r=this.elements;return In.subVectors(e,t),In.lengthSq()===0&&(In.z=1),In.normalize(),Wi.crossVectors(n,In),Wi.lengthSq()===0&&(Math.abs(n.z)===1?In.x+=1e-4:In.z+=1e-4,In.normalize(),Wi.crossVectors(n,In)),Wi.normalize(),pa.crossVectors(In,Wi),r[0]=Wi.x,r[4]=pa.x,r[8]=In.x,r[1]=Wi.y,r[5]=pa.y,r[9]=In.y,r[2]=Wi.z,r[6]=pa.z,r[10]=In.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],c=n[4],u=n[8],d=n[12],f=n[1],g=n[5],m=n[9],_=n[13],x=n[2],R=n[6],M=n[10],S=n[14],A=n[3],P=n[7],E=n[11],F=n[15],T=r[0],y=r[4],b=r[8],B=r[12],U=r[1],G=r[5],O=r[9],X=r[13],V=r[2],$=r[6],Y=r[10],W=r[14],te=r[3],ie=r[7],Z=r[11],he=r[15];return s[0]=a*T+c*U+u*V+d*te,s[4]=a*y+c*G+u*$+d*ie,s[8]=a*b+c*O+u*Y+d*Z,s[12]=a*B+c*X+u*W+d*he,s[1]=f*T+g*U+m*V+_*te,s[5]=f*y+g*G+m*$+_*ie,s[9]=f*b+g*O+m*Y+_*Z,s[13]=f*B+g*X+m*W+_*he,s[2]=x*T+R*U+M*V+S*te,s[6]=x*y+R*G+M*$+S*ie,s[10]=x*b+R*O+M*Y+S*Z,s[14]=x*B+R*X+M*W+S*he,s[3]=A*T+P*U+E*V+F*te,s[7]=A*y+P*G+E*$+F*ie,s[11]=A*b+P*O+E*Y+F*Z,s[15]=A*B+P*X+E*W+F*he,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],a=e[1],c=e[5],u=e[9],d=e[13],f=e[2],g=e[6],m=e[10],_=e[14],x=e[3],R=e[7],M=e[11],S=e[15],A=u*_-d*m,P=c*_-d*g,E=c*m-u*g,F=a*_-d*f,T=a*m-u*f,y=a*g-c*f;return t*(R*A-M*P+S*E)-n*(x*A-M*F+S*T)+r*(x*P-R*F+S*y)-s*(x*E-R*T+M*y)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[1],a=e[5],c=e[9],u=e[2],d=e[6],f=e[10];return t*(a*f-c*d)-n*(s*f-c*u)+r*(s*d-a*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],c=e[5],u=e[6],d=e[7],f=e[8],g=e[9],m=e[10],_=e[11],x=e[12],R=e[13],M=e[14],S=e[15],A=t*c-n*a,P=t*u-r*a,E=t*d-s*a,F=n*u-r*c,T=n*d-s*c,y=r*d-s*u,b=f*R-g*x,B=f*M-m*x,U=f*S-_*x,G=g*M-m*R,O=g*S-_*R,X=m*S-_*M,V=A*X-P*O+E*G+F*U-T*B+y*b;if(V===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let $=1/V;return e[0]=(c*X-u*O+d*G)*$,e[1]=(r*O-n*X-s*G)*$,e[2]=(R*y-M*T+S*F)*$,e[3]=(m*T-g*y-_*F)*$,e[4]=(u*U-a*X-d*B)*$,e[5]=(t*X-r*U+s*B)*$,e[6]=(M*E-x*y-S*P)*$,e[7]=(f*y-m*E+_*P)*$,e[8]=(a*O-c*U+d*b)*$,e[9]=(n*U-t*O-s*b)*$,e[10]=(x*T-R*E+S*A)*$,e[11]=(g*E-f*T-_*A)*$,e[12]=(c*B-a*G-u*b)*$,e[13]=(t*G-n*B+r*b)*$,e[14]=(R*P-x*F-M*A)*$,e[15]=(f*F-g*P+m*A)*$,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,a=e.x,c=e.y,u=e.z,d=s*a,f=s*c;return this.set(d*a+n,d*c-r*u,d*u+r*c,0,d*c+r*u,f*c+n,f*u-r*a,0,d*u-r*c,f*u+r*a,s*u*u+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,a){return this.set(1,n,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,a=t._y,c=t._z,u=t._w,d=s+s,f=a+a,g=c+c,m=s*d,_=s*f,x=s*g,R=a*f,M=a*g,S=c*g,A=u*d,P=u*f,E=u*g,F=n.x,T=n.y,y=n.z;return r[0]=(1-(R+S))*F,r[1]=(_+E)*F,r[2]=(x-P)*F,r[3]=0,r[4]=(_-E)*T,r[5]=(1-(m+S))*T,r[6]=(M+A)*T,r[7]=0,r[8]=(x+P)*y,r[9]=(M-A)*y,r[10]=(1-(m+R))*y,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let a=Ur.set(r[0],r[1],r[2]).length(),c=Ur.set(r[4],r[5],r[6]).length(),u=Ur.set(r[8],r[9],r[10]).length();s<0&&(a=-a),Xn.copy(this);let d=1/a,f=1/c,g=1/u;return Xn.elements[0]*=d,Xn.elements[1]*=d,Xn.elements[2]*=d,Xn.elements[4]*=f,Xn.elements[5]*=f,Xn.elements[6]*=f,Xn.elements[8]*=g,Xn.elements[9]*=g,Xn.elements[10]*=g,t.setFromRotationMatrix(Xn),n.x=a,n.y=c,n.z=u,this}makePerspective(e,t,n,r,s,a,c=Hn,u=!1){let d=this.elements,f=2*s/(t-e),g=2*s/(n-r),m=(t+e)/(t-e),_=(n+r)/(n-r),x,R;if(u)x=s/(a-s),R=a*s/(a-s);else if(c===Hn)x=-(a+s)/(a-s),R=-2*a*s/(a-s);else if(c===Kr)x=-a/(a-s),R=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+c);return d[0]=f,d[4]=0,d[8]=m,d[12]=0,d[1]=0,d[5]=g,d[9]=_,d[13]=0,d[2]=0,d[6]=0,d[10]=x,d[14]=R,d[3]=0,d[7]=0,d[11]=-1,d[15]=0,this}makeOrthographic(e,t,n,r,s,a,c=Hn,u=!1){let d=this.elements,f=2/(t-e),g=2/(n-r),m=-(t+e)/(t-e),_=-(n+r)/(n-r),x,R;if(u)x=1/(a-s),R=a/(a-s);else if(c===Hn)x=-2/(a-s),R=-(a+s)/(a-s);else if(c===Kr)x=-1/(a-s),R=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+c);return d[0]=f,d[4]=0,d[8]=0,d[12]=m,d[1]=0,d[5]=g,d[9]=0,d[13]=_,d[2]=0,d[6]=0,d[10]=x,d[14]=R,d[3]=0,d[7]=0,d[11]=0,d[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ur=new J,Xn=new gt,bv=new J(0,0,0),wv=new J(1,1,1),Wi=new J,pa=new J,In=new J,wd=new gt,Ed=new En,pi=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],a=r[4],c=r[8],u=r[1],d=r[5],f=r[9],g=r[2],m=r[6],_=r[10];switch(t){case"XYZ":this._y=Math.asin(Rt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,_),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(m,d),this._z=0);break;case"YXZ":this._x=Math.asin(-Rt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(c,_),this._z=Math.atan2(u,d)):(this._y=Math.atan2(-g,s),this._z=0);break;case"ZXY":this._x=Math.asin(Rt(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-g,_),this._z=Math.atan2(-a,d)):(this._y=0,this._z=Math.atan2(u,s));break;case"ZYX":this._y=Math.asin(-Rt(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(m,_),this._z=Math.atan2(u,s)):(this._x=0,this._z=Math.atan2(-a,d));break;case"YZX":this._z=Math.asin(Rt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(-f,d),this._y=Math.atan2(-g,s)):(this._x=0,this._y=Math.atan2(c,_));break;case"XZY":this._z=Math.asin(-Rt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(m,d),this._y=Math.atan2(c,s)):(this._x=Math.atan2(-f,_),this._y=0);break;default:vt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return wd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(wd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ed.setFromEuler(this),this.setFromQuaternion(Ed,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};pi.DEFAULT_ORDER="XYZ";var ts=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Ev=0,Td=new J,Or=new En,Ti=new gt,ma=new J,Us=new J,Tv=new J,Av=new En,Ad=new J(1,0,0),Rd=new J(0,1,0),Cd=new J(0,0,1),Pd={type:"added"},Rv={type:"removed"},Br={type:"childadded",child:null},qc={type:"childremoved",child:null},Yc=!0,Zc=!0,yn=class i extends fi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ev++}),this.uuid=Tr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new J,t=new pi,n=new En,r=new J(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new gt},normalMatrix:{value:new St}}),this.matrix=new gt,this.matrixWorld=new gt,this.matrixAutoUpdate=Yc,this.matrixWorldAutoUpdate=Zc,this.matrixWorldNeedsUpdate=!1,this.layers=new ts,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Or.setFromAxisAngle(e,t),this.quaternion.multiply(Or),this}rotateOnWorldAxis(e,t){return Or.setFromAxisAngle(e,t),this.quaternion.premultiply(Or),this}rotateX(e){return this.rotateOnAxis(Ad,e)}rotateY(e){return this.rotateOnAxis(Rd,e)}rotateZ(e){return this.rotateOnAxis(Cd,e)}translateOnAxis(e,t){return Td.copy(e).applyQuaternion(this.quaternion),this.position.add(Td.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ad,e)}translateY(e){return this.translateOnAxis(Rd,e)}translateZ(e){return this.translateOnAxis(Cd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ti.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ma.copy(e):ma.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Us.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ti.lookAt(Us,ma,this.up):Ti.lookAt(ma,Us,this.up),this.quaternion.setFromRotationMatrix(Ti),r&&(Ti.extractRotation(r.matrixWorld),Or.setFromRotationMatrix(Ti),this.quaternion.premultiply(Or.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(mt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Pd),Br.child=e,this.dispatchEvent(Br),Br.child=null):mt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Rv),qc.child=e,this.dispatchEvent(qc),qc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ti.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ti.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ti),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Pd),Br.child=e,this.dispatchEvent(Br),Br.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Us,e,Tv),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Us,Av,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*r,s[13]+=n-s[1]*t-s[5]*n-s[9]*r,s[14]+=r-s[2]*t-s[6]*n-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let s=this.children;for(let a=0,c=s.length;a<c;a++)s[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type="InstancedMesh",r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(c=>({...c,boundingBox:c.boundingBox?c.boundingBox.toJSON():void 0,boundingSphere:c.boundingSphere?c.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(c=>({...c})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(c,u){return c[u.uuid]===void 0&&(c[u.uuid]=u.toJSON(e)),u.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let c=this.geometry.parameters;if(c!==void 0&&c.shapes!==void 0){let u=c.shapes;if(Array.isArray(u))for(let d=0,f=u.length;d<f;d++){let g=u[d];s(e.shapes,g)}else s(e.shapes,u)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let c=[];for(let u=0,d=this.material.length;u<d;u++)c.push(s(e.materials,this.material[u]));r.material=c}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let c=0;c<this.children.length;c++)r.children.push(this.children[c].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let c=0;c<this.animations.length;c++){let u=this.animations[c];r.animations.push(s(e.animations,u))}}if(t){let c=a(e.geometries),u=a(e.materials),d=a(e.textures),f=a(e.images),g=a(e.shapes),m=a(e.skeletons),_=a(e.animations),x=a(e.nodes);c.length>0&&(n.geometries=c),u.length>0&&(n.materials=u),d.length>0&&(n.textures=d),f.length>0&&(n.images=f),g.length>0&&(n.shapes=g),m.length>0&&(n.skeletons=m),_.length>0&&(n.animations=_),x.length>0&&(n.nodes=x)}return n.object=r,n;function a(c){let u=[];for(let d in c){let f=c[d];delete f.metadata,u.push(f)}return u}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ui('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Yc}static set DEFAULT_MATRIX_AUTO_UPDATE(e){ui('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Yc=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ui('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Zc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){ui('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Zc=e}};yn.DEFAULT_UP=new J(0,1,0);var Fn=class extends yn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Cv={type:"move"},ns=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Fn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Fn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new J,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new J),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Fn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new J,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new J,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,a=null,c=this._targetRay,u=this._grip,d=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(d&&e.hand){a=!0;for(let R of e.hand.values()){let M=t.getJointPose(R,n),S=this._getHandJoint(d,R);M!==null&&(S.matrix.fromArray(M.transform.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale),S.matrixWorldNeedsUpdate=!0,S.jointRadius=M.radius),S.visible=M!==null}let f=d.joints["index-finger-tip"],g=d.joints["thumb-tip"],m=f.position.distanceTo(g.position),_=.02,x=.005;d.inputState.pinching&&m>_+x?(d.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!d.inputState.pinching&&m<=_-x&&(d.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else u!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(u.matrix.fromArray(s.transform.matrix),u.matrix.decompose(u.position,u.quaternion,u.scale),u.matrixWorldNeedsUpdate=!0,s.linearVelocity?(u.hasLinearVelocity=!0,u.linearVelocity.copy(s.linearVelocity)):u.hasLinearVelocity=!1,s.angularVelocity?(u.hasAngularVelocity=!0,u.angularVelocity.copy(s.angularVelocity)):u.hasAngularVelocity=!1,u.eventsEnabled&&u.dispatchEvent({type:"gripUpdated",data:e,target:this})));c!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,this.dispatchEvent(Cv)))}return c!==null&&(c.visible=r!==null),u!==null&&(u.visible=s!==null),d!==null&&(d.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Fn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Gf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$n={h:0,s:0,l:0},hr={h:0,s:0,l:0};function Jc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var bt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Dn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Dt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Dt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Dt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Dt.workingColorSpace){if(e=ju(e,1),t=Rt(t,0,1),n=Rt(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=Jc(a,s,e+1/3),this.g=Jc(a,s,e),this.b=Jc(a,s,e-1/3)}return Dt.colorSpaceToWorking(this,r),this}setStyle(e,t=Dn){function n(s){s!==void 0&&parseFloat(s)<1&&vt("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],c=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:vt("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);vt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Dn){let n=Gf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):vt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ii(e.r),this.g=Ii(e.g),this.b=Ii(e.b),this}copyLinearToSRGB(e){return this.r=Zr(e.r),this.g=Zr(e.g),this.b=Zr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Dn){return Dt.workingToColorSpace(vn.copy(this),e),Math.round(Rt(vn.r*255,0,255))*65536+Math.round(Rt(vn.g*255,0,255))*256+Math.round(Rt(vn.b*255,0,255))}getHexString(e=Dn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Dt.workingColorSpace){Dt.workingToColorSpace(vn.copy(this),t);let n=vn.r,r=vn.g,s=vn.b,a=Math.max(n,r,s),c=Math.min(n,r,s),u,d,f=(c+a)/2;if(c===a)u=0,d=0;else{let g=a-c;switch(d=f<=.5?g/(a+c):g/(2-a-c),a){case n:u=(r-s)/g+(r<s?6:0);break;case r:u=(s-n)/g+2;break;case s:u=(n-r)/g+4;break}u/=6}return e.h=u,e.s=d,e.l=f,e}getRGB(e,t=Dt.workingColorSpace){return Dt.workingToColorSpace(vn.copy(this),t),e.r=vn.r,e.g=vn.g,e.b=vn.b,e}getStyle(e=Dn){Dt.workingToColorSpace(vn.copy(this),e);let t=vn.r,n=vn.g,r=vn.b;return e!==Dn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL($n),this.setHSL($n.h+e,$n.s+t,$n.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL($n),e.getHSL(hr),$n.s===0&&($n.h=hr.h),hr.s===0&&(hr.h=$n.h);let n=Ws($n.h,hr.h,t),r=Ws($n.s,hr.s,t),s=Ws($n.l,hr.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},vn=new bt;bt.NAMES=Gf;var gr=class extends yn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new pi,this.environmentIntensity=1,this.environmentRotation=new pi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},qn=new J,Ai=new J,Kc=new J,Ri=new J,kr=new J,zr=new J,Id=new J,jc=new J,Qc=new J,eu=new J,tu=new Xt,nu=new Xt,iu=new Xt,js=class i{constructor(e=new J,t=new J,n=new J){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),qn.subVectors(e,t),r.cross(qn);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){qn.subVectors(r,t),Ai.subVectors(n,t),Kc.subVectors(e,t);let a=qn.dot(qn),c=qn.dot(Ai),u=qn.dot(Kc),d=Ai.dot(Ai),f=Ai.dot(Kc),g=a*d-c*c;if(g===0)return s.set(0,0,0),null;let m=1/g,_=(d*u-c*f)*m,x=(a*f-c*u)*m;return s.set(1-_-x,x,_)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Ri)===null?!1:Ri.x>=0&&Ri.y>=0&&Ri.x+Ri.y<=1}static getInterpolation(e,t,n,r,s,a,c,u){return this.getBarycoord(e,t,n,r,Ri)===null?(u.x=0,u.y=0,"z"in u&&(u.z=0),"w"in u&&(u.w=0),null):(u.setScalar(0),u.addScaledVector(s,Ri.x),u.addScaledVector(a,Ri.y),u.addScaledVector(c,Ri.z),u)}static getInterpolatedAttribute(e,t,n,r,s,a){return tu.setScalar(0),nu.setScalar(0),iu.setScalar(0),tu.fromBufferAttribute(e,t),nu.fromBufferAttribute(e,n),iu.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(tu,s.x),a.addScaledVector(nu,s.y),a.addScaledVector(iu,s.z),a}static isFrontFacing(e,t,n,r){return qn.subVectors(n,t),Ai.subVectors(e,t),qn.cross(Ai).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return qn.subVectors(this.c,this.b),Ai.subVectors(this.a,this.b),qn.cross(Ai).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,a,c;kr.subVectors(r,n),zr.subVectors(s,n),jc.subVectors(e,n);let u=kr.dot(jc),d=zr.dot(jc);if(u<=0&&d<=0)return t.copy(n);Qc.subVectors(e,r);let f=kr.dot(Qc),g=zr.dot(Qc);if(f>=0&&g<=f)return t.copy(r);let m=u*g-f*d;if(m<=0&&u>=0&&f<=0&&u-f>0)return a=u/(u-f),t.copy(n).addScaledVector(kr,a);eu.subVectors(e,s);let _=kr.dot(eu),x=zr.dot(eu);if(x>=0&&_<=x)return t.copy(s);let R=_*d-u*x;if(R<=0&&d>=0&&x<=0)return c=d/(d-x),t.copy(n).addScaledVector(zr,c);let M=f*x-_*g;if(M<=0&&g-f>=0&&_-x>=0)return Id.subVectors(s,r),c=(g-f)/(g-f+(_-x)),t.copy(r).addScaledVector(Id,c);let S=1/(M+R+m);return a=R*S,c=m*S,t.copy(n).addScaledVector(kr,a).addScaledVector(zr,c)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},mi=class{constructor(e=new J(1/0,1/0,1/0),t=new J(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Yn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Yn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Yn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,c=s.count;a<c;a++)e.isMesh===!0?e.getVertexPosition(a,Yn):Yn.fromBufferAttribute(s,a),Yn.applyMatrix4(e.matrixWorld),this.expandByPoint(Yn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ga.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ga.copy(n.boundingBox)),ga.applyMatrix4(e.matrixWorld),this.union(ga)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Yn),Yn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Os),_a.subVectors(this.max,Os),Hr.subVectors(e.a,Os),Gr.subVectors(e.b,Os),Vr.subVectors(e.c,Os),!ru(Pv,Hr,Gr,Vr,_a)))return!1;Xi.subVectors(Gr,Hr),$i.subVectors(Vr,Gr),dr.subVectors(Hr,Vr);let t=[0,-Xi.z,Xi.y,0,-$i.z,$i.y,0,-dr.z,dr.y,Xi.z,0,-Xi.x,$i.z,0,-$i.x,dr.z,0,-dr.x,-Xi.y,Xi.x,0,-$i.y,$i.x,0,-dr.y,dr.x,0];return ru(t,Hr,Gr,Vr,_a)?(va.crossVectors(Xi,$i),t=[va.x,va.y,va.z],ru(t,Hr,Gr,Vr,_a)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Yn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Yn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ci[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ci[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ci[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ci[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ci[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ci[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ci[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ci[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ci),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ci=[new J,new J,new J,new J,new J,new J,new J,new J],Yn=new J,ga=new mi,Hr=new J,Gr=new J,Vr=new J,Xi=new J,$i=new J,dr=new J,Os=new J,_a=new J,va=new J,fr=new J,Pv=[1,0,0,0,1,0,0,0,1];function ru(i,e,t,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){fr.fromArray(i,s);let c=r.x*Math.abs(fr.x)+r.y*Math.abs(fr.y)+r.z*Math.abs(fr.z),u=e.dot(fr),d=t.dot(fr),f=n.dot(fr);if(Math.max(-Math.max(u,d,f),Math.min(u,d,f))>c)return!1}return!0}var an=new J,xa=new Re,Iv=0,bn=class extends fi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Iv++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Nf,this.updateRanges=[],this.gpuType=Rn,this.version=0,this._normalizationScale=e!==void 0?Qu(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)xa.fromBufferAttribute(this,t),xa.applyMatrix3(e),this.setXY(t,xa.x,xa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.applyMatrix3(e),this.setXYZ(t,an.x,an.y,an.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.applyMatrix4(e),this.setXYZ(t,an.x,an.y,an.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.applyNormalMatrix(e),this.setXYZ(t,an.x,an.y,an.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.transformDirection(e),this.setXYZ(t,an.x,an.y,an.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):zf(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Hf(e,this.array)}};var is=class extends bn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var rs=class extends bn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Mt=class extends bn{constructor(e,t,n){super(new Float32Array(e),t,n)}},Lv=new mi,Bs=new J,su=new J,Yi=class{constructor(e=new J,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Lv.setFromPoints(e).getCenter(n);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Bs.subVectors(e,this.center);let t=Bs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(Bs,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(su.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Bs.copy(e.center).add(su)),this.expandByPoint(Bs.copy(e.center).sub(su))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Dv=0,zn=new gt,ou=new yn,Wr=new J,Ln=new mi,ks=new mi,ai=new J,ya=new J,Ma=new J,$t=class i extends fi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Dv++}),this.uuid=Tr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(nv(e)?rs:is)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new St().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return zn.makeRotationFromQuaternion(e),this.applyMatrix4(zn),this}rotateX(e){return zn.makeRotationX(e),this.applyMatrix4(zn),this}rotateY(e){return zn.makeRotationY(e),this.applyMatrix4(zn),this}rotateZ(e){return zn.makeRotationZ(e),this.applyMatrix4(zn),this}translate(e,t,n){return zn.makeTranslation(e,t,n),this.applyMatrix4(zn),this}scale(e,t,n){return zn.makeScale(e,t,n),this.applyMatrix4(zn),this}lookAt(e){return ou.lookAt(e),ou.updateMatrix(),this.applyMatrix4(ou.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Wr).negate(),this.translate(Wr.x,Wr.y,Wr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Mt(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&vt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new mi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){mt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new J(-1/0,-1/0,-1/0),new J(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];Ln.setFromBufferAttribute(s),this.morphTargetsRelative?(ya.addVectors(this.boundingBox.min,Ln.min),Ma.addVectors(this.boundingBox.max,Ln.max),this.boundingBox.expandByPoint(ya),this.boundingBox.expandByPoint(Ma)):(this.boundingBox.expandByPoint(Ln.min),this.boundingBox.expandByPoint(Ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&mt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Yi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){mt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new J,1/0);return}if(e){let n=this.boundingSphere.center;if(Ln.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let c=t[s];ks.setFromBufferAttribute(c),this.morphTargetsRelative?(ya.addVectors(Ln.min,ks.min),Ma.addVectors(Ln.max,ks.max),Ln.expandByPoint(ya),Ln.expandByPoint(Ma)):(Ln.expandByPoint(ks.min),Ln.expandByPoint(ks.max))}Ln.getCenter(n);let r=0;for(let s=0,a=e.count;s<a;s++)ai.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(ai));if(t)for(let s=0,a=t.length;s<a;s++){let c=t[s],u=this.morphTargetsRelative;for(let d=0,f=c.count;d<f;d++)ai.fromBufferAttribute(c,d),u&&(Wr.fromBufferAttribute(e,d),ai.add(Wr)),r=Math.max(r,n.distanceToSquared(ai))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&mt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){mt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new bn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let c=[],u=[],d=new Uint8Array(n.count);for(let B=0;B<n.count;B++)c[B]=new J,u[B]=new J;let f=new J,g=new J,m=new J,_=new Re,x=new Re,R=new Re,M=new J,S=new J;function A(B,U,G){d[B]=d[U]=d[G]=1,f.fromBufferAttribute(n,B),g.fromBufferAttribute(n,U),m.fromBufferAttribute(n,G),_.fromBufferAttribute(s,B),x.fromBufferAttribute(s,U),R.fromBufferAttribute(s,G),g.sub(f),m.sub(f),x.sub(_),R.sub(_);let O=1/(x.x*R.y-R.x*x.y);isFinite(O)&&(M.copy(g).multiplyScalar(R.y).addScaledVector(m,-x.y).multiplyScalar(O),S.copy(m).multiplyScalar(x.x).addScaledVector(g,-R.x).multiplyScalar(O),c[B].add(M),c[U].add(M),c[G].add(M),u[B].add(S),u[U].add(S),u[G].add(S))}let P=this.groups;P.length===0&&(P=[{start:0,count:e.count}]);for(let B=0,U=P.length;B<U;++B){let G=P[B],O=G.start,X=G.count;for(let V=O,$=Math.min(e.count,O+X);V<$;V+=3)A(e.getX(V+0),e.getX(V+1),e.getX(V+2))}let E=new J,F=new J,T=new J,y=new J;function b(B){T.fromBufferAttribute(r,B),y.copy(T);let U=c[B];E.copy(U),E.sub(T.multiplyScalar(T.dot(U))).normalize(),E.lengthSq()===0&&(Math.abs(y.x)<.9?E.set(1,0,0):E.set(0,1,0),E.crossVectors(y,E).normalize()),F.crossVectors(y,U);let O=F.dot(u[B])<0?-1:1;a.setXYZW(B,E.x,E.y,E.z,O)}for(let B=0,U=n.count;B<U;++B)d[B]&&b(B);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new bn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let m=0,_=n.count;m<_;m++)n.setXYZ(m,0,0,0);let r=new J,s=new J,a=new J,c=new J,u=new J,d=new J,f=new J,g=new J;if(e)for(let m=0,_=e.count;m<_;m+=3){let x=e.getX(m+0),R=e.getX(m+1),M=e.getX(m+2);r.fromBufferAttribute(t,x),s.fromBufferAttribute(t,R),a.fromBufferAttribute(t,M),f.subVectors(a,s),g.subVectors(r,s),f.cross(g),c.fromBufferAttribute(n,x),u.fromBufferAttribute(n,R),d.fromBufferAttribute(n,M),c.add(f),u.add(f),d.add(f),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(R,u.x,u.y,u.z),n.setXYZ(M,d.x,d.y,d.z)}else for(let m=0,_=t.count;m<_;m+=3)r.fromBufferAttribute(t,m+0),s.fromBufferAttribute(t,m+1),a.fromBufferAttribute(t,m+2),f.subVectors(a,s),g.subVectors(r,s),f.cross(g),n.setXYZ(m+0,f.x,f.y,f.z),n.setXYZ(m+1,f.x,f.y,f.z),n.setXYZ(m+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ai.fromBufferAttribute(e,t),ai.normalize(),e.setXYZ(t,ai.x,ai.y,ai.z)}toNonIndexed(){function e(c,u){let d=c.array,f=c.itemSize,g=c.normalized,m=new d.constructor(u.length*f),_=0,x=0;for(let R=0,M=u.length;R<M;R++){c.isInterleavedBufferAttribute?_=u[R]*c.data.stride+c.offset:_=u[R]*f;for(let S=0;S<f;S++)m[x++]=d[_++]}return new bn(m,f,g)}if(this.index===null)return vt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let c in r){let u=r[c],d=e(u,n);t.setAttribute(c,d)}let s=this.morphAttributes;for(let c in s){let u=[],d=s[c];for(let f=0,g=d.length;f<g;f++){let m=d[f],_=e(m,n);u.push(_)}t.morphAttributes[c]=u}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let c=0,u=a.length;c<u;c++){let d=a[c];t.addGroup(d.start,d.count,d.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let u=this.parameters;for(let d in u)u[d]!==void 0&&(e[d]=u[d]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let u in n){let d=n[u];e.data.attributes[u]=d.toJSON(e.data)}let r={},s=!1;for(let u in this.morphAttributes){let d=this.morphAttributes[u],f=[];for(let g=0,m=d.length;g<m;g++){let _=d[g];f.push(_.toJSON(e.data))}f.length>0&&(r[u]=f,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let c=this.boundingSphere;return c!==null&&(e.data.boundingSphere=c.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let d in r){let f=r[d];this.setAttribute(d,f.clone(t))}let s=e.morphAttributes;for(let d in s){let f=[],g=s[d];for(let m=0,_=g.length;m<_;m++)f.push(g[m].clone(t));this.morphAttributes[d]=f}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let d=0,f=a.length;d<f;d++){let g=a[d];this.addGroup(g.start,g.count,g.materialIndex)}let c=e.boundingBox;c!==null&&(this.boundingBox=c.clone());let u=e.boundingSphere;return u!==null&&(this.boundingSphere=u.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var au=new J,Fv=new J,Nv=new St,Zn=class{constructor(e=new J(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=au.subVectors(n,t).cross(Fv.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(au),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/s;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Nv.getNormalMatrix(e),r=this.coplanarPoint(au).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Uv=0,gi=class extends fi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Uv++}),this.uuid=Tr(),this.name="",this.type="Material",this.blending=ps,this.side=er,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Iu,this.blendDst=Lu,this.blendEquation=br,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new bt(0,0,0),this.blendAlpha=0,this.depthFunc=Jr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Cf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Va,this.stencilZFail=Va,this.stencilZPass=Va,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){vt(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){vt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let a=[];for(let c in s){let u=s[c];delete u.metadata,a.push(u)}return a}if(t){let s=r(e.textures),a=r(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new bt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Zn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Re().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Re().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Pi=new J,lu=new J,Sa=new J,ba=new J,Qs=class{constructor(e=new J,t=new J(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Pi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Pi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Pi.copy(this.origin).addScaledVector(this.direction,t),Pi.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){lu.copy(e).add(t).multiplyScalar(.5),Sa.copy(t).sub(e).normalize(),ba.copy(this.origin).sub(lu);let s=e.distanceTo(t)*.5,a=-this.direction.dot(Sa),c=ba.dot(this.direction),u=-ba.dot(Sa),d=ba.lengthSq(),f=Math.abs(1-a*a),g,m,_,x;if(f>0)if(g=a*u-c,m=a*c-u,x=s*f,g>=0)if(m>=-x)if(m<=x){let R=1/f;g*=R,m*=R,_=g*(g+a*m+2*c)+m*(a*g+m+2*u)+d}else m=s,g=Math.max(0,-(a*m+c)),_=-g*g+m*(m+2*u)+d;else m=-s,g=Math.max(0,-(a*m+c)),_=-g*g+m*(m+2*u)+d;else m<=-x?(g=Math.max(0,-(-a*s+c)),m=g>0?-s:Math.min(Math.max(-s,-u),s),_=-g*g+m*(m+2*u)+d):m<=x?(g=0,m=Math.min(Math.max(-s,-u),s),_=m*(m+2*u)+d):(g=Math.max(0,-(a*s+c)),m=g>0?s:Math.min(Math.max(-s,-u),s),_=-g*g+m*(m+2*u)+d);else m=a>0?-s:s,g=Math.max(0,-(a*m+c)),_=-g*g+m*(m+2*u)+d;return n&&n.copy(this.origin).addScaledVector(this.direction,g),r&&r.copy(lu).addScaledVector(Sa,m),_}intersectSphere(e,t){if(e.radius<0)return null;Pi.subVectors(e.center,this.origin);let n=Pi.dot(this.direction),r=Pi.dot(Pi)-n*n,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),c=n-a,u=n+a;return u<0?null:c<0?this.at(u,t):this.at(c,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,a,c,u,d=1/this.direction.x,f=1/this.direction.y,g=1/this.direction.z,m=this.origin;return d>=0?(n=(e.min.x-m.x)*d,r=(e.max.x-m.x)*d):(n=(e.max.x-m.x)*d,r=(e.min.x-m.x)*d),f>=0?(s=(e.min.y-m.y)*f,a=(e.max.y-m.y)*f):(s=(e.max.y-m.y)*f,a=(e.min.y-m.y)*f),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),g>=0?(c=(e.min.z-m.z)*g,u=(e.max.z-m.z)*g):(c=(e.max.z-m.z)*g,u=(e.min.z-m.z)*g),n>u||c>r)||((c>n||n!==n)&&(n=c),(u<r||r!==r)&&(r=u),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Pi)!==null}intersectTriangle(e,t,n,r,s){let a=this.origin,c=this.direction,u=c.x,d=c.y,f=c.z,g=e.x-a.x,m=e.y-a.y,_=e.z-a.z,x=t.x-a.x,R=t.y-a.y,M=t.z-a.z,S=n.x-a.x,A=n.y-a.y,P=n.z-a.z,E=Math.abs(u),F=Math.abs(d),T=Math.abs(f),y,b,B,U,G,O,X,V,$,Y,W,te;if(E>=F&&E>=T?(B=u,O=g,$=x,te=S,u>=0?(y=d,b=f,U=m,G=_,X=R,V=M,Y=A,W=P):(y=f,b=d,U=_,G=m,X=M,V=R,Y=P,W=A)):F>=T?(B=d,O=m,$=R,te=A,d>=0?(y=f,b=u,U=_,G=g,X=M,V=x,Y=P,W=S):(y=u,b=f,U=g,G=_,X=x,V=M,Y=S,W=P)):(B=f,O=_,$=M,te=P,f>=0?(y=u,b=d,U=g,G=m,X=x,V=R,Y=S,W=A):(y=d,b=u,U=m,G=g,X=R,V=x,Y=A,W=S)),B===0)return null;let ie=y/B,Z=b/B,he=1/B,Me=U-ie*O,$e=G-Z*O,ue=X-ie*$,Ce=V-Z*$,Ye=Y-ie*te,Ze=W-Z*te,Le=Ye*Ce-Ze*ue,je=Me*Ze-$e*Ye,Pt=ue*$e-Ce*Me;if(r){if(Le<0||je<0||Pt<0)return null}else if((Le<0||je<0||Pt<0)&&(Le>0||je>0||Pt>0))return null;let Se=Le+je+Pt;if(Se===0)return null;let Oe=he*(Le*O+je*$+Pt*te);return(Se>0?Oe<0:Oe>0)?null:this.at(Oe/Se,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Li=class extends gi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pi,this.combine=bl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Ld=new gt,pr=new Qs,wa=new Yi,Dd=new J,Ea=new J,Ta=new J,Aa=new J,Fd=new J,Nd=new J,Ud=new J,Ra=new Re,Ca=new Re,Pa=new Re,cu=new Xt,Ia=new Xt,Od=new J,La=new J,Bt=class extends yn{constructor(e=new $t,t=new Li){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let c=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=s}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let r=this.geometry,s=r.attributes[e],a=r.morphAttributes[e],c=r.morphTargetsRelative;n.fromBufferAttribute(s,t);let u=this.morphTargetInfluences;if(a&&u){Ia.setScalar(0);for(let d=0,f=a.length;d<f;d++){let g=u[d];g!==0&&(cu.fromBufferAttribute(a[d],t),c?Ia.addScaledVector(cu,g):Ia.addScaledVector(cu.sub(n),g))}n.add(Ia)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),wa.copy(n.boundingSphere),wa.applyMatrix4(s),pr.copy(e.ray).recast(e.near),!(wa.containsPoint(pr.origin)===!1&&(pr.intersectSphere(wa,Dd)===null||pr.origin.distanceToSquared(Dd)>(e.far-e.near)**2))&&(Ld.copy(s).invert(),pr.copy(e.ray).applyMatrix4(Ld),!(n.boundingBox!==null&&pr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,pr)))}_computeIntersections(e,t,n){let r,s=this.geometry,a=this.material,c=s.index,u=s.attributes.position,d=s.attributes.uv,f=s.attributes.uv1,g=s.attributes.normal,m=s.groups,_=s.drawRange;if(c!==null)if(Array.isArray(a))for(let x=0,R=m.length;x<R;x++){let M=m[x],S=a[M.materialIndex],A=Math.max(M.start,_.start),P=Math.min(c.count,Math.min(M.start+M.count,_.start+_.count));for(let E=A,F=P;E<F;E+=3){let T=c.getX(E),y=c.getX(E+1),b=c.getX(E+2);r=Da(this,S,e,n,d,f,g,T,y,b),r&&(r.faceIndex=Math.floor(E/3),r.face.materialIndex=M.materialIndex,t.push(r))}}else{let x=Math.max(0,_.start),R=Math.min(c.count,_.start+_.count);for(let M=x,S=R;M<S;M+=3){let A=c.getX(M),P=c.getX(M+1),E=c.getX(M+2);r=Da(this,a,e,n,d,f,g,A,P,E),r&&(r.faceIndex=Math.floor(M/3),t.push(r))}}else if(u!==void 0)if(Array.isArray(a))for(let x=0,R=m.length;x<R;x++){let M=m[x],S=a[M.materialIndex],A=Math.max(M.start,_.start),P=Math.min(u.count,Math.min(M.start+M.count,_.start+_.count));for(let E=A,F=P;E<F;E+=3){let T=E,y=E+1,b=E+2;r=Da(this,S,e,n,d,f,g,T,y,b),r&&(r.faceIndex=Math.floor(E/3),r.face.materialIndex=M.materialIndex,t.push(r))}}else{let x=Math.max(0,_.start),R=Math.min(u.count,_.start+_.count);for(let M=x,S=R;M<S;M+=3){let A=M,P=M+1,E=M+2;r=Da(this,a,e,n,d,f,g,A,P,E),r&&(r.faceIndex=Math.floor(M/3),t.push(r))}}}};function Ov(i,e,t,n,r,s,a,c){let u;if(e.side===gn?u=n.intersectTriangle(a,s,r,!0,c):u=n.intersectTriangle(r,s,a,e.side===er,c),u===null)return null;La.copy(c),La.applyMatrix4(i.matrixWorld);let d=t.ray.origin.distanceTo(La);return d<t.near||d>t.far?null:{distance:d,point:La.clone(),object:i}}function Da(i,e,t,n,r,s,a,c,u,d){i.getVertexAttribute("position",c,Ea),i.getVertexAttribute("position",u,Ta),i.getVertexAttribute("position",d,Aa);let f=Ov(i,e,t,n,Ea,Ta,Aa,Od);if(f){let g=new J;js.getBarycoord(Od,Ea,Ta,Aa,g),r&&(i.getVertexAttribute("uv",c,Ra),i.getVertexAttribute("uv",u,Ca),i.getVertexAttribute("uv",d,Pa),f.uv=new Re().addScaledVector(Ra,g.x).addScaledVector(Ca,g.y).addScaledVector(Pa,g.z)),s&&(i.getVertexAttribute("uv1",c,Ra),i.getVertexAttribute("uv1",u,Ca),i.getVertexAttribute("uv1",d,Pa),f.uv1=new Re().addScaledVector(Ra,g.x).addScaledVector(Ca,g.y).addScaledVector(Pa,g.z)),a&&(i.getVertexAttribute("normal",c,Fd),i.getVertexAttribute("normal",u,Nd),i.getVertexAttribute("normal",d,Ud),f.normal=new J().addScaledVector(Fd,g.x).addScaledVector(Nd,g.y).addScaledVector(Ud,g.z),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let m={a:c,b:u,c:d,normal:new J,materialIndex:0};js.getNormal(Ea,Ta,Aa,m.normal),f.face=m,f.barycoord=g}return f}var eo=class extends Tn{constructor(e=null,t=1,n=1,r,s,a,c,u,d=en,f=en,g,m){super(null,a,c,u,d,f,r,s,g,m),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Di=class extends bn{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Xr=new gt,Bd=new gt,Fa=[],kd=new mi,Bv=new gt,zs=new Bt,Hs=new Yi,Fi=class extends Bt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Di(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,Bv)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new mi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Xr),kd.copy(e.boundingBox).applyMatrix4(Xr),this.boundingBox.union(kd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Yi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Xr),Hs.copy(e.boundingSphere).applyMatrix4(Xr),this.boundingSphere.union(Hs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,a=e*s+1;for(let c=0;c<n.length;c++)n[c]=r[a+c]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(zs.geometry=this.geometry,zs.material=this.material,zs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Hs.copy(this.boundingSphere),Hs.applyMatrix4(n),e.ray.intersectsSphere(Hs)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Xr),Bd.multiplyMatrices(n,Xr),zs.matrixWorld=Bd,zs.raycast(e,Fa);for(let a=0,c=Fa.length;a<c;a++){let u=Fa[a];u.instanceId=s,u.object=this,t.push(u)}Fa.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Di(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new eo(new Float32Array(r*this.count),r,this.count,Rl,Rn));let s=this.morphTexture.source.data.data,a=0;for(let d=0;d<n.length;d++)a+=n[d];let c=this.geometry.morphTargetsRelative?1:1-a,u=r*e;return s[u]=c,s.set(n,u+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},mr=new Yi,kv=new Re(.5,.5),Na=new J,Zi=class{constructor(e=new Zn,t=new Zn,n=new Zn,r=new Zn,s=new Zn,a=new Zn){this.planes=[e,t,n,r,s,a]}set(e,t,n,r,s,a){let c=this.planes;return c[0].copy(e),c[1].copy(t),c[2].copy(n),c[3].copy(r),c[4].copy(s),c[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Hn,n=!1){let r=this.planes,s=e.elements,a=s[0],c=s[1],u=s[2],d=s[3],f=s[4],g=s[5],m=s[6],_=s[7],x=s[8],R=s[9],M=s[10],S=s[11],A=s[12],P=s[13],E=s[14],F=s[15];if(r[0].setComponents(d-a,_-f,S-x,F-A).normalize(),r[1].setComponents(d+a,_+f,S+x,F+A).normalize(),r[2].setComponents(d+c,_+g,S+R,F+P).normalize(),r[3].setComponents(d-c,_-g,S-R,F-P).normalize(),n)r[4].setComponents(u,m,M,E).normalize(),r[5].setComponents(d-u,_-m,S-M,F-E).normalize();else if(r[4].setComponents(d-u,_-m,S-M,F-E).normalize(),t===Hn)r[5].setComponents(d+u,_+m,S+M,F+E).normalize();else if(t===Kr)r[5].setComponents(u,m,M,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),mr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),mr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(mr)}intersectsSprite(e){mr.center.set(0,0,0);let t=kv.distanceTo(e.center);return mr.radius=.7071067811865476+t,mr.applyMatrix4(e.matrixWorld),this.intersectsSphere(mr)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Na.x=r.normal.x>0?e.max.x:e.min.x,Na.y=r.normal.y>0?e.max.y:e.min.y,Na.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Na)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},zd=new gt,il=class i{constructor(){this.coordinateSystem=Hn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let r=0;r<t.length;r++){let s=t[r];zd.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[r]===void 0&&(n[r]=new Zi),n[r].setFromProjectionMatrix(zd,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Zi),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new i().copy(this)}};var to=class extends Tn{constructor(e=[],t=Ui,n,r,s,a,c,u,d,f){super(e,t,n,r,s,a,c,u,d,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},no=class extends Tn{constructor(e,t,n,r,s,a,c,u,d){super(e,t,n,r,s,a,c,u,d),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ni=class extends Tn{constructor(e,t,n=Kn,r,s,a,c=en,u=en,d,f=di,g=1){if(f!==di&&f!==xi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let m={width:e,height:t,depth:g};super(m,r,s,a,c,u,f,n,d),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new es(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},io=class extends Ni{constructor(e,t=Kn,n=Ui,r,s,a=en,c=en,u,d=di){let f={width:e,height:e,depth:1},g=[f,f,f,f,f,f];super(e,e,t,n,r,s,a,c,u,d),this.image=g,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ro=class extends Tn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Yt=class i extends $t{constructor(e=1,t=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};let c=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let u=[],d=[],f=[],g=[],m=0,_=0;x("z","y","x",-1,-1,n,t,e,a,s,0),x("z","y","x",1,-1,n,t,-e,a,s,1),x("x","z","y",1,1,e,n,t,r,a,2),x("x","z","y",1,-1,e,n,-t,r,a,3),x("x","y","z",1,-1,e,t,n,r,s,4),x("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(u),this.setAttribute("position",new Mt(d,3)),this.setAttribute("normal",new Mt(f,3)),this.setAttribute("uv",new Mt(g,2));function x(R,M,S,A,P,E,F,T,y,b,B){let U=E/y,G=F/b,O=E/2,X=F/2,V=T/2,$=y+1,Y=b+1,W=0,te=0,ie=new J;for(let Z=0;Z<Y;Z++){let he=Z*G-X;for(let Me=0;Me<$;Me++){let $e=Me*U-O;ie[R]=$e*A,ie[M]=he*P,ie[S]=V,d.push(ie.x,ie.y,ie.z),ie[R]=0,ie[M]=0,ie[S]=T>0?1:-1,f.push(ie.x,ie.y,ie.z),g.push(Me/y),g.push(1-Z/b),W+=1}}for(let Z=0;Z<b;Z++)for(let he=0;he<y;he++){let Me=m+he+$*Z,$e=m+he+$*(Z+1),ue=m+(he+1)+$*(Z+1),Ce=m+(he+1)+$*Z;u.push(Me,$e,Ce),u.push($e,ue,Ce),te+=6}c.addGroup(_,te,B),_+=te,m+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},ss=class i extends $t{constructor(e=1,t=1,n=4,r=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:s},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),s=Math.max(1,Math.floor(s));let a=[],c=[],u=[],d=[],f=t/2,g=Math.PI/2*e,m=t,_=2*g+m,x=n*2+s,R=r+1,M=new J,S=new J;for(let A=0;A<=x;A++){let P=0,E=0,F=0,T=0;if(A<=n){let B=A/n,U=B*Math.PI/2;E=-f-e*Math.cos(U),F=e*Math.sin(U),T=-e*Math.cos(U),P=B*g}else if(A<=n+s){let B=(A-n)/s;E=-f+B*t,F=e,T=0,P=g+B*m}else{let B=(A-n-s)/n,U=B*Math.PI/2;E=f+e*Math.sin(U),F=e*Math.cos(U),T=e*Math.sin(U),P=g+m+B*g}let y=Math.max(0,Math.min(1,P/_)),b=0;A===0?b=-.5/r:A===x&&(b=.5/r);for(let B=0;B<=r;B++){let U=B/r,G=U*Math.PI*2,O=Math.sin(G),X=Math.cos(G);S.x=-F*X,S.y=E,S.z=F*O,c.push(S.x,S.y,S.z),M.set(-F*X,T,F*O),M.normalize(),u.push(M.x,M.y,M.z),d.push(U+b,y)}if(A>0){let B=(A-1)*R;for(let U=0;U<r;U++){let G=B+U,O=B+U+1,X=A*R+U,V=A*R+U+1;a.push(G,O,X),a.push(O,V,X)}}}this.setIndex(a),this.setAttribute("position",new Mt(c,3)),this.setAttribute("normal",new Mt(u,3)),this.setAttribute("uv",new Mt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}};var An=class i extends $t{constructor(e=1,t=1,n=1,r=32,s=1,a=!1,c=0,u=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:c,thetaLength:u};let d=this;r=Math.floor(r),s=Math.floor(s);let f=[],g=[],m=[],_=[],x=0,R=[],M=n/2,S=0;A(),a===!1&&(e>0&&P(!0),t>0&&P(!1)),this.setIndex(f),this.setAttribute("position",new Mt(g,3)),this.setAttribute("normal",new Mt(m,3)),this.setAttribute("uv",new Mt(_,2));function A(){let E=new J,F=new J,T=0,y=(t-e)/n;for(let b=0;b<=s;b++){let B=[],U=b/s,G=U*(t-e)+e;for(let O=0;O<=r;O++){let X=O/r,V=X*u+c,$=Math.sin(V),Y=Math.cos(V);F.x=G*$,F.y=-U*n+M,F.z=G*Y,g.push(F.x,F.y,F.z),E.set($,y,Y).normalize(),m.push(E.x,E.y,E.z),_.push(X,1-U),B.push(x++)}R.push(B)}for(let b=0;b<r;b++)for(let B=0;B<s;B++){let U=R[B][b],G=R[B+1][b],O=R[B+1][b+1],X=R[B][b+1];(e>0||B!==0)&&(f.push(U,G,X),T+=3),(t>0||B!==s-1)&&(f.push(G,O,X),T+=3)}d.addGroup(S,T,0),S+=T}function P(E){let F=x,T=new Re,y=new J,b=0,B=E===!0?e:t,U=E===!0?1:-1;for(let O=1;O<=r;O++)g.push(0,M*U,0),m.push(0,U,0),_.push(.5,.5),x++;let G=x;for(let O=0;O<=r;O++){let V=O/r*u+c,$=Math.cos(V),Y=Math.sin(V);y.x=B*Y,y.y=M*U,y.z=B*$,g.push(y.x,y.y,y.z),m.push(0,U,0),T.x=$*.5+.5,T.y=Y*.5*U+.5,_.push(T.x,T.y),x++}for(let O=0;O<r;O++){let X=F+O,V=G+O;E===!0?f.push(V,V+1,X):f.push(V+1,V,X),b+=3}d.addGroup(S,b,E===!0?1:2),S+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},so=class i extends An{constructor(e=1,t=1,n=32,r=1,s=!1,a=0,c=Math.PI*2){super(0,e,t,n,r,s,a,c),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:c}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},rl=class i extends $t{constructor(e=[],t=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:r};let s=[],a=[];c(r),d(n),f(),this.setAttribute("position",new Mt(s,3)),this.setAttribute("normal",new Mt(s.slice(),3)),this.setAttribute("uv",new Mt(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function c(A){let P=new J,E=new J,F=new J;for(let T=0;T<t.length;T+=3)_(t[T+0],P),_(t[T+1],E),_(t[T+2],F),u(P,E,F,A)}function u(A,P,E,F){let T=F+1,y=[];for(let b=0;b<=T;b++){y[b]=[];let B=A.clone().lerp(E,b/T),U=P.clone().lerp(E,b/T),G=T-b;for(let O=0;O<=G;O++)O===0&&b===T?y[b][O]=B:y[b][O]=B.clone().lerp(U,O/G)}for(let b=0;b<T;b++)for(let B=0;B<2*(T-b)-1;B++){let U=Math.floor(B/2);B%2===0?(m(y[b][U+1]),m(y[b+1][U]),m(y[b][U])):(m(y[b][U+1]),m(y[b+1][U+1]),m(y[b+1][U]))}}function d(A){let P=new J;for(let E=0;E<s.length;E+=3)P.x=s[E+0],P.y=s[E+1],P.z=s[E+2],P.normalize().multiplyScalar(A),s[E+0]=P.x,s[E+1]=P.y,s[E+2]=P.z}function f(){let A=new J;for(let P=0;P<s.length;P+=3){A.x=s[P+0],A.y=s[P+1],A.z=s[P+2];let E=M(A)/2/Math.PI+.5,F=S(A)/Math.PI+.5;a.push(E,1-F)}x(),g()}function g(){for(let A=0;A<a.length;A+=6){let P=a[A+0],E=a[A+2],F=a[A+4],T=Math.max(P,E,F),y=Math.min(P,E,F);T>.9&&y<.1&&(P<.2&&(a[A+0]+=1),E<.2&&(a[A+2]+=1),F<.2&&(a[A+4]+=1))}}function m(A){s.push(A.x,A.y,A.z)}function _(A,P){let E=A*3;P.x=e[E+0],P.y=e[E+1],P.z=e[E+2]}function x(){let A=new J,P=new J,E=new J,F=new J,T=new Re,y=new Re,b=new Re;for(let B=0,U=0;B<s.length;B+=9,U+=6){A.set(s[B+0],s[B+1],s[B+2]),P.set(s[B+3],s[B+4],s[B+5]),E.set(s[B+6],s[B+7],s[B+8]),T.set(a[U+0],a[U+1]),y.set(a[U+2],a[U+3]),b.set(a[U+4],a[U+5]),F.copy(A).add(P).add(E).divideScalar(3);let G=M(F);R(T,U+0,A,G),R(y,U+2,P,G),R(b,U+4,E,G)}}function R(A,P,E,F){F<0&&A.x===1&&(a[P]=A.x-1),E.x===0&&E.z===0&&(a[P]=F/2/Math.PI+.5)}function M(A){return Math.atan2(A.z,-A.x)}function S(A){return Math.atan2(-A.y,Math.sqrt(A.x*A.x+A.z*A.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var Un=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){vt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,s=n.length,a;t?a=t:a=e*n[s-1];let c=0,u=s-1,d;for(;c<=u;)if(r=Math.floor(c+(u-c)/2),d=n[r]-a,d<0)c=r+1;else if(d>0)u=r-1;else{u=r;break}if(r=u,n[r]===a)return r/(s-1);let f=n[r],m=n[r+1]-f,_=(a-f)/m;return(r+_)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let a=this.getPoint(r),c=this.getPoint(s),u=t||(a.isVector2?new Re:new J);return u.copy(c).sub(a).normalize(),u}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new J,r=[],s=[],a=[],c=new J,u=new gt;for(let _=0;_<=e;_++){let x=_/e;r[_]=this.getTangentAt(x,new J)}s[0]=new J,a[0]=new J;let d=Number.MAX_VALUE,f=Math.abs(r[0].x),g=Math.abs(r[0].y),m=Math.abs(r[0].z);f<=d&&(d=f,n.set(1,0,0)),g<=d&&(d=g,n.set(0,1,0)),m<=d&&n.set(0,0,1),c.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],c),a[0].crossVectors(r[0],s[0]);for(let _=1;_<=e;_++){if(s[_]=s[_-1].clone(),a[_]=a[_-1].clone(),c.crossVectors(r[_-1],r[_]),c.length()>Number.EPSILON){c.normalize();let x=Math.acos(Rt(r[_-1].dot(r[_]),-1,1));s[_].applyMatrix4(u.makeRotationAxis(c,x))}a[_].crossVectors(r[_],s[_])}if(t===!0){let _=Math.acos(Rt(s[0].dot(s[e]),-1,1));_/=e,r[0].dot(c.crossVectors(s[0],s[e]))>0&&(_=-_);for(let x=1;x<=e;x++)s[x].applyMatrix4(u.makeRotationAxis(r[x],_*x)),a[x].crossVectors(r[x],s[x])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},os=class extends Un{constructor(e=0,t=0,n=1,r=1,s=0,a=Math.PI*2,c=!1,u=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=c,this.aRotation=u}getPoint(e,t=new Re){let n=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(a?s=0:s=r),this.aClockwise===!0&&!a&&(s===r?s=-r:s=s-r);let c=this.aStartAngle+e*s,u=this.aX+this.xRadius*Math.cos(c),d=this.aY+this.yRadius*Math.sin(c);if(this.aRotation!==0){let f=Math.cos(this.aRotation),g=Math.sin(this.aRotation),m=u-this.aX,_=d-this.aY;u=m*f-_*g+this.aX,d=m*g+_*f+this.aY}return n.set(u,d)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},sl=class extends os{constructor(e,t,n,r,s,a){super(e,t,n,n,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function eh(){let i=0,e=0,t=0,n=0;function r(s,a,c,u){i=s,e=c,t=-3*s+3*a-2*c-u,n=2*s-2*a+c+u}return{initCatmullRom:function(s,a,c,u,d){r(a,c,d*(c-s),d*(u-a))},initNonuniformCatmullRom:function(s,a,c,u,d,f,g){let m=(a-s)/d-(c-s)/(d+f)+(c-a)/f,_=(c-a)/f-(u-a)/(f+g)+(u-c)/g;m*=f,_*=f,r(a,c,m,_)},calc:function(s){let a=s*s,c=a*s;return i+e*s+t*a+n*c}}}var Hd=new J,Gd=new J,uu=new eh,hu=new eh,du=new eh,as=class extends Un{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new J){let n=t,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e,c=Math.floor(a),u=a-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/s)+1)*s:u===0&&c===s-1&&(c=s-2,u=1);let d,f;this.closed||c>0?d=r[(c-1)%s]:(Gd.subVectors(r[0],r[1]).add(r[0]),d=Gd);let g=r[c%s],m=r[(c+1)%s];if(this.closed||c+2<s?f=r[(c+2)%s]:(Hd.subVectors(r[s-1],r[s-2]).add(r[s-1]),f=Hd),this.curveType==="centripetal"||this.curveType==="chordal"){let _=this.curveType==="chordal"?.5:.25,x=Math.pow(d.distanceToSquared(g),_),R=Math.pow(g.distanceToSquared(m),_),M=Math.pow(m.distanceToSquared(f),_);R<1e-4&&(R=1),x<1e-4&&(x=R),M<1e-4&&(M=R),uu.initNonuniformCatmullRom(d.x,g.x,m.x,f.x,x,R,M),hu.initNonuniformCatmullRom(d.y,g.y,m.y,f.y,x,R,M),du.initNonuniformCatmullRom(d.z,g.z,m.z,f.z,x,R,M)}else this.curveType==="catmullrom"&&(uu.initCatmullRom(d.x,g.x,m.x,f.x,this.tension),hu.initCatmullRom(d.y,g.y,m.y,f.y,this.tension),du.initCatmullRom(d.z,g.z,m.z,f.z,this.tension));return n.set(uu.calc(u),hu.calc(u),du.calc(u)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new J().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Vd(i,e,t,n,r){let s=(n-e)*.5,a=(r-t)*.5,c=i*i,u=i*c;return(2*t-2*n+s+a)*u+(-3*t+3*n-2*s-a)*c+s*i+t}function zv(i,e){let t=1-i;return t*t*e}function Hv(i,e){return 2*(1-i)*i*e}function Gv(i,e){return i*i*e}function Xs(i,e,t,n){return zv(i,e)+Hv(i,t)+Gv(i,n)}function Vv(i,e){let t=1-i;return t*t*t*e}function Wv(i,e){let t=1-i;return 3*t*t*i*e}function Xv(i,e){return 3*(1-i)*i*i*e}function $v(i,e){return i*i*i*e}function $s(i,e,t,n,r){return Vv(i,e)+Wv(i,t)+Xv(i,n)+$v(i,r)}var oo=class extends Un{constructor(e=new Re,t=new Re,n=new Re,r=new Re){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new Re){let n=t,r=this.v0,s=this.v1,a=this.v2,c=this.v3;return n.set($s(e,r.x,s.x,a.x,c.x),$s(e,r.y,s.y,a.y,c.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ol=class extends Un{constructor(e=new J,t=new J,n=new J,r=new J){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new J){let n=t,r=this.v0,s=this.v1,a=this.v2,c=this.v3;return n.set($s(e,r.x,s.x,a.x,c.x),$s(e,r.y,s.y,a.y,c.y),$s(e,r.z,s.z,a.z,c.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ao=class extends Un{constructor(e=new Re,t=new Re){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Re){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Re){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},al=class extends Un{constructor(e=new J,t=new J){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new J){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new J){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},lo=class extends Un{constructor(e=new Re,t=new Re,n=new Re){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Re){let n=t,r=this.v0,s=this.v1,a=this.v2;return n.set(Xs(e,r.x,s.x,a.x),Xs(e,r.y,s.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ll=class extends Un{constructor(e=new J,t=new J,n=new J){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new J){let n=t,r=this.v0,s=this.v1,a=this.v2;return n.set(Xs(e,r.x,s.x,a.x),Xs(e,r.y,s.y,a.y),Xs(e,r.z,s.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},co=class extends Un{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Re){let n=t,r=this.points,s=(r.length-1)*e,a=Math.floor(s),c=s-a,u=r[a===0?a:a-1],d=r[a],f=r[a>r.length-2?r.length-1:a+1],g=r[a>r.length-3?r.length-1:a+2];return n.set(Vd(c,u.x,d.x,f.x,g.x),Vd(c,u.y,d.y,f.y,g.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new Re().fromArray(r))}return this}},vu=Object.freeze({__proto__:null,ArcCurve:sl,CatmullRomCurve3:as,CubicBezierCurve:oo,CubicBezierCurve3:ol,EllipseCurve:os,LineCurve:ao,LineCurve3:al,QuadraticBezierCurve:lo,QuadraticBezierCurve3:ll,SplineCurve:co}),cl=class extends Un{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new vu[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=n){let a=r[s]-n,c=this.curves[s],u=c.getLength(),d=u===0?0:1-a/u;return c.getPointAt(d,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,s=this.curves;r<s.length;r++){let a=s[r],c=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,u=a.getPoints(c);for(let d=0;d<u.length;d++){let f=u[d];n&&n.equals(f)||(t.push(f),n=f)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(new vu[r.type]().fromJSON(r))}return this.cacheLengths=null,this}},Ji=class extends cl{constructor(e){super(),this.type="Path",this.currentPoint=new Re,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ao(this.currentPoint.clone(),new Re(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let s=new lo(this.currentPoint.clone(),new Re(e,t),new Re(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,s,a){let c=new oo(this.currentPoint.clone(),new Re(e,t),new Re(n,r),new Re(s,a));return this.curves.push(c),this.currentPoint.set(s,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new co(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,s,a){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absarc(e+c,t+u,n,r,s,a),this}absarc(e,t,n,r,s,a){return this.absellipse(e,t,n,n,r,s,a),this}ellipse(e,t,n,r,s,a,c,u){let d=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(e+d,t+f,n,r,s,a,c,u),this}absellipse(e,t,n,r,s,a,c,u){let d=new os(e,t,n,r,s,a,c,u);if(this.curves.length>0){let g=d.getPoint(0);g.equals(this.currentPoint)||this.lineTo(g.x,g.y)}this.curves.push(d);let f=d.getPoint(1);return this.currentPoint.copy(f),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Jn=class extends Ji{constructor(e){super(e),this.uuid=Tr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(new Ji().fromJSON(r))}return this}};function qv(i,e,t=2){let n=e&&e.length,r=n?e[0]*t:i.length,s=Vf(i,0,r,t,!0),a=[];if(!s||s.next===s.prev)return a;let c,u,d;if(n&&(s=jv(i,e,s,t)),i.length>80*t){c=i[0],u=i[1];let f=c,g=u;for(let m=t;m<r;m+=t){let _=i[m],x=i[m+1];_<c&&(c=_),x<u&&(u=x),_>f&&(f=_),x>g&&(g=x)}d=Math.max(f-c,g-u),d=d!==0?32767/d:0}return uo(s,a,t,c,u,d,0),a}function Vf(i,e,t,n,r){let s;if(r===cx(i,e,t,n)>0)for(let a=e;a<t;a+=n)s=Wd(a/n|0,i[a],i[a+1],s);else for(let a=t-n;a>=e;a-=n)s=Wd(a/n|0,i[a],i[a+1],s);return s&&ls(s,s.next)&&(fo(s),s=s.next),s}function _r(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(ls(t,t.next)||Qt(t.prev,t,t.next)===0)){if(fo(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function uo(i,e,t,n,r,s,a){if(!i)return;!a&&s&&ix(i,n,r,s);let c=i;for(;i.prev!==i.next;){let u=i.prev,d=i.next;if(s?Zv(i,n,r,s):Yv(i)){e.push(u.i,i.i,d.i),fo(i),i=d.next,c=d.next;continue}if(i=d,i===c){a?a===1?(i=Jv(_r(i),e),uo(i,e,t,n,r,s,2)):a===2&&Kv(i,e,t,n,r,s):uo(_r(i),e,t,n,r,s,1);break}}}function Yv(i){let e=i.prev,t=i,n=i.next;if(Qt(e,t,n)>=0)return!1;let r=e.x,s=t.x,a=n.x,c=e.y,u=t.y,d=n.y,f=Math.min(r,s,a),g=Math.min(c,u,d),m=Math.max(r,s,a),_=Math.max(c,u,d),x=n.next;for(;x!==e;){if(x.x>=f&&x.x<=m&&x.y>=g&&x.y<=_&&Gs(r,c,s,u,a,d,x.x,x.y)&&Qt(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function Zv(i,e,t,n){let r=i.prev,s=i,a=i.next;if(Qt(r,s,a)>=0)return!1;let c=r.x,u=s.x,d=a.x,f=r.y,g=s.y,m=a.y,_=Math.min(c,u,d),x=Math.min(f,g,m),R=Math.max(c,u,d),M=Math.max(f,g,m),S=xu(_,x,e,t,n),A=xu(R,M,e,t,n),P=i.prevZ,E=i.nextZ;for(;P&&P.z>=S&&E&&E.z<=A;){if(P.x>=_&&P.x<=R&&P.y>=x&&P.y<=M&&P!==r&&P!==a&&Gs(c,f,u,g,d,m,P.x,P.y)&&Qt(P.prev,P,P.next)>=0||(P=P.prevZ,E.x>=_&&E.x<=R&&E.y>=x&&E.y<=M&&E!==r&&E!==a&&Gs(c,f,u,g,d,m,E.x,E.y)&&Qt(E.prev,E,E.next)>=0))return!1;E=E.nextZ}for(;P&&P.z>=S;){if(P.x>=_&&P.x<=R&&P.y>=x&&P.y<=M&&P!==r&&P!==a&&Gs(c,f,u,g,d,m,P.x,P.y)&&Qt(P.prev,P,P.next)>=0)return!1;P=P.prevZ}for(;E&&E.z<=A;){if(E.x>=_&&E.x<=R&&E.y>=x&&E.y<=M&&E!==r&&E!==a&&Gs(c,f,u,g,d,m,E.x,E.y)&&Qt(E.prev,E,E.next)>=0)return!1;E=E.nextZ}return!0}function Jv(i,e){let t=i;do{let n=t.prev,r=t.next.next;!ls(n,r)&&Xf(n,t,t.next,r)&&ho(n,r)&&ho(r,n)&&(e.push(n.i,t.i,r.i),fo(t),fo(t.next),t=i=r),t=t.next}while(t!==i);return _r(t)}function Kv(i,e,t,n,r,s){let a=i;do{let c=a.next.next;for(;c!==a.prev;){if(a.i!==c.i&&ox(a,c)){let u=$f(a,c);a=_r(a,a.next),u=_r(u,u.next),uo(a,e,t,n,r,s,0),uo(u,e,t,n,r,s,0);return}c=c.next}a=a.next}while(a!==i)}function jv(i,e,t,n){let r=[];for(let s=0,a=e.length;s<a;s++){let c=e[s]*n,u=s<a-1?e[s+1]*n:i.length,d=Vf(i,c,u,n,!1);d===d.next&&(d.steiner=!0),r.push(sx(d))}r.sort(Qv);for(let s=0;s<r.length;s++)t=ex(r[s],t);return t}function Qv(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=n-r}return t}function ex(i,e){let t=tx(i,e);if(!t)return e;let n=$f(t,i);return _r(n,n.next),_r(t,t.next)}function tx(i,e){let t=e,n=i.x,r=i.y,s=-1/0,a;if(ls(i,t))return t;do{if(ls(i,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let g=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(g<=n&&g>s&&(s=g,a=t.x<t.next.x?t:t.next,g===n))return a}t=t.next}while(t!==e);if(!a)return null;let c=a,u=a.x,d=a.y,f=1/0;t=a;do{if(n>=t.x&&t.x>=u&&n!==t.x&&Wf(r<d?n:s,r,u,d,r<d?s:n,r,t.x,t.y)){let g=Math.abs(r-t.y)/(n-t.x);ho(t,i)&&(g<f||g===f&&(t.x>a.x||t.x===a.x&&nx(a,t)))&&(a=t,f=g)}t=t.next}while(t!==c);return a}function nx(i,e){return Qt(i.prev,i,e.prev)<0&&Qt(e.next,i,i.next)<0}function ix(i,e,t,n){let r=i;do r.z===0&&(r.z=xu(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,rx(r)}function rx(i){let e,t=1;do{let n=i,r;i=null;let s=null;for(e=0;n;){e++;let a=n,c=0;for(let d=0;d<t&&(c++,a=a.nextZ,!!a);d++);let u=t;for(;c>0||u>0&&a;)c!==0&&(u===0||!a||n.z<=a.z)?(r=n,n=n.nextZ,c--):(r=a,a=a.nextZ,u--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;n=a}s.nextZ=null,t*=2}while(e>1);return i}function xu(i,e,t,n,r){return i=(i-t)*r|0,e=(e-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function sx(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Wf(i,e,t,n,r,s,a,c){return(r-a)*(e-c)>=(i-a)*(s-c)&&(i-a)*(n-c)>=(t-a)*(e-c)&&(t-a)*(s-c)>=(r-a)*(n-c)}function Gs(i,e,t,n,r,s,a,c){return!(i===a&&e===c)&&Wf(i,e,t,n,r,s,a,c)}function ox(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!ax(i,e)&&(ho(i,e)&&ho(e,i)&&lx(i,e)&&(Qt(i.prev,i,e.prev)||Qt(i,e.prev,e))||ls(i,e)&&Qt(i.prev,i,i.next)>0&&Qt(e.prev,e,e.next)>0)}function Qt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function ls(i,e){return i.x===e.x&&i.y===e.y}function Xf(i,e,t,n){let r=Oa(Qt(i,e,t)),s=Oa(Qt(i,e,n)),a=Oa(Qt(t,n,i)),c=Oa(Qt(t,n,e));return!!(r!==s&&a!==c||r===0&&Ua(i,t,e)||s===0&&Ua(i,n,e)||a===0&&Ua(t,i,n)||c===0&&Ua(t,e,n))}function Ua(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Oa(i){return i>0?1:i<0?-1:0}function ax(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Xf(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function ho(i,e){return Qt(i.prev,i,i.next)<0?Qt(i,e,i.next)>=0&&Qt(i,i.prev,e)>=0:Qt(i,e,i.prev)<0||Qt(i,i.next,e)<0}function lx(i,e){let t=i,n=!1,r=(i.x+e.x)/2,s=(i.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function $f(i,e){let t=yu(i.i,i.x,i.y),n=yu(e.i,e.x,e.y),r=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function Wd(i,e,t,n){let r=yu(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function fo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function yu(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function cx(i,e,t,n){let r=0;for(let s=e,a=t-n;s<t;s+=n)r+=(i[a]-i[s])*(i[s+1]+i[a+1]),a=s;return r}var Mu=class{static triangulate(e,t,n=2){return qv(e,t,n)}},hi=class i{static area(e){let t=e.length,n=0;for(let r=t-1,s=0;s<t;r=s++)n+=e[r].x*e[s].y-e[s].x*e[r].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],r=[],s=[];Xd(e),$d(n,e);let a=e.length;t.forEach(Xd);for(let u=0;u<t.length;u++)r.push(a),a+=t[u].length,$d(n,t[u]);let c=Mu.triangulate(n,r);for(let u=0;u<c.length;u+=3)s.push(c.slice(u,u+3));return s}};function Xd(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function $d(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var cs=class i extends $t{constructor(e=new Jn([new Re(.5,.5),new Re(-.5,.5),new Re(-.5,-.5),new Re(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],s=[];for(let c=0,u=e.length;c<u;c++){let d=e[c];a(d)}this.setAttribute("position",new Mt(r,3)),this.setAttribute("uv",new Mt(s,2)),this.computeVertexNormals();function a(c){let u=[],d=t.curveSegments!==void 0?t.curveSegments:12,f=t.steps!==void 0?t.steps:1,g=t.depth!==void 0?t.depth:1,m=t.bevelEnabled!==void 0?t.bevelEnabled:!0,_=t.bevelThickness!==void 0?t.bevelThickness:.2,x=t.bevelSize!==void 0?t.bevelSize:_-.1,R=t.bevelOffset!==void 0?t.bevelOffset:0,M=t.bevelSegments!==void 0?t.bevelSegments:3,S=t.extrudePath,A=t.UVGenerator!==void 0?t.UVGenerator:ux,P,E=!1,F,T,y,b;if(S){P=S.getSpacedPoints(f),E=!0,m=!1;let ye=S.isCatmullRomCurve3?S.closed:!1;F=S.computeFrenetFrames(f,ye),T=new J,y=new J,b=new J}m||(M=0,_=0,x=0,R=0);let B=c.extractPoints(d),U=B.shape,G=B.holes;!hi.isClockWise(U)&&(U=U.reverse());for(let ye=0,De=G.length;ye<De;ye++){let Ne=G[ye];hi.isClockWise(Ne)&&(G[ye]=Ne.reverse())}function X(ye){let Ne=10000000000000001e-36,qe=ye[0];for(let Be=1;Be<=ye.length;Be++){let xt=Be%ye.length,tt=ye[xt],re=tt.x-qe.x,le=tt.y-qe.y,ge=re*re+le*le,z=Math.max(Math.abs(tt.x),Math.abs(tt.y),Math.abs(qe.x),Math.abs(qe.y)),Ue=Ne*z*z;if(ge<=Ue){ye.splice(xt,1),Be--;continue}qe=tt}}X(U),G.forEach(X);let V=G.length,$=U;for(let ye=0;ye<V;ye++){let De=G[ye];U=U.concat(De)}function Y(ye,De,Ne){return De||mt("ExtrudeGeometry: vec does not exist"),ye.clone().addScaledVector(De,Ne)}let W=U.length;function te(ye,De,Ne){let qe,Be,xt,tt=ye.x-De.x,re=ye.y-De.y,le=Ne.x-ye.x,ge=Ne.y-ye.y,z=tt*tt+re*re,Ue=tt*ge-re*le;if(Math.abs(Ue)>Number.EPSILON){let Fe=Math.sqrt(z),nt=Math.sqrt(le*le+ge*ge),be=De.x-re/Fe,ut=De.y+tt/Fe,rt=Ne.x-ge/nt,at=Ne.y+le/nt,k=((rt-be)*ge-(at-ut)*le)/(tt*ge-re*le);qe=be+tt*k-ye.x,Be=ut+re*k-ye.y;let L=qe*qe+Be*Be;if(L<=2)return new Re(qe,Be);xt=Math.sqrt(L/2)}else{let Fe=!1;tt>Number.EPSILON?le>Number.EPSILON&&(Fe=!0):tt<-Number.EPSILON?le<-Number.EPSILON&&(Fe=!0):Math.sign(re)===Math.sign(ge)&&(Fe=!0),Fe?(qe=-re,Be=tt,xt=Math.sqrt(z)):(qe=tt,Be=re,xt=Math.sqrt(z/2))}return new Re(qe/xt,Be/xt)}let ie=[];for(let ye=0,De=$.length,Ne=De-1,qe=ye+1;ye<De;ye++,Ne++,qe++)Ne===De&&(Ne=0),qe===De&&(qe=0),ie[ye]=te($[ye],$[Ne],$[qe]);let Z=[],he,Me=ie.concat();for(let ye=0,De=V;ye<De;ye++){let Ne=G[ye];he=[];for(let qe=0,Be=Ne.length,xt=Be-1,tt=qe+1;qe<Be;qe++,xt++,tt++)xt===Be&&(xt=0),tt===Be&&(tt=0),he[qe]=te(Ne[qe],Ne[xt],Ne[tt]);Z.push(he),Me=Me.concat(he)}let $e;if(M===0)$e=hi.triangulateShape($,G);else{let ye=[],De=[];for(let Ne=0;Ne<M;Ne++){let qe=Ne/M,Be=_*Math.cos(qe*Math.PI/2),xt=x*Math.sin(qe*Math.PI/2)+R;for(let tt=0,re=$.length;tt<re;tt++){let le=Y($[tt],ie[tt],xt);je(le.x,le.y,-Be),qe===0&&ye.push(le)}for(let tt=0,re=V;tt<re;tt++){let le=G[tt];he=Z[tt];let ge=[];for(let z=0,Ue=le.length;z<Ue;z++){let Fe=Y(le[z],he[z],xt);je(Fe.x,Fe.y,-Be),qe===0&&ge.push(Fe)}qe===0&&De.push(ge)}}$e=hi.triangulateShape(ye,De)}let ue=$e.length,Ce=x+R;for(let ye=0;ye<W;ye++){let De=m?Y(U[ye],Me[ye],Ce):U[ye];E?(y.copy(F.normals[0]).multiplyScalar(De.x),T.copy(F.binormals[0]).multiplyScalar(De.y),b.copy(P[0]).add(y).add(T),je(b.x,b.y,b.z)):je(De.x,De.y,0)}for(let ye=1;ye<=f;ye++)for(let De=0;De<W;De++){let Ne=m?Y(U[De],Me[De],Ce):U[De];E?(y.copy(F.normals[ye]).multiplyScalar(Ne.x),T.copy(F.binormals[ye]).multiplyScalar(Ne.y),b.copy(P[ye]).add(y).add(T),je(b.x,b.y,b.z)):je(Ne.x,Ne.y,g/f*ye)}for(let ye=M-1;ye>=0;ye--){let De=ye/M,Ne=_*Math.cos(De*Math.PI/2),qe=x*Math.sin(De*Math.PI/2)+R;for(let Be=0,xt=$.length;Be<xt;Be++){let tt=Y($[Be],ie[Be],qe);je(tt.x,tt.y,g+Ne)}for(let Be=0,xt=G.length;Be<xt;Be++){let tt=G[Be];he=Z[Be];for(let re=0,le=tt.length;re<le;re++){let ge=Y(tt[re],he[re],qe);E?je(ge.x,ge.y+P[f-1].y,P[f-1].x+Ne):je(ge.x,ge.y,g+Ne)}}}Ye(),Ze();function Ye(){let ye=r.length/3;if(m){let De=0,Ne=W*De;for(let qe=0;qe<ue;qe++){let Be=$e[qe];Pt(Be[2]+Ne,Be[1]+Ne,Be[0]+Ne)}De=f+M*2,Ne=W*De;for(let qe=0;qe<ue;qe++){let Be=$e[qe];Pt(Be[0]+Ne,Be[1]+Ne,Be[2]+Ne)}}else{for(let De=0;De<ue;De++){let Ne=$e[De];Pt(Ne[2],Ne[1],Ne[0])}for(let De=0;De<ue;De++){let Ne=$e[De];Pt(Ne[0]+W*f,Ne[1]+W*f,Ne[2]+W*f)}}n.addGroup(ye,r.length/3-ye,0)}function Ze(){let ye=r.length/3,De=0;Le($,De),De+=$.length;for(let Ne=0,qe=G.length;Ne<qe;Ne++){let Be=G[Ne];Le(Be,De),De+=Be.length}n.addGroup(ye,r.length/3-ye,1)}function Le(ye,De){let Ne=ye.length;for(;--Ne>=0;){let qe=Ne,Be=Ne-1;Be<0&&(Be=ye.length-1);for(let xt=0,tt=f+M*2;xt<tt;xt++){let re=W*xt,le=W*(xt+1),ge=De+qe+re,z=De+Be+re,Ue=De+Be+le,Fe=De+qe+le;Se(ge,z,Ue,Fe)}}}function je(ye,De,Ne){u.push(ye),u.push(De),u.push(Ne)}function Pt(ye,De,Ne){Oe(ye),Oe(De),Oe(Ne);let qe=r.length/3,Be=A.generateTopUV(n,r,qe-3,qe-2,qe-1);yt(Be[0]),yt(Be[1]),yt(Be[2])}function Se(ye,De,Ne,qe){Oe(ye),Oe(De),Oe(qe),Oe(De),Oe(Ne),Oe(qe);let Be=r.length/3,xt=A.generateSideWallUV(n,r,Be-6,Be-3,Be-2,Be-1);yt(xt[0]),yt(xt[1]),yt(xt[3]),yt(xt[1]),yt(xt[2]),yt(xt[3])}function Oe(ye){r.push(u[ye*3+0]),r.push(u[ye*3+1]),r.push(u[ye*3+2])}function yt(ye){s.push(ye.x),s.push(ye.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return hx(t,n,e)}static fromJSON(e,t){let n=[];for(let s=0,a=e.shapes.length;s<a;s++){let c=t[e.shapes[s]];n.push(c)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new vu[r.type]().fromJSON(r)),new i(n,e.options)}},ux={generateTopUV:function(i,e,t,n,r){let s=e[t*3],a=e[t*3+1],c=e[n*3],u=e[n*3+1],d=e[r*3],f=e[r*3+1];return[new Re(s,a),new Re(c,u),new Re(d,f)]},generateSideWallUV:function(i,e,t,n,r,s){let a=e[t*3],c=e[t*3+1],u=e[t*3+2],d=e[n*3],f=e[n*3+1],g=e[n*3+2],m=e[r*3],_=e[r*3+1],x=e[r*3+2],R=e[s*3],M=e[s*3+1],S=e[s*3+2];return Math.abs(c-f)<Math.abs(a-d)?[new Re(a,1-u),new Re(d,1-g),new Re(m,1-x),new Re(R,1-S)]:[new Re(c,1-u),new Re(f,1-g),new Re(_,1-x),new Re(M,1-S)]}};function hx(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){let s=i[n];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var po=class i extends rl{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},mo=class i extends $t{constructor(e=[new Re(0,-.5),new Re(.5,0),new Re(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=Rt(r,0,Math.PI*2);let s=[],a=[],c=[],u=[],d=[],f=1/t,g=new J,m=new Re,_=new J,x=new J,R=new J,M=0,S=0;for(let A=0;A<=e.length-1;A++)switch(A){case 0:M=e[A+1].x-e[A].x,S=e[A+1].y-e[A].y,_.x=S*1,_.y=-M,_.z=S*0,R.copy(_),_.normalize(),u.push(_.x,_.y,_.z);break;case e.length-1:R.normalize(),u.push(R.x,R.y,R.z);break;default:M=e[A+1].x-e[A].x,S=e[A+1].y-e[A].y,_.x=S*1,_.y=-M,_.z=S*0,x.copy(_),_.x+=R.x,_.y+=R.y,_.z+=R.z,_.normalize(),u.push(_.x,_.y,_.z),R.copy(x)}for(let A=0;A<=t;A++){let P=n+A*f*r,E=Math.sin(P),F=Math.cos(P);for(let T=0;T<=e.length-1;T++){g.x=e[T].x*E,g.y=e[T].y,g.z=e[T].x*F,a.push(g.x,g.y,g.z),m.x=A/t,m.y=T/(e.length-1),c.push(m.x,m.y);let y=u[3*T+0]*E,b=u[3*T+1],B=u[3*T+0]*F;d.push(y,b,B)}}for(let A=0;A<t;A++)for(let P=0;P<e.length-1;P++){let E=P+A*e.length,F=E,T=E+e.length,y=E+e.length+1,b=E+1;s.push(F,T,b),s.push(y,b,T)}this.setIndex(s),this.setAttribute("position",new Mt(a,3)),this.setAttribute("uv",new Mt(c,2)),this.setAttribute("normal",new Mt(d,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var vr=class i extends $t{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,a=t/2,c=Math.floor(n),u=Math.floor(r),d=c+1,f=u+1,g=e/c,m=t/u,_=[],x=[],R=[],M=[];for(let S=0;S<f;S++){let A=S*m-a;for(let P=0;P<d;P++){let E=P*g-s;x.push(E,-A,0),R.push(0,0,1),M.push(P/c),M.push(1-S/u)}}for(let S=0;S<u;S++)for(let A=0;A<c;A++){let P=A+d*S,E=A+d*(S+1),F=A+1+d*(S+1),T=A+1+d*S;_.push(P,E,T),_.push(E,F,T)}this.setIndex(_),this.setAttribute("position",new Mt(x,3)),this.setAttribute("normal",new Mt(R,3)),this.setAttribute("uv",new Mt(M,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},go=class i extends $t{constructor(e=.5,t=1,n=32,r=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:s,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let c=[],u=[],d=[],f=[],g=e,m=(t-e)/r,_=new J,x=new Re;for(let R=0;R<=r;R++){for(let M=0;M<=n;M++){let S=s+M/n*a;_.x=g*Math.cos(S),_.y=g*Math.sin(S),u.push(_.x,_.y,_.z),d.push(0,0,1),x.x=(_.x/t+1)/2,x.y=(_.y/t+1)/2,f.push(x.x,x.y)}g+=m}for(let R=0;R<r;R++){let M=R*(n+1);for(let S=0;S<n;S++){let A=S+M,P=A,E=A+n+1,F=A+n+2,T=A+1;c.push(P,E,T),c.push(E,F,T)}}this.setIndex(c),this.setAttribute("position",new Mt(u,3)),this.setAttribute("normal",new Mt(d,3)),this.setAttribute("uv",new Mt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},xr=class i extends $t{constructor(e=new Jn([new Re(0,.5),new Re(-.5,-.5),new Re(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],r=[],s=[],a=[],c=0,u=0;if(Array.isArray(e)===!1)d(e);else for(let f=0;f<e.length;f++)d(e[f]),this.addGroup(c,u,f),c+=u,u=0;this.setIndex(n),this.setAttribute("position",new Mt(r,3)),this.setAttribute("normal",new Mt(s,3)),this.setAttribute("uv",new Mt(a,2));function d(f){let g=r.length/3,m=f.extractPoints(t),_=m.shape,x=m.holes;hi.isClockWise(_)===!1&&(_=_.reverse());for(let M=0,S=x.length;M<S;M++){let A=x[M];hi.isClockWise(A)===!0&&(x[M]=A.reverse())}let R=hi.triangulateShape(_,x);for(let M=0,S=x.length;M<S;M++){let A=x[M];_=_.concat(A)}for(let M=0,S=_.length;M<S;M++){let A=_[M];r.push(A.x,A.y,0),s.push(0,0,1),a.push(A.x,A.y)}for(let M=0,S=R.length;M<S;M++){let A=R[M],P=A[0]+g,E=A[1]+g,F=A[2]+g;n.push(P,E,F),u+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return dx(t,e)}static fromJSON(e,t){let n=[];for(let r=0,s=e.shapes.length;r<s;r++){let a=t[e.shapes[r]];n.push(a)}return new i(n,e.curveSegments)}};function dx(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let r=i[t];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e}var yr=class i extends $t{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,a=0,c=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:a,thetaLength:c},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let u=Math.min(a+c,Math.PI),d=0,f=[],g=new J,m=new J,_=[],x=[],R=[],M=[];for(let S=0;S<=n;S++){let A=[],P=S/n,E=a+P*c,F=e*Math.cos(E),T=Math.sqrt(e*e-F*F),y=0;S===0&&a===0?y=.5/t:S===n&&u===Math.PI&&(y=-.5/t);for(let b=0;b<=t;b++){let B=b/t,U=r+B*s;g.x=-T*Math.cos(U),g.y=F,g.z=T*Math.sin(U),x.push(g.x,g.y,g.z),m.copy(g).normalize(),R.push(m.x,m.y,m.z),M.push(B+y,1-P),A.push(d++)}f.push(A)}for(let S=0;S<n;S++)for(let A=0;A<t;A++){let P=f[S][A+1],E=f[S][A],F=f[S+1][A],T=f[S+1][A+1];(S!==0||a>0)&&_.push(P,E,T),(S!==n-1||u<Math.PI)&&_.push(E,F,T)}this.setIndex(_),this.setAttribute("position",new Mt(x,3)),this.setAttribute("normal",new Mt(R,3)),this.setAttribute("uv",new Mt(M,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var _o=class extends gi{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new bt(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};function Ar(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];if(qd(r))r.isRenderTargetTexture?(vt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone();else if(Array.isArray(r))if(qd(r[0])){let s=[];for(let a=0,c=r.length;a<c;a++)s[a]=r[a].clone();e[t][n]=s}else e[t][n]=r.slice();else e[t][n]=r}}return e}function Mn(i){let e={};for(let t=0;t<i.length;t++){let n=Ar(i[t]);for(let r in n)e[r]=n[r]}return e}function qd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function fx(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function th(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Dt.workingColorSpace}var qf={clone:Ar,merge:Mn},px=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,mx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,_i=class extends gi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=px,this.fragmentShader=mx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ar(e.uniforms),this.uniformsGroups=fx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case"t":this.uniforms[n].value=t[r.value]||null;break;case"c":this.uniforms[n].value=new bt().setHex(r.value);break;case"v2":this.uniforms[n].value=new Re().fromArray(r.value);break;case"v3":this.uniforms[n].value=new J().fromArray(r.value);break;case"v4":this.uniforms[n].value=new Xt().fromArray(r.value);break;case"m3":this.uniforms[n].value=new St().fromArray(r.value);break;case"m4":this.uniforms[n].value=new gt().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ul=class extends _i{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ln=class extends gi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new bt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Uo,this.normalScale=new Re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var vo=class extends gi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Uo,this.normalScale=new Re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pi,this.combine=bl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},us=class extends gi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Af,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},hl=class extends gi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function $r(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Ba(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ki=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];e:{t:{let a;n:{i:if(!(e<r)){for(let c=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===c)break;if(s=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=s)){let c=t[1];e<c&&(n=2,s=c);for(let u=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===u)break;if(r=s,s=t[--n-1],e>=s)break t}a=n,n=0;break n}break e}for(;n<a;){let c=n+a>>>1;e<t[c]?a=c:n=c+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},dl=class extends Ki{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:mu,endingEnd:mu}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,a=e+1,c=r[s],u=r[a];if(c===void 0)switch(this.getSettings_().endingStart){case gu:s=e,c=2*t-n;break;case _u:s=r.length-2,c=t+r[s]-r[s+1];break;default:s=e,c=n}if(u===void 0)switch(this.getSettings_().endingEnd){case gu:a=e,u=2*n-t;break;case _u:a=1,u=n+r[1]-r[0];break;default:a=e-1,u=t}let d=(n-t)*.5,f=this.valueSize;this._weightPrev=d/(t-c),this._weightNext=d/(u-n),this._offsetPrev=s*f,this._offsetNext=a*f}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,c=this.valueSize,u=e*c,d=u-c,f=this._offsetPrev,g=this._offsetNext,m=this._weightPrev,_=this._weightNext,x=(n-t)/(r-t),R=x*x,M=R*x,S=-m*M+2*m*R-m*x,A=(1+m)*M+(-1.5-2*m)*R+(-.5+m)*x+1,P=(-1-_)*M+(1.5+_)*R+.5*x,E=_*M-_*R;for(let F=0;F!==c;++F)s[F]=S*a[f+F]+A*a[d+F]+P*a[u+F]+E*a[g+F];return s}},fl=class extends Ki{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,c=this.valueSize,u=e*c,d=u-c,f=(n-t)/(r-t),g=1-f;for(let m=0;m!==c;++m)s[m]=a[d+m]*g+a[u+m]*f;return s}},pl=class extends Ki{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},ml=class extends Ki{interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,c=this.valueSize,u=e*c,d=u-c,f=this.inTangents,g=this.outTangents;if(!f||!g){let x=(n-t)/(r-t),R=1-x;for(let M=0;M!==c;++M)s[M]=a[d+M]*R+a[u+M]*x;return s}let m=c*2,_=e-1;for(let x=0;x!==c;++x){let R=a[d+x],M=a[u+x],S=_*m+x*2,A=g[S],P=g[S+1],E=e*m+x*2,F=f[E],T=f[E+1],y=_x(n,t,A,F,r);s[x]=Yf(y,R,P,T,M)}return s}};function Yf(i,e,t,n,r){let s=1-i;return s*s*s*e+3*s*s*i*t+3*s*i*i*n+i*i*i*r}function gx(i,e,t,n,r){let s=1-i;return 3*s*s*(t-e)+6*s*i*(n-t)+3*i*i*(r-n)}function _x(i,e,t,n,r){let s=(i-e)/(r-e);for(let a=0;a<8;a++){let c=Yf(s,e,t,n,r)-i;if(Math.abs(c)<1e-10)break;let u=gx(s,e,t,n,r);if(Math.abs(u)<1e-10)break;s=Math.max(0,Math.min(1,s-c/u))}return s}var On=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=$r(t,this.TimeBufferType),this.values=$r(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:$r(e.times,Array),values:$r(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r),Ba(e.settings)&&(n.settings={inTangents:$r(e.settings.inTangents,Array),outTangents:$r(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new pl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new fl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new dl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ml(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case qs:t=this.InterpolantFactoryMethodDiscrete;break;case Qa:t=this.InterpolantFactoryMethodLinear;break;case Ga:t=this.InterpolantFactoryMethodSmooth;break;case pu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return vt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return qs;case this.InterpolantFactoryMethodLinear:return Qa;case this.InterpolantFactoryMethodSmooth:return Ga;case this.InterpolantFactoryMethodBezier:return pu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;Ba(this.settings)&&(Yd(this.settings.inTangents,e),Yd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;Ba(this.settings)&&(Zd(this.settings.inTangents,e),Zd(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,s=0,a=r-1;for(;s!==r&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let c=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*c,a*c)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(mt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(mt("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let c=0;c!==s;c++){let u=n[c];if(typeof u=="number"&&isNaN(u)){mt("KeyframeTrack: Time is not a valid number.",this,c,u),e=!1;break}if(a!==null&&a>u){mt("KeyframeTrack: Out of order keys.",this,c,u,a),e=!1;break}a=u}if(r!==void 0&&rv(r))for(let c=0,u=r.length;c!==u;++c){let d=r[c];if(isNaN(d)){mt("KeyframeTrack: Value is not a valid number.",this,c,d),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Ga,s=e.length-1,a=1;for(let c=1;c<s;++c){let u=!1,d=e[c],f=e[c+1];if(d!==f&&(c!==1||d!==e[0]))if(r)u=!0;else{let g=c*n,m=g-n,_=g+n;for(let x=0;x!==n;++x){let R=t[g+x];if(R!==t[m+x]||R!==t[_+x]){u=!0;break}}}if(u){if(c!==a){e[a]=e[c];let g=c*n,m=a*n;for(let _=0;_!==n;++_)t[m+_]=t[g+_]}++a}}if(s>0){e[a]=e[s];for(let c=s*n,u=a*n,d=0;d!==n;++d)t[u+d]=t[c+d];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,Ba(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function Yd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Zd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}On.prototype.ValueTypeName="";On.prototype.TimeBufferType=Float32Array;On.prototype.ValueBufferType=Float32Array;On.prototype.DefaultInterpolation=Qa;var ji=class extends On{constructor(e,t,n){super(e,t,n)}};ji.prototype.ValueTypeName="bool";ji.prototype.ValueBufferType=Array;ji.prototype.DefaultInterpolation=qs;ji.prototype.InterpolantFactoryMethodLinear=void 0;ji.prototype.InterpolantFactoryMethodSmooth=void 0;var gl=class extends On{constructor(e,t,n,r){super(e,t,n,r)}};gl.prototype.ValueTypeName="color";var _l=class extends On{constructor(e,t,n,r){super(e,t,n,r)}};_l.prototype.ValueTypeName="number";var vl=class extends Ki{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,c=this.valueSize,u=(n-t)/(r-t),d=e*c;for(let f=d+c;d!==f;d+=4)En.slerpFlat(s,0,a,d-c,a,d,u);return s}},xo=class extends On{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new vl(this.times,this.values,this.getValueSize(),e)}};xo.prototype.ValueTypeName="quaternion";xo.prototype.InterpolantFactoryMethodSmooth=void 0;var Qi=class extends On{constructor(e,t,n){super(e,t,n)}};Qi.prototype.ValueTypeName="string";Qi.prototype.ValueBufferType=Array;Qi.prototype.DefaultInterpolation=qs;Qi.prototype.InterpolantFactoryMethodLinear=void 0;Qi.prototype.InterpolantFactoryMethodSmooth=void 0;var xl=class extends On{constructor(e,t,n,r){super(e,t,n,r)}};xl.prototype.ValueTypeName="vector";var yl=class{constructor(e,t,n){let r=this,s=!1,a=0,c=0,u,d=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(f){c++,s===!1&&r.onStart!==void 0&&r.onStart(f,a,c),s=!0},this.itemEnd=function(f){a++,r.onProgress!==void 0&&r.onProgress(f,a,c),a===c&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(f){r.onError!==void 0&&r.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),u?u(f):f},this.setURLModifier=function(f){return u=f,this},this.addHandler=function(f,g){return d.push(f,g),this},this.removeHandler=function(f){let g=d.indexOf(f);return g!==-1&&d.splice(g,2),this},this.getHandler=function(f){for(let g=0,m=d.length;g<m;g+=2){let _=d[g],x=d[g+1];if(_.global&&(_.lastIndex=0),_.test(f))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Zf=new yl,Ml=class{constructor(e){this.manager=e!==void 0?e:Zf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Ml.DEFAULT_MATERIAL_NAME="__DEFAULT";var hs=class extends yn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new bt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},yo=class extends hs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(yn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new bt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},fu=new gt,Jd=new J,Kd=new J,Mo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Re(512,512),this.mapType=Cn,this.map=null,this.mapPass=null,this.matrix=new gt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Zi,this._frameExtents=new Re(1,1),this._viewportCount=1,this._viewports=[new Xt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Jd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Jd),Kd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Kd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){fu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(fu,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,a=r?r.z/s.x:1,c=r?r.w/s.y:1,u=r?r.x/s.x:0,d=r?r.y/s.y:0;e.coordinateSystem===Kr||e.reversedDepth?t.set(.5*a,0,0,.5*a+u,0,.5*c,0,.5*c+d,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+u,0,.5*c,0,.5*c+d,0,0,.5,.5,0,0,0,1),t.multiply(fu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ka=new J,za=new En,li=new J,So=class extends yn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new gt,this.projectionMatrix=new gt,this.projectionMatrixInverse=new gt,this.coordinateSystem=Hn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ka,za,li),li.x===1&&li.y===1&&li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ka,za,li.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(ka,za,li),li.x===1&&li.y===1&&li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ka,za,li.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},qi=new J,jd=new Re,Qd=new Re,xn=class extends So{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Qr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Vs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Qr*2*Math.atan(Math.tan(Vs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){qi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(qi.x,qi.y).multiplyScalar(-e/qi.z),qi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(qi.x,qi.y).multiplyScalar(-e/qi.z)}getViewSize(e,t){return this.getViewBounds(e,jd,Qd),t.subVectors(Qd,jd)}setViewOffset(e,t,n,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Vs*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let u=a.fullWidth,d=a.fullHeight;s+=a.offsetX*r/u,t-=a.offsetY*n/d,r*=a.width/u,n*=a.height/d}let c=this.filmOffset;c!==0&&(s+=e*c/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Su=class extends Mo{constructor(){super(new xn(90,1,.5,500)),this.isPointLightShadow=!0}},bo=class extends hs{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new Su}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},wo=class extends So{constructor(e=-1,t=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,a=n+e,c=r+t,u=r-t;if(this.view!==null&&this.view.enabled){let d=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=d*this.view.offsetX,a=s+d*this.view.width,c-=f*this.view.offsetY,u=c-f*this.view.height}this.projectionMatrix.makeOrthographic(s,a,c,u,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},bu=class extends Mo{constructor(){super(new wo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Eo=class extends hs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(yn.DEFAULT_UP),this.updateMatrix(),this.target=new yn,this.shadow=new bu}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var qr=-90,Yr=1,ds=class extends yn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new xn(qr,Yr,e,t);r.layers=this.layers,this.add(r);let s=new xn(qr,Yr,e,t);s.layers=this.layers,this.add(s);let a=new xn(qr,Yr,e,t);a.layers=this.layers,this.add(a);let c=new xn(qr,Yr,e,t);c.layers=this.layers,this.add(c);let u=new xn(qr,Yr,e,t);u.layers=this.layers,this.add(u);let d=new xn(qr,Yr,e,t);d.layers=this.layers,this.add(d)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,a,c,u]=t;for(let d of t)this.remove(d);if(e===Hn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),c.up.set(0,1,0),c.lookAt(0,0,1),u.up.set(0,1,0),u.lookAt(0,0,-1);else if(e===Kr)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),c.up.set(0,-1,0),c.lookAt(0,0,1),u.up.set(0,-1,0),u.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let d of t)this.add(d),d.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,c,u,d,f]=this.children,g=e.getRenderTarget(),m=e.getActiveCubeFace(),_=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let R=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let M=!1;e.isWebGLRenderer===!0?M=e.state.buffers.depth.getReversed():M=e.reversedDepthBuffer,e.setRenderTarget(n,0,r),M&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,1,r),M&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),M&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,3,r),M&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(n,4,r),M&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),n.texture.mipmapsAutoUpdate=R,e.setRenderTarget(n,5,r),M&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),e.setRenderTarget(g,m,_),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},Sl=class extends xn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var nh="\\[\\]\\.:\\/",vx=new RegExp("["+nh+"]","g"),ih="[^"+nh+"]",xx="[^"+nh.replace("\\.","")+"]",yx=/((?:WC+[\/:])*)/.source.replace("WC",ih),Mx=/(WCOD+)?/.source.replace("WCOD",xx),Sx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ih),bx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ih),wx=new RegExp("^"+yx+Mx+Sx+bx+"$"),Ex=["material","materials","bones","map"],Ha=["__proto__","constructor","prototype"],wu=class{constructor(e,t,n){let r=n||Kt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Kt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(vx,"")}static parseTrackName(e){let t=wx.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);Ex.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let c=s[a];if(c.name===t||c.uuid===t)return c;let u=n(c.children);if(u)return u}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){vt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ha.includes(n)||Ha.includes(t.objectIndex)||Ha.includes(r)||Ha.includes(s)){mt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let d=t.objectIndex;switch(n){case"materials":if(!e.material){mt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){mt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){mt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let f=0;f<e.length;f++)if(e[f].name===d){d=f;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){mt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){mt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){mt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(d!==void 0){if(e[d]===void 0){mt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[d]}}let a=e[r];if(a===void 0){let d=t.nodeName;mt("PropertyBinding: Trying to update property for track: "+d+"."+r+" but it wasn't found.",e);return}let c=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?c=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(c=this.Versioning.MatrixWorldNeedsUpdate);let u=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){mt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){mt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}if(a[s]===void 0){mt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}u=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(u=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(u=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[u],this.setValue=this.SetterByBindingTypeAndVersioning[u][c]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Kt.Composite=wu;Kt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Kt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Kt.prototype.GetterByBindingType=[Kt.prototype._getValue_direct,Kt.prototype._getValue_array,Kt.prototype._getValue_arrayElement,Kt.prototype._getValue_toArray];Kt.prototype.SetterByBindingTypeAndVersioning=[[Kt.prototype._setValue_direct,Kt.prototype._setValue_direct_setNeedsUpdate,Kt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Kt.prototype._setValue_array,Kt.prototype._setValue_array_setNeedsUpdate,Kt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Kt.prototype._setValue_arrayElement,Kt.prototype._setValue_arrayElement_setNeedsUpdate,Kt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Kt.prototype._setValue_fromArray,Kt.prototype._setValue_fromArray_setNeedsUpdate,Kt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var sw=new Float32Array(1);var ef=new gt,To=class{constructor(e,t,n=0,r=1/0){this.ray=new Qs(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new ts,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):mt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return ef.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ef),this}intersectObject(e,t=!0,n=[]){return Eu(e,this,n,t),n.sort(tf),n}intersectObjects(e,t=!0,n=[]){for(let r=0,s=e.length;r<s;r++)Eu(e[r],this,n,t);return n.sort(tf),n}};function tf(i,e){return i.distance-e.distance}function Eu(i,e,t,n){let r=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(r=!1),r===!0&&n===!0){let s=i.children;for(let a=0,c=s.length;a<c;a++)Eu(s[a],e,t,!0)}}var Tu=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=r,this}};function rh(i,e,t,n){let r=Tx(n);switch(t){case Xu:return i*e;case Rl:return i*e/r.components*r.byteLength;case Cl:return i*e/r.components*r.byteLength;case nr:return i*e*2/r.components*r.byteLength;case Pl:return i*e*2/r.components*r.byteLength;case $u:return i*e*3/r.components*r.byteLength;case Qn:return i*e*4/r.components*r.byteLength;case Il:return i*e*4/r.components*r.byteLength;case Po:case Io:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Lo:case Do:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Dl:case Nl:return Math.max(i,16)*Math.max(e,8)/4;case Ll:case Fl:return Math.max(i,8)*Math.max(e,8)/2;case Ul:case Ol:case kl:case zl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Bl:case Fo:case Hl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Gl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Vl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Wl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Xl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case $l:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case ql:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Yl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Zl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Jl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Kl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case jl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Ql:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case ec:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case tc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case nc:case ic:case rc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case sc:case oc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case No:case ac:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Tx(i){switch(i){case Cn:case Hu:return{byteLength:1,components:1};case ms:case Gu:case jn:return{byteLength:2,components:1};case Tl:case Al:return{byteLength:2,components:4};case Kn:case El:case Rn:return{byteLength:4,components:1};case Vu:case Wu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?vt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function _p(){let i=null,e=!1,t=null,n=null;function r(s,a){n=i.requestAnimationFrame(r),t(s,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function Dx(i){let e=new WeakMap;function t(u,d){let f=u.array,g=u.usage,m=f.byteLength,_=i.createBuffer();i.bindBuffer(d,_),i.bufferData(d,f,g),u.onUploadCallback();let x;if(f instanceof Float32Array)x=i.FLOAT;else if(typeof Float16Array<"u"&&f instanceof Float16Array)x=i.HALF_FLOAT;else if(f instanceof Uint16Array)x=i.UNSIGNED_SHORT;else if(f instanceof Int16Array)x=i.SHORT;else if(f instanceof Uint32Array)x=i.UNSIGNED_INT;else if(f instanceof Int32Array)x=i.INT;else if(f instanceof Int8Array)x=i.BYTE;else if(f instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:_,type:x,bytesPerElement:f.BYTES_PER_ELEMENT,version:u.version,size:m}}function n(u,d,f){let g=d.array,m=d.updateRanges;if(i.bindBuffer(f,u),m.length===0)i.bufferSubData(f,0,g);else{m.sort(r);let _=0;for(let x=1;x<m.length;x++){let R=m[_],M=m[x];M.start<=R.start+R.count+1?R.count=Math.max(R.count,M.start+M.count-R.start):(++_,m[_]=M)}m.length=_+1;for(let x=0,R=m.length;x<R;x++){let M=m[x];i.bufferSubData(f,M.start*g.BYTES_PER_ELEMENT,g,M.start,M.count)}d.clearUpdateRanges()}d.onUploadCallback()}function r(u,d){return u.start-d.start}function s(u){return u.isInterleavedBufferAttribute&&(u=u.data),e.get(u)}function a(u){u.isInterleavedBufferAttribute&&(u=u.data);let d=e.get(u);d&&(i.deleteBuffer(d.buffer),e.delete(u))}function c(u,d){if(u.isInterleavedBufferAttribute&&(u=u.data),u.isGLBufferAttribute){let g=e.get(u);(!g||g.version<u.version)&&e.set(u,{buffer:u.buffer,type:u.type,bytesPerElement:u.elementSize,version:u.version});return}let f=e.get(u);if(f===void 0)e.set(u,t(u,d));else if(f.version<u.version){if(f.size!==u.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(f.buffer,u,d),f.version=u.version}}return{get:s,remove:a,update:c}}var Fx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Nx=`#ifdef USE_ALPHAHASH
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
#endif`,Ux=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ox=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Bx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,kx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,zx=`#ifdef USE_AOMAP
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
#endif`,Hx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Gx=`#ifdef USE_BATCHING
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
#endif`,Vx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Wx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Xx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,$x=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,qx=`#ifdef USE_IRIDESCENCE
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
#endif`,Yx=`#ifdef USE_BUMPMAP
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
#endif`,Zx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Jx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Kx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,jx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Qx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,ey=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ty=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ny=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,iy=`#define PI 3.141592653589793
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
} // validated`,ry=`vec3 transformedNormal = objectNormal;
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
#endif`,sy=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,oy=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ay=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ly=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,cy="gl_FragColor = linearToOutputTexel( gl_FragColor );",uy=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,hy=`#ifdef USE_ENVMAP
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
#endif`,dy=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,fy=`#ifdef USE_ENVMAP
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
#endif`,py=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,my=`#ifdef USE_ENVMAP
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
#endif`,gy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,_y=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,vy=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,xy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,yy=`#ifdef USE_GRADIENTMAP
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
}`,My=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Sy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,by=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,wy=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Ey=`#ifdef USE_ANISOTROPY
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
#endif`,Ty=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ay=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ry=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Cy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Py=`PhysicalMaterial material;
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
#endif`,Iy=`uniform sampler2D dfgLUT;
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
}`,Ly=`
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
#endif`,Dy=`#if defined( RE_IndirectDiffuse )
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
#endif`,Fy=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ny=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Uy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Oy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,By=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ky=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,zy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Hy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Gy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Vy=`#if defined( USE_POINTS_UV )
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
#endif`,Wy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Xy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,$y=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,qy=`#if defined( USE_MORPHCOLORS )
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
#endif`,Yy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zy=`#ifdef USE_MORPHTARGETS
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
#endif`,Jy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ky=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,jy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Qy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,eM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tM=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,nM=`#ifdef USE_NORMALMAP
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
#endif`,iM=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,rM=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,sM=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,oM=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,aM=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,lM=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,cM=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,uM=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,hM=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dM=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,fM=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,pM=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,mM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,gM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_M=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,vM=`float getShadowMask() {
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
}`,xM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,yM=`#ifdef USE_SKINNING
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
#endif`,MM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,SM=`#ifdef USE_SKINNING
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
#endif`,bM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,wM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,EM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,TM=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,AM=`#ifdef USE_TRANSMISSION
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
#endif`,RM=`#ifdef USE_TRANSMISSION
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
#endif`,CM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,PM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,IM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,LM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,DM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,FM=`uniform sampler2D t2D;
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
}`,NM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,UM=`uniform float backgroundBlurriness;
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
}`,OM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,BM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kM=`#include <common>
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
}`,zM=`#if DEPTH_PACKING == 3200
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
}`,HM=`#define DISTANCE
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
}`,GM=`#define DISTANCE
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
}`,VM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,WM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,XM=`uniform float scale;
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
}`,$M=`uniform vec3 diffuse;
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
}`,qM=`#include <common>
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
}`,YM=`uniform vec3 diffuse;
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
}`,ZM=`#define LAMBERT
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
}`,JM=`#define LAMBERT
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
}`,KM=`#define MATCAP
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
}`,jM=`#define MATCAP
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
}`,QM=`#define NORMAL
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
}`,eS=`#define NORMAL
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
}`,tS=`#define PHONG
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
}`,nS=`#define PHONG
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
}`,iS=`#define STANDARD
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
}`,rS=`#define STANDARD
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
}`,sS=`#define TOON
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
}`,oS=`#define TOON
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
}`,aS=`uniform float size;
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
}`,lS=`uniform vec3 diffuse;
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
}`,cS=`#include <common>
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
}`,uS=`uniform vec3 color;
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
}`,hS=`uniform float rotation;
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
}`,dS=`uniform vec3 diffuse;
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
}`,Ct={alphahash_fragment:Fx,alphahash_pars_fragment:Nx,alphamap_fragment:Ux,alphamap_pars_fragment:Ox,alphatest_fragment:Bx,alphatest_pars_fragment:kx,aomap_fragment:zx,aomap_pars_fragment:Hx,batching_pars_vertex:Gx,batching_vertex:Vx,begin_vertex:Wx,beginnormal_vertex:Xx,bsdfs:$x,iridescence_fragment:qx,bumpmap_pars_fragment:Yx,clipping_planes_fragment:Zx,clipping_planes_pars_fragment:Jx,clipping_planes_pars_vertex:Kx,clipping_planes_vertex:jx,color_fragment:Qx,color_pars_fragment:ey,color_pars_vertex:ty,color_vertex:ny,common:iy,defaultnormal_vertex:ry,displacementmap_pars_vertex:sy,displacementmap_vertex:oy,emissivemap_fragment:ay,emissivemap_pars_fragment:ly,colorspace_fragment:cy,colorspace_pars_fragment:uy,envmap_fragment:hy,envmap_common_pars_fragment:dy,envmap_pars_fragment:fy,envmap_pars_vertex:py,envmap_physical_pars_fragment:Ey,envmap_vertex:my,fog_vertex:gy,fog_pars_vertex:_y,fog_fragment:vy,fog_pars_fragment:xy,gradientmap_pars_fragment:yy,lightmap_pars_fragment:My,lights_lambert_fragment:Sy,lights_lambert_pars_fragment:by,lights_pars_begin:wy,lights_toon_fragment:Ty,lights_toon_pars_fragment:Ay,lights_phong_fragment:Ry,lights_phong_pars_fragment:Cy,lights_physical_fragment:Py,lights_physical_pars_fragment:Iy,lights_fragment_begin:Ly,lights_fragment_maps:Dy,lights_fragment_end:Fy,lightprobes_pars_fragment:Ny,logdepthbuf_fragment:Uy,logdepthbuf_pars_fragment:Oy,logdepthbuf_pars_vertex:By,logdepthbuf_vertex:ky,map_fragment:zy,map_pars_fragment:Hy,map_particle_fragment:Gy,map_particle_pars_fragment:Vy,metalnessmap_fragment:Wy,metalnessmap_pars_fragment:Xy,morphinstance_vertex:$y,morphcolor_vertex:qy,morphnormal_vertex:Yy,morphtarget_pars_vertex:Zy,morphtarget_vertex:Jy,normal_fragment_begin:Ky,normal_fragment_maps:jy,normal_pars_fragment:Qy,normal_pars_vertex:eM,normal_vertex:tM,normalmap_pars_fragment:nM,clearcoat_normal_fragment_begin:iM,clearcoat_normal_fragment_maps:rM,clearcoat_pars_fragment:sM,iridescence_pars_fragment:oM,opaque_fragment:aM,packing:lM,premultiplied_alpha_fragment:cM,project_vertex:uM,dithering_fragment:hM,dithering_pars_fragment:dM,roughnessmap_fragment:fM,roughnessmap_pars_fragment:pM,shadowmap_pars_fragment:mM,shadowmap_pars_vertex:gM,shadowmap_vertex:_M,shadowmask_pars_fragment:vM,skinbase_vertex:xM,skinning_pars_vertex:yM,skinning_vertex:MM,skinnormal_vertex:SM,specularmap_fragment:bM,specularmap_pars_fragment:wM,tonemapping_fragment:EM,tonemapping_pars_fragment:TM,transmission_fragment:AM,transmission_pars_fragment:RM,uv_pars_fragment:CM,uv_pars_vertex:PM,uv_vertex:IM,worldpos_vertex:LM,background_vert:DM,background_frag:FM,backgroundCube_vert:NM,backgroundCube_frag:UM,cube_vert:OM,cube_frag:BM,depth_vert:kM,depth_frag:zM,distance_vert:HM,distance_frag:GM,equirect_vert:VM,equirect_frag:WM,linedashed_vert:XM,linedashed_frag:$M,meshbasic_vert:qM,meshbasic_frag:YM,meshlambert_vert:ZM,meshlambert_frag:JM,meshmatcap_vert:KM,meshmatcap_frag:jM,meshnormal_vert:QM,meshnormal_frag:eS,meshphong_vert:tS,meshphong_frag:nS,meshphysical_vert:iS,meshphysical_frag:rS,meshtoon_vert:sS,meshtoon_frag:oS,points_vert:aS,points_frag:lS,shadow_vert:cS,shadow_frag:uS,sprite_vert:hS,sprite_frag:dS},zo=class extends Nn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new to(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Yt(5,5,5),s=new _i({name:"CubemapFromEquirect",uniforms:Ar(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:gn,blending:Sr});s.uniforms.tEquirect.value=t;let a=new Bt(r,s),c=t.minFilter;return t.minFilter===wr&&(t.minFilter=wn),new ds(1,10,this).update(e,a),t.minFilter=c,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,r);e.setRenderTarget(s)}},uc=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new ds(1,10,null),this._boxMesh=new Bt(new Yt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Ui||e.mapping===tr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Kf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Jf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,s=this._cubeCamera;r.material=n,s.renderTarget=e,s.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Kf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Jf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function hc(i,e,t){return new zo(i,{minFilter:wr,generateMipmaps:e,type:jn,colorSpace:Ys,depthBuffer:t})}function xs(i,e,t){return new _i({name:i,uniforms:e,vertexShader:Ct.cube_vert,fragmentShader:t,side:gn,blending:Sr,depthTest:!1,depthWrite:!1})}function Jf(i){return xs(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Kf(i){return xs(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var fS=256,jf=256,pS=512,ah=class{constructor(e){this._cubeMapGenerator=new uc(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,s=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,a=Math.min(Math.max(Oo(6/s),16),fS),c=Math.min(2*a,jf),u=2/c,d=2/a,f=Math.max(Math.sqrt(Math.max(s*s-d*d/3-u*u/6,0)),.25*d);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=hc(a,!1,!1),n.texture.minFilter=wn);let g=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=mS());let m=this._blurMaterial.uniforms;return m.envMap.value=g.texture,m.falloff.value=-.5/(f*f),m.level.value=Math.log2(g.width/c),m.sourceSize.value=c,m.radius.value=a>16?Math.ceil(4*f/u):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,r=e.mapping===Ui||e.mapping===tr?t[0].width||t[0].image.width:t.width/8,s=Math.min(Math.max(Oo(r),jf),pS);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=hc(s,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function mS(){return xs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ke={common:{diffuse:{value:new bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new St},alphaMap:{value:null},alphaMapTransform:{value:new St},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new St}},envmap:{envMap:{value:null},envMapRotation:{value:new St},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new St}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new St}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new St},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new St},normalScale:{value:new Re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new St},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new St}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new St}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new St}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new bt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new St},alphaTest:{value:0},uvTransform:{value:new St}},sprite:{diffuse:{value:new bt(16777215)},opacity:{value:1},center:{value:new Re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new St},alphaMap:{value:null},alphaMapTransform:{value:new St},alphaTest:{value:0}}},Mi={basic:{uniforms:Mn([Ke.common,Ke.specularmap,Ke.envmap,Ke.aomap,Ke.lightmap,Ke.fog]),vertexShader:Ct.meshbasic_vert,fragmentShader:Ct.meshbasic_frag},lambert:{uniforms:Mn([Ke.common,Ke.specularmap,Ke.envmap,Ke.aomap,Ke.lightmap,Ke.emissivemap,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,Ke.fog,Ke.lights,{emissive:{value:new bt(0)},envMapIntensity:{value:1}}]),vertexShader:Ct.meshlambert_vert,fragmentShader:Ct.meshlambert_frag},phong:{uniforms:Mn([Ke.common,Ke.specularmap,Ke.envmap,Ke.aomap,Ke.lightmap,Ke.emissivemap,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,Ke.fog,Ke.lights,{emissive:{value:new bt(0)},specular:{value:new bt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ct.meshphong_vert,fragmentShader:Ct.meshphong_frag},standard:{uniforms:Mn([Ke.common,Ke.envmap,Ke.aomap,Ke.lightmap,Ke.emissivemap,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,Ke.roughnessmap,Ke.metalnessmap,Ke.fog,Ke.lights,{emissive:{value:new bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ct.meshphysical_vert,fragmentShader:Ct.meshphysical_frag},toon:{uniforms:Mn([Ke.common,Ke.aomap,Ke.lightmap,Ke.emissivemap,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,Ke.gradientmap,Ke.fog,Ke.lights,{emissive:{value:new bt(0)}}]),vertexShader:Ct.meshtoon_vert,fragmentShader:Ct.meshtoon_frag},matcap:{uniforms:Mn([Ke.common,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,Ke.fog,{matcap:{value:null}}]),vertexShader:Ct.meshmatcap_vert,fragmentShader:Ct.meshmatcap_frag},points:{uniforms:Mn([Ke.points,Ke.fog]),vertexShader:Ct.points_vert,fragmentShader:Ct.points_frag},dashed:{uniforms:Mn([Ke.common,Ke.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ct.linedashed_vert,fragmentShader:Ct.linedashed_frag},depth:{uniforms:Mn([Ke.common,Ke.displacementmap]),vertexShader:Ct.depth_vert,fragmentShader:Ct.depth_frag},normal:{uniforms:Mn([Ke.common,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,{opacity:{value:1}}]),vertexShader:Ct.meshnormal_vert,fragmentShader:Ct.meshnormal_frag},sprite:{uniforms:Mn([Ke.sprite,Ke.fog]),vertexShader:Ct.sprite_vert,fragmentShader:Ct.sprite_frag},background:{uniforms:{uvTransform:{value:new St},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ct.background_vert,fragmentShader:Ct.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new St}},vertexShader:Ct.backgroundCube_vert,fragmentShader:Ct.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ct.cube_vert,fragmentShader:Ct.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ct.equirect_vert,fragmentShader:Ct.equirect_frag},distance:{uniforms:Mn([Ke.common,Ke.displacementmap,{referencePosition:{value:new J},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ct.distance_vert,fragmentShader:Ct.distance_frag},shadow:{uniforms:Mn([Ke.lights,Ke.fog,{color:{value:new bt(0)},opacity:{value:1}}]),vertexShader:Ct.shadow_vert,fragmentShader:Ct.shadow_frag}};Mi.physical={uniforms:Mn([Mi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new St},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new St},clearcoatNormalScale:{value:new Re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new St},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new St},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new St},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new St},sheen:{value:0},sheenColor:{value:new bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new St},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new St},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new St},transmissionSamplerSize:{value:new Re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new St},attenuationDistance:{value:0},attenuationColor:{value:new bt(0)},specularColor:{value:new bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new St},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new St},anisotropyVector:{value:new Re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new St}}]),vertexShader:Ct.meshphysical_vert,fragmentShader:Ct.meshphysical_frag};var lc={r:0,b:0,g:0},gS=new gt,vp=new St;vp.set(-1,0,0,0,1,0,0,0,1);function _S(i,e,t,n,r,s){let a=new bt(0),c=r===!0?0:1,u,d,f=null,g=0,m=null,_=new WeakMap,x=null;function R(F){let T=F.isScene===!0?F.background:null;if(T&&T.isTexture){let y=T.mapping;(y===Ui||y===tr||y===Ro||y===Co)&&F.backgroundBlurriness>0&&T.isPMREMTexture===!1?T=M(F):T=e.get(T)}return T}function M(F){let T=F.background,y=_.get(F);y===void 0&&(y={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){y.texture.removeEventListener("dispose",y.onTextureDispose),y.texture=null,y.renderTarget.dispose(),y.renderTarget=null}},_.set(F,y));let b=F.backgroundBlurriness;if(y.texture!==T||y.version!==T.pmremVersion||y.blurriness!==b){let B=T.image;if(!(B&&(T.isCubeTexture===!0?B.length===6&&B.includes(void 0)===!1:B.height>0)))return null;x===null&&(x=new ah(i)),y.renderTarget=x.fromTexture(T,b,y.renderTarget),y.texture!==T&&(y.texture!==null&&y.texture.removeEventListener("dispose",y.onTextureDispose),T.addEventListener("dispose",y.onTextureDispose),y.texture=T),y.version=T.pmremVersion,y.blurriness=b}return y.renderTarget.texture}function S(F){let T=!1,y=R(F);y===null?P(a,c):y&&y.isColor&&(P(y,1),T=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,s):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(i.autoClear||T)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function A(F,T){let y=R(T);y&&y.isCubeTexture?(d===void 0&&(d=new Bt(new Yt(1,1,1),new _i({name:"BackgroundCubeMaterial",uniforms:Ar(Mi.backgroundCube.uniforms),vertexShader:Mi.backgroundCube.vertexShader,fragmentShader:Mi.backgroundCube.fragmentShader,side:gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(b,B,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(d)),d.material.uniforms.envMap.value=y,d.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(gS.makeRotationFromEuler(T.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&d.material.uniforms.backgroundRotation.value.premultiply(vp),d.material.toneMapped=Dt.getTransfer(y.colorSpace)!==Gt,(f!==y||g!==y.version||m!==i.toneMapping)&&(d.material.needsUpdate=!0,f=y,g=y.version,m=i.toneMapping),d.layers.enableAll(),F.unshift(d,d.geometry,d.material,0,0,null)):y&&y.isTexture&&(u===void 0&&(u=new Bt(new vr(2,2),new _i({name:"BackgroundMaterial",uniforms:Ar(Mi.background.uniforms),vertexShader:Mi.background.vertexShader,fragmentShader:Mi.background.fragmentShader,side:er,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(u)),u.material.uniforms.t2D.value=y,u.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,u.material.toneMapped=Dt.getTransfer(y.colorSpace)!==Gt,y.matrixAutoUpdate===!0&&y.updateMatrix(),u.material.uniforms.uvTransform.value.copy(y.matrix),(f!==y||g!==y.version||m!==i.toneMapping)&&(u.material.needsUpdate=!0,f=y,g=y.version,m=i.toneMapping),u.layers.enableAll(),F.unshift(u,u.geometry,u.material,0,0,null))}function P(F,T){F.getRGB(lc,th(i)),t.buffers.color.setClear(lc.r,lc.g,lc.b,T,s)}function E(){d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),_=new WeakMap,x!==null&&(x.dispose(),x=null)}return{getClearColor:function(){return a},setClearColor:function(F,T=1){a.set(F),c=T,P(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(F){c=F,P(a,c)},render:S,addToRenderList:A,dispose:E}}function vS(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=m(null),s=r,a=!1;function c(G,O,X,V,$){let Y=!1,W=g(G,V,X,O);s!==W&&(s=W,d(s.object)),Y=_(G,V,X,$),Y&&x(G,V,X,$),$!==null&&e.update($,i.ELEMENT_ARRAY_BUFFER),(Y||a)&&(a=!1,E(G,O,X,V),$!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get($).buffer))}function u(){return i.createVertexArray()}function d(G){return i.bindVertexArray(G)}function f(G){return i.deleteVertexArray(G)}function g(G,O,X,V){let $=V.wireframe===!0,Y=n[O.id];Y===void 0&&(Y={},n[O.id]=Y);let W=G.isInstancedMesh===!0?G.id:0,te=Y[W];te===void 0&&(te={},Y[W]=te);let ie=te[X.id];ie===void 0&&(ie={},te[X.id]=ie);let Z=ie[$];return Z===void 0&&(Z=m(u()),ie[$]=Z),Z}function m(G){let O=[],X=[],V=[];for(let $=0;$<t;$++)O[$]=0,X[$]=0,V[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:X,attributeDivisors:V,object:G,attributes:{},index:null}}function _(G,O,X,V){let $=s.attributes,Y=O.attributes,W=0,te=X.getAttributes();for(let ie in te)if(te[ie].location>=0){let he=$[ie],Me=Y[ie];if(Me===void 0&&(ie==="instanceMatrix"&&G.instanceMatrix&&(Me=G.instanceMatrix),ie==="instanceColor"&&G.instanceColor&&(Me=G.instanceColor)),he===void 0||he.attribute!==Me||Me&&he.data!==Me.data)return!0;W++}return s.attributesNum!==W||s.index!==V}function x(G,O,X,V){let $={},Y=O.attributes,W=0,te=X.getAttributes();for(let ie in te)if(te[ie].location>=0){let he=Y[ie];he===void 0&&(ie==="instanceMatrix"&&G.instanceMatrix&&(he=G.instanceMatrix),ie==="instanceColor"&&G.instanceColor&&(he=G.instanceColor));let Me={};Me.attribute=he,he&&he.data&&(Me.data=he.data),$[ie]=Me,W++}s.attributes=$,s.attributesNum=W,s.index=V}function R(){let G=s.newAttributes;for(let O=0,X=G.length;O<X;O++)G[O]=0}function M(G){S(G,0)}function S(G,O){let X=s.newAttributes,V=s.enabledAttributes,$=s.attributeDivisors;X[G]=1,V[G]===0&&(i.enableVertexAttribArray(G),V[G]=1),$[G]!==O&&(i.vertexAttribDivisor(G,O),$[G]=O)}function A(){let G=s.newAttributes,O=s.enabledAttributes;for(let X=0,V=O.length;X<V;X++)O[X]!==G[X]&&(i.disableVertexAttribArray(X),O[X]=0)}function P(G,O,X,V,$,Y,W){W===!0?i.vertexAttribIPointer(G,O,X,$,Y):i.vertexAttribPointer(G,O,X,V,$,Y)}function E(G,O,X,V){R();let $=V.attributes,Y=X.getAttributes(),W=O.defaultAttributeValues;for(let te in Y){let ie=Y[te];if(ie.location>=0){let Z=$[te];if(Z===void 0&&(te==="instanceMatrix"&&G.instanceMatrix&&(Z=G.instanceMatrix),te==="instanceColor"&&G.instanceColor&&(Z=G.instanceColor)),Z!==void 0){let he=Z.normalized,Me=Z.itemSize,$e=e.get(Z);if($e===void 0)continue;let ue=$e.buffer,Ce=$e.type,Ye=$e.bytesPerElement,Ze=Ce===i.INT||Ce===i.UNSIGNED_INT||Z.gpuType===El;if(Z.isInterleavedBufferAttribute){let Le=Z.data,je=Le.isInterleavedBuffer===!0?Le.stride:Le.itemSize,Pt=Z.offset;if(Le.isInstancedInterleavedBuffer||Le.isInstancedBufferAttribute){for(let Se=0;Se<ie.locationSize;Se++)S(ie.location+Se,Le.meshPerAttribute);G.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=Le.meshPerAttribute*Le.count)}else for(let Se=0;Se<ie.locationSize;Se++)M(ie.location+Se);i.bindBuffer(i.ARRAY_BUFFER,ue);for(let Se=0;Se<ie.locationSize;Se++)P(ie.location+Se,Me/ie.locationSize,Ce,he,je*Ye,(Pt+Me/ie.locationSize*Se)*Ye,Ze)}else{if(Z.isInstancedBufferAttribute){for(let Le=0;Le<ie.locationSize;Le++)S(ie.location+Le,Z.meshPerAttribute);G.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let Le=0;Le<ie.locationSize;Le++)M(ie.location+Le);i.bindBuffer(i.ARRAY_BUFFER,ue);for(let Le=0;Le<ie.locationSize;Le++)P(ie.location+Le,Me/ie.locationSize,Ce,he,Me*Ye,Me/ie.locationSize*Le*Ye,Ze)}}else if(W!==void 0){let he=W[te];if(he!==void 0)switch(he.length){case 2:i.vertexAttrib2fv(ie.location,he);break;case 3:i.vertexAttrib3fv(ie.location,he);break;case 4:i.vertexAttrib4fv(ie.location,he);break;default:i.vertexAttrib1fv(ie.location,he)}}}}A()}function F(){B();for(let G in n){let O=n[G];for(let X in O){let V=O[X];for(let $ in V){let Y=V[$];for(let W in Y)f(Y[W].object),delete Y[W];delete V[$]}}delete n[G]}}function T(G){if(n[G.id]===void 0)return;let O=n[G.id];for(let X in O){let V=O[X];for(let $ in V){let Y=V[$];for(let W in Y)f(Y[W].object),delete Y[W];delete V[$]}}delete n[G.id]}function y(G){for(let O in n){let X=n[O];for(let V in X){let $=X[V];if($[G.id]===void 0)continue;let Y=$[G.id];for(let W in Y)f(Y[W].object),delete Y[W];delete $[G.id]}}}function b(G){for(let O in n){let X=n[O],V=G.isInstancedMesh===!0?G.id:0,$=X[V];if($!==void 0){for(let Y in $){let W=$[Y];for(let te in W)f(W[te].object),delete W[te];delete $[Y]}delete X[V],Object.keys(X).length===0&&delete n[O]}}}function B(){U(),a=!0,s!==r&&(s=r,d(s.object))}function U(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:c,reset:B,resetDefaultState:U,dispose:F,releaseStatesOfGeometry:T,releaseStatesOfObject:b,releaseStatesOfProgram:y,initAttributes:R,enableAttribute:M,disableUnusedAttributes:A}}function xS(i,e,t){let n;function r(u){n=u}function s(u,d){i.drawArrays(n,u,d),t.update(d,n,1)}function a(u,d,f){f!==0&&(i.drawArraysInstanced(n,u,d,f),t.update(d,n,f))}function c(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,u,0,d,0,f);let m=0;for(let _=0;_<f;_++)m+=d[_];t.update(m,n,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=c}function yS(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let y=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(y){return!(y!==Qn&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function c(y){let b=y===jn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(y!==Cn&&y!==Rn&&!b&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function u(y){if(y==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let d=t.precision!==void 0?t.precision:"highp",f=u(d);f!==d&&(vt("WebGLRenderer:",d,"not supported, using",f,"instead."),d=f);let g=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),m=t.logarithmicDepthBuffer===!0&&g===!1;t.reversedDepthBuffer===!0&&g===!1&&vt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&g===!0&&vt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let _=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),R=i.getParameter(i.MAX_TEXTURE_SIZE),M=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),S=i.getParameter(i.MAX_VERTEX_ATTRIBS),A=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),P=i.getParameter(i.MAX_VARYING_VECTORS),E=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),F=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:u,textureFormatReadable:a,textureTypeReadable:c,precision:d,logarithmicDepthBuffer:m,reversedDepthBuffer:g,maxTextures:_,maxVertexTextures:x,maxTextureSize:R,maxCubemapSize:M,maxAttributes:S,maxVertexUniforms:A,maxVaryings:P,maxFragmentUniforms:E,maxSamples:F,samples:T}}function MS(i){let e=this,t=null,n=0,r=!1,s=!1,a=new Zn,c=new St,u={value:null,needsUpdate:!1};this.uniform=u,this.numPlanes=0,this.numIntersection=0,this.init=function(g,m){let _=g.length!==0||m||n!==0||r;return r=m,n=g.length,_},this.beginShadows=function(){s=!0,f(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(g,m){t=f(g,m,0)},this.setState=function(g,m,_){let x=g.clippingPlanes,R=g.clipIntersection,M=g.clipShadows,S=i.get(g);if(!r||x===null||x.length===0||s&&!M)s?f(null):d();else{let A=s?0:n,P=A*4,E=S.clippingState||null;u.value=E,E=f(x,m,P,_);for(let F=0;F!==P;++F)E[F]=t[F];S.clippingState=E,this.numIntersection=R?this.numPlanes:0,this.numPlanes+=A}};function d(){u.value!==t&&(u.value=t,u.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function f(g,m,_,x){let R=g!==null?g.length:0,M=null;if(R!==0){if(M=u.value,x!==!0||M===null){let S=_+R*4,A=m.matrixWorldInverse;c.getNormalMatrix(A),(M===null||M.length<S)&&(M=new Float32Array(S));for(let P=0,E=_;P!==R;++P,E+=4)a.copy(g[P]).applyMatrix4(A,c),a.normal.toArray(M,E),M[E+3]=a.constant}u.value=M,u.needsUpdate=!0}return e.numPlanes=R,e.numIntersection=0,M}}var Qf=256,SS=3,bS=20,xp=256,yp=16,wS=3,ES=new J,TS=new bt,vs=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new uc(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,s={}){let{size:a=256,position:c=ES}=s,u=this._renderer;this._setSize(a);let d=this._allocateTarget(),f=this._getSourceTarget(!0);t>0&&(f.texture.mipmapsAutoUpdate=!1);let g=u.autoClear,m=u.autoClearColor,_=u.autoClearDepth,x=u.autoClearStencil,R=e.background;u.autoClear=!0,u.autoClearColor=!0,u.autoClearDepth=!0,u.autoClearStencil=!0,R===null&&(e.background=u.getClearColor(TS));let M=new ds(n,r,f);return M.position.copy(c),M.update(u,e),u.autoClear=g,u.autoClearColor=m,u.autoClearDepth=_,u.autoClearStencil=x,e.background=R,t>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(d,t)),this._applyPMREM(d),d}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Qf,Oo(e))}_fromTexture(e,t){e.mapping===Ui||e.mapping===tr?this._setSize(e.image.length===0?Qf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=hc(e,!1,!1),n=Math.log2(e)-SS;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=hc(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=AS(),this._integrationMaterial=RS());let t=this._cubeSize,n=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/yp);for(let a=0;a<=n;a++){let c=i.lodToRoughness(a,n);if(a>n-wS)s.roughness.value=c,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let u=c>0?Math.log2(t)+.5*Math.log2(6/(xp*Math.pow(c,4)))+.5:0;r.roughness.value=c,r.lodBias.value=u,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=CS());let n=this._blurMaterial,r=n.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,n)}};function AS(){return xs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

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
	`)}function RS(){return xs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:yp}},`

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
	`)}function CS(){return xs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${bS}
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
	`)}function PS(i){let e=new WeakMap,t=new WeakMap,n=null;function r(m,_=!1){return m==null?null:_?a(m):s(m)}function s(m){if(m&&m.isTexture){let _=m.mapping;if(_===Ro||_===Co)if(e.has(m)){let x=e.get(m).texture;return c(x,m.mapping)}else{let x=m.image;if(x&&x.height>0){let R=new zo(x.height);return R.fromEquirectangularTexture(i,m),e.set(m,R),m.addEventListener("dispose",d),c(R.texture,m.mapping)}else return null}}return m}function a(m){if(m&&m.isTexture&&m.isPMREMTexture!==!0){let _=m.mapping,x=_===Ro||_===Co,R=_===Ui||_===tr;if(x||R){let M=t.get(m),S=M!==void 0?M.texture.pmremVersion:0;if(m.isRenderTargetTexture&&m.pmremVersion!==S)return n===null&&(n=new vs(i)),M=x?n.fromEquirectangular(m,M):n.fromCubemap(m,M),M.texture.pmremVersion=m.pmremVersion,t.set(m,M),M.texture;if(M!==void 0)return M.texture;{let A=m.image;return x&&A&&A.height>0||R&&A&&u(A)?(n===null&&(n=new vs(i)),M=x?n.fromEquirectangular(m):n.fromCubemap(m),M.texture.pmremVersion=m.pmremVersion,t.set(m,M),m.addEventListener("dispose",f),M.texture):null}}}return m}function c(m,_){return _===Ro?m.mapping=Ui:_===Co&&(m.mapping=tr),m}function u(m){let _=0,x=6;for(let R=0;R<x;R++)m[R]!==void 0&&_++;return _===x}function d(m){let _=m.target;_.removeEventListener("dispose",d);let x=e.get(_);x!==void 0&&(e.delete(_),x.dispose())}function f(m){let _=m.target;_.removeEventListener("dispose",f);let x=t.get(_);x!==void 0&&(t.delete(_),x.dispose())}function g(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:g}}function IS(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r=i.getExtension(n);return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&ui("WebGLRenderer: "+n+" extension not supported."),r}}}function LS(i,e,t,n){let r={},s=new WeakMap,a=new FinalizationRegistry(x=>delete r[x]);function c(x){u(x.target)}function u(x){x.index!==null&&e.remove(x.index);for(let M in x.attributes)e.remove(x.attributes[M]);x.removeEventListener("dispose",c),delete r[x.id],a.unregister(x);let R=s.get(x);R&&(e.remove(R),s.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,t.memory.geometries--}function d(x,R){return r[R.id]!==void 0||(R.addEventListener("dispose",c),r[R.id]=new WeakRef(R),a.register(R,R.id,R),t.memory.geometries++),R}function f(x){let R=x.attributes;for(let M in R)e.update(R[M],i.ARRAY_BUFFER)}function g(x){let R=x.index,M=x.attributes.position,S=0;if(M===void 0)return;let A=R!==null?R.count:M.count-1,P=M.count>=65535?rs:is,E=new P(Math.ceil(A/3)*6,1),F=E.array;if(R!==null){let y=R.array;S=R.version;for(let b=0,B=0;b<A;b+=3){let U=y[b+0],G=y[b+1],O=y[b+2];F[B++]=U,F[B++]=G,F[B++]=G,F[B++]=O,F[B++]=O,F[B++]=U}}else{S=M.version;for(let y=0,b=0;y<A;y+=3){let B=y+0,U=y+1,G=y+2;F[b++]=B,F[b++]=U,F[b++]=U,F[b++]=G,F[b++]=G,F[b++]=B}}E.version=S;let T=s.get(x);T&&e.remove(T),s.set(x,E)}function m(x){let R=s.get(x);if(R){let M=x.index;M!==null&&R.version<M.version&&g(x)}else g(x);return s.get(x)}function _(){for(let x in r){let R=r[x].deref();R!==void 0&&u(R)}}return{get:d,update:f,getWireframeAttribute:m,dispose:_}}function DS(i,e,t){let n;function r(g){n=g}let s,a;function c(g){s=g.type,a=g.bytesPerElement}function u(g,m){i.drawElements(n,m,s,g*a),t.update(m,n,1)}function d(g,m,_){_!==0&&(i.drawElementsInstanced(n,m,s,g*a,_),t.update(m,n,_))}function f(g,m,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,s,g,0,_);let R=0;for(let M=0;M<_;M++)R+=m[M];t.update(R,n,1)}this.setMode=r,this.setIndex=c,this.render=u,this.renderInstances=d,this.renderMultiDraw=f}function FS(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,c){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=c*(s/3);break;case i.LINES:t.lines+=c*(s/2);break;case i.LINE_STRIP:t.lines+=c*(s-1);break;case i.LINE_LOOP:t.lines+=c*s;break;case i.POINTS:t.points+=c*s;break;default:mt("WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function NS(i,e,t){let n=new WeakMap,r=new Xt;function s(a,c,u){let d=a.morphTargetInfluences,f=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,g=f!==void 0?f.length:0,m=n.get(c);if(m===void 0||m.count!==g){let B=function(){y.dispose(),n.delete(c),c.removeEventListener("dispose",B)};m!==void 0&&m.texture.dispose();let _=c.morphAttributes.position!==void 0,x=c.morphAttributes.normal!==void 0,R=c.morphAttributes.color!==void 0,M=c.morphAttributes.position||[],S=c.morphAttributes.normal||[],A=c.morphAttributes.color||[],P=0;_===!0&&(P=1),x===!0&&(P=2),R===!0&&(P=3);let E=c.attributes.position.count*P,F=1;E>e.maxTextureSize&&(F=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);let T=new Float32Array(E*F*4*g),y=new Ks(T,E,F,g);y.type=Rn,y.needsUpdate=!0;let b=P*4;for(let U=0;U<g;U++){let G=M[U],O=S[U],X=A[U],V=E*F*4*U;for(let $=0;$<G.count;$++){let Y=$*b;_===!0&&(r.fromBufferAttribute(G,$),T[V+Y+0]=r.x,T[V+Y+1]=r.y,T[V+Y+2]=r.z,T[V+Y+3]=0),x===!0&&(r.fromBufferAttribute(O,$),T[V+Y+4]=r.x,T[V+Y+5]=r.y,T[V+Y+6]=r.z,T[V+Y+7]=0),R===!0&&(r.fromBufferAttribute(X,$),T[V+Y+8]=r.x,T[V+Y+9]=r.y,T[V+Y+10]=r.z,T[V+Y+11]=X.itemSize===4?r.w:1)}}m={count:g,texture:y,size:new Re(E,F)},n.set(c,m),c.addEventListener("dispose",B)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)u.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let _=0;for(let R=0;R<d.length;R++)_+=d[R];let x=c.morphTargetsRelative?1:1-_;u.getUniforms().setValue(i,"morphTargetBaseInfluence",x),u.getUniforms().setValue(i,"morphTargetInfluences",d)}u.getUniforms().setValue(i,"morphTargetsTexture",m.texture,t),u.getUniforms().setValue(i,"morphTargetsTextureSize",m.size)}return{update:s}}function US(i,e,t,n,r){let s=new WeakMap;function a(d){let f=r.render.frame,g=d.geometry,m=e.get(d,g);if(s.get(m)!==f&&(e.update(m),s.set(m,f)),d.isInstancedMesh&&(d.hasEventListener("dispose",u)===!1&&d.addEventListener("dispose",u),s.get(d)!==f&&(t.update(d.instanceMatrix,i.ARRAY_BUFFER),d.instanceColor!==null&&t.update(d.instanceColor,i.ARRAY_BUFFER),s.set(d,f))),d.isSkinnedMesh){let _=d.skeleton;s.get(_)!==f&&(_.update(),s.set(_,f))}return m}function c(){s=new WeakMap}function u(d){let f=d.target;f.removeEventListener("dispose",u),n.releaseStatesOfObject(f),t.remove(f.instanceMatrix),f.instanceColor!==null&&t.remove(f.instanceColor)}return{update:a,dispose:c}}var OS={[Du]:"LINEAR_TONE_MAPPING",[Fu]:"REINHARD_TONE_MAPPING",[Nu]:"CINEON_TONE_MAPPING",[Ao]:"ACES_FILMIC_TONE_MAPPING",[Ou]:"AGX_TONE_MAPPING",[Bu]:"NEUTRAL_TONE_MAPPING",[Uu]:"CUSTOM_TONE_MAPPING"};function BS(i,e,t,n,r,s){let a=new Nn(e,t,{type:i,depthBuffer:r,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),c=null,u=null,d=null,f=new $t;f.setAttribute("position",new Mt([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new Mt([0,2,0,0,2,0],2));let g=new ul({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),m=new Bt(f,g),_=new wo(-1,1,1,-1,0,1),x=null,R=null,M=!1,S,A=null,P=[],E=!1,F=performance.now();this.setSize=function(T,y){a.setSize(T,y),c!==null&&c.setSize(T,y),u!==null&&u.setSize(T,y);for(let b=0;b<P.length;b++){let B=P[b];B.setSize&&B.setSize(T,y)}},this.setEffects=function(T){P=T,E=P.length>0&&P[0].isRenderPass===!0;let y=a.width,b=a.height;P.length>0&&c===null&&(c=new Nn(y,b,{type:jn,depthBuffer:!1,stencilBuffer:!1}),u=new Nn(y,b,{type:jn,depthBuffer:!1,stencilBuffer:!1}));let B=r===!0&&P.some(U=>U.needsDepthTexture===!0);B!==(a.depthTexture!==null)&&(B===!0&&d===null&&(d=new Ni(y,b),s===!0&&(d.format=xi,d.type=Er)),a.dispose(),a.depthTexture=B?d:null,a.resolveDepthBuffer=B,a.storeMultisampledDepthBuffer=B);for(let U=0;U<P.length;U++){let G=P[U];G.setSize&&G.setSize(y,b),B&&G.needsDepthTexture===!0&&G.setDepthTexture&&G.setDepthTexture(d)}},this.begin=function(T,y){if(M||T.toneMapping===vi&&P.length===0)return!1;if(A=y,y!==null){let b=y.width,B=y.height;(a.width!==b||a.height!==B)&&this.setSize(b,B)}return E===!1&&T.setRenderTarget(a),S=T.toneMapping,T.toneMapping=vi,!0},this.hasRenderPass=function(){return E},this.end=function(T){T.toneMapping=S,M=!0;let y=performance.now(),b=(y-F)/1e3;F=y;let B=a,U=c;for(let G=0;G<P.length;G++){let O=P[G];O.enabled!==!1&&(O.render(T,U,B,b),O.needsSwap!==!1&&(B=U,U=U===c?u:c))}if(x!==T.outputColorSpace||R!==T.toneMapping){x=T.outputColorSpace,R=T.toneMapping,g.defines={},Dt.getTransfer(x)===Gt&&(g.defines.SRGB_TRANSFER="");let G=OS[R];G&&(g.defines[G]=""),g.needsUpdate=!0}g.uniforms.tDiffuse.value=B.texture,T.setRenderTarget(A),T.render(m,_),A=null,M=!1},this.isCompositing=function(){return M},this.dispose=function(){a.dispose(),c!==null&&c.dispose(),u!==null&&u.dispose(),d!==null&&d.dispose(),f.dispose(),g.dispose()}}var Mp=new Tn,Sp=new Ni(1,1),bp=new io(1),wp=new Ks,Ep=new nl,Tp=new to,ep=[],tp=[],np=new Float32Array(16),ip=new Float32Array(9),rp=new Float32Array(4);function ys(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=ep[r];if(s===void 0&&(s=new Float32Array(r),ep[r]=s),e!==0){n.toArray(s,0);for(let a=1,c=0;a!==e;++a)c+=t,i[a].toArray(s,c)}return s}function un(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function hn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function fc(i,e){let t=tp[e];t===void 0&&(t=new Int32Array(e),tp[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function kS(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function zS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(un(t,e))return;i.uniform2fv(this.addr,e),hn(t,e)}}function HS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(un(t,e))return;i.uniform3fv(this.addr,e),hn(t,e)}}function GS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(un(t,e))return;i.uniform4fv(this.addr,e),hn(t,e)}}function VS(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(un(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),hn(t,e)}else{if(un(t,n))return;rp.set(n),i.uniformMatrix2fv(this.addr,!1,rp),hn(t,n)}}function WS(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(un(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),hn(t,e)}else{if(un(t,n))return;ip.set(n),i.uniformMatrix3fv(this.addr,!1,ip),hn(t,n)}}function XS(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(un(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),hn(t,e)}else{if(un(t,n))return;np.set(n),i.uniformMatrix4fv(this.addr,!1,np),hn(t,n)}}function $S(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function qS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(un(t,e))return;i.uniform2iv(this.addr,e),hn(t,e)}}function YS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(un(t,e))return;i.uniform3iv(this.addr,e),hn(t,e)}}function ZS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(un(t,e))return;i.uniform4iv(this.addr,e),hn(t,e)}}function JS(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function KS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(un(t,e))return;i.uniform2uiv(this.addr,e),hn(t,e)}}function jS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(un(t,e))return;i.uniform3uiv(this.addr,e),hn(t,e)}}function QS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(un(t,e))return;i.uniform4uiv(this.addr,e),hn(t,e)}}function pc(i){return i.version===0&&(i.compareFunction=Zu,i.needsUpdate=!0),i}function eb(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?s=pc(Sp):s=Mp,t.setTexture2D(e||s,r)}function tb(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||Ep,r)}function nb(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_CUBE_SHADOW?s=pc(bp):s=Tp,t.setTextureCube(e||s,r)}function ib(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||wp,r)}function rb(i){switch(i){case 5126:return kS;case 35664:return zS;case 35665:return HS;case 35666:return GS;case 35674:return VS;case 35675:return WS;case 35676:return XS;case 5124:case 35670:return $S;case 35667:case 35671:return qS;case 35668:case 35672:return YS;case 35669:case 35673:return ZS;case 5125:return JS;case 36294:return KS;case 36295:return jS;case 36296:return QS;case 35678:case 36198:case 36298:case 36306:case 35682:return eb;case 35679:case 36299:case 36307:return tb;case 35680:case 36300:case 36308:case 36293:return nb;case 36289:case 36303:case 36311:case 36292:return ib}}function sb(i,e){i.uniform1fv(this.addr,e)}function ob(i,e){let t=ys(e,this.size,2);i.uniform2fv(this.addr,t)}function ab(i,e){let t=ys(e,this.size,3);i.uniform3fv(this.addr,t)}function lb(i,e){let t=ys(e,this.size,4);i.uniform4fv(this.addr,t)}function cb(i,e){let t=ys(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function ub(i,e){let t=ys(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function hb(i,e){let t=ys(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function db(i,e){i.uniform1iv(this.addr,e)}function fb(i,e){i.uniform2iv(this.addr,e)}function pb(i,e){i.uniform3iv(this.addr,e)}function mb(i,e){i.uniform4iv(this.addr,e)}function gb(i,e){i.uniform1uiv(this.addr,e)}function _b(i,e){i.uniform2uiv(this.addr,e)}function vb(i,e){i.uniform3uiv(this.addr,e)}function xb(i,e){i.uniform4uiv(this.addr,e)}function yb(i,e,t){let n=this.cache,r=e.length,s=fc(t,r);un(n,s)||(i.uniform1iv(this.addr,s),hn(n,s));let a;this.type===i.SAMPLER_2D_SHADOW?a=pc(Sp):a=Mp;for(let c=0;c!==r;++c)t.setTexture2D(e[c]||a,s[c])}function Mb(i,e,t){let n=this.cache,r=e.length,s=fc(t,r);un(n,s)||(i.uniform1iv(this.addr,s),hn(n,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||Ep,s[a])}function Sb(i,e,t){let n=this.cache,r=e.length,s=fc(t,r);un(n,s)||(i.uniform1iv(this.addr,s),hn(n,s));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=pc(bp):a=Tp;for(let c=0;c!==r;++c)t.setTextureCube(e[c]||a,s[c])}function bb(i,e,t){let n=this.cache,r=e.length,s=fc(t,r);un(n,s)||(i.uniform1iv(this.addr,s),hn(n,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||wp,s[a])}function wb(i){switch(i){case 5126:return sb;case 35664:return ob;case 35665:return ab;case 35666:return lb;case 35674:return cb;case 35675:return ub;case 35676:return hb;case 5124:case 35670:return db;case 35667:case 35671:return fb;case 35668:case 35672:return pb;case 35669:case 35673:return mb;case 5125:return gb;case 36294:return _b;case 36295:return vb;case 36296:return xb;case 35678:case 36198:case 36298:case 36306:case 35682:return yb;case 35679:case 36299:case 36307:return Mb;case 35680:case 36300:case 36308:case 36293:return Sb;case 36289:case 36303:case 36311:case 36292:return bb}}var lh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=rb(t.type)}},ch=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=wb(t.type)}},uh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let c=r[s];c.setValue(e,t[c.id],n)}}},sh=/(\w+)(\])?(\[|\.)?/g;function sp(i,e){i.seq.push(e),i.map[e.id]=e}function Eb(i,e,t){let n=i.name,r=n.length;for(sh.lastIndex=0;;){let s=sh.exec(n),a=sh.lastIndex,c=s[1],u=s[2]==="]",d=s[3];if(u&&(c=c|0),d===void 0||d==="["&&a+2===r){sp(t,d===void 0?new lh(c,i,e):new ch(c,i,e));break}else{let g=t.map[c];g===void 0&&(g=new uh(c),sp(t,g)),t=g}}}var _s=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let c=e.getActiveUniform(t,a),u=e.getUniformLocation(t,c.name);Eb(c,u,this)}let r=[],s=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,a=t.length;s!==a;++s){let c=t[s],u=n[c.id];u.needsUpdate!==!1&&c.setValue(e,u.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&n.push(a)}return n}};function op(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Tb=37297,Ab=0;function Rb(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){let c=a+1;n.push(`${c===e?">":" "} ${c}: ${t[a]}`)}return n.join(`
`)}var ap=new St;function Cb(i){Dt._getMatrix(ap,Dt.workingColorSpace,i);let e=`mat3( ${ap.elements.map(t=>t.toFixed(4))} )`;switch(Dt.getTransfer(i)){case Zs:return[e,"LinearTransferOETF"];case Gt:return[e,"sRGBTransferOETF"];default:return vt("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function lp(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let c=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+Rb(i.getShaderSource(e),c)}else return s}function Pb(i,e){let t=Cb(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Ib={[Du]:"Linear",[Fu]:"Reinhard",[Nu]:"Cineon",[Ao]:"ACESFilmic",[Ou]:"AgX",[Bu]:"Neutral",[Uu]:"Custom"};function Lb(i,e){let t=Ib[e];return t===void 0?(vt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var cc=new J;function Db(){Dt.getLuminanceCoefficients(cc);let i=cc.x.toFixed(4),e=cc.y.toFixed(4),t=cc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Fb(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ko).join(`
`)}function Nb(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Ub(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),a=s.name,c=1;s.type===i.FLOAT_MAT2&&(c=2),s.type===i.FLOAT_MAT3&&(c=3),s.type===i.FLOAT_MAT4&&(c=4),t[a]={type:s.type,location:i.getAttribLocation(e,a),locationSize:c}}return t}function ko(i){return i!==""}function cp(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function up(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Ob=/^[ \t]*#include +<([\w\d./]+)>/gm;function hh(i){return i.replace(Ob,Bb)}function Bb(i,e){let t=Ct[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return hh(t)}var kb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function hp(i){return i.replace(kb,zb)}function zb(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function dp(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var Hb={[Mr]:"SHADOWMAP_TYPE_PCF",[fs]:"SHADOWMAP_TYPE_VSM"};function Gb(i){return Hb[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Vb={[tr]:"ENVMAP_MODE_REFRACTION"};function Wb(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Vb[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Xb={[bl]:"ENVMAP_BLENDING_MULTIPLY",[wf]:"ENVMAP_BLENDING_MIX",[Ef]:"ENVMAP_BLENDING_ADD"};function $b(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Xb[i.combine]||"ENVMAP_BLENDING_NONE"}function qb(i,e,t,n){let r=i.getContext(),s=t.defines,a=t.vertexShader,c=t.fragmentShader,u=Gb(t),d=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=Wb(t),g=$b(t),m=Fb(t),_=Nb(s),x=r.createProgram(),R,M,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(R=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(ko).join(`
`),R.length>0&&(R+=`
`),M=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(ko).join(`
`),M.length>0&&(M+=`
`)):(R=[dp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+u:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ko).join(`
`),M=[dp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.envMap?"#define "+f:"",t.envMap?"#define "+g:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+u:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==vi?"#define TONE_MAPPING":"",t.toneMapping!==vi?Ct.tonemapping_pars_fragment:"",t.toneMapping!==vi?Lb("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ct.colorspace_pars_fragment,Pb("linearToOutputTexel",t.outputColorSpace),Db(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ko).join(`
`)),a=hh(a),a=cp(a,t),a=up(a,t),c=hh(c),c=cp(c,t),c=up(c,t),a=hp(a),c=hp(c),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,R=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+R,M=["#define varying in",t.glslVersion===Ju?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ju?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+M);let A=S+R+a,P=S+M+c,E=op(r,r.VERTEX_SHADER,A),F=op(r,r.FRAGMENT_SHADER,P);r.attachShader(x,E),r.attachShader(x,F),t.index0AttributeName!==void 0?r.bindAttribLocation(x,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function T(U){if(i.debug.checkShaderErrors){let G=r.getProgramInfoLog(x)||"",O=r.getShaderInfoLog(E)||"",X=r.getShaderInfoLog(F)||"",V=G.trim(),$=O.trim(),Y=X.trim(),W=!0,te=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(W=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,x,E,F);else{let ie=lp(r,E,"vertex"),Z=lp(r,F,"fragment");mt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+V+`
`+ie+`
`+Z)}else V!==""?vt("WebGLProgram: Program Info Log:",V):($===""||Y==="")&&(te=!1);te&&(U.diagnostics={runnable:W,programLog:V,vertexShader:{log:$,prefix:R},fragmentShader:{log:Y,prefix:M}})}r.deleteShader(E),r.deleteShader(F),y=new _s(r,x),b=Ub(r,x)}let y;this.getUniforms=function(){return y===void 0&&T(this),y};let b;this.getAttributes=function(){return b===void 0&&T(this),b};let B=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return B===!1&&(B=r.getProgramParameter(x,Tb)),B},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Ab++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=E,this.fragmentShader=F,this}var Yb=0,dh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new fh(e),t.set(e,n)),n}},fh=class{constructor(e){this.id=Yb++,this.code=e,this.usedTimes=0}};function Zb(i){return i===nr||i===Fo||i===No}function Jb(i,e,t,n,r,s){let a=new ts,c=new dh,u=new Set,d=[],f=new Map,g=n.logarithmicDepthBuffer,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(y){return u.add(y),y===0?"uv":`uv${y}`}function x(y,b,B,U,G,O){let X=U.fog,V=G.geometry,$=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?U.environment:null,Y=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,W=e.get(y.envMap||$,Y),te=m[y.type],ie=n.precision;y.precision!==null&&(ie=n.getMaxPrecision(y.precision),ie!==y.precision&&vt("WebGLProgram.getParameters:",y.precision,"not supported, using",ie,"instead."));let Z=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,he=Z!==void 0?Z.length:0,Me=0;V.morphAttributes.position!==void 0&&(Me=1),V.morphAttributes.normal!==void 0&&(Me=2),V.morphAttributes.color!==void 0&&(Me=3);let $e,ue,Ce,Ye;if(te){let ze=Mi[te];$e=ze.vertexShader,ue=ze.fragmentShader}else{$e=y.vertexShader,ue=y.fragmentShader;let ze=c.getVertexShaderStage(y),wt=c.getFragmentShaderStage(y);c.update(y,ze,wt),Ce=ze.id,Ye=wt.id}let Ze=i.getRenderTarget(),Le=i.state.buffers.depth.getReversed(),je=G.isInstancedMesh===!0,Pt=G.isBatchedMesh===!0,Se=!!y.map,Oe=!!y.matcap,yt=!!W,ye=yt&&W.isPMREMTexture===!0,De=!!y.aoMap,Ne=!!y.lightMap,qe=!!y.bumpMap&&y.wireframe===!1,Be=!!y.normalMap,xt=!!y.displacementMap,tt=!!y.emissiveMap,re=!!y.metalnessMap,le=!!y.roughnessMap,ge=y.anisotropy>0,z=y.clearcoat>0,Ue=y.diffuseRoughness>0,Fe=y.dispersion>0,nt=y.retroreflectivity>0,be=y.iridescence>0,ut=y.sheen>0,rt=y.transmission>0,at=ge&&!!y.anisotropyMap,k=z&&!!y.clearcoatMap,L=z&&!!y.clearcoatNormalMap,oe=z&&!!y.clearcoatRoughnessMap,Ae=Ue&&!!y.diffuseRoughnessMap,xe=be&&!!y.iridescenceMap,ke=be&&!!y.iridescenceThicknessMap,Ve=ut&&!!y.sheenColorMap,pe=ut&&!!y.sheenRoughnessMap,me=!!y.specularMap,He=!!y.specularColorMap,et=!!y.specularIntensityMap,q=rt&&!!y.transmissionMap,fe=rt&&!!y.thicknessMap,we=!!y.gradientMap,ee=!!y.alphaMap,ne=y.alphaTest>0,Ge=!!y.alphaHash,ht=!!y.extensions,Ee=vi;y.toneMapped&&(Ze===null||Ze.isXRRenderTarget===!0)&&(Ee=i.toneMapping);let ft=ye?W.isCompressedCubeTexture?W.image[0].mipmaps:W.mipmaps:null,ot={shaderID:te,shaderType:y.type,shaderName:y.name,vertexShader:$e,fragmentShader:ue,defines:y.defines,customVertexShaderID:Ce,customFragmentShaderID:Ye,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:ie,batching:Pt,batchingColor:Pt&&G._colorsTexture!==null,instancing:je,instancingColor:je&&G.instanceColor!==null,instancingMorph:je&&G.morphTexture!==null,outputColorSpace:Ze===null?i.outputColorSpace:Ze.isXRRenderTarget===!0?Ze.texture.colorSpace:Dt.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:Se,matcap:Oe,envMap:yt,envMapMode:yt&&W.mapping,envMapPMREM:ye,envMapMaxLod:ye?ft.length-1:null,envMapSize:ye?ft[0].width:null,aoMap:De,lightMap:Ne,bumpMap:qe,normalMap:Be,displacementMap:xt,emissiveMap:tt,normalMapObjectSpace:Be&&y.normalMapType===Rf,normalMapTangentSpace:Be&&y.normalMapType===Uo,packedNormalMap:Be&&y.normalMapType===Uo&&Zb(y.normalMap.format),metalnessMap:re,roughnessMap:le,anisotropy:ge,anisotropyMap:at,clearcoat:z,clearcoatMap:k,clearcoatNormalMap:L,clearcoatRoughnessMap:oe,diffuseRoughness:Ue,diffuseRoughnessMap:Ae,dispersion:Fe,retroreflection:nt,iridescence:be,iridescenceMap:xe,iridescenceThicknessMap:ke,sheen:ut,sheenColorMap:Ve,sheenRoughnessMap:pe,specularMap:me,specularColorMap:He,specularIntensityMap:et,transmission:rt,transmissionMap:q,thicknessMap:fe,gradientMap:we,opaque:y.transparent===!1&&y.blending===ps&&y.alphaToCoverage===!1,alphaMap:ee,alphaTest:ne,alphaHash:Ge,combine:y.combine,mapUv:Se&&_(y.map.channel),aoMapUv:De&&_(y.aoMap.channel),lightMapUv:Ne&&_(y.lightMap.channel),bumpMapUv:qe&&_(y.bumpMap.channel),normalMapUv:Be&&_(y.normalMap.channel),displacementMapUv:xt&&_(y.displacementMap.channel),emissiveMapUv:tt&&_(y.emissiveMap.channel),metalnessMapUv:re&&_(y.metalnessMap.channel),roughnessMapUv:le&&_(y.roughnessMap.channel),anisotropyMapUv:at&&_(y.anisotropyMap.channel),clearcoatMapUv:k&&_(y.clearcoatMap.channel),clearcoatNormalMapUv:L&&_(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:oe&&_(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ae&&_(y.diffuseRoughnessMap.channel),iridescenceMapUv:xe&&_(y.iridescenceMap.channel),iridescenceThicknessMapUv:ke&&_(y.iridescenceThicknessMap.channel),sheenColorMapUv:Ve&&_(y.sheenColorMap.channel),sheenRoughnessMapUv:pe&&_(y.sheenRoughnessMap.channel),specularMapUv:me&&_(y.specularMap.channel),specularColorMapUv:He&&_(y.specularColorMap.channel),specularIntensityMapUv:et&&_(y.specularIntensityMap.channel),transmissionMapUv:q&&_(y.transmissionMap.channel),thicknessMapUv:fe&&_(y.thicknessMap.channel),alphaMapUv:ee&&_(y.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(Be||ge),vertexNormals:!!V.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!V.attributes.uv&&(Se||ee),fog:!!X,useFog:y.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||V.attributes.normal===void 0&&Be===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:g,reversedDepthBuffer:Le,skinning:G.isSkinnedMesh===!0,hasPositionAttribute:V.attributes.position!==void 0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:he,morphTextureStride:Me,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:O.filter(ze=>ze.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&B.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ee,decodeVideoTexture:Se&&y.map.isVideoTexture===!0&&Dt.getTransfer(y.map.colorSpace)===Gt,decodeVideoTextureEmissive:tt&&y.emissiveMap.isVideoTexture===!0&&Dt.getTransfer(y.emissiveMap.colorSpace)===Gt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===cn,flipSided:y.side===gn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:ht&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ht&&y.extensions.multiDraw===!0||Pt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return ot.vertexUv1s=u.has(1),ot.vertexUv2s=u.has(2),ot.vertexUv3s=u.has(3),u.clear(),ot}function R(y){let b=[];if(y.shaderID?b.push(y.shaderID):(b.push(y.customVertexShaderID),b.push(y.customFragmentShaderID)),y.defines!==void 0)for(let B in y.defines)b.push(B),b.push(y.defines[B]);return y.isRawShaderMaterial===!1&&(M(b,y),S(b,y)),b.push(y.customProgramCacheKey),b.join()}function M(y,b){y.push(b.precision),y.push(b.outputColorSpace),y.push(b.envMapMode),y.push(b.envMapPMREM),y.push(b.envMapMaxLod),y.push(b.envMapSize),y.push(b.mapUv),y.push(b.alphaMapUv),y.push(b.lightMapUv),y.push(b.aoMapUv),y.push(b.bumpMapUv),y.push(b.normalMapUv),y.push(b.displacementMapUv),y.push(b.emissiveMapUv),y.push(b.metalnessMapUv),y.push(b.roughnessMapUv),y.push(b.anisotropyMapUv),y.push(b.clearcoatMapUv),y.push(b.clearcoatNormalMapUv),y.push(b.clearcoatRoughnessMapUv),y.push(b.diffuseRoughnessMapUv),y.push(b.iridescenceMapUv),y.push(b.iridescenceThicknessMapUv),y.push(b.sheenColorMapUv),y.push(b.sheenRoughnessMapUv),y.push(b.specularMapUv),y.push(b.specularColorMapUv),y.push(b.specularIntensityMapUv),y.push(b.transmissionMapUv),y.push(b.thicknessMapUv),y.push(b.combine),y.push(b.fogExp2),y.push(b.sizeAttenuation),y.push(b.morphTargetsCount),y.push(b.numSunLights),y.push(b.numDirLights),y.push(b.numPointLights),y.push(b.numSpotLights),y.push(b.numSpotLightMaps),y.push(b.numHemiLights),y.push(b.numRectAreaLights),y.push(b.numSunLightShadows),y.push(b.numDirLightShadows),y.push(b.numPointLightShadows),y.push(b.numSpotLightShadows),y.push(b.numSpotLightShadowsWithMaps),y.push(b.numLightProbeGrids),y.push(b.shadowMapType),y.push(b.toneMapping),y.push(b.numClippingPlanes),y.push(b.numClipIntersection),y.push(b.depthPacking)}function S(y,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),y.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),y.push(a.mask)}function A(y){let b=m[y.type],B;if(b){let U=Mi[b];B=qf.clone(U.uniforms)}else B=y.uniforms;return B}function P(y,b){let B=f.get(b);return B!==void 0?++B.usedTimes:(B=new qb(i,b,y,r),d.push(B),f.set(b,B)),B}function E(y){if(--y.usedTimes===0){let b=d.indexOf(y);d[b]=d[d.length-1],d.pop(),f.delete(y.cacheKey),y.destroy()}}function F(y){c.remove(y)}function T(){c.dispose()}return{getParameters:x,getProgramCacheKey:R,getUniforms:A,acquireProgram:P,releaseProgram:E,releaseShaderCache:F,programs:d,dispose:T}}function Kb(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let c=i.get(a);return c===void 0&&(c={},i.set(a,c)),c}function n(a){i.delete(a)}function r(a,c,u){i.get(a)[c]=u}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function jb(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function fp(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function pp(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function a(m){let _=0;return m.isInstancedMesh&&(_+=2),m.isSkinnedMesh&&(_+=1),_}function c(m,_,x,R,M,S){let A=i[e];return A===void 0?(A={id:m.id,object:m,geometry:_,material:x,materialVariant:a(m),groupOrder:R,renderOrder:m.renderOrder,z:M,group:S},i[e]=A):(A.id=m.id,A.object=m,A.geometry=_,A.material=x,A.materialVariant=a(m),A.groupOrder=R,A.renderOrder=m.renderOrder,A.z=M,A.group=S),e++,A}function u(m,_,x,R,M,S,A){A.reversedDepth===!0&&(M=-M);let P=c(m,_,x,R,M,S);x.transmission>0?n.push(P):x.transparent===!0?r.push(P):t.push(P)}function d(m,_,x,R,M,S){let A=c(m,_,x,R,M,S);x.transmission>0?n.unshift(A):x.transparent===!0?r.unshift(A):t.unshift(A)}function f(m,_){t.length>1&&t.sort(m||jb),n.length>1&&n.sort(_||fp),r.length>1&&r.sort(_||fp)}function g(){for(let m=e,_=i.length;m<_;m++){let x=i[m];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:u,unshift:d,finish:g,sort:f}}function Qb(){let i=new WeakMap;function e(n,r){let s=i.get(n),a;return s===void 0?(a=new pp,i.set(n,[a])):r>=s.length?(a=new pp,s.push(a)):a=s[r],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function e1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new J,color:new bt};break;case"SpotLight":t={position:new J,direction:new J,color:new bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new J,color:new bt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new J,skyColor:new bt,groundColor:new bt};break;case"RectAreaLight":t={color:new bt,position:new J,halfWidth:new J,halfHeight:new J};break}return i[e.id]=t,t}}}function t1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var n1=0;function i1(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function r1(i){let e=new e1,t=t1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},r=new J,s=new gt,a=new gt;function c(d){let f=0,g=0,m=0,_=0,x=0,R=0,M=0,S=0,A=0,P=0,E=0,F=0,T=0,y=0,b=0,B=0;d.sort(i1);for(let G=0,O=d.length;G<O;G++){let X=d[G],V=X.color,$=X.intensity,Y=X.distance,W=null;if(X.shadow&&X.shadow.map&&(X.shadow.map.texture.format===nr?W=X.shadow.map.texture:W=X.shadow.map.depthTexture||X.shadow.map.texture),X.isAmbientLight)f+=V.r*$,g+=V.g*$,m+=V.b*$;else if(X.isSunLight){let te=e.get(X);if(te.color.copy(X.color).multiplyScalar(X.intensity),X.castShadow){let ie=X.shadow,Z=t.get(X);Z.shadowIntensity=ie.intensity,Z.shadowBias=ie.bias,Z.shadowNormalBias=ie.normalBias,Z.shadowRadius=ie.radius,Z.shadowMapSize.copy(ie.mapSize).multiply(ie.getFrameExtents()),n.sunShadow[x]=Z,n.sunShadowMap[x]=W;let he=ie.getViewportCount();for(let Me=0;Me<he;Me++)n.sunShadowMatrix[R+Me]=ie.getMatrix(Me),n.sunShadowCascade[R+Me]=ie._cascadeData[Me];R+=he,x++}n.sun[_]=te,_++}else if(X.isDirectionalLight){let te=e.get(X);if(te.color.copy(X.color).multiplyScalar(X.intensity),X.castShadow){let ie=X.shadow,Z=t.get(X);Z.shadowIntensity=ie.intensity,Z.shadowBias=ie.bias,Z.shadowNormalBias=ie.normalBias,Z.shadowRadius=ie.radius,Z.shadowMapSize=ie.mapSize,n.directionalShadow[M]=Z,n.directionalShadowMap[M]=W,n.directionalShadowMatrix[M]=X.shadow.matrix,F++}n.directional[M]=te,M++}else if(X.isSpotLight){let te=e.get(X);te.position.setFromMatrixPosition(X.matrixWorld),te.color.copy(V).multiplyScalar($),te.distance=Y,te.coneCos=Math.cos(X.angle),te.penumbraCos=Math.cos(X.angle*(1-X.penumbra)),te.decay=X.decay,n.spot[A]=te;let ie=X.shadow;if(X.map&&(n.spotLightMap[b]=X.map,b++,ie.updateMatrices(X),X.castShadow&&B++),n.spotLightMatrix[A]=ie.matrix,X.castShadow){let Z=t.get(X);Z.shadowIntensity=ie.intensity,Z.shadowBias=ie.bias,Z.shadowNormalBias=ie.normalBias,Z.shadowRadius=ie.radius,Z.shadowMapSize=ie.mapSize,n.spotShadow[A]=Z,n.spotShadowMap[A]=W,y++}A++}else if(X.isRectAreaLight){let te=e.get(X);te.color.copy(V).multiplyScalar($),te.halfWidth.set(X.width*.5,0,0),te.halfHeight.set(0,X.height*.5,0),n.rectArea[P]=te,P++}else if(X.isPointLight){let te=e.get(X);if(te.color.copy(X.color).multiplyScalar(X.intensity),te.distance=X.distance,te.decay=X.decay,X.castShadow){let ie=X.shadow,Z=t.get(X);Z.shadowIntensity=ie.intensity,Z.shadowBias=ie.bias,Z.shadowNormalBias=ie.normalBias,Z.shadowRadius=ie.radius,Z.shadowMapSize=ie.mapSize,Z.shadowCameraNear=ie.camera.near,Z.shadowCameraFar=ie.camera.far,n.pointShadow[S]=Z,n.pointShadowMap[S]=W,n.pointShadowMatrix[S]=X.shadow.matrix,T++}n.point[S]=te,S++}else if(X.isHemisphereLight){let te=e.get(X);te.skyColor.copy(X.color).multiplyScalar($),te.groundColor.copy(X.groundColor).multiplyScalar($),n.hemi[E]=te,E++}}P>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ke.LTC_FLOAT_1,n.rectAreaLTC2=Ke.LTC_FLOAT_2):(n.rectAreaLTC1=Ke.LTC_HALF_1,n.rectAreaLTC2=Ke.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=g,n.ambient[2]=m;let U=n.hash;(U.sunLength!==_||U.directionalLength!==M||U.pointLength!==S||U.spotLength!==A||U.rectAreaLength!==P||U.hemiLength!==E||U.numSunShadows!==x||U.numDirectionalShadows!==F||U.numPointShadows!==T||U.numSpotShadows!==y||U.numSpotMaps!==b)&&(n.sun.length=_,n.directional.length=M,n.spot.length=A,n.rectArea.length=P,n.point.length=S,n.hemi.length=E,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=R,n.sunShadowCascade.length=R,n.directionalShadow.length=F,n.directionalShadowMap.length=F,n.directionalShadowMatrix.length=F,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=y,n.spotShadowMap.length=y,n.spotLightMatrix.length=y+b-B,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=B,U.sunLength=_,U.directionalLength=M,U.pointLength=S,U.spotLength=A,U.rectAreaLength=P,U.hemiLength=E,U.numSunShadows=x,U.numDirectionalShadows=F,U.numPointShadows=T,U.numSpotShadows=y,U.numSpotMaps=b,n.version=n1++)}function u(d,f){let g=0,m=0,_=0,x=0,R=0,M=0,S=f.matrixWorldInverse;for(let A=0,P=d.length;A<P;A++){let E=d[A];if(E.isSunLight){let F=n.sun[g];F.direction.setFromMatrixPosition(E.matrixWorld),F.direction.transformDirection(S),g++}else if(E.isDirectionalLight){let F=n.directional[m];F.direction.setFromMatrixPosition(E.matrixWorld),r.setFromMatrixPosition(E.target.matrixWorld),F.direction.sub(r),F.direction.transformDirection(S),m++}else if(E.isSpotLight){let F=n.spot[x];F.position.setFromMatrixPosition(E.matrixWorld),F.position.applyMatrix4(S),F.direction.setFromMatrixPosition(E.matrixWorld),r.setFromMatrixPosition(E.target.matrixWorld),F.direction.sub(r),F.direction.transformDirection(S),x++}else if(E.isRectAreaLight){let F=n.rectArea[R];F.position.setFromMatrixPosition(E.matrixWorld),F.position.applyMatrix4(S),a.identity(),s.copy(E.matrixWorld),s.premultiply(S),a.extractRotation(s),F.halfWidth.set(E.width*.5,0,0),F.halfHeight.set(0,E.height*.5,0),F.halfWidth.applyMatrix4(a),F.halfHeight.applyMatrix4(a),R++}else if(E.isPointLight){let F=n.point[_];F.position.setFromMatrixPosition(E.matrixWorld),F.position.applyMatrix4(S),_++}else if(E.isHemisphereLight){let F=n.hemi[M];F.direction.setFromMatrixPosition(E.matrixWorld),F.direction.transformDirection(S),M++}}}return{setup:c,setupView:u,state:n}}function mp(i){let e=new r1(i),t=[],n=[],r=[];function s(g){f.camera=g,t.length=0,n.length=0,r.length=0}function a(g){g.isLightProbeGrid?r.push(g):t.push(g)}function c(g){n.push(g)}function u(){e.setup(t),r.sort((g,m)=>g.priority-m.priority||g.id-m.id)}function d(g){e.setupView(t,g)}let f={lightsArray:t,shadowsArray:n,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:f,setupLights:u,setupLightsView:d,pushLight:a,pushShadow:c}}function s1(i){let e=new WeakMap;function t(r,s=0){let a=e.get(r),c;return a===void 0?(c=new mp(i),e.set(r,[c])):s>=a.length?(c=new mp(i),a.push(c)):c=a[s],c}function n(){e=new WeakMap}return{get:t,dispose:n}}var o1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,a1=`uniform sampler2D shadow_pass;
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
}`,l1=[new J(1,0,0),new J(-1,0,0),new J(0,1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1)],c1=[new J(0,-1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1),new J(0,-1,0),new J(0,-1,0)],gp=new gt,Bo=new J,oh=new J;function u1(i,e,t){let n=new Zi,r=new Re,s=new Re,a=new Xt,c=new us,u=new hl,d={},f=t.maxTextureSize,g={[er]:gn,[gn]:er,[cn]:cn},m=new _i({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Re},radius:{value:4}},vertexShader:o1,fragmentShader:a1}),_=m.clone();_.defines.HORIZONTAL_PASS=1;let x=new $t;x.setAttribute("position",new bn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let R=new Bt(x,m),M=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Mr;let S=this.type;this.render=function(T,y,b){if(M.enabled===!1||M.autoUpdate===!1&&M.needsUpdate===!1||T.length===0)return;this.type===sf&&(vt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Mr);let B=i.getRenderTarget(),U=i.getActiveCubeFace(),G=i.getActiveMipmapLevel(),O=i.state;O.setBlending(Sr),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let X=S!==this.type;X&&y.traverse(function(V){V.material&&(Array.isArray(V.material)?V.material.forEach($=>$.needsUpdate=!0):V.material.needsUpdate=!0)});for(let V=0,$=T.length;V<$;V++){let Y=T[V],W=Y.shadow;if(W===void 0){vt("WebGLShadowMap:",Y,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;r.copy(W.mapSize);let te=W.getFrameExtents();r.multiply(te),s.copy(W.mapSize),(r.x>f||r.y>f)&&(r.x>f&&(s.x=Math.floor(f/te.x),r.x=s.x*te.x,W.mapSize.x=s.x),r.y>f&&(s.y=Math.floor(f/te.y),r.y=s.y*te.y,W.mapSize.y=s.y));let ie=i.state.buffers.depth.getReversed();if(W.camera._reversedDepth=ie,W.map===null||X===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===fs){if(Y.isPointLight){vt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new Nn(r.x,r.y,{format:nr,type:jn,minFilter:wn,magFilter:wn,generateMipmaps:!1}),W.map.texture.name=Y.name+".shadowMap",W.map.depthTexture=new Ni(r.x,r.y,Rn),W.map.depthTexture.name=Y.name+".shadowMapDepth",W.map.depthTexture.format=di,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=en,W.map.depthTexture.magFilter=en}else Y.isPointLight?(W.map=new zo(r.x),W.map.depthTexture=new io(r.x,Kn)):(W.map=new Nn(r.x,r.y),W.map.depthTexture=new Ni(r.x,r.y,Kn)),W.map.depthTexture.name=Y.name+".shadowMap",W.map.depthTexture.format=di,this.type===Mr?(W.map.depthTexture.compareFunction=ie?Yu:qu,W.map.depthTexture.minFilter=wn,W.map.depthTexture.magFilter=wn):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=en,W.map.depthTexture.magFilter=en);W.camera.updateProjectionMatrix()}W.map.isWebGLCubeRenderTarget!==!0&&(W.map.width!==r.x||W.map.height!==r.y)&&W.map.setSize(r.x,r.y);let Z=W.map.isWebGLCubeRenderTarget?6:W.getViewportCount();Y.isPointLight!==!0&&W.updateMatrices(Y,b);let he=(W.camera.layers.mask&4294967294)!==0?W.camera.layers:b.layers;for(let Me=0;Me<Z;Me++){let $e=W.getCamera(Me);if(Y.isPointLight){let ue=W.camera,Ce=W.matrix,Ye=Y.distance||ue.far;Ye!==ue.far&&(ue.far=Ye,ue.updateProjectionMatrix()),Bo.setFromMatrixPosition(Y.matrixWorld),ue.position.copy(Bo),oh.copy(ue.position),oh.add(l1[Me]),ue.up.copy(c1[Me]),ue.lookAt(oh),ue.updateMatrixWorld(),Ce.makeTranslation(-Bo.x,-Bo.y,-Bo.z),gp.multiplyMatrices(ue.projectionMatrix,ue.matrixWorldInverse),W._frustum.setFromProjectionMatrix(gp,ue.coordinateSystem,ue.reversedDepth)}if(W.map.isWebGLCubeRenderTarget)i.setRenderTarget(W.map,Me),i.clear();else{Me===0&&(i.setRenderTarget(W.map),i.clear());let ue=W.getViewport(Me);a.set(s.x*ue.x,s.y*ue.y,s.x*ue.z,s.y*ue.w),O.viewport(a)}n=W.getFrustum(Me),E(y,b,$e,Y,he,this.type)}W.isPointLightShadow!==!0&&this.type===fs&&A(W,b),W.needsUpdate=!1}S=this.type,M.needsUpdate=!1,i.setRenderTarget(B,U,G)};function A(T,y){let b=e.update(R);m.defines.VSM_SAMPLES!==T.blurSamples&&(m.defines.VSM_SAMPLES=T.blurSamples,_.defines.VSM_SAMPLES=T.blurSamples,m.needsUpdate=!0,_.needsUpdate=!0),T.mapPass===null?T.mapPass=new Nn(r.x,r.y,{format:nr,type:jn}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),m.uniforms.shadow_pass.value=T.map.depthTexture,m.uniforms.resolution.value.set(T.map.width,T.map.height),m.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(y,null,b,m,R,null),_.uniforms.shadow_pass.value=T.mapPass.texture,_.uniforms.resolution.value.set(T.map.width,T.map.height),_.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(y,null,b,_,R,null)}function P(T,y,b,B){let U=null,G=b.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(G!==void 0)U=G;else if(U=b.isPointLight===!0?u:c,i.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let O=U.uuid,X=y.uuid,V=d[O];V===void 0&&(V={},d[O]=V);let $=V[X];$===void 0&&($=U.clone(),V[X]=$,y.addEventListener("dispose",F)),U=$}if(U.visible=y.visible,U.wireframe=y.wireframe,B===fs?U.side=y.shadowSide!==null?y.shadowSide:y.side:U.side=y.shadowSide!==null?y.shadowSide:g[y.side],U.alphaMap=y.alphaMap,U.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,U.map=y.map,U.clipShadows=y.clipShadows,U.clippingPlanes=y.clippingPlanes,U.clipIntersection=y.clipIntersection,U.displacementMap=y.displacementMap,U.displacementScale=y.displacementScale,U.displacementBias=y.displacementBias,U.wireframeLinewidth=y.wireframeLinewidth,U.linewidth=y.linewidth,b.isPointLight===!0&&U.isMeshDistanceMaterial===!0){let O=i.properties.get(U);O.light=b}return U}function E(T,y,b,B,U,G){if(T.visible===!1)return;if(T.layers.test(U)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&G===fs)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,T.matrixWorld);let V=e.update(T),$=T.material;if(Array.isArray($)){let Y=V.groups;for(let W=0,te=Y.length;W<te;W++){let ie=Y[W],Z=$[ie.materialIndex];if(Z&&Z.visible){let he=P(T,Z,B,G);T.onBeforeShadow(i,T,y,b,V,he,ie),i.renderBufferDirect(b,null,V,he,T,ie),T.onAfterShadow(i,T,y,b,V,he,ie)}}}else if($.visible){let Y=P(T,$,B,G);T.onBeforeShadow(i,T,y,b,V,Y,null),i.renderBufferDirect(b,null,V,Y,T,null),T.onAfterShadow(i,T,y,b,V,Y,null)}}let X=T.children;for(let V=0,$=X.length;V<$;V++)E(X[V],y,b,B,U,G)}function F(T){T.target.removeEventListener("dispose",F);for(let b in d){let B=d[b],U=T.target.uuid;U in B&&(B[U].dispose(),delete B[U])}}}function h1(i,e){function t(){let q=!1,fe=new Xt,we=null,ee=new Xt(0,0,0,0);return{setMask:function(ne){we!==ne&&!q&&(i.colorMask(ne,ne,ne,ne),we=ne)},setLocked:function(ne){q=ne},setClear:function(ne,Ge,ht,Ee,ft){ft===!0&&(ne*=Ee,Ge*=Ee,ht*=Ee),fe.set(ne,Ge,ht,Ee),ee.equals(fe)===!1&&(i.clearColor(ne,Ge,ht,Ee),ee.copy(fe))},reset:function(){q=!1,we=null,ee.set(-1,0,0,0)}}}function n(){let q=!1,fe=!1,we=null,ee=null,ne=null;return{setReversed:function(Ge){if(fe!==Ge){let ht=e.get("EXT_clip_control");Ge?ht.clipControlEXT(ht.LOWER_LEFT_EXT,ht.ZERO_TO_ONE_EXT):ht.clipControlEXT(ht.LOWER_LEFT_EXT,ht.NEGATIVE_ONE_TO_ONE_EXT),fe=Ge;let Ee=ne;ne=null,this.setClear(Ee)}},getReversed:function(){return fe},setTest:function(Ge){Ge?Le(i.DEPTH_TEST):je(i.DEPTH_TEST)},setMask:function(Ge){we!==Ge&&!q&&(i.depthMask(Ge),we=Ge)},setFunc:function(Ge){if(fe&&(Ge=kf[Ge]),ee!==Ge){switch(Ge){case Wa:i.depthFunc(i.NEVER);break;case Xa:i.depthFunc(i.ALWAYS);break;case $a:i.depthFunc(i.LESS);break;case Jr:i.depthFunc(i.LEQUAL);break;case qa:i.depthFunc(i.EQUAL);break;case Ya:i.depthFunc(i.GEQUAL);break;case Za:i.depthFunc(i.GREATER);break;case Ja:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ee=Ge}},setLocked:function(Ge){q=Ge},setClear:function(Ge){ne!==Ge&&(ne=Ge,fe&&(Ge=1-Ge),i.clearDepth(Ge))},reset:function(){q=!1,we=null,ee=null,ne=null,fe=!1}}}function r(){let q=!1,fe=null,we=null,ee=null,ne=null,Ge=null,ht=null,Ee=null,ft=null;return{setTest:function(ot){q||(ot?Le(i.STENCIL_TEST):je(i.STENCIL_TEST))},setMask:function(ot){fe!==ot&&!q&&(i.stencilMask(ot),fe=ot)},setFunc:function(ot,ze,wt){(we!==ot||ee!==ze||ne!==wt)&&(i.stencilFunc(ot,ze,wt),we=ot,ee=ze,ne=wt)},setOp:function(ot,ze,wt){(Ge!==ot||ht!==ze||Ee!==wt)&&(i.stencilOp(ot,ze,wt),Ge=ot,ht=ze,Ee=wt)},setLocked:function(ot){q=ot},setClear:function(ot){ft!==ot&&(i.clearStencil(ot),ft=ot)},reset:function(){q=!1,fe=null,we=null,ee=null,ne=null,Ge=null,ht=null,Ee=null,ft=null}}}let s=new t,a=new n,c=new r,u={},d=new WeakMap,f={},g={},m={},_=new WeakMap,x=[],R=null,M=!1,S=null,A=null,P=null,E=null,F=null,T=null,y=null,b=new bt(0,0,0),B=0,U=!1,G=null,O=null,X=null,V=null,$=null,Y=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,te=0,ie=i.getParameter(i.VERSION);ie.indexOf("WebGL")!==-1?(te=parseFloat(/^WebGL (\d)/.exec(ie)[1]),W=te>=1):ie.indexOf("OpenGL ES")!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(ie)[1]),W=te>=2);let Z=null,he={},Me=i.getParameter(i.SCISSOR_BOX),$e=i.getParameter(i.VIEWPORT),ue=new Xt().fromArray(Me),Ce=new Xt().fromArray($e);function Ye(q,fe,we,ee){let ne=new Uint8Array(4),Ge=i.createTexture();i.bindTexture(q,Ge),i.texParameteri(q,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(q,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ht=0;ht<we;ht++)q===i.TEXTURE_3D||q===i.TEXTURE_2D_ARRAY?i.texImage3D(fe,0,i.RGBA,1,1,ee,0,i.RGBA,i.UNSIGNED_BYTE,ne):i.texImage2D(fe+ht,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ne);return Ge}let Ze={};Ze[i.TEXTURE_2D]=Ye(i.TEXTURE_2D,i.TEXTURE_2D,1),Ze[i.TEXTURE_CUBE_MAP]=Ye(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ze[i.TEXTURE_2D_ARRAY]=Ye(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ze[i.TEXTURE_3D]=Ye(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),c.setClear(0),Le(i.DEPTH_TEST),a.setFunc(Jr),Be(!1),xt(Au),Le(i.CULL_FACE),Ne(Sr);function Le(q){f[q]!==!0&&(i.enable(q),f[q]=!0)}function je(q){f[q]!==!1&&(i.disable(q),f[q]=!1)}function Pt(q,fe){return q===i.FRAMEBUFFER?m[i.DRAW_FRAMEBUFFER]===fe&&m[i.READ_FRAMEBUFFER]===fe?!1:(i.bindFramebuffer(i.FRAMEBUFFER,fe),m[i.DRAW_FRAMEBUFFER]=fe,m[i.READ_FRAMEBUFFER]=fe,!0):m[q]===fe?!1:(i.bindFramebuffer(q,fe),m[q]=fe,!0)}function Se(q){return q===i.FRAMEBUFFER&&(q=i.DRAW_FRAMEBUFFER),m[q]||null}function Oe(q,fe){let we=x,ee=!1;if(q){we=_.get(fe),we===void 0&&(we=[],_.set(fe,we));let ne=q.textures;if(we.length!==ne.length||we[0]!==i.COLOR_ATTACHMENT0){for(let Ge=0,ht=ne.length;Ge<ht;Ge++)we[Ge]=i.COLOR_ATTACHMENT0+Ge;we.length=ne.length,ee=!0}}else we[0]!==i.BACK&&(we[0]=i.BACK,ee=!0);ee&&i.drawBuffers(we)}function yt(q){return R!==q?(i.useProgram(q),R=q,!0):!1}let ye={[br]:i.FUNC_ADD,[af]:i.FUNC_SUBTRACT,[lf]:i.FUNC_REVERSE_SUBTRACT};ye[cf]=i.MIN,ye[uf]=i.MAX;let De={[hf]:i.ZERO,[df]:i.ONE,[ff]:i.SRC_COLOR,[Iu]:i.SRC_ALPHA,[xf]:i.SRC_ALPHA_SATURATE,[_f]:i.DST_COLOR,[mf]:i.DST_ALPHA,[pf]:i.ONE_MINUS_SRC_COLOR,[Lu]:i.ONE_MINUS_SRC_ALPHA,[vf]:i.ONE_MINUS_DST_COLOR,[gf]:i.ONE_MINUS_DST_ALPHA,[yf]:i.CONSTANT_COLOR,[Mf]:i.ONE_MINUS_CONSTANT_COLOR,[Sf]:i.CONSTANT_ALPHA,[bf]:i.ONE_MINUS_CONSTANT_ALPHA};function Ne(q,fe,we,ee,ne,Ge,ht,Ee,ft,ot){if(q===Sr){M===!0&&(je(i.BLEND),M=!1);return}if(M===!1&&(Le(i.BLEND),M=!0),q!==of){if(q!==S||ot!==U){if((A!==br||F!==br)&&(i.blendEquation(i.FUNC_ADD),A=br,F=br),ot)switch(q){case ps:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ru:i.blendFunc(i.ONE,i.ONE);break;case Cu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Pu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:mt("WebGLState: Invalid blending: ",q);break}else switch(q){case ps:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ru:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Cu:mt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Pu:mt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:mt("WebGLState: Invalid blending: ",q);break}P=null,E=null,T=null,y=null,b.set(0,0,0),B=0,S=q,U=ot}return}ne=ne||fe,Ge=Ge||we,ht=ht||ee,(fe!==A||ne!==F)&&(i.blendEquationSeparate(ye[fe],ye[ne]),A=fe,F=ne),(we!==P||ee!==E||Ge!==T||ht!==y)&&(i.blendFuncSeparate(De[we],De[ee],De[Ge],De[ht]),P=we,E=ee,T=Ge,y=ht),(Ee.equals(b)===!1||ft!==B)&&(i.blendColor(Ee.r,Ee.g,Ee.b,ft),b.copy(Ee),B=ft),S=q,U=!1}function qe(q,fe){q.side===cn?je(i.CULL_FACE):Le(i.CULL_FACE);let we=q.side===gn;fe&&(we=!we),Be(we),q.blending===ps&&q.transparent===!1?Ne(Sr):Ne(q.blending,q.blendEquation,q.blendSrc,q.blendDst,q.blendEquationAlpha,q.blendSrcAlpha,q.blendDstAlpha,q.blendColor,q.blendAlpha,q.premultipliedAlpha),a.setFunc(q.depthFunc),a.setTest(q.depthTest),a.setMask(q.depthWrite),s.setMask(q.colorWrite);let ee=q.stencilWrite;c.setTest(ee),ee&&(c.setMask(q.stencilWriteMask),c.setFunc(q.stencilFunc,q.stencilRef,q.stencilFuncMask),c.setOp(q.stencilFail,q.stencilZFail,q.stencilZPass)),re(q.polygonOffset,q.polygonOffsetFactor,q.polygonOffsetUnits),q.alphaToCoverage===!0?Le(i.SAMPLE_ALPHA_TO_COVERAGE):je(i.SAMPLE_ALPHA_TO_COVERAGE)}function Be(q){G!==q&&(q?i.frontFace(i.CW):i.frontFace(i.CCW),G=q)}function xt(q){q!==nf?(Le(i.CULL_FACE),q!==O&&(q===Au?i.cullFace(i.BACK):q===rf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):je(i.CULL_FACE),O=q}function tt(q){q!==X&&(W&&i.lineWidth(q),X=q)}function re(q,fe,we){q?(Le(i.POLYGON_OFFSET_FILL),(V!==fe||$!==we)&&(V=fe,$=we,a.getReversed()&&(fe=-fe,we=-we),i.polygonOffset(fe,we))):je(i.POLYGON_OFFSET_FILL)}function le(q){q?Le(i.SCISSOR_TEST):je(i.SCISSOR_TEST)}function ge(q){q===void 0&&(q=i.TEXTURE0+Y-1),Z!==q&&(i.activeTexture(q),Z=q)}function z(q,fe,we){we===void 0&&(Z===null?we=i.TEXTURE0+Y-1:we=Z);let ee=he[we];ee===void 0&&(ee={type:void 0,texture:void 0},he[we]=ee),(ee.type!==q||ee.texture!==fe)&&(Z!==we&&(i.activeTexture(we),Z=we),i.bindTexture(q,fe||Ze[q]),ee.type=q,ee.texture=fe)}function Ue(){let q=he[Z];q!==void 0&&q.type!==void 0&&(i.bindTexture(q.type,null),q.type=void 0,q.texture=void 0)}function Fe(){try{i.compressedTexImage2D(...arguments)}catch(q){mt("WebGLState:",q)}}function nt(){try{i.compressedTexImage3D(...arguments)}catch(q){mt("WebGLState:",q)}}function be(){try{i.texSubImage2D(...arguments)}catch(q){mt("WebGLState:",q)}}function ut(){try{i.texSubImage3D(...arguments)}catch(q){mt("WebGLState:",q)}}function rt(){try{i.compressedTexSubImage2D(...arguments)}catch(q){mt("WebGLState:",q)}}function at(){try{i.compressedTexSubImage3D(...arguments)}catch(q){mt("WebGLState:",q)}}function k(){try{i.texStorage2D(...arguments)}catch(q){mt("WebGLState:",q)}}function L(){try{i.texStorage3D(...arguments)}catch(q){mt("WebGLState:",q)}}function oe(){try{i.texImage2D(...arguments)}catch(q){mt("WebGLState:",q)}}function Ae(){try{i.texImage3D(...arguments)}catch(q){mt("WebGLState:",q)}}function xe(q){return g[q]!==void 0?g[q]:i.getParameter(q)}function ke(q,fe){g[q]!==fe&&(i.pixelStorei(q,fe),g[q]=fe)}function Ve(q){ue.equals(q)===!1&&(i.scissor(q.x,q.y,q.z,q.w),ue.copy(q))}function pe(q){Ce.equals(q)===!1&&(i.viewport(q.x,q.y,q.z,q.w),Ce.copy(q))}function me(q,fe){let we=d.get(fe);we===void 0&&(we=new WeakMap,d.set(fe,we));let ee=we.get(q);ee===void 0&&(ee=i.getUniformBlockIndex(fe,q.name),i.uniformBlockBinding(fe,ee,ee),we.set(q,ee))}function He(q,fe,we){let ne=d.get(fe).get(q);u[ne]!==we&&(i.bindBufferBase(i.UNIFORM_BUFFER,ne,we),u[ne]=we)}function et(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),f={},g={},Z=null,he={},m={},u={},_=new WeakMap,x=[],R=null,M=!1,S=null,A=null,P=null,E=null,F=null,T=null,y=null,b=new bt(0,0,0),B=0,U=!1,G=null,O=null,X=null,V=null,$=null,ue.set(0,0,i.canvas.width,i.canvas.height),Ce.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),c.reset()}return{buffers:{color:s,depth:a,stencil:c},enable:Le,disable:je,bindFramebuffer:Pt,getBoundFramebuffer:Se,drawBuffers:Oe,useProgram:yt,setBlending:Ne,setMaterial:qe,setFlipSided:Be,setCullFace:xt,setLineWidth:tt,setPolygonOffset:re,setScissorTest:le,activeTexture:ge,bindTexture:z,unbindTexture:Ue,compressedTexImage2D:Fe,compressedTexImage3D:nt,texImage2D:oe,texImage3D:Ae,pixelStorei:ke,getParameter:xe,updateUBOMapping:me,uniformBlockBinding:He,texStorage2D:k,texStorage3D:L,texSubImage2D:be,texSubImage3D:ut,compressedTexSubImage2D:rt,compressedTexSubImage3D:at,scissor:Ve,viewport:pe,reset:et}}function d1(i,e,t,n,r,s,a){let c=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,u=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),d=new Re,f=new WeakMap,g=new Set,m,_=new WeakMap,x=new Set,R=new FinalizationRegistry(k=>x.delete(k)),M=!1;try{M=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function S(k,L){return M?new OffscreenCanvas(k,L):Js("canvas")}function A(k,L,oe){let Ae=1,xe=at(k);if((xe.width>oe||xe.height>oe)&&(Ae=oe/Math.max(xe.width,xe.height)),Ae<1)if(typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&k instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&k instanceof ImageBitmap||typeof VideoFrame<"u"&&k instanceof VideoFrame){let ke=Math.floor(Ae*xe.width),Ve=Math.floor(Ae*xe.height);m===void 0&&(m=S(ke,Ve));let pe=L?S(ke,Ve):m;return pe.width=ke,pe.height=Ve,pe.getContext("2d").drawImage(k,0,0,ke,Ve),vt("WebGLRenderer: Texture has been resized from ("+xe.width+"x"+xe.height+") to ("+ke+"x"+Ve+")."),pe}else return"data"in k&&vt("WebGLRenderer: Image in DataTexture is too big ("+xe.width+"x"+xe.height+")."),k;return k}function P(k){return k.type===Rn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:k.generateMipmaps}function E(k){i.generateMipmap(k)}function F(k){return k.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:k.isWebGL3DRenderTarget?i.TEXTURE_3D:k.isWebGLArrayRenderTarget||k.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(k,L,oe,Ae,xe,ke=!1){if(k!==null){if(i[k]!==void 0)return i[k];vt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+k+"'")}let Ve;Ae&&(Ve=e.get("EXT_texture_norm16"),Ve||vt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let pe=L;if(L===i.RED&&(oe===i.FLOAT&&(pe=i.R32F),oe===i.HALF_FLOAT&&(pe=i.R16F),oe===i.UNSIGNED_BYTE&&(pe=i.R8),oe===i.UNSIGNED_SHORT&&Ve&&(pe=Ve.R16_EXT),oe===i.SHORT&&Ve&&(pe=Ve.R16_SNORM_EXT)),L===i.RED_INTEGER&&(oe===i.UNSIGNED_BYTE&&(pe=i.R8UI),oe===i.UNSIGNED_SHORT&&(pe=i.R16UI),oe===i.UNSIGNED_INT&&(pe=i.R32UI),oe===i.BYTE&&(pe=i.R8I),oe===i.SHORT&&(pe=i.R16I),oe===i.INT&&(pe=i.R32I)),L===i.RG&&(oe===i.FLOAT&&(pe=i.RG32F),oe===i.HALF_FLOAT&&(pe=i.RG16F),oe===i.UNSIGNED_BYTE&&(pe=i.RG8),oe===i.UNSIGNED_SHORT&&Ve&&(pe=Ve.RG16_EXT),oe===i.SHORT&&Ve&&(pe=Ve.RG16_SNORM_EXT)),L===i.RG_INTEGER&&(oe===i.UNSIGNED_BYTE&&(pe=i.RG8UI),oe===i.UNSIGNED_SHORT&&(pe=i.RG16UI),oe===i.UNSIGNED_INT&&(pe=i.RG32UI),oe===i.BYTE&&(pe=i.RG8I),oe===i.SHORT&&(pe=i.RG16I),oe===i.INT&&(pe=i.RG32I)),L===i.RGB_INTEGER&&(oe===i.UNSIGNED_BYTE&&(pe=i.RGB8UI),oe===i.UNSIGNED_SHORT&&(pe=i.RGB16UI),oe===i.UNSIGNED_INT&&(pe=i.RGB32UI),oe===i.BYTE&&(pe=i.RGB8I),oe===i.SHORT&&(pe=i.RGB16I),oe===i.INT&&(pe=i.RGB32I)),L===i.RGBA_INTEGER&&(oe===i.UNSIGNED_BYTE&&(pe=i.RGBA8UI),oe===i.UNSIGNED_SHORT&&(pe=i.RGBA16UI),oe===i.UNSIGNED_INT&&(pe=i.RGBA32UI),oe===i.BYTE&&(pe=i.RGBA8I),oe===i.SHORT&&(pe=i.RGBA16I),oe===i.INT&&(pe=i.RGBA32I)),L===i.RGB&&(oe===i.UNSIGNED_SHORT&&Ve&&(pe=Ve.RGB16_EXT),oe===i.SHORT&&Ve&&(pe=Ve.RGB16_SNORM_EXT),oe===i.UNSIGNED_INT_5_9_9_9_REV&&(pe=i.RGB9_E5),oe===i.UNSIGNED_INT_10F_11F_11F_REV&&(pe=i.R11F_G11F_B10F)),L===i.RGBA){let me=ke?Zs:Dt.getTransfer(xe);oe===i.FLOAT&&(pe=i.RGBA32F),oe===i.HALF_FLOAT&&(pe=i.RGBA16F),oe===i.UNSIGNED_BYTE&&(pe=me===Gt?i.SRGB8_ALPHA8:i.RGBA8),oe===i.UNSIGNED_SHORT&&Ve&&(pe=Ve.RGBA16_EXT),oe===i.SHORT&&Ve&&(pe=Ve.RGBA16_SNORM_EXT),oe===i.UNSIGNED_SHORT_4_4_4_4&&(pe=i.RGBA4),oe===i.UNSIGNED_SHORT_5_5_5_1&&(pe=i.RGB5_A1)}return(pe===i.R16F||pe===i.R32F||pe===i.RG16F||pe===i.RG32F||pe===i.RGBA16F||pe===i.RGBA32F)&&e.get("EXT_color_buffer_float"),pe}function y(k,L){let oe;return k?L===null||L===Kn||L===Er?oe=i.DEPTH24_STENCIL8:L===Rn?oe=i.DEPTH32F_STENCIL8:L===ms&&(oe=i.DEPTH24_STENCIL8,vt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):L===null||L===Kn||L===Er?oe=i.DEPTH_COMPONENT24:L===Rn?oe=i.DEPTH_COMPONENT32F:L===ms&&(oe=i.DEPTH_COMPONENT16),oe}function b(k,L){return P(k)===!0||k.isFramebufferTexture&&k.minFilter!==en&&k.minFilter!==wn?Math.log2(Math.max(L.width,L.height))+1:k.mipmaps.length>0?k.mipmaps.length:k.isCompressedTexture&&Array.isArray(k.image)?L.mipmaps.length:1}function B(k){let L=new WeakRef(k);n.get(k).__ref=L,x.add(L),R.register(k,L,L)}function U(k){let L=n.get(k).__ref;L!==void 0&&(x.delete(L),R.unregister(L))}function G(k){X(k.target)}function O(k){V(k.target)}function X(k){k.removeEventListener("dispose",G),U(k),Y(k),k.isVideoTexture&&f.delete(k),k.isHTMLTexture&&g.delete(k)}function V(k){k.removeEventListener("dispose",O),U(k),te(k)}function $(){for(let k of x){let L=k.deref();L!==void 0&&(L.isRenderTarget===!0?V(L):X(L))}x.clear(),g.clear()}function Y(k){let L=n.get(k);if(L.__webglInit===void 0)return;let oe=k.source,Ae=_.get(oe);if(Ae){let xe=Ae[L.__cacheKey];xe.usedTimes--,xe.usedTimes===0&&W(k),Object.keys(Ae).length===0&&_.delete(oe)}n.remove(k)}function W(k){let L=n.get(k);i.deleteTexture(L.__webglTexture);let oe=k.source,Ae=_.get(oe);delete Ae[L.__cacheKey],a.memory.textures--}function te(k){let L=n.get(k);L.__depthDisposeCallback&&L.__depthDisposeCallback();let oe=k.depthTexture;if(oe&&oe.renderTarget===k&&X(oe),k.isWebGLCubeRenderTarget)for(let xe=0;xe<6;xe++){if(Array.isArray(L.__webglFramebuffer[xe]))for(let ke=0;ke<L.__webglFramebuffer[xe].length;ke++)i.deleteFramebuffer(L.__webglFramebuffer[xe][ke]);else i.deleteFramebuffer(L.__webglFramebuffer[xe]);L.__webglDepthbuffer&&i.deleteRenderbuffer(L.__webglDepthbuffer[xe])}else{if(Array.isArray(L.__webglFramebuffer))for(let xe=0;xe<L.__webglFramebuffer.length;xe++)i.deleteFramebuffer(L.__webglFramebuffer[xe]);else i.deleteFramebuffer(L.__webglFramebuffer);if(L.__webglDepthbuffer&&i.deleteRenderbuffer(L.__webglDepthbuffer),L.__webglMultisampledFramebuffer&&i.deleteFramebuffer(L.__webglMultisampledFramebuffer),L.__webglColorRenderbuffer)for(let xe=0;xe<L.__webglColorRenderbuffer.length;xe++)L.__webglColorRenderbuffer[xe]&&i.deleteRenderbuffer(L.__webglColorRenderbuffer[xe]);L.__webglDepthRenderbuffer&&i.deleteRenderbuffer(L.__webglDepthRenderbuffer)}let Ae=k.textures;for(let xe=0,ke=Ae.length;xe<ke;xe++){let Ve=n.get(Ae[xe]);Ve.__webglTexture&&(i.deleteTexture(Ve.__webglTexture),a.memory.textures--),n.remove(Ae[xe])}n.remove(k)}let ie=0;function Z(){ie=0}function he(){return ie}function Me(k){ie=k}function $e(){let k=ie;return k>=r.maxTextures&&vt("WebGLTextures: Trying to use "+(k+1)+" texture units while this GPU supports only "+r.maxTextures),ie+=1,k}function ue(k){let L=[];return L.push(k.wrapS),L.push(k.wrapT),L.push(k.wrapR||0),L.push(k.magFilter),L.push(k.minFilter),L.push(k.anisotropy),L.push(k.internalFormat),L.push(k.format),L.push(k.type),L.push(k.generateMipmaps),L.push(k.mipmapsAutoUpdate),L.push(k.premultiplyAlpha),L.push(k.flipY),L.push(k.unpackAlignment),L.push(k.colorSpace),L.join()}function Ce(k,L){let oe=n.get(k);if(k.isVideoTexture&&ut(k),k.isRenderTargetTexture===!1&&k.isExternalTexture!==!0&&k.version>0&&oe.__version!==k.version){let Ae=k.image;if(Ae===null)vt("WebGLRenderer: Texture marked for update but no image data found.");else if(Ae.complete===!1)vt("WebGLRenderer: Texture marked for update but image is incomplete");else{Ne(oe,k,L);return}}else k.isExternalTexture&&(oe.__webglTexture=k.sourceTexture?k.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,oe.__webglTexture,i.TEXTURE0+L)}function Ye(k,L){let oe=n.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&oe.__version!==k.version){Ne(oe,k,L);return}else k.isExternalTexture&&(oe.__webglTexture=k.sourceTexture?k.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,oe.__webglTexture,i.TEXTURE0+L)}function Ze(k,L){let oe=n.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&oe.__version!==k.version){Ne(oe,k,L);return}t.bindTexture(i.TEXTURE_3D,oe.__webglTexture,i.TEXTURE0+L)}function Le(k,L){let oe=n.get(k);if(k.version>0&&oe.__version!==k.version){qe(oe,k,L);return}t.bindTexture(i.TEXTURE_CUBE_MAP,oe.__webglTexture,i.TEXTURE0+L)}let je={[Ka]:i.REPEAT,[ci]:i.CLAMP_TO_EDGE,[ja]:i.MIRRORED_REPEAT},Pt={[en]:i.NEAREST,[wl]:i.NEAREST_MIPMAP_NEAREST,[zu]:i.NEAREST_MIPMAP_LINEAR,[wn]:i.LINEAR,[Tf]:i.LINEAR_MIPMAP_NEAREST,[wr]:i.LINEAR_MIPMAP_LINEAR},Se={[Pf]:i.NEVER,[Zu]:i.ALWAYS,[If]:i.LESS,[qu]:i.LEQUAL,[Lf]:i.EQUAL,[Yu]:i.GEQUAL,[Df]:i.GREATER,[Ff]:i.NOTEQUAL};function Oe(k,L){let oe=L.magFilter,Ae=L.minFilter;if(L.type===Rn&&L.format!==di&&L.format!==xi&&e.has("OES_texture_float_linear")===!1&&((oe!==en||Ae!==en&&Ae!==wl)&&ui("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),oe=en,Ae=Ae!==en&&Ae!==wn&&L.mipmaps.length>0?wl:en),i.texParameteri(k,i.TEXTURE_WRAP_S,je[L.wrapS]),i.texParameteri(k,i.TEXTURE_WRAP_T,je[L.wrapT]),(k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY)&&i.texParameteri(k,i.TEXTURE_WRAP_R,je[L.wrapR]),i.texParameteri(k,i.TEXTURE_MAG_FILTER,Pt[oe]),i.texParameteri(k,i.TEXTURE_MIN_FILTER,Pt[Ae]),L.compareFunction&&(i.texParameteri(k,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(k,i.TEXTURE_COMPARE_FUNC,Se[L.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(L.magFilter===en||L.minFilter!==zu&&L.minFilter!==wr||L.type===Rn&&e.has("OES_texture_float_linear")===!1)return;if(L.anisotropy>1||n.get(L).__currentAnisotropy){let xe=e.get("EXT_texture_filter_anisotropic");i.texParameterf(k,xe.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(L.anisotropy,r.getMaxAnisotropy())),n.get(L).__currentAnisotropy=L.anisotropy}}}function yt(k,L){let oe=!1;k.__webglInit===void 0&&(k.__webglInit=!0,L.addEventListener("dispose",G),B(L));let Ae=L.source,xe=_.get(Ae);xe===void 0&&(xe={},_.set(Ae,xe));let ke=ue(L);if(ke!==k.__cacheKey){xe[ke]===void 0&&(xe[ke]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,oe=!0),xe[ke].usedTimes++;let Ve=xe[k.__cacheKey];Ve!==void 0&&(xe[k.__cacheKey].usedTimes--,Ve.usedTimes===0&&W(L)),k.__cacheKey=ke,k.__webglTexture=xe[ke].texture}return oe}function ye(k,L,oe){return Math.floor(Math.floor(k/oe)/L)}function De(k,L,oe,Ae){let ke=k.updateRanges;if(ke.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,L.width,L.height,oe,Ae,L.data);else{ke.sort((et,q)=>et.start-q.start);let Ve=0;for(let et=1;et<ke.length;et++){let q=ke[Ve],fe=ke[et],we=q.start+q.count,ee=ye(fe.start,L.width,4),ne=ye(q.start,L.width,4);fe.start<=we+1&&ee===ne&&ye(fe.start+fe.count-1,L.width,4)===ee?q.count=Math.max(q.count,fe.start+fe.count-q.start):(++Ve,ke[Ve]=fe)}ke.length=Ve+1;let pe=t.getParameter(i.UNPACK_ROW_LENGTH),me=t.getParameter(i.UNPACK_SKIP_PIXELS),He=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,L.width);for(let et=0,q=ke.length;et<q;et++){let fe=ke[et],we=Math.floor(fe.start/4),ee=Math.ceil(fe.count/4),ne=we%L.width,Ge=Math.floor(we/L.width),ht=ee,Ee=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,ne),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ge),t.texSubImage2D(i.TEXTURE_2D,0,ne,Ge,ht,Ee,oe,Ae,L.data)}k.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,pe),t.pixelStorei(i.UNPACK_SKIP_PIXELS,me),t.pixelStorei(i.UNPACK_SKIP_ROWS,He)}}function Ne(k,L,oe){let Ae=i.TEXTURE_2D;(L.isDataArrayTexture||L.isCompressedArrayTexture)&&(Ae=i.TEXTURE_2D_ARRAY),L.isData3DTexture&&(Ae=i.TEXTURE_3D);let xe=yt(k,L),ke=L.source;t.bindTexture(Ae,k.__webglTexture,i.TEXTURE0+oe);let Ve=n.get(ke);if(ke.version!==Ve.__version||xe===!0){if(t.activeTexture(i.TEXTURE0+oe),(typeof ImageBitmap<"u"&&L.image instanceof ImageBitmap)===!1){let Ee=Dt.getPrimaries(Dt.workingColorSpace),ft=L.colorSpace===Oi?null:Dt.getPrimaries(L.colorSpace),ot=L.colorSpace===Oi||Ee===ft?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,L.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ot)}t.pixelStorei(i.UNPACK_ALIGNMENT,L.unpackAlignment);let me=A(L.image,!1,r.maxTextureSize);me=rt(L,me);let He=s.convert(L.format,L.colorSpace),et=s.convert(L.type),q=T(L.internalFormat,He,et,L.normalized,L.colorSpace,L.isVideoTexture);Oe(Ae,L);let fe,we=L.mipmaps,ee=L.isVideoTexture!==!0,ne=Ve.__version===void 0||xe===!0,Ge=ke.dataReady,ht=b(L,me);if(L.isDepthTexture)q=y(L.format===xi,L.type),ne&&(ee?t.texStorage2D(i.TEXTURE_2D,1,q,me.width,me.height):t.texImage2D(i.TEXTURE_2D,0,q,me.width,me.height,0,He,et,null));else if(L.isDataTexture)if(we.length>0){ee&&ne&&t.texStorage2D(i.TEXTURE_2D,ht,q,we[0].width,we[0].height);for(let Ee=0,ft=we.length;Ee<ft;Ee++)fe=we[Ee],ee?Ge&&t.texSubImage2D(i.TEXTURE_2D,Ee,0,0,fe.width,fe.height,He,et,fe.data):t.texImage2D(i.TEXTURE_2D,Ee,q,fe.width,fe.height,0,He,et,fe.data);L.generateMipmaps=!1}else ee?(ne&&t.texStorage2D(i.TEXTURE_2D,ht,q,me.width,me.height),Ge&&De(L,me,He,et)):t.texImage2D(i.TEXTURE_2D,0,q,me.width,me.height,0,He,et,me.data);else if(L.isCompressedTexture)if(L.isCompressedArrayTexture){ee&&ne&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ht,q,we[0].width,we[0].height,me.depth);for(let Ee=0,ft=we.length;Ee<ft;Ee++)if(fe=we[Ee],L.format!==Qn)if(He!==null)if(ee){if(Ge)if(L.layerUpdates.size>0){let ot=rh(fe.width,fe.height,L.format,L.type);for(let ze of L.layerUpdates){let wt=fe.data.subarray(ze*ot/fe.data.BYTES_PER_ELEMENT,(ze+1)*ot/fe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ee,0,0,ze,fe.width,fe.height,1,He,wt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ee,0,0,0,fe.width,fe.height,me.depth,He,fe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Ee,q,fe.width,fe.height,me.depth,0,fe.data,0,0);else vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ee?Ge&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Ee,0,0,0,fe.width,fe.height,me.depth,He,et,fe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Ee,q,fe.width,fe.height,me.depth,0,He,et,fe.data);L.layerUpdates.size>0&&L.clearLayerUpdates()}else{ee&&ne&&t.texStorage2D(i.TEXTURE_2D,ht,q,we[0].width,we[0].height);for(let Ee=0,ft=we.length;Ee<ft;Ee++)fe=we[Ee],L.format!==Qn?He!==null?ee?Ge&&t.compressedTexSubImage2D(i.TEXTURE_2D,Ee,0,0,fe.width,fe.height,He,fe.data):t.compressedTexImage2D(i.TEXTURE_2D,Ee,q,fe.width,fe.height,0,fe.data):vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ee?Ge&&t.texSubImage2D(i.TEXTURE_2D,Ee,0,0,fe.width,fe.height,He,et,fe.data):t.texImage2D(i.TEXTURE_2D,Ee,q,fe.width,fe.height,0,He,et,fe.data)}else if(L.isDataArrayTexture)if(ee){if(ne&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ht,q,me.width,me.height,me.depth),Ge)if(L.layerUpdates.size>0){let Ee=rh(me.width,me.height,L.format,L.type);for(let ft of L.layerUpdates){let ot=me.data.subarray(ft*Ee/me.data.BYTES_PER_ELEMENT,(ft+1)*Ee/me.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ft,me.width,me.height,1,He,et,ot)}L.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,me.width,me.height,me.depth,He,et,me.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,q,me.width,me.height,me.depth,0,He,et,me.data);else if(L.isData3DTexture)ee?(ne&&t.texStorage3D(i.TEXTURE_3D,ht,q,me.width,me.height,me.depth),Ge&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,me.width,me.height,me.depth,He,et,me.data)):t.texImage3D(i.TEXTURE_3D,0,q,me.width,me.height,me.depth,0,He,et,me.data);else if(L.isFramebufferTexture){if(ne)if(ee)t.texStorage2D(i.TEXTURE_2D,ht,q,me.width,me.height);else{let Ee=me.width,ft=me.height;for(let ot=0;ot<ht;ot++)t.texImage2D(i.TEXTURE_2D,ot,q,Ee,ft,0,He,et,null),Ee>>=1,ft>>=1}}else if(L.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let Ee=i.canvas;if(Ee.getAttribute("content")!=="drawable"&&Ee.setAttribute("content","drawable"),me.hasAttribute("drawable")||me.setAttribute("drawable",""),me.parentNode!==Ee){Ee.appendChild(me),g.add(L),Ee.onpaint=wt=>{let tn=wt.changedElements;for(let Pn of g)tn.includes(Pn.image)&&(Pn.needsUpdate=!0)},Ee.requestPaint();return}let ft;try{ft=Ee.getElementImageDefaultSize(me)}catch(wt){if(wt.name!=="InvalidStateError")throw wt;Ee.requestPaint();return}let ot=Math.ceil(ft.width),ze=Math.ceil(ft.height);if(ot===0||ze===0)return;(ne||k.__width!==ot||k.__height!==ze)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,ot,ze,0,i.RGBA,i.UNSIGNED_BYTE,null),k.__width=ot,k.__height=ze),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,me,{width:ot,height:ze}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(we.length>0){if(ee&&ne){let Ee=at(we[0]);t.texStorage2D(i.TEXTURE_2D,ht,q,Ee.width,Ee.height)}for(let Ee=0,ft=we.length;Ee<ft;Ee++)fe=we[Ee],ee?Ge&&t.texSubImage2D(i.TEXTURE_2D,Ee,0,0,He,et,fe):t.texImage2D(i.TEXTURE_2D,Ee,q,He,et,fe);L.generateMipmaps=!1}else if(ee){if(ne){let Ee=at(me);t.texStorage2D(i.TEXTURE_2D,ht,q,Ee.width,Ee.height)}Ge&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,He,et,me)}else t.texImage2D(i.TEXTURE_2D,0,q,He,et,me);P(L)&&L.mipmapsAutoUpdate===!0&&E(Ae),Ve.__version=ke.version,L.onUpdate&&L.onUpdate(L)}k.__version=L.version}function qe(k,L,oe){if(L.image.length!==6)return;let Ae=yt(k,L),xe=L.source;t.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+oe);let ke=n.get(xe);if(xe.version!==ke.__version||Ae===!0){t.activeTexture(i.TEXTURE0+oe);let Ve=Dt.getPrimaries(Dt.workingColorSpace),pe=L.colorSpace===Oi?null:Dt.getPrimaries(L.colorSpace),me=L.colorSpace===Oi||Ve===pe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,L.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,L.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,me);let He=L.isCompressedTexture||L.image[0].isCompressedTexture,et=L.image[0]&&L.image[0].isDataTexture,q=[];for(let ze=0;ze<6;ze++)!He&&!et?q[ze]=A(L.image[ze],!0,r.maxCubemapSize):q[ze]=et?L.image[ze].image:L.image[ze],q[ze]=rt(L,q[ze]);let fe=q[0],we=s.convert(L.format,L.colorSpace),ee=s.convert(L.type),ne=T(L.internalFormat,we,ee,L.normalized,L.colorSpace),Ge=L.isVideoTexture!==!0,ht=ke.__version===void 0||Ae===!0,Ee=xe.dataReady,ft=b(L,fe);Oe(i.TEXTURE_CUBE_MAP,L);let ot;if(L.isDepthTexture){if(ne=y(L.format===xi,L.type),ht)if(Ge)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,ne,fe.width,fe.height);else for(let ze=0;ze<6;ze++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,0,ne,fe.width,fe.height,0,we,ee,null)}else if(He){Ge&&ht&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ft,ne,fe.width,fe.height);for(let ze=0;ze<6;ze++){ot=q[ze].mipmaps;for(let wt=0;wt<ot.length;wt++){let tn=ot[wt];L.format!==Qn?we!==null?Ge?Ee&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,wt,0,0,tn.width,tn.height,we,tn.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,wt,ne,tn.width,tn.height,0,tn.data):vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ge?Ee&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,wt,0,0,tn.width,tn.height,we,ee,tn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,wt,ne,tn.width,tn.height,0,we,ee,tn.data)}}}else{if(ot=L.mipmaps,Ge&&ht){ot.length>0&&ft++;let ze=at(q[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ft,ne,ze.width,ze.height)}for(let ze=0;ze<6;ze++)if(et){Ge?Ee&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,0,0,0,q[ze].width,q[ze].height,we,ee,q[ze].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,0,ne,q[ze].width,q[ze].height,0,we,ee,q[ze].data);for(let wt=0;wt<ot.length;wt++){let Pn=ot[wt].image[ze].image;Ge?Ee&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,wt+1,0,0,Pn.width,Pn.height,we,ee,Pn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,wt+1,ne,Pn.width,Pn.height,0,we,ee,Pn.data)}}else{Ge?Ee&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,0,0,0,we,ee,q[ze]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,0,ne,we,ee,q[ze]);for(let wt=0;wt<ot.length;wt++){let tn=ot[wt];Ge?Ee&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,wt+1,0,0,we,ee,tn.image[ze]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,wt+1,ne,we,ee,tn.image[ze])}}}P(L)&&L.mipmapsAutoUpdate===!0&&E(i.TEXTURE_CUBE_MAP),ke.__version=xe.version,L.onUpdate&&L.onUpdate(L)}k.__version=L.version}function Be(k,L,oe,Ae,xe,ke){let Ve=s.convert(oe.format,oe.colorSpace),pe=s.convert(oe.type),me=T(oe.internalFormat,Ve,pe,oe.normalized,oe.colorSpace),He=n.get(L),et=n.get(oe);if(et.__renderTarget=L,!He.__hasExternalTextures){let q=Math.max(1,L.width>>ke),fe=Math.max(1,L.height>>ke);xe===i.TEXTURE_3D||xe===i.TEXTURE_2D_ARRAY?t.texImage3D(xe,ke,me,q,fe,L.depth,0,Ve,pe,null):t.texImage2D(xe,ke,me,q,fe,0,Ve,pe,null)}t.bindFramebuffer(i.FRAMEBUFFER,k),be(L)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ae,xe,et.__webglTexture,0,nt(L)):(xe===i.TEXTURE_2D||xe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&xe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Ae,xe,et.__webglTexture,ke),t.bindFramebuffer(i.FRAMEBUFFER,null)}function xt(k,L,oe){if(i.bindRenderbuffer(i.RENDERBUFFER,k),L.depthBuffer){let Ae=L.depthTexture,xe=Ae&&Ae.isDepthTexture?Ae.type:null,ke=y(L.stencilBuffer,xe),Ve=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;be(L)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,nt(L),ke,L.width,L.height):oe?i.renderbufferStorageMultisample(i.RENDERBUFFER,nt(L),ke,L.width,L.height):i.renderbufferStorage(i.RENDERBUFFER,ke,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ve,i.RENDERBUFFER,k)}else{let Ae=L.textures;for(let xe=0;xe<Ae.length;xe++){let ke=Ae[xe],Ve=s.convert(ke.format,ke.colorSpace),pe=s.convert(ke.type),me=T(ke.internalFormat,Ve,pe,ke.normalized,ke.colorSpace);be(L)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,nt(L),me,L.width,L.height):oe?i.renderbufferStorageMultisample(i.RENDERBUFFER,nt(L),me,L.width,L.height):i.renderbufferStorage(i.RENDERBUFFER,me,L.width,L.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function tt(k,L,oe){let Ae=L.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,k),!(L.depthTexture&&L.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let xe=n.get(L.depthTexture);xe.__renderTarget=L;let ke=Ae?L.depthTexture.image[0]:L.depthTexture.image;(!xe.__webglTexture||ke.width!==L.width||ke.height!==L.height)&&(ke.width=L.width,ke.height=L.height,L.depthTexture.needsUpdate=!0),Ae?Le(L.depthTexture,0):Ce(L.depthTexture,0);let Ve=xe.__webglTexture,pe=nt(L),me=Ae?i.TEXTURE_CUBE_MAP_POSITIVE_X+oe:i.TEXTURE_2D,He=L.depthTexture.format===xi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(L.depthTexture.format===di)be(L)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,He,me,Ve,0,pe):i.framebufferTexture2D(i.FRAMEBUFFER,He,me,Ve,0);else if(L.depthTexture.format===xi)be(L)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,He,me,Ve,0,pe):i.framebufferTexture2D(i.FRAMEBUFFER,He,me,Ve,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function re(k){let L=n.get(k),oe=k.isWebGLCubeRenderTarget===!0;if(L.__boundDepthTexture!==k.depthTexture){let Ae=k.depthTexture;if(L.__depthDisposeCallback&&L.__depthDisposeCallback(),Ae){let xe=()=>{delete L.__boundDepthTexture,delete L.__depthDisposeCallback,Ae.removeEventListener("dispose",xe)};Ae.addEventListener("dispose",xe),L.__depthDisposeCallback=xe}L.__boundDepthTexture=Ae}if(k.depthTexture&&!L.__autoAllocateDepthBuffer)if(oe)for(let Ae=0;Ae<6;Ae++)tt(L.__webglFramebuffer[Ae],k,Ae);else k.texture.mipmaps.length>0?tt(L.__webglFramebuffer[0],k,0):tt(L.__webglFramebuffer,k,0);else if(oe){L.__webglDepthbuffer=[];for(let Ae=0;Ae<6;Ae++)if(t.bindFramebuffer(i.FRAMEBUFFER,L.__webglFramebuffer[Ae]),L.__webglDepthbuffer[Ae]===void 0)L.__webglDepthbuffer[Ae]=i.createRenderbuffer(),xt(L.__webglDepthbuffer[Ae],k,!1);else{let xe=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ke=L.__webglDepthbuffer[Ae];i.bindRenderbuffer(i.RENDERBUFFER,ke),i.framebufferRenderbuffer(i.FRAMEBUFFER,xe,i.RENDERBUFFER,ke)}}else if(k.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,L.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,L.__webglFramebuffer),L.__webglDepthbuffer===void 0)L.__webglDepthbuffer=i.createRenderbuffer(),xt(L.__webglDepthbuffer,k,!1);else{let xe=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ke=L.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ke),i.framebufferRenderbuffer(i.FRAMEBUFFER,xe,i.RENDERBUFFER,ke)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function le(k,L,oe){let Ae=n.get(k);L!==void 0&&Be(Ae.__webglFramebuffer,k,k.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),oe!==void 0&&re(k)}function ge(k){let L=k.texture,oe=n.get(k),Ae=n.get(L);k.addEventListener("dispose",O),B(k);let xe=k.textures,ke=k.isWebGLCubeRenderTarget===!0,Ve=xe.length>1;if(Ve||(Ae.__webglTexture===void 0&&(Ae.__webglTexture=i.createTexture()),Ae.__version=L.version,a.memory.textures++),ke){oe.__webglFramebuffer=[];for(let pe=0;pe<6;pe++)if(L.mipmaps.length>0){oe.__webglFramebuffer[pe]=[];for(let me=0;me<L.mipmaps.length;me++)oe.__webglFramebuffer[pe][me]=i.createFramebuffer()}else oe.__webglFramebuffer[pe]=i.createFramebuffer()}else{if(L.mipmaps.length>0){oe.__webglFramebuffer=[];for(let pe=0;pe<L.mipmaps.length;pe++)oe.__webglFramebuffer[pe]=i.createFramebuffer()}else oe.__webglFramebuffer=i.createFramebuffer();if(Ve)for(let pe=0,me=xe.length;pe<me;pe++){let He=n.get(xe[pe]);He.__webglTexture===void 0&&(He.__webglTexture=i.createTexture(),a.memory.textures++)}if(k.samples>0&&be(k)===!1){oe.__webglMultisampledFramebuffer=i.createFramebuffer(),oe.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,oe.__webglMultisampledFramebuffer);for(let pe=0;pe<xe.length;pe++){let me=xe[pe];oe.__webglColorRenderbuffer[pe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,oe.__webglColorRenderbuffer[pe]);let He=s.convert(me.format,me.colorSpace),et=s.convert(me.type),q=T(me.internalFormat,He,et,me.normalized,me.colorSpace,k.isXRRenderTarget===!0),fe=nt(k);i.renderbufferStorageMultisample(i.RENDERBUFFER,fe,q,k.width,k.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.RENDERBUFFER,oe.__webglColorRenderbuffer[pe])}i.bindRenderbuffer(i.RENDERBUFFER,null),k.depthBuffer&&(oe.__webglDepthRenderbuffer=i.createRenderbuffer(),xt(oe.__webglDepthRenderbuffer,k,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ke){t.bindTexture(i.TEXTURE_CUBE_MAP,Ae.__webglTexture),Oe(i.TEXTURE_CUBE_MAP,L);for(let pe=0;pe<6;pe++)if(L.mipmaps.length>0)for(let me=0;me<L.mipmaps.length;me++)Be(oe.__webglFramebuffer[pe][me],k,L,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,me);else Be(oe.__webglFramebuffer[pe],k,L,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0);P(L)?E(i.TEXTURE_CUBE_MAP):L.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,L.mipmaps.length-1),t.unbindTexture()}else if(Ve){for(let pe=0,me=xe.length;pe<me;pe++){let He=xe[pe],et=n.get(He),q=i.TEXTURE_2D;(k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(q=k.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(q,et.__webglTexture),Oe(q,He),Be(oe.__webglFramebuffer,k,He,i.COLOR_ATTACHMENT0+pe,q,0),P(He)&&E(q)}t.unbindTexture()}else{let pe=i.TEXTURE_2D;if((k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(pe=k.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(pe,Ae.__webglTexture),Oe(pe,L),L.mipmaps.length>0)for(let me=0;me<L.mipmaps.length;me++)Be(oe.__webglFramebuffer[me],k,L,i.COLOR_ATTACHMENT0,pe,me);else Be(oe.__webglFramebuffer,k,L,i.COLOR_ATTACHMENT0,pe,0);P(L)?E(pe):L.mipmaps.length>0&&i.texParameteri(pe,i.TEXTURE_MAX_LEVEL,L.mipmaps.length-1),t.unbindTexture()}k.depthBuffer&&re(k)}function z(k){let L=k.textures;for(let oe=0,Ae=L.length;oe<Ae;oe++){let xe=L[oe];if(P(xe)&&xe.mipmapsAutoUpdate===!0){let ke=F(k),Ve=n.get(xe).__webglTexture;t.bindTexture(ke,Ve),E(ke),t.unbindTexture()}}}let Ue=[];function Fe(k){if(k.samples>0){if(be(k)===!1){let L=k.textures,oe=k.width,Ae=k.height,xe=i.COLOR_BUFFER_BIT,ke=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ve=n.get(k),pe=L.length>1;if(pe)for(let He=0;He<L.length;He++)t.bindFramebuffer(i.FRAMEBUFFER,Ve.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+He,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ve.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+He,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ve.__webglMultisampledFramebuffer),k.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ve.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ve.__webglFramebuffer);for(let He=0;He<L.length;He++){if(k.resolveDepthBuffer&&(k.depthBuffer&&(xe|=i.DEPTH_BUFFER_BIT),k.stencilBuffer&&k.resolveStencilBuffer&&(xe|=i.STENCIL_BUFFER_BIT)),pe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ve.__webglColorRenderbuffer[He]);let et=n.get(L[He]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,et,0)}i.blitFramebuffer(0,0,oe,Ae,0,0,oe,Ae,xe,i.NEAREST),u===!0&&(Ue.length=0,Ue.push(i.COLOR_ATTACHMENT0+He),k.depthBuffer&&k.storeMultisampledDepthBuffer===!1&&Ue.push(ke),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ue))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),pe)for(let He=0;He<L.length;He++){t.bindFramebuffer(i.FRAMEBUFFER,Ve.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+He,i.RENDERBUFFER,Ve.__webglColorRenderbuffer[He]);let et=n.get(L[He]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ve.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+He,i.TEXTURE_2D,et,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ve.__webglMultisampledFramebuffer)}else if(k.depthBuffer&&k.storeMultisampledDepthBuffer===!1&&u){let L=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[L])}}}function nt(k){return Math.min(r.maxSamples,k.samples)}function be(k){let L=n.get(k);return k.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&L.__useRenderToTexture!==!1}function ut(k){let L=a.render.frame;f.get(k)!==L&&(f.set(k,L),k.update())}function rt(k,L){let oe=k.colorSpace,Ae=k.format,xe=k.type;return k.isCompressedTexture===!0||k.isVideoTexture===!0||oe!==Ys&&oe!==Oi&&(Dt.getTransfer(oe)===Gt?(Ae!==Qn||xe!==Cn)&&vt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):mt("WebGLTextures: Unsupported texture color space:",oe)),L}function at(k){return typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement?(d.width=k.naturalWidth||k.width,d.height=k.naturalHeight||k.height):typeof VideoFrame<"u"&&k instanceof VideoFrame?(d.width=k.displayWidth,d.height=k.displayHeight):(d.width=k.width,d.height=k.height),d}this.allocateTextureUnit=$e,this.resetTextureUnits=Z,this.getTextureUnits=he,this.setTextureUnits=Me,this.setTexture2D=Ce,this.setTexture2DArray=Ye,this.setTexture3D=Ze,this.setTextureCube=Le,this.rebindTextures=le,this.setupRenderTarget=ge,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=Fe,this.setupDepthRenderbuffer=re,this.setupFrameBufferTexture=Be,this.useMultisampledRTT=be,this.dispose=$}function f1(i,e){function t(n,r=Oi){let s,a=Dt.getTransfer(r);if(n===Cn)return i.UNSIGNED_BYTE;if(n===Tl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Al)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Vu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Wu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Hu)return i.BYTE;if(n===Gu)return i.SHORT;if(n===ms)return i.UNSIGNED_SHORT;if(n===El)return i.INT;if(n===Kn)return i.UNSIGNED_INT;if(n===Rn)return i.FLOAT;if(n===jn)return i.HALF_FLOAT;if(n===Xu)return i.ALPHA;if(n===$u)return i.RGB;if(n===Qn)return i.RGBA;if(n===di)return i.DEPTH_COMPONENT;if(n===xi)return i.DEPTH_STENCIL;if(n===Rl)return i.RED;if(n===Cl)return i.RED_INTEGER;if(n===nr)return i.RG;if(n===Pl)return i.RG_INTEGER;if(n===Il)return i.RGBA_INTEGER;if(n===Po||n===Io||n===Lo||n===Do)if(a===Gt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Po)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Io)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Lo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Do)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Po)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Io)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Lo)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Do)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ll||n===Dl||n===Fl||n===Nl)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Ll)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Dl)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Fl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Nl)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ul||n===Ol||n===Bl||n===kl||n===zl||n===Fo||n===Hl)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Ul||n===Ol)return a===Gt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Bl)return a===Gt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===kl)return s.COMPRESSED_R11_EAC;if(n===zl)return s.COMPRESSED_SIGNED_R11_EAC;if(n===Fo)return s.COMPRESSED_RG11_EAC;if(n===Hl)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Gl||n===Vl||n===Wl||n===Xl||n===$l||n===ql||n===Yl||n===Zl||n===Jl||n===Kl||n===jl||n===Ql||n===ec||n===tc)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Gl)return a===Gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Vl)return a===Gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Wl)return a===Gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Xl)return a===Gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===$l)return a===Gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ql)return a===Gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Yl)return a===Gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Zl)return a===Gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Jl)return a===Gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Kl)return a===Gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===jl)return a===Gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ql)return a===Gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ec)return a===Gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===tc)return a===Gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===nc||n===ic||n===rc)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===nc)return a===Gt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ic)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===rc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===sc||n===oc||n===No||n===ac)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===sc)return s.COMPRESSED_RED_RGTC1_EXT;if(n===oc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===No)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ac)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Er?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var p1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,m1=`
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

}`,ph=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ro(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new _i({vertexShader:p1,fragmentShader:m1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Bt(new vr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},mh=class extends fi{constructor(e,t){super();let n=this,r=null,s=1,a=null,c="local-floor",u=1,d=null,f=null,g=null,m=null,_=null,x=null,R=typeof XRWebGLBinding<"u",M=new ph,S={},A=t.getContextAttributes(),P=null,E=null,F=[],T=[],y=new Re,b=null,B=null,U=new xn;U.viewport=new Xt;let G=new xn;G.viewport=new Xt;let O=[U,G],X=new Sl,V=null,$=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ue){let Ce=F[ue];return Ce===void 0&&(Ce=new ns,F[ue]=Ce),Ce.getTargetRaySpace()},this.getControllerGrip=function(ue){let Ce=F[ue];return Ce===void 0&&(Ce=new ns,F[ue]=Ce),Ce.getGripSpace()},this.getHand=function(ue){let Ce=F[ue];return Ce===void 0&&(Ce=new ns,F[ue]=Ce),Ce.getHandSpace()};function Y(ue){let Ce=T.indexOf(ue.inputSource);if(Ce===-1)return;let Ye=F[Ce];Ye!==void 0&&(Ye.update(ue.inputSource,ue.frame,d||a),Ye.dispatchEvent({type:ue.type,data:ue.inputSource}))}function W(){r.removeEventListener("select",Y),r.removeEventListener("selectstart",Y),r.removeEventListener("selectend",Y),r.removeEventListener("squeeze",Y),r.removeEventListener("squeezestart",Y),r.removeEventListener("squeezeend",Y),r.removeEventListener("end",W),r.removeEventListener("inputsourceschange",te);for(let ue=0;ue<F.length;ue++){let Ce=T[ue];Ce!==null&&(T[ue]=null,F[ue].disconnect(Ce))}V=null,$=null,M.reset();for(let ue in S)delete S[ue];if(e.setRenderTarget(P),_=null,m=null,g=null,r=null,E=null,$e.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(y.width,y.height,!1),B!==null){let ue=B.camera;ue.fov=B.fov,ue.zoom=B.zoom,ue.updateProjectionMatrix(),B=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ue){s=ue,n.isPresenting===!0&&vt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ue){c=ue,n.isPresenting===!0&&vt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return d||a},this.setReferenceSpace=function(ue){d=ue},this.getBaseLayer=function(){return m!==null?m:_},this.getBinding=function(){return g===null&&R&&(g=new XRWebGLBinding(r,t)),g},this.getFrame=function(){return x},this.getSession=function(){return r},this.setSession=async function(ue){if(r=ue,r!==null){if(P=e.getRenderTarget(),r.addEventListener("select",Y),r.addEventListener("selectstart",Y),r.addEventListener("selectend",Y),r.addEventListener("squeeze",Y),r.addEventListener("squeezestart",Y),r.addEventListener("squeezeend",Y),r.addEventListener("end",W),r.addEventListener("inputsourceschange",te),A.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(y),R&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ye=null,Ze=null,Le=null;A.depth&&(Le=A.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ye=A.stencil?xi:di,Ze=A.stencil?Er:Kn);let je={colorFormat:t.RGBA8,depthFormat:Le,scaleFactor:s};g=this.getBinding(),m=g.createProjectionLayer(je),r.updateRenderState({layers:[m]}),e.setPixelRatio(1),e.setSize(m.textureWidth,m.textureHeight,!1),E=new Nn(m.textureWidth,m.textureHeight,{format:Qn,type:Cn,depthTexture:new Ni(m.textureWidth,m.textureHeight,Ze,void 0,void 0,void 0,void 0,void 0,void 0,Ye),stencilBuffer:A.stencil,colorSpace:e.outputColorSpace,samples:A.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}else{let Ye={antialias:A.antialias,alpha:!0,depth:A.depth,stencil:A.stencil,framebufferScaleFactor:s};_=new XRWebGLLayer(r,t,Ye),r.updateRenderState({baseLayer:_}),e.setPixelRatio(1),e.setSize(_.framebufferWidth,_.framebufferHeight,!1),E=new Nn(_.framebufferWidth,_.framebufferHeight,{format:Qn,type:Cn,colorSpace:e.outputColorSpace,stencilBuffer:A.stencil,resolveDepthBuffer:_.ignoreDepthValues===!1,resolveStencilBuffer:_.ignoreDepthValues===!1,storeMultisampledDepthBuffer:_.ignoreDepthValues===!1,storeMultisampledStencilBuffer:_.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(u),d=null,a=await r.requestReferenceSpace(c),$e.setContext(r),$e.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return M.getDepthTexture()};function te(ue){for(let Ce=0;Ce<ue.removed.length;Ce++){let Ye=ue.removed[Ce],Ze=T.indexOf(Ye);Ze>=0&&(T[Ze]=null,F[Ze].disconnect(Ye))}for(let Ce=0;Ce<ue.added.length;Ce++){let Ye=ue.added[Ce],Ze=T.indexOf(Ye);if(Ze===-1){for(let je=0;je<F.length;je++)if(je>=T.length){T.push(Ye),Ze=je;break}else if(T[je]===null){T[je]=Ye,Ze=je;break}if(Ze===-1)break}let Le=F[Ze];Le&&Le.connect(Ye)}}function ie(ue,Ce){Ce===null?ue.matrixWorld.copy(ue.matrix):ue.matrixWorld.multiplyMatrices(Ce.matrixWorld,ue.matrix),ue.matrixWorldInverse.copy(ue.matrixWorld).invert()}this.updateCamera=function(ue){if(r===null)return;let Ce=ue.near,Ye=ue.far;M.texture!==null&&(M.depthNear>0&&(Ce=M.depthNear),M.depthFar>0&&(Ye=M.depthFar)),X.near=G.near=U.near=Ce,X.far=G.far=U.far=Ye,(V!==X.near||$!==X.far)&&(r.updateRenderState({depthNear:X.near,depthFar:X.far}),V=X.near,$=X.far),X.layers.mask=ue.layers.mask|6,U.layers.mask=X.layers.mask&-5,G.layers.mask=X.layers.mask&-3;let Ze=ue.parent,Le=X.cameras;ie(X,Ze);for(let je=0;je<Le.length;je++)ie(Le[je],Ze);X.projectionMatrix.copy(U.projectionMatrix),X.projectionMatrixInverse.copy(U.projectionMatrixInverse),B===null&&ue.isPerspectiveCamera&&(B={camera:ue,fov:ue.fov,zoom:ue.zoom}),Z(ue,X,Ze)};function Z(ue,Ce,Ye){Ye===null?ue.matrix.copy(Ce.matrixWorld):(ue.matrix.copy(Ye.matrixWorld),ue.matrix.invert(),ue.matrix.multiply(Ce.matrixWorld)),ue.matrix.decompose(ue.position,ue.quaternion,ue.scale),ue.updateMatrixWorld(!0),ue.projectionMatrix.copy(Ce.projectionMatrix),ue.projectionMatrixInverse.copy(Ce.projectionMatrixInverse),ue.isPerspectiveCamera&&(ue.fov=Qr*2*Math.atan(1/ue.projectionMatrix.elements[5]),ue.zoom=1)}this.getCamera=function(){return X},this.getFoveation=function(){if(!(m===null&&_===null))return u},this.setFoveation=function(ue){u=ue,m!==null&&(m.fixedFoveation=ue),_!==null&&_.fixedFoveation!==void 0&&(_.fixedFoveation=ue)},this.hasDepthSensing=function(){return M.texture!==null},this.getDepthSensingMesh=function(){return M.getMesh(X)},this.getCameraTexture=function(ue){return S[ue]};let he=null;function Me(ue,Ce){if(f=Ce.getViewerPose(d||a),x=Ce,f!==null){let Ye=f.views;_!==null&&(e.setRenderTargetFramebuffer(E,_.framebuffer),e.setRenderTarget(E));let Ze=!1;Ye.length!==X.cameras.length&&(X.cameras.length=0,Ze=!0);for(let Se=0;Se<Ye.length;Se++){let Oe=Ye[Se],yt=null;if(_!==null)yt=_.getViewport(Oe);else{let De=g.getViewSubImage(m,Oe);yt=De.viewport,Se===0&&(e.setRenderTargetTextures(E,De.colorTexture,De.depthStencilTexture),e.setRenderTarget(E))}let ye=O[Se];ye===void 0&&(ye=new xn,ye.layers.enable(Se),ye.viewport=new Xt,O[Se]=ye),ye.matrix.fromArray(Oe.transform.matrix),ye.matrix.decompose(ye.position,ye.quaternion,ye.scale),ye.projectionMatrix.fromArray(Oe.projectionMatrix),ye.projectionMatrixInverse.copy(ye.projectionMatrix).invert(),ye.viewport.set(yt.x,yt.y,yt.width,yt.height),Se===0&&(X.matrix.copy(ye.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale)),Ze===!0&&X.cameras.push(ye)}let Le=r.enabledFeatures;if(Le&&Le.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&R){g=n.getBinding();let Se=g.getDepthInformation(Ye[0]);Se&&Se.isValid&&Se.texture&&M.init(Se,r.renderState)}if(Le&&Le.includes("camera-access")&&R){e.state.unbindTexture(),g=n.getBinding();for(let Se=0;Se<Ye.length;Se++){let Oe=Ye[Se].camera;if(Oe){let yt=S[Oe];yt||(yt=new ro,S[Oe]=yt);let ye=g.getCameraImage(Oe);yt.sourceTexture=ye}}}}for(let Ye=0;Ye<F.length;Ye++){let Ze=T[Ye],Le=F[Ye];Ze!==null&&Le!==void 0&&Le.update(Ze,Ce,d||a)}he&&he(ue,Ce),Ce.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Ce}),x=null}let $e=new _p;$e.setAnimationLoop(Me),this.setAnimationLoop=function(ue){he=ue},this.dispose=function(){}}},g1=new gt,Ap=new St;Ap.set(-1,0,0,0,1,0,0,0,1);function _1(i,e){function t(M,S){M.matrixAutoUpdate===!0&&M.updateMatrix(),S.value.copy(M.matrix)}function n(M,S){S.color.getRGB(M.fogColor.value,th(i)),S.isFog?(M.fogNear.value=S.near,M.fogFar.value=S.far):S.isFogExp2&&(M.fogDensity.value=S.density)}function r(M,S,A,P,E){S.isNodeMaterial?S.uniformsNeedUpdate=!1:S.isMeshBasicMaterial?s(M,S):S.isMeshLambertMaterial?(s(M,S),S.envMap&&(M.envMapIntensity.value=S.envMapIntensity)):S.isMeshToonMaterial?(s(M,S),g(M,S)):S.isMeshPhongMaterial?(s(M,S),f(M,S),S.envMap&&(M.envMapIntensity.value=S.envMapIntensity)):S.isMeshStandardMaterial?(s(M,S),m(M,S),S.isMeshPhysicalMaterial&&_(M,S,E)):S.isMeshMatcapMaterial?(s(M,S),x(M,S)):S.isMeshDepthMaterial?s(M,S):S.isMeshDistanceMaterial?(s(M,S),R(M,S)):S.isMeshNormalMaterial?s(M,S):S.isLineBasicMaterial?(a(M,S),S.isLineDashedMaterial&&c(M,S)):S.isPointsMaterial?u(M,S,A,P):S.isSpriteMaterial?d(M,S):S.isShadowMaterial?(M.color.value.copy(S.color),M.opacity.value=S.opacity):S.isShaderMaterial&&(S.uniformsNeedUpdate=!1)}function s(M,S){M.opacity.value=S.opacity,S.color&&M.diffuse.value.copy(S.color),S.emissive&&M.emissive.value.copy(S.emissive).multiplyScalar(S.emissiveIntensity),S.map&&(M.map.value=S.map,t(S.map,M.mapTransform)),S.alphaMap&&(M.alphaMap.value=S.alphaMap,t(S.alphaMap,M.alphaMapTransform)),S.bumpMap&&(M.bumpMap.value=S.bumpMap,t(S.bumpMap,M.bumpMapTransform),M.bumpScale.value=S.bumpScale,S.side===gn&&(M.bumpScale.value*=-1)),S.normalMap&&(M.normalMap.value=S.normalMap,t(S.normalMap,M.normalMapTransform),M.normalScale.value.copy(S.normalScale),S.side===gn&&M.normalScale.value.negate()),S.displacementMap&&(M.displacementMap.value=S.displacementMap,t(S.displacementMap,M.displacementMapTransform),M.displacementScale.value=S.displacementScale,M.displacementBias.value=S.displacementBias),S.emissiveMap&&(M.emissiveMap.value=S.emissiveMap,t(S.emissiveMap,M.emissiveMapTransform)),S.specularMap&&(M.specularMap.value=S.specularMap,t(S.specularMap,M.specularMapTransform)),S.alphaTest>0&&(M.alphaTest.value=S.alphaTest);let A=e.get(S),P=A.envMap,E=A.envMapRotation;P&&(M.envMap.value=P,M.envMapRotation.value.setFromMatrix4(g1.makeRotationFromEuler(E)).transpose(),P.isCubeTexture&&P.isRenderTargetTexture===!1&&M.envMapRotation.value.premultiply(Ap),M.reflectivity.value=S.reflectivity,M.ior.value=S.ior,M.refractionRatio.value=S.refractionRatio),S.lightMap&&(M.lightMap.value=S.lightMap,M.lightMapIntensity.value=S.lightMapIntensity,t(S.lightMap,M.lightMapTransform)),S.aoMap&&(M.aoMap.value=S.aoMap,M.aoMapIntensity.value=S.aoMapIntensity,t(S.aoMap,M.aoMapTransform))}function a(M,S){M.diffuse.value.copy(S.color),M.opacity.value=S.opacity,S.map&&(M.map.value=S.map,t(S.map,M.mapTransform))}function c(M,S){M.dashSize.value=S.dashSize,M.totalSize.value=S.dashSize+S.gapSize,M.scale.value=S.scale}function u(M,S,A,P){M.diffuse.value.copy(S.color),M.opacity.value=S.opacity,M.size.value=S.size*A,M.scale.value=P*.5,S.map&&(M.map.value=S.map,t(S.map,M.uvTransform)),S.alphaMap&&(M.alphaMap.value=S.alphaMap,t(S.alphaMap,M.alphaMapTransform)),S.alphaTest>0&&(M.alphaTest.value=S.alphaTest)}function d(M,S){M.diffuse.value.copy(S.color),M.opacity.value=S.opacity,M.rotation.value=S.rotation,S.map&&(M.map.value=S.map,t(S.map,M.mapTransform)),S.alphaMap&&(M.alphaMap.value=S.alphaMap,t(S.alphaMap,M.alphaMapTransform)),S.alphaTest>0&&(M.alphaTest.value=S.alphaTest)}function f(M,S){M.specular.value.copy(S.specular),M.shininess.value=Math.max(S.shininess,1e-4)}function g(M,S){S.gradientMap&&(M.gradientMap.value=S.gradientMap)}function m(M,S){M.metalness.value=S.metalness,S.metalnessMap&&(M.metalnessMap.value=S.metalnessMap,t(S.metalnessMap,M.metalnessMapTransform)),M.roughness.value=S.roughness,S.roughnessMap&&(M.roughnessMap.value=S.roughnessMap,t(S.roughnessMap,M.roughnessMapTransform)),S.envMap&&(M.envMapIntensity.value=S.envMapIntensity)}function _(M,S,A){M.ior.value=S.ior,S.diffuseRoughness>0&&(M.diffuseRoughness.value=S.diffuseRoughness,S.diffuseRoughnessMap&&(M.diffuseRoughnessMap.value=S.diffuseRoughnessMap,t(S.diffuseRoughnessMap,M.diffuseRoughnessMapTransform))),S.sheen>0&&(M.sheenColor.value.copy(S.sheenColor).multiplyScalar(S.sheen),M.sheenRoughness.value=S.sheenRoughness,S.sheenColorMap&&(M.sheenColorMap.value=S.sheenColorMap,t(S.sheenColorMap,M.sheenColorMapTransform)),S.sheenRoughnessMap&&(M.sheenRoughnessMap.value=S.sheenRoughnessMap,t(S.sheenRoughnessMap,M.sheenRoughnessMapTransform))),S.clearcoat>0&&(M.clearcoat.value=S.clearcoat,M.clearcoatRoughness.value=S.clearcoatRoughness,S.clearcoatMap&&(M.clearcoatMap.value=S.clearcoatMap,t(S.clearcoatMap,M.clearcoatMapTransform)),S.clearcoatRoughnessMap&&(M.clearcoatRoughnessMap.value=S.clearcoatRoughnessMap,t(S.clearcoatRoughnessMap,M.clearcoatRoughnessMapTransform)),S.clearcoatNormalMap&&(M.clearcoatNormalMap.value=S.clearcoatNormalMap,t(S.clearcoatNormalMap,M.clearcoatNormalMapTransform),M.clearcoatNormalScale.value.copy(S.clearcoatNormalScale),S.side===gn&&M.clearcoatNormalScale.value.negate())),S.dispersion>0&&(M.dispersion.value=S.dispersion),S.retroreflectivity>0&&(M.retroreflectivity.value=S.retroreflectivity),S.iridescence>0&&(M.iridescence.value=S.iridescence,M.iridescenceIOR.value=S.iridescenceIOR,M.iridescenceThicknessMinimum.value=S.iridescenceThicknessMinimum,M.iridescenceThicknessMaximum.value=S.iridescenceThicknessMaximum,S.iridescenceMap&&(M.iridescenceMap.value=S.iridescenceMap,t(S.iridescenceMap,M.iridescenceMapTransform)),S.iridescenceThicknessMap&&(M.iridescenceThicknessMap.value=S.iridescenceThicknessMap,t(S.iridescenceThicknessMap,M.iridescenceThicknessMapTransform))),S.transmission>0&&(M.transmission.value=S.transmission,M.transmissionSamplerMap.value=A.texture,M.transmissionSamplerSize.value.set(A.width,A.height),S.transmissionMap&&(M.transmissionMap.value=S.transmissionMap,t(S.transmissionMap,M.transmissionMapTransform)),M.thickness.value=S.thickness,S.thicknessMap&&(M.thicknessMap.value=S.thicknessMap,t(S.thicknessMap,M.thicknessMapTransform)),M.attenuationDistance.value=S.attenuationDistance,M.attenuationColor.value.copy(S.attenuationColor)),S.anisotropy>0&&(M.anisotropyVector.value.set(S.anisotropy*Math.cos(S.anisotropyRotation),S.anisotropy*Math.sin(S.anisotropyRotation)),S.anisotropyMap&&(M.anisotropyMap.value=S.anisotropyMap,t(S.anisotropyMap,M.anisotropyMapTransform))),M.specularIntensity.value=S.specularIntensity,M.specularColor.value.copy(S.specularColor),S.specularColorMap&&(M.specularColorMap.value=S.specularColorMap,t(S.specularColorMap,M.specularColorMapTransform)),S.specularIntensityMap&&(M.specularIntensityMap.value=S.specularIntensityMap,t(S.specularIntensityMap,M.specularIntensityMapTransform))}function x(M,S){S.matcap&&(M.matcap.value=S.matcap)}function R(M,S){let A=e.get(S).light;M.referencePosition.value.setFromMatrixPosition(A.matrixWorld),M.nearDistance.value=A.shadow.camera.near,M.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function v1(i,e,t,n){let r={},s={};function a(A,P){let E=P.program;n.uniformBlockBinding(A,E,r[A.id])}function c(A,P){let E=r[A.id];E===void 0&&(x(A),E=u(A),r[A.id]=E,A.addEventListener("dispose",M));let F=P.program;n.updateUBOMapping(A,F);let T=e.render.frame;s[A.id]!==T&&(d(A),s[A.id]=T)}function u(A){let P=i.createBuffer(),E=A.__size,F=A.usage;return i.bindBuffer(i.UNIFORM_BUFFER,P),i.bufferData(i.UNIFORM_BUFFER,E,F),i.bindBuffer(i.UNIFORM_BUFFER,null),P}function d(A){let P=r[A.id],E=A.uniforms,F=A.__cache;i.bindBuffer(i.UNIFORM_BUFFER,P);for(let T=0,y=E.length;T<y;T++){let b=E[T];if(Array.isArray(b))for(let B=0,U=b.length;B<U;B++)f(b[B],T,B,F);else f(b,T,0,F)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(A,P,E,F){if(m(A,P,E,F)===!0){let T=A.__offset,y=A.value;if(Array.isArray(y)){let b=0;for(let B=0;B<y.length;B++){let U=y[B],G=R(U,!0);g(U,A.__data,b),b+=G.storage/Float32Array.BYTES_PER_ELEMENT}}else g(y,A.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,T,A.__data)}}function g(A,P,E){typeof A=="number"||typeof A=="boolean"?P[E]=A:A.isMatrix3?(P[E]=A.elements[0],P[E+1]=A.elements[1],P[E+2]=A.elements[2],P[E+3]=0,P[E+4]=A.elements[3],P[E+5]=A.elements[4],P[E+6]=A.elements[5],P[E+7]=0,P[E+8]=A.elements[6],P[E+9]=A.elements[7],P[E+10]=A.elements[8],P[E+11]=0):ArrayBuffer.isView(A)?P.set(A.subarray(0,P.length-E),E):A.toArray(P,E)}function m(A,P,E,F){let T=A.value,y=P+"_"+E;if(Array.isArray(T)){F[y]===void 0&&(F[y]=[]);let b=F[y],B=!1;for(let U=0;U<T.length;U++)_(T[U],b,U)===!0&&(B=!0);return B}return _(T,F,y)}function _(A,P,E){if(P[E]===void 0)return typeof A=="number"||typeof A=="boolean"?P[E]=A:ArrayBuffer.isView(A)?P[E]=A.slice():P[E]=A.clone(),!0;{let F=P[E];if(typeof A=="number"||typeof A=="boolean"){if(F!==A)return P[E]=A,!0}else{if(ArrayBuffer.isView(A))return!0;if(F.equals(A)===!1)return F.copy(A),!0}}return!1}function x(A){let P=A.uniforms,E=0,F=16;for(let y=0,b=P.length;y<b;y++){let B=Array.isArray(P[y])?P[y]:[P[y]];for(let U=0,G=B.length;U<G;U++){let O=B[U],X=Array.isArray(O.value)?O.value:[O.value],V=Array.isArray(P[y])||Array.isArray(O.value),$=E;for(let W=0,te=X.length;W<te;W++){let ie=X[W],Z=R(ie,V),he=E%F,Me=he%Z.boundary,$e=he+Me;E+=Me,$e!==0&&F-$e<Z.storage&&(E+=F-$e),W===0&&($=E),E+=Z.storage}let Y=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new Y((E-$)/Float32Array.BYTES_PER_ELEMENT),O.__offset=$}}let T=E%F;return T>0&&(E+=F-T),A.__size=E,A.__cache={},this}function R(A,P){let E={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(E.boundary=4,E.storage=4):A.isVector2?(E.boundary=8,E.storage=8):A.isVector3||A.isColor?(E.boundary=16,E.storage=12):A.isVector4?(E.boundary=16,E.storage=16):A.isMatrix3?(E.boundary=16,E.storage=48):A.isMatrix4?(E.boundary=16,E.storage=64):A.isTexture?vt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(A)?(E.boundary=16,E.storage=A.byteLength):vt("WebGLRenderer: Unsupported uniform value type.",A),P===!0&&(E.boundary=16,E.storage=Math.ceil(E.storage/16)*16),E}function M(A){let P=A.target;P.removeEventListener("dispose",M),i.deleteBuffer(r[P.id]),delete r[P.id],delete s[P.id]}function S(){for(let A in r)i.deleteBuffer(r[A]);r={},s={}}return{bind:a,update:c,dispose:S}}var x1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),yi=null;function y1(){return yi===null&&(yi=new eo(x1,16,16,nr,jn),yi.name="DFG_LUT",yi.minFilter=wn,yi.magFilter=wn,yi.wrapS=ci,yi.wrapT=ci,yi.generateMipmaps=!1,yi.needsUpdate=!0),yi}var dc=class{constructor(e={}){let{canvas:t=Uf(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:c=!1,premultipliedAlpha:u=!0,preserveDrawingBuffer:d=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:g=!1,reversedDepthBuffer:m=!1,outputBufferType:_=Cn}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=a;let R=_,M=new Set([Il,Pl,Cl]),S=new Set([Cn,Kn,ms,Er,Tl,Al]),A=new Uint32Array(4),P=new Int32Array(4),E={textures:[],min:[],max:[],resolution:[],intensity:[]},F=null,T=null,y=[],b=[],B=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=vi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let U=this,G=!1,O=null,X=null,V=null,$=null;this._outputColorSpace=Dn;let Y=0,W=0,te=null,ie=-1,Z=null,he=new Xt,Me=new Xt,$e=null,ue=new bt(0),Ce=0,Ye=t.width,Ze=t.height,Le=1,je=null,Pt=null,Se=new Xt(0,0,Ye,Ze),Oe=new Xt(0,0,Ye,Ze),yt=!1,ye=new Zi,De=new il,Ne=!1,qe=!1,Be=new gt,xt=new J,tt=new Xt,re={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},le=!1;function ge(){return te===null?Le:1}let z=n;function Ue(N,K){return t.getContext(N,K)}let Fe,nt,be,ut,rt,at,k,L,oe,Ae,xe,ke,Ve,pe,me,He,et,q,fe,we,ee,ne,Ge;try{let N={alpha:!0,depth:r,stencil:s,antialias:c,premultipliedAlpha:u,preserveDrawingBuffer:d,powerPreference:f,failIfMajorPerformanceCaveat:g};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",ft,!1),t.addEventListener("webglcontextrestored",ot,!1),t.addEventListener("webglcontextcreationerror",ze,!1),z===null){let K="webgl2";if(z=Ue(K,N),z===null)throw Ue(K)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ht()}catch(N){throw t.removeEventListener("webglcontextlost",ft,!1),t.removeEventListener("webglcontextrestored",ot,!1),t.removeEventListener("webglcontextcreationerror",ze,!1),mt("WebGLRenderer: "+N.message),N}function ht(){Fe=new IS(z),Fe.init(),ee=new f1(z,Fe),nt=new yS(z,Fe,e,ee),be=new h1(z,Fe),nt.reversedDepthBuffer&&m&&be.buffers.depth.setReversed(!0),X=z.createFramebuffer(),V=z.createFramebuffer(),$=z.createFramebuffer(),ut=new FS(z),rt=new Kb,at=new d1(z,Fe,be,rt,nt,ee,ut),k=new PS(U),L=new Dx(z),ne=new vS(z,L),oe=new LS(z,L,ut,ne),Ae=new US(z,oe,L,ne,ut),q=new NS(z,nt,at),me=new MS(rt),xe=new Jb(U,k,Fe,nt,ne,me),ke=new _1(U,rt),Ve=new Qb,pe=new s1(Fe),et=new _S(U,k,be,Ae,x,u),He=new u1(U,Ae,nt),Ge=new v1(z,ut,nt,be),fe=new xS(z,Fe,ut),we=new DS(z,Fe,ut),ut.programs=xe.programs,U.capabilities=nt,U.extensions=Fe,U.properties=rt,U.renderLists=Ve,U.shadowMap=He,U.state=be,U.info=ut}R!==Cn&&(B=new BS(R,t.width,t.height,c,r,s));let Ee=new mh(U,z);this.xr=Ee,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let N=Fe.get("WEBGL_lose_context");N&&N.loseContext()},this.forceContextRestore=function(){let N=Fe.get("WEBGL_lose_context");N&&N.restoreContext()},this.getPixelRatio=function(){return Le},this.setPixelRatio=function(N){N===void 0||N===Le||(Le=N,this.setSize(Ye,Ze,!1))},this.getSize=function(N){return N.set(Ye,Ze)},this.setSize=function(N,K,ce=!0){if(Ee.isPresenting){vt("WebGLRenderer: Can't change size while VR device is presenting.");return}Ye=N,Ze=K,t.width=Math.floor(N*Le),t.height=Math.floor(K*Le),ce===!0&&(t.style.width=N+"px",t.style.height=K+"px"),B!==null&&B.setSize(t.width,t.height),this.setViewport(0,0,N,K)},this.getDrawingBufferSize=function(N){return N.set(Ye*Le,Ze*Le).floor()},this.setDrawingBufferSize=function(N,K,ce){Ye=N,Ze=K,Le=ce,t.width=Math.floor(N*ce),t.height=Math.floor(K*ce),B!==null&&B.setSize(t.width,t.height),this.setViewport(0,0,N,K)},this.setEffects=function(N){if(R===Cn){mt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(N){for(let K=0;K<N.length;K++)if(N[K].isOutputPass===!0){vt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}B.setEffects(N||[])},this.getCurrentViewport=function(N){return N.copy(he)},this.getViewport=function(N){return N.copy(Se)},this.setViewport=function(N,K,ce,ae){N.isVector4?Se.set(N.x,N.y,N.z,N.w):Se.set(N,K,ce,ae),be.viewport(he.copy(Se).multiplyScalar(ge()).round())},this.getScissor=function(N){return N.copy(Oe)},this.setScissor=function(N,K,ce,ae){N.isVector4?Oe.set(N.x,N.y,N.z,N.w):Oe.set(N,K,ce,ae),be.scissor(Me.copy(Oe).multiplyScalar(ge()).round())},this.getScissorTest=function(){return yt},this.setScissorTest=function(N){be.setScissorTest(yt=N)},this.setOpaqueSort=function(N){je=N},this.setTransparentSort=function(N){Pt=N},this.getClearColor=function(N){return N.copy(et.getClearColor())},this.setClearColor=function(){et.setClearColor(...arguments)},this.getClearAlpha=function(){return et.getClearAlpha()},this.setClearAlpha=function(){et.setClearAlpha(...arguments)},this.clear=function(N=!0,K=!0,ce=!0){let ae=0;if(N){let j=!1;if(te!==null){let We=te.texture.format;j=M.has(We)}if(j){let We=te.texture.type,it=S.has(We),Xe=et.getClearColor(),Je=et.getClearAlpha(),lt=Xe.r,pt=Xe.g,It=Xe.b;it?(A[0]=lt,A[1]=pt,A[2]=It,A[3]=Je,z.clearBufferuiv(z.COLOR,0,A)):(P[0]=lt,P[1]=pt,P[2]=It,P[3]=Je,z.clearBufferiv(z.COLOR,0,P))}else ae|=z.COLOR_BUFFER_BIT}K&&(ae|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ce&&(ae|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ae!==0&&z.clear(ae)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(N){N.setRenderer(this),O=N},this.dispose=function(){t.removeEventListener("webglcontextlost",ft,!1),t.removeEventListener("webglcontextrestored",ot,!1),t.removeEventListener("webglcontextcreationerror",ze,!1),B!==null&&B.dispose(),et.dispose(),Ve.dispose(),pe.dispose(),at.dispose(),rt.dispose(),k.dispose(),Ae.dispose(),oe.dispose(),ne.dispose(),Ge.dispose(),xe.dispose(),Ee.dispose(),Ee.removeEventListener("sessionstart",sr),Ee.removeEventListener("sessionend",Pr),bi.stop()};function ft(N){N.preventDefault(),Ku("WebGLRenderer: Context Lost."),G=!0}function ot(){Ku("WebGLRenderer: Context Restored."),G=!1;let N=ut.autoReset,K=He.enabled,ce=He.autoUpdate,ae=He.needsUpdate,j=He.type;ht(),ut.autoReset=N,He.enabled=K,He.autoUpdate=ce,He.needsUpdate=ae,He.type=j}function ze(N){mt("WebGLRenderer: A WebGL context could not be created. Reason: ",N.statusMessage)}function wt(N){let K=N.target;K.removeEventListener("dispose",wt),tn(K)}function tn(N){Pn(N),rt.remove(N)}function Pn(N){let K=rt.get(N).programs;K!==void 0&&(K.forEach(function(ce){xe.releaseProgram(ce)}),(N.isShaderMaterial||N.isNodeMaterial)&&xe.releaseShaderCache(N))}this.renderBufferDirect=function(N,K,ce,ae,j,We){K===null&&(K=re);let it=j.isMesh&&j.matrixWorld.determinantAffine()<0,Xe=Hi(N,K,ce,ae,j);be.setMaterial(ae,it);let Je=ce.index,lt=1;if(ae.wireframe===!0){if(Je=oe.getWireframeAttribute(ce),Je===void 0)return;lt=2}let pt=ce.drawRange,It=ce.attributes.position,st=pt.start*lt,At=(pt.start+pt.count)*lt;We!==null&&(st=Math.max(st,We.start*lt),At=Math.min(At,(We.start+We.count)*lt)),Je!==null?(st=Math.max(st,0),At=Math.min(At,Je.count)):It!=null&&(st=Math.max(st,0),At=Math.min(At,It.count));let Jt=At-st;if(Jt<0||Jt===1/0)return;ne.setup(j,ae,Xe,ce,Je);let C,dt=fe;if(Je!==null&&(C=L.get(Je),dt=we,dt.setIndex(C)),j.isMesh)ae.wireframe===!0?(be.setLineWidth(ae.wireframeLinewidth*ge()),dt.setMode(z.LINES)):dt.setMode(z.TRIANGLES);else if(j.isLine){let dn=ae.linewidth;dn===void 0&&(dn=1),be.setLineWidth(dn*ge()),j.isLineSegments?dt.setMode(z.LINES):j.isLineLoop?dt.setMode(z.LINE_LOOP):dt.setMode(z.LINE_STRIP)}else j.isPoints?dt.setMode(z.POINTS):j.isSprite&&dt.setMode(z.TRIANGLES);if(j.isBatchedMesh)if(Fe.get("WEBGL_multi_draw"))dt.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{let dn=j._multiDrawStarts,Qe=j._multiDrawCounts,nn=j._multiDrawCount,Ut=Je?L.get(Je).bytesPerElement:1,wi=rt.get(ae).currentProgram.getUniforms();for(let fn=0;fn<nn;fn++)wi.setValue(z,"_gl_DrawID",fn),dt.render(dn[fn]/Ut,Qe[fn])}else if(j.isInstancedMesh)dt.renderInstances(st,Jt,j.count);else if(ce.isInstancedBufferGeometry){let dn=ce._maxInstanceCount!==void 0?ce._maxInstanceCount:1/0,Qe=Math.min(ce.instanceCount,dn);dt.renderInstances(st,Jt,Qe)}else dt.render(st,Jt)};function Bn(N,K,ce,ae){O!==null&&N.isNodeMaterial&&O.setObject(ae,N),Ne===!0&&me.setState(N,ce,!1),N.transparent===!0&&N.side===cn&&N.forceSinglePass===!1?(N.side=gn,N.needsUpdate=!0,or(N,K,ae),N.side=er,N.needsUpdate=!0,or(N,K,ae),N.side=cn):or(N,K,ae)}this.compile=function(N,K,ce=null){ce===null&&(ce=N),O!==null&&O.renderStart(N,K,ce),T=pe.get(ce),T.init(K),b.push(T),ce.traverseVisible(function(j){j.isLight&&j.layers.test(K.layers)&&(T.pushLight(j),j.castShadow&&T.pushShadow(j))}),N!==ce&&N.traverseVisible(function(j){j.isLight&&j.layers.test(K.layers)&&(T.pushLight(j),j.castShadow&&T.pushShadow(j))}),T.setupLights(),O!==null&&O.updateLights(T.state.lightsArray),qe=this.localClippingEnabled,Ne=me.init(this.clippingPlanes,qe),Ne===!0&&me.setGlobalState(this.clippingPlanes,K),O!==null&&He.render(T.state.shadowsArray,ce,K);let ae=new Set;return N.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let We=j.material;if(We)if(Array.isArray(We))for(let it=0;it<We.length;it++){let Xe=We[it];Bn(Xe,ce,K,j),ae.add(Xe)}else Bn(We,ce,K,j),ae.add(We)}),T=b.pop(),O!==null&&O.renderEnd(),ae},this.compileAsync=function(N,K,ce=null){let ae=this.compile(N,K,ce);return new Promise(j=>{function We(){if(ae.forEach(function(it){let Je=rt.get(it).currentProgram;(Je===void 0||Je.isReady())&&ae.delete(it)}),ae.size===0){j(N);return}setTimeout(We,10)}Fe.get("KHR_parallel_shader_compile")!==null?We():setTimeout(We,10)})};let Ts=null;function Cr(N){Ts&&Ts(N)}function sr(){bi.stop()}function Pr(){bi.start()}let bi=new _p;bi.setAnimationLoop(Cr),typeof self<"u"&&bi.setContext(self),this.setAnimationLoop=function(N){Ts=N,Ee.setAnimationLoop(N),N===null?bi.stop():bi.start()},Ee.addEventListener("sessionstart",sr),Ee.addEventListener("sessionend",Pr),this.render=function(N,K){if(K!==void 0&&K.isCamera!==!0){mt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(G===!0)return;O!==null&&O.renderStart(N,K);let ce=Ee.enabled===!0&&Ee.isPresenting===!0,ae=B!==null&&(te===null||ce)&&B.begin(U,te);if(N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),Ee.enabled===!0&&Ee.isPresenting===!0&&(B===null||B.isCompositing()===!1)&&(Ee.cameraAutoUpdate===!0&&Ee.updateCamera(K),K=Ee.getCamera()),N.isScene===!0&&N.onBeforeRender(U,N,K,te),T=pe.get(N,b.length),T.init(K),T.state.textureUnits=at.getTextureUnits(),b.push(T),Be.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),K.isArrayCamera?De.setFromArrayCamera(K):ye.setFromProjectionMatrix(Be,Hn,K.reversedDepth),qe=this.localClippingEnabled,Ne=me.init(this.clippingPlanes,qe),F=Ve.get(N,y.length),F.init(),y.push(F),this.info.render.frame++,Ee.enabled===!0&&Ee.isPresenting===!0){let it=U.xr.getDepthSensingMesh();it!==null&&As(it,K,-1/0,U.sortObjects)}As(N,K,0,U.sortObjects),F.finish(),O!==null&&O.updateLights(T.state.lightsArray),U.sortObjects===!0&&F.sort(je,Pt),le=Ee.enabled===!1||Ee.isPresenting===!1||Ee.hasDepthSensing()===!1,le&&et.addToRenderList(F,N),this.info.autoReset===!0&&this.info.reset(),Ne===!0&&me.beginShadows();let j=T.state.shadowsArray;if(He.render(j,N,K),Ne===!0&&me.endShadows(),(ae&&B.hasRenderPass())===!1){let it=F.opaque,Xe=F.transmissive;if(T.setupLights(),K.isArrayCamera){let Je=K.cameras;if(Xe.length>0)for(let lt=0,pt=Je.length;lt<pt;lt++){let It=Je[lt];Rs(it,Xe,N,It)}le&&et.render(N);for(let lt=0,pt=Je.length;lt<pt;lt++){let It=Je[lt];$o(F,N,It,It.viewport)}}else Xe.length>0&&Rs(it,Xe,N,K),le&&et.render(N),$o(F,N,K)}te!==null&&W===0&&(at.updateMultisampleRenderTarget(te),at.updateRenderTargetMipmap(te)),ae&&B.end(U),N.isScene===!0&&N.onAfterRender(U,N,K),ne.resetDefaultState(),ie=-1,Z=null,b.pop(),b.length>0?(T=b[b.length-1],at.setTextureUnits(T.state.textureUnits),Ne===!0&&me.setGlobalState(U.clippingPlanes,T.state.camera)):T=null,y.pop(),y.length>0?F=y[y.length-1]:F=null,O!==null&&O.renderEnd()};function As(N,K,ce,ae){if(N.visible===!1)return;if(N.layers.test(K.layers)){if(N.isGroup)ce=N.renderOrder;else if(N.isLOD)N.autoUpdate===!0&&N.update(K);else if(N.isLight)T.pushLight(N),N.castShadow&&T.pushShadow(N);else if(N.isSprite){let it=K.isArrayCamera?De:ye;if(!N.frustumCulled||N.intersectsFrustum(it)){ae&&tt.setFromMatrixPosition(N.matrixWorld).applyMatrix4(Be);let Xe=Ae.update(N),Je=N.material;Je.visible&&F.push(N,Xe,Je,ce,tt.z,null,K)}}else if(N.isMesh||N.isLine||N.isPoints){let it=K.isArrayCamera?De:ye;if(!N.frustumCulled||N.intersectsFrustum(it)){let Xe=Ae.update(N),Je=N.material;if(ae&&(N.boundingSphere!==void 0?(N.boundingSphere===null&&N.computeBoundingSphere(),tt.copy(N.boundingSphere.center)):(Xe.boundingSphere===null&&Xe.computeBoundingSphere(),tt.copy(Xe.boundingSphere.center)),tt.applyMatrix4(N.matrixWorld).applyMatrix4(Be)),Array.isArray(Je)){let lt=Xe.groups;for(let pt=0,It=lt.length;pt<It;pt++){let st=lt[pt],At=Je[st.materialIndex];At&&At.visible&&F.push(N,Xe,At,ce,tt.z,st,K)}}else Je.visible&&F.push(N,Xe,Je,ce,tt.z,null,K)}}}let We=N.children;for(let it=0,Xe=We.length;it<Xe;it++)As(We[it],K,ce,ae)}function $o(N,K,ce,ae){let{opaque:j,transmissive:We,transparent:it}=N;T.setupLightsView(ce),Ne===!0&&me.setGlobalState(U.clippingPlanes,ce),ae&&be.viewport(he.copy(ae)),j.length>0&&Ir(j,K,ce),We.length>0&&Ir(We,K,ce),it.length>0&&Ir(it,K,ce),be.buffers.depth.setTest(!0),be.buffers.depth.setMask(!0),be.buffers.color.setMask(!0),be.setPolygonOffset(!1)}function Rs(N,K,ce,ae){if((ce.isScene===!0?ce.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[ae.id]===void 0){let st=Fe.has("EXT_color_buffer_half_float")||Fe.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[ae.id]=new Nn(1,1,{generateMipmaps:!0,type:st?jn:Cn,minFilter:wr,samples:Math.max(4,nt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Dt.workingColorSpace})}let We=T.state.transmissionRenderTarget[ae.id],it=ae.viewport||he;We.setSize(it.z*U.transmissionResolutionScale,it.w*U.transmissionResolutionScale);let Xe=U.getRenderTarget(),Je=U.getActiveCubeFace(),lt=U.getActiveMipmapLevel();U.setRenderTarget(We),U.getClearColor(ue),Ce=U.getClearAlpha(),Ce<1&&U.setClearColor(16777215,.5),U.clear(),le&&et.render(ce);let pt=U.toneMapping;U.toneMapping=vi;let It=ae.viewport;if(ae.viewport!==void 0&&(ae.viewport=void 0),T.setupLightsView(ae),Ne===!0&&me.setGlobalState(U.clippingPlanes,ae),Ir(N,ce,ae),at.updateMultisampleRenderTarget(We),at.updateRenderTargetMipmap(We),Fe.has("WEBGL_multisampled_render_to_texture")===!1){let st=!1;for(let At=0,Jt=K.length;At<Jt;At++){let C=K[At],{object:dt,geometry:dn,material:Qe,group:nn}=C;if(Qe.side===cn&&dt.layers.test(ae.layers)){let Ut=Qe.side;Qe.side=gn,Qe.needsUpdate=!0,qo(dt,ce,ae,dn,Qe,nn),Qe.side=Ut,Qe.needsUpdate=!0,st=!0}}st===!0&&(at.updateMultisampleRenderTarget(We),at.updateRenderTargetMipmap(We))}U.setRenderTarget(Xe,Je,lt),U.setClearColor(ue,Ce),It!==void 0&&(ae.viewport=It),U.toneMapping=pt}function Ir(N,K,ce){let ae=K.isScene===!0?K.overrideMaterial:null;for(let j=0,We=N.length;j<We;j++){let it=N[j],{object:Xe,geometry:Je,group:lt}=it,pt=it.material;pt.allowOverride===!0&&ae!==null&&(pt=ae),Xe.layers.test(ce.layers)&&qo(Xe,K,ce,Je,pt,lt)}}function qo(N,K,ce,ae,j,We){O!==null&&j.isNodeMaterial&&O.setObject(N,j),N.onBeforeRender(U,K,ce,ae,j,We),N.modelViewMatrix.multiplyMatrices(ce.matrixWorldInverse,N.matrixWorld),N.normalMatrix.getNormalMatrix(N.modelViewMatrix),j.onBeforeRender(U,K,ce,ae,N,We),j.transparent===!0&&j.side===cn&&j.forceSinglePass===!1?(j.side=gn,j.needsUpdate=!0,U.renderBufferDirect(ce,K,ae,j,N,We),j.side=er,j.needsUpdate=!0,U.renderBufferDirect(ce,K,ae,j,N,We),j.side=cn):U.renderBufferDirect(ce,K,ae,j,N,We),N.onAfterRender(U,K,ce,ae,j,We)}function Yo(N){let K=0;for(let ce of N)ce.texture!==null&&K++;return K}function or(N,K,ce){K.isScene!==!0&&(K=re);let ae=rt.get(N),j=T.state.lights,We=T.state.shadowsArray,it=j.state.version,Xe=xe.getParameters(N,j.state,We,K,ce,T.state.lightProbeGridArray),Je=xe.getProgramCacheKey(Xe),lt=ae.programs;ae.environment=N.isMeshStandardMaterial||N.isMeshLambertMaterial||N.isMeshPhongMaterial?K.environment:null,ae.fog=K.fog;let pt=N.isMeshStandardMaterial||N.isMeshLambertMaterial&&!N.envMap||N.isMeshPhongMaterial&&!N.envMap;ae.envMap=k.get(N.envMap||ae.environment,pt),ae.envMapRotation=ae.environment!==null&&N.envMap===null?K.environmentRotation:N.envMapRotation,lt===void 0&&(N.addEventListener("dispose",wt),lt=new Map,ae.programs=lt,ae.programVariants=new Map);let It=lt.get(Je);if(It!==void 0){if(ae.currentProgram===It&&ae.lightsStateVersion===it)return Cs(N,Xe),It}else Xe.uniforms=xe.getUniforms(N),O!==null&&N.isNodeMaterial&&O.build(N,ce,Xe),N.onBeforeCompile(Xe,U),It=xe.acquireProgram(Xe,Je),lt.set(Je,It),ae.uniforms=Xe.uniforms;let st=ae.uniforms;return(!N.isShaderMaterial&&!N.isRawShaderMaterial||N.clipping===!0)&&(st.clippingPlanes=me.uniform),Cs(N,Xe),ae.needsLights=Gi(N),ae.lightsStateVersion=it,ae.needsLights&&(st.ambientLightColor.value=j.state.ambient,st.sunLights.value=j.state.sun,st.sunLightShadows.value=j.state.sunShadow,st.directionalLights.value=j.state.directional,st.directionalLightShadows.value=j.state.directionalShadow,st.spotLights.value=j.state.spot,st.spotLightShadows.value=j.state.spotShadow,st.rectAreaLights.value=j.state.rectArea,st.ltc_1.value=j.state.rectAreaLTC1,st.ltc_2.value=j.state.rectAreaLTC2,st.pointLights.value=j.state.point,st.pointLightShadows.value=j.state.pointShadow,st.hemisphereLights.value=j.state.hemi,st.sunShadowMatrix.value=j.state.sunShadowMatrix,st.sunShadowCascade.value=j.state.sunShadowCascade,st.directionalShadowMatrix.value=j.state.directionalShadowMatrix,st.spotLightMatrix.value=j.state.spotLightMatrix,st.spotLightMap.value=j.state.spotLightMap,st.pointShadowMatrix.value=j.state.pointShadowMatrix),ae.numLightProbeGrids=Yo(T.state.lightProbeGridArray),ae.currentProgram=It,ae.uniformsList=null,It}function zt(N,K,ce,ae,j){let We=rt.get(N),it=We.currentProgram.id+","+ae+","+j,Xe=We.programVariants.get(it);return Xe===void 0?(Xe=or(N,K,ce),We.programVariants.set(it,Xe)):(We.currentProgram=Xe,We.uniformsList=null,We.outputColorSpace=ae,We.toneMapping=j),Xe}function Zo(N){if(N.uniformsList===null){let K=N.currentProgram.getUniforms();N.uniformsList=_s.seqWithValue(K.seq,N.uniforms)}return N.uniformsList}function Cs(N,K){let ce=rt.get(N);ce.outputColorSpace=K.outputColorSpace,ce.batching=K.batching,ce.batchingColor=K.batchingColor,ce.instancing=K.instancing,ce.instancingColor=K.instancingColor,ce.instancingMorph=K.instancingMorph,ce.skinning=K.skinning,ce.morphTargets=K.morphTargets,ce.morphNormals=K.morphNormals,ce.morphColors=K.morphColors,ce.morphTargetsCount=K.morphTargetsCount,ce.numClippingPlanes=K.numClippingPlanes,ce.numIntersection=K.numClipIntersection,ce.vertexAlphas=K.vertexAlphas,ce.vertexTangents=K.vertexTangents,ce.toneMapping=K.toneMapping}function Hi(N,K,ce,ae,j){K.isScene!==!0&&(K=re),at.resetTextureUnits();let We=K.fog,it=ae.isMeshStandardMaterial||ae.isMeshLambertMaterial||ae.isMeshPhongMaterial?K.environment:null,Xe=te===null?U.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:Dt.workingColorSpace,Je=ae.isMeshStandardMaterial||ae.isMeshLambertMaterial&&!ae.envMap||ae.isMeshPhongMaterial&&!ae.envMap,lt=k.get(ae.envMap||it,Je),pt=ae.vertexColors===!0&&!!ce.attributes.color&&ce.attributes.color.itemSize===4,It=!!ce.attributes.tangent&&(!!ae.normalMap||ae.anisotropy>0),st=!!ce.morphAttributes.position,At=!!ce.morphAttributes.normal,Jt=!!ce.morphAttributes.color,C=vi;ae.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(C=U.toneMapping);let dt=ce.morphAttributes.position||ce.morphAttributes.normal||ce.morphAttributes.color,dn=dt!==void 0?dt.length:0,Qe=rt.get(ae),nn=T.state.lights;if(Ne===!0&&(qe===!0||N!==Z)){let Ot=N===Z&&ae.id===ie;me.setState(ae,N,Ot)}let Ut=!1,wi=!1;ae.version===Qe.__version?Qe.needsLights&&Qe.lightsStateVersion!==nn.state.version||j.isBatchedMesh&&Qe.batching===!1||!j.isBatchedMesh&&Qe.batching===!0||j.isBatchedMesh&&Qe.batchingColor===!0&&j._colorsTexture===null||j.isBatchedMesh&&Qe.batchingColor===!1&&j._colorsTexture!==null||j.isInstancedMesh&&Qe.instancing===!1||!j.isInstancedMesh&&Qe.instancing===!0||j.isSkinnedMesh&&Qe.skinning===!1||!j.isSkinnedMesh&&Qe.skinning===!0||j.isInstancedMesh&&Qe.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&Qe.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&Qe.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&Qe.instancingMorph===!1&&j.morphTexture!==null||Qe.envMap!==lt||ae.fog===!0&&Qe.fog!==We||Qe.numClippingPlanes!==void 0&&(Qe.numClippingPlanes!==me.numPlanes||Qe.numIntersection!==me.numIntersection)||Qe.vertexAlphas!==pt||Qe.vertexTangents!==It||Qe.morphTargets!==st||Qe.morphNormals!==At||Qe.morphColors!==Jt||Qe.morphTargetsCount!==dn||Qe.numLightProbeGrids!==Yo(T.state.lightProbeGridArray)?Ut=!0:(Qe.outputColorSpace!==Xe||Qe.toneMapping!==C)&&(wi=!0):(Ut=!0,Qe.__version=ae.version);let fn=Qe.currentProgram;(Ut===!0||wi===!0)&&(fn=wi===!0?zt(ae,K,j,Xe,C):or(ae,K,j),O&&ae.isNodeMaterial&&O.onUpdateProgram(ae,fn,Qe));let Lr=!1,ni=!1,Ei=!1,Ft=fn.getUniforms(),sn=Qe.uniforms;if(be.useProgram(fn.program)&&(Lr=!0,ni=!0,Ei=!0),ae.id!==ie&&(ie=ae.id,ni=!0),Lr||Z!==N){be.buffers.depth.getReversed()&&N.reversedDepth!==!0&&(N._reversedDepth=!0,N.updateProjectionMatrix()),Ft.setValue(z,"projectionMatrix",N.projectionMatrix),Ft.setValue(z,"viewMatrix",N.matrixWorldInverse);let Wt=Ft.map.cameraPosition;Wt!==void 0&&Wt.setValue(z,xt.setFromMatrixPosition(N.matrixWorld)),nt.logarithmicDepthBuffer&&Ft.setValue(z,"logDepthBufFC",2/(Math.log(N.far+1)/Math.LN2)),(ae.isMeshPhongMaterial||ae.isMeshToonMaterial||ae.isMeshLambertMaterial||ae.isMeshBasicMaterial||ae.isMeshStandardMaterial||ae.isShaderMaterial)&&Ft.setValue(z,"isOrthographic",N.isOrthographicCamera===!0),Z!==N&&(Z=N,ni=!0,Ei=!0)}if(Qe.needsLights&&(nn.state.sunShadowMap.length>0&&Ft.setValue(z,"sunShadowMap",nn.state.sunShadowMap,at),nn.state.directionalShadowMap.length>0&&Ft.setValue(z,"directionalShadowMap",nn.state.directionalShadowMap,at),nn.state.spotShadowMap.length>0&&Ft.setValue(z,"spotShadowMap",nn.state.spotShadowMap,at),nn.state.pointShadowMap.length>0&&Ft.setValue(z,"pointShadowMap",nn.state.pointShadowMap,at)),j.isSkinnedMesh){Ft.setOptional(z,j,"bindMatrix"),Ft.setOptional(z,j,"bindMatrixInverse");let Ot=j.skeleton;Ot&&(Ot.boneTexture===null&&Ot.computeBoneTexture(),Ft.setValue(z,"boneTexture",Ot.boneTexture,at))}j.isBatchedMesh&&(Ft.setOptional(z,j,"batchingTexture"),Ft.setValue(z,"batchingTexture",j._matricesTexture,at),Ft.setOptional(z,j,"batchingIdTexture"),Ft.setValue(z,"batchingIdTexture",j._indirectTexture,at),Ft.setOptional(z,j,"batchingColorTexture"),j._colorsTexture!==null&&Ft.setValue(z,"batchingColorTexture",j._colorsTexture,at));let kt=ce.morphAttributes;if((kt.position!==void 0||kt.normal!==void 0||kt.color!==void 0)&&q.update(j,ce,fn),(ni||Qe.receiveShadow!==j.receiveShadow)&&(Qe.receiveShadow=j.receiveShadow,Ft.setValue(z,"receiveShadow",j.receiveShadow)),(ae.isMeshStandardMaterial||ae.isMeshLambertMaterial||ae.isMeshPhongMaterial)&&ae.envMap===null&&K.environment!==null&&(sn.envMapIntensity.value=K.environmentIntensity),sn.dfgLUT!==void 0&&(sn.dfgLUT.value=y1()),ni){if(Ft.setValue(z,"toneMappingExposure",U.toneMappingExposure),Qe.needsLights&&Ps(sn,Ei),We&&ae.fog===!0&&ke.refreshFogUniforms(sn,We),ke.refreshMaterialUniforms(sn,ae,Le,Ze,T.state.transmissionRenderTarget[N.id]),Qe.needsLights&&Qe.numLightProbeGrids>0){let Ot=E,Wt=0;for(let Sn of T.state.lightProbeGridArray)Sn.texture!==null&&(Ot.textures[Wt]=Sn.texture,Ot.min[Wt]=Sn.boundingBox.min,Ot.max[Wt]=Sn.boundingBox.max,Ot.resolution[Wt]=Sn.resolution,Ot.intensity[Wt]=Sn.intensity,Wt++);for(let Sn in Ot)Ot[Sn].length=Wt;sn.probesSH.value=Ot.textures,sn.probesMin.value=Ot.min,sn.probesMax.value=Ot.max,sn.probesResolution.value=Ot.resolution,sn.probesIntensity.value=Ot.intensity}_s.upload(z,Zo(Qe),sn,at)}if(ae.isShaderMaterial&&ae.uniformsNeedUpdate===!0&&(_s.upload(z,Zo(Qe),sn,at),ae.uniformsNeedUpdate=!1),ae.isSpriteMaterial&&Ft.setValue(z,"center",j.center),Ft.setValue(z,"modelViewMatrix",j.modelViewMatrix),Ft.setValue(z,"normalMatrix",j.normalMatrix),Ft.setValue(z,"modelMatrix",j.matrixWorld),ae.uniformsGroups!==void 0){let Ot=ae.uniformsGroups;for(let Wt=0,Sn=Ot.length;Wt<Sn;Wt++){let Vi=Ot[Wt];Ge.update(Vi,fn),Ge.bind(Vi,fn)}}return fn}function Ps(N,K){N.ambientLightColor.needsUpdate=K,N.sunLights.needsUpdate=K,N.sunLightShadows.needsUpdate=K,N.directionalLights.needsUpdate=K,N.directionalLightShadows.needsUpdate=K,N.pointLights.needsUpdate=K,N.pointLightShadows.needsUpdate=K,N.spotLights.needsUpdate=K,N.spotLightShadows.needsUpdate=K,N.rectAreaLights.needsUpdate=K,N.hemisphereLights.needsUpdate=K}function Gi(N){return N.isMeshLambertMaterial||N.isMeshToonMaterial||N.isMeshPhongMaterial||N.isMeshStandardMaterial||N.isShadowMaterial||N.isShaderMaterial&&N.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return te},this.setRenderTargetTextures=function(N,K,ce){let ae=rt.get(N);ae.__autoAllocateDepthBuffer=N.resolveDepthBuffer===!1,ae.__autoAllocateDepthBuffer===!1&&(ae.__useRenderToTexture=!1),rt.get(N.texture).__webglTexture=K,rt.get(N.depthTexture).__webglTexture=ae.__autoAllocateDepthBuffer?void 0:ce,ae.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(N,K){let ce=rt.get(N);ce.__webglFramebuffer=K,ce.__useDefaultFramebuffer=K===void 0},this.setRenderTarget=function(N,K=0,ce=0){te=N,Y=K,W=ce;let ae=null,j=!1,We=!1;if(N){let Xe=rt.get(N);if(Xe.__useDefaultFramebuffer!==void 0){be.bindFramebuffer(z.FRAMEBUFFER,Xe.__webglFramebuffer),he.copy(N.viewport),Me.copy(N.scissor),$e=N.scissorTest,be.viewport(he),be.scissor(Me),be.setScissorTest($e),ie=-1;return}else if(Xe.__webglFramebuffer===void 0)at.setupRenderTarget(N);else if(Xe.__hasExternalTextures)at.rebindTextures(N,rt.get(N.texture).__webglTexture,rt.get(N.depthTexture).__webglTexture);else if(N.depthBuffer){let pt=N.depthTexture;if(Xe.__boundDepthTexture!==pt){if(pt!==null&&rt.has(pt)&&(N.width!==pt.image.width||N.height!==pt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");at.setupDepthRenderbuffer(N)}}let Je=N.texture;(Je.isData3DTexture||Je.isDataArrayTexture||Je.isCompressedArrayTexture)&&(We=!0);let lt=rt.get(N).__webglFramebuffer;N.isWebGLCubeRenderTarget?(Array.isArray(lt[K])?ae=lt[K][ce]:ae=lt[K],j=!0):N.samples>0&&at.useMultisampledRTT(N)===!1?ae=rt.get(N).__webglMultisampledFramebuffer:Array.isArray(lt)?ae=lt[ce]:ae=lt,he.copy(N.viewport),Me.copy(N.scissor),$e=N.scissorTest}else he.copy(Se).multiplyScalar(Le).round(),Me.copy(Oe).multiplyScalar(Le).round(),$e=yt;if(ce!==0&&(ae=X),be.bindFramebuffer(z.FRAMEBUFFER,ae)&&be.drawBuffers(N,ae),be.viewport(he),be.scissor(Me),be.setScissorTest($e),j){let Xe=rt.get(N.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+K,Xe.__webglTexture,ce)}else if(We){let Xe=K;for(let Je=0;Je<N.textures.length;Je++){let lt=rt.get(N.textures[Je]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Je,lt.__webglTexture,ce,Xe)}}else if(N!==null&&ce!==0){let Xe=rt.get(N.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Xe.__webglTexture,ce)}ie=-1};function Is(N){let K=rt.get(N);return(K.__readFormat!==N.format||K.__readType!==N.type)&&(K.__readFormat=N.format,K.__readType=N.type,K.__formatReadable=nt.textureFormatReadable(N.format),K.__typeReadable=nt.textureTypeReadable(N.type)),K}this.readRenderTargetPixels=function(N,K,ce,ae,j,We,it,Xe=0){if(!(N&&N.isWebGLRenderTarget)){mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Je=rt.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&it!==void 0&&(Je=Je[it]),Array.isArray(Je)&&(Je=Je[0]),Je){let lt=be.getBoundFramebuffer(z.READ_FRAMEBUFFER);be.bindFramebuffer(z.READ_FRAMEBUFFER,Je);try{let pt=N.textures[Xe],It=pt.format,st=pt.type;N.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Xe);let At=Is(pt);if(At.__formatReadable===!1){mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(At.__typeReadable===!1){mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=N.width-ae&&ce>=0&&ce<=N.height-j&&z.readPixels(K,ce,ae,j,ee.convert(It),ee.convert(st),We)}finally{be.bindFramebuffer(z.READ_FRAMEBUFFER,lt)}}},this.readRenderTargetPixelsAsync=async function(N,K,ce,ae,j,We,it,Xe=0){if(!(N&&N.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Je=rt.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&it!==void 0&&(Je=Je[it]),Array.isArray(Je)&&(Je=Je[0]),Je)if(K>=0&&K<=N.width-ae&&ce>=0&&ce<=N.height-j){let lt=be.getBoundFramebuffer(z.READ_FRAMEBUFFER);be.bindFramebuffer(z.READ_FRAMEBUFFER,Je);let pt=N.textures[Xe],It=pt.format,st=pt.type;N.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Xe);let At=Is(pt);if(At.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(At.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Jt=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,Jt),z.bufferData(z.PIXEL_PACK_BUFFER,We.byteLength,z.STREAM_READ),z.readPixels(K,ce,ae,j,ee.convert(It),ee.convert(st),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),be.bindFramebuffer(z.READ_FRAMEBUFFER,lt);let C=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await Bf(z,C,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,Jt),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,We),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(Jt),z.deleteSync(C),We}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(N,K=null,ce=0){let ae=Math.pow(2,-ce),j=Math.floor(N.image.width*ae),We=Math.floor(N.image.height*ae),it=K!==null?K.x:0,Xe=K!==null?K.y:0;at.setTexture2D(N,0),be.activeTexture(z.TEXTURE0),z.copyTexSubImage2D(z.TEXTURE_2D,ce,0,0,it,Xe,j,We),be.unbindTexture()},this.copyTextureToTexture=function(N,K,ce=null,ae=null,j=0,We=0){let it,Xe,Je,lt,pt,It,st,At,Jt,C=N.isCompressedTexture?N.mipmaps[We]:N.image;if(ce!==null)it=ce.max.x-ce.min.x,Xe=ce.max.y-ce.min.y,Je=ce.isBox3?ce.max.z-ce.min.z:1,lt=ce.min.x,pt=ce.min.y,It=ce.isBox3?ce.min.z:0;else{let Ft=Math.pow(2,-j);it=Math.floor(N.width*Ft),Xe=Math.floor(N.height*Ft),N.isDataArrayTexture?Je=C.depth:N.isData3DTexture?Je=Math.floor(C.depth*Ft):Je=1,lt=0,pt=0,It=0}ae!==null?(st=ae.x,At=ae.y,Jt=ae.z):(st=0,At=0,Jt=0);let dt=ee.convert(K.format),dn=ee.convert(K.type),Qe;K.isData3DTexture?(at.setTexture3D(K,0),Qe=z.TEXTURE_3D):K.isDataArrayTexture||K.isCompressedArrayTexture?(at.setTexture2DArray(K,0),Qe=z.TEXTURE_2D_ARRAY):(at.setTexture2D(K,0),Qe=z.TEXTURE_2D),be.activeTexture(z.TEXTURE0),be.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,K.flipY),be.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),be.pixelStorei(z.UNPACK_ALIGNMENT,K.unpackAlignment);let nn=be.getParameter(z.UNPACK_ROW_LENGTH),Ut=be.getParameter(z.UNPACK_IMAGE_HEIGHT),wi=be.getParameter(z.UNPACK_SKIP_PIXELS),fn=be.getParameter(z.UNPACK_SKIP_ROWS),Lr=be.getParameter(z.UNPACK_SKIP_IMAGES);be.pixelStorei(z.UNPACK_ROW_LENGTH,C.width),be.pixelStorei(z.UNPACK_IMAGE_HEIGHT,C.height),be.pixelStorei(z.UNPACK_SKIP_PIXELS,lt),be.pixelStorei(z.UNPACK_SKIP_ROWS,pt),be.pixelStorei(z.UNPACK_SKIP_IMAGES,It);let ni=N.isDataArrayTexture||N.isData3DTexture,Ei=K.isDataArrayTexture||K.isData3DTexture;if(N.isDepthTexture){let Ft=rt.get(N),sn=rt.get(K),kt=rt.get(Ft.__renderTarget),Ot=rt.get(sn.__renderTarget);be.bindFramebuffer(z.READ_FRAMEBUFFER,kt.__webglFramebuffer),be.bindFramebuffer(z.DRAW_FRAMEBUFFER,Ot.__webglFramebuffer);for(let Wt=0;Wt<Je;Wt++)ni&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,rt.get(N).__webglTexture,j,It+Wt),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,rt.get(K).__webglTexture,We,Jt+Wt)),z.blitFramebuffer(lt,pt,lt+it,pt+Xe,st,At,st+it,At+Xe,z.DEPTH_BUFFER_BIT,z.NEAREST);be.bindFramebuffer(z.READ_FRAMEBUFFER,null),be.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(j!==0||N.isRenderTargetTexture||rt.has(N)){let Ft=rt.get(N),sn=rt.get(K);be.bindFramebuffer(z.READ_FRAMEBUFFER,V),be.bindFramebuffer(z.DRAW_FRAMEBUFFER,$);for(let kt=0;kt<Je;kt++)ni?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ft.__webglTexture,j,It+kt):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Ft.__webglTexture,j),Ei?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,sn.__webglTexture,We,Jt+kt):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,sn.__webglTexture,We),j!==0?z.blitFramebuffer(lt,pt,lt+it,pt+Xe,st,At,st+it,At+Xe,z.COLOR_BUFFER_BIT,z.NEAREST):Ei?z.copyTexSubImage3D(Qe,We,st,At,Jt+kt,lt,pt,it,Xe):z.copyTexSubImage2D(Qe,We,st,At,lt,pt,it,Xe);be.bindFramebuffer(z.READ_FRAMEBUFFER,null),be.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Ei?N.isDataTexture||N.isData3DTexture?z.texSubImage3D(Qe,We,st,At,Jt,it,Xe,Je,dt,dn,C.data):K.isCompressedArrayTexture?z.compressedTexSubImage3D(Qe,We,st,At,Jt,C.width,C.height,Je,dt,C.data):z.texSubImage3D(Qe,We,st,At,Jt,it,Xe,Je,dt,dn,C):N.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,We,st,At,it,Xe,dt,dn,C.data):N.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,We,st,At,C.width,C.height,dt,C.data):z.texSubImage2D(z.TEXTURE_2D,We,st,At,it,Xe,dt,dn,C);be.pixelStorei(z.UNPACK_ROW_LENGTH,nn),be.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Ut),be.pixelStorei(z.UNPACK_SKIP_PIXELS,wi),be.pixelStorei(z.UNPACK_SKIP_ROWS,fn),be.pixelStorei(z.UNPACK_SKIP_IMAGES,Lr),We===0&&K.generateMipmaps===!0&&K.mipmapsAutoUpdate===!0&&z.generateMipmap(Qe),be.unbindTexture()},this.initRenderTarget=function(N){rt.get(N).__webglFramebuffer===void 0&&at.setupRenderTarget(N)},this.initTexture=function(N){N.isCubeTexture?at.setTextureCube(N,0):N.isData3DTexture?at.setTexture3D(N,0):N.isDataArrayTexture||N.isCompressedArrayTexture?at.setTexture2DArray(N,0):at.setTexture2D(N,0),be.unbindTexture()},this.resetState=function(){Y=0,W=0,te=null,be.reset(),ne.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Hn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Dt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Dt._getUnpackColorSpace()}};var gh=[.72,.6],ir={white:[.93,.92,.89],stone:[.88,.83,.74],brick:[.7,.36,.25],roof:[.72,.36,.22],concrete:[.8,.79,.75],dark:[.16,.18,.22],copper:[.42,.6,.53],wood:[.62,.46,.3],blue:[.1,.22,.85],leaf:[.45,.53,.42]},Bi=class{constructor(e){this.height=e,this.skin={p:[],n:[],a:[],t:[]},this.steel={p:[],n:[],a:[]},this.glass={p:[],n:[],a:[]},this.ink=[]}order(e){return Math.min(1,Math.max(0,e/this.height))}put(e,t,n,{into:r=this.skin,map:s,order:a}={}){let c=e.index?e.toNonIndexed():e;t&&(c=c.clone().applyMatrix4(t));let u=c.attributes.position,d=c.attributes.normal;for(let f=0;f<u.count;f++){let g=u.getX(f),m=u.getY(f),_=u.getZ(f),x=d.getX(f),R=d.getY(f);r.p.push(g,m,_),r.n.push(x,R,d.getZ(f));let M=s?s(g,m,_):Math.abs(x)>Math.abs(R)?m:g;r.a.push(M,_,a??this.order(_)),r.t?.push(...n)}return this}wall(e,t,n,r,{tint:s=ir.white,holes:a=[],thick:c=.1,open:u=!1,steel:d=!0,line:f=!0}={}){let g=t[0]-e[0],m=t[1]-e[1],_=Math.hypot(g,m),x=g/_,R=m/_,M=new gt().makeBasis(new J(x,R,0),new J(0,0,1),new J(R,-x,0)).setPosition(e[0]-R*c/2*1,e[1]+x*c/2,0),S=(E,F,T=0)=>{let y=F.s-F.w/2-T,b=F.s+F.w/2+T,B=F.z0-T,U=F.w/2+T,G=F.arch?F.z1+T-U:F.z1+T;return E.moveTo(y,B),E.lineTo(b,B),E.lineTo(b,G),F.arch?E.absarc(F.s,G,U,0,Math.PI,!1):E.lineTo(y,G),E.closePath(),E},A=new Jn([new Re(0,n),new Re(_,n),new Re(_,r),new Re(0,r)]);for(let E of a)A.holes.push(S(new Ji,E));let P=(E,F)=>(E-e[0])*x+(F-e[1])*R;if(this.put(new cs(A,{depth:c,bevelEnabled:!1,curveSegments:10}),M,s,{map:P}),!u)for(let E of a)this.put(new xr(S(new Jn,E),10),M.clone().multiply(new gt().makeTranslation(0,0,c*.35)),null,{into:this.glass});if(d){let E=Math.max(1,Math.round(_/.42));for(let F=0;F<=E;F++){let T=_*F/E;a.some(y=>T>y.s-y.w/2&&T<y.s+y.w/2)||this.bar([e[0]+x*T,e[1]+R*T,n],[e[0]+x*T,e[1]+R*T,r],.026,.05,x,R)}for(let F of[n+.015,r-.015])this.bar([e[0],e[1],F],[t[0],t[1],F],.05,.03,x,R);for(let F of a)for(let T of[F.s-F.w/2-.02,F.s+F.w/2+.02])this.bar([e[0]+x*T,e[1]+R*T,n],[e[0]+x*T,e[1]+R*T,r],.026,.05,x,R)}return f&&this.ink.push([e[0]-R*c/2,e[1]+x*c/2,t[0]-R*c/2,t[1]+x*c/2],[e[0]+R*c/2,e[1]-x*c/2,t[0]+R*c/2,t[1]-x*c/2]),this}bar(e,t,n,r,s=1,a=0){let c=new J(...e),u=new J(...t),d=c.distanceTo(u),f=u.clone().sub(c).divideScalar(d),g=Math.abs(f.z)>.9?new J(s,a,0):new J(0,0,1),m=f.clone().cross(g).normalize(),_=m.clone().cross(f);return this.put(new Yt(n,r,d),new gt().makeBasis(_,m,f).setPosition(c.add(u).multiplyScalar(.5)),null,{into:this.steel})}room(e,t,n,r,s,a,{sides:c=[],skip:u=[],...d}={}){return[[[e,t],[n,t]],[[n,t],[n,r]],[[n,r],[e,r]],[[e,r],[e,t]]].forEach(([f,g],m)=>{u.includes(m)||this.wall(f,g,s,a,{...d,holes:c[m]??[]})}),this}slab(e,t,n,r=ir.concrete,s){let a=new Jn(e.map(c=>new Re(...c)));return s&&a.holes.push(new Ji(s.map(c=>new Re(...c)))),this.put(new cs(a,{depth:n,bevelEnabled:!1}),new gt().makeTranslation(0,0,t),r,{order:this.order(t)})}faces(e,t,n){for(let r of e)for(let s=1;s+1<r.length;s++){let[a,c,u]=[r[0],r[s],r[s+1]].map(f=>new J(...f)),d=c.clone().sub(a).cross(u.clone().sub(a)).normalize();for(let f of[a,c,u])this.skin.p.push(f.x,f.y,f.z),this.skin.n.push(d.x,d.y,d.z),this.skin.a.push(Math.abs(d.x)>Math.abs(d.y)?f.y:f.x,f.z,n??this.order(f.z)),this.skin.t.push(...t)}return this}gable(e,t,n,r,s,a,c,u="x",d=.12){e-=d,n+=d,t-=d,r+=d;let f=.05,g=u==="x"?(t+r)/2:(e+n)/2,m=(R,M,S,A)=>[R,M,S,A],_=u==="x"?[m([e,t,s],[n,t,s],[n,g,s+a],[e,g,s+a]),m([n,r,s],[e,r,s],[e,g,s+a],[n,g,s+a]),[[n,t,s],[n,r,s],[n,g,s+a]],[[e,r,s],[e,t,s],[e,g,s+a]]]:[m([n,t,s],[n,r,s],[g,r,s+a],[g,t,s+a]),m([e,r,s],[e,t,s],[g,t,s+a],[g,r,s+a]),[[e,t,s],[n,t,s],[g,t,s+a]],[[n,r,s],[e,r,s],[g,r,s+a]]];this.faces(_,c),this.faces([[[e,r,s-f],[n,r,s-f],[n,t,s-f],[e,t,s-f]]],c);let x=Math.round((u==="x"?n-e:r-t)/.5);for(let R=0;R<=x;R++){let M=R/x;if(u==="x"){let S=e+(n-e)*M;this.bar([S,t,s-.03],[S,g,s+a-.03],.03,.03),this.bar([S,r,s-.03],[S,g,s+a-.03],.03,.03)}else{let S=t+(r-t)*M;this.bar([e,S,s-.03],[g,S,s+a-.03],.03,.03),this.bar([n,S,s-.03],[g,S,s+a-.03],.03,.03)}}return this}hip(e,t,n,r,s,a,c=4,u=0,d=Math.PI/4){return this.put(new An(u,n,s,c,1,!1).toNonIndexed(),new gt().makeRotationZ(d-Math.PI/2+0).multiply(new gt().makeRotationX(Math.PI/2)).setPosition(e,t,r+s/2),a)}geometry(e){let t=new $t;return t.setAttribute("position",new Mt(e.p,3)),t.setAttribute("normal",new Mt(e.n,3)),t.setAttribute("built",new Mt(e.a,3)),e.t&&t.setAttribute("tint",new Mt(e.t,3)),t}},M1=`
  float cellAt(vec3 b) { vec2 c = floor(b.xy / vec2(${gh.join(", ")})); return b.z * 0.88 + 0.12 * fract(sin(dot(c, vec2(12.9898, 78.233))) * 43758.5453); }
  bool missing(vec3 b, float done) { float f = clamp((done - 0.2 - 0.38 * cellAt(b)) / 0.045, 0.0, 1.0); return f <= 0.0 || (f < 1.0 && fract(b.y / ${gh[1]}) > f); }`,S1=`
  float hash(vec2 p) { return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5); }
  float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f *= f * (3.0 - 2.0 * f); return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + 1.0), f.x), f.y); }`,b1="transformed.z *= clamp(done / 0.2, 0.0, 1.0) < 1.0 ? (1.0 - pow(1.0 - clamp(done / 0.2, 0.0, 1.0), 3.0)) : 1.0;";function Rp(i,e,t){return i.customProgramCacheKey=()=>`${t}${i.type}`,i.onBeforeCompile=n=>{n.uniforms.done=e,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 built; varying vec3 vBuilt; uniform float done; ${t==="skin"?"attribute vec3 tint; varying vec3 vTint;":""}`).replace("#include <begin_vertex>",`#include <begin_vertex>
vBuilt = built; ${t==="skin"?"vTint = tint;":""} ${t==="steel"?b1:""}`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vBuilt; uniform float done; ${t==="skin"?"varying vec3 vTint;":""} ${M1} ${S1}`).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
${{skin:"if (missing(vBuilt, done)) discard;",glass:"if (done < 0.7 + 0.25 * vBuilt.z) discard;",steel:"if (done <= 0.0 || done >= 1.0) discard;"}[t]}`),t==="skin"&&(n.fragmentShader=n.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      { vec2 size = vec2(${gh.join(", ")}), c = fract(vBuilt.xy / size), px = fwidth(vBuilt.xy) / size, e = min(c, 1.0 - c); vec2 m = e * size;
        float joint = min(m.x, m.y), wide = max(fwidth(vBuilt.x), fwidth(vBuilt.y));
        vec3 tone = vec3(0.66, 0.615, 0.53) * (0.97 + 0.06 * noise(vBuilt.xy * vec2(9.0, 40.0)));
        tone *= 1.0 - 0.4 * (1.0 - smoothstep(0.004, 0.006 + wide, joint));
        float mud = smoothstep(0.6, 0.64, done - 0.1 * vBuilt.z) * (1.0 - smoothstep(0.045, 0.06, joint + 0.02 * noise(vBuilt.xy * 14.0)));
        tone = mix(tone, vec3(0.84, 0.83, 0.79), mud);
        float smoothed = smoothstep(0.0, 0.03, done - 0.74 - 0.22 * (1.0 - vBuilt.z) - 0.02 * noise(vBuilt.xy * 5.0));
        diffuseColor.rgb = mix(tone, vTint, smoothed); }`))},i}function Cp(i,e){let t=new Fn,n=(r,s,a)=>{if(!r.p.length)return;let c=new Bt(i.geometry(r),Rp(s,e,a));return c.castShadow=c.receiveShadow=!0,c.customDepthMaterial=Rp(new us({side:cn}),e,a),t.add(c),c};return n(i.skin,new ln({roughness:.9,side:cn}),"skin"),t.steel=n(i.steel,new ln({color:11844804,roughness:.42,metalness:.55}),"steel"),n(i.glass,new ln({color:4481404,roughness:.18,metalness:.35,side:cn}),"glass"),t}var _t=ir,Zt=(i,e,t,n,r,s,a)=>Array.from({length:i},(c,u)=>({s:e+(t-e)*(u+.5)/i,w:n,z0:r,z1:s,arch:a})),Rr=(i,e,t,n=0)=>n?[[-t,-t+n],[-t+n,-t],[t-n,-t],[t,-t+n],[t,t-n],[t-n,t],[-t+n,t],[-t,t-n]].map(([r,s])=>[i+r,e+s]):[[-t,-t],[t,-t],[t,t],[-t,t]].map(([r,s])=>[i+r,e+s]);function w1(i,e){let t=new Bi(5.6),n=2.15,r=3.4,s=1.5;t.wall([i-n,e],[i+n,e],0,3.3,{tint:_t.stone,holes:[...Zt(3,.35,2*n-.35,.72,0,1.25,!0),...Zt(7,.3,2*n-.3,.34,1.65,2.6,!0)]}),t.wall([i+n,e+r],[i-n,e+r],0,3.3,{tint:_t.stone,holes:Zt(6,.3,2*n-.3,.4,.8,2.3,!0)}),t.gable(i-n,e,i+n,e+r,3.3,.95,_t.roof,"y",.06),t.put(new An(.24,.24,.04,28),new gt().makeRotationX(0).setPosition(i,e-.075,3.62),_t.dark);for(let a of[1.42,2.82])t.put(new Yt(2*n,.1,.07),new gt().makeTranslation(i,e-.08,a),_t.white);for(let a of[-1,1]){let c=i+a*(n+s/2),u=s/2,d=5,f=[...Zt(1,0,s,.42,.5,1.5,!0),...Zt(2,.25,s-.25,.2,2.1,2.9,!0),...Zt(3,.2,s-.2,.27,3.75,4.6,!0)];t.room(c-u,e-.18,c+u,e-.18+s,0,d,{tint:_t.stone,sides:[f,f,f,f]});for(let x of[1.8,3.4,4.82])t.put(new Yt(s+.16,s+.16,.08),new gt().makeTranslation(c,e-.18+u,x),_t.white);t.hip(c,e-.18+u,u*1.52,d,.62,_t.roof);let g=a<0?i-n-s-3.7:i+n+s,m=g+3.7,_=e+.05;t.wall([m,_+2.4],[g,_+2.4],0,2.44,{tint:_t.stone,holes:Zt(5,.2,3.5,.4,.7,1.9,!0)}),t.wall(a<0?[g,_+2.4]:[m,_],a<0?[g,_]:[m,_+2.4],0,2.44,{tint:_t.stone,holes:Zt(3,.2,2.2,.4,.7,1.9,!0)}),a>0&&t.wall([g,_],[m,_],0,2.44,{tint:_t.stone,holes:[...Zt(5,.15,3.55,.5,0,1.15,!0),...Zt(5,.15,3.55,.3,1.5,2.15,!0)]}),t.gable(g,_,m,_+2.4,2.46,.6,_t.roof,"x")}return t}function E1(i,e){let t=new Bi(4.6),n=1.5,r=3;t.room(i-n,e-r,i+n,e,0,2.7,{tint:_t.brick,sides:[Zt(4,.2,2.8,.36,.7,1.9,!0),[],[{s:n,w:1.15,z0:0,z1:1.75,arch:!0},...Zt(5,.2,2.8,.26,2.02,2.45,!0)],[]]}),t.slab([[i-n-.08,e-r-.08],[i+n+.08,e-r-.08],[i+n+.08,e+.08],[i-n-.08,e+.08]],2.7,.08,_t.stone);for(let d of[-1,1]){let f=d<0?i-n-3:i+n,g=f+3;t.room(f,e-r+.4,g,e-.3,0,1.75,{tint:_t.brick,skip:[d<0?1:3],sides:[Zt(5,.1,2.9,.32,.4,1.35,!0),Zt(3,.2,2.1,.32,.4,1.35,!0),Zt(5,.1,2.9,.32,.4,1.35,!0),Zt(3,.2,2.1,.32,.4,1.35,!0)]}),t.gable(f,e-r+.4,g,e-.3,1.77,.5,_t.roof,"x")}let s=[i,e-1.5],a=1.12,c=d=>[s[0]+a*Math.cos((d+.5)*Math.PI/4),s[1]+a*Math.sin((d+.5)*Math.PI/4)],u=2*a*Math.sin(Math.PI/8);for(let d=0;d<8;d++)t.wall(c(d),c(d+1),2.78,3.75,{tint:_t.brick,thick:.07,line:!1,holes:[{s:u/2,w:.4,z0:2.98,z1:3.55,arch:!0}]});return t.put(new An(a+.1,a+.1,.08,8),new gt().makeRotationX(Math.PI/2).premultiply(new gt().makeRotationZ(0)).setPosition(s[0],s[1],3.79),_t.stone),t.put(new yr(a*.98,32,10,0,2*Math.PI,0,Math.PI/2),new gt().makeRotationX(Math.PI/2).multiply(new gt().makeScale(1,.62,1)).setPosition(s[0],s[1],3.83),_t.roof),t.put(new An(.13,.16,.26,12),new gt().makeRotationX(Math.PI/2).setPosition(s[0],s[1],4.6),_t.stone),t}function T1(i,e,t){let n=new Bi(5.9),r=1.22;n.room(i-t,e-t,i+t,e+t,0,r,{tint:_t.concrete,skip:[1],sides:[Zt(9,.4,2*t-.4,.6,.35,.95),[],Zt(9,.4,2*t-.4,.6,.35,.95),[]]}),n.wall([i+t,e-t],[i+t,e-1.95],0,r,{tint:_t.concrete}),n.wall([i+t,e+1.95],[i+t,e+t],0,r,{tint:_t.concrete}),n.slab(Rr(i,e,t+.08),r,.1,_t.concrete),n.room(i-.95,e-.95,i+.95,e+.95,r+.1,2.75,{tint:_t.concrete,line:!1});let s=[[1.95,2.55],[2.95,3.12],[3.75,3.69],[3.1,4.26],[2.2,4.83]],a=.57,c=.13;s.forEach(([f,g],m)=>{let _=f*.24,x=Rr(i,e,f+.12,_),R=Rr(i,e,f-.16,_);n.slab(x,g,c,_t.concrete);for(let M=0;M<8;M++){let S=R[M],A=R[(M+1)%8],P=Math.hypot(A[0]-S[0],A[1]-S[1]),E=Math.max(2,Math.round(P/.34));n.wall(S,A,g+c,g+a,{tint:_t.dark,thick:.05,line:!1,holes:Zt(E,.02,P-.02,P/E-.05,g+c+.03,g+a-.03)})}m===s.length-1&&n.slab(x,g+a,c,_t.concrete)}),n.room(i-.8,e-.8,i+.8,e+.8,5.53,5.85,{tint:_t.concrete,line:!1}),n.slab(Rr(i,e,.86),5.85,.06,_t.concrete);let u=(f,g,m)=>{let x=[1.55,1.6,3.62],R=[r+.1,1.75,3.69],M=(S,A,P,E)=>{let F=S+P*(A===R[2]?.34:.16);return[i+f*F+(g?m:0)+(g?E*.15:0),e+g*F+(f?m:0)+(f?E*.15:0),A]};for(let S=0;S<2;S++){let[A,P]=[[x[S],R[S]],[x[S+1],R[S+1]]],E=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([b,B])=>M(...A,b,B)),F=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([b,B])=>M(...P,b,B)),T=f+g>0!=!!g;n.faces([0,1,2,3].map(b=>{let B=[E[b],E[(b+1)%4],F[(b+1)%4],F[b]];return T?B:B.reverse()}),_t.concrete,.12+.25*S);let y=b=>[0,1,2].map(B=>b.reduce((U,G)=>U+G[B],0)/4);n.bar(y(E),y(F),.05,.05)}};for(let[f,g]of[[1,0],[-1,0],[0,1],[0,-1]])for(let m of[-1.5,-.5,.5,1.5])u(f,g,m);let d=Rr(i,e,3.87,.9);return d.forEach((f,g)=>{let m=d[(g+1)%8],_=Math.ceil(Math.hypot(m[0]-f[0],m[1]-f[1])/.4);for(let x=0;x<_;x++)n.ink.push([f[0]+(m[0]-f[0])*x/_,f[1]+(m[1]-f[1])*x/_,f[0]+(m[0]-f[0])*(x+.6)/_,f[1]+(m[1]-f[1])*(x+.6)/_,.012])}),n}function A1(i,e,t,n,r){let s=new Bi(4.2),a=3.66;s.wall([i+t,e],[i+t,e+n],0,a,{holes:Zt(3,.4,n-.4,1,2.5,3.2)}),s.wall([i+t,e+n],[i,e+n],0,a,{holes:Zt(4,.5,t-.5,1.6,2.5,3.2)}),s.wall([i,e+n],[i,e],0,a,{holes:[{s:n-1.6,w:1.5,z0:0,z1:1.8}]});for(let c=0;c<=5;c++){let u=i+.1+(t-.2)*c/5;for(let d of[e+.06,e+n-.12])s.bar([u,d,0],[u,d,a+.05],.1,.1)}return s.front=r,s}function Ho(i,e,t,n,r,s){let c=Zt(2,.15,n-.15,.42,.55,1.15).concat(Zt(2,.15,n-.15,.42,1.55,2.2),r>3?Zt(2,.15,n-.15,.42,2.55,3.05):[]);if(i.wall([e,t],[e,t+n],0,r,{tint:_t.brick,holes:s?[]:c}),i.wall([e,t+n],[e-3,t+n],0,r,{tint:_t.brick}),i.wall([e-3,t+n],[e-3,t],0,r,{tint:_t.brick,holes:c}),i.wall([e-3,t],[e,t],0,r,{tint:_t.brick}),s){let u=t+n/2,d=n*.36,f=g=>[e+.02+Math.cos(-Math.PI/2+g*Math.PI/5)*d*.75,u+Math.sin(-Math.PI/2+g*Math.PI/5)*d];for(let g=0;g<5;g++){let m=f(g),_=f(g+1),x=Math.hypot(m[0]-_[0],m[1]-_[1]);i.wall(m,_,0,r-.25,{tint:_t.brick,thick:.06,holes:[[.5,1.15],[1.5,2.2],...r>3?[[2.5,3]]:[]].map(([R,M])=>({s:x/2,w:x*.6,z0:R,z1:M}))})}i.slab([0,1,2,3,4,5].map(f),r-.25,.06,_t.stone)}i.put(new Yt(.18,n+.04,.12),new gt().makeTranslation(e+.05,t+n/2,r),_t.stone),i.faces([[[e,t,r],[e,t+n,r],[e-.35,t+n,r+.6],[e-.35,t,r+.6]],[[e-.35,t,r+.6],[e-.35,t+n,r+.6],[e-3+.35,t+n,r+.6],[e-3+.35,t,r+.6]],[[e-3,t+n,r],[e-3,t,r],[e-3+.35,t,r+.6],[e-3+.35,t+n,r+.6]],[[e-3,t,r],[e,t,r],[e-.35,t,r+.6],[e-3+.35,t,r+.6]],[[e,t+n,r],[e-3,t+n,r],[e-3+.35,t+n,r+.6],[e-.35,t+n,r+.6]]],_t.dark),i.put(new Yt(.3,.55,.7),new gt().makeTranslation(e-3/2,t+n,r+.75),_t.brick)}function R1(i,e){let t=new Bi(4.4);Ho(t,i,e-4.2,2,3.3,!0),Ho(t,i,e-2.2,2,3,!1),Ho(t,i,e+1.9,2,3.3,!0),Ho(t,i,e+3.9,2,3,!0),Ho(t,i,e+5.9,2,3.4,!1);let n=3;return t.wall([i,e+1.85],[i-n,e+1.85],0,2.44,{tint:_t.brick}),t.wall([i-n,e+1.85],[i-n,e-.15],0,2.44,{tint:_t.brick}),t.wall([i-n,e-.15],[i,e-.15],0,2.44,{tint:_t.brick}),t.slab([[i+.12,e-.2],[i+.12,e+1.9],[i-n,e+1.9],[i-n,e-.2]],2.44,.1,_t.stone),t}function C1(i,e){let t=new Bi(7.6),n=Zt(3,.2,1.8,.26,.5,1.3),r=[[.5,1.2],[1.6,2.3],[2.7,3.4],[3.8,4.4]].flatMap(([s,a])=>Zt(3,.15,1.35,.22,s+1.5,a+1.5));t.room(i-1,e-1,i+1,e+1,0,1.7,{tint:_t.stone,sides:[n,n,n,n]}),t.slab(Rr(i,e,1.08),1.7,.08,_t.white),t.room(i-.75,e-.75,i+.75,e+.75,1.78,6,{tint:_t.stone,line:!1,sides:[r,r,r,r]});for(let[s,a]of[[1,0],[-1,0],[0,1],[0,-1]])t.put(new An(.34,.34,.05,32),new gt().makeRotationZ(s?Math.PI/2:0).setPosition(i+s*.81,e+a*.81,6.25),_t.white);return t.room(i-.75,e-.75,i+.75,e+.75,6,6.55,{tint:_t.stone,line:!1}),t.slab(Rr(i,e,.86),6.55,.09,_t.white),t.hip(i,e,1.08,6.64,1.5,_t.copper),t}var Pp=4.6,_h=[{stop:0,kit:()=>w1(-60.5,-10)},{stop:0,kit:()=>E1(-53.4,-18.2),wait:.16},{stop:1,kit:()=>A1(53.7,14.5,9.6,6.2)},{stop:2,kit:()=>T1(-53.02-Pp,-38.4,Pp)},{stop:3,kit:()=>R1(72.98,19.4)},{stop:3,kit:()=>C1(69.6,28.6),wait:.1}],Ip=2.44,rr=[{stop:0,from:[-62.65-1.5,-9.95],to:[-62.65-1.5-3.7,-9.95],t:.09,h:Ip,tint:ir.stone},{stop:1,from:[57.45,14.5],to:[53.75,14.5],t:.09,h:3.66,tint:ir.white},{stop:2,from:[-53.02,-40.3],to:[-53.02,-36.5],t:.09,h:1.22,tint:ir.concrete},{stop:3,from:[72.98,19.3],to:[72.98,21.2],t:.09,h:Ip,tint:ir.brick}];for(let i of rr)i.sides=[i.stop<2?1:-1],i.doors=[],i.windows=[];var gc={gum:[[-61,-30.6],[-63.5,-31.8],[-65.4,-34.4],[-66.6,-37],[-65.8,-40.4],[-66.9,-43.2],[-63.4,-45.6],[-60,-46.2],[-56.6,-46.8],[-50,-31.5],[-48.6,-34.6],[-48.8,-42.6],[-57.6,-30.4],[-68.4,-35.6],[-64.2,-47.6],[-68,-40.2]],round:[[-66.5,-14],[-63,-14.6],[-59.6,-14.2],[-56.4,-14.6],[-67.5,-17.5],[-64,-19.5],[-60.2,-18.4],[-47.6,-14],[-46.6,-18],[-70.4,-8.6],[-71,-14.6],[66.6,17],[67.4,20],[70.8,12.6],[52,10.6],[57,9.8],[62.6,9.6],[48.4,17.6],[47.6,11],[68.6,24.4],[76.4,25.8],[76.2,13.6]],palm:[[-68.6,-12.8],[-65.4,-12.7],[-55,-12.8],[-51.4,-12.7],[-48.6,-8.6],[-72.4,-11.8]]},vh=[...[[-60.2,-11.9,.2],[-59.7,-12.3,.9],[-68.6,-12.1,.4],[60.6,12.4,.15],[61.2,12.1,.8],[-50.9,-41.2,.5],[-50.6,-35.2,.1],[75.2,22.4,.3],[75.1,16.6,1.1]].map(([i,e,t],n)=>({kind:"box",x:i,y:e,z:.17+n%2*.03,yaw:t,size:[.2+n%2*.05,.17+n%3*.03,.17+n%2*.03],mass:3})),...[[-62.6,-12.3],[58.4,12.1],[-50.8,-36.6],[75.3,20.4]].map(([i,e])=>({kind:"bucket",x:i,y:e,z:.15,yaw:0,size:[.13,.15],mass:2}))];var ki=1.22,ei=.0125,xh=.041,P1=.4064,_c=i=>{let e=i.to[0]-i.from[0],t=i.to[1]-i.from[1],n=Math.hypot(e,t),r=e/n,s=t/n;return{length:n,ux:r,uy:s,angle:Math.atan2(s,r),at:a=>[i.from[0]+r*a,i.from[1]+s*a]}};function I1(){let i=[];return rr.forEach((e,t)=>{let n=_c(e),r=(c,u,d,f,g)=>{let[m,_]=n.at(u);i.push({kind:c,wall:t,s:u,x:m,y:_,z:d,hs:f,hd:e.t/2,hz:g,angle:n.angle})},s=Math.max(1,Math.round(n.length/1.25));for(let c=0;c<s;c++)for(let[u,d]of[["track",.02],["top",e.h-.02]])r(u,n.length*(c+.5)/s,d,n.length/s/2,.02);let a=Math.round(n.length/P1);for(let c=0;c<=a;c++)r("stud",Math.min(n.length-xh/2,Math.max(xh/2,n.length*c/a)),e.h/2,xh/2,e.h/2-.004)}),i}function Lp(){let i=I1().map(a=>({...a,time:-1,wait:null})),e=[],t=[],n=rr.map((a,c)=>{let u=_c(a),d=Math.max(1,Math.round(u.length/ki)),f=u.length/d,g=a.sides[0],m=-u.uy*g,_=u.ux*g,x=a.t/2,R=Math.round(a.h/ki),M={id:c,stop:a.stop,wall:c,side:g,nx:m,ny:_,angle:u.angle,h:a.h,a:0,b:u.length,tint:a.tint,step:0,self:!1,done:!1,state:0,at:S=>{let[A,P]=u.at(S);return[A+m*x,P+_*x]}};return M.steps=["frame",...Array.from({length:R},(S,A)=>`board${A}`),"screw","tape","sand"],M.sections=Array.from({length:d},(S,A)=>{let P=A*f,E=P+f,[F,T]=M.at((P+E)/2),y={panel:M,a:P,b:E,x:F,y:T,screw:a.h+.1,tape:-.1,smooth:a.h+.1,dirty:!0};return y.boards=Array.from({length:R},(b,B)=>{let U={section:y,course:B,a:P,b:E,z0:B*ki,z1:(B+1)*ki,time:-1};return e.push(U),U}),y}),M}),r=(a,c,u)=>t.push({t:-a,length:c,tick:u}),s={pieces:i,parts:e,panels:n,frame(a,c,u){for(let d of i)d.wall===a.wall&&d.time<0&&d.wait===null&&(d.wait=Math.abs(d.s-c)*.17);u&&(u.time=9,u.wait=null)},work(a,c,u=0,d=1){let f=a.panel.h,g=(m,_,x,R)=>r(u,R*d,M=>{a[m]=_+(x-_)*M,a.dirty=!0});if(c.startsWith("board")){let m=a.boards[+c.slice(5)];m.time<0&&r(u,.45*d,_=>{m.time=Math.max(m.time,_)})}else c==="screw"?g("screw",f+.1,0,.35*f):c==="tape"?g("tape",-.1,f+.4,.33*f):c==="sand"&&g("smooth",f+.1,-.1,.33*f)},set(a,c){a.boards[c].time=1},next(a){a.step++,a.done=a.step>=a.steps.length},finish(a){if(a.self||a.done)return;a.self=!0;let c=(a.a+a.b)/2,u=0;for(let d=a.step;d<a.steps.length;d++){let f=a.steps[d];if(r(u,.01,()=>{a.step=d,f==="frame"&&s.frame(a,c)}),f==="frame")u+=1.3;else{for(let g of a.sections)s.work(g,f,u+Math.abs((g.a+g.b)/2-c)*.12,.8);u+=f.startsWith("board")?.4:.6}}r(u+.9,.01,()=>{a.step=a.steps.length,a.done=!0})},tick(a){for(let c=t.length-1;c>=0;c--){let u=t[c];u.t+=a,!(u.t<0)&&(u.tick(Math.min(1,u.t/u.length)),u.t>=u.length&&t.splice(c,1))}for(let c of i)c.wait!==null&&(c.wait-=a)<=0&&(c.wait=null,c.time=0);for(let c of n){let u=c.steps.length,d=c.done?1:c.step===0?i.some(f=>f.wall===c.wall&&f.time>=0)?.2:0:c.step>=u-1?.97:c.step>=u-2?.76:c.step>=u-3?.66:.24+.4*c.step/(u-3);c.state<d&&(c.state=Math.min(d,c.state+a*Math.max(.075,(d-c.state)*.9)))}}};return s}var vc=(i,e,t)=>Math.min(t,Math.max(e,i)),L1=i=>i*i*i*(i*(6*i-15)+10),D1=.85,F1=(i,e)=>i+Math.round((e-i)/(2*Math.PI))*2*Math.PI;function Dp(i,e){let{slots:t,fold:n}=jt,r=jt.lift.p[2],s=i.aim.p,a={az:Math.atan2(s[1],s[0]),r:Math.hypot(s[0],s[1]),z:s[2],yaw:0,pitch:Math.asin(vc(i.aim.z[2],-1,1)),lift:0},c={tool:"stud",load:null,grip:1,panel:null,at:0,busy:!1,look:null,course:0,tcp:[0,0,0]},u=null,d=null;function f(P){let E=[Math.cos(P.yaw),Math.sin(P.yaw),0],F=P.base?i.fromBase(P.base,E):{p:P.world,d:E},{p:T,d:y}=P.deck?{p:P.deck,d:E}:i.onDeck(F.p,F.d),b=F1(Math.atan2(T[1],T[0]),a.az);Math.abs(b)>4&&(b-=Math.sign(b)*2*Math.PI);let B=P.lift??(P.deck?0:vc(F.p[2]-r+.1,0,jt.lift.rise));return{az:b,r:Math.min(jt.far,Math.hypot(T[0],T[1])),z:T[2],yaw:b+Gc(Math.atan2(y[1],y[0])-b),pitch:P.pitch??0,lift:B}}function g(P){if(d){d.t+=P/d.time;let B=f(d.to()),U=L1(Math.min(1,d.t));for(let G in a)a[G]=d.from[G]+(B[G]-d.from[G])*U;if(a.r=Math.max(.25,a.r-(d.tuck??0)*Math.sin(Math.PI*Math.min(1,d.t))),d.t>=1){let{end:G}=d;d=null,G?.()}}else{let B={deck:[n.r,0,n.z],yaw:0,pitch:n.pitch,lift:0};if(Math.hypot(i.lead.vx,i.lead.vy)<.3&&c.look){let{p:X}=i.onDeck([...c.look,.1],[1,0,0]),V=Math.atan2(X[1],X[0]),$=n.r+.14,Y=n.z+.16;B={deck:[Math.cos(V)*$,Math.sin(V)*$,Y],yaw:V,pitch:vc(Math.atan2(X[2]-Y,Math.hypot(X[0],X[1])-$),-1.2,.3),lift:.12}}let G=f(B),O=1-Math.exp(-P*6);for(let X in a)a[X]+=(G[X]-a[X])*O}let{aim:E}=i,F=Math.cos(a.yaw),T=Math.sin(a.yaw),y=Math.cos(a.pitch),b=Math.sin(a.pitch);E.tip=jt.tips[c.tool],E.lift=a.lift,E.p=[Math.cos(a.az)*a.r,Math.sin(a.az)*a.r,a.z],E.z=[y*F,y*T,b],E.x=[-b*F,-b*T,y],c.tcp=i.point(i.ids.last,E.tip.p)}let m=(P,E,F)=>({time:P,to:E,...F}),_=P=>{c.load=P,i.carry(P)},x=(P,E=0,F=0)=>{let{p:T,yaw:y,pitch:b}=t[P],B=Math.cos(b);return()=>({base:[T[0]-Math.cos(y)*B*E,T[1]-Math.sin(y)*B*E,T[2]-Math.sin(b)*E+F],yaw:y,pitch:b})},R=P=>{c.tool=P};function*M(P,E){let F=P.sections[E],T=(F.a+F.b)/2,y=P.h,b=Math.atan2(-P.ny,-P.nx),B=(V,$,Y)=>()=>{let[W,te]=P.at(V);return{world:[W+P.nx*Y,te+P.ny*Y,$],yaw:b}},U=V=>P.sections.forEach(($,Y)=>{Y!==E&&e.work($,V,.12+Math.abs(Y-E)*.22)});if(P.step===0){let V=e.pieces.filter($=>$.wall===P.wall&&$.kind==="stud").reduce(($,Y)=>Math.abs(Y.s-T)<Math.abs($.s-T)?Y:$);R("stud"),c.grip=1,yield m(.4,x("stud",.2)),yield m(.16,x("stud"),{end:()=>{c.grip=0}}),yield m(.08,x("stud")),_("stud"),yield m(.2,x("stud",.22)),yield m(.62,B(V.s,y/2+.06,.24),{tuck:.06}),yield m(.24,B(V.s,y/2,-rr[P.wall].t/2)),_(null),c.grip=1,e.frame(P,V.s,V),yield m(.2,B(V.s,y/2,.24)),e.next(P)}for(let V=P.step-1;V<F.boards.length;V++){let $=(V+.5)*1.22;R("board"),yield m(V?.42:.5,x("board",.2),{tuck:.08}),yield m(.14,x("board")),c.course=V,c.section=F,_("board"),yield m(.2,x("board",.16,.2)),yield m(.62+V*.1,B(T,$+.03,.2),{tuck:.04}),yield m(.17,B(T,$,ei)),_(null),e.set(F,V),U(`board${V}`),e.next(P),yield m(.1,B(T,$,.14))}let G=y-.3,O=Math.min(.48,y/2),X={screw:["screw",G,O,.4,"screw",y+.1,0],tape:["finish",O,G,.36,"tape",-.1,y+.4],sand:["finish",G,O,.36,"smooth",y+.1,-.1]};for(let V of["screw","tape","sand"]){if(P.steps.indexOf(V)<P.step)continue;let[$,Y,W,te,ie,Z,he]=X[V];R($),yield m(.5,B(T,Y,.14)),yield m(.1,B(T,Y,ei)),U(V),c.press=()=>{let Me=vc((c.tcp[2]-Y)/(W-Y),0,1);F[ie]=Z+(he-Z)*Me,F.dirty=!0},yield m(te*Math.max(1,y-.6),B(T,W,ei)),c.press=null,F[ie]=he,F.dirty=!0,e.next(P),yield m(.12,B(T,W,.14))}}function*S(P){let E=i.point(i.firstProp+P),F=E[0]-i.state.x,T=E[1]-i.state.y,y=Math.hypot(F,T)||1,b=[F/y,T/y],B=Math.atan2(b[1],b[0]),U=(G,O)=>()=>({world:[E[0]+b[0]*G,E[1]+b[1]*G,O],yaw:B,pitch:-.75,lift:0});R("stud"),c.grip=0,yield m(.45,U(-.42,.5)),yield m(.2,U(-.3,.28)),yield m(.24,U(.35,.28)),yield m(.25,U(-.2,.55)),c.grip=1}let A=()=>{u=null,d=null,c.press=null,c.panel=null,c.busy=!1,c.load&&_(null)};return Object.assign(c,{stop:A,begin(P,E){A(),c.panel=P,c.at=E,c.busy=!0,u=M(P,E)},shove(P){A(),c.busy=!0,u=S(P)}}),i.before=P=>{if(u&&!d){let{value:E,done:F}=u.next();F?A():d={...E,t:0,from:{...a},time:E.time*D1}}g(P),c.press?.()},c}var Fp=(i,e,t)=>Math.min(t,Math.max(e,i)),N1=(i,e,t)=>{let n=Fp((t-i)/(e-i),0,1);return n*n*(3-2*n)},U1=[[25,-60],[32.5,-53],[33.3,-31],[34,-19],[34.6,-4],[36,1],[38,6],[42,20],[49.1,47]],O1=(i,e)=>{for(let t=1;t<i.length;t++)if(e<=i[t][0]||t===i.length-1){let[n,r]=i[t-1],[s,a]=i[t];return r+(a-r)*(e-n)/(s-n)}},Go=(i,e)=>{let t=1-N1(-116,-104,i);return[(i+96)*3.3,(e-38)*4.2*(1-t)+O1(U1,e)*t]},yh=[-124.7,48.4,-124.1,46.9,-124,45,-124.5,42.8,-124.2,41,-123.8,39.3,-122.6,37.9,-121.9,36.6,-120.7,35,-119.6,34.4,-118.7,34.05,-118.4,33.75,-117.9,33.55,-117.35,33.15,-117.3,32.85,-117.2,32.5,-114.7,32.7,-111.1,31.4,-108.2,31.5,-106.5,31.8,-104.6,29.7,-103.1,29,-102.3,29.8,-101.3,29.7,-99.5,27.5,-97.3,25.9,-97.4,27.4,-95.2,29,-93.8,29.7,-91.3,29.4,-89.4,29.2,-89.4,30.2,-88,30.4,-86,30.4,-84.2,30,-82.8,29,-82.7,27.8,-81.8,26.1,-81,25.2,-80.2,25.7,-80.1,27,-81.2,29.6,-81.2,31.5,-79.3,33.2,-77.9,33.9,-76.5,34.7,-75.5,35.3,-75.9,36.9,-75.1,38.3,-74.1,39.5,-73.6,40.5,-72.2,41,-71,41.3,-70,41.5,-69.8,42,-70.3,42.1,-70.8,41.95,-70.9,42.3,-71.05,42.5,-70.9,42.75,-70.4,43.2,-69.6,43.9,-67,44.8,-67.8,47.1,-69.2,47.4,-70.3,45.9,-71.5,45,-74.7,45,-76.4,44.1,-76.6,43.5,-79,43.3,-79,42.8,-81.5,41.8,-83.2,41.8,-82.5,43,-83.5,44,-83.4,45.2,-84.7,45.7,-86.1,44.8,-86.4,43.2,-87.1,41.8,-87.8,42.3,-87.7,43.8,-87.2,45.1,-85,46,-84.8,46.5,-87.5,46.6,-90.4,46.7,-92,46.8,-90,47.8,-93,48.6,-95.2,49,-104,49,-114,49,-122.7,49,-122.4,47.6,-123.1,48.1],Si=(()=>{let i=[];for(let n=0;n<yh.length;n+=2)i.push(Go(yh[n],yh[n+1]));let e=[],t=i.length;for(let n=0;n<t;n++){let[r,s,a,c]=[i[(n+t-1)%t],i[n],i[(n+1)%t],i[(n+2)%t]],u=Math.max(1,Math.round(Math.hypot(a[0]-s[0],a[1]-s[1])/1.6));for(let d=0;d<u;d++){let f=d/u,g=_=>.5*(2*s[_]+(a[_]-r[_])*f+(2*r[_]-5*s[_]+4*a[_]-c[_])*f*f+(3*s[_]-r[_]-3*a[_]+c[_])*f**3),m=Math.sin(e.length*12.9898)*43758.5453;e.push([g(0)*.4+(s[0]+(a[0]-s[0])*f)*.6+(m-Math.floor(m)-.5)*.35,g(1)*.4+(s[1]+(a[1]-s[1])*f)*.6])}}return e})(),B1=Si.reduce((i,[e,t],n)=>{let[r,s]=Si[(n+1)%Si.length];return i+e*s-r*t},0);function xc(i){let e=Si.length,t=Math.sign(B1),n=Math.max(1,Math.round(i));return Si.map(([r,s],a)=>{let[c,u]=Si[(a+e-n)%e],[d,f]=Si[(a+n)%e],g=Math.hypot(d-c,f-u)||1;return[r+(f-u)/g*i*t,s-(d-c)/g*i*t]})}var Ms=[[-71,-11],[-67,-11],[-61,-11],[-55,-11],[-49,-10.6],[-38,-4],[-18,9],[6,15],[32,15],[47,13.6],[54,13.5],[59,13.5],[64,13.3],[66.5,11],[65,7.5],[58,4.5],[40,1.5],[14,-6],[-14,-14],[-34,-23],[-46,-29],[-51,-33],[-52,-37],[-52,-40],[-51.5,-44],[-47,-47],[-38,-43.5],[-18,-35],[8,-24],[32,-23],[50,-15],[61,-4],[69,6],[73.2,12],[74,16],[74,20],[74,24]],qt=(()=>{let i=[],e=Ms.length;for(let r=0;r<e-1;r++){let[s,a,c,u]=[Ms[Math.max(0,r-1)],Ms[r],Ms[r+1],Ms[Math.min(e-1,r+2)]],d=Math.ceil(Math.hypot(c[0]-a[0],c[1]-a[1])/.25);for(let f=0;f<d;f++){let g=f/d,m=_=>.5*(2*a[_]+(c[_]-s[_])*g+(2*s[_]-5*a[_]+4*c[_]-u[_])*g*g+(3*a[_]-s[_]-3*c[_]+u[_])*g**3);i.push([m(0),m(1)])}}i.push(Ms[e-1]);let t=[0];for(let r=1;r<i.length;r++)t.push(t[r-1]+Math.hypot(i[r][0]-i[r-1][0],i[r][1]-i[r-1][1]));let n=t[t.length-1];return{at:i,far:t,length:n,point(r){r=Fp(r,0,n-.01);let s=0,a=t.length-1;for(;a-s>1;){let m=s+a>>1;t[m]<=r?s=m:a=m}let c=(r-t[s])/(t[a]-t[s]),u=i[s],d=i[a],f=i[Math.max(0,s-2)],g=i[Math.min(i.length-1,a+2)];return{x:u[0]+(d[0]-u[0])*c,y:u[1]+(d[1]-u[1])*c,heading:Math.atan2(g[1]-f[1],g[0]-f[0])}},near(r,s,a,c=1/0){let u=0,d=1/0;for(let f=0;f<i.length;f++){if(a!==void 0&&Math.abs(t[f]-a)>c)continue;let g=(i[f][0]-r)**2+(i[f][1]-s)**2;g<d&&(d=g,u=f)}return t[u]}}})(),ti=[{id:"ucla",at:[-64.35,-11],name:"LOS ANGELES",label:[-61,-29.5],eye:{turn:.42,tilt:.36,far:17.5,look:[-60.5,-9.6,1.7]}},{id:"boston",at:[55.6,13.5],name:"BOSTON",label:[61,28.5],eye:{turn:.45,tilt:.52,far:17.5,look:[58.6,16,1.4]}},{id:"la-jolla",at:[-52,-38.4],name:"LA JOLLA",label:[-58,-47.5],eye:{turn:-1.12,tilt:.3,far:19,look:[-56.6,-38.3,2.2]}},{id:"harbour",at:[74,19.4],eye:{turn:-.72,tilt:.36,far:18,look:[73,20.6,1.9]}}].map(i=>({...i,s:qt.near(...i.at)}));var Vo=(i,e,t)=>Math.min(t,Math.max(e,i));function Np(i,e,t){let{lead:n}=i,{ahead:r}=jt.stand,s=ti.map(({s:x,at:R},M)=>{let S=e.panels.find(E=>E.stop===M),A=qt.point(x).heading,P=S.sections[Math.floor(S.sections.length/2)];return{s:x+(P.x-R[0])*Math.cos(A)+(P.y-R[1])*Math.sin(A)-r,panel:S,i:Math.floor(S.sections.length/2)}}),a=s[0].s,c=0,u=a,d=null,f=0,g=()=>s.reduce((x,R,M)=>Math.abs(R.s-a)<Math.abs(s[x].s-a)?M:x,0),m={marks:s,get s(){return a},get speed(){return c},get stop(){return g()},get away(){return Math.abs(s[g()].s-a)},go(x){u=Vo(x,1,qt.length-1),d=null},push(x){let R=i.point(i.firstProp+x);u=qt.near(R[0],R[1],a,12),d=x},tick(x,R){let M=m.away,S;if(R)f+=x,d=null,u=Vo(a+c*.35,1,qt.length-1),S=R*Math.min(48,2.4+Math.max(0,M-7)*1.5)*Math.min(1,.4+f);else{f=0;let E=u-a,F=Math.abs(E),T=Vo(Math.abs(E)/1.6,34,120);S=Math.sign(E)*(F<.01?0:F<7?Math.min(6.5,Math.sqrt(5*F)):Math.min(T,6.5+(F-7)*1.7))}let A=Math.abs(S)>Math.abs(c)?3.2+Math.abs(c)*2.2:6+Math.abs(c)*3.4;c+=Vo(S-c,-A*x,A*x),!R&&Math.abs(u-a)<Math.abs(c)*x?(a=u,c=0):a=Vo(a+c*x,1,qt.length-1);let P=qt.point(a);if(Object.assign(n,{x:P.x,y:P.y,heading:P.heading,vx:Math.cos(P.heading)*c,vy:Math.sin(P.heading)*c}),s.forEach((E,F)=>{let T=Math.abs(E.s-a),{panel:y}=E;if(y.done||y.self)return;let b=!R&&Math.abs(u-E.s)<.6;b&&T<.05&&Math.abs(c)<.1?t.panel!==y&&d===null&&t.begin(y,E.i):(!b&&T<9||t.panel===y&&T>.35)&&(t.panel===y&&t.stop(),e.finish(y))}),t.panel&&t.panel!==s[g()].panel&&t.stop(),d!==null&&Math.abs(u-a)<.05&&!t.busy){let E=d;d=null,t.shove(E)}i.step(Math.min(x,1/24)),e.tick(x)}},_=qt.point(a);return i.place(_.x,_.y,_.heading),m}var Wo=new J;function Gn(i,e,t,n,r,s){let a=2*Math.PI*r/4,c=Math.max(s-2*r,0),u=Math.PI/4;Wo.copy(e),Wo[n]=0,Wo.normalize();let d=.5*a/(a+c),f=1-Wo.angleTo(i)/u;return Math.sign(Wo[t])===1?f*d:c/(a+c)+d+d*(1-f)}var zi=class i extends Yt{constructor(e=1,t=1,n=1,r=2,s=.1){let a=r*2+1;if(s=Math.min(e/2,t/2,n/2,s),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:r,radius:s},a===1)return;let c=this.toNonIndexed();this.index=null,this.attributes.position=c.attributes.position,this.attributes.normal=c.attributes.normal,this.attributes.uv=c.attributes.uv;let u=new J,d=new J,f=new J(e,t,n).divideScalar(2).subScalar(s),g=this.attributes.position.array,m=this.attributes.normal.array,_=this.attributes.uv.array,x=g.length/6,R=new J,M=.5/a;for(let S=0,A=0;S<g.length;S+=3,A+=2)switch(u.fromArray(g,S),d.copy(u),d.x-=Math.sign(d.x)*M,d.y-=Math.sign(d.y)*M,d.z-=Math.sign(d.z)*M,d.normalize(),g[S+0]=f.x*Math.sign(u.x)+d.x*s,g[S+1]=f.y*Math.sign(u.y)+d.y*s,g[S+2]=f.z*Math.sign(u.z)+d.z*s,m[S+0]=d.x,m[S+1]=d.y,m[S+2]=d.z,Math.floor(S/x)){case 0:R.set(1,0,0),_[A+0]=Gn(R,d,"z","y",s,n),_[A+1]=1-Gn(R,d,"y","z",s,t);break;case 1:R.set(-1,0,0),_[A+0]=1-Gn(R,d,"z","y",s,n),_[A+1]=1-Gn(R,d,"y","z",s,t);break;case 2:R.set(0,1,0),_[A+0]=1-Gn(R,d,"x","z",s,e),_[A+1]=Gn(R,d,"z","x",s,n);break;case 3:R.set(0,-1,0),_[A+0]=1-Gn(R,d,"x","z",s,e),_[A+1]=1-Gn(R,d,"z","x",s,n);break;case 4:R.set(0,0,1),_[A+0]=1-Gn(R,d,"x","y",s,e),_[A+1]=1-Gn(R,d,"y","x",s,t);break;case 5:R.set(0,0,-1),_[A+0]=Gn(R,d,"x","y",s,e),_[A+1]=1-Gn(R,d,"y","x",s,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var yc=class extends gr{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new Yt;e.deleteAttribute("uv");let t=new ln({side:gn}),n=new ln,r=new bo(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let s=new Bt(e,t);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);let a=new Fi(e,n,6),c=new yn;c.position.set(-10.906,2.009,1.846),c.rotation.set(0,-.195,0),c.scale.set(2.328,7.905,4.651),c.updateMatrix(),a.setMatrixAt(0,c.matrix),c.position.set(-5.607,-.754,-.758),c.rotation.set(0,.994,0),c.scale.set(1.97,1.534,3.955),c.updateMatrix(),a.setMatrixAt(1,c.matrix),c.position.set(6.167,.857,7.803),c.rotation.set(0,.561,0),c.scale.set(3.927,6.285,3.687),c.updateMatrix(),a.setMatrixAt(2,c.matrix),c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),c.updateMatrix(),a.setMatrixAt(3,c.matrix),c.position.set(2.291,-.756,-2.621),c.rotation.set(0,-.286,0),c.scale.set(1.546,1.552,1.496),c.updateMatrix(),a.setMatrixAt(4,c.matrix),c.position.set(-2.193,-.369,-5.547),c.rotation.set(0,.516,0),c.scale.set(3.875,3.487,2.986),c.updateMatrix(),a.setMatrixAt(5,c.matrix),this.add(a);let u=new Bt(e,Ss(50));u.position.set(-16.116,14.37,8.208),u.scale.set(.1,2.428,2.739),this.add(u);let d=new Bt(e,Ss(50));d.position.set(-16.109,18.021,-8.207),d.scale.set(.1,2.425,2.751),this.add(d);let f=new Bt(e,Ss(17));f.position.set(14.904,12.198,-1.832),f.scale.set(.15,4.265,6.331),this.add(f);let g=new Bt(e,Ss(43));g.position.set(-.462,8.89,14.52),g.scale.set(4.38,5.441,.088),this.add(g);let m=new Bt(e,Ss(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);let _=new Bt(e,Ss(100));_.position.set(0,20,0),_.scale.set(1,.1,1),this.add(_)}dispose(){super.dispose();let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Ss(i){return new vo({color:0,emissive:16777215,emissiveIntensity:i})}function Mh(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},a={},c=i[0].morphTargetsRelative,u=new $t;u.morphTargetsRelative=c;let d=0;for(let f=0;f<i.length;++f){let g=i[f],m=0,_=0;if(t!==(g.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let x in g.attributes){if(!n.has(x))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have compatible attributes; make sure "'+x+'" attribute exists among all geometries, or in none of them.'),null;s[x]===void 0&&(s[x]=[]),s[x].push(g.attributes[x]),m++}if(m!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of attributes."),null;if(c!==g.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let x in g.morphAttributes){if(!r.has(x))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+".  .morphAttributes must be consistent throughout all geometries."),null;if(g.morphAttributes[x].length!==i[0].morphAttributes[x].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have the same number of morph targets for the "'+x+'" morph attribute.'),null;a[x]===void 0&&(a[x]=[]),a[x].push(g.morphAttributes[x]),_++}if(_!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of morph attributes."),null;if(e){let x;if(t)x=g.index.count;else if(g.attributes.position!==void 0)x=g.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". The geometry must have either an index or a position attribute"),null;u.addGroup(d,x,f),d+=x}}if(t){let f=0,g=[];for(let m=0;m<i.length;++m){let _=i[m].index;for(let x=0;x<_.count;++x)g.push(_.getX(x)+f);f+=i[m].attributes.position.count}u.setIndex(g)}for(let f in s){let g=Up(s[f]);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" attribute."),null;u.setAttribute(f,g)}for(let f in a){let g=a[f][0].length;if(g!==0){u.morphAttributes=u.morphAttributes||{},u.morphAttributes[f]=[];for(let m=0;m<g;++m){let _=[];for(let R=0;R<a[f].length;++R)_.push(a[f][R][m]);let x=Up(_);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" morphAttribute."),null;u.morphAttributes[f].push(x)}}}return u}function Up(i){let e,t,n,r=-1,s=0;for(let d=0;d<i.length;++d){let f=i[d];if(e===void 0&&(e=f.array.constructor),e!==f.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=f.itemSize),t!==f.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=f.normalized),n!==f.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let g=f.isInterleavedBufferAttribute?Rn:f.gpuType;if(r===-1&&(r=g),r!==g)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=f.count*t}let a=new e(s),c=new bn(a,t,n),u=0;for(let d=0;d<i.length;++d){let f=i[d];if(f.isInterleavedBufferAttribute){let g=u/t;for(let m=0,_=f.count;m<_;m++)for(let x=0;x<t;x++){let R=f.getComponent(m,x);c.setComponent(m+g,x,R)}}else a.set(f.array,u);u+=f.count*t}return r!==void 0&&(c.gpuType=r),c}var k1=new Float64Array(1),EA=new Int32Array(k1.buffer);var z1={light:{paper:15724265,glow:16447731,sea:14016484,deep:14673383,shade:8358566,ink:2503242,grid:5994696,gridAlpha:.13,sun:16773078,sunPower:3,sky:14674175,ground:15260872,fill:1.15,env:.34,blue:2444282,card:15328472},dark:{paper:1318970,glow:1912402,sea:725794,deep:857380,shade:330260,ink:12176885,grid:8364789,gridAlpha:.12,sun:16769725,sunPower:2.7,sky:8363744,ground:1581107,fill:.75,env:.2,blue:8166399,card:2372698}},H1=i=>i<=0?0:i>=1?1:1-Math.exp(-6.5*i)*Math.cos(5.2*i)*(1-i)**.6,bs=new J(0,0,1),Sh=new gt().makeRotationX(Math.PI/2),G1=i=>()=>(i=i*16807%2147483647)/2147483647,Mc=1.5,Xo=class{constructor(){this.xy=[]}line(e,t,n,r,s=.018){let a=Math.hypot(n-e,r-t)||1,c=-(r-t)/a*s/2,u=(n-e)/a*s/2;this.xy.push(e+c,t+u,e-c,t-u,n-c,r-u,e+c,t+u,n-c,r-u,n+c,r+u)}path(e,t,n){for(let r=0;r+(n?0:1)<e.length;r++){let s=e[r],a=e[(r+1)%e.length];this.line(s[0],s[1],a[0],a[1],t)}}arc(e,t,n,r,s,a=.012){let c=Math.ceil(Math.abs(s-r)*12);for(let u=0;u<c;u++){let d=r+(s-r)*u/c,f=r+(s-r)*(u+1)/c;this.line(e+n*Math.cos(d),t+n*Math.sin(d),e+n*Math.cos(f),t+n*Math.sin(f),a)}}geometry(){let e=this.xy.length/2,t=new Float32Array(e*3);for(let n=0;n<e;n++)t[n*3]=this.xy[n*2],t[n*3+1]=this.xy[n*2+1];return new $t().setAttribute("position",new bn(t,3))}};function V1(i,e){let t=document.createElement("canvas"),n=t.getContext("2d"),r=96,s=128;t.width=2048,t.height=1024,n.font=`500 ${r}px "IBM Plex Mono", ui-monospace, monospace`,n.textBaseline="middle",n.fillStyle="#fff";let a=[],c=[],u=8,d=0;for(let[g,m,_,x,R=0]of i){let M=n.measureText(g).width+16;u+M>t.width&&(u=8,d+=s),n.fillText(g,u+8,d+s/2);let S=M/r*x/2,A=s/r*x/2,P=Math.cos(R),E=Math.sin(R),F=(T,y)=>{a.push(m+T*S*P-y*A*E,_+T*S*E+y*A*P,0),c.push((u+(T+1)/2*M)/t.width,1-(d+(1-y)/2*s)/t.height)};F(-1,-1),F(1,-1),F(1,1),F(-1,-1),F(1,1),F(-1,1),u+=M+8}let f=new no(t);return f.anisotropy=e,new Bt(new $t().setAttribute("position",new Mt(a,3)).setAttribute("uv",new Mt(c,2)),new Li({alphaMap:f,transparent:!0,depthWrite:!1,toneMapped:!1}))}function bh(i){let t=(n,r,s,a,c,u)=>new Yt(n,r,s).translate(a,c,u);return i==="stud"?Mh([t(.12,2,2,-1+.12/2,0,0),t(2,.05,2,0,-.975,0),t(2,.05,2,0,.975,0),t(.12,.2,2,1-.12/2,-.9,0),t(.12,.2,2,1-.12/2,.9,0)]):Mh([t(2,2,.12,0,0,-1+.12/2),t(2,.05,2,0,-.975,0),t(2,.05,2,0,.975,0)])}function wh(){let i=new ln({color:16777215,roughness:.4,metalness:.5});return i.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWeb;`).replace("#include <begin_vertex>",`#include <begin_vertex>
      vec3 size = vec3(1.0);
      #ifdef USE_INSTANCING
        size = vec3(length(instanceMatrix[0].xyz), length(instanceMatrix[1].xyz), length(instanceMatrix[2].xyz));
      #endif
      vWeb = vec3(position.y * size.y, (position.z + 1.0) * size.z, abs(normal.x) > 0.5 && size.z > size.x && abs(position.y) < 1.01 ? 1.0 : 0.0);`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWeb;`).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
      vec2 slot = vec2(vWeb.x, mod(vWeb.y, 0.61) - 0.305); slot.y -= clamp(slot.y, -0.032, 0.032);
      if (vWeb.z > 0.99 && length(slot) < 0.0185) discard;`)},i}function W1(){let i=new ln({color:16777215,roughness:.92});return i.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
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
          float course = floor(z / ${ki.toFixed(2)} + 0.5) * ${ki.toFixed(2)}, level = course > 0.1 && course < top - 0.1 ? abs(z - course) : 9.0;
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
        diffuseColor.rgb = tone;`)},i}var Bp=new bt,ws=new gt,Op=new En,Sc=new J,Es=new J;function X1(i){let e=[],t=(V,$,Y)=>{let W=new Fi(V,$,Y.length);return Y.forEach((te,ie)=>{W.setMatrixAt(ie,ws.compose(Sc.set(...te.p),Op.setFromAxisAngle(te.axis??bs,te.turn??0),Es.set(...te.s??[1,1,1]))),te.c&&W.setColorAt(ie,Bp.set(te.c))}),W.castShadow=W.receiveShadow=!0,W.computeBoundingSphere(),i.add(W),e.push(W),W},n=(V,$=.9,Y)=>new ln({color:V,roughness:$,...Y}),r=G1(7),s=[],a=[],c=[];for(let[V,$]of gc.gum){let Y=2.4+r()*1.5,W=(r()-.5)*.25;s.push({p:[V+W*.4,$,Y/2],s:[.05,.05,Y]});for(let te=0;te<6;te++){let ie=.45+te*.11;a.push({p:[V+W+(r()-.5)*.95,$+(r()-.5)*.95,Y*ie+.55],s:[.3+r()*.28,.3+r()*.28,.2+r()*.2],turn:r()*6,c:["#8fa28d","#9dae98","#7f9582"][te%3]})}}for(let[V,$]of gc.round){let Y=.55+r()*.3,W=.5+r()*.3;s.push({p:[V,$,Y/2],s:[.05,.05,Y]});for(let te=0;te<4;te++)a.push({p:[V+(r()-.5)*W,$+(r()-.5)*W,Y+W*(.5+r()*.6)],s:[W*(.6+r()*.3),W*(.6+r()*.3),W*.62],turn:r()*6,c:["#9db28f","#8ba482","#aabd99"][te%3]})}for(let[V,$]of gc.palm){let Y=2.6+r()*.9;s.push({p:[V,$,Y/2],s:[.04,.04,Y]});for(let W=0;W<9;W++)c.push({p:[V,$,Y],turn:W*.7+r(),s:[.75+r()*.2,1,1],c:W%2?"#86a07e":"#93ab88"})}t(new An(.75,1,1,7).applyMatrix4(Sh),n(13221288),s),t(new po(1,1),n(16777215,.95,{flatShading:!0}),a);let u=new $t().setAttribute("position",new Mt([0,0,0,.5,-.1,.16,.5,.1,.16,.5,.1,.16,.5,-.1,.16,1,0,-.22],3));u.computeVertexNormals(),t(u,n(16777215,.9,{side:cn}),c);let d=[],f=(V,$,Y)=>ti.every(W=>Math.hypot(V-W.at[0],$-W.at[1])>17)&&qt.at.every((W,te)=>te%6||Math.hypot(W[0]-V,W[1]-$)>Y),g=(V,$,Y,W)=>{for(let te=0;te<$;te++){let ie=r()*(V.length-1),Z=V[Math.floor(ie)],he=V[Math.floor(ie)+1],Me=ie%1,$e=Go(Z[0]+(he[0]-Z[0])*Me+(r()-.5)*Y,Z[1]+(he[1]-Z[1])*Me+(r()-.5)*Y*.5),ue=W*(.45+r()*.75),Ce=ue*(.75+r()*.4);f($e[0],$e[1],Ce+1)&&d.push({p:[$e[0],$e[1],0],s:[Ce,Ce*(.8+r()*.5),ue],turn:r()*6})}};g([[-114,48],[-110.5,44.5],[-107,40.5],[-106,37.5],[-106,34]],120,4.4,2.7),g([[-121.6,48],[-121.8,43.5],[-120,39],[-118.4,36.6]],60,1.4,2.3),g([[-83.5,35.5],[-80.5,37.6],[-78,40.3],[-74.5,43.6]],46,2,1.1);let m=new so(1,1,5,1,!0).toNonIndexed().applyMatrix4(Sh).translate(0,0,.5);m.computeVertexNormals();let _=t(m,n(15921128,.95),d),x=[],R=[],M=[];for(let V of[15.4,19.6,23.8]){x.push({p:[81.6,V,-.5],s:[4.4,.5,.06]});for(let $=0;$<5;$++)for(let Y of[-.22,.22])x.push({p:[79.8+$*.95,V+Y,-1.05],s:[.07,.07,1.1]})}for(let[V,$,Y,W]of[[81.4,16.9,.1,1],[82.6,21.3,.05,1.15],[85.6,18.6,1.2,1.3],[88.4,23.4,2.1,1.1],[-78.2,-36.5,.8,1.2],[-83.5,-42,1.9,1.4],[-80.4,-29.5,2.6,1]])R.push({p:[V,$,-Mc+.12],turn:Y,s:[W,W,W]}),M.push({p:[V,$,-Mc+.2],turn:Y,s:[W,W,W]});t(new Yt(1,1,1),n(13481103),x);let S=new yr(.62,18,8,0,2*Math.PI,Math.PI/2,Math.PI/2).applyMatrix4(Sh).scale(1,.34,.42).translate(0,0,.1);t(S,n(16447731,.6,{side:cn}),R);let A=new $t().setAttribute("position",new Mt([.04,0,.12,-.52,0,.16,.04,0,1.5,.1,0,.12,.1,0,1.25,.56,0,.14],3));A.computeVertexNormals(),t(A,n(16777215,.9,{side:cn}),M);let P=["#e8c14c","#6f8fd8","#e6e2d8","#d98a5b","#b9c4cf"],E=[],F=[],T=[];for(let V=0;V<8;V++)for(let $=0;$<4;$++)$!==1&&V!==4&&T.push([55+V*1.02,15.5+$*1.25]);let y=T.map(([V,$],Y)=>{let W=[E.length,F.length];for(let[te,ie]of[[-1,-1],[1,-1],[1,1],[-1,1]])E.push({p:[V+te*.36,$+ie*.36,.95],s:[.03,.03,1.7]});for(let te=0;te<5;te++)E.push({p:[V,$,.36+te*.34],s:[.76,.76,.02]});for(let te=0;te<4;te++)for(let[ie,Z]of[[-1,-1],[1,-1],[1,1],[-1,1]])r()>.2&&F.push({p:[V+ie*.18,$+Z*.18,.36+te*.34+.12],s:[.3,.3,.16+r()*.06],c:P[Math.floor(r()*5)]});return{x:V,y:$,shelf:[W[0],E.length],bin:[W[1],F.length]}}),b=t(new Yt(1,1,1),n(10465476,.5,{metalness:.3}),E),B=t(new Yt(1,1,1),n(16777215,.8),F),U=t(new zi(.52,.44,.17,4,.06),n(2444282,.45),Array.from({length:6},()=>({p:[0,0,.12]})));U.frustumCulled=b.frustumCulled=B.frustumCulled=!1;let G=[b,B,U],O=[...E.map(V=>V.p),...F.map(V=>V.p)],X=V=>{let[$,Y,W,te]=[55,62.14,16.75,19.9],ie=Y-$,Z=te-W,he=(V%(2*(ie+Z))+2*(ie+Z))%(2*(ie+Z));return he<ie?[$+he,W,0]:he<ie+Z?[Y,W+he-ie,Math.PI/2]:he<2*ie+Z?[Y-(he-ie-Z),te,0]:[$,te-(he-2*ie-Z),Math.PI/2]};return{paper:_,tick(V,$){let Y=$>.55?Math.min(1,($-.55)*4):0;for(let W of G)W.visible=Y>0;if(!(!Y||!G[2].visible)){for(let W=0;W<6;W++){let[te,ie,Z]=X(V*.55+W*3.4);U.setMatrixAt(W,ws.compose(Sc.set(te,W%2?16.75:ie,.12),Op.setFromAxisAngle(bs,Z),Es.set(Y,Y,Y)))}U.instanceMatrix.needsUpdate=!0}},full:O}}async function kp(i,e,t,n){let r=new dc({canvas:i,antialias:!0,powerPreference:"high-performance"});r.shadowMap.enabled=!0,r.shadowMap.type=Mr,r.toneMapping=Ao;let s=new gr,a=new xn(30,1,.5,700);a.up.copy(bs);let c=new vs(r);s.environment=c.fromScene(new yc,.05).texture,s.environmentRotation.x=Math.PI/2,c.dispose();let u=new Eo,d=new yo;u.castShadow=!0,u.shadow.mapSize.set(2048,2048),u.shadow.radius=2.6,u.shadow.bias=-5e-4,u.shadow.normalBias=.03,d.position.copy(bs),s.add(u,u.target,d);let f=Object.fromEntries(["paper","glow","sea","deep","shade","grid"].map(re=>[re,{value:new bt}]));Object.assign(f,{gridAlpha:{value:0},middle:{value:new Re},wide:{value:1}});let g=(re,le)=>{let ge=new _o({toneMapped:!1});return ge.transparent=!1,ge.customProgramCacheKey=()=>`sheet${re}${le}`,ge.onBeforeCompile=z=>{Object.assign(z.uniforms,f),z.vertexShader=z.vertexShader.replace("void main() {",`varying vec2 vAt;
void main() {`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
vAt = (modelMatrix * vec4(position, 1.0)).xy;`),z.fragmentShader=z.fragmentShader.replace("void main() {",`uniform vec3 paper, glow, sea, deep, shade, grid; uniform float gridAlpha, wide; uniform vec2 middle; varying vec2 vAt;
        float rule(float every, float w) { vec2 p = vAt / every, d = fwidth(p), a = abs(fract(p - 0.5) - 0.5); vec2 l = 1.0 - smoothstep(vec2(w), vec2(w) + 1.0, a / d); return max(l.x, l.y) * clamp(0.3 / max(d.x, d.y), 0.0, 1.0); }
        void main() {`).replace("gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );",`
          float far = length(vAt - middle) / wide;
          vec3 c = ${re==="sea"?"mix(sea, deep, smoothstep(3.0, 30.0, far))":`mix(glow, paper, smoothstep(3.0, 26.0, far)) * ${le.toFixed(2)}`};
          ${re==="land"?"c = mix(c, grid, gridAlpha * max(max(rule(0.25, 0.0) * 0.4, rule(1.0, 0.1)), rule(10.0, 0.4) * 1.3));":""}
          c = mix(c, shade, 0.6 * (1.0 - getShadowMask()));
          gl_FragColor = vec4(c, 1.0);`)},ge},m=re=>new Jn(re.map(le=>new Re(...le))),_=(re,le,ge)=>{let z=new Bt(re,le);return z.position.z=ge,z.receiveShadow=!0,s.add(z),z},x=new ln({roughness:.95,side:cn}),R=(re,le,ge,z)=>{_(new xr(m(re)),g("land",ge),le);let Ue=[],Fe=re.length;for(let be=0;be<Fe;be++){let[ut,rt]=re[be],[at,k]=re[(be+1)%Fe];Ue.push(ut,rt,le,ut,rt,le-z,at,k,le-z,ut,rt,le,at,k,le-z,at,k,le)}let nt=new Bt(new $t().setAttribute("position",new Mt(Ue,3)),x);nt.geometry.computeVertexNormals(),nt.castShadow=nt.receiveShadow=!0,s.add(nt)};R(Si,0,1,.5),R(xc(.55),-.5,.965,.5),R(xc(1.25),-1,.93,.5),_(new vr(1600,1600),g("sea",1),-Mc);let M=new Xo,S=new Xo,A=new Xo,P=_h.map(re=>re.kit());M.path(Si,.07,!0);for(let re of[-.72,.72]){let le=qt.at.map((ge,z)=>{let Ue=qt.at[Math.min(qt.at.length-1,z+1)],Fe=qt.at[Math.max(0,z-1)],nt=Math.hypot(Ue[0]-Fe[0],Ue[1]-Fe[1])||1;return[ge[0]-(Ue[1]-Fe[1])/nt*re,ge[1]+(Ue[0]-Fe[0])/nt*re]});for(let ge=0;ge+1<le.length;ge++)M.line(...le[ge],...le[ge+1],.05)}qt.at.forEach((re,le)=>{le%5<3&&le+1<qt.at.length&&M.line(...re,...qt.at[le+1],.04)});for(let re of P)for(let le of re.ink)M.line(...le.slice(0,4),le[4]??.022);for(let re of rr){let le=_c(re);for(let ge of[-re.t/2,re.t/2]){let[z,Ue]=[le.at(0),le.at(le.length)];M.line(z[0]-le.uy*ge,z[1]+le.ux*ge,Ue[0]-le.uy*ge,Ue[1]+le.ux*ge,.028)}}for(let re of ti)M.arc(re.at[0],re.at[1],.34,0,2*Math.PI,.03),M.line(re.at[0]-.5,re.at[1],re.at[0]+.5,re.at[1],.014),M.line(re.at[0],re.at[1]-.5,re.at[0],re.at[1]+.5,.014);for(let[re,le,ge,z]of[[-71.5,-17.4,-46.5,-17.4],[-71.5,-12.9,-46.5,-12.9]])M.line(re,le,ge,z,.02);for(let re of[-68,-60.5,-53.4])M.line(re,-12.9,re,-17.4,.014);M.line(-68,-12.9,-53.4,-17.4,.014),M.line(-68,-17.4,-53.4,-12.9,.014),[2.2,3.6,5.6,8.4].forEach((re,le)=>{let ge=xc(re);for(let z=0;z+1<ge.length;z++)if((z*7+le*5)%13>2+le*2){let[Ue,Fe]=[ge[z],ge[z+1]];Math.hypot(Ue[0]-Fe[0],Ue[1]-Fe[1])<5&&A.line(...Ue,...Fe,.05+.02*le)}});let E=[[-93.3,46],[-92.6,44.4],[-91.2,43],[-90.4,41.5],[-91.2,40],[-90.2,38.7],[-89.2,37],[-90,35],[-91.1,33.2],[-91.5,31.3],[-90,29.7]].map(re=>Go(...re)),F=[[-111.5,46.5],[-104,47.9],[-100.6,46],[-98,42.8],[-95.8,41],[-94.6,39.1],[-90.3,38.8]].map(re=>Go(...re)),T=re=>new as(re.map(([le,ge])=>new J(le,ge,0))).getPoints(re.length*8).map(le=>[le.x,le.y]);for(let re of[E,F])for(let le of[0])A.path(T(re),.16);let y=(re,le,ge)=>{let z=new Bt(re.geometry(),new Li({transparent:!0,depthWrite:!1,toneMapped:!1,opacity:ge}));return z.position.z=le,s.add(z),z},b=y(M,.004,.88),B=y(A,.003,.35),U=B.clone();U.position.z=-Mc+.01,s.add(U);let G=V1([...ti.filter(re=>re.name).map(re=>[re.name,...re.label,2.1]),["ROYCE HALL",-60.5,-5.3,.42],["POWELL LIBRARY",-53.4,-22,.42],["GEISEL LIBRARY",-57.6,-44,.42],["PACIFIC",-80.5,-14,1.5,Math.PI/2],["ATLANTIC",88.5,-6,1.5,Math.PI/2.6]],r.capabilities.getMaxAnisotropy());G.position.z=.006,s.add(G);let O=new Bt(new $t,new Li({toneMapped:!1,transparent:!0,depthWrite:!1}));O.position.z=.005,O.frustumCulled=!1,s.add(O);{let re=[];for(let le=0;le+1<qt.at.length;le++){let ge=qt.at[le],z=qt.at[le+1],Ue=Math.hypot(z[0]-ge[0],z[1]-ge[1])||1,Fe=-(z[1]-ge[1])/Ue,nt=(z[0]-ge[0])/Ue;for(let[be,ut]of[[ge,1],[ge,-1],[z,-1],[ge,1],[z,-1],[z,1]])re.push(be[0]+Fe*ut*.5,be[1]+nt*ut*.5,ut)}O.geometry.setAttribute("position",new Mt(re,3)),O.material.onBeforeCompile=le=>{le.uniforms.wide=f.wide,le.vertexShader=le.vertexShader.replace("#include <common>",`#include <common>
uniform float wide;`).replace("#include <begin_vertex>","vec3 transformed = vec3(position.xy, 0.0);")}}let X=P.map(()=>({value:0})),V=P.map((re,le)=>{let ge=Cp(re,X[le]);return s.add(ge),ge}),$=X1(s),{pieces:Y,parts:W}=t,te=wh(),ie={stud:[],track:[],top:[]},Z=new bt,he=new bt(12831441);Y.forEach(re=>{re.slot=ie[re.kind].push(re)-1,re.drawn=-1,re.turn=new En().setFromAxisAngle(bs,re.angle),re.kind==="top"&&re.turn.multiply(new En().setFromAxisAngle(new J(1,0,0),Math.PI))});let Me=Object.fromEntries(Object.entries(ie).map(([re,le])=>{let ge=new Fi(bh(re),te,le.length);return ge.castShadow=ge.receiveShadow=!0,ge.frustumCulled=!1,s.add(ge),[re,ge]})),$e=re=>{let le=re.time<0?0:H1(re.time/1.3),ge=Me[re.kind];ws.compose(Sc.set(re.x,re.y,Math.max(re.z*le,.001)),re.turn,le?Es.set(re.hs,re.hd,Math.max(re.hz*le,5e-4)):Es.set(0,0,0)),ge.setMatrixAt(re.slot,ws),ge.setColorAt(re.slot,Bp.copy(Z).lerp(he,Math.min(1,le*1.4))),ge.instanceMatrix.needsUpdate=!0,ge.instanceColor.needsUpdate=!0},ue=new Yt(2,2,2),Ce=[],Ye=[],Ze=[],Le=new Float32Array(W.length*3),je=new Fi(ue,W1(),W.length);je.castShadow=je.receiveShadow=!0,je.frustumCulled=!1,s.add(je),W.forEach(re=>{let{panel:le,a:ge,b:z}=re.section;Ce.push(re.a,re.b,re.z0,re.z1),Ye.push(ge,z,le.h,le.side),Ze.push(...le.tint),re.turn=new En().setFromAxisAngle(bs,le.angle),re.drawn=-2});let Pt=new Di(Le,3),Se=(re,le)=>new Di(new Float32Array(re),le);ue.setAttribute("rect",Se(Ce,4)),ue.setAttribute("span",Se(Ye,4)),ue.setAttribute("paint",Se(Ze,3)),ue.setAttribute("front",Pt);let Oe=(re,le)=>{let{panel:ge}=re.section,z=re.time<0?0:1-(1-Math.min(1,re.time))**3,[Ue,Fe]=ge.at((re.a+re.b)/2),nt=(re.z1-re.z0)/2*z;ws.compose(Sc.set(Ue+ge.nx*ei/2,Fe+ge.ny*ei/2,re.z0+nt),re.turn,z?Es.set((re.b-re.a)/2,ei/2,nt):Es.set(0,0,0)),je.setMatrixAt(le,ws),je.instanceMatrix.needsUpdate=!0},yt=new ln({color:13081187,roughness:.9}),ye=new ln({color:15260088,roughness:.6}),De=new ln({color:2444282,roughness:.42,side:cn}),Ne=n.map((re,le)=>{let ge=new Fn,z=(Ue,Fe)=>{let nt=new Bt(Ue,Fe);return nt.castShadow=nt.receiveShadow=!0,nt.userData.prop=le,ge.add(nt),nt};if(re.kind==="bucket"){let[Ue,Fe]=re.size;z(new mo([[0,-Fe],[Ue*.86,-Fe],[Ue,Fe],[Ue*.93,Fe],[Ue*.8,-Fe+.02],[0,-Fe+.02]].map(nt=>new Re(...nt)),40),De).rotation.x=Math.PI/2}else{let[Ue,Fe,nt]=re.size;z(new zi(Ue*2,Fe*2,nt*2,2,.008),yt),z(new Yt(Ue*2+.002,.05,nt*2+.002),ye).castShadow=!1}return s.add(ge),ge}),qe=new Bt(new go(.8,1,48),new Li({transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1}));qe.renderOrder=5,s.add(qe);let Be=new To,xt=new Re,tt={scene:s,renderer:r,ratio:Math.min(devicePixelRatio,2),eye:{turn:0,tilt:1,far:200,x:0,y:0,z:0,dx:0,dy:0},accents:[De],dress(re){let le=z1[re];for(let ge of["paper","glow","sea","deep","shade","grid"])f[ge].value.set(le[ge]);f.gridAlpha.value=le.gridAlpha,s.background=new bt(le.deep),x.color.set(le.card);for(let ge of[b,G])ge.material.color.set(le.ink);B.material.color.set(le.blue),O.material.color.set(le.blue),qe.material.color.set(le.blue),Z.set(le.ink);for(let ge of tt.accents)ge.color.set(le.blue);$.paper.material.color.set(le.card),u.color.set(le.sun),u.intensity=le.sunPower,d.color.set(le.sky),d.groundColor.set(le.ground),d.intensity=le.fill,s.environmentIntensity=le.env,Y.forEach($e),W.forEach(Oe)},size(){let re=i.clientWidth,le=i.clientHeight,ge=re<le*.9;r.setPixelRatio(tt.ratio),r.setSize(re,le,!1),a.aspect=re/le,a.fov=ge?46:30,a.setViewOffset(re,le,ge?0:-re*.15,ge?le*.13:-le*.02,re,le)},grow(re,le,ge){for(let Ue of Y){Ue.time>=0&&Ue.time<1.3&&(Ue.time+=re);let Fe=Ue.time<0?-1:Math.min(Ue.time,1.3);Fe!==Ue.drawn&&(Ue.drawn=Fe,$e(Ue))}let z=!1;W.forEach((Ue,Fe)=>{Ue.time!==Ue.drawn&&(Ue.drawn=Ue.time,Oe(Ue,Fe)),Ue.section.dirty&&(Le.set([Ue.section.screw,Ue.section.tape,Ue.section.smooth],Fe*3),z=!0)});for(let{section:Ue}of W)Ue.dirty=!1;z&&(Pt.needsUpdate=!0),_h.forEach((Ue,Fe)=>{let nt=ge[Ue.stop];X[Fe].value=Ue.wait?Math.max(0,Math.min(1,(nt-Ue.wait)/(1-Ue.wait))):nt,V[Fe].steel&&(V[Fe].steel.visible=X[Fe].value>0&&X[Fe].value<1)}),$.tick(le,ge[1])},things(re){let le=re.data.xpos,ge=re.data.xquat;Ne.forEach((z,Ue)=>{let Fe=re.firstProp+Ue;z.position.set(le[Fe*3],le[Fe*3+1],le[Fe*3+2]),z.quaternion.set(ge[Fe*4+1],ge[Fe*4+2],ge[Fe*4+3],ge[Fe*4])})},shoot(re,le,ge){let{eye:z}=tt,Ue=z.turn+z.dx,Fe=gs.clamp(z.tilt+z.dy,.1,1.55),nt=Math.cos(Fe)*z.far,be=Math.max(1,z.far/22);a.position.set(z.x-Math.sin(Ue)*nt,z.y-Math.cos(Ue)*nt,z.z+Math.sin(Fe)*z.far),a.near=Math.max(.4,z.far*.04),a.far=z.far*6+260,a.lookAt(z.x,z.y,z.z),a.updateProjectionMatrix(),a.updateMatrixWorld(),f.middle.value.set(z.x,z.y),f.wide.value=be;let ut=Math.min(110,13*Math.max(1,z.far/24)),rt=u.shadow.camera;Math.abs(rt.right-ut)>ut*.02&&(Object.assign(rt,{left:-ut,right:ut,top:ut,bottom:-ut,near:1,far:60+ut*4}),rt.updateProjectionMatrix(),u.shadow.normalBias=.03*ut/13);let at=ut*2/2048*8,k=Math.round(z.x/at)*at,L=Math.round(z.y/at)*at,oe=18+ut*1.6;u.target.position.set(k,L,0),u.position.set(k-.54*oe,L-.47*oe,.7*oe),O.geometry.setDrawRange(0,Math.max(0,qt.at.length*ge/qt.length|0)*6),O.material.opacity=gs.clamp((z.far-24)/50,.1,.95);let Ae=z.far*.011;qe.scale.setScalar(Ae*(1+.15*Math.sin(performance.now()/260))),qe.position.set(re,le,.3),qe.material.opacity=gs.clamp((z.far-40)/30,0,1),qe.visible=qe.material.opacity>0},pick(re,le){let ge=i.getBoundingClientRect();xt.set((re-ge.left)/ge.width*2-1,1-(le-ge.top)/ge.height*2),Be.setFromCamera(xt,a);let z=Be.intersectObjects(Ne,!0)[0];if(z)return{prop:z.object.userData.prop};let Ue=Be.ray.origin,Fe=Be.ray.direction,nt=-Ue.z/Fe.z;return nt>0?{place:[Ue.x+Fe.x*nt,Ue.y+Fe.y*nt]}:{}},draw(){r.render(s,a)}};return tt.dress(e),tt.size(),tt}async function zp(i){let e=(b,B,U=0)=>new ln({color:b,roughness:B,metalness:U}),t=e(15987180,.5),n=e(2369583,.6,.1),r=e(2444282,.45),s=wh(),a=e(13814715,.92),{body:c,lift:u,chain:d,tips:f}=jt;s.color.set(12831441);let g=()=>{let b=new Fn;return i.add(b),b},m=(b,B,U,G=0,O=0,X=0)=>{let V=new Bt(B,U);return V.position.set(G,O,X),V.castShadow=V.receiveShadow=!0,b.add(V),V},_=(b,B,U,G)=>{let O=new J(...B),X=O.length(),V=m(b,new ss(U,X,8,28),G);return V.position.copy(O).multiplyScalar(.5),V.quaternion.setFromUnitVectors(new J(0,1,0),O.normalize()),V},x=g(),R=g(),[M,S]=c.half,A=u.p[2];m(x,new zi(M*2,S*2,c.high-c.low,8,.14),t,0,0,(c.high+c.low)/2),m(x,new zi(M*2-.08,S*2-.08,.12,4,.05),n,0,0,c.low+.01),m(x,new zi(.02,S*1.3,.035,3,.009),r,M,0,.56);let P=[.17,.15,.13].map(b=>m(x,new An(b,b,1,40).rotateX(Math.PI/2),t,u.p[0],u.p[1],0));m(R,new ss(.125,.1,8,32).rotateX(Math.PI/2),t);let E=d.map((b,B)=>{let U=g(),G=d[B+1]?.p??f.stud.p;return Math.hypot(...G)>.08&&_(U,B===d.length-1?G.map(O=>O*.75):G,.085-B*.007,B===d.length-1?n:t),U}),F=E[E.length-1],T=m(F,bh("stud"),s),y=m(F,new Yt(ei,1,1),a);return T.position.set(...f.stud.p),T.quaternion.setFromAxisAngle(new J(0,0,1),Math.PI/2),T.scale.set(.0205,.045,1.2),{accents:[r],pose(b,B){let U=b.data.xpos,G=b.data.xquat,O=($,Y)=>{$.position.set(U[Y*3],U[Y*3+1],U[Y*3+2]),$.quaternion.set(G[Y*4+1],G[Y*4+2],G[Y*4+3],G[Y*4])};O(x,b.ids.base),O(R,b.ids.deck),E.forEach(($,Y)=>O($,b.ids.first+Y));let X=A+b.state.lift,V=c.high-.1;if(P.forEach(($,Y)=>{let W=V+(X-V)*(Y+1)/P.length,te=c.low+.2;$.scale.z=W-te,$.position.z=(W+te)/2}),T.visible=B.load==="stud",y.visible=B.load==="board",y.visible){let $=B.section;y.scale.set(1,$.b-$.a-.004,ki-.004),y.position.set(f.board.p[0]+ei/2,0,0)}}}}var bc=(i,e,t)=>Math.min(t,Math.max(e,i)),Hp=i=>(i=bc(i,0,1),i*i*(3-2*i)),$1=i=>Math.atan2(Math.sin(i),Math.cos(i)),Gp=new Set(["KeyW","ArrowUp"]),Vp=new Set(["KeyS","ArrowDown"]),Wp=new Set(["KeyD","ArrowRight"]),q1=new Set(["KeyA","ArrowLeft"]);async function ZA(i,e){let t=i.querySelector("canvas"),n=[...i.querySelectorAll(".chapter[data-stop]:not(.opening)")],r=Z=>new URL(Z,e).href,s=()=>document.documentElement.dataset.theme==="dark"?"dark":"light",a=Lp();await document.fonts.load('500 20px "IBM Plex Mono"').catch(()=>{});let[c,u]=await Promise.all([fetch(r("mujoco.wasm.gz")).then(Z=>new Response(Z.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()).then(Z=>dd({wasmBinary:Z})),kp(t,s(),a,vh)]),d=await zp(u.scene),f=vd(c,vh),g=Dp(f,a),m=Np(f,a,g),{eye:_}=u;u.accents.push(...d.accents),u.dress(s());let x=new Set,R=0,M=!1,S=!0,A=!1,P=0,E=0,F=0,T=0,y=0,b=0,B=()=>n.map(Z=>{let he=Z.getBoundingClientRect();return he.top+he.height/2-innerHeight/2});function U(){let Z=B(),he=m.marks;if(Z[0]>=0)return he[0].s;for(let Me=0;Me+1<Z.length;Me++)if(Z[Me+1]>0)return he[Me].s+(he[Me+1].s-he[Me].s)*Hp((-Z[Me]/(Z[Me+1]-Z[Me])-.3)/.4);return he[he.length-1].s}function G(){let Z=B(),he=m.marks,Me=m.s,$e=Math.max(0,he.findLastIndex(Ye=>Ye.s<=Me+.5));if($e>=he.length-1)return Z[he.length-1];let ue=bc((Me-he[$e].s)/(he[$e+1].s-he[$e].s),0,1),Ce=.5-Math.sin(Math.asin(1-2*ue)/3);return Z[$e]+(Z[$e+1]-Z[$e])*(ue<.003?bc(-Z[$e]/(Z[$e+1]-Z[$e]),-.3,.3):.3+Ce*.4)}let O=()=>{M||m.go(U())};addEventListener("scroll",O,{passive:!0});function X(){let Z=R,he=0;for(let Me of x)Gp.has(Me)?Z++:Vp.has(Me)?Z--:he+=Wp.has(Me)?1:-1;if(he){let Me=qt.point(m.s).heading,$e=_.turn+_.dx,ue=Math.cos(Me)*Math.cos($e)-Math.sin(Me)*Math.sin($e);Z+=he*(Math.abs(ue)>.25?Math.sign(ue):1)}return Math.sign(Z)}function V(Z,he){let Me=qt.point(m.s),$e=ti[m.stop].eye,ue=m.away,Ce=Hp((ue-3)/24),Ye=t.clientWidth<t.clientHeight*.9?1.3:1,Ze=Math.exp(Math.log($e.far)*(1-Ce)+Math.log(30+Math.min(190,ue*2.5))*Ce)*Ye,Le=$e.tilt*(1-Ce)+(.72+Math.min(.4,ue/160))*Ce,je=$e.turn*(1-Ce),[Pt,Se,Oe]=[$e.look[0]*(1-Ce)+Me.x*Ce,$e.look[1]*(1-Ce)+Me.y*Ce,$e.look[2]*(1-Ce)],yt=he?1:1-Math.exp(-Z*Math.min(3,.7+F*.35));_.far*=Math.exp(Math.log(Ze/_.far)*yt),_.tilt+=(Le-_.tilt)*yt,_.turn+=$1(je-_.turn)*yt,_.x+=(Pt-_.x)*yt,_.y+=(Se-_.y)*yt,_.z+=(Oe-_.z)*yt,Math.abs(m.speed)>3&&(_.dx*=1-yt,_.dy*=1-yt),u.shoot(f.state.x,f.state.y,m.s)}function $(Z){F+=Z;let he=X();he&&(M=!0),m.tick(Z,he),M&&(scrollBy({top:G(),behavior:"instant"}),!he&&Math.abs(m.speed)<.05&&(M=!1)),u.grow(Z,F,ti.map((Me,$e)=>a.panels.find(ue=>ue.stop===$e).state)),u.things(f),d.pose(f,g,Z),V(Z),i.dataset.stop=m.away<12?ti[m.stop].id:"road"}function Y(Z){P=requestAnimationFrame(Y);let he=Math.min((Z-E)/1e3,.1),Me=performance.now();E=Z,$(he),u.draw(),b+=performance.now()-Me,T++,y+=he,T===90&&(i.dataset.fps=(T/y).toFixed(1),i.dataset.ms=(b/T).toFixed(2),y/T>1/50&&u.ratio>1&&(u.ratio=Math.max(1,u.ratio-.25),u.size()),T=y=b=0)}let W=()=>{let Z=S&&!document.hidden&&!A;Z&&!P&&(E=performance.now(),P=requestAnimationFrame(Y)),!Z&&P&&(cancelAnimationFrame(P),P=0,x.clear())};new IntersectionObserver(([Z])=>{S=Z.isIntersecting,W()}).observe(t),document.addEventListener("visibilitychange",W),new ResizeObserver(()=>{u.size(),P||u.draw()}).observe(t),new MutationObserver(()=>{u.dress(s()),P||u.draw()}).observe(document.documentElement,{attributeFilter:["data-theme"]}),addEventListener("keydown",Z=>{![Gp,Vp,q1,Wp].some(he=>he.has(Z.code))||Z.metaKey||Z.ctrlKey||Z.altKey||!S||A||Z.target.closest?.("input, textarea, select, [contenteditable]")||Z.code.startsWith("Arrow")&&document.activeElement!==t||(x.add(Z.code),Z.preventDefault())}),addEventListener("keyup",Z=>x.delete(Z.code)),addEventListener("blur",()=>x.clear());let te=null;t.addEventListener("pointerdown",Z=>{te={x:Z.clientX,y:Z.clientY,dx:_.dx,dy:_.dy,moved:!1}}),addEventListener("pointermove",Z=>{if(Z.pointerType==="touch")return;if(!te){g.look=Z.target===t?u.pick(Z.clientX,Z.clientY).place??g.look:null;return}let he=Z.clientX-te.x,Me=Z.clientY-te.y;Math.hypot(he,Me)>6&&(te.moved=!0),te.moved&&(_.dx=te.dx+he*.005,_.dy=bc(te.dy+Me*.004,-.4,.9))}),addEventListener("pointercancel",()=>{te=null}),addEventListener("pointerup",Z=>{let he=te;if(te=null,!he||he.moved||A||Math.hypot(Z.clientX-he.x,Z.clientY-he.y)>10)return;let Me=u.pick(Z.clientX,Z.clientY);Me.prop!==void 0&&m.away<12?m.push(Me.prop):Me.place&&(M=!0,m.go(qt.near(...Me.place)))});for(let Z of i.querySelectorAll("[data-drive]")){let he=Number(Z.dataset.drive);Z.addEventListener("pointerdown",Me=>{Z.setPointerCapture(Me.pointerId),R=he});for(let Me of["pointerup","pointercancel"])Z.addEventListener(Me,()=>{R=0})}Object.assign(_,{turn:0,tilt:1.2,far:235,x:-8,y:-4,z:0});let ie=U();return Math.abs(ie-m.s)>1&&m.go(ie),$(1/60),u.draw(),i.classList.add("live"),W(),{sim:f,drywall:a,work:g,view:u,pilot:m,stops:ti,pause(){return A=!A,W(),A},play(Z){for(let he=0;he<Z;he+=1/60)$(1/60);u.draw()}}}export{ZA as start};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
