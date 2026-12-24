var Hv=(async function(i={}){var e,t=i,n=typeof window=="object",r=typeof WorkerGlobalScope<"u",s=typeof process=="object"&&process.versions?.node&&process.type!="renderer",c=!n&&!s&&!r;if(s){let{createRequire:a}=await import("module");var l=a(import.meta.url)}var u=[],h="./this.program",f=(a,o)=>{throw o},m=import.meta.url,g="";function _(a){return t.locateFile?t.locateFile(a,g):g+a}var y,E;if(s){if(!(typeof process=="object"&&process.versions?.node&&process.type!="renderer"))throw new Error("not compiled for this environment (did you build to HTML and try to run it not on the web, or set ENVIRONMENT to something - like node - and run it someplace else - like on the web?)");var b=process.versions.node,v=b.split(".").slice(0,3);if(v=v[0]*1e4+v[1]*100+v[2].split("-")[0]*1,v<16e4)throw new Error("This emscripten-generated code requires node v16.0.0 (detected v"+b+")");var M=l("fs");m.startsWith("file:")&&(g=l("path").dirname(l("url").fileURLToPath(m))+"/"),E=o=>{o=G(o)?new URL(o):o;var d=M.readFileSync(o);return T(Buffer.isBuffer(d)),d},y=async(o,d=!0)=>{o=G(o)?new URL(o):o;var p=M.readFileSync(o,d?void 0:"utf8");return T(d?Buffer.isBuffer(p):typeof p=="string"),p},process.argv.length>1&&(h=process.argv[1].replace(/\\/g,"/")),u=process.argv.slice(2),f=(o,d)=>{throw process.exitCode=o,d}}else if(c){if(typeof process=="object"&&process.versions?.node&&process.type!="renderer"||typeof window=="object"||typeof WorkerGlobalScope<"u")throw new Error("not compiled for this environment (did you build to HTML and try to run it not on the web, or set ENVIRONMENT to something - like node - and run it someplace else - like on the web?)")}else if(n||r){try{g=new URL(".",m).href}catch{}if(!(typeof window=="object"||typeof WorkerGlobalScope<"u"))throw new Error("not compiled for this environment (did you build to HTML and try to run it not on the web, or set ENVIRONMENT to something - like node - and run it someplace else - like on the web?)");r&&(E=a=>{var o=new XMLHttpRequest;return o.open("GET",a,!1),o.responseType="arraybuffer",o.send(null),new Uint8Array(o.response)}),y=async a=>{if(G(a))return new Promise((d,p)=>{var x=new XMLHttpRequest;x.open("GET",a,!0),x.responseType="arraybuffer",x.onload=()=>{if(x.status==200||x.status==0&&x.response){d(x.response);return}p(x.status)},x.onerror=p,x.send(null)});var o=await fetch(a,{credentials:"same-origin"});if(o.ok)return o.arrayBuffer();throw new Error(o.status+" : "+o.url)}}else throw new Error("environment detection error");var R=console.log.bind(console),A=console.error.bind(console);T(!c,"shell environment detected but not enabled at build time.  Add `shell` to `-sENVIRONMENT` to enable.");var L;typeof WebAssembly!="object"&&A("no native wasm support detected");var P=!1,S;function T(a,o){a||Pe("Assertion failed"+(o?": "+o:""))}var G=a=>a.startsWith("file://");function B(){var a=Gl();T((a&3)==0),a==0&&(a+=4),ce[a>>2]=34821223,ce[a+4>>2]=2310721022,ce[0]=1668509029}function q(){if(!P){var a=Gl();a==0&&(a+=4);var o=ce[a>>2],d=ce[a+4>>2];(o!=34821223||d!=2310721022)&&Pe(`Stack overflow! Stack cookie has been overwritten at ${ye(a)}, expected hex dwords 0x89BACDFE and 0x2135467, but received ${ye(d)} ${ye(o)}`),ce[0]!=1668509029&&Pe("Runtime error: The application has corrupted its heap memory area (address zero)!")}}class U extends Error{}class z extends U{}class V extends U{constructor(o){super(o),this.excPtr=o;let d=Cd(o);this.name=d[0],this.message=d[1]}}var H=!0;(()=>{var a=new Int16Array(1),o=new Int8Array(a.buffer);if(a[0]=25459,o[0]!==115||o[1]!==99)throw"Runtime error: expected the system to be little-endian! (Run with -sSUPPORT_BIG_ENDIAN to bypass)"})();function K(a){Object.getOwnPropertyDescriptor(t,a)||Object.defineProperty(t,a,{configurable:!0,set(){Pe(`Attempt to set \`Module.${a}\` after it has already been processed.  This can happen, for example, when code is injected via '--post-js' rather than '--pre-js'`)}})}function X(a){return()=>T(!1,`call to '${a}' via reference taken before Wasm module initialization`)}function ie(a){Object.getOwnPropertyDescriptor(t,a)&&Pe(`\`Module.${a}\` was supplied but \`${a}\` not included in INCOMING_MODULE_JS_API`)}function ne(a){return a==="FS_createPath"||a==="FS_createDataFile"||a==="FS_createPreloadedFile"||a==="FS_unlink"||a==="addRunDependency"||a==="FS_createLazyFile"||a==="FS_createDevice"||a==="removeRunDependency"}function ue(a,o){typeof globalThis<"u"&&!Object.getOwnPropertyDescriptor(globalThis,a)&&Object.defineProperty(globalThis,a,{configurable:!0,get(){o()}})}function we(a,o){ue(a,()=>{Ue(`\`${a}\` is not longer defined by emscripten. ${o}`)})}we("buffer","Please use HEAP8.buffer or wasmMemory.buffer"),we("asm","Please use wasmExports instead");function Le(a){ue(a,()=>{var o=`\`${a}\` is a library symbol and not included by default; add it to your library.js __deps or to DEFAULT_LIBRARY_FUNCS_TO_INCLUDE on the command line`,d=a;d.startsWith("_")||(d="$"+a),o+=` (e.g. -sDEFAULT_LIBRARY_FUNCS_TO_INCLUDE='${d}')`,ne(a)&&(o+=". Alternatively, forcing filesystem support (-sFORCE_FILESYSTEM) can export this for you"),Ue(o)}),Ye(a)}function Ye(a){Object.getOwnPropertyDescriptor(t,a)||Object.defineProperty(t,a,{configurable:!0,get(){var o=`'${a}' was not exported. add it to EXPORTED_RUNTIME_METHODS (see the Emscripten FAQ)`;ne(a)&&(o+=". Alternatively, forcing filesystem support (-sFORCE_FILESYSTEM) can export this for you"),Pe(o)}})}var he,Ee,Ge,He,Ce,de,oe,j,ce,pe,Ie,Oe,qe,ct=!1;function mt(){var a=Ge.buffer;He=new Int8Array(a),de=new Int16Array(a),Ce=new Uint8Array(a),oe=new Uint16Array(a),j=new Int32Array(a),ce=new Uint32Array(a),pe=new Float32Array(a),Ie=new Float64Array(a),Oe=new BigInt64Array(a),qe=new BigUint64Array(a)}T(typeof Int32Array<"u"&&typeof Float64Array<"u"&&Int32Array.prototype.subarray!=null&&Int32Array.prototype.set!=null,"JS engine does not provide full typed array support");function Et(){if(t.preRun)for(typeof t.preRun=="function"&&(t.preRun=[t.preRun]);t.preRun.length;)W(t.preRun.shift());K("preRun"),ge(je)}function lt(){T(!ct),ct=!0,q(),!t.noFSInit&&!C.initialized&&C.init(),le.init(),xr.__wasm_call_ctors(),C.ignorePermissions=!1}function Bt(){if(q(),t.postRun)for(typeof t.postRun=="function"&&(t.postRun=[t.postRun]);t.postRun.length;)Ne(t.postRun.shift());K("postRun"),ge(_e)}var zt=0,Yt=null,J={},tn=null;function Gt(a){zt++,t.monitorRunDependencies?.(zt),a?(T(!J[a]),J[a]=1,tn===null&&typeof setInterval<"u"&&(tn=setInterval(()=>{if(P){clearInterval(tn),tn=null;return}var o=!1;for(var d in J)o||(o=!0,A("still waiting on run dependencies:")),A(`dependency: ${d}`);o&&A("(end of list)")},1e4))):A("warning: run dependency added without ID")}function kt(a){if(zt--,t.monitorRunDependencies?.(zt),a?(T(J[a]),delete J[a]):A("warning: run dependency removed without ID"),zt==0&&(tn!==null&&(clearInterval(tn),tn=null),Yt)){var o=Yt;Yt=null,o()}}function Pe(a){t.onAbort?.(a),a="Aborted("+a+")",A(a),P=!0;var o=new WebAssembly.RuntimeError(a);throw Ee?.(o),o}function Pt(a,o){return(...d)=>{T(ct,`native function \`${a}\` called before runtime initialization`);var p=xr[a];return T(p,`exported native function \`${a}\` not found`),T(d.length<=o,`native function \`${a}\` called with ${d.length} args but expects ${o}`),p(...d)}}var nt;function dt(){return t.locateFile?_("mujoco.wasm"):new URL("mujoco.wasm",import.meta.url).href}function O(a){if(a==nt&&L)return new Uint8Array(L);if(E)return E(a);throw"both async and sync fetching of the wasm failed"}async function F(a){if(!L)try{var o=await y(a);return new Uint8Array(o)}catch{}return O(a)}async function ae(a,o){try{var d=await F(a),p=await WebAssembly.instantiate(d,o);return p}catch(x){A(`failed to asynchronously prepare wasm: ${x}`),G(nt)&&A(`warning: Loading from a file URI (${nt}) is not supported in most browsers. See https://emscripten.org/docs/getting_started/FAQ.html#how-do-i-run-a-local-webserver-for-testing-why-does-my-program-stall-in-downloading-or-preparing`),Pe(x)}}async function Te(a,o,d){if(!a&&typeof WebAssembly.instantiateStreaming=="function"&&!G(o)&&!s)try{var p=fetch(o,{credentials:"same-origin"}),x=await WebAssembly.instantiateStreaming(p,d);return x}catch(w){A(`wasm streaming compile failed: ${w}`),A("falling back to ArrayBuffer instantiation")}return ae(o,d)}function xe(){return{env:Gd,wasi_snapshot_preview1:Gd}}async function De(){function a(I,D){return xr=I.exports,Ge=xr.memory,T(Ge,"memory not found in wasm exports"),mt(),yo=xr.__indirect_function_table,T(yo,"table not found in wasm exports"),q0(xr),kt("wasm-instantiate"),xr}Gt("wasm-instantiate");var o=t;function d(I){return T(t===o,"the Module object should not be replaced during async compilation - perhaps the order of HTML elements is wrong?"),o=null,a(I.instance)}var p=xe();if(t.instantiateWasm)return new Promise((I,D)=>{try{t.instantiateWasm(p,(k,Z)=>{I(a(k,Z))})}catch(k){A(`Module.instantiateWasm callback failed with error: ${k}`),D(k)}});nt??=dt();var x=await Te(L,nt,p),w=d(x);return w}class ke{name="ExitStatus";constructor(o){this.message=`Program terminated with exit(${o})`,this.status=o}}var ge=a=>{for(;a.length>0;)a.shift()(t)},_e=[],Ne=a=>_e.push(a),je=[],W=a=>je.push(a),me=!0,ye=a=>(T(typeof a=="number"),a>>>=0,"0x"+a.toString(16).padStart(8,"0")),Q=a=>Nd(a),te=()=>Od(),Ue=a=>{Ue.shown||={},Ue.shown[a]||(Ue.shown[a]=1,s&&(a="warning: "+a),A(a))},rt=typeof TextDecoder<"u"?new TextDecoder:void 0,Se=(a,o=0,d=NaN)=>{for(var p=o+d,x=o;a[x]&&!(x>=p);)++x;if(x-o>16&&a.buffer&&rt)return rt.decode(a.subarray(o,x));for(var w="";o<x;){var I=a[o++];if(!(I&128)){w+=String.fromCharCode(I);continue}var D=a[o++]&63;if((I&224)==192){w+=String.fromCharCode((I&31)<<6|D);continue}var k=a[o++]&63;if((I&240)==224?I=(I&15)<<12|D<<6|k:((I&248)!=240&&Ue("Invalid UTF-8 leading byte "+ye(I)+" encountered when deserializing a UTF-8 string in wasm memory to a JS string!"),I=(I&7)<<18|D<<12|k<<6|a[o++]&63),I<65536)w+=String.fromCharCode(I);else{var Z=I-65536;w+=String.fromCharCode(55296|Z>>10,56320|Z&1023)}}return w},at=(a,o)=>(T(typeof a=="number",`UTF8ToString expects a number (got ${typeof a})`),a?Se(Ce,a,o):""),Ze=(a,o,d,p)=>Pe(`Assertion failed: ${at(a)}, at: `+[o?at(o):"unknown filename",d,p?at(p):"unknown function"]),Fe=[],pt=0,Zt=a=>{var o=new jr(a);return o.get_caught()||(o.set_caught(!0),pt--),o.set_rethrown(!1),Fe.push(o),Ao(a),zd(a)},kn=()=>{if(!Fe.length)return 0;var a=Fe[Fe.length-1];return Ao(a.excPtr),a.excPtr},qn=0,js=()=>{Ae(0,0),T(Fe.length>0);var a=Fe.pop();Hl(a.excPtr),qn=0};class jr{constructor(o){this.excPtr=o,this.ptr=o-24}set_type(o){ce[this.ptr+4>>2]=o}get_type(){return ce[this.ptr+4>>2]}set_destructor(o){ce[this.ptr+8>>2]=o}get_destructor(){return ce[this.ptr+8>>2]}set_caught(o){o=o?1:0,He[this.ptr+12]=o}get_caught(){return He[this.ptr+12]!=0}set_rethrown(o){o=o?1:0,He[this.ptr+13]=o}get_rethrown(){return He[this.ptr+13]!=0}init(o,d){this.set_adjusted_ptr(0),this.set_type(o),this.set_destructor(d)}set_adjusted_ptr(o){ce[this.ptr+16>>2]=o}get_adjusted_ptr(){return ce[this.ptr+16>>2]}}var mr=a=>Dd(a),Kr=a=>{var o=qn?.excPtr;if(!o)return mr(0),0;var d=new jr(o);d.set_adjusted_ptr(o);var p=d.get_type();if(!p)return mr(0),o;for(var x of a){if(x===0||x===p)break;var w=d.ptr+16;if(Bd(x,p,w))return mr(x),o}return mr(p),o},Di=()=>Kr([]),Ks=a=>Kr([a]),co=(a,o)=>Kr([a,o]),$s=()=>{var a=Fe.pop();a||Pe("no exception to throw");var o=a.excPtr;throw a.get_rethrown()||(Fe.push(a),a.set_rethrown(!0),a.set_caught(!1),pt++),qn=new V(o),qn},$r=a=>{if(a){var o=new jr(a);Fe.push(o),o.set_rethrown(!0),$s()}},lo=(a,o,d)=>{var p=new jr(a);throw p.init(o,d),qn=new V(a),pt++,qn},uo=()=>pt,gr=a=>{throw qn||(qn=new V(a)),qn},Nt={isAbs:a=>a.charAt(0)==="/",splitPath:a=>{var o=/^(\/?|)([\s\S]*?)((?:\.{1,2}|[^\/]+?|)(\.[^.\/]*|))(?:[\/]*)$/;return o.exec(a).slice(1)},normalizeArray:(a,o)=>{for(var d=0,p=a.length-1;p>=0;p--){var x=a[p];x==="."?a.splice(p,1):x===".."?(a.splice(p,1),d++):d&&(a.splice(p,1),d--)}if(o)for(;d;d--)a.unshift("..");return a},normalize:a=>{var o=Nt.isAbs(a),d=a.slice(-1)==="/";return a=Nt.normalizeArray(a.split("/").filter(p=>!!p),!o).join("/"),!a&&!o&&(a="."),a&&d&&(a+="/"),(o?"/":"")+a},dirname:a=>{var o=Nt.splitPath(a),d=o[0],p=o[1];return!d&&!p?".":(p&&(p=p.slice(0,-1)),d+p)},basename:a=>a&&a.match(/([^\/]+|\/)\/*$/)[1],join:(...a)=>Nt.normalize(a.join("/")),join2:(a,o)=>Nt.normalize(a+"/"+o)},ho=()=>{if(s){var a=l("crypto");return o=>a.randomFillSync(o)}return o=>crypto.getRandomValues(o)},Ys=a=>{(Ys=ho())(a)},er={resolve:(...a)=>{for(var o="",d=!1,p=a.length-1;p>=-1&&!d;p--){var x=p>=0?a[p]:C.cwd();if(typeof x!="string")throw new TypeError("Arguments to path.resolve must be strings");if(!x)return"";o=x+"/"+o,d=Nt.isAbs(x)}return o=Nt.normalizeArray(o.split("/").filter(w=>!!w),!d).join("/"),(d?"/":"")+o||"."},relative:(a,o)=>{a=er.resolve(a).slice(1),o=er.resolve(o).slice(1);function d(Z){for(var re=0;re<Z.length&&Z[re]==="";re++);for(var fe=Z.length-1;fe>=0&&Z[fe]==="";fe--);return re>fe?[]:Z.slice(re,fe-re+1)}for(var p=d(a.split("/")),x=d(o.split("/")),w=Math.min(p.length,x.length),I=w,D=0;D<w;D++)if(p[D]!==x[D]){I=D;break}for(var k=[],D=I;D<p.length;D++)k.push("..");return k=k.concat(x.slice(I)),k.join("/")}},Js=[],tr=a=>{for(var o=0,d=0;d<a.length;++d){var p=a.charCodeAt(d);p<=127?o++:p<=2047?o+=2:p>=55296&&p<=57343?(o+=4,++d):o+=3}return o},Zs=(a,o,d,p)=>{if(T(typeof a=="string",`stringToUTF8Array expects a string (got ${typeof a})`),!(p>0))return 0;for(var x=d,w=d+p-1,I=0;I<a.length;++I){var D=a.codePointAt(I);if(D<=127){if(d>=w)break;o[d++]=D}else if(D<=2047){if(d+1>=w)break;o[d++]=192|D>>6,o[d++]=128|D&63}else if(D<=65535){if(d+2>=w)break;o[d++]=224|D>>12,o[d++]=128|D>>6&63,o[d++]=128|D&63}else{if(d+3>=w)break;D>1114111&&Ue("Invalid Unicode code point "+ye(D)+" encountered when serializing a JS string to a UTF-8 string in wasm memory! (Valid unicode code points should be in range 0-0x10FFFF)."),o[d++]=240|D>>18,o[d++]=128|D>>12&63,o[d++]=128|D>>6&63,o[d++]=128|D&63,I++}}return o[d]=0,d-x},N=(a,o,d)=>{var p=d>0?d:tr(a)+1,x=new Array(p),w=Zs(a,x,0,x.length);return o&&(x.length=w),x},$=()=>{if(!Js.length){var a=null;if(s){var o=256,d=Buffer.alloc(o),p=0,x=process.stdin.fd;try{p=M.readSync(x,d,0,o)}catch(w){if(w.toString().includes("EOF"))p=0;else throw w}p>0&&(a=d.slice(0,p).toString("utf-8"))}else typeof window<"u"&&typeof window.prompt=="function"&&(a=window.prompt("Input: "),a!==null&&(a+=`
`));if(!a)return null;Js=N(a,!0)}return Js.shift()},le={ttys:[],init(){},shutdown(){},register(a,o){le.ttys[a]={input:[],output:[],ops:o},C.registerDevice(a,le.stream_ops)},stream_ops:{open(a){var o=le.ttys[a.node.rdev];if(!o)throw new C.ErrnoError(43);a.tty=o,a.seekable=!1},close(a){a.tty.ops.fsync(a.tty)},fsync(a){a.tty.ops.fsync(a.tty)},read(a,o,d,p,x){if(!a.tty||!a.tty.ops.get_char)throw new C.ErrnoError(60);for(var w=0,I=0;I<p;I++){var D;try{D=a.tty.ops.get_char(a.tty)}catch{throw new C.ErrnoError(29)}if(D===void 0&&w===0)throw new C.ErrnoError(6);if(D==null)break;w++,o[d+I]=D}return w&&(a.node.atime=Date.now()),w},write(a,o,d,p,x){if(!a.tty||!a.tty.ops.put_char)throw new C.ErrnoError(60);try{for(var w=0;w<p;w++)a.tty.ops.put_char(a.tty,o[d+w])}catch{throw new C.ErrnoError(29)}return p&&(a.node.mtime=a.node.ctime=Date.now()),w}},default_tty_ops:{get_char(a){return $()},put_char(a,o){o===null||o===10?(R(Se(a.output)),a.output=[]):o!=0&&a.output.push(o)},fsync(a){a.output?.length>0&&(R(Se(a.output)),a.output=[])},ioctl_tcgets(a){return{c_iflag:25856,c_oflag:5,c_cflag:191,c_lflag:35387,c_cc:[3,28,127,21,4,0,1,0,17,19,26,0,18,15,23,22,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]}},ioctl_tcsets(a,o,d){return 0},ioctl_tiocgwinsz(a){return[24,80]}},default_tty1_ops:{put_char(a,o){o===null||o===10?(A(Se(a.output)),a.output=[]):o!=0&&a.output.push(o)},fsync(a){a.output?.length>0&&(A(Se(a.output)),a.output=[])}}},se=a=>{Pe("internal error: mmapAlloc called but `emscripten_builtin_memalign` native symbol not exported")},Y={ops_table:null,mount(a){return Y.createNode(null,"/",16895,0)},createNode(a,o,d,p){if(C.isBlkdev(d)||C.isFIFO(d))throw new C.ErrnoError(63);Y.ops_table||={dir:{node:{getattr:Y.node_ops.getattr,setattr:Y.node_ops.setattr,lookup:Y.node_ops.lookup,mknod:Y.node_ops.mknod,rename:Y.node_ops.rename,unlink:Y.node_ops.unlink,rmdir:Y.node_ops.rmdir,readdir:Y.node_ops.readdir,symlink:Y.node_ops.symlink},stream:{llseek:Y.stream_ops.llseek}},file:{node:{getattr:Y.node_ops.getattr,setattr:Y.node_ops.setattr},stream:{llseek:Y.stream_ops.llseek,read:Y.stream_ops.read,write:Y.stream_ops.write,mmap:Y.stream_ops.mmap,msync:Y.stream_ops.msync}},link:{node:{getattr:Y.node_ops.getattr,setattr:Y.node_ops.setattr,readlink:Y.node_ops.readlink},stream:{}},chrdev:{node:{getattr:Y.node_ops.getattr,setattr:Y.node_ops.setattr},stream:C.chrdev_stream_ops}};var x=C.createNode(a,o,d,p);return C.isDir(x.mode)?(x.node_ops=Y.ops_table.dir.node,x.stream_ops=Y.ops_table.dir.stream,x.contents={}):C.isFile(x.mode)?(x.node_ops=Y.ops_table.file.node,x.stream_ops=Y.ops_table.file.stream,x.usedBytes=0,x.contents=null):C.isLink(x.mode)?(x.node_ops=Y.ops_table.link.node,x.stream_ops=Y.ops_table.link.stream):C.isChrdev(x.mode)&&(x.node_ops=Y.ops_table.chrdev.node,x.stream_ops=Y.ops_table.chrdev.stream),x.atime=x.mtime=x.ctime=Date.now(),a&&(a.contents[o]=x,a.atime=a.mtime=a.ctime=x.atime),x},getFileDataAsTypedArray(a){return a.contents?a.contents.subarray?a.contents.subarray(0,a.usedBytes):new Uint8Array(a.contents):new Uint8Array(0)},expandFileStorage(a,o){var d=a.contents?a.contents.length:0;if(!(d>=o)){var p=1024*1024;o=Math.max(o,d*(d<p?2:1.125)>>>0),d!=0&&(o=Math.max(o,256));var x=a.contents;a.contents=new Uint8Array(o),a.usedBytes>0&&a.contents.set(x.subarray(0,a.usedBytes),0)}},resizeFileStorage(a,o){if(a.usedBytes!=o)if(o==0)a.contents=null,a.usedBytes=0;else{var d=a.contents;a.contents=new Uint8Array(o),d&&a.contents.set(d.subarray(0,Math.min(o,a.usedBytes))),a.usedBytes=o}},node_ops:{getattr(a){var o={};return o.dev=C.isChrdev(a.mode)?a.id:1,o.ino=a.id,o.mode=a.mode,o.nlink=1,o.uid=0,o.gid=0,o.rdev=a.rdev,C.isDir(a.mode)?o.size=4096:C.isFile(a.mode)?o.size=a.usedBytes:C.isLink(a.mode)?o.size=a.link.length:o.size=0,o.atime=new Date(a.atime),o.mtime=new Date(a.mtime),o.ctime=new Date(a.ctime),o.blksize=4096,o.blocks=Math.ceil(o.size/o.blksize),o},setattr(a,o){for(let d of["mode","atime","mtime","ctime"])o[d]!=null&&(a[d]=o[d]);o.size!==void 0&&Y.resizeFileStorage(a,o.size)},lookup(a,o){throw new C.ErrnoError(44)},mknod(a,o,d,p){return Y.createNode(a,o,d,p)},rename(a,o,d){var p;try{p=C.lookupNode(o,d)}catch{}if(p){if(C.isDir(a.mode))for(var x in p.contents)throw new C.ErrnoError(55);C.hashRemoveNode(p)}delete a.parent.contents[a.name],o.contents[d]=a,a.name=d,o.ctime=o.mtime=a.parent.ctime=a.parent.mtime=Date.now()},unlink(a,o){delete a.contents[o],a.ctime=a.mtime=Date.now()},rmdir(a,o){var d=C.lookupNode(a,o);for(var p in d.contents)throw new C.ErrnoError(55);delete a.contents[o],a.ctime=a.mtime=Date.now()},readdir(a){return[".","..",...Object.keys(a.contents)]},symlink(a,o,d){var p=Y.createNode(a,o,41471,0);return p.link=d,p},readlink(a){if(!C.isLink(a.mode))throw new C.ErrnoError(28);return a.link}},stream_ops:{read(a,o,d,p,x){var w=a.node.contents;if(x>=a.node.usedBytes)return 0;var I=Math.min(a.node.usedBytes-x,p);if(T(I>=0),I>8&&w.subarray)o.set(w.subarray(x,x+I),d);else for(var D=0;D<I;D++)o[d+D]=w[x+D];return I},write(a,o,d,p,x,w){if(T(!(o instanceof ArrayBuffer)),o.buffer===He.buffer&&(w=!1),!p)return 0;var I=a.node;if(I.mtime=I.ctime=Date.now(),o.subarray&&(!I.contents||I.contents.subarray)){if(w)return T(x===0,"canOwn must imply no weird position inside the file"),I.contents=o.subarray(d,d+p),I.usedBytes=p,p;if(I.usedBytes===0&&x===0)return I.contents=o.slice(d,d+p),I.usedBytes=p,p;if(x+p<=I.usedBytes)return I.contents.set(o.subarray(d,d+p),x),p}if(Y.expandFileStorage(I,x+p),I.contents.subarray&&o.subarray)I.contents.set(o.subarray(d,d+p),x);else for(var D=0;D<p;D++)I.contents[x+D]=o[d+D];return I.usedBytes=Math.max(I.usedBytes,x+p),p},llseek(a,o,d){var p=o;if(d===1?p+=a.position:d===2&&C.isFile(a.node.mode)&&(p+=a.node.usedBytes),p<0)throw new C.ErrnoError(28);return p},mmap(a,o,d,p,x){if(!C.isFile(a.node.mode))throw new C.ErrnoError(43);var w,I,D=a.node.contents;if(!(x&2)&&D&&D.buffer===He.buffer)I=!1,w=D.byteOffset;else{if(I=!0,w=se(o),!w)throw new C.ErrnoError(48);D&&((d>0||d+o<D.length)&&(D.subarray?D=D.subarray(d,d+o):D=Array.prototype.slice.call(D,d,d+o)),He.set(D,w))}return{ptr:w,allocated:I}},msync(a,o,d,p,x){return Y.stream_ops.write(a,o,0,p,d,!1),0}}},Be=async a=>{var o=await y(a);return T(o,`Loading data file "${a}" failed (no arrayBuffer).`),new Uint8Array(o)},Ke=(...a)=>C.createDataFile(...a),ze=a=>{for(var o=a;;){if(!J[a])return a;a=o+Math.random()}},Ve=[],et=(a,o,d,p)=>{typeof Browser<"u"&&Browser.init();var x=!1;return Ve.forEach(w=>{x||w.canHandle(o)&&(w.handle(a,o,d,p),x=!0)}),x},ot=(a,o,d,p,x,w,I,D,k,Z)=>{var re=o?er.resolve(Nt.join2(a,o)):a,fe=ze(`cp ${re}`);function ve(be){function Me(tt){Z?.(),D||Ke(a,o,tt,p,x,k),w?.(),kt(fe)}et(be,re,Me,()=>{I?.(),kt(fe)})||Me(be)}Gt(fe),typeof d=="string"?Be(d).then(ve,I):ve(d)},wt=a=>{var o={r:0,"r+":2,w:577,"w+":578,a:1089,"a+":1090},d=o[a];if(typeof d>"u")throw new Error(`Unknown file open mode: ${a}`);return d},$e=(a,o)=>{var d=0;return a&&(d|=365),o&&(d|=146),d},bt=a=>at(Ld(a)),jt={EPERM:63,ENOENT:44,ESRCH:71,EINTR:27,EIO:29,ENXIO:60,E2BIG:1,ENOEXEC:45,EBADF:8,ECHILD:12,EAGAIN:6,EWOULDBLOCK:6,ENOMEM:48,EACCES:2,EFAULT:21,ENOTBLK:105,EBUSY:10,EEXIST:20,EXDEV:75,ENODEV:43,ENOTDIR:54,EISDIR:31,EINVAL:28,ENFILE:41,EMFILE:33,ENOTTY:59,ETXTBSY:74,EFBIG:22,ENOSPC:51,ESPIPE:70,EROFS:69,EMLINK:34,EPIPE:64,EDOM:18,ERANGE:68,ENOMSG:49,EIDRM:24,ECHRNG:106,EL2NSYNC:156,EL3HLT:107,EL3RST:108,ELNRNG:109,EUNATCH:110,ENOCSI:111,EL2HLT:112,EDEADLK:16,ENOLCK:46,EBADE:113,EBADR:114,EXFULL:115,ENOANO:104,EBADRQC:103,EBADSLT:102,EDEADLOCK:16,EBFONT:101,ENOSTR:100,ENODATA:116,ETIME:117,ENOSR:118,ENONET:119,ENOPKG:120,EREMOTE:121,ENOLINK:47,EADV:122,ESRMNT:123,ECOMM:124,EPROTO:65,EMULTIHOP:36,EDOTDOT:125,EBADMSG:9,ENOTUNIQ:126,EBADFD:127,EREMCHG:128,ELIBACC:129,ELIBBAD:130,ELIBSCN:131,ELIBMAX:132,ELIBEXEC:133,ENOSYS:52,ENOTEMPTY:55,ENAMETOOLONG:37,ELOOP:32,EOPNOTSUPP:138,EPFNOSUPPORT:139,ECONNRESET:15,ENOBUFS:42,EAFNOSUPPORT:5,EPROTOTYPE:67,ENOTSOCK:57,ENOPROTOOPT:50,ESHUTDOWN:140,ECONNREFUSED:14,EADDRINUSE:3,ECONNABORTED:13,ENETUNREACH:40,ENETDOWN:38,ETIMEDOUT:73,EHOSTDOWN:142,EHOSTUNREACH:23,EINPROGRESS:26,EALREADY:7,EDESTADDRREQ:17,EMSGSIZE:35,EPROTONOSUPPORT:66,ESOCKTNOSUPPORT:137,EADDRNOTAVAIL:4,ENETRESET:39,EISCONN:30,ENOTCONN:53,ETOOMANYREFS:141,EUSERS:136,EDQUOT:19,ESTALE:72,ENOTSUP:138,ENOMEDIUM:148,EILSEQ:25,EOVERFLOW:61,ECANCELED:11,ENOTRECOVERABLE:56,EOWNERDEAD:62,ESTRPIPE:135},C={root:null,mounts:[],devices:{},streams:[],nextInode:1,nameTable:null,currentPath:"/",initialized:!1,ignorePermissions:!0,filesystems:null,syncFSRequests:0,readFiles:{},ErrnoError:class extends Error{name="ErrnoError";constructor(a){super(ct?bt(a):""),this.errno=a;for(var o in jt)if(jt[o]===a){this.code=o;break}}},FSStream:class{shared={};get object(){return this.node}set object(a){this.node=a}get isRead(){return(this.flags&2097155)!==1}get isWrite(){return(this.flags&2097155)!==0}get isAppend(){return this.flags&1024}get flags(){return this.shared.flags}set flags(a){this.shared.flags=a}get position(){return this.shared.position}set position(a){this.shared.position=a}},FSNode:class{node_ops={};stream_ops={};readMode=365;writeMode=146;mounted=null;constructor(a,o,d,p){a||(a=this),this.parent=a,this.mount=a.mount,this.id=C.nextInode++,this.name=o,this.mode=d,this.rdev=p,this.atime=this.mtime=this.ctime=Date.now()}get read(){return(this.mode&this.readMode)===this.readMode}set read(a){a?this.mode|=this.readMode:this.mode&=~this.readMode}get write(){return(this.mode&this.writeMode)===this.writeMode}set write(a){a?this.mode|=this.writeMode:this.mode&=~this.writeMode}get isFolder(){return C.isDir(this.mode)}get isDevice(){return C.isChrdev(this.mode)}},lookupPath(a,o={}){if(!a)throw new C.ErrnoError(44);o.follow_mount??=!0,Nt.isAbs(a)||(a=C.cwd()+"/"+a);e:for(var d=0;d<40;d++){for(var p=a.split("/").filter(Z=>!!Z),x=C.root,w="/",I=0;I<p.length;I++){var D=I===p.length-1;if(D&&o.parent)break;if(p[I]!=="."){if(p[I]===".."){if(w=Nt.dirname(w),C.isRoot(x)){a=w+"/"+p.slice(I+1).join("/");continue e}else x=x.parent;continue}w=Nt.join2(w,p[I]);try{x=C.lookupNode(x,p[I])}catch(Z){if(Z?.errno===44&&D&&o.noent_okay)return{path:w};throw Z}if(C.isMountpoint(x)&&(!D||o.follow_mount)&&(x=x.mounted.root),C.isLink(x.mode)&&(!D||o.follow)){if(!x.node_ops.readlink)throw new C.ErrnoError(52);var k=x.node_ops.readlink(x);Nt.isAbs(k)||(k=Nt.dirname(w)+"/"+k),a=k+"/"+p.slice(I+1).join("/");continue e}}}return{path:w,node:x}}throw new C.ErrnoError(32)},getPath(a){for(var o;;){if(C.isRoot(a)){var d=a.mount.mountpoint;return o?d[d.length-1]!=="/"?`${d}/${o}`:d+o:d}o=o?`${a.name}/${o}`:a.name,a=a.parent}},hashName(a,o){for(var d=0,p=0;p<o.length;p++)d=(d<<5)-d+o.charCodeAt(p)|0;return(a+d>>>0)%C.nameTable.length},hashAddNode(a){var o=C.hashName(a.parent.id,a.name);a.name_next=C.nameTable[o],C.nameTable[o]=a},hashRemoveNode(a){var o=C.hashName(a.parent.id,a.name);if(C.nameTable[o]===a)C.nameTable[o]=a.name_next;else for(var d=C.nameTable[o];d;){if(d.name_next===a){d.name_next=a.name_next;break}d=d.name_next}},lookupNode(a,o){var d=C.mayLookup(a);if(d)throw new C.ErrnoError(d);for(var p=C.hashName(a.id,o),x=C.nameTable[p];x;x=x.name_next){var w=x.name;if(x.parent.id===a.id&&w===o)return x}return C.lookup(a,o)},createNode(a,o,d,p){T(typeof a=="object");var x=new C.FSNode(a,o,d,p);return C.hashAddNode(x),x},destroyNode(a){C.hashRemoveNode(a)},isRoot(a){return a===a.parent},isMountpoint(a){return!!a.mounted},isFile(a){return(a&61440)===32768},isDir(a){return(a&61440)===16384},isLink(a){return(a&61440)===40960},isChrdev(a){return(a&61440)===8192},isBlkdev(a){return(a&61440)===24576},isFIFO(a){return(a&61440)===4096},isSocket(a){return(a&49152)===49152},flagsToPermissionString(a){var o=["r","w","rw"][a&3];return a&512&&(o+="w"),o},nodePermissions(a,o){return C.ignorePermissions?0:o.includes("r")&&!(a.mode&292)||o.includes("w")&&!(a.mode&146)||o.includes("x")&&!(a.mode&73)?2:0},mayLookup(a){if(!C.isDir(a.mode))return 54;var o=C.nodePermissions(a,"x");return o||(a.node_ops.lookup?0:2)},mayCreate(a,o){if(!C.isDir(a.mode))return 54;try{var d=C.lookupNode(a,o);return 20}catch{}return C.nodePermissions(a,"wx")},mayDelete(a,o,d){var p;try{p=C.lookupNode(a,o)}catch(w){return w.errno}var x=C.nodePermissions(a,"wx");if(x)return x;if(d){if(!C.isDir(p.mode))return 54;if(C.isRoot(p)||C.getPath(p)===C.cwd())return 10}else if(C.isDir(p.mode))return 31;return 0},mayOpen(a,o){return a?C.isLink(a.mode)?32:C.isDir(a.mode)&&(C.flagsToPermissionString(o)!=="r"||o&576)?31:C.nodePermissions(a,C.flagsToPermissionString(o)):44},checkOpExists(a,o){if(!a)throw new C.ErrnoError(o);return a},MAX_OPEN_FDS:4096,nextfd(){for(var a=0;a<=C.MAX_OPEN_FDS;a++)if(!C.streams[a])return a;throw new C.ErrnoError(33)},getStreamChecked(a){var o=C.getStream(a);if(!o)throw new C.ErrnoError(8);return o},getStream:a=>C.streams[a],createStream(a,o=-1){return T(o>=-1),a=Object.assign(new C.FSStream,a),o==-1&&(o=C.nextfd()),a.fd=o,C.streams[o]=a,a},closeStream(a){C.streams[a]=null},dupStream(a,o=-1){var d=C.createStream(a,o);return d.stream_ops?.dup?.(d),d},doSetAttr(a,o,d){var p=a?.stream_ops.setattr,x=p?a:o;p??=o.node_ops.setattr,C.checkOpExists(p,63),p(x,d)},chrdev_stream_ops:{open(a){var o=C.getDevice(a.node.rdev);a.stream_ops=o.stream_ops,a.stream_ops.open?.(a)},llseek(){throw new C.ErrnoError(70)}},major:a=>a>>8,minor:a=>a&255,makedev:(a,o)=>a<<8|o,registerDevice(a,o){C.devices[a]={stream_ops:o}},getDevice:a=>C.devices[a],getMounts(a){for(var o=[],d=[a];d.length;){var p=d.pop();o.push(p),d.push(...p.mounts)}return o},syncfs(a,o){typeof a=="function"&&(o=a,a=!1),C.syncFSRequests++,C.syncFSRequests>1&&A(`warning: ${C.syncFSRequests} FS.syncfs operations in flight at once, probably just doing extra work`);var d=C.getMounts(C.root.mount),p=0;function x(I){return T(C.syncFSRequests>0),C.syncFSRequests--,o(I)}function w(I){if(I)return w.errored?void 0:(w.errored=!0,x(I));++p>=d.length&&x(null)}d.forEach(I=>{if(!I.type.syncfs)return w(null);I.type.syncfs(I,a,w)})},mount(a,o,d){if(typeof a=="string")throw a;var p=d==="/",x=!d,w;if(p&&C.root)throw new C.ErrnoError(10);if(!p&&!x){var I=C.lookupPath(d,{follow_mount:!1});if(d=I.path,w=I.node,C.isMountpoint(w))throw new C.ErrnoError(10);if(!C.isDir(w.mode))throw new C.ErrnoError(54)}var D={type:a,opts:o,mountpoint:d,mounts:[]},k=a.mount(D);return k.mount=D,D.root=k,p?C.root=k:w&&(w.mounted=D,w.mount&&w.mount.mounts.push(D)),k},unmount(a){var o=C.lookupPath(a,{follow_mount:!1});if(!C.isMountpoint(o.node))throw new C.ErrnoError(28);var d=o.node,p=d.mounted,x=C.getMounts(p);Object.keys(C.nameTable).forEach(I=>{for(var D=C.nameTable[I];D;){var k=D.name_next;x.includes(D.mount)&&C.destroyNode(D),D=k}}),d.mounted=null;var w=d.mount.mounts.indexOf(p);T(w!==-1),d.mount.mounts.splice(w,1)},lookup(a,o){return a.node_ops.lookup(a,o)},mknod(a,o,d){var p=C.lookupPath(a,{parent:!0}),x=p.node,w=Nt.basename(a);if(!w)throw new C.ErrnoError(28);if(w==="."||w==="..")throw new C.ErrnoError(20);var I=C.mayCreate(x,w);if(I)throw new C.ErrnoError(I);if(!x.node_ops.mknod)throw new C.ErrnoError(63);return x.node_ops.mknod(x,w,o,d)},statfs(a){return C.statfsNode(C.lookupPath(a,{follow:!0}).node)},statfsStream(a){return C.statfsNode(a.node)},statfsNode(a){var o={bsize:4096,frsize:4096,blocks:1e6,bfree:5e5,bavail:5e5,files:C.nextInode,ffree:C.nextInode-1,fsid:42,flags:2,namelen:255};return a.node_ops.statfs&&Object.assign(o,a.node_ops.statfs(a.mount.opts.root)),o},create(a,o=438){return o&=4095,o|=32768,C.mknod(a,o,0)},mkdir(a,o=511){return o&=1023,o|=16384,C.mknod(a,o,0)},mkdirTree(a,o){var d=a.split("/"),p="";for(var x of d)if(x){(p||Nt.isAbs(a))&&(p+="/"),p+=x;try{C.mkdir(p,o)}catch(w){if(w.errno!=20)throw w}}},mkdev(a,o,d){return typeof d>"u"&&(d=o,o=438),o|=8192,C.mknod(a,o,d)},symlink(a,o){if(!er.resolve(a))throw new C.ErrnoError(44);var d=C.lookupPath(o,{parent:!0}),p=d.node;if(!p)throw new C.ErrnoError(44);var x=Nt.basename(o),w=C.mayCreate(p,x);if(w)throw new C.ErrnoError(w);if(!p.node_ops.symlink)throw new C.ErrnoError(63);return p.node_ops.symlink(p,x,a)},rename(a,o){var d=Nt.dirname(a),p=Nt.dirname(o),x=Nt.basename(a),w=Nt.basename(o),I,D,k;if(I=C.lookupPath(a,{parent:!0}),D=I.node,I=C.lookupPath(o,{parent:!0}),k=I.node,!D||!k)throw new C.ErrnoError(44);if(D.mount!==k.mount)throw new C.ErrnoError(75);var Z=C.lookupNode(D,x),re=er.relative(a,p);if(re.charAt(0)!==".")throw new C.ErrnoError(28);if(re=er.relative(o,d),re.charAt(0)!==".")throw new C.ErrnoError(55);var fe;try{fe=C.lookupNode(k,w)}catch{}if(Z!==fe){var ve=C.isDir(Z.mode),be=C.mayDelete(D,x,ve);if(be)throw new C.ErrnoError(be);if(be=fe?C.mayDelete(k,w,ve):C.mayCreate(k,w),be)throw new C.ErrnoError(be);if(!D.node_ops.rename)throw new C.ErrnoError(63);if(C.isMountpoint(Z)||fe&&C.isMountpoint(fe))throw new C.ErrnoError(10);if(k!==D&&(be=C.nodePermissions(D,"w"),be))throw new C.ErrnoError(be);C.hashRemoveNode(Z);try{D.node_ops.rename(Z,k,w),Z.parent=k}catch(Me){throw Me}finally{C.hashAddNode(Z)}}},rmdir(a){var o=C.lookupPath(a,{parent:!0}),d=o.node,p=Nt.basename(a),x=C.lookupNode(d,p),w=C.mayDelete(d,p,!0);if(w)throw new C.ErrnoError(w);if(!d.node_ops.rmdir)throw new C.ErrnoError(63);if(C.isMountpoint(x))throw new C.ErrnoError(10);d.node_ops.rmdir(d,p),C.destroyNode(x)},readdir(a){var o=C.lookupPath(a,{follow:!0}),d=o.node,p=C.checkOpExists(d.node_ops.readdir,54);return p(d)},unlink(a){var o=C.lookupPath(a,{parent:!0}),d=o.node;if(!d)throw new C.ErrnoError(44);var p=Nt.basename(a),x=C.lookupNode(d,p),w=C.mayDelete(d,p,!1);if(w)throw new C.ErrnoError(w);if(!d.node_ops.unlink)throw new C.ErrnoError(63);if(C.isMountpoint(x))throw new C.ErrnoError(10);d.node_ops.unlink(d,p),C.destroyNode(x)},readlink(a){var o=C.lookupPath(a),d=o.node;if(!d)throw new C.ErrnoError(44);if(!d.node_ops.readlink)throw new C.ErrnoError(28);return d.node_ops.readlink(d)},stat(a,o){var d=C.lookupPath(a,{follow:!o}),p=d.node,x=C.checkOpExists(p.node_ops.getattr,63);return x(p)},fstat(a){var o=C.getStreamChecked(a),d=o.node,p=o.stream_ops.getattr,x=p?o:d;return p??=d.node_ops.getattr,C.checkOpExists(p,63),p(x)},lstat(a){return C.stat(a,!0)},doChmod(a,o,d,p){C.doSetAttr(a,o,{mode:d&4095|o.mode&-4096,ctime:Date.now(),dontFollow:p})},chmod(a,o,d){var p;if(typeof a=="string"){var x=C.lookupPath(a,{follow:!d});p=x.node}else p=a;C.doChmod(null,p,o,d)},lchmod(a,o){C.chmod(a,o,!0)},fchmod(a,o){var d=C.getStreamChecked(a);C.doChmod(d,d.node,o,!1)},doChown(a,o,d){C.doSetAttr(a,o,{timestamp:Date.now(),dontFollow:d})},chown(a,o,d,p){var x;if(typeof a=="string"){var w=C.lookupPath(a,{follow:!p});x=w.node}else x=a;C.doChown(null,x,p)},lchown(a,o,d){C.chown(a,o,d,!0)},fchown(a,o,d){var p=C.getStreamChecked(a);C.doChown(p,p.node,!1)},doTruncate(a,o,d){if(C.isDir(o.mode))throw new C.ErrnoError(31);if(!C.isFile(o.mode))throw new C.ErrnoError(28);var p=C.nodePermissions(o,"w");if(p)throw new C.ErrnoError(p);C.doSetAttr(a,o,{size:d,timestamp:Date.now()})},truncate(a,o){if(o<0)throw new C.ErrnoError(28);var d;if(typeof a=="string"){var p=C.lookupPath(a,{follow:!0});d=p.node}else d=a;C.doTruncate(null,d,o)},ftruncate(a,o){var d=C.getStreamChecked(a);if(o<0||(d.flags&2097155)===0)throw new C.ErrnoError(28);C.doTruncate(d,d.node,o)},utime(a,o,d){var p=C.lookupPath(a,{follow:!0}),x=p.node,w=C.checkOpExists(x.node_ops.setattr,63);w(x,{atime:o,mtime:d})},open(a,o,d=438){if(a==="")throw new C.ErrnoError(44);o=typeof o=="string"?wt(o):o,o&64?d=d&4095|32768:d=0;var p,x;if(typeof a=="object")p=a;else{x=a.endsWith("/");var w=C.lookupPath(a,{follow:!(o&131072),noent_okay:!0});p=w.node,a=w.path}var I=!1;if(o&64)if(p){if(o&128)throw new C.ErrnoError(20)}else{if(x)throw new C.ErrnoError(31);p=C.mknod(a,d|511,0),I=!0}if(!p)throw new C.ErrnoError(44);if(C.isChrdev(p.mode)&&(o&=-513),o&65536&&!C.isDir(p.mode))throw new C.ErrnoError(54);if(!I){var D=C.mayOpen(p,o);if(D)throw new C.ErrnoError(D)}o&512&&!I&&C.truncate(p,0),o&=-131713;var k=C.createStream({node:p,path:C.getPath(p),flags:o,seekable:!0,position:0,stream_ops:p.stream_ops,ungotten:[],error:!1});return k.stream_ops.open&&k.stream_ops.open(k),I&&C.chmod(p,d&511),t.logReadFiles&&!(o&1)&&(a in C.readFiles||(C.readFiles[a]=1)),k},close(a){if(C.isClosed(a))throw new C.ErrnoError(8);a.getdents&&(a.getdents=null);try{a.stream_ops.close&&a.stream_ops.close(a)}catch(o){throw o}finally{C.closeStream(a.fd)}a.fd=null},isClosed(a){return a.fd===null},llseek(a,o,d){if(C.isClosed(a))throw new C.ErrnoError(8);if(!a.seekable||!a.stream_ops.llseek)throw new C.ErrnoError(70);if(d!=0&&d!=1&&d!=2)throw new C.ErrnoError(28);return a.position=a.stream_ops.llseek(a,o,d),a.ungotten=[],a.position},read(a,o,d,p,x){if(T(d>=0),p<0||x<0)throw new C.ErrnoError(28);if(C.isClosed(a))throw new C.ErrnoError(8);if((a.flags&2097155)===1)throw new C.ErrnoError(8);if(C.isDir(a.node.mode))throw new C.ErrnoError(31);if(!a.stream_ops.read)throw new C.ErrnoError(28);var w=typeof x<"u";if(!w)x=a.position;else if(!a.seekable)throw new C.ErrnoError(70);var I=a.stream_ops.read(a,o,d,p,x);return w||(a.position+=I),I},write(a,o,d,p,x,w){if(T(d>=0),p<0||x<0)throw new C.ErrnoError(28);if(C.isClosed(a))throw new C.ErrnoError(8);if((a.flags&2097155)===0)throw new C.ErrnoError(8);if(C.isDir(a.node.mode))throw new C.ErrnoError(31);if(!a.stream_ops.write)throw new C.ErrnoError(28);a.seekable&&a.flags&1024&&C.llseek(a,0,2);var I=typeof x<"u";if(!I)x=a.position;else if(!a.seekable)throw new C.ErrnoError(70);var D=a.stream_ops.write(a,o,d,p,x,w);return I||(a.position+=D),D},mmap(a,o,d,p,x){if((p&2)!==0&&(x&2)===0&&(a.flags&2097155)!==2)throw new C.ErrnoError(2);if((a.flags&2097155)===1)throw new C.ErrnoError(2);if(!a.stream_ops.mmap)throw new C.ErrnoError(43);if(!o)throw new C.ErrnoError(28);return a.stream_ops.mmap(a,o,d,p,x)},msync(a,o,d,p,x){return T(d>=0),a.stream_ops.msync?a.stream_ops.msync(a,o,d,p,x):0},ioctl(a,o,d){if(!a.stream_ops.ioctl)throw new C.ErrnoError(59);return a.stream_ops.ioctl(a,o,d)},readFile(a,o={}){if(o.flags=o.flags||0,o.encoding=o.encoding||"binary",o.encoding!=="utf8"&&o.encoding!=="binary")throw new Error(`Invalid encoding type "${o.encoding}"`);var d=C.open(a,o.flags),p=C.stat(a),x=p.size,w=new Uint8Array(x);return C.read(d,w,0,x,0),o.encoding==="utf8"&&(w=Se(w)),C.close(d),w},writeFile(a,o,d={}){d.flags=d.flags||577;var p=C.open(a,d.flags,d.mode);if(typeof o=="string"&&(o=new Uint8Array(N(o,!0))),ArrayBuffer.isView(o))C.write(p,o,0,o.byteLength,void 0,d.canOwn);else throw new Error("Unsupported data type");C.close(p)},cwd:()=>C.currentPath,chdir(a){var o=C.lookupPath(a,{follow:!0});if(o.node===null)throw new C.ErrnoError(44);if(!C.isDir(o.node.mode))throw new C.ErrnoError(54);var d=C.nodePermissions(o.node,"x");if(d)throw new C.ErrnoError(d);C.currentPath=o.path},createDefaultDirectories(){C.mkdir("/tmp"),C.mkdir("/home"),C.mkdir("/home/web_user")},createDefaultDevices(){C.mkdir("/dev"),C.registerDevice(C.makedev(1,3),{read:()=>0,write:(p,x,w,I,D)=>I,llseek:()=>0}),C.mkdev("/dev/null",C.makedev(1,3)),le.register(C.makedev(5,0),le.default_tty_ops),le.register(C.makedev(6,0),le.default_tty1_ops),C.mkdev("/dev/tty",C.makedev(5,0)),C.mkdev("/dev/tty1",C.makedev(6,0));var a=new Uint8Array(1024),o=0,d=()=>(o===0&&(Ys(a),o=a.byteLength),a[--o]);C.createDevice("/dev","random",d),C.createDevice("/dev","urandom",d),C.mkdir("/dev/shm"),C.mkdir("/dev/shm/tmp")},createSpecialDirectories(){C.mkdir("/proc");var a=C.mkdir("/proc/self");C.mkdir("/proc/self/fd"),C.mount({mount(){var o=C.createNode(a,"fd",16895,73);return o.stream_ops={llseek:Y.stream_ops.llseek},o.node_ops={lookup(d,p){var x=+p,w=C.getStreamChecked(x),I={parent:null,mount:{mountpoint:"fake"},node_ops:{readlink:()=>w.path},id:x+1};return I.parent=I,I},readdir(){return Array.from(C.streams.entries()).filter(([d,p])=>p).map(([d,p])=>d.toString())}},o}},{},"/proc/self/fd")},createStandardStreams(a,o,d){a?C.createDevice("/dev","stdin",a):C.symlink("/dev/tty","/dev/stdin"),o?C.createDevice("/dev","stdout",null,o):C.symlink("/dev/tty","/dev/stdout"),d?C.createDevice("/dev","stderr",null,d):C.symlink("/dev/tty1","/dev/stderr");var p=C.open("/dev/stdin",0),x=C.open("/dev/stdout",1),w=C.open("/dev/stderr",1);T(p.fd===0,`invalid handle for stdin (${p.fd})`),T(x.fd===1,`invalid handle for stdout (${x.fd})`),T(w.fd===2,`invalid handle for stderr (${w.fd})`)},staticInit(){C.nameTable=new Array(4096),C.mount(Y,{},"/"),C.createDefaultDirectories(),C.createDefaultDevices(),C.createSpecialDirectories(),C.filesystems={MEMFS:Y}},init(a,o,d){T(!C.initialized,"FS.init was previously called. If you want to initialize later with custom parameters, remove any earlier calls (note that one is automatically added to the generated code)"),C.initialized=!0,a??=t.stdin,o??=t.stdout,d??=t.stderr,C.createStandardStreams(a,o,d)},quit(){C.initialized=!1,zl(0);for(var a of C.streams)a&&C.close(a)},findObject(a,o){var d=C.analyzePath(a,o);return d.exists?d.object:null},analyzePath(a,o){try{var d=C.lookupPath(a,{follow:!o});a=d.path}catch{}var p={isRoot:!1,exists:!1,error:0,name:null,path:null,object:null,parentExists:!1,parentPath:null,parentObject:null};try{var d=C.lookupPath(a,{parent:!0});p.parentExists=!0,p.parentPath=d.path,p.parentObject=d.node,p.name=Nt.basename(a),d=C.lookupPath(a,{follow:!o}),p.exists=!0,p.path=d.path,p.object=d.node,p.name=d.node.name,p.isRoot=d.path==="/"}catch(x){p.error=x.errno}return p},createPath(a,o,d,p){a=typeof a=="string"?a:C.getPath(a);for(var x=o.split("/").reverse();x.length;){var w=x.pop();if(w){var I=Nt.join2(a,w);try{C.mkdir(I)}catch(D){if(D.errno!=20)throw D}a=I}}return I},createFile(a,o,d,p,x){var w=Nt.join2(typeof a=="string"?a:C.getPath(a),o),I=$e(p,x);return C.create(w,I)},createDataFile(a,o,d,p,x,w){var I=o;a&&(a=typeof a=="string"?a:C.getPath(a),I=o?Nt.join2(a,o):a);var D=$e(p,x),k=C.create(I,D);if(d){if(typeof d=="string"){for(var Z=new Array(d.length),re=0,fe=d.length;re<fe;++re)Z[re]=d.charCodeAt(re);d=Z}C.chmod(k,D|146);var ve=C.open(k,577);C.write(ve,d,0,d.length,0,w),C.close(ve),C.chmod(k,D)}},createDevice(a,o,d,p){var x=Nt.join2(typeof a=="string"?a:C.getPath(a),o),w=$e(!!d,!!p);C.createDevice.major??=64;var I=C.makedev(C.createDevice.major++,0);return C.registerDevice(I,{open(D){D.seekable=!1},close(D){p?.buffer?.length&&p(10)},read(D,k,Z,re,fe){for(var ve=0,be=0;be<re;be++){var Me;try{Me=d()}catch{throw new C.ErrnoError(29)}if(Me===void 0&&ve===0)throw new C.ErrnoError(6);if(Me==null)break;ve++,k[Z+be]=Me}return ve&&(D.node.atime=Date.now()),ve},write(D,k,Z,re,fe){for(var ve=0;ve<re;ve++)try{p(k[Z+ve])}catch{throw new C.ErrnoError(29)}return re&&(D.node.mtime=D.node.ctime=Date.now()),ve}}),C.mkdev(x,w,I)},forceLoadFile(a){if(a.isDevice||a.isFolder||a.link||a.contents)return!0;if(typeof XMLHttpRequest<"u")throw new Error("Lazy loading should have been performed (contents set) in createLazyFile, but it was not. Lazy loading only works in web workers. Use --embed-file or --preload-file in emcc on the main thread.");try{a.contents=E(a.url),a.usedBytes=a.contents.length}catch{throw new C.ErrnoError(29)}},createLazyFile(a,o,d,p,x){class w{lengthKnown=!1;chunks=[];get(be){if(!(be>this.length-1||be<0)){var Me=be%this.chunkSize,tt=be/this.chunkSize|0;return this.getter(tt)[Me]}}setDataGetter(be){this.getter=be}cacheLength(){var be=new XMLHttpRequest;if(be.open("HEAD",d,!1),be.send(null),!(be.status>=200&&be.status<300||be.status===304))throw new Error("Couldn't load "+d+". Status: "+be.status);var Me=Number(be.getResponseHeader("Content-length")),tt,vt=(tt=be.getResponseHeader("Accept-Ranges"))&&tt==="bytes",gt=(tt=be.getResponseHeader("Content-Encoding"))&&tt==="gzip",Ht=1024*1024;vt||(Ht=Me);var Rt=(en,yn)=>{if(en>yn)throw new Error("invalid range ("+en+", "+yn+") or no bytes requested!");if(yn>Me-1)throw new Error("only "+Me+" bytes available! programmer error!");var Ut=new XMLHttpRequest;if(Ut.open("GET",d,!1),Me!==Ht&&Ut.setRequestHeader("Range","bytes="+en+"-"+yn),Ut.responseType="arraybuffer",Ut.overrideMimeType&&Ut.overrideMimeType("text/plain; charset=x-user-defined"),Ut.send(null),!(Ut.status>=200&&Ut.status<300||Ut.status===304))throw new Error("Couldn't load "+d+". Status: "+Ut.status);return Ut.response!==void 0?new Uint8Array(Ut.response||[]):N(Ut.responseText||"",!0)},vn=this;vn.setDataGetter(en=>{var yn=en*Ht,Ut=(en+1)*Ht-1;if(Ut=Math.min(Ut,Me-1),typeof vn.chunks[en]>"u"&&(vn.chunks[en]=Rt(yn,Ut)),typeof vn.chunks[en]>"u")throw new Error("doXHR failed!");return vn.chunks[en]}),(gt||!Me)&&(Ht=Me=1,Me=this.getter(0).length,Ht=Me,R("LazyFiles on gzip forces download of the whole file when length is accessed")),this._length=Me,this._chunkSize=Ht,this.lengthKnown=!0}get length(){return this.lengthKnown||this.cacheLength(),this._length}get chunkSize(){return this.lengthKnown||this.cacheLength(),this._chunkSize}}if(typeof XMLHttpRequest<"u"){if(!r)throw"Cannot do synchronous binary XHRs outside webworkers in modern browsers. Use --embed-file or --preload-file in emcc";var I=new w,D={isDevice:!1,contents:I}}else var D={isDevice:!1,url:d};var k=C.createFile(a,o,D,p,x);D.contents?k.contents=D.contents:D.url&&(k.contents=null,k.url=D.url),Object.defineProperties(k,{usedBytes:{get:function(){return this.contents.length}}});var Z={},re=Object.keys(k.stream_ops);re.forEach(ve=>{var be=k.stream_ops[ve];Z[ve]=(...Me)=>(C.forceLoadFile(k),be(...Me))});function fe(ve,be,Me,tt,vt){var gt=ve.node.contents;if(vt>=gt.length)return 0;var Ht=Math.min(gt.length-vt,tt);if(T(Ht>=0),gt.slice)for(var Rt=0;Rt<Ht;Rt++)be[Me+Rt]=gt[vt+Rt];else for(var Rt=0;Rt<Ht;Rt++)be[Me+Rt]=gt.get(vt+Rt);return Ht}return Z.read=(ve,be,Me,tt,vt)=>(C.forceLoadFile(k),fe(ve,be,Me,tt,vt)),Z.mmap=(ve,be,Me,tt,vt)=>{C.forceLoadFile(k);var gt=se(be);if(!gt)throw new C.ErrnoError(48);return fe(ve,He,gt,be,Me),{ptr:gt,allocated:!0}},k.stream_ops=Z,k},absolutePath(){Pe("FS.absolutePath has been removed; use PATH_FS.resolve instead")},createFolder(){Pe("FS.createFolder has been removed; use FS.mkdir instead")},createLink(){Pe("FS.createLink has been removed; use FS.symlink instead")},joinPath(){Pe("FS.joinPath has been removed; use PATH.join instead")},mmapAlloc(){Pe("FS.mmapAlloc has been replaced by the top level function mmapAlloc")},standardizePath(){Pe("FS.standardizePath has been removed; use PATH.normalize instead")}},st={DEFAULT_POLLMASK:5,calculateAt(a,o,d){if(Nt.isAbs(o))return o;var p;if(a===-100)p=C.cwd();else{var x=st.getStreamFromFD(a);p=x.path}if(o.length==0){if(!d)throw new C.ErrnoError(44);return p}return p+"/"+o},writeStat(a,o){j[a>>2]=o.dev,j[a+4>>2]=o.mode,ce[a+8>>2]=o.nlink,j[a+12>>2]=o.uid,j[a+16>>2]=o.gid,j[a+20>>2]=o.rdev,Oe[a+24>>3]=BigInt(o.size),j[a+32>>2]=4096,j[a+36>>2]=o.blocks;var d=o.atime.getTime(),p=o.mtime.getTime(),x=o.ctime.getTime();return Oe[a+40>>3]=BigInt(Math.floor(d/1e3)),ce[a+48>>2]=d%1e3*1e3*1e3,Oe[a+56>>3]=BigInt(Math.floor(p/1e3)),ce[a+64>>2]=p%1e3*1e3*1e3,Oe[a+72>>3]=BigInt(Math.floor(x/1e3)),ce[a+80>>2]=x%1e3*1e3*1e3,Oe[a+88>>3]=BigInt(o.ino),0},writeStatFs(a,o){j[a+4>>2]=o.bsize,j[a+40>>2]=o.bsize,j[a+8>>2]=o.blocks,j[a+12>>2]=o.bfree,j[a+16>>2]=o.bavail,j[a+20>>2]=o.files,j[a+24>>2]=o.ffree,j[a+28>>2]=o.fsid,j[a+44>>2]=o.flags,j[a+36>>2]=o.namelen},doMsync(a,o,d,p,x){if(!C.isFile(o.node.mode))throw new C.ErrnoError(43);if(p&2)return 0;var w=Ce.slice(a,a+d);C.msync(o,w,x,d,p)},getStreamFromFD(a){var o=C.getStreamChecked(a);return o},varargs:void 0,getStr(a){var o=at(a);return o}};function gn(a,o,d){try{var p=st.getStreamFromFD(a);if(T(!d),p.fd===o)return-28;if(o<0||o>=C.MAX_OPEN_FDS)return-8;var x=C.getStream(o);return x&&C.close(x),C.dupStream(p,o).fd}catch(w){if(typeof C>"u"||w.name!=="ErrnoError")throw w;return-w.errno}}var Xe=()=>{T(st.varargs!=null);var a=j[+st.varargs>>2];return st.varargs+=4,a},Qt=Xe;function It(a,o,d){st.varargs=d;try{var p=st.getStreamFromFD(a);switch(o){case 0:{var x=Xe();if(x<0)return-28;for(;C.streams[x];)x++;var w;return w=C.dupStream(p,x),w.fd}case 1:case 2:return 0;case 3:return p.flags;case 4:{var x=Xe();return p.flags|=x,0}case 12:{var x=Qt(),I=0;return de[x+I>>1]=2,0}case 13:case 14:return 0}return-28}catch(D){if(typeof C>"u"||D.name!=="ErrnoError")throw D;return-D.errno}}function Fi(a,o){try{return st.writeStat(o,C.fstat(a))}catch(d){if(typeof C>"u"||d.name!=="ErrnoError")throw d;return-d.errno}}function _n(a,o,d){st.varargs=d;try{var p=st.getStreamFromFD(a);switch(o){case 21509:return p.tty?0:-59;case 21505:{if(!p.tty)return-59;if(p.tty.ops.ioctl_tcgets){var x=p.tty.ops.ioctl_tcgets(p),w=Qt();j[w>>2]=x.c_iflag||0,j[w+4>>2]=x.c_oflag||0,j[w+8>>2]=x.c_cflag||0,j[w+12>>2]=x.c_lflag||0;for(var I=0;I<32;I++)He[w+I+17]=x.c_cc[I]||0;return 0}return 0}case 21510:case 21511:case 21512:return p.tty?0:-59;case 21506:case 21507:case 21508:{if(!p.tty)return-59;if(p.tty.ops.ioctl_tcsets){for(var w=Qt(),D=j[w>>2],k=j[w+4>>2],Z=j[w+8>>2],re=j[w+12>>2],fe=[],I=0;I<32;I++)fe.push(He[w+I+17]);return p.tty.ops.ioctl_tcsets(p.tty,o,{c_iflag:D,c_oflag:k,c_cflag:Z,c_lflag:re,c_cc:fe})}return 0}case 21519:{if(!p.tty)return-59;var w=Qt();return j[w>>2]=0,0}case 21520:return p.tty?-28:-59;case 21531:{var w=Qt();return C.ioctl(p,o,w)}case 21523:{if(!p.tty)return-59;if(p.tty.ops.ioctl_tiocgwinsz){var ve=p.tty.ops.ioctl_tiocgwinsz(p.tty),w=Qt();de[w>>1]=ve[0],de[w+2>>1]=ve[1]}return 0}case 21524:return p.tty?0:-59;case 21515:return p.tty?0:-59;default:return-28}}catch(be){if(typeof C>"u"||be.name!=="ErrnoError")throw be;return-be.errno}}function Yr(a,o){try{return a=st.getStr(a),st.writeStat(o,C.lstat(a))}catch(d){if(typeof C>"u"||d.name!=="ErrnoError")throw d;return-d.errno}}function hi(a,o,d,p){try{o=st.getStr(o);var x=p&256,w=p&4096;return p=p&-6401,T(!p,`unknown flags in __syscall_newfstatat: ${p}`),o=st.calculateAt(a,o,w),st.writeStat(d,x?C.lstat(o):C.stat(o))}catch(I){if(typeof C>"u"||I.name!=="ErrnoError")throw I;return-I.errno}}function Ni(a,o,d,p){st.varargs=p;try{o=st.getStr(o),o=st.calculateAt(a,o);var x=p?Xe():0;return C.open(o,d,x).fd}catch(w){if(typeof C>"u"||w.name!=="ErrnoError")throw w;return-w.errno}}function At(a,o){try{return a=st.getStr(a),st.writeStat(o,C.stat(a))}catch(d){if(typeof C>"u"||d.name!=="ErrnoError")throw d;return-d.errno}}var nn=()=>Pe("native code called abort()"),Dt=a=>{for(var o="";;){var d=Ce[a++];if(!d)return o;o+=String.fromCharCode(d)}},Lt={},Vt={},Rn={},nr=class extends Error{constructor(o){super(o),this.name="BindingError"}},Tt=a=>{throw new nr(a)};function Om(a,o,d={}){var p=o.name;if(a||Tt(`type "${p}" must have a positive integer typeid pointer`),Vt.hasOwnProperty(a)){if(d.ignoreDuplicateRegistrations)return;Tt(`Cannot register type '${p}' twice`)}if(Vt[a]=o,delete Rn[a],Lt.hasOwnProperty(a)){var x=Lt[a];delete Lt[a],x.forEach(w=>w())}}function Xn(a,o,d={}){if(o.argPackAdvance===void 0)throw new TypeError("registerType registeredInstance requires argPackAdvance");return Om(a,o,d)}var id=(a,o,d)=>{switch(o){case 1:return d?p=>He[p]:p=>Ce[p];case 2:return d?p=>de[p>>1]:p=>oe[p>>1];case 4:return d?p=>j[p>>2]:p=>ce[p>>2];case 8:return d?p=>Oe[p>>3]:p=>qe[p>>3];default:throw new TypeError(`invalid integer width (${o}): ${a}`)}},_r=a=>{if(a===null)return"null";var o=typeof a;return o==="object"||o==="array"||o==="function"?a.toString():""+a},rd=(a,o,d,p)=>{if(o<d||o>p)throw new TypeError(`Passing a number "${_r(o)}" from JS side to C/C++ side to an argument of type "${a}", which is outside the valid range [${d}, ${p}]!`)},km=(a,o,d,p,x)=>{o=Dt(o);let w=p===0n,I=D=>D;if(w){let D=d*8;I=k=>BigInt.asUintN(D,k),x=I(x)}Xn(a,{name:o,fromWireType:I,toWireType:(D,k)=>{if(typeof k=="number")k=BigInt(k);else if(typeof k!="bigint")throw new TypeError(`Cannot convert "${_r(k)}" to ${this.name}`);return rd(o,k,p,x),k},argPackAdvance:di,readValueFromPointer:id(o,d,!w),destructorFunction:null})},di=8,Bm=(a,o,d,p)=>{o=Dt(o),Xn(a,{name:o,fromWireType:function(x){return!!x},toWireType:function(x,w){return w?d:p},argPackAdvance:di,readValueFromPointer:function(x){return this.fromWireType(Ce[x])},destructorFunction:null})},zm=a=>({count:a.count,deleteScheduled:a.deleteScheduled,preservePointerOnDelete:a.preservePointerOnDelete,ptr:a.ptr,ptrType:a.ptrType,smartPtr:a.smartPtr,smartPtrType:a.smartPtrType}),Cl=a=>{function o(d){return d.$$.ptrType.registeredClass.name}Tt(o(a)+" instance already deleted")},Pl=!1,sd=a=>{},Gm=a=>{a.smartPtr?a.smartPtrType.rawDestructor(a.smartPtr):a.ptrType.registeredClass.rawDestructor(a.ptr)},ad=a=>{a.count.value-=1;var o=a.count.value===0;o&&Gm(a)},od=(a,o,d)=>{if(o===d)return a;if(d.baseClass===void 0)return null;var p=od(a,o,d.baseClass);return p===null?null:d.downcast(p)},cd={},Hm={},Vm=(a,o)=>{for(o===void 0&&Tt("ptr should not be undefined");a.baseClass;)o=a.upcast(o),a=a.baseClass;return o},Wm=(a,o)=>(o=Vm(a,o),Hm[o]),qm=class extends Error{constructor(o){super(o),this.name="InternalError"}},fo=a=>{throw new qm(a)},po=(a,o)=>{(!o.ptrType||!o.ptr)&&fo("makeClassHandle requires ptr and ptrType");var d=!!o.smartPtrType,p=!!o.smartPtr;return d!==p&&fo("Both smartPtrType and smartPtr must be specified"),o.count={value:1},Qs(Object.create(a,{$$:{value:o,writable:!0}}))};function ld(a){var o=this.getPointee(a);if(!o)return this.destructor(a),null;var d=Wm(this.registeredClass,o);if(d!==void 0){if(d.$$.count.value===0)return d.$$.ptr=o,d.$$.smartPtr=a,d.clone();var p=d.clone();return this.destructor(a),p}function x(){return this.isSmartPointer?po(this.registeredClass.instancePrototype,{ptrType:this.pointeeType,ptr:o,smartPtrType:this,smartPtr:a}):po(this.registeredClass.instancePrototype,{ptrType:this,ptr:a})}var w=this.registeredClass.getActualType(o),I=cd[w];if(!I)return x.call(this);var D;this.isConst?D=I.constPointerType:D=I.pointerType;var k=od(o,this.registeredClass,D.registeredClass);return k===null?x.call(this):this.isSmartPointer?po(D.registeredClass.instancePrototype,{ptrType:D,ptr:k,smartPtrType:this,smartPtr:a}):po(D.registeredClass.instancePrototype,{ptrType:D,ptr:k})}var Qs=a=>typeof FinalizationRegistry>"u"?(Qs=o=>o,a):(Pl=new FinalizationRegistry(o=>{console.warn(o.leakWarning),ad(o.$$)}),Qs=o=>{var d=o.$$,p=!!d.smartPtr;if(p){var x={$$:d},w=d.ptrType.registeredClass,I=new Error(`Embind found a leaked C++ instance ${w.name} <${ye(d.ptr)}>.
We'll free it automatically in this case, but this functionality is not reliable across various environments.
Make sure to invoke .delete() manually once you're done with the instance instead.
Originally allocated`);"captureStackTrace"in Error&&Error.captureStackTrace(I,ld),x.leakWarning=I.stack.replace(/^Error: /,""),Pl.register(o,x,o)}return o},sd=o=>Pl.unregister(o),Qs(a)),mo=[],Xm=()=>{for(;mo.length;){var a=mo.pop();a.$$.deleteScheduled=!1,a.delete()}},ud,jm=()=>{let a=go.prototype;Object.assign(a,{isAliasOf(d){if(!(this instanceof go)||!(d instanceof go))return!1;var p=this.$$.ptrType.registeredClass,x=this.$$.ptr;d.$$=d.$$;for(var w=d.$$.ptrType.registeredClass,I=d.$$.ptr;p.baseClass;)x=p.upcast(x),p=p.baseClass;for(;w.baseClass;)I=w.upcast(I),w=w.baseClass;return p===w&&x===I},clone(){if(this.$$.ptr||Cl(this),this.$$.preservePointerOnDelete)return this.$$.count.value+=1,this;var d=Qs(Object.create(Object.getPrototypeOf(this),{$$:{value:zm(this.$$)}}));return d.$$.count.value+=1,d.$$.deleteScheduled=!1,d},delete(){this.$$.ptr||Cl(this),this.$$.deleteScheduled&&!this.$$.preservePointerOnDelete&&Tt("Object already scheduled for deletion"),sd(this),ad(this.$$),this.$$.preservePointerOnDelete||(this.$$.smartPtr=void 0,this.$$.ptr=void 0)},isDeleted(){return!this.$$.ptr},deleteLater(){return this.$$.ptr||Cl(this),this.$$.deleteScheduled&&!this.$$.preservePointerOnDelete&&Tt("Object already scheduled for deletion"),mo.push(this),mo.length===1&&ud&&ud(Xm),this.$$.deleteScheduled=!0,this}});let o=Symbol.dispose;o&&(a[o]=a.delete)};function go(){}var _o=(a,o)=>Object.defineProperty(o,"name",{value:a}),Il=(a,o,d)=>{if(a[o].overloadTable===void 0){var p=a[o];a[o]=function(...x){return a[o].overloadTable.hasOwnProperty(x.length)||Tt(`Function '${d}' called with an invalid number of arguments (${x.length}) - expects one of (${a[o].overloadTable})!`),a[o].overloadTable[x.length].apply(this,x)},a[o].overloadTable=[],a[o].overloadTable[p.argCount]=p}},Ll=(a,o,d)=>{t.hasOwnProperty(a)?((d===void 0||t[a].overloadTable!==void 0&&t[a].overloadTable[d]!==void 0)&&Tt(`Cannot register public name '${a}' twice`),Il(t,a,a),t[a].overloadTable.hasOwnProperty(d)&&Tt(`Cannot register multiple overloads of a function with the same number of arguments (${d})!`),t[a].overloadTable[d]=o):(t[a]=o,t[a].argCount=d)},Km=48,$m=57,Ym=a=>{T(typeof a=="string"),a=a.replace(/[^a-zA-Z0-9_]/g,"$");var o=a.charCodeAt(0);return o>=Km&&o<=$m?`_${a}`:a};function Jm(a,o,d,p,x,w,I,D){this.name=a,this.constructor=o,this.instancePrototype=d,this.rawDestructor=p,this.baseClass=x,this.getActualType=w,this.upcast=I,this.downcast=D,this.pureVirtualFunctions=[]}var vo=(a,o,d)=>{for(;o!==d;)o.upcast||Tt(`Expected null or instance of ${d.name}, got an instance of ${o.name}`),a=o.upcast(a),o=o.baseClass;return a};function Zm(a,o){if(o===null)return this.isReference&&Tt(`null is not a valid ${this.name}`),0;o.$$||Tt(`Cannot pass "${_r(o)}" as a ${this.name}`),o.$$.ptr||Tt(`Cannot pass deleted object as a pointer of type ${this.name}`);var d=o.$$.ptrType.registeredClass,p=vo(o.$$.ptr,d,this.registeredClass);return p}function Qm(a,o){var d;if(o===null)return this.isReference&&Tt(`null is not a valid ${this.name}`),this.isSmartPointer?(d=this.rawConstructor(),a!==null&&a.push(this.rawDestructor,d),d):0;(!o||!o.$$)&&Tt(`Cannot pass "${_r(o)}" as a ${this.name}`),o.$$.ptr||Tt(`Cannot pass deleted object as a pointer of type ${this.name}`),!this.isConst&&o.$$.ptrType.isConst&&Tt(`Cannot convert argument of type ${o.$$.smartPtrType?o.$$.smartPtrType.name:o.$$.ptrType.name} to parameter type ${this.name}`);var p=o.$$.ptrType.registeredClass;if(d=vo(o.$$.ptr,p,this.registeredClass),this.isSmartPointer)switch(o.$$.smartPtr===void 0&&Tt("Passing raw pointer to smart pointer is illegal"),this.sharingPolicy){case 0:o.$$.smartPtrType===this?d=o.$$.smartPtr:Tt(`Cannot convert argument of type ${o.$$.smartPtrType?o.$$.smartPtrType.name:o.$$.ptrType.name} to parameter type ${this.name}`);break;case 1:d=o.$$.smartPtr;break;case 2:if(o.$$.smartPtrType===this)d=o.$$.smartPtr;else{var x=o.clone();d=this.rawShare(d,rn.toHandle(()=>x.delete())),a!==null&&a.push(this.rawDestructor,d)}break;default:Tt("Unsupporting sharing policy")}return d}function eg(a,o){if(o===null)return this.isReference&&Tt(`null is not a valid ${this.name}`),0;o.$$||Tt(`Cannot pass "${_r(o)}" as a ${this.name}`),o.$$.ptr||Tt(`Cannot pass deleted object as a pointer of type ${this.name}`),o.$$.ptrType.isConst&&Tt(`Cannot convert argument of type ${o.$$.ptrType.name} to parameter type ${this.name}`);var d=o.$$.ptrType.registeredClass,p=vo(o.$$.ptr,d,this.registeredClass);return p}function bo(a){return this.fromWireType(ce[a>>2])}var tg=()=>{Object.assign(xo.prototype,{getPointee(a){return this.rawGetPointee&&(a=this.rawGetPointee(a)),a},destructor(a){this.rawDestructor?.(a)},argPackAdvance:di,readValueFromPointer:bo,fromWireType:ld})};function xo(a,o,d,p,x,w,I,D,k,Z,re){this.name=a,this.registeredClass=o,this.isReference=d,this.isConst=p,this.isSmartPointer=x,this.pointeeType=w,this.sharingPolicy=I,this.rawGetPointee=D,this.rawConstructor=k,this.rawShare=Z,this.rawDestructor=re,!x&&o.baseClass===void 0?p?(this.toWireType=Zm,this.destructorFunction=null):(this.toWireType=eg,this.destructorFunction=null):this.toWireType=Qm}var hd=(a,o,d)=>{t.hasOwnProperty(a)||fo("Replacing nonexistent public symbol"),t[a].overloadTable!==void 0&&d!==void 0?t[a].overloadTable[d]=o:(t[a]=o,t[a].argCount=d)},dd=[],yo,Re=a=>{var o=dd[a];return o||(dd[a]=o=yo.get(a)),T(yo.get(a)==o,"JavaScript-side Wasm function table mirror is out of date!"),o},fi=(a,o,d=!1)=>{T(!d,"Async bindings are only supported with JSPI."),a=Dt(a);function p(){var w=Re(o);return w}var x=p();return typeof x!="function"&&Tt(`unknown function pointer with signature ${a}: ${o}`),x};class ng extends Error{}var fd=a=>{var o=Id(a),d=Dt(o);return ii(o),d},vr=(a,o)=>{var d=[],p={};function x(w){if(!p[w]&&!Vt[w]){if(Rn[w]){Rn[w].forEach(x);return}d.push(w),p[w]=!0}}throw o.forEach(x),new ng(`${a}: `+d.map(fd).join([", "]))},ni=(a,o,d)=>{a.forEach(D=>Rn[D]=o);function p(D){var k=d(D);k.length!==a.length&&fo("Mismatched type converter count");for(var Z=0;Z<a.length;++Z)Xn(a[Z],k[Z])}var x=new Array(o.length),w=[],I=0;o.forEach((D,k)=>{Vt.hasOwnProperty(D)?x[k]=Vt[D]:(w.push(D),Lt.hasOwnProperty(D)||(Lt[D]=[]),Lt[D].push(()=>{x[k]=Vt[D],++I,I===w.length&&p(x)}))}),w.length===0&&p(x)},ig=(a,o,d,p,x,w,I,D,k,Z,re,fe,ve)=>{re=Dt(re),w=fi(x,w),D&&=fi(I,D),Z&&=fi(k,Z),ve=fi(fe,ve);var be=Ym(re);Ll(be,function(){vr(`Cannot construct ${re} due to unbound types`,[p])}),ni([a,o,d],p?[p]:[],Me=>{Me=Me[0];var tt,vt;p?(tt=Me.registeredClass,vt=tt.instancePrototype):vt=go.prototype;var gt=_o(re,function(...Ut){if(Object.getPrototypeOf(this)!==Ht)throw new nr(`Use 'new' to construct ${re}`);if(Rt.constructor_body===void 0)throw new nr(`${re} has no accessible constructor`);var mi=Rt.constructor_body[Ut.length];if(mi===void 0)throw new nr(`Tried to invoke ctor of ${re} with invalid number of parameters (${Ut.length}) - expected (${Object.keys(Rt.constructor_body).toString()}) parameters instead!`);return mi.apply(this,Ut)}),Ht=Object.create(vt,{constructor:{value:gt}});gt.prototype=Ht;var Rt=new Jm(re,gt,Ht,ve,tt,w,D,Z);Rt.baseClass&&(Rt.baseClass.__derivedClasses??=[],Rt.baseClass.__derivedClasses.push(Rt));var vn=new xo(re,Rt,!0,!1,!1),en=new xo(re+"*",Rt,!1,!1,!1),yn=new xo(re+" const*",Rt,!1,!0,!1);return cd[a]={pointerType:en,constPointerType:yn},hd(be,gt),[vn,en,yn]})},Dl=a=>{for(;a.length;){var o=a.pop(),d=a.pop();d(o)}};function pd(a){for(var o=1;o<a.length;++o)if(a[o]!==null&&a[o].destructorFunction===void 0)return!0;return!1}function rg(a,o,d,p,x){if(a<o||a>d){var w=o==d?o:`${o} to ${d}`;x(`function ${p} called with ${a} arguments, expected ${w}`)}}function sg(a,o,d,p){var x=pd(a),w=a.length-2,I=[],D=["fn"];o&&D.push("thisWired");for(var k=0;k<w;++k)I.push(`arg${k}`),D.push(`arg${k}Wired`);I=I.join(","),D=D.join(",");var Z=`return function (${I}) {
`;Z+=`checkArgCount(arguments.length, minArgs, maxArgs, humanName, throwBindingError);
`,x&&(Z+=`var destructors = [];
`);var re=x?"destructors":"null",fe=["humanName","throwBindingError","invoker","fn","runDestructors","retType","classParam"];o&&(Z+=`var thisWired = classParam['toWireType'](${re}, this);
`);for(var k=0;k<w;++k)Z+=`var arg${k}Wired = argType${k}['toWireType'](${re}, arg${k});
`,fe.push(`argType${k}`);if(Z+=(d||p?"var rv = ":"")+`invoker(${D});
`,x)Z+=`runDestructors(destructors);
`;else for(var k=o?1:2;k<a.length;++k){var ve=k===1?"thisWired":"arg"+(k-2)+"Wired";a[k].destructorFunction!==null&&(Z+=`${ve}_dtor(${ve});
`,fe.push(`${ve}_dtor`))}return d&&(Z+=`var ret = retType['fromWireType'](rv);
return ret;
`),Z+=`}
`,fe.push("checkArgCount","minArgs","maxArgs"),Z=`if (arguments.length !== ${fe.length}){ throw new Error(humanName + "Expected ${fe.length} closure arguments " + arguments.length + " given."); }
${Z}`,[fe,Z]}function ag(a){for(var o=a.length-2,d=a.length-1;d>=2&&a[d].optional;--d)o--;return o}function So(a,o,d,p,x,w){var I=o.length;I<2&&Tt("argTypes array size mismatch! Must at least get return value and 'this' types!"),T(!w,"Async bindings are only supported with JSPI.");for(var D=o[1]!==null&&d!==null,k=pd(o),Z=o[0].name!=="void",re=I-2,fe=ag(o),ve=[a,Tt,p,x,Dl,o[0],o[1]],be=0;be<I-2;++be)ve.push(o[be+2]);if(!k)for(var be=D?1:2;be<o.length;++be)o[be].destructorFunction!==null&&ve.push(o[be].destructorFunction);ve.push(rg,fe,re);let[Me,tt]=sg(o,D,Z,w);var vt=new Function(...Me,tt)(...ve);return _o(a,vt)}var Mo=(a,o)=>{for(var d=[],p=0;p<a;p++)d.push(ce[o+p*4>>2]);return d},Fl=a=>{a=a.trim();let o=a.indexOf("(");return o===-1?a:(T(a.endsWith(")"),"Parentheses for argument names should match."),a.slice(0,o))},og=(a,o,d,p,x,w,I,D,k)=>{var Z=Mo(d,p);o=Dt(o),o=Fl(o),w=fi(x,w,D),ni([],[a],re=>{re=re[0];var fe=`${re.name}.${o}`;function ve(){vr(`Cannot call ${fe} due to unbound types`,Z)}o.startsWith("@@")&&(o=Symbol[o.substring(2)]);var be=re.registeredClass.constructor;return be[o]===void 0?(ve.argCount=d-1,be[o]=ve):(Il(be,o,fe),be[o].overloadTable[d-1]=ve),ni([],Z,Me=>{var tt=[Me[0],null].concat(Me.slice(1)),vt=So(fe,tt,null,w,I,D);if(be[o].overloadTable===void 0?(vt.argCount=d-1,be[o]=vt):be[o].overloadTable[d-1]=vt,re.registeredClass.__derivedClasses)for(let gt of re.registeredClass.__derivedClasses)gt.constructor.hasOwnProperty(o)||(gt.constructor[o]=vt);return[]}),[]})},cg=(a,o,d,p,x,w)=>{T(o>0);var I=Mo(o,d);x=fi(p,x),ni([],[a],D=>{D=D[0];var k=`constructor ${D.name}`;if(D.registeredClass.constructor_body===void 0&&(D.registeredClass.constructor_body=[]),D.registeredClass.constructor_body[o-1]!==void 0)throw new nr(`Cannot register multiple constructors with identical number of parameters (${o-1}) for class '${D.name}'! Overload resolution is currently only performed using the parameter count, not actual type info!`);return D.registeredClass.constructor_body[o-1]=()=>{vr(`Cannot construct ${D.name} due to unbound types`,I)},ni([],I,Z=>(Z.splice(1,0,null),D.registeredClass.constructor_body[o-1]=So(k,Z,null,x,w),[])),[]})},lg=(a,o,d,p,x,w,I,D,k,Z)=>{var re=Mo(d,p);o=Dt(o),o=Fl(o),w=fi(x,w,k),ni([],[a],fe=>{fe=fe[0];var ve=`${fe.name}.${o}`;o.startsWith("@@")&&(o=Symbol[o.substring(2)]),D&&fe.registeredClass.pureVirtualFunctions.push(o);function be(){vr(`Cannot call ${ve} due to unbound types`,re)}var Me=fe.registeredClass.instancePrototype,tt=Me[o];return tt===void 0||tt.overloadTable===void 0&&tt.className!==fe.name&&tt.argCount===d-2?(be.argCount=d-2,be.className=fe.name,Me[o]=be):(Il(Me,o,ve),Me[o].overloadTable[d-2]=be),ni([],re,vt=>{var gt=So(ve,vt,fe,w,I,k);return Me[o].overloadTable===void 0?(gt.argCount=d-2,Me[o]=gt):Me[o].overloadTable[d-2]=gt,[]}),[]})},md=(a,o,d)=>(a instanceof Object||Tt(`${d} with invalid "this": ${a}`),a instanceof o.registeredClass.constructor||Tt(`${d} incompatible with "this" of type ${a.constructor.name}`),a.$$.ptr||Tt(`cannot call emscripten binding method ${d} on deleted object`),vo(a.$$.ptr,a.$$.ptrType.registeredClass,o.registeredClass)),ug=(a,o,d,p,x,w,I,D,k,Z)=>{o=Dt(o),x=fi(p,x),ni([],[a],re=>{re=re[0];var fe=`${re.name}.${o}`,ve={get(){vr(`Cannot access ${fe} due to unbound types`,[d,I])},enumerable:!0,configurable:!0};return k?ve.set=()=>vr(`Cannot access ${fe} due to unbound types`,[d,I]):ve.set=be=>Tt(fe+" is a read-only property"),Object.defineProperty(re.registeredClass.instancePrototype,o,ve),ni([],k?[d,I]:[d],be=>{var Me=be[0],tt={get(){var gt=md(this,re,fe+" getter");return Me.fromWireType(x(w,gt))},enumerable:!0};if(k){k=fi(D,k);var vt=be[1];tt.set=function(gt){var Ht=md(this,re,fe+" setter"),Rt=[];k(Z,Ht,vt.toWireType(Rt,gt)),Dl(Rt)}}return Object.defineProperty(re.registeredClass.instancePrototype,o,tt),[]}),[]})},hg=(a,o,d)=>{a=Dt(a),ni([],[o],p=>(p=p[0],t[a]=p.fromWireType(d),[]))},gd=[],pi=[0,1,,1,null,1,!0,1,!1,1],Nl=a=>{a>9&&--pi[a+1]===0&&(T(pi[a]!==void 0,"Decref for unallocated handle."),pi[a]=void 0,gd.push(a))},rn={toValue:a=>(a||Tt(`Cannot use deleted val. handle = ${a}`),T(a===2||pi[a]!==void 0&&a%2===0,`invalid handle: ${a}`),pi[a]),toHandle:a=>{switch(a){case void 0:return 2;case null:return 4;case!0:return 6;case!1:return 8;default:{let o=gd.pop()||pi.length;return pi[o]=a,pi[o+1]=1,o}}}},_d={name:"emscripten::val",fromWireType:a=>{var o=rn.toValue(a);return Nl(a),o},toWireType:(a,o)=>rn.toHandle(o),argPackAdvance:di,readValueFromPointer:bo,destructorFunction:null},vd=a=>Xn(a,_d),dg=(a,o,d)=>{switch(o){case 1:return d?function(p){return this.fromWireType(He[p])}:function(p){return this.fromWireType(Ce[p])};case 2:return d?function(p){return this.fromWireType(de[p>>1])}:function(p){return this.fromWireType(oe[p>>1])};case 4:return d?function(p){return this.fromWireType(j[p>>2])}:function(p){return this.fromWireType(ce[p>>2])};default:throw new TypeError(`invalid integer width (${o}): ${a}`)}},fg=(a,o,d,p)=>{o=Dt(o);function x(){}x.values={},Xn(a,{name:o,constructor:x,fromWireType:function(w){return this.constructor.values[w]},toWireType:(w,I)=>I.value,argPackAdvance:di,readValueFromPointer:dg(o,d,p),destructorFunction:null}),Ll(o,x)},ea=(a,o)=>{var d=Vt[a];return d===void 0&&Tt(`${o} has unknown type ${fd(a)}`),d},pg=(a,o,d)=>{var p=ea(a,"enum");o=Dt(o);var x=p.constructor,w=Object.create(p.constructor.prototype,{value:{value:d},constructor:{value:_o(`${p.name}_${o}`,function(){})}});x.values[d]=w,x[o]=w},mg=(a,o)=>{switch(o){case 4:return function(d){return this.fromWireType(pe[d>>2])};case 8:return function(d){return this.fromWireType(Ie[d>>3])};default:throw new TypeError(`invalid float width (${o}): ${a}`)}},gg=(a,o,d)=>{o=Dt(o),Xn(a,{name:o,fromWireType:p=>p,toWireType:(p,x)=>{if(typeof x!="number"&&typeof x!="boolean")throw new TypeError(`Cannot convert ${_r(x)} to ${this.name}`);return x},argPackAdvance:di,readValueFromPointer:mg(o,d),destructorFunction:null})},_g=(a,o,d,p,x,w,I,D)=>{var k=Mo(o,d);a=Dt(a),a=Fl(a),x=fi(p,x,I),Ll(a,function(){vr(`Cannot call ${a} due to unbound types`,k)},o-1),ni([],k,Z=>{var re=[Z[0],null].concat(Z.slice(1));return hd(a,So(a,re,null,x,w,I),o-1),[]})},vg=(a,o,d,p,x)=>{o=Dt(o);let w=p===0,I=k=>k;if(w){var D=32-8*d;I=k=>k<<D>>>D,x=I(x)}Xn(a,{name:o,fromWireType:I,toWireType:(k,Z)=>{if(typeof Z!="number"&&typeof Z!="boolean")throw new TypeError(`Cannot convert "${_r(Z)}" to ${o}`);return rd(o,Z,p,x),Z},argPackAdvance:di,readValueFromPointer:id(o,d,p!==0),destructorFunction:null})},bg=(a,o,d)=>{var p=[Int8Array,Uint8Array,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array,BigInt64Array,BigUint64Array],x=p[o];function w(I){var D=ce[I>>2],k=ce[I+4>>2];return new x(He.buffer,k,D)}d=Dt(d),Xn(a,{name:d,fromWireType:w,argPackAdvance:di,readValueFromPointer:w},{ignoreDuplicateRegistrations:!0})},xg=Object.assign({optional:!0},_d),yg=(a,o)=>{Xn(a,xg)},br=(a,o,d)=>(T(typeof d=="number","stringToUTF8(str, outPtr, maxBytesToWrite) is missing the third parameter that specifies the length of the output buffer!"),Zs(a,Ce,o,d)),Sg=(a,o)=>{o=Dt(o);var d=!0;Xn(a,{name:o,fromWireType(p){var x=ce[p>>2],w=p+4,I;if(d)for(var D=w,k=0;k<=x;++k){var Z=w+k;if(k==x||Ce[Z]==0){var re=Z-D,fe=at(D,re);I===void 0?I=fe:(I+="\0",I+=fe),D=Z+1}}else{for(var ve=new Array(x),k=0;k<x;++k)ve[k]=String.fromCharCode(Ce[w+k]);I=ve.join("")}return ii(p),I},toWireType(p,x){x instanceof ArrayBuffer&&(x=new Uint8Array(x));var w,I=typeof x=="string";I||ArrayBuffer.isView(x)&&x.BYTES_PER_ELEMENT==1||Tt("Cannot pass non-string to std::string"),d&&I?w=tr(x):w=x.length;var D=Bl(4+w+1),k=D+4;if(ce[D>>2]=w,I)if(d)br(x,k,w+1);else for(var Z=0;Z<w;++Z){var re=x.charCodeAt(Z);re>255&&(ii(D),Tt("String has UTF-16 code units that do not fit in 8 bits")),Ce[k+Z]=re}else Ce.set(x,k);return p!==null&&p.push(ii,D),D},argPackAdvance:di,readValueFromPointer:bo,destructorFunction(p){ii(p)}})},bd=typeof TextDecoder<"u"?new TextDecoder("utf-16le"):void 0,Mg=(a,o)=>{T(a%2==0,"Pointer passed to UTF16ToString must be aligned to two bytes!");for(var d=a>>1,p=d+o/2,x=d;!(x>=p)&&oe[x];)++x;if(x-d>16&&bd)return bd.decode(oe.subarray(d,x));for(var w="",I=d;!(I>=p);++I){var D=oe[I];if(D==0)break;w+=String.fromCharCode(D)}return w},wg=(a,o,d)=>{if(T(o%2==0,"Pointer passed to stringToUTF16 must be aligned to two bytes!"),T(typeof d=="number","stringToUTF16(str, outPtr, maxBytesToWrite) is missing the third parameter that specifies the length of the output buffer!"),d??=2147483647,d<2)return 0;d-=2;for(var p=o,x=d<a.length*2?d/2:a.length,w=0;w<x;++w){var I=a.charCodeAt(w);de[o>>1]=I,o+=2}return de[o>>1]=0,o-p},Eg=a=>a.length*2,Tg=(a,o)=>{T(a%4==0,"Pointer passed to UTF32ToString must be aligned to four bytes!");for(var d="",p=0;!(p>=o/4);p++){var x=j[a+p*4>>2];if(!x)break;d+=String.fromCodePoint(x)}return d},Ag=(a,o,d)=>{if(T(o%4==0,"Pointer passed to stringToUTF32 must be aligned to four bytes!"),T(typeof d=="number","stringToUTF32(str, outPtr, maxBytesToWrite) is missing the third parameter that specifies the length of the output buffer!"),d??=2147483647,d<4)return 0;for(var p=o,x=p+d-4,w=0;w<a.length;++w){var I=a.codePointAt(w);if(I>65535&&w++,j[o>>2]=I,o+=4,o+4>x)break}return j[o>>2]=0,o-p},Rg=a=>{for(var o=0,d=0;d<a.length;++d){var p=a.codePointAt(d);p>65535&&d++,o+=4}return o},Cg=(a,o,d)=>{d=Dt(d);var p,x,w,I;o===2?(p=Mg,x=wg,I=Eg,w=D=>oe[D>>1]):o===4&&(p=Tg,x=Ag,I=Rg,w=D=>ce[D>>2]),Xn(a,{name:d,fromWireType:D=>{for(var k=ce[D>>2],Z,re=D+4,fe=0;fe<=k;++fe){var ve=D+4+fe*o;if(fe==k||w(ve)==0){var be=ve-re,Me=p(re,be);Z===void 0?Z=Me:(Z+="\0",Z+=Me),re=ve+o}}return ii(D),Z},toWireType:(D,k)=>{typeof k!="string"&&Tt(`Cannot pass non-string to C++ string type ${d}`);var Z=I(k),re=Bl(4+Z+o);return ce[re>>2]=Z/o,x(k,re+4,Z+o),D!==null&&D.push(ii,re),re},argPackAdvance:di,readValueFromPointer:bo,destructorFunction(D){ii(D)}})},Pg=(a,o)=>{vd(a)},Ig=(a,o)=>{o=Dt(o),Xn(a,{isVoid:!0,name:o,argPackAdvance:0,fromWireType:()=>{},toWireType:(d,p)=>{}})},Lg=()=>{throw new z},xd=(a,o,d)=>{var p=[],x=a.toWireType(p,d);return p.length&&(ce[o>>2]=rn.toHandle(p)),x},Dg=(a,o,d)=>(a=rn.toValue(a),o=ea(o,"emval::as"),xd(o,d,a)),Fg=(a,o)=>(a=rn.toValue(a),o=ea(o,"emval::as"),o.toWireType(null,a)),wo=[],Ng=(a,o,d,p)=>(a=wo[a],o=rn.toValue(o),a(null,o,d,p)),Ug={},Ul=a=>{var o=Ug[a];return o===void 0?Dt(a):o},Og=(a,o,d,p,x)=>(a=wo[a],o=rn.toValue(o),d=Ul(d),a(o,o[d],p,x)),yd=()=>globalThis,kg=a=>a===0?rn.toHandle(yd()):(a=Ul(a),rn.toHandle(yd()[a])),Bg=a=>{var o=wo.length;return wo.push(a),o},zg=(a,o)=>{for(var d=new Array(a),p=0;p<a;++p)d[p]=ea(ce[o+p*4>>2],`parameter ${p}`);return d},Gg=(a,o,d)=>{var p=zg(a,o),x=p.shift();a--;var w=`return function (obj, func, destructorsRef, args) {
`,I=0,D=[];d===0&&D.push("obj");for(var k=["retType"],Z=[x],re=0;re<a;++re)D.push(`arg${re}`),k.push(`argType${re}`),Z.push(p[re]),w+=`  var arg${re} = argType${re}.readValueFromPointer(args${I?"+"+I:""});
`,I+=p[re].argPackAdvance;var fe=d===1?"new func":"func.call";w+=`  var rv = ${fe}(${D.join(", ")});
`,x.isVoid||(k.push("emval_returnValue"),Z.push(xd),w+=`  return emval_returnValue(retType, destructorsRef, rv);
`),w+=`};
`;var ve=new Function(...k,w)(...Z),be=`methodCaller<(${p.map(Me=>Me.name).join(", ")}) => ${x.name}>`;return Bg(_o(be,ve))},Hg=(a,o)=>(a=rn.toValue(a),o=rn.toValue(o),rn.toHandle(a[o])),Vg=a=>{a>9&&(pi[a+1]+=1)},Wg=a=>(a=rn.toValue(a),typeof a=="number"),qg=a=>(a=rn.toValue(a),typeof a=="string"),Xg=()=>rn.toHandle([]),jg=a=>rn.toHandle(Ul(a)),Kg=a=>{var o=rn.toValue(a);Dl(o),Nl(a)},$g=(a,o)=>{a=ea(a,"_emval_take_value");var d=a.readValueFromPointer(o);return rn.toHandle(d)},Yg=a=>{throw a=rn.toValue(a),a},Jg=a=>a%4===0&&(a%100!==0||a%400===0),Zg=[0,31,60,91,121,152,182,213,244,274,305,335],Qg=[0,31,59,90,120,151,181,212,243,273,304,334],Sd=a=>{var o=Jg(a.getFullYear()),d=o?Zg:Qg,p=d[a.getMonth()]+a.getDate()-1;return p},e0=9007199254740992,t0=-9007199254740992,Ol=a=>a<t0||a>e0?NaN:Number(a);function n0(a,o){a=Ol(a);var d=new Date(a*1e3);j[o>>2]=d.getSeconds(),j[o+4>>2]=d.getMinutes(),j[o+8>>2]=d.getHours(),j[o+12>>2]=d.getDate(),j[o+16>>2]=d.getMonth(),j[o+20>>2]=d.getFullYear()-1900,j[o+24>>2]=d.getDay();var p=Sd(d)|0;j[o+28>>2]=p,j[o+36>>2]=-(d.getTimezoneOffset()*60);var x=new Date(d.getFullYear(),0,1),w=new Date(d.getFullYear(),6,1).getTimezoneOffset(),I=x.getTimezoneOffset(),D=(w!=I&&d.getTimezoneOffset()==Math.min(I,w))|0;j[o+32>>2]=D}var i0=function(a){var o=(()=>{var d=new Date(j[a+20>>2]+1900,j[a+16>>2],j[a+12>>2],j[a+8>>2],j[a+4>>2],j[a>>2],0),p=j[a+32>>2],x=d.getTimezoneOffset(),w=new Date(d.getFullYear(),0,1),I=new Date(d.getFullYear(),6,1).getTimezoneOffset(),D=w.getTimezoneOffset(),k=Math.min(D,I);if(p<0)j[a+32>>2]=+(I!=D&&k==x);else if(p>0!=(k==x)){var Z=Math.max(D,I),re=p>0?k:Z;d.setTime(d.getTime()+(re-x)*6e4)}j[a+24>>2]=d.getDay();var fe=Sd(d)|0;j[a+28>>2]=fe,j[a>>2]=d.getSeconds(),j[a+4>>2]=d.getMinutes(),j[a+8>>2]=d.getHours(),j[a+12>>2]=d.getDate(),j[a+16>>2]=d.getMonth(),j[a+20>>2]=d.getYear();var ve=d.getTime();return isNaN(ve)?-1:ve/1e3})();return BigInt(o)},r0=(a,o,d,p)=>{var x=new Date().getFullYear(),w=new Date(x,0,1),I=new Date(x,6,1),D=w.getTimezoneOffset(),k=I.getTimezoneOffset(),Z=Math.max(D,k);ce[a>>2]=Z*60,j[o>>2]=+(D!=k);var re=be=>{var Me=be>=0?"-":"+",tt=Math.abs(be),vt=String(Math.floor(tt/60)).padStart(2,"0"),gt=String(tt%60).padStart(2,"0");return`UTC${Me}${vt}${gt}`},fe=re(D),ve=re(k);T(fe),T(ve),T(tr(fe)<=16,`timezone name truncated to fit in TZNAME_MAX (${fe})`),T(tr(ve)<=16,`timezone name truncated to fit in TZNAME_MAX (${ve})`),k<D?(br(fe,d,17),br(ve,p,17)):(br(fe,p,17),br(ve,d,17))},Md=()=>performance.now(),wd=()=>Date.now(),s0=1,a0=a=>a>=0&&a<=3;function o0(a,o,d){if(o=Ol(o),!a0(a))return 28;var p;if(a===0)p=wd();else if(s0)p=Md();else return 52;var x=Math.round(p*1e3*1e3);return Oe[d>>3]=BigInt(x),0}var Eo=[],c0=(a,o)=>{T(Array.isArray(Eo)),T(o%16==0),Eo.length=0;for(var d;d=Ce[a++];){var p=String.fromCharCode(d),x=["d","f","i","p"];x.push("j"),T(x.includes(p),`Invalid character ${d}("${p}") in readEmAsmArgs! Use only [${x}], and do not specify "v" for void return argument.`);var w=d!=105;w&=d!=112,o+=w&&o%8?4:0,Eo.push(d==112?ce[o>>2]:d==106?Oe[o>>3]:d==105?j[o>>2]:Ie[o>>3]),o+=w?8:4}return Eo},l0=(a,o,d)=>{var p=c0(o,d);return T(Pd.hasOwnProperty(a),`No EM_ASM constant found at address ${a}.  The loaded WebAssembly file is likely out of sync with the generated JavaScript.`),Pd[a](...p)},u0=(a,o,d)=>l0(a,o,d),Ed=()=>2147483648,h0=()=>Ed(),d0=(a,o)=>(T(o,"alignment argument is required"),Math.ceil(a/o)*o),f0=a=>{var o=Ge.buffer,d=(a-o.byteLength+65535)/65536|0;try{return Ge.grow(d),mt(),1}catch(p){A(`growMemory: Attempted to grow heap from ${o.byteLength} bytes to ${a} bytes, but got error: ${p}`)}},p0=a=>{var o=Ce.length;a>>>=0,T(a>o);var d=Ed();if(a>d)return A(`Cannot enlarge memory, requested ${a} bytes, but the limit is ${d} bytes!`),!1;for(var p=1;p<=4;p*=2){var x=o*(1+.2/p);x=Math.min(x,a+100663296);var w=Math.min(d,d0(Math.max(a,x),65536)),I=f0(w);if(I)return!0}return A(`Failed to grow the heap from ${o} bytes to ${w} bytes, not enough memory!`),!1},kl={},m0=()=>h||"./this.program",ta=()=>{if(!ta.strings){var a=(typeof navigator=="object"&&navigator.language||"C").replace("-","_")+".UTF-8",o={USER:"web_user",LOGNAME:"web_user",PATH:"/",PWD:"/",HOME:"/home/web_user",LANG:a,_:m0()};for(var d in kl)kl[d]===void 0?delete o[d]:o[d]=kl[d];var p=[];for(var d in o)p.push(`${d}=${o[d]}`);ta.strings=p}return ta.strings},g0=(a,o)=>{var d=0,p=0;for(var x of ta()){var w=o+d;ce[a+p>>2]=w,d+=br(x,w,1/0)+1,p+=4}return 0},_0=(a,o)=>{var d=ta();ce[a>>2]=d.length;var p=0;for(var x of d)p+=tr(x)+1;return ce[o>>2]=p,0},Td=0,Ad=()=>me||Td>0,v0=a=>{S=a,Ad()||(t.onExit?.(a),P=!0),f(a,new ke(a))},b0=(a,o)=>{if(S=a,zv(),Ad()&&!o){var d=`program exited (with status: ${a}), but keepRuntimeAlive() is set (counter=${Td}) due to an async operation, so halting execution but not exiting the runtime or preventing further async execution (you can use emscripten_force_exit, if you want to force a true shutdown)`;Ee?.(d),A(d)}v0(a)},x0=b0;function y0(a){try{var o=st.getStreamFromFD(a);return C.close(o),0}catch(d){if(typeof C>"u"||d.name!=="ErrnoError")throw d;return d.errno}}var S0=(a,o,d,p)=>{for(var x=0,w=0;w<d;w++){var I=ce[o>>2],D=ce[o+4>>2];o+=8;var k=C.read(a,He,I,D,p);if(k<0)return-1;if(x+=k,k<D)break;typeof p<"u"&&(p+=k)}return x};function M0(a,o,d,p){try{var x=st.getStreamFromFD(a),w=S0(x,o,d);return ce[p>>2]=w,0}catch(I){if(typeof C>"u"||I.name!=="ErrnoError")throw I;return I.errno}}function w0(a,o,d,p){o=Ol(o);try{if(isNaN(o))return 61;var x=st.getStreamFromFD(a);return C.llseek(x,o,d),Oe[p>>3]=BigInt(x.position),x.getdents&&o===0&&d===0&&(x.getdents=null),0}catch(w){if(typeof C>"u"||w.name!=="ErrnoError")throw w;return w.errno}}var E0=(a,o,d,p)=>{for(var x=0,w=0;w<d;w++){var I=ce[o>>2],D=ce[o+4>>2];o+=8;var k=C.write(a,He,I,D,p);if(k<0)return-1;if(x+=k,k<D)break;typeof p<"u"&&(p+=k)}return x};function T0(a,o,d,p){try{var x=st.getStreamFromFD(a),w=E0(x,o,d);return ce[p>>2]=w,0}catch(I){if(typeof C>"u"||I.name!=="ErrnoError")throw I;return I.errno}}var A0=a=>a,R0=a=>{var o=t["_"+a];return T(o,"Cannot call unknown function "+a+", make sure it is exported"),o},C0=(a,o)=>{T(a.length>=0,"writeArrayToMemory array must have a length (should be an array or typed array)"),He.set(a,o)},To=a=>Ud(a),P0=a=>{var o=tr(a)+1,d=To(o);return br(a,d,o),d},Rd=(a,o,d,p,x)=>{var w={string:Me=>{var tt=0;return Me!=null&&Me!==0&&(tt=P0(Me)),tt},array:Me=>{var tt=To(Me.length);return C0(Me,tt),tt}};function I(Me){return o==="string"?at(Me):o==="boolean"?!!Me:Me}var D=R0(a),k=[],Z=0;if(T(o!=="array",'Return type should not be "array".'),p)for(var re=0;re<p.length;re++){var fe=w[d[re]];fe?(Z===0&&(Z=te()),k[re]=fe(p[re])):k[re]=p[re]}var ve=D(...k);function be(Me){return Z!==0&&Q(Z),I(Me)}return ve=be(ve),ve},I0=(a,o,d,p)=>(...x)=>Rd(a,o,d,x,p),L0=(...a)=>C.createPath(...a),D0=(...a)=>C.unlink(...a),F0=(...a)=>C.createLazyFile(...a),N0=(...a)=>C.createDevice(...a),U0=a=>Ao(a),O0=a=>Hl(a),k0=a=>{var o=te(),d=To(4),p=To(4);kd(a,d,p);var x=ce[d>>2],w=ce[p>>2],I=at(x);ii(x);var D;return w&&(D=at(w),ii(w)),Q(o),[I,D]},Cd=a=>k0(a);C.createPreloadedFile=ot,C.staticInit(),jm(),tg(),T(pi.length===10),t.noExitRuntime&&(me=t.noExitRuntime),t.preloadPlugins&&(Ve=t.preloadPlugins),t.print&&(R=t.print),t.printErr&&(A=t.printErr),t.wasmBinary&&(L=t.wasmBinary),G0(),t.arguments&&(u=t.arguments),t.thisProgram&&(h=t.thisProgram),T(typeof t.memoryInitializerPrefixURL>"u","Module.memoryInitializerPrefixURL option was removed, use Module.locateFile instead"),T(typeof t.pthreadMainPrefixURL>"u","Module.pthreadMainPrefixURL option was removed, use Module.locateFile instead"),T(typeof t.cdInitializerPrefixURL>"u","Module.cdInitializerPrefixURL option was removed, use Module.locateFile instead"),T(typeof t.filePackagePrefixURL>"u","Module.filePackagePrefixURL option was removed, use Module.locateFile instead"),T(typeof t.read>"u","Module.read option was removed"),T(typeof t.readAsync>"u","Module.readAsync option was removed (modify readAsync in JS)"),T(typeof t.readBinary>"u","Module.readBinary option was removed (modify readBinary in JS)"),T(typeof t.setWindowTitle>"u","Module.setWindowTitle option was removed (modify emscripten_set_window_title in JS)"),T(typeof t.TOTAL_MEMORY>"u","Module.TOTAL_MEMORY has been renamed Module.INITIAL_MEMORY"),T(typeof t.ENVIRONMENT>"u","Module.ENVIRONMENT has been deprecated. To force the environment, use the ENVIRONMENT compile-time option (for example, -sENVIRONMENT=web or -sENVIRONMENT=node)"),T(typeof t.STACK_SIZE>"u","STACK_SIZE can no longer be set at runtime.  Use -sSTACK_SIZE at link time"),T(typeof t.wasmMemory>"u","Use of `wasmMemory` detected.  Use -sIMPORTED_MEMORY to define wasmMemory externally"),T(typeof t.INITIAL_MEMORY>"u","Detected runtime INITIAL_MEMORY setting.  Use -sIMPORTED_MEMORY to define wasmMemory dynamically"),t.addRunDependency=Gt,t.removeRunDependency=kt,t.ccall=Rd,t.cwrap=I0,t.FS_createPreloadedFile=ot,t.FS_unlink=D0,t.FS_createPath=L0,t.FS_createDevice=N0,t.FS=C,t.FS_createDataFile=Ke,t.FS_createLazyFile=F0,t.MEMFS=Y;var B0=["writeI53ToI64","writeI53ToI64Clamped","writeI53ToI64Signaling","writeI53ToU64Clamped","writeI53ToU64Signaling","readI53FromI64","readI53FromU64","convertI32PairToI53","convertI32PairToI53Checked","convertU32PairToI53","getTempRet0","zeroMemory","withStackSave","inetPton4","inetNtop4","inetPton6","inetNtop6","readSockaddr","writeSockaddr","emscriptenLog","runMainThreadEmAsm","jstoi_q","autoResumeAudioContext","getDynCaller","dynCall","handleException","runtimeKeepalivePush","runtimeKeepalivePop","callUserCallback","maybeExit","asmjsMangle","HandleAllocator","getNativeTypeSize","addOnInit","addOnPostCtor","addOnPreMain","addOnExit","STACK_SIZE","STACK_ALIGN","POINTER_SIZE","ASSERTIONS","uleb128Encode","sigToWasmTypes","generateFuncType","convertJsFunctionToWasm","getEmptyTableSlot","updateTableMap","getFunctionAddress","addFunction","removeFunction","reallyNegative","unSign","strLen","reSign","formatString","intArrayToString","stringToAscii","stringToNewUTF8","registerKeyEventCallback","maybeCStringToJsString","findEventTarget","getBoundingClientRect","fillMouseEventData","registerMouseEventCallback","registerWheelEventCallback","registerUiEventCallback","registerFocusEventCallback","fillDeviceOrientationEventData","registerDeviceOrientationEventCallback","fillDeviceMotionEventData","registerDeviceMotionEventCallback","screenOrientation","fillOrientationChangeEventData","registerOrientationChangeEventCallback","fillFullscreenChangeEventData","registerFullscreenChangeEventCallback","JSEvents_requestFullscreen","JSEvents_resizeCanvasForFullscreen","registerRestoreOldStyle","hideEverythingExceptGivenElement","restoreHiddenElements","setLetterbox","softFullscreenResizeWebGLRenderTarget","doRequestFullscreen","fillPointerlockChangeEventData","registerPointerlockChangeEventCallback","registerPointerlockErrorEventCallback","requestPointerLock","fillVisibilityChangeEventData","registerVisibilityChangeEventCallback","registerTouchEventCallback","fillGamepadEventData","registerGamepadEventCallback","registerBeforeUnloadEventCallback","fillBatteryEventData","battery","registerBatteryEventCallback","setCanvasElementSize","getCanvasElementSize","jsStackTrace","getCallstack","convertPCtoSourceLocation","wasiRightsToMuslOFlags","wasiOFlagsToMuslOFlags","safeSetTimeout","setImmediateWrapped","safeRequestAnimationFrame","clearImmediateWrapped","registerPostMainLoop","registerPreMainLoop","getPromise","makePromise","idsToPromises","makePromiseCallback","Browser_asyncPrepareDataCounter","arraySum","addDays","getSocketFromFD","getSocketAddress","FS_mkdirTree","_setNetworkCallback","heapObjectForWebGLType","toTypedArrayIndex","webgl_enable_ANGLE_instanced_arrays","webgl_enable_OES_vertex_array_object","webgl_enable_WEBGL_draw_buffers","webgl_enable_WEBGL_multi_draw","webgl_enable_EXT_polygon_offset_clamp","webgl_enable_EXT_clip_control","webgl_enable_WEBGL_polygon_mode","emscriptenWebGLGet","computeUnpackAlignedImageSize","colorChannelsInGlTextureFormat","emscriptenWebGLGetTexPixelData","emscriptenWebGLGetUniform","webglGetUniformLocation","webglPrepareUniformLocationsBeforeFirstUse","webglGetLeftBracePos","emscriptenWebGLGetVertexAttrib","__glGetActiveAttribOrUniform","writeGLArray","registerWebGlEventCallback","runAndAbortIfError","ALLOC_NORMAL","ALLOC_STACK","allocate","writeStringToMemory","writeAsciiToMemory","demangle","stackTrace","getFunctionArgsName","createJsInvokerSignature","PureVirtualError","registerInheritedInstance","unregisterInheritedInstance","getInheritedInstanceCount","getLiveInheritedInstances","setDelayFunction","count_emval_handles"];B0.forEach(Le);var z0=["run","out","err","callMain","abort","wasmMemory","wasmExports","HEAPF32","HEAPF64","HEAP8","HEAPU8","HEAP16","HEAPU16","HEAP32","HEAPU32","HEAP64","HEAPU64","writeStackCookie","checkStackCookie","INT53_MAX","INT53_MIN","bigintToI53Checked","stackSave","stackRestore","stackAlloc","setTempRet0","ptrToString","exitJS","getHeapMax","growMemory","ENV","ERRNO_CODES","strError","DNS","Protocols","Sockets","timers","warnOnce","readEmAsmArgsArray","readEmAsmArgs","runEmAsmFunction","getExecutableName","keepRuntimeAlive","asyncLoad","alignMemory","mmapAlloc","wasmTable","getUniqueRunDependency","noExitRuntime","addOnPreRun","addOnPostRun","freeTableIndexes","functionsInTableMap","setValue","getValue","PATH","PATH_FS","UTF8Decoder","UTF8ArrayToString","UTF8ToString","stringToUTF8Array","stringToUTF8","lengthBytesUTF8","intArrayFromString","AsciiToString","UTF16Decoder","UTF16ToString","stringToUTF16","lengthBytesUTF16","UTF32ToString","stringToUTF32","lengthBytesUTF32","stringToUTF8OnStack","writeArrayToMemory","JSEvents","specialHTMLTargets","findCanvasEventTarget","currentFullscreenStrategy","restoreOldWindowedStyle","UNWIND_CACHE","ExitStatus","getEnvStrings","checkWasiClock","doReadv","doWritev","initRandomFill","randomFill","emSetImmediate","emClearImmediate_deps","emClearImmediate","promiseMap","uncaughtExceptionCount","exceptionLast","exceptionCaught","ExceptionInfo","findMatchingCatch","getExceptionMessageCommon","Browser","requestFullscreen","requestFullScreen","setCanvasSize","getUserMedia","createContext","getPreloadedImageData__data","wget","MONTH_DAYS_REGULAR","MONTH_DAYS_LEAP","MONTH_DAYS_REGULAR_CUMULATIVE","MONTH_DAYS_LEAP_CUMULATIVE","isLeapYear","ydayFromDate","SYSCALLS","preloadPlugins","FS_modeStringToFlags","FS_getMode","FS_stdin_getChar_buffer","FS_stdin_getChar","FS_readFile","FS_root","FS_mounts","FS_devices","FS_streams","FS_nextInode","FS_nameTable","FS_currentPath","FS_initialized","FS_ignorePermissions","FS_filesystems","FS_syncFSRequests","FS_readFiles","FS_lookupPath","FS_getPath","FS_hashName","FS_hashAddNode","FS_hashRemoveNode","FS_lookupNode","FS_createNode","FS_destroyNode","FS_isRoot","FS_isMountpoint","FS_isFile","FS_isDir","FS_isLink","FS_isChrdev","FS_isBlkdev","FS_isFIFO","FS_isSocket","FS_flagsToPermissionString","FS_nodePermissions","FS_mayLookup","FS_mayCreate","FS_mayDelete","FS_mayOpen","FS_checkOpExists","FS_nextfd","FS_getStreamChecked","FS_getStream","FS_createStream","FS_closeStream","FS_dupStream","FS_doSetAttr","FS_chrdev_stream_ops","FS_major","FS_minor","FS_makedev","FS_registerDevice","FS_getDevice","FS_getMounts","FS_syncfs","FS_mount","FS_unmount","FS_lookup","FS_mknod","FS_statfs","FS_statfsStream","FS_statfsNode","FS_create","FS_mkdir","FS_mkdev","FS_symlink","FS_rename","FS_rmdir","FS_readdir","FS_readlink","FS_stat","FS_fstat","FS_lstat","FS_doChmod","FS_chmod","FS_lchmod","FS_fchmod","FS_doChown","FS_chown","FS_lchown","FS_fchown","FS_doTruncate","FS_truncate","FS_ftruncate","FS_utime","FS_open","FS_close","FS_isClosed","FS_llseek","FS_read","FS_write","FS_mmap","FS_msync","FS_ioctl","FS_writeFile","FS_cwd","FS_chdir","FS_createDefaultDirectories","FS_createDefaultDevices","FS_createSpecialDirectories","FS_createStandardStreams","FS_staticInit","FS_init","FS_quit","FS_findObject","FS_analyzePath","FS_createFile","FS_forceLoadFile","FS_absolutePath","FS_createFolder","FS_createLink","FS_joinPath","FS_mmapAlloc","FS_standardizePath","TTY","PIPEFS","SOCKFS","tempFixedLengthArray","miniTempWebGLFloatBuffers","miniTempWebGLIntBuffers","GL","AL","GLUT","EGL","GLEW","IDBStore","SDL","SDL_gfx","allocateUTF8","allocateUTF8OnStack","print","printErr","jstoi_s","InternalError","BindingError","throwInternalError","throwBindingError","registeredTypes","awaitingDependencies","typeDependencies","tupleRegistrations","structRegistrations","sharedRegisterType","whenDependentTypesAreResolved","getTypeName","getFunctionName","heap32VectorToArray","requireRegisteredType","usesDestructorStack","checkArgCount","getRequiredArgCount","createJsInvoker","UnboundTypeError","GenericWireTypeSize","EmValType","EmValOptionalType","throwUnboundTypeError","ensureOverloadTable","exposePublicSymbol","replacePublicSymbol","createNamedFunction","embindRepr","registeredInstances","getBasestPointer","getInheritedInstance","registeredPointers","registerType","integerReadValueFromPointer","enumReadValueFromPointer","floatReadValueFromPointer","assertIntegerRange","readPointer","runDestructors","craftInvokerFunction","embind__requireFunction","genericPointerToWireType","constNoSmartPtrRawPointerToWireType","nonConstNoSmartPtrRawPointerToWireType","init_RegisteredPointer","RegisteredPointer","RegisteredPointer_fromWireType","runDestructor","releaseClassHandle","finalizationRegistry","detachFinalizer_deps","detachFinalizer","attachFinalizer","makeClassHandle","init_ClassHandle","ClassHandle","throwInstanceAlreadyDeleted","deletionQueue","flushPendingDeletes","delayFunction","RegisteredClass","shallowCopyInternalPointer","downcastPointer","upcastPointer","validateThis","char_0","char_9","makeLegalFunctionName","emval_freelist","emval_handles","emval_symbols","getStringOrSymbol","Emval","emval_get_global","emval_returnValue","emval_lookupTypes","emval_methodCallers","emval_addMethodCaller"];z0.forEach(Ye),t.incrementExceptionRefcount=U0,t.decrementExceptionRefcount=O0,t.getExceptionMessage=Cd;function G0(){ie("fetchSettings")}var Pd={704648:()=>{typeof t<"u"&&"mjDISABLESTRING mjENABLESTRING mjFRAMESTRING mjLABELSTRING mjRNDSTRING mjTIMERSTRING mjVISSTRING".split(" ").forEach(function(a){Object.defineProperty(t,a,{get:function(){return t["get_"+a]()},set:function(o){},enumerable:!0,configurable:!0})})}},Id=X("___getTypeName"),Bl=X("_malloc"),H0=X("___cxa_free_exception"),zl=X("_fflush"),ii=X("_free"),Gl=X("_emscripten_stack_get_end"),V0=X("_emscripten_stack_get_base"),Ld=X("_strerror"),Ae=X("_setThrew"),Dd=X("__emscripten_tempret_set"),Fd=X("_emscripten_stack_init"),W0=X("_emscripten_stack_get_free"),Nd=X("__emscripten_stack_restore"),Ud=X("__emscripten_stack_alloc"),Od=X("_emscripten_stack_get_current"),Hl=X("___cxa_decrement_exception_refcount"),Ao=X("___cxa_increment_exception_refcount"),kd=X("___get_exception_message"),Bd=X("___cxa_can_catch"),zd=X("___cxa_get_exception_ptr");function q0(a){Id=Pt("__getTypeName",1),Bl=Pt("malloc",1),H0=Pt("__cxa_free_exception",1),zl=Pt("fflush",1),ii=Pt("free",1),Gl=a.emscripten_stack_get_end,V0=a.emscripten_stack_get_base,Ld=Pt("strerror",1),Ae=Pt("setThrew",2),Dd=Pt("_emscripten_tempret_set",1),Fd=a.emscripten_stack_init,W0=a.emscripten_stack_get_free,Nd=a._emscripten_stack_restore,Ud=a._emscripten_stack_alloc,Od=a.emscripten_stack_get_current,Hl=Pt("__cxa_decrement_exception_refcount",1),Ao=Pt("__cxa_increment_exception_refcount",1),kd=Pt("__get_exception_message",3),Bd=Pt("__cxa_can_catch",3),zd=Pt("__cxa_get_exception_ptr",1)}var Gd={__assert_fail:Ze,__cxa_begin_catch:Zt,__cxa_current_primary_exception:kn,__cxa_end_catch:js,__cxa_find_matching_catch_2:Di,__cxa_find_matching_catch_3:Ks,__cxa_find_matching_catch_4:co,__cxa_rethrow:$s,__cxa_rethrow_primary_exception:$r,__cxa_throw:lo,__cxa_uncaught_exceptions:uo,__resumeException:gr,__syscall_dup3:gn,__syscall_fcntl64:It,__syscall_fstat64:Fi,__syscall_ioctl:_n,__syscall_lstat64:Yr,__syscall_newfstatat:hi,__syscall_openat:Ni,__syscall_stat64:At,_abort_js:nn,_embind_register_bigint:km,_embind_register_bool:Bm,_embind_register_class:ig,_embind_register_class_class_function:og,_embind_register_class_constructor:cg,_embind_register_class_function:lg,_embind_register_class_property:ug,_embind_register_constant:hg,_embind_register_emval:vd,_embind_register_enum:fg,_embind_register_enum_value:pg,_embind_register_float:gg,_embind_register_function:_g,_embind_register_integer:vg,_embind_register_memory_view:bg,_embind_register_optional:yg,_embind_register_std_string:Sg,_embind_register_std_wstring:Cg,_embind_register_user_type:Pg,_embind_register_void:Ig,_emscripten_throw_longjmp:Lg,_emval_as:Dg,_emval_as_int64:Fg,_emval_call:Ng,_emval_call_method:Og,_emval_decref:Nl,_emval_get_global:kg,_emval_get_method_caller:Gg,_emval_get_property:Hg,_emval_incref:Vg,_emval_is_number:Wg,_emval_is_string:qg,_emval_new_array:Xg,_emval_new_cstring:jg,_emval_run_destructors:Kg,_emval_take_value:$g,_emval_throw:Yg,_localtime_js:n0,_mktime_js:i0,_tzset_js:r0,clock_time_get:o0,emscripten_asm_const_int:u0,emscripten_date_now:wd,emscripten_get_heap_max:h0,emscripten_get_now:Md,emscripten_resize_heap:p0,environ_get:g0,environ_sizes_get:_0,exit:x0,fd_close:y0,fd_read:M0,fd_seek:w0,fd_write:T0,invoke_ddd:Av,invoke_dddi:O_,invoke_dddidi:k_,invoke_ddidi:U_,invoke_di:B_,invoke_didd:_v,invoke_dii:A_,invoke_diii:a_,invoke_diiii:N_,invoke_diiiidd:D_,invoke_diiiidi:l_,invoke_diiiii:e_,invoke_diiiiii:m_,invoke_diiiiiii:z_,invoke_diiiiiiiii:f_,invoke_diiiiiiiiiiii:p_,invoke_fiii:Uv,invoke_i:t_,invoke_id:ev,invoke_ii:K0,invoke_iid:J_,invoke_iidiii:w_,invoke_iidiiid:S_,invoke_iidiiiiidi:E_,invoke_iif:Pv,invoke_iii:X0,invoke_iiid:T_,invoke_iiididdddddd:M_,invoke_iiidiiiiiiii:y_,invoke_iiii:J0,invoke_iiiidddiiiii:H_,invoke_iiiii:s_,invoke_iiiiid:mv,invoke_iiiiii:sv,invoke_iiiiiii:Q_,invoke_iiiiiiii:Y_,invoke_iiiiiiiidd:dv,invoke_iiiiiiiii:L_,invoke_iiiiiiiiid:Tv,invoke_iiiiiiiiii:iv,invoke_iiiiiiiiiidddiiiiiiiii:b_,invoke_iiiiiiiiiidddiiiiiiiiii:x_,invoke_iiiiiiiiiii:tv,invoke_iiiiiiiiiiii:Ov,invoke_iiiiiiiiiiiii:Nv,invoke_iiij:rv,invoke_iiji:nv,invoke_j:Dv,invoke_ji:Ev,invoke_jiiii:av,invoke_jij:xv,invoke_v:Y0,invoke_vi:$0,invoke_vid:Z_,invoke_viddd:ov,invoke_vidddd:cv,invoke_vidi:F_,invoke_vidiii:__,invoke_vif:Iv,invoke_vii:Q0,invoke_viid:P_,invoke_viiddii:G_,invoke_viidi:C_,invoke_viidii:c_,invoke_viidiii:K_,invoke_viidiiid:X_,invoke_viidiiiii:v_,invoke_viidiiiiidi:$_,invoke_viidiiiiiiii:g_,invoke_viii:j0,invoke_viiid:h_,invoke_viiidd:uv,invoke_viiidi:R_,invoke_viiididdddddd:j_,invoke_viiidiiiiiiii:q_,invoke_viiii:i_,invoke_viiiid:fv,invoke_viiiiddddii:pv,invoke_viiiidi:Rv,invoke_viiiifi:Cv,invoke_viiiii:Z0,invoke_viiiiid:u_,invoke_viiiiidd:gv,invoke_viiiiii:n_,invoke_viiiiiii:o_,invoke_viiiiiiii:I_,invoke_viiiiiiiii:hv,invoke_viiiiiiiiii:vv,invoke_viiiiiiiiiidddiiiiiiiii:V_,invoke_viiiiiiiiiidddiiiiiiiiii:W_,invoke_viiiiiiiiiiid:d_,invoke_viiiiiiiiiiii:Sv,invoke_viiiiiiiiiiiii:Mv,invoke_viiiiiiiiiiiiii:yv,invoke_viiiiiiiiiiiiiii:kv,invoke_viiiiiiiiiiiiiiiiii:wv,invoke_viiij:r_,invoke_viij:Lv,invoke_viijii:Fv,invoke_vij:bv,invoke_vijji:lv,llvm_eh_typeid_for:A0},xr=await De();function X0(a,o,d){var p=te();try{return Re(a)(o,d)}catch(x){if(Q(p),!(x instanceof U))throw x;Ae(1,0)}}function j0(a,o,d,p){var x=te();try{Re(a)(o,d,p)}catch(w){if(Q(x),!(w instanceof U))throw w;Ae(1,0)}}function K0(a,o){var d=te();try{return Re(a)(o)}catch(p){if(Q(d),!(p instanceof U))throw p;Ae(1,0)}}function $0(a,o){var d=te();try{Re(a)(o)}catch(p){if(Q(d),!(p instanceof U))throw p;Ae(1,0)}}function Y0(a){var o=te();try{Re(a)()}catch(d){if(Q(o),!(d instanceof U))throw d;Ae(1,0)}}function J0(a,o,d,p){var x=te();try{return Re(a)(o,d,p)}catch(w){if(Q(x),!(w instanceof U))throw w;Ae(1,0)}}function Z0(a,o,d,p,x,w){var I=te();try{Re(a)(o,d,p,x,w)}catch(D){if(Q(I),!(D instanceof U))throw D;Ae(1,0)}}function Q0(a,o,d){var p=te();try{Re(a)(o,d)}catch(x){if(Q(p),!(x instanceof U))throw x;Ae(1,0)}}function e_(a,o,d,p,x,w){var I=te();try{return Re(a)(o,d,p,x,w)}catch(D){if(Q(I),!(D instanceof U))throw D;Ae(1,0)}}function t_(a){var o=te();try{return Re(a)()}catch(d){if(Q(o),!(d instanceof U))throw d;Ae(1,0)}}function n_(a,o,d,p,x,w,I){var D=te();try{Re(a)(o,d,p,x,w,I)}catch(k){if(Q(D),!(k instanceof U))throw k;Ae(1,0)}}function i_(a,o,d,p,x){var w=te();try{Re(a)(o,d,p,x)}catch(I){if(Q(w),!(I instanceof U))throw I;Ae(1,0)}}function r_(a,o,d,p,x){var w=te();try{Re(a)(o,d,p,x)}catch(I){if(Q(w),!(I instanceof U))throw I;Ae(1,0)}}function s_(a,o,d,p,x){var w=te();try{return Re(a)(o,d,p,x)}catch(I){if(Q(w),!(I instanceof U))throw I;Ae(1,0)}}function a_(a,o,d,p){var x=te();try{return Re(a)(o,d,p)}catch(w){if(Q(x),!(w instanceof U))throw w;Ae(1,0)}}function o_(a,o,d,p,x,w,I,D){var k=te();try{Re(a)(o,d,p,x,w,I,D)}catch(Z){if(Q(k),!(Z instanceof U))throw Z;Ae(1,0)}}function c_(a,o,d,p,x,w){var I=te();try{Re(a)(o,d,p,x,w)}catch(D){if(Q(I),!(D instanceof U))throw D;Ae(1,0)}}function l_(a,o,d,p,x,w,I){var D=te();try{return Re(a)(o,d,p,x,w,I)}catch(k){if(Q(D),!(k instanceof U))throw k;Ae(1,0)}}function u_(a,o,d,p,x,w,I){var D=te();try{Re(a)(o,d,p,x,w,I)}catch(k){if(Q(D),!(k instanceof U))throw k;Ae(1,0)}}function h_(a,o,d,p,x){var w=te();try{Re(a)(o,d,p,x)}catch(I){if(Q(w),!(I instanceof U))throw I;Ae(1,0)}}function d_(a,o,d,p,x,w,I,D,k,Z,re,fe,ve){var be=te();try{Re(a)(o,d,p,x,w,I,D,k,Z,re,fe,ve)}catch(Me){if(Q(be),!(Me instanceof U))throw Me;Ae(1,0)}}function f_(a,o,d,p,x,w,I,D,k,Z){var re=te();try{return Re(a)(o,d,p,x,w,I,D,k,Z)}catch(fe){if(Q(re),!(fe instanceof U))throw fe;Ae(1,0)}}function p_(a,o,d,p,x,w,I,D,k,Z,re,fe,ve){var be=te();try{return Re(a)(o,d,p,x,w,I,D,k,Z,re,fe,ve)}catch(Me){if(Q(be),!(Me instanceof U))throw Me;Ae(1,0)}}function m_(a,o,d,p,x,w,I){var D=te();try{return Re(a)(o,d,p,x,w,I)}catch(k){if(Q(D),!(k instanceof U))throw k;Ae(1,0)}}function g_(a,o,d,p,x,w,I,D,k,Z,re,fe){var ve=te();try{Re(a)(o,d,p,x,w,I,D,k,Z,re,fe)}catch(be){if(Q(ve),!(be instanceof U))throw be;Ae(1,0)}}function __(a,o,d,p,x,w){var I=te();try{Re(a)(o,d,p,x,w)}catch(D){if(Q(I),!(D instanceof U))throw D;Ae(1,0)}}function v_(a,o,d,p,x,w,I,D,k){var Z=te();try{Re(a)(o,d,p,x,w,I,D,k)}catch(re){if(Q(Z),!(re instanceof U))throw re;Ae(1,0)}}function b_(a,o,d,p,x,w,I,D,k,Z,re,fe,ve,be,Me,tt,vt,gt,Ht,Rt,vn,en){var yn=te();try{return Re(a)(o,d,p,x,w,I,D,k,Z,re,fe,ve,be,Me,tt,vt,gt,Ht,Rt,vn,en)}catch(Ut){if(Q(yn),!(Ut instanceof U))throw Ut;Ae(1,0)}}function x_(a,o,d,p,x,w,I,D,k,Z,re,fe,ve,be,Me,tt,vt,gt,Ht,Rt,vn,en,yn){var Ut=te();try{return Re(a)(o,d,p,x,w,I,D,k,Z,re,fe,ve,be,Me,tt,vt,gt,Ht,Rt,vn,en,yn)}catch(mi){if(Q(Ut),!(mi instanceof U))throw mi;Ae(1,0)}}function y_(a,o,d,p,x,w,I,D,k,Z,re,fe){var ve=te();try{return Re(a)(o,d,p,x,w,I,D,k,Z,re,fe)}catch(be){if(Q(ve),!(be instanceof U))throw be;Ae(1,0)}}function S_(a,o,d,p,x,w,I){var D=te();try{return Re(a)(o,d,p,x,w,I)}catch(k){if(Q(D),!(k instanceof U))throw k;Ae(1,0)}}function M_(a,o,d,p,x,w,I,D,k,Z,re,fe){var ve=te();try{return Re(a)(o,d,p,x,w,I,D,k,Z,re,fe)}catch(be){if(Q(ve),!(be instanceof U))throw be;Ae(1,0)}}function w_(a,o,d,p,x,w){var I=te();try{return Re(a)(o,d,p,x,w)}catch(D){if(Q(I),!(D instanceof U))throw D;Ae(1,0)}}function E_(a,o,d,p,x,w,I,D,k,Z){var re=te();try{return Re(a)(o,d,p,x,w,I,D,k,Z)}catch(fe){if(Q(re),!(fe instanceof U))throw fe;Ae(1,0)}}function T_(a,o,d,p){var x=te();try{return Re(a)(o,d,p)}catch(w){if(Q(x),!(w instanceof U))throw w;Ae(1,0)}}function A_(a,o,d){var p=te();try{return Re(a)(o,d)}catch(x){if(Q(p),!(x instanceof U))throw x;Ae(1,0)}}function R_(a,o,d,p,x,w){var I=te();try{Re(a)(o,d,p,x,w)}catch(D){if(Q(I),!(D instanceof U))throw D;Ae(1,0)}}function C_(a,o,d,p,x){var w=te();try{Re(a)(o,d,p,x)}catch(I){if(Q(w),!(I instanceof U))throw I;Ae(1,0)}}function P_(a,o,d,p){var x=te();try{Re(a)(o,d,p)}catch(w){if(Q(x),!(w instanceof U))throw w;Ae(1,0)}}function I_(a,o,d,p,x,w,I,D,k){var Z=te();try{Re(a)(o,d,p,x,w,I,D,k)}catch(re){if(Q(Z),!(re instanceof U))throw re;Ae(1,0)}}function L_(a,o,d,p,x,w,I,D,k){var Z=te();try{return Re(a)(o,d,p,x,w,I,D,k)}catch(re){if(Q(Z),!(re instanceof U))throw re;Ae(1,0)}}function D_(a,o,d,p,x,w,I){var D=te();try{return Re(a)(o,d,p,x,w,I)}catch(k){if(Q(D),!(k instanceof U))throw k;Ae(1,0)}}function F_(a,o,d,p){var x=te();try{Re(a)(o,d,p)}catch(w){if(Q(x),!(w instanceof U))throw w;Ae(1,0)}}function N_(a,o,d,p,x){var w=te();try{return Re(a)(o,d,p,x)}catch(I){if(Q(w),!(I instanceof U))throw I;Ae(1,0)}}function U_(a,o,d,p,x){var w=te();try{return Re(a)(o,d,p,x)}catch(I){if(Q(w),!(I instanceof U))throw I;Ae(1,0)}}function O_(a,o,d,p){var x=te();try{return Re(a)(o,d,p)}catch(w){if(Q(x),!(w instanceof U))throw w;Ae(1,0)}}function k_(a,o,d,p,x,w){var I=te();try{return Re(a)(o,d,p,x,w)}catch(D){if(Q(I),!(D instanceof U))throw D;Ae(1,0)}}function B_(a,o){var d=te();try{return Re(a)(o)}catch(p){if(Q(d),!(p instanceof U))throw p;Ae(1,0)}}function z_(a,o,d,p,x,w,I,D){var k=te();try{return Re(a)(o,d,p,x,w,I,D)}catch(Z){if(Q(k),!(Z instanceof U))throw Z;Ae(1,0)}}function G_(a,o,d,p,x,w,I){var D=te();try{Re(a)(o,d,p,x,w,I)}catch(k){if(Q(D),!(k instanceof U))throw k;Ae(1,0)}}function H_(a,o,d,p,x,w,I,D,k,Z,re,fe){var ve=te();try{return Re(a)(o,d,p,x,w,I,D,k,Z,re,fe)}catch(be){if(Q(ve),!(be instanceof U))throw be;Ae(1,0)}}function V_(a,o,d,p,x,w,I,D,k,Z,re,fe,ve,be,Me,tt,vt,gt,Ht,Rt,vn,en,yn){var Ut=te();try{Re(a)(o,d,p,x,w,I,D,k,Z,re,fe,ve,be,Me,tt,vt,gt,Ht,Rt,vn,en,yn)}catch(mi){if(Q(Ut),!(mi instanceof U))throw mi;Ae(1,0)}}function W_(a,o,d,p,x,w,I,D,k,Z,re,fe,ve,be,Me,tt,vt,gt,Ht,Rt,vn,en,yn,Ut){var mi=te();try{Re(a)(o,d,p,x,w,I,D,k,Z,re,fe,ve,be,Me,tt,vt,gt,Ht,Rt,vn,en,yn,Ut)}catch(Vd){if(Q(mi),!(Vd instanceof U))throw Vd;Ae(1,0)}}function q_(a,o,d,p,x,w,I,D,k,Z,re,fe,ve){var be=te();try{Re(a)(o,d,p,x,w,I,D,k,Z,re,fe,ve)}catch(Me){if(Q(be),!(Me instanceof U))throw Me;Ae(1,0)}}function X_(a,o,d,p,x,w,I,D){var k=te();try{Re(a)(o,d,p,x,w,I,D)}catch(Z){if(Q(k),!(Z instanceof U))throw Z;Ae(1,0)}}function j_(a,o,d,p,x,w,I,D,k,Z,re,fe,ve){var be=te();try{Re(a)(o,d,p,x,w,I,D,k,Z,re,fe,ve)}catch(Me){if(Q(be),!(Me instanceof U))throw Me;Ae(1,0)}}function K_(a,o,d,p,x,w,I){var D=te();try{Re(a)(o,d,p,x,w,I)}catch(k){if(Q(D),!(k instanceof U))throw k;Ae(1,0)}}function $_(a,o,d,p,x,w,I,D,k,Z,re){var fe=te();try{Re(a)(o,d,p,x,w,I,D,k,Z,re)}catch(ve){if(Q(fe),!(ve instanceof U))throw ve;Ae(1,0)}}function Y_(a,o,d,p,x,w,I,D){var k=te();try{return Re(a)(o,d,p,x,w,I,D)}catch(Z){if(Q(k),!(Z instanceof U))throw Z;Ae(1,0)}}function J_(a,o,d){var p=te();try{return Re(a)(o,d)}catch(x){if(Q(p),!(x instanceof U))throw x;Ae(1,0)}}function Z_(a,o,d){var p=te();try{Re(a)(o,d)}catch(x){if(Q(p),!(x instanceof U))throw x;Ae(1,0)}}function Q_(a,o,d,p,x,w,I){var D=te();try{return Re(a)(o,d,p,x,w,I)}catch(k){if(Q(D),!(k instanceof U))throw k;Ae(1,0)}}function ev(a,o){var d=te();try{return Re(a)(o)}catch(p){if(Q(d),!(p instanceof U))throw p;Ae(1,0)}}function tv(a,o,d,p,x,w,I,D,k,Z,re){var fe=te();try{return Re(a)(o,d,p,x,w,I,D,k,Z,re)}catch(ve){if(Q(fe),!(ve instanceof U))throw ve;Ae(1,0)}}function nv(a,o,d,p){var x=te();try{return Re(a)(o,d,p)}catch(w){if(Q(x),!(w instanceof U))throw w;Ae(1,0)}}function iv(a,o,d,p,x,w,I,D,k,Z){var re=te();try{return Re(a)(o,d,p,x,w,I,D,k,Z)}catch(fe){if(Q(re),!(fe instanceof U))throw fe;Ae(1,0)}}function rv(a,o,d,p){var x=te();try{return Re(a)(o,d,p)}catch(w){if(Q(x),!(w instanceof U))throw w;Ae(1,0)}}function sv(a,o,d,p,x,w){var I=te();try{return Re(a)(o,d,p,x,w)}catch(D){if(Q(I),!(D instanceof U))throw D;Ae(1,0)}}function av(a,o,d,p,x){var w=te();try{return Re(a)(o,d,p,x)}catch(I){if(Q(w),!(I instanceof U))throw I;return Ae(1,0),0n}}function ov(a,o,d,p,x){var w=te();try{Re(a)(o,d,p,x)}catch(I){if(Q(w),!(I instanceof U))throw I;Ae(1,0)}}function cv(a,o,d,p,x,w){var I=te();try{Re(a)(o,d,p,x,w)}catch(D){if(Q(I),!(D instanceof U))throw D;Ae(1,0)}}function lv(a,o,d,p,x){var w=te();try{Re(a)(o,d,p,x)}catch(I){if(Q(w),!(I instanceof U))throw I;Ae(1,0)}}function uv(a,o,d,p,x,w){var I=te();try{Re(a)(o,d,p,x,w)}catch(D){if(Q(I),!(D instanceof U))throw D;Ae(1,0)}}function hv(a,o,d,p,x,w,I,D,k,Z){var re=te();try{Re(a)(o,d,p,x,w,I,D,k,Z)}catch(fe){if(Q(re),!(fe instanceof U))throw fe;Ae(1,0)}}function dv(a,o,d,p,x,w,I,D,k,Z){var re=te();try{return Re(a)(o,d,p,x,w,I,D,k,Z)}catch(fe){if(Q(re),!(fe instanceof U))throw fe;Ae(1,0)}}function fv(a,o,d,p,x,w){var I=te();try{Re(a)(o,d,p,x,w)}catch(D){if(Q(I),!(D instanceof U))throw D;Ae(1,0)}}function pv(a,o,d,p,x,w,I,D,k,Z,re){var fe=te();try{Re(a)(o,d,p,x,w,I,D,k,Z,re)}catch(ve){if(Q(fe),!(ve instanceof U))throw ve;Ae(1,0)}}function mv(a,o,d,p,x,w){var I=te();try{return Re(a)(o,d,p,x,w)}catch(D){if(Q(I),!(D instanceof U))throw D;Ae(1,0)}}function gv(a,o,d,p,x,w,I,D){var k=te();try{Re(a)(o,d,p,x,w,I,D)}catch(Z){if(Q(k),!(Z instanceof U))throw Z;Ae(1,0)}}function _v(a,o,d,p){var x=te();try{return Re(a)(o,d,p)}catch(w){if(Q(x),!(w instanceof U))throw w;Ae(1,0)}}function vv(a,o,d,p,x,w,I,D,k,Z,re){var fe=te();try{Re(a)(o,d,p,x,w,I,D,k,Z,re)}catch(ve){if(Q(fe),!(ve instanceof U))throw ve;Ae(1,0)}}function bv(a,o,d){var p=te();try{Re(a)(o,d)}catch(x){if(Q(p),!(x instanceof U))throw x;Ae(1,0)}}function xv(a,o,d){var p=te();try{return Re(a)(o,d)}catch(x){if(Q(p),!(x instanceof U))throw x;return Ae(1,0),0n}}function yv(a,o,d,p,x,w,I,D,k,Z,re,fe,ve,be,Me){var tt=te();try{Re(a)(o,d,p,x,w,I,D,k,Z,re,fe,ve,be,Me)}catch(vt){if(Q(tt),!(vt instanceof U))throw vt;Ae(1,0)}}function Sv(a,o,d,p,x,w,I,D,k,Z,re,fe,ve){var be=te();try{Re(a)(o,d,p,x,w,I,D,k,Z,re,fe,ve)}catch(Me){if(Q(be),!(Me instanceof U))throw Me;Ae(1,0)}}function Mv(a,o,d,p,x,w,I,D,k,Z,re,fe,ve,be){var Me=te();try{Re(a)(o,d,p,x,w,I,D,k,Z,re,fe,ve,be)}catch(tt){if(Q(Me),!(tt instanceof U))throw tt;Ae(1,0)}}function wv(a,o,d,p,x,w,I,D,k,Z,re,fe,ve,be,Me,tt,vt,gt,Ht){var Rt=te();try{Re(a)(o,d,p,x,w,I,D,k,Z,re,fe,ve,be,Me,tt,vt,gt,Ht)}catch(vn){if(Q(Rt),!(vn instanceof U))throw vn;Ae(1,0)}}function Ev(a,o){var d=te();try{return Re(a)(o)}catch(p){if(Q(d),!(p instanceof U))throw p;return Ae(1,0),0n}}function Tv(a,o,d,p,x,w,I,D,k,Z){var re=te();try{return Re(a)(o,d,p,x,w,I,D,k,Z)}catch(fe){if(Q(re),!(fe instanceof U))throw fe;Ae(1,0)}}function Av(a,o,d){var p=te();try{return Re(a)(o,d)}catch(x){if(Q(p),!(x instanceof U))throw x;Ae(1,0)}}function Rv(a,o,d,p,x,w,I){var D=te();try{Re(a)(o,d,p,x,w,I)}catch(k){if(Q(D),!(k instanceof U))throw k;Ae(1,0)}}function Cv(a,o,d,p,x,w,I){var D=te();try{Re(a)(o,d,p,x,w,I)}catch(k){if(Q(D),!(k instanceof U))throw k;Ae(1,0)}}function Pv(a,o,d){var p=te();try{return Re(a)(o,d)}catch(x){if(Q(p),!(x instanceof U))throw x;Ae(1,0)}}function Iv(a,o,d){var p=te();try{Re(a)(o,d)}catch(x){if(Q(p),!(x instanceof U))throw x;Ae(1,0)}}function Lv(a,o,d,p){var x=te();try{Re(a)(o,d,p)}catch(w){if(Q(x),!(w instanceof U))throw w;Ae(1,0)}}function Dv(a){var o=te();try{return Re(a)()}catch(d){if(Q(o),!(d instanceof U))throw d;return Ae(1,0),0n}}function Fv(a,o,d,p,x,w){var I=te();try{Re(a)(o,d,p,x,w)}catch(D){if(Q(I),!(D instanceof U))throw D;Ae(1,0)}}function Nv(a,o,d,p,x,w,I,D,k,Z,re,fe,ve){var be=te();try{return Re(a)(o,d,p,x,w,I,D,k,Z,re,fe,ve)}catch(Me){if(Q(be),!(Me instanceof U))throw Me;Ae(1,0)}}function Uv(a,o,d,p){var x=te();try{return Re(a)(o,d,p)}catch(w){if(Q(x),!(w instanceof U))throw w;Ae(1,0)}}function Ov(a,o,d,p,x,w,I,D,k,Z,re,fe){var ve=te();try{return Re(a)(o,d,p,x,w,I,D,k,Z,re,fe)}catch(be){if(Q(ve),!(be instanceof U))throw be;Ae(1,0)}}function kv(a,o,d,p,x,w,I,D,k,Z,re,fe,ve,be,Me,tt){var vt=te();try{Re(a)(o,d,p,x,w,I,D,k,Z,re,fe,ve,be,Me,tt)}catch(gt){if(Q(vt),!(gt instanceof U))throw gt;Ae(1,0)}}var Hd;function Bv(){Fd(),B()}function Vl(){if(zt>0){Yt=Vl;return}if(Bv(),Et(),zt>0){Yt=Vl;return}function a(){T(!Hd),Hd=!0,t.calledRun=!0,!P&&(lt(),he?.(t),t.onRuntimeInitialized?.(),K("onRuntimeInitialized"),T(!t._main,'compiled without a main, but one is present. if you added it from JS, use Module["onRuntimeInitialized"]'),Bt())}t.setStatus?(t.setStatus("Running..."),setTimeout(()=>{setTimeout(()=>t.setStatus(""),1),a()},1)):a(),q()}function zv(){var a=R,o=A,d=!1;R=A=p=>{d=!0};try{zl(0),["stdout","stderr"].forEach(p=>{var x=C.analyzePath("/dev/"+p);if(x){var w=x.object,I=w.rdev,D=le.ttys[I];D?.output?.length&&(d=!0)}})}catch{}R=a,A=o,d&&Ue("stdio streams had content in them that was not flushed. you should set EXIT_RUNTIME to 1 (see the Emscripten FAQ), or make sure to emit a newline when you printf etc.")}function Gv(){if(t.preInit)for(typeof t.preInit=="function"&&(t.preInit=[t.preInit]);t.preInit.length>0;)t.preInit.shift()();K("preInit")}Gv(),Vl(),ct?e=t:e=new Promise((a,o)=>{he=a,Ee=o});for(let a of Object.keys(t))a in i||Object.defineProperty(i,a,{configurable:!0,get(){Pe(`Access to module property ('${a}') is no longer possible via the module constructor argument; Instead, use the result of the module constructor.`)}});return e}),Wd=Hv;var yr=[{from:[-6.07,-4.2],to:[-1.7,-4.2],t:.14,h:2.44,sides:[1],trim:[.14,0],doors:[],windows:[[2.2,1.6,.9]]},{from:[-1.7,-4.2],to:[6.07,-4.2],t:.14,h:2.44,sides:[1],trim:[0,.14],doors:[[4.2,1.8]],windows:[[6.4,1.6,.6]]},{from:[6,-4.13],to:[6,.9],t:.14,h:2.44,sides:[1],doors:[[2.6,1.8]],windows:[]},{from:[6,.9],to:[6,4.13],t:.14,h:2.44,sides:[1],doors:[],windows:[[1.6,1,1.1]]},{from:[6.07,4.2],to:[2.745,4.2],t:.14,h:2.44,sides:[1],trim:[.14,0],doors:[],windows:[[1.7,1,1.2]]},{from:[2.745,4.2],to:[-1.745,4.2],t:.14,h:3.66,sides:[1],doors:[],windows:[]},{from:[-1.745,4.2],to:[-6.07,4.2],t:.14,h:2.44,sides:[1],trim:[0,.14],doors:[],windows:[[2.1,1.6,.9]]},{from:[-6,4.13],to:[-6,0],t:.14,h:2.44,sides:[1],doors:[],windows:[[2.1,1.4,.9]]},{from:[-6,0],to:[-6,-4.13],t:.14,h:2.44,sides:[1],doors:[],windows:[[2.1,1.4,.9]]},{from:[-1.7,-4.13],to:[-1.7,0],t:.09,h:2.44,sides:[1,-1],doors:[[2.7,1.6]],windows:[]},{from:[-1.7,0],to:[-1.7,4.13],t:.09,h:2.44,sides:[1,-1],doors:[[2,1.6]],windows:[]},{from:[-5.93,0],to:[-1.745,0],t:.09,h:2.44,sides:[1,-1],doors:[],windows:[]},{from:[2.7,.9],to:[2.7,4.13],t:.09,h:2.44,sides:[1,-1],doors:[[1.6,1.6]],windows:[]},{from:[2.745,.9],to:[5.93,.9],t:.09,h:2.44,sides:[1,-1],doors:[],windows:[]}],qd=[{name:"BEDROOM",at:[-3.9,2.4]},{name:"STUDY",at:[-3.9,-2.4]},{name:"LIVING",at:[.5,1.7]},{name:"KITCHEN",at:[3.4,-2.3]},{name:"BATH",at:[4.4,2.9]}],Xd={at:[.89,3.27],heading:0},na=i=>{let e=i.to[0]-i.from[0],t=i.to[1]-i.from[1],n=Math.hypot(e,t),r=e/n,s=t/n;return{length:n,ux:r,uy:s,angle:Math.atan2(s,r),at:c=>[i.from[0]+r*c,i.from[1]+s*c]}},jd=i=>[...i.doors.map(([e,t])=>({a:e-t/2,b:e+t/2,sill:0})),...i.windows.map(([e,t,n])=>({a:e-t/2,b:e+t/2,sill:n}))];function Kd(){let i=[];return yr.forEach((e,t)=>{let n=na(e),r=.038/2,s=e.h,c=jd(e),l=(_,y,E,b,v=!1)=>{let[M,R]=n.at(_);i.push({wall:t,s:_,x:M,y:R,z:y,hs:E,hd:e.t/2,hz:b,angle:n.angle,stud:v})},u=(_,y,E,b)=>l(_,(y+E)/2,r,(E-y)/2,b),h=[0];for(let _=.4064*3;_<n.length-.5;_+=.4064*3)h.push(_);h.push(n.length);for(let _=0;_+1<h.length;_++){let y=h[_],E=h[_+1],b=[[y,E]];for(let v of c)v.sill||(b=b.flatMap(([M,R])=>v.b<=M||v.a>=R?[[M,R]]:[[M,v.a],[v.b,R]].filter(([A,L])=>L-A>.02)));for(let[v,M]of b)l((v+M)/2,r,(M-v)/2-.001,r);for(let v of[s-3*r,s-r])l((y+E)/2,v,(E-y)/2-.001,r)}let f=.038,m=s-2*.038,g=_=>c.some(y=>_>y.a-.038*2.6&&_<y.b+.038*2.6);for(let _=r;_<n.length-.4064/3;_+=.4064)g(_)||u(_,f,m,!0);u(n.length-r,f,m,!0);for(let _ of c){for(let[v,M]of[[_.a,-1],[_.b,1]])u(v+M*r,_.sill?f:0,2.1),u(v+M*r*3,f,m);let y=(_.a+_.b)/2,E=(_.b-_.a)/2,b=Math.max(1,Math.round((_.b-_.a)/.4064)-1);l(y,2.1+.095,E+.038,.095),_.sill&&l(y,_.sill-r,E,r);for(let v=1;v<=b;v++){let M=_.a+(_.b-_.a)*v/(b+1);u(M,2.1+.19,m),_.sill&&u(M,f,_.sill-.038)}}}),i}function $d(){let i=[];return yr.forEach((e,t)=>{let n=na(e),r=jd(e),s=e.trim?.[0]??0,c=n.length-(e.trim?.[1]??0),l=Math.max(1,Math.round((c-s)/1.22)),u=(c-s)/l,h=Math.ceil(l/3);for(let f of e.sides){let m=-n.uy*f,g=n.ux*f,_=e.t/2;for(let y=0,E=0;y<h;y++){let b=Math.ceil((l-E)/(h-y)),v=[];for(let M=0;M<b;M++,E++){let R=s+E*u,A=R+u,[L,P]=n.at((R+A)/2),S=[];for(let T=0;T<Math.round(e.h/1.22);T++){let G=[[R,A,T*1.22,(T+1)*1.22]];for(let B of r)G=G.flatMap(([q,U,z,V])=>{let H=Math.max(q,B.a),K=Math.min(U,B.b),X=Math.max(z,B.sill),ie=Math.min(V,2.1);return H>=K||X>=ie?[[q,U,z,V]]:[[q,H,z,V],[K,U,z,V],[H,K,z,X],[H,K,ie,V]].filter(([ne,ue,we,Le])=>ue-ne>.004&&Le-we>.004)});S.push(G)}v.push({a:R,b:A,x:L+m*_,y:P+g*_,boards:S})}i.push({wall:t,side:f,nx:m,ny:g,ux:n.ux,uy:n.uy,angle:n.angle,h:e.h,a:v[0].a,b:v[b-1].b,sections:v,at:M=>{let[R,A]=n.at(M);return[R+m*_,A+g*_]}})}}}),i}function ia(){let i=[];return yr.forEach((e,t)=>{let n=na(e),r=[[0,n.length]];for(let[s,c]of e.doors)r=r.flatMap(([l,u])=>[[l,Math.min(u,s-c/2)],[Math.max(l,s+c/2),u]].filter(([h,f])=>f-h>.02));for(let[s,c]of r){let l=Math.ceil((c-s)/.8),u=(c-s)/l/2;for(let h=0;h<l;h++){let f=s+u*(2*h+1),[m,g]=n.at(f);i.push({wall:t,s:f,x:m,y:g,hs:u,hd:e.t/2,h:e.h,angle:n.angle})}}}),i}var ra=[...[[2.5,-5.6,.2],[2.95,-6,.9],[.4,.3,.4],[4.4,-2.7,.15],[-3.6,-2,.5],[-3.2,2.2,.1]].map(([i,e,t],n)=>({kind:"box",x:i,y:e,z:.17+n%2*.03,yaw:t,size:[.2+n%2*.05,.17+n%3*.03,.17+n%2*.03],mass:3})),{kind:"box",x:2.53,y:-5.62,z:.51,yaw:.5,size:[.16,.14,.14],mass:2},...[[1.2,1.4],[3.6,-1.6],[7.6,-2.6],[-2.6,-5.6]].map(([i,e])=>({kind:"bucket",x:i,y:e,z:.15,yaw:0,size:[.13,.15],mass:2}))];var Sr=.2,bn=104,Jr=86,Wl=-10.4,ql=-8.6,Yd=.66,Vv=ia().map(i=>({...i,c:Math.cos(i.angle),s:Math.sin(i.angle)})),Zr=(i,e,t=Yd)=>Vv.every(n=>{let r=i-n.x,s=e-n.y;return Math.abs(r*n.c+s*n.s)>n.hs+t||Math.abs(s*n.c-r*n.s)>n.hd+t}),Xl=new Uint8Array(bn*Jr);for(let i=0;i<Jr;i++)for(let e=0;e<bn;e++)Xl[i*bn+e]=Zr(Wl+e*Sr,ql+i*Sr)?0:1;var jl=([i,e])=>{let t=Math.round((i-Wl)/Sr),n=Math.round((e-ql)/Sr),r=-1,s=1/0;for(let c=Math.max(0,n-5);c<=Math.min(Jr-1,n+5);c++)for(let l=Math.max(0,t-5);l<=Math.min(bn-1,t+5);l++){let u=(l-t)**2+(c-n)**2;!Xl[c*bn+l]&&u<s&&(s=u,r=c*bn+l)}return r},Wv=i=>[Wl+i%bn*Sr,ql+Math.floor(i/bn)*Sr],qv=(i,e)=>{let t=Math.ceil(Math.hypot(e[0]-i[0],e[1]-i[1])/.1);for(let n=1;n<t;n++)if(!Zr(i[0]+(e[0]-i[0])*n/t,i[1]+(e[1]-i[1])*n/t,Yd-.06))return!1;return!0};function Jd(i){let e=jl(i),t=new Int32Array(bn*Jr).fill(-1);if(e<0)return t;let n=[e];t[e]=0;for(let r=0;r<n.length;r++){let s=n[r],c=s%bn;for(let l of[c>0?s-1:-1,c<bn-1?s+1:-1,s-bn,s+bn])l>=0&&l<bn*Jr&&!Xl[l]&&t[l]<0&&(t[l]=t[s]+1,n.push(l))}return t}function Zd(i){let e=Jd(i);return t=>{let n=jl(t);return n<0||e[n]<0?1/0:e[n]*Sr}}function Qd(i,e){let t=Jd(e),n=jl(i);if(n<0||t[n]<0)return null;let r=[i];for(let c=n;t[c]>0;){let l=c,u=c%bn;for(let h=-1;h<=1;h++)for(let f=-1;f<=1;f++){let m=c+h*bn+f;u+f>=0&&u+f<bn&&m>=0&&m<bn*Jr&&t[m]>=0&&t[m]<t[l]&&(l=m)}r.push(Wv(c=l))}Zr(...e)&&r.push(e);let s=[];for(let c=0;c<r.length-1;){let l=r.length-1;for(;l>c+1&&!qv(r[c],r[l]);)l--;s.push(r[c=l])}return s.length?s:[e]}var jn=Math.SQRT1_2,Kl=[{p:[0,0,.1575],q:[1,0,0,0]},{p:[0,0,.2025],q:[0,0,jn,jn]},{p:[0,.2045,0],q:[0,0,jn,jn]},{p:[0,0,.2155],q:[jn,jn,0,0]},{p:[0,.1845,0],q:[0,0,jn,jn]},{p:[0,0,.2155],q:[jn,jn,0,0]},{p:[0,.081,0],q:[0,0,jn,jn]}],Xv=.045,$l=.36,ef=[6.2,2.05,3,2.4,3,2.2,7],jv=[0,.1,0,-1.8,0,0,0],tf=[0,2e-4,.004,2e-4,.003,0,0],Ro=(i,e)=>{let[t,n,r,s]=i,c=2*(r*e[2]-s*e[1]),l=2*(s*e[0]-n*e[2]),u=2*(n*e[1]-r*e[0]);return[e[0]+t*c+r*u-s*l,e[1]+t*l+s*c-n*u,e[2]+t*u+n*l-r*c]},nf=(i,e)=>[i[0]*e[0]-i[1]*e[1]-i[2]*e[2]-i[3]*e[3],i[0]*e[1]+i[1]*e[0]+i[2]*e[3]-i[3]*e[2],i[0]*e[2]-i[1]*e[3]+i[2]*e[0]+i[3]*e[1],i[0]*e[3]+i[1]*e[2]-i[2]*e[1]+i[3]*e[0]],Qr=(i,e)=>[i[1]*e[2]-i[2]*e[1],i[2]*e[0]-i[0]*e[2],i[0]*e[1]-i[1]*e[0]];function Yl(i){let e=[0,0,0],t=[1,0,0,0],n=[],r=[];Kl.forEach((c,l)=>{let u=Ro(t,c.p);e=[e[0]+u[0],e[1]+u[1],e[2]+u[2]],t=nf(t,c.q),n.push(e),r.push(Ro(t,[0,0,1])),t=nf(t,[Math.cos(i[l]/2),0,0,Math.sin(i[l]/2)])});let s=Ro(t,[0,0,1]);return{at:n,axis:r,x:Ro(t,[1,0,0]),z:s,p:e.map((c,l)=>c+s[l]*Xv)}}function rf(i,e,t,n,r=4){let s=Qr(t,n),c=Array.from({length:7},()=>new Float64Array(8)),l=0;for(let u=0;u<r;u++){let h=Yl(i),f=Qr(h.z,h.x),m=[e[0]-h.p[0],e[1]-h.p[1],e[2]-h.p[2]];l=Math.hypot(...m);let g=[Qr(h.x,n),Qr(f,s),Qr(h.z,t)],_=.3,y=Math.min(1,.12/(l||1)),E=[...m.map(M=>M*y),...[0,1,2].map(M=>(g[0][M]+g[1][M]+g[2][M])*.5*_)],b=h.at.map((M,R)=>{let A=h.axis[R];return[...Qr(A,[h.p[0]-M[0],h.p[1]-M[1],h.p[2]-M[2]]),A[0]*_,A[1]*_,A[2]*_]});for(let M=0;M<7;M++){for(let R=0;R<7;R++){let A=0;for(let L=0;L<6;L++)A+=b[M][L]*b[R][L];c[M][R]=A}c[M][M]+=4e-4+tf[M],c[M][7]=tf[M]*(jv[M]-i[M]);for(let R=0;R<6;R++)c[M][7]+=b[M][R]*E[R]}for(let M=0;M<7;M++)for(let R=M+1;R<7;R++){let A=c[R][M]/c[M][M];for(let L=M;L<8;L++)c[R][L]-=A*c[M][L]}let v=new Float64Array(7);for(let M=6;M>=0;M--){let R=c[M][7];for(let A=M+1;A<7;A++)R-=c[M][A]*v[A];v[M]=R/c[M][M]}for(let M=0;M<7;M++)i[M]=Math.min(ef[M],Math.max(-ef[M],i[M]+Math.min(.25,Math.max(-.25,v[M]))))}return l}var _t={half:[.56,.36],low:.1,high:.36,wheel:.13,track:.3,foot:.17,deck:.58,rise:1.98,rack:-.47,lean:.13,studs:[.43,.42]},Ui=.15,sa={grip:-.3,cup:-.15,drive:0,tape:.15,sand:.3},Mr=.47,Kv=[[5.76,"0 -0.03 0.12","0.0333 0.033 0.0123"],[6.35,"0.0003 0.059 0.042","0.0305 0.011 0.0304"],[3.5,"0 0.03 0.13","0.025 0.0238 0.0076"],[3.5,"0 0.067 0.034","0.017 0.006 0.0164"],[3.5,"0.0001 0.021 0.076","0.01 0.0087 0.00449"],[1.8,"0 0.0006 0.0004","0.0049 0.0036 0.0047"],[1.2,"0 0 0.02","0.001 0.001 0.001"]],sf='stiffness="24000" damping="1500" range="-0.05 0.05" springref="-0.02"';function af(){let[i,e]=_t.half,t=(_t.low+_t.high)/2,n=(c,l)=>`<body name="${c}" pos="0 ${l} ${_t.wheel}"><joint name="${c}_spring" type="slide" axis="0 0 1" ${sf}/><inertial pos="0 0 0" mass="2" diaginertia="0.01 0.01 0.01"/>
    <body name="${c}_roll"><joint name="${c}" type="hinge" axis="0 1 0" armature="0.05"/><geom type="ellipsoid" size="${_t.wheel} 0.035 ${_t.wheel}" mass="6" contype="0" conaffinity="1" friction="1.3 0.01 0.001" condim="4" priority="2"/></body></body>`,r=(c,l,u)=>`<body name="${c}" pos="${l} ${u} 0.05"><joint type="slide" axis="0 0 1" ${sf}/><geom type="sphere" size="0.05" mass="1.5" contype="0" conaffinity="1" condim="1" priority="2"/></body>`,s=Kl.reduceRight((c,l,u)=>{let[h,f,m]=Kv[u];return`<body name="link${u+1}" gravcomp="1" pos="${l.p.join(" ")}" quat="${l.q.join(" ")}"><inertial mass="${h}" pos="${f}" diaginertia="${m}"/><joint name="joint${u+1}" axis="0 0 1" armature="0.3" damping="2"/>${c}</body>`},`<body name="tool" pos="0 0 0.045"><geom name="tool" type="box" size="0.09 0.09 0.05" pos="0 0 0.09" mass="2" contype="2" conaffinity="2"/>
      <body name="load"><geom name="load" type="box" size="0.6 0.6 0.01" pos="0 0 ${Ui+.012}" mass="0.05" contype="2" conaffinity="0"/></body></body>`);return`<body name="base"><freejoint/>
    <geom type="box" size="${i} ${e} ${(_t.high-_t.low)/2}" pos="0 0 ${t}" mass="210" contype="2" conaffinity="7" friction="0.35"/>
    <geom type="box" size="0.05 0.6 0.6" pos="${_t.rack-.06} 0 0.92" mass="38" contype="0" conaffinity="0"/>
    <geom type="box" size="1.1 0.05 0.04" pos="0 ${_t.studs[0]} ${_t.studs[1]}" mass="14" contype="0" conaffinity="0"/>
    ${n("left",_t.track)}${n("right",-_t.track)}
    ${[[1,1],[1,-1],[-1,1],[-1,-1]].map(([c,l],u)=>r(`caster${u}`,c*.45,l*.26)).join("")}
    <body name="deck" pos="${_t.foot} 0 ${_t.deck}"><joint name="lift" type="slide" axis="0 0 1" range="-0.02 ${_t.rise}" armature="4"/>
      <geom type="box" size="0.36 0.27 0.03" pos="0 0 -0.03" mass="24" contype="0" conaffinity="0"/>${s}</body></body>`}var of=`<velocity name="left" joint="left" kv="60" forcerange="-85 85"/><velocity name="right" joint="right" kv="60" forcerange="-85 85"/>
  <position name="lift" joint="lift" kp="45000" kv="4200" forcerange="-6000 6000"/>
  ${[9e3,9e3,6e3,6e3,3e3,3e3,1500].map((i,e)=>`<position name="arm${e+1}" joint="joint${e+1}" kp="${i}" kv="${i*.06}"/>`).join("")}`,cf=.06;var aa=.005,wr=(i,e,t)=>Math.min(t,Math.max(e,i)),Oi=i=>Math.atan2(Math.sin(i),Math.cos(i));function $v(){let i=n=>`${Math.cos(n/2)} 0 0 ${Math.sin(n/2)}`,e=ia().map((n,r)=>`<geom name="wall${r}" type="box" pos="${n.x} ${n.y} ${n.h/2}" quat="${i(n.angle)}" size="${n.hs} ${n.hd} ${n.h/2}" contype="4" conaffinity="0" friction="0.3"/>`),t=ra.map((n,r)=>`<body name="prop${r}" pos="${n.x} ${n.y} ${n.z+.002}" quat="${i(n.yaw)}"><freejoint/><geom type="${n.kind==="bucket"?"cylinder":"box"}" size="${n.size.join(" ")}" mass="${n.mass}" contype="2" conaffinity="7" friction="0.45 0.01 0.001" condim="4" solref="0.012 1"/></body>`);return`<mujoco><compiler angle="radian" autolimits="true"/><option timestep="${aa}" integrator="implicitfast" iterations="30" ls_iterations="20"><flag sleep="enable"/></option>
    <worldbody><geom name="floor" type="plane" size="0 0 .01" contype="1" conaffinity="0" friction="0.7"/>${af()}${e.join("")}${t.join("")}</worldbody>
    <actuator>${of}</actuator></mujoco>`}function lf(i,e){let t=i.MjModel.from_xml_string($v()),n=new i.MjData(t),r=(H,K)=>{let X=t[H](K),ie=X.id;return X.delete(),ie},s=H=>r("body",H),c=H=>r("geom",H),l=H=>{let K=t.jnt(H),X=K.id;return K.delete(),[t.jnt_qposadr[X],t.jnt_dofadr[X]]},u=s("base"),h=s("deck"),f=s("tool"),m=s("load"),g=c("load"),_=s("prop0"),[y]=l("lift"),[E]=l("joint1"),b=ia().map((H,K)=>({...H,geom:c(`wall${K}`),up:!1,cos:Math.cos(H.angle),sin:Math.sin(H.angle)})),v=[0,-.3,0,-2,0,.2,Math.PI],M=Float64Array.from(v),R=Float64Array.from(v),A={x:0,y:0,face:null,fast:1.5},L={x:0,y:0,heading:0,speed:0,spin:0,lift:0,off:0,tipped:0},P=0,S=0,T=0,G=0;function B([H,K],X){i.mj_resetData(t,n),n.qpos.set([H,K,.005,Math.cos(X/2),0,0,Math.sin(X/2)]),M.set(v),R.set(v);for(let ie=0;ie<7;ie++)n.qpos[E+ie]=v[ie],n.ctrl[3+ie]=v[ie];T=G=0,P=0,L.tipped=0,i.mj_forward(t,n),q()}function q(){let H=n.qpos,K=n.qvel;L.x=H[0],L.y=H[1],L.heading=Math.atan2(2*(H[3]*H[6]+H[4]*H[5]),1-2*(H[5]**2+H[6]**2)),L.speed=K[0]*Math.cos(L.heading)+K[1]*Math.sin(L.heading),L.spin=K[5],L.lift=H[y],L.tipped=1-2*(H[4]**2+H[5]**2)<.6?L.tipped+aa:0}function U(H){let{x:K,y:X}=A,ie=Math.hypot(K,X);if(ie>1&&(K/=ie,X/=ie),ie>0)for(let Ee of b){if(!Ee.up)continue;let Ge=L.x-Ee.x,He=L.y-Ee.y,Ce=wr(Ge*Ee.cos+He*Ee.sin,-Ee.hs,Ee.hs),de=wr(-Ge*Ee.sin+He*Ee.cos,-Ee.hd,Ee.hd),oe=Ge-Ce*Ee.cos+de*Ee.sin,j=He-Ce*Ee.sin-de*Ee.cos,ce=Math.hypot(oe,j);if(ce>.78||ce<.001)continue;let pe=(K*oe+X*j)/ce,Ie=wr((.78-ce)/.14,0,1);pe<0&&(K-=oe/ce*pe*Ie,X-=j/ce*pe*Ie),ce<.6&&(K+=oe/ce*.3,X+=j/ce*.3)}let ne=Math.hypot(K,X),ue=ne>.04?Math.atan2(X,K):A.face??L.heading,we=Oi(ue-L.heading),Le=1;ne>.04&&A.back&&Math.abs(we)>Math.PI/2&&(we=Oi(we+Math.PI),Le=-1);let Ye=ne*A.fast*Math.max(0,Math.cos(we))**2*Le*(L.lift>.9?.6:1),he=wr(we*4.5,-2.4,2.4);T+=wr(Ye-T,-3*H,2.1*H),G+=wr(he-G,-9*H,9*H),n.ctrl[0]=(T-G*_t.track)/_t.wheel,n.ctrl[1]=(T+G*_t.track)/_t.wheel}let z={model:t,data:n,boxes:b,state:L,want:A,firstProp:_,body:s,ids:{base:u,deck:h,tool:f,load:m,first:s("link1"),left:s("left_roll"),right:s("right_roll"),casters:[0,1,2,3].map(H=>s(`caster${H}`))},aim:{p:[.3,0,.45],z:[1,0,0],x:[0,0,1],lift:0},before:()=>{},place:B,step(H){for(S=Math.min(S+H,.05);S>=aa;){if(S-=aa,P++%2===0){let K=2*aa,{p:X,z:ie,x:ne}=z.aim;z.before(K),U(K),L.off=rf(M,[X[0]-ie[0]*Ui,X[1]-ie[1]*Ui,X[2]-ie[2]*Ui],ie,ne);for(let ue=0;ue<7;ue++)n.ctrl[3+ue]=M[ue]+wr((M[ue]-R[ue])/K,-6,6)*cf,R[ue]=M[ue];n.ctrl[2]=z.aim.lift}i.mj_step(t,n),q(),L.tipped>1.5&&B([L.x,L.y],L.heading)}},carry(H){let K={stud:[1.15,.019,.045],board:[.6,.6,.0063]}[H]??[.01,.01,.01];t.geom_size.set(K,g*3),t.body_mass[m]={stud:3.4,board:11}[H]??.05},wall(H,K){H.up=K,t.geom_contype[H.geom]=K?4:0},clear(H){let K=(ie,ne,ue)=>{let we=ie-H.x,Le=ne-H.y;return Math.abs(we*H.cos+Le*H.sin)<H.hs+ue&&Math.abs(Le*H.cos-we*H.sin)<H.hd+ue};if(K(L.x,L.y,.5))return!1;let X=n.xpos;return ra.every((ie,ne)=>!K(X[(_+ne)*3],X[(_+ne)*3+1],.25))},onDeck(H,K){let X=n.xpos,ie=n.xmat,ne=h*3,ue=h*9,we=[H[0]-X[ne],H[1]-X[ne+1],H[2]-X[ne+2]],Le=Ye=>[0,1,2].map(he=>ie[ue+he]*Ye[0]+ie[ue+3+he]*Ye[1]+ie[ue+6+he]*Ye[2]);return{p:Le(we),d:Le(K)}},fromBase(H,K){let X=n.xpos,ie=n.xmat,ne=u*3,ue=u*9,we=Le=>[0,3,6].map(Ye=>ie[ue+Ye]*Le[0]+ie[ue+Ye+1]*Le[1]+ie[ue+Ye+2]*Le[2]);return{p:we(H).map((Le,Ye)=>Le+X[ne+Ye]),d:we(K)}},point(H,K=[0,0,0]){let X=n.xpos,ie=n.xmat,ne=H*3,ue=H*9;return[0,1,2].map(we=>X[ne+we]+ie[ue+we*3]*K[0]+ie[ue+we*3+1]*K[1]+ie[ue+we*3+2]*K[2])}};for(let H of b)z.wall(H,!1);B(e.at,e.heading);let V=Yl(M);return z.aim.p=V.p.map((H,K)=>H+V.z[K]*Ui),z.aim.z=V.z,z.aim.x=V.x,z}function uf(i,e,t){let{state:n,want:r}=i,s=null,c=null,l=null,u=0,h=.1,f=0,m=0,g=0,_=n.heading,y=(R,A)=>(s=Qd([n.x,n.y],R),c=s?A:null,f=0,!!s);function E(R,A){let L=R.sections[A],P=Math.atan2(R.uy,R.ux),S=[P,P+Math.PI].map(T=>{let G=Math.cos(T),B=Math.sin(T),q=[L.x+R.nx*.86-G*_t.foot,L.y+R.ny*.86-B*_t.foot];return{panel:R,i:A,at:q,heading:T,cost:Math.abs(Oi(T-n.heading))+(Zr(q[0]+G*.6,q[1]+B*.6,.2)?0:6)+(Zr(q[0]-G*.6,q[1]-B*.6,.2)?0:6)}});return S[0].cost<S[1].cost?S[0]:S[1]}function b(){let R=Zd([n.x,n.y]),A=null,L=1/0;for(let P of e.panels){if(P.done||P.self)continue;let S=(P.sections.length-1)/2;P.sections.forEach((T,G)=>{let B=T.boards.flat().reduce((z,V)=>z+(V.b-V.a)*(V.z1-V.z0),0)/((T.b-T.a)*P.h),q=E(P,G),U=R(q.at)+Math.abs(G-S)*.8+(1-B)*3+q.cost*.25;U<L&&(L=U,A=q)})}return A}function v(R,A,L){if(r.x=A,r.y=L,r.face=null,r.back=!1,r.fast=1.7,A||L){s=l=c=null,_=null,u=0,h=.7;return}if(s){let T=s[0],G=T[0]-n.x,B=T[1]-n.y,q=Math.hypot(G,B),U=s.length===1;if(f=Math.abs(n.speed)<.08&&Math.abs(n.spin)<.15?f+R:0,q<(U?.1:.35)||f>3){if(s.shift(),f=0,!s.length){s=null,u=0;let V=c;c=null,V?.()}return}_=null;let z=Math.min(1,(U?.15:.45)+q*.9);r.x=G/q*z,r.y=B/q*z,r.fast=1.6,r.back=U&&q<.8;return}if(l){if(r.face=_=l.heading,Math.abs(Oi(l.heading-n.heading))<.07&&Math.abs(n.speed)<.15||(f+=R)>3){let G=l;l=null,!G.panel.done&&!G.panel.self&&t.begin(G.panel,G.i)}return}if(_===null&&Math.abs(n.spin)<.3&&(_=n.heading),r.face=_,t.busy){u=0,h=Math.min(h,.15);return}if((u+=R)<h)return;h=.15;let P=t.within();if(P){t.begin(P.panel,P.i);return}let S=b();if(S)y(S.at,()=>{l=S,f=0})||e.finish(S.panel,n.x,n.y);else if(e.panels.every(T=>T.done)&&(m+=R)>25){m=0,e.clear();for(let T of i.boxes)i.wall(T,!1)}}function M(R){if(!(!(r.x||r.y)||s||l||Math.abs(n.speed)<.4))for(let A of e.panels)A.self||A.done||A===t.panel||A.sections.some(L=>Math.hypot(L.x-n.x,L.y-n.y)<1.7&&(n.x-L.x)*A.nx+(n.y-L.y)*A.ny>.25)&&(A.seen+=R)>.35&&e.finish(A,n.x,n.y)}return{get panel(){return t.panel??l?.panel??null},get goal(){return h>2&&s?s[s.length-1]:null},tick(R,A,L){if(v(R,A,L),M(R),i.step(Math.min(R,1/24)),e.tick(R),++g%12===0)for(let P of i.boxes)!P.up&&e.standing(P)&&i.clear(P)&&i.wall(P,!0)},send(R,A){if(t.panel){let{panel:G}=t;t.stop(),e.finish(G,n.x,n.y)}if(s=l=null,u=0,h=3,A===void 0){y(R);return}let L=i.point(i.firstProp+A),P=n.x-L[0],S=n.y-L[1],T=Math.hypot(P,S)||1;T<1.05?t.shove(A):y([L[0]+P/T*.95,L[1]+S/T*.95],()=>t.shove(A))}}}function hf(){let i=Kd().map(l=>({...l,time:-1,wait:null})),e=$d(),t=[],n=[];e.forEach((l,u)=>{Object.assign(l,{id:u,step:0,self:!1,done:!1,seen:0}),l.steps=["frame",...l.sections[0].boards.map((h,f)=>`board${f}`),"screw","tape","sand"],l.sections.forEach(h=>{h.panel=l,h.screw=l.h+.1,h.tape=-.1,h.smooth=l.h+.1,h.dirty=!0,h.boards=h.boards.map((f,m)=>f.map(([g,_,y,E])=>{let b={section:h,course:m,a:g,b:_,z0:y,z1:E,time:-1};return n.push(b),b}))})});let r=(l,u,h)=>t.push({t:-l,length:u,tick:h}),s=l=>l.done=l.step>=l.steps.length,c={pieces:i,parts:n,panels:e,changed:!1,frame(l,u,h){for(let f of i)f.wall===l.wall&&f.time<0&&f.wait===null&&f.s>l.a-.2&&f.s<l.b+.2&&(f.wait=f===h?0:Math.abs(f.s-u)*.17);h&&(h.time=9,h.wait=null)},work(l,u,h=0,f=1){let m=l.panel.h,g=(_,y,E,b)=>r(h,b*f,v=>{l[_]=y+(E-y)*v,l.dirty=!0});if(u.startsWith("board"))for(let _ of l.boards[+u.slice(5)])_.time<0&&r(h,.45*f,y=>{_.time=Math.max(_.time,y)});else u==="screw"?g("screw",m+.1,0,.35*m):u==="tape"?g("tape",-.1,m+.4,.33*m):u==="sand"&&g("smooth",m+.1,-.1,.33*m)},set(l,u){for(let h of l.boards[u])h.time=1},next(l){l.step++,s(l),c.changed=!0},finish(l,u,h){if(l.self||l.done)return;l.self=!0;let f=l.sections.reduce((_,y)=>Math.hypot(y.x-u,y.y-h)<Math.hypot(_.x-u,_.y-h)?y:_),m=(f.a+f.b)/2,g=0;for(let _=l.step;_<l.steps.length;_++){let y=l.steps[_];if(y==="frame")r(0,.01,()=>c.frame(l,m)),g+=i.some(E=>E.wall===l.wall&&E.s>l.a&&E.s<l.b&&E.time<0)?1.5:.1;else{for(let E of l.sections)c.work(E,y,g+Math.abs((E.a+E.b)/2-m)*.12,.8);g+=y.startsWith("board")?.4:.55}}r(g+1.2,.01,()=>{l.step=l.steps.length,s(l),c.changed=!0})},tick(l){for(let u=t.length-1;u>=0;u--){let h=t[u];h.t+=l,!(h.t<0)&&(h.tick(Math.min(1,h.t/h.length)),h.t>=h.length&&t.splice(u,1))}for(let u of i)u.wait!==null&&(u.wait-=l)<=0&&(u.wait=null,u.time=0)},clear(){t.length=0;for(let l of i)l.sink=l.time>=0,l.time=-1,l.wait=null,l.fall=void 0;for(let l of n)l.time>=0&&r(0,.8,u=>{l.time=u<1?1-u:-1});for(let l of e){Object.assign(l,{step:0,self:!1,done:!1,seen:0});for(let u of l.sections)u.screw=l.h+.1,u.tape=-.1,u.smooth=l.h+.1,u.dirty=!0}},standing(l){return i.some(u=>u.wall===l.wall&&Math.abs(u.s-l.s)<l.hs+.25&&u.time>.6)}};return c}var Jl=(i,e,t)=>Math.min(t,Math.max(e,i)),Yv=i=>i*i*i*(i*(6*i-15)+10),Jv=.85,Zv=(i,e)=>i+Math.round((e-i)/(2*Math.PI))*2*Math.PI;function df(i,e){let t={az:0,r:.3,z:.45,yaw:0,pitch:-.4,lift:0},n={tool:"grip",load:null,open:1,grip:1,panel:null,busy:!1,look:null,boards:4,studs:5,spin:0,contact:0,tcp:[0,0,0]},r=null,s=null,c=0;function l(b){let v=[Math.cos(b.yaw),Math.sin(b.yaw),0],M,R;if(b.deck)M=b.deck,R=v;else if(b.base){let P=i.fromBase(b.base,v);({p:M,d:R}=i.onDeck(P.p,P.d))}else({p:M,d:R}=i.onDeck(b.world,v));let A=Zv(Math.atan2(M[1],M[0]),t.az);Math.abs(A)>4&&(A-=Math.sign(A)*2*Math.PI);let L=b.lift??(b.world?b.world[2]:b.base?b.base[2]:_t.deck+$l)-$l-_t.deck;return{az:A,r:Math.min(.97,Math.hypot(M[0],M[1])),z:M[2],yaw:A+Oi(Math.atan2(R[1],R[0])-A),pitch:b.pitch??0,lift:Jl(L,0,_t.rise)}}function u(b){if(s){s.t+=b/s.time;let P=l(s.to()),S=Yv(Math.min(1,s.t));for(let G in t)t[G]=s.from[G]+(P[G]-s.from[G])*S;let T=Math.sin(Math.PI*Math.min(1,s.t));if(t.r=Math.max(.2,t.r-(s.tuck??0)*T),s.t>=1){let G=s.end;s=null,G?.()}}else{let P=Math.abs(i.state.speed)>.35||!n.look,S={deck:[.34,0,.5],yaw:0,pitch:-.35,lift:0};if(!P){let{p:B}=i.onDeck([...n.look,.1],[1,0,0]),q=Math.atan2(B[1],B[0]);S={deck:[Math.cos(q)*.4,Math.sin(q)*.4,.62],yaw:q,pitch:Jl(Math.atan2(B[2]-.62,Math.hypot(B[0],B[1])-.4),-1.2,.3),lift:.12}}let T=l(S),G=1-Math.exp(-b*(P?5:6.5));for(let B in t)t[B]+=(T[B]-t[B])*G}let{aim:v}=i,M=Math.cos(t.yaw),R=Math.sin(t.yaw),A=Math.cos(t.pitch),L=Math.sin(t.pitch);v.p=[Math.cos(t.az)*t.r,Math.sin(t.az)*t.r,t.z],v.z=[A*M,A*R,L],v.x=[-L*M,-L*R,A],v.lift=t.lift,n.tcp=i.point(i.ids.tool,[0,0,.15])}let h=(b,v,M)=>({time:b,to:v,...M}),f=b=>{n.load=b,i.carry(b)};function*m(b){if(n.tool===b)return;let v=(A,L)=>()=>({deck:[Mr,A,L],yaw:0,pitch:-Math.PI/2,lift:t.lift}),M=sa[n.tool],R=sa[b];yield h(.4,v(M,.3),{tuck:.1}),n.open=0,yield h(.12,v(M,.16)),n.tool=null,yield h(.1+Math.abs(R-M)*.4,v(R,.16)),n.tool=b,yield h(.12,v(R,.32)),n.open=1}function*g(b,v){let M=b.sections[v],R=(M.a+M.b)/2,A=b.h,L=Math.atan2(-b.ny,-b.nx),P=(z,V,H)=>()=>{let[K,X]=b.at(z);return{world:[K+b.nx*H,X+b.ny*H,V],yaw:L}},S=z=>b.sections.forEach((V,H)=>{H!==v&&e.work(V,z,.12+Math.abs(H-v)*.22)});if(b.steps[b.step]==="frame"){let z=e.pieces.filter(V=>V.wall===b.wall&&V.s>b.a-.1&&V.s<b.b+.1);if(z.some(V=>V.time<0&&V.wait===null)){yield*m("grip");let V=z.filter(K=>K.hz>.9&&K.time<0),H=V.reduce((K,X)=>Math.abs(X.s-R)<Math.abs(K.s-R)?X:K,V[0]);if(H&&Math.abs(H.s-R)<.7){let K=ie=>()=>({base:[_t.foot,_t.studs[0],ie],yaw:0,pitch:-Math.PI/2}),X=yr[b.wall].t/2;n.grip=1,yield h(.36,K(.62)),yield h(.16,K(_t.studs[1]+.02),{end:()=>{n.grip=0}}),yield h(.08,K(_t.studs[1]+.02)),f("stud"),n.studs=Math.max(1,n.studs-1),yield h(.2,K(.8)),yield h(.62,P(H.s,A/2+.06,.2),{tuck:.06}),yield h(.24,P(H.s,A/2,-X)),f(null),n.grip=1,n.contact=1,e.frame(b,H.s,H),yield h(.2,P(H.s,A/2,.22))}else e.frame(b,R)}e.next(b)}let T=[_t.rack+.02,0,.93],G=(z,V)=>()=>({base:[T[0]+z,0,T[2]+V],yaw:Math.PI,pitch:-_t.lean});for(let z=b.step-1;z<M.boards.length;z++){yield*m("cup");let V=(z+.5)*1.22;yield h(z?.42:.36,G(.16,0),{tuck:.08}),yield h(.14,G(0,0)),f("board"),n.course=z,n.section=M,n.boards--,yield h(.2,G(.14,.2)),yield h(.62+z*.1,P(R,V+.03,.17),{tuck:.04}),yield h(.17,P(R,V,.0125)),f(null),n.contact=1,n.course=null,e.set(M,z),S(`board${z}`),e.next(b),n.boards||(n.boards=4),yield h(.1,P(R,V,.12))}let B=A-.3,q=.48,U={screw:["drive",B,q,.4,"screw",A+.1,0],tape:["tape",q,B,.36,"tape",-.1,A+.4],sand:["sand",B,q,.36,"smooth",A+.1,-.1]};for(let z of["screw","tape","sand"]){if(b.steps.indexOf(z)<b.step)continue;let[V,H,K,X,ie,ne,ue]=U[z];yield*m(V),yield h(.3,P(R,H,.1)),yield h(.08,P(R,H,.0125)),S(z),n.press=()=>{let we=Jl((n.tcp[2]-H)/(K-H),0,1);M[ie]=ne+(ue-ne)*we,M.dirty=!0},yield h(X*(A-.6),P(R,K,.0125)),n.press=null,M[ie]=ue,M.dirty=!0,e.next(b),yield h(.1,P(R,K,.12))}}function*_(b){let v=()=>i.point(i.firstProp+b),M=v(),R=M[0]-i.state.x,A=M[1]-i.state.y,L=Math.hypot(R,A),P=[R/L,A/L],S=Math.atan2(P[1],P[0]),T=(G,B)=>()=>({world:[M[0]+P[0]*G,M[1]+P[1]*G,B],yaw:S,pitch:-.75,lift:0});yield*m("grip"),n.grip=0,yield h(.4,T(-.42,.42)),yield h(.2,T(-.3,.26)),yield h(.24,T(.3,.26)),yield h(.25,T(-.2,.5)),n.grip=1}let y=()=>{r=null,s=null,n.press=null,n.panel=null,n.busy=!1,n.course=null,n.open=1,n.tool??="grip",n.load&&f(null),n.boards<1&&(n.boards=4)},E=b=>{r=b,n.busy=!0,c=0};return Object.assign(n,{stop:y,begin(b,v){y(),n.panel=b,n.at=v,E(g(b,v))},shove(b){y(),E(_(b))},within(){let b=null,v=.22;for(let M of e.panels)M.done||M.self||M.sections.forEach((R,A)=>{let{p:L}=i.onDeck([R.x,R.y,0],[1,0,0]),P=Math.hypot(L[0],L[1]),S=(i.state.x-R.x)*M.nx+(i.state.y-R.y)*M.ny;S>.5&&Math.abs(P-.86)+(S<P*.8?1:0)<v&&(v=Math.abs(P-.86),b={panel:M,i:A})});return b},tick(b){if(r&&!s){let{value:v,done:M}=r.next();M?y():s={...v,t:0,from:{...t},time:v.time*Jv}}if(u(b),n.press?.(),n.contact=Math.max(0,n.contact-b*3),n.panel){let v=n.panel.sections[n.at],{p:M}=i.onDeck([v.x,v.y,0],[1,0,0]);if(c=Math.hypot(M[0],M[1])>1.12?c+b:0,c>.25){let R=n.panel;y(),e.finish(R,i.state.x,i.state.y)}}}}),i.before=n.tick,n}var rp=0,Ou=1,sp=2;var zr=1,ap=2,Fs=3,Nn=0,Sn=1,Un=2,Gr=0,Ns=1,ku=2,Bu=3,zu=4,op=5;var Hr=100,cp=101,lp=102,up=103,hp=104,dp=200,fp=201,pp=202,mp=203,Gu=204,Hu=205,gp=206,_p=207,vp=208,bp=209,xp=210,yp=211,Sp=212,Mp=213,wp=214,oc=0,cc=1,lc=2,ms=3,uc=4,hc=5,dc=6,fc=7,Ic=0,Ep=1,Tp=2,Ei=0,Vu=1,Wu=2,qu=3,Wa=4,Xu=5,ju=6,Ku=7,wu="attached",Ap="detached",$u=300,Zi=301,dr=302,qa=303,Xa=304,cr=1e3,Yn=1001,gs=1002,Xt=1003,Us=1004;var ja=1005;var hn=1006,Lc=1007;var Ti=1008;var On=1009,Yu=1010,Ju=1011,Os=1012,Dc=1013,li=1014,Ln=1015,ui=1016,Fc=1017,Nc=1018,Vr=1020,Zu=35902,Qu=35899,eh=1021,th=1022,Qn=1023,bi=1026,Ai=1027,Uc=1028,Oc=1029,fr=1030,kc=1031;var Bc=1033,Ka=33776,$a=33777,Ya=33778,Ja=33779,zc=35840,Gc=35841,Hc=35842,Vc=35843,Wc=36196,qc=37492,Xc=37496,jc=37488,Kc=37489,Za=37490,$c=37491,Yc=37808,Jc=37809,Zc=37810,Qc=37811,el=37812,tl=37813,nl=37814,il=37815,rl=37816,sl=37817,al=37818,ol=37819,cl=37820,ll=37821,ul=36492,hl=36494,dl=36495,fl=36283,pl=36284,Qa=36285,ml=36286;var Pr=2300,Ir=2301,sc=2302,Eu=2303,Tu=2400,Au=2401,Ru=2402,Rp=2500;var nh=0,eo=1,ks=2,Cp=3200;var to=0,Pp=1,Qi="",cn="srgb",Pn="srgb-linear",ba="linear",Ot="srgb";var ac=7680;var Ip=519,Lp=512,Dp=513,Fp=514,ih=515,Np=516,Up=517,rh=518,sh=519,ah=35044;var oh="300 es",Jn=2e3,_s=2001;function Qv(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var eb={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(eb.Float16Array=Float16Array);function tb(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function vs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Op(){let i=vs("canvas");return i.style.display="block",i}var ff={},bs=null;function xa(...i){let e="THREE."+i.shift();bs?bs("log",e,...i):console.log(e,...i)}function kp(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Qe(...i){i=kp(i);let e="THREE."+i.shift();if(bs)bs("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function ut(...i){i=kp(i);let e="THREE."+i.shift();if(bs)bs("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Zn(...i){let e=i.join(" ");e in ff||(ff[e]=!0,Qe(...i))}function Bp(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var zp={[oc]:oc,[lc]:dc,[uc]:uc,[ms]:hc,[cc]:cc,[dc]:lc,[fc]:fc,[hc]:ms},xi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,c=r.length;s<c;s++)r[s].call(this,e);e.target=null}}},Mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],pf=1234567,_a=Math.PI/180,Lr=180/Math.PI;function Ri(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Mn[i&255]+Mn[i>>8&255]+Mn[i>>16&255]+Mn[i>>24&255]+"-"+Mn[e&255]+Mn[e>>8&255]+"-"+Mn[e>>16&15|64]+Mn[e>>24&255]+"-"+Mn[t&63|128]+Mn[t>>8&255]+"-"+Mn[t>>16&255]+Mn[t>>24&255]+Mn[n&255]+Mn[n>>8&255]+Mn[n>>16&255]+Mn[n>>24&255]).toLowerCase()}function St(i,e,t){return Math.max(e,Math.min(t,i))}function ch(i,e){return(i%e+e)%e}function nb(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function ib(i,e,t){return i!==e?(t-i)/(e-i):0}function va(i,e,t){return(1-t)*i+t*e}function rb(i,e,t,n){return va(i,e,1-Math.exp(-t*n))}function sb(i,e=1){return e-Math.abs(ch(i,e*2)-e)}function ab(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function ob(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function cb(i,e){return i+Math.floor(Math.random()*(e-i+1))}function lb(i,e){return i+Math.random()*(e-i)}function ub(i){return i*(.5-Math.random())}function hb(i){i!==void 0&&(pf=i);let e=pf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function db(i){return i*_a}function fb(i){return i*Lr}function pb(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function mb(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function no(i){return Math.pow(2,Math.floor(Math.log2(i)))}function gb(i,e,t,n,r){let s=Math.cos,c=Math.sin,l=s(t/2),u=c(t/2),h=s((e+n)/2),f=c((e+n)/2),m=s((e-n)/2),g=c((e-n)/2),_=s((n-e)/2),y=c((n-e)/2);switch(r){case"XYX":i.set(l*f,u*m,u*g,l*h);break;case"YZY":i.set(u*g,l*f,u*m,l*h);break;case"ZXZ":i.set(u*m,u*g,l*f,l*h);break;case"XZX":i.set(l*f,u*y,u*_,l*h);break;case"YXY":i.set(u*_,l*f,u*y,l*h);break;case"ZYZ":i.set(u*y,u*_,l*f,l*h);break;default:Qe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function gl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function lh(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=gl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function uh(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=gl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Bs={DEG2RAD:_a,RAD2DEG:Lr,generateUUID:Ri,clamp:St,euclideanModulo:ch,mapLinear:nb,inverseLerp:ib,lerp:va,damp:rb,pingpong:sb,smoothstep:ab,smootherstep:ob,randInt:cb,randFloat:lb,randFloatSpread:ub,seededRandom:hb,degToRad:db,radToDeg:fb,isPowerOfTwo:pb,ceilPowerOfTwo:mb,floorPowerOfTwo:no,setQuaternionFromProperEuler:gb,normalize:uh,denormalize:lh},it=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=St(this.x,e.x,t.x),this.y=St(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=St(this.x,e,t),this.y=St(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(St(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(St(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,c=this.y-e.y;return this.x=s*n-c*r+e.x,this.y=s*r+c*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},an=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,c,l){let u=n[r+0],h=n[r+1],f=n[r+2],m=n[r+3],g=s[c+0],_=s[c+1],y=s[c+2],E=s[c+3];if(m!==E||u!==g||h!==_||f!==y){let b=u*g+h*_+f*y+m*E;b<0&&(g=-g,_=-_,y=-y,E=-E,b=-b);let v=1-l;if(b<.9995){let M=Math.acos(b),R=Math.sin(M);v=Math.sin(v*M)/R,l=Math.sin(l*M)/R,u=u*v+g*l,h=h*v+_*l,f=f*v+y*l,m=m*v+E*l}else{u=u*v+g*l,h=h*v+_*l,f=f*v+y*l,m=m*v+E*l;let M=1/Math.sqrt(u*u+h*h+f*f+m*m);u*=M,h*=M,f*=M,m*=M}}e[t]=u,e[t+1]=h,e[t+2]=f,e[t+3]=m}static multiplyQuaternionsFlat(e,t,n,r,s,c){let l=n[r],u=n[r+1],h=n[r+2],f=n[r+3],m=s[c],g=s[c+1],_=s[c+2],y=s[c+3];return e[t]=l*y+f*m+u*_-h*g,e[t+1]=u*y+f*g+h*m-l*_,e[t+2]=h*y+f*_+l*g-u*m,e[t+3]=f*y-l*m-u*g-h*_,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,c=e._order,l=Math.cos,u=Math.sin,h=l(n/2),f=l(r/2),m=l(s/2),g=u(n/2),_=u(r/2),y=u(s/2);switch(c){case"XYZ":this._x=g*f*m+h*_*y,this._y=h*_*m-g*f*y,this._z=h*f*y+g*_*m,this._w=h*f*m-g*_*y;break;case"YXZ":this._x=g*f*m+h*_*y,this._y=h*_*m-g*f*y,this._z=h*f*y-g*_*m,this._w=h*f*m+g*_*y;break;case"ZXY":this._x=g*f*m-h*_*y,this._y=h*_*m+g*f*y,this._z=h*f*y+g*_*m,this._w=h*f*m-g*_*y;break;case"ZYX":this._x=g*f*m-h*_*y,this._y=h*_*m+g*f*y,this._z=h*f*y-g*_*m,this._w=h*f*m+g*_*y;break;case"YZX":this._x=g*f*m+h*_*y,this._y=h*_*m+g*f*y,this._z=h*f*y-g*_*m,this._w=h*f*m-g*_*y;break;case"XZY":this._x=g*f*m-h*_*y,this._y=h*_*m-g*f*y,this._z=h*f*y+g*_*m,this._w=h*f*m+g*_*y;break;default:Qe("Quaternion: .setFromEuler() encountered an unknown order: "+c)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],c=t[1],l=t[5],u=t[9],h=t[2],f=t[6],m=t[10],g=n+l+m;if(g>0){let _=.5/Math.sqrt(g+1);this._w=.25/_,this._x=(f-u)*_,this._y=(s-h)*_,this._z=(c-r)*_}else if(n>l&&n>m){let _=2*Math.sqrt(1+n-l-m);this._w=(f-u)/_,this._x=.25*_,this._y=(r+c)/_,this._z=(s+h)/_}else if(l>m){let _=2*Math.sqrt(1+l-n-m);this._w=(s-h)/_,this._x=(r+c)/_,this._y=.25*_,this._z=(u+f)/_}else{let _=2*Math.sqrt(1+m-n-l);this._w=(c-r)/_,this._x=(s+h)/_,this._y=(u+f)/_,this._z=.25*_}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(St(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,c=e._w,l=t._x,u=t._y,h=t._z,f=t._w;return this._x=n*f+c*l+r*h-s*u,this._y=r*f+c*u+s*l-n*h,this._z=s*f+c*h+n*u-r*l,this._w=c*f-n*l-r*u-s*h,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,s=e._z,c=e._w,l=this.dot(e);l<0&&(n=-n,r=-r,s=-s,c=-c,l=-l);let u=1-t;if(l<.9995){let h=Math.acos(l),f=Math.sin(h);u=Math.sin(u*h)/f,t=Math.sin(t*h)/f,this._x=this._x*u+n*t,this._y=this._y*u+r*t,this._z=this._z*u+s*t,this._w=this._w*u+c*t,this._onChangeCallback()}else this._x=this._x*u+n*t,this._y=this._y*u+r*t,this._z=this._z*u+s*t,this._w=this._w*u+c*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},ee=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(mf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(mf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,c=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*c,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*c,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*c,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,c=e.y,l=e.z,u=e.w,h=2*(c*r-l*n),f=2*(l*t-s*r),m=2*(s*n-c*t);return this.x=t+u*h+c*m-l*f,this.y=n+u*f+l*h-s*m,this.z=r+u*m+s*f-c*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=St(this.x,e.x,t.x),this.y=St(this.y,e.y,t.y),this.z=St(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=St(this.x,e,t),this.y=St(this.y,e,t),this.z=St(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(St(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,c=t.x,l=t.y,u=t.z;return this.x=r*u-s*l,this.y=s*c-n*u,this.z=n*l-r*c,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Zl.copy(this).projectOnVector(e),this.sub(Zl)}reflect(e){return this.sub(Zl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(St(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Zl=new ee,mf=new an,ft=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,s,c,l,u,h){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,c,l,u,h)}set(e,t,n,r,s,c,l,u,h){let f=this.elements;return f[0]=e,f[1]=r,f[2]=l,f[3]=t,f[4]=s,f[5]=u,f[6]=n,f[7]=c,f[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,c=n[0],l=n[3],u=n[6],h=n[1],f=n[4],m=n[7],g=n[2],_=n[5],y=n[8],E=r[0],b=r[3],v=r[6],M=r[1],R=r[4],A=r[7],L=r[2],P=r[5],S=r[8];return s[0]=c*E+l*M+u*L,s[3]=c*b+l*R+u*P,s[6]=c*v+l*A+u*S,s[1]=h*E+f*M+m*L,s[4]=h*b+f*R+m*P,s[7]=h*v+f*A+m*S,s[2]=g*E+_*M+y*L,s[5]=g*b+_*R+y*P,s[8]=g*v+_*A+y*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],c=e[4],l=e[5],u=e[6],h=e[7],f=e[8];return t*c*f-t*l*h-n*s*f+n*l*u+r*s*h-r*c*u}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],c=e[4],l=e[5],u=e[6],h=e[7],f=e[8],m=f*c-l*h,g=l*u-f*s,_=h*s-c*u,y=t*m+n*g+r*_;if(y===0)return this.set(0,0,0,0,0,0,0,0,0);let E=1/y;return e[0]=m*E,e[1]=(r*h-f*n)*E,e[2]=(l*n-r*c)*E,e[3]=g*E,e[4]=(f*t-r*u)*E,e[5]=(r*s-l*t)*E,e[6]=_*E,e[7]=(n*u-h*t)*E,e[8]=(c*t-n*s)*E,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,c,l){let u=Math.cos(s),h=Math.sin(s);return this.set(n*u,n*h,-n*(u*c+h*l)+c+e,-r*h,r*u,-r*(-h*c+u*l)+l+t,0,0,1),this}scale(e,t){return Zn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ql.makeScale(e,t)),this}rotate(e){return Zn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ql.makeRotation(-e)),this}translate(e,t){return Zn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ql.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ql=new ft,gf=new ft().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),_f=new ft().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function _b(){let i={enabled:!0,workingColorSpace:Pn,spaces:{},convert:function(r,s,c){return this.enabled===!1||s===c||!s||!c||(this.spaces[s].transfer===Ot&&(r.r=Wi(r.r),r.g=Wi(r.g),r.b=Wi(r.b)),this.spaces[s].primaries!==this.spaces[c].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[c].fromXYZ)),this.spaces[c].transfer===Ot&&(r.r=ps(r.r),r.g=ps(r.g),r.b=ps(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Qi?ba:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,c){return r.copy(this.spaces[c].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Pn]:{primaries:e,whitePoint:n,transfer:ba,toXYZ:gf,fromXYZ:_f,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:cn},outputColorSpaceConfig:{drawingBufferColorSpace:cn}},[cn]:{primaries:e,whitePoint:n,transfer:Ot,toXYZ:gf,fromXYZ:_f,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:cn}}}),i}var yt=_b();function Wi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ps(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var es,pc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{es===void 0&&(es=vs("canvas")),es.width=e.width,es.height=e.height;let r=es.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=es}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=vs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let c=0;c<s.length;c++)s[c]=Wi(s[c]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Wi(t[n]/255)*255):t[n]=Wi(t[n]);return{data:t,width:e.width,height:e.height}}else return Qe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},vb=0,xs=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:vb++}),this.uuid=Ri(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let c=0,l=r.length;c<l;c++)r[c].isDataTexture?s.push(eu(r[c].image)):s.push(eu(r[c]))}else s=eu(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function eu(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?pc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Qe("Texture: Unable to serialize Texture."),{})}var bb=0,tu=new ee,dn=class i extends xi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Yn,r=Yn,s=hn,c=Ti,l=Qn,u=On,h=i.DEFAULT_ANISOTROPY,f=Qi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:bb++}),this.uuid=Ri(),this.name="",this.source=new xs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=c,this.anisotropy=h,this.format=l,this.internalFormat=null,this.type=u,this.offset=new it(0,0),this.repeat=new it(1,1),this.center=new it(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ft,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(tu).x}get height(){return this.source.getSize(tu).y}get depth(){return this.source.getSize(tu).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Qe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){Qe(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==$u)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case cr:e.x=e.x-Math.floor(e.x);break;case Yn:e.x=e.x<0?0:1;break;case gs:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case cr:e.y=e.y-Math.floor(e.y);break;case Yn:e.y=e.y<0?0:1;break;case gs:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};dn.DEFAULT_IMAGE=null;dn.DEFAULT_MAPPING=$u;dn.DEFAULT_ANISOTROPY=1;var Ct=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,c=e.elements;return this.x=c[0]*t+c[4]*n+c[8]*r+c[12]*s,this.y=c[1]*t+c[5]*n+c[9]*r+c[13]*s,this.z=c[2]*t+c[6]*n+c[10]*r+c[14]*s,this.w=c[3]*t+c[7]*n+c[11]*r+c[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=St(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,u=e.elements,h=u[0],f=u[4],m=u[8],g=u[1],_=u[5],y=u[9],E=u[2],b=u[6],v=u[10];if(Math.abs(f-g)<.01&&Math.abs(m-E)<.01&&Math.abs(y-b)<.01){if(Math.abs(f+g)<.1&&Math.abs(m+E)<.1&&Math.abs(y+b)<.1&&Math.abs(h+_+v-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let R=(h+1)/2,A=(_+1)/2,L=(v+1)/2,P=(f+g)/4,S=(m+E)/4,T=(y+b)/4;return R>A&&R>L?R<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(R),r=P/n,s=S/n):A>L?A<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(A),n=P/r,s=T/r):L<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(L),n=S/s,r=T/s),this.set(n,r,s,t),this}let M=Math.sqrt((b-y)*(b-y)+(m-E)*(m-E)+(g-f)*(g-f));return Math.abs(M)<.001&&(M=1),this.x=(b-y)/M,this.y=(m-E)/M,this.z=(g-f)/M,this.w=Math.acos((h+_+v-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=St(this.x,e.x,t.x),this.y=St(this.y,e.y,t.y),this.z=St(this.z,e.z,t.z),this.w=St(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=St(this.x,e,t),this.y=St(this.y,e,t),this.z=St(this.z,e,t),this.w=St(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(St(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},mc=class extends xi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:hn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ct(0,0,e,t),this.scissorTest=!1,this.viewport=new Ct(0,0,e,t),this.textures=[];let r=n.count;for(let s=0;s<r;s++)this.textures[s]=new dn({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:hn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,c=this.textures.length;s<c;s++){let l=this.textures[s],u=l.images?l.images[0]:l.image;u.width=e,u.height=t,u.depth=n,l.isData3DTexture!==!0&&(l.isArrayTexture=u.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new xs(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Gn=class extends mc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ya=class extends dn{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Xt,this.minFilter=Xt,this.wrapR=Yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var gc=class extends dn{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Xt,this.minFilter=Xt,this.wrapR=Yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var ht=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,s,c,l,u,h,f,m,g,_,y,E,b){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,c,l,u,h,f,m,g,_,y,E,b)}set(e,t,n,r,s,c,l,u,h,f,m,g,_,y,E,b){let v=this.elements;return v[0]=e,v[4]=t,v[8]=n,v[12]=r,v[1]=s,v[5]=c,v[9]=l,v[13]=u,v[2]=h,v[6]=f,v[10]=m,v[14]=g,v[3]=_,v[7]=y,v[11]=E,v[15]=b,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/ts.setFromMatrixColumn(e,0).length(),s=1/ts.setFromMatrixColumn(e,1).length(),c=1/ts.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*c,t[9]=n[9]*c,t[10]=n[10]*c,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,c=Math.cos(n),l=Math.sin(n),u=Math.cos(r),h=Math.sin(r),f=Math.cos(s),m=Math.sin(s);if(e.order==="XYZ"){let g=c*f,_=c*m,y=l*f,E=l*m;t[0]=u*f,t[4]=-u*m,t[8]=h,t[1]=_+y*h,t[5]=g-E*h,t[9]=-l*u,t[2]=E-g*h,t[6]=y+_*h,t[10]=c*u}else if(e.order==="YXZ"){let g=u*f,_=u*m,y=h*f,E=h*m;t[0]=g+E*l,t[4]=y*l-_,t[8]=c*h,t[1]=c*m,t[5]=c*f,t[9]=-l,t[2]=_*l-y,t[6]=E+g*l,t[10]=c*u}else if(e.order==="ZXY"){let g=u*f,_=u*m,y=h*f,E=h*m;t[0]=g-E*l,t[4]=-c*m,t[8]=y+_*l,t[1]=_+y*l,t[5]=c*f,t[9]=E-g*l,t[2]=-c*h,t[6]=l,t[10]=c*u}else if(e.order==="ZYX"){let g=c*f,_=c*m,y=l*f,E=l*m;t[0]=u*f,t[4]=y*h-_,t[8]=g*h+E,t[1]=u*m,t[5]=E*h+g,t[9]=_*h-y,t[2]=-h,t[6]=l*u,t[10]=c*u}else if(e.order==="YZX"){let g=c*u,_=c*h,y=l*u,E=l*h;t[0]=u*f,t[4]=E-g*m,t[8]=y*m+_,t[1]=m,t[5]=c*f,t[9]=-l*f,t[2]=-h*f,t[6]=_*m+y,t[10]=g-E*m}else if(e.order==="XZY"){let g=c*u,_=c*h,y=l*u,E=l*h;t[0]=u*f,t[4]=-m,t[8]=h*f,t[1]=g*m+E,t[5]=c*f,t[9]=_*m-y,t[2]=y*m-_,t[6]=l*f,t[10]=E*m+g}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(xb,e,yb)}lookAt(e,t,n){let r=this.elements;return Bn.subVectors(e,t),Bn.lengthSq()===0&&(Bn.z=1),Bn.normalize(),ir.crossVectors(n,Bn),ir.lengthSq()===0&&(Math.abs(n.z)===1?Bn.x+=1e-4:Bn.z+=1e-4,Bn.normalize(),ir.crossVectors(n,Bn)),ir.normalize(),Co.crossVectors(Bn,ir),r[0]=ir.x,r[4]=Co.x,r[8]=Bn.x,r[1]=ir.y,r[5]=Co.y,r[9]=Bn.y,r[2]=ir.z,r[6]=Co.z,r[10]=Bn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,c=n[0],l=n[4],u=n[8],h=n[12],f=n[1],m=n[5],g=n[9],_=n[13],y=n[2],E=n[6],b=n[10],v=n[14],M=n[3],R=n[7],A=n[11],L=n[15],P=r[0],S=r[4],T=r[8],G=r[12],B=r[1],q=r[5],U=r[9],z=r[13],V=r[2],H=r[6],K=r[10],X=r[14],ie=r[3],ne=r[7],ue=r[11],we=r[15];return s[0]=c*P+l*B+u*V+h*ie,s[4]=c*S+l*q+u*H+h*ne,s[8]=c*T+l*U+u*K+h*ue,s[12]=c*G+l*z+u*X+h*we,s[1]=f*P+m*B+g*V+_*ie,s[5]=f*S+m*q+g*H+_*ne,s[9]=f*T+m*U+g*K+_*ue,s[13]=f*G+m*z+g*X+_*we,s[2]=y*P+E*B+b*V+v*ie,s[6]=y*S+E*q+b*H+v*ne,s[10]=y*T+E*U+b*K+v*ue,s[14]=y*G+E*z+b*X+v*we,s[3]=M*P+R*B+A*V+L*ie,s[7]=M*S+R*q+A*H+L*ne,s[11]=M*T+R*U+A*K+L*ue,s[15]=M*G+R*z+A*X+L*we,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],c=e[1],l=e[5],u=e[9],h=e[13],f=e[2],m=e[6],g=e[10],_=e[14],y=e[3],E=e[7],b=e[11],v=e[15],M=u*_-h*g,R=l*_-h*m,A=l*g-u*m,L=c*_-h*f,P=c*g-u*f,S=c*m-l*f;return t*(E*M-b*R+v*A)-n*(y*M-b*L+v*P)+r*(y*R-E*L+v*S)-s*(y*A-E*P+b*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[1],c=e[5],l=e[9],u=e[2],h=e[6],f=e[10];return t*(c*f-l*h)-n*(s*f-l*u)+r*(s*h-c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],c=e[4],l=e[5],u=e[6],h=e[7],f=e[8],m=e[9],g=e[10],_=e[11],y=e[12],E=e[13],b=e[14],v=e[15],M=t*l-n*c,R=t*u-r*c,A=t*h-s*c,L=n*u-r*l,P=n*h-s*l,S=r*h-s*u,T=f*E-m*y,G=f*b-g*y,B=f*v-_*y,q=m*b-g*E,U=m*v-_*E,z=g*v-_*b,V=M*z-R*U+A*q+L*B-P*G+S*T;if(V===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/V;return e[0]=(l*z-u*U+h*q)*H,e[1]=(r*U-n*z-s*q)*H,e[2]=(E*S-b*P+v*L)*H,e[3]=(g*P-m*S-_*L)*H,e[4]=(u*B-c*z-h*G)*H,e[5]=(t*z-r*B+s*G)*H,e[6]=(b*A-y*S-v*R)*H,e[7]=(f*S-g*A+_*R)*H,e[8]=(c*U-l*B+h*T)*H,e[9]=(n*B-t*U-s*T)*H,e[10]=(y*P-E*A+v*M)*H,e[11]=(m*A-f*P-_*M)*H,e[12]=(l*G-c*q-u*T)*H,e[13]=(t*q-n*G+r*T)*H,e[14]=(E*R-y*L-b*M)*H,e[15]=(f*L-m*R+g*M)*H,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,c=e.x,l=e.y,u=e.z,h=s*c,f=s*l;return this.set(h*c+n,h*l-r*u,h*u+r*l,0,h*l+r*u,f*l+n,f*u-r*c,0,h*u-r*l,f*u+r*c,s*u*u+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,c){return this.set(1,n,s,0,e,1,c,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,c=t._y,l=t._z,u=t._w,h=s+s,f=c+c,m=l+l,g=s*h,_=s*f,y=s*m,E=c*f,b=c*m,v=l*m,M=u*h,R=u*f,A=u*m,L=n.x,P=n.y,S=n.z;return r[0]=(1-(E+v))*L,r[1]=(_+A)*L,r[2]=(y-R)*L,r[3]=0,r[4]=(_-A)*P,r[5]=(1-(g+v))*P,r[6]=(b+M)*P,r[7]=0,r[8]=(y+R)*S,r[9]=(b-M)*S,r[10]=(1-(g+E))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let c=ts.set(r[0],r[1],r[2]).length(),l=ts.set(r[4],r[5],r[6]).length(),u=ts.set(r[8],r[9],r[10]).length();s<0&&(c=-c),ri.copy(this);let h=1/c,f=1/l,m=1/u;return ri.elements[0]*=h,ri.elements[1]*=h,ri.elements[2]*=h,ri.elements[4]*=f,ri.elements[5]*=f,ri.elements[6]*=f,ri.elements[8]*=m,ri.elements[9]*=m,ri.elements[10]*=m,t.setFromRotationMatrix(ri),n.x=c,n.y=l,n.z=u,this}makePerspective(e,t,n,r,s,c,l=Jn,u=!1){let h=this.elements,f=2*s/(t-e),m=2*s/(n-r),g=(t+e)/(t-e),_=(n+r)/(n-r),y,E;if(u)y=s/(c-s),E=c*s/(c-s);else if(l===Jn)y=-(c+s)/(c-s),E=-2*c*s/(c-s);else if(l===_s)y=-c/(c-s),E=-c*s/(c-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return h[0]=f,h[4]=0,h[8]=g,h[12]=0,h[1]=0,h[5]=m,h[9]=_,h[13]=0,h[2]=0,h[6]=0,h[10]=y,h[14]=E,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,t,n,r,s,c,l=Jn,u=!1){let h=this.elements,f=2/(t-e),m=2/(n-r),g=-(t+e)/(t-e),_=-(n+r)/(n-r),y,E;if(u)y=1/(c-s),E=c/(c-s);else if(l===Jn)y=-2/(c-s),E=-(c+s)/(c-s);else if(l===_s)y=-1/(c-s),E=-s/(c-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return h[0]=f,h[4]=0,h[8]=0,h[12]=g,h[1]=0,h[5]=m,h[9]=0,h[13]=_,h[2]=0,h[6]=0,h[10]=y,h[14]=E,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ts=new ee,ri=new ht,xb=new ee(0,0,0),yb=new ee(1,1,1),ir=new ee,Co=new ee,Bn=new ee,vf=new ht,bf=new an,yi=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],c=r[4],l=r[8],u=r[1],h=r[5],f=r[9],m=r[2],g=r[6],_=r[10];switch(t){case"XYZ":this._y=Math.asin(St(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,_),this._z=Math.atan2(-c,s)):(this._x=Math.atan2(g,h),this._z=0);break;case"YXZ":this._x=Math.asin(-St(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(l,_),this._z=Math.atan2(u,h)):(this._y=Math.atan2(-m,s),this._z=0);break;case"ZXY":this._x=Math.asin(St(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(-m,_),this._z=Math.atan2(-c,h)):(this._y=0,this._z=Math.atan2(u,s));break;case"ZYX":this._y=Math.asin(-St(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(g,_),this._z=Math.atan2(u,s)):(this._x=0,this._z=Math.atan2(-c,h));break;case"YZX":this._z=Math.asin(St(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(-f,h),this._y=Math.atan2(-m,s)):(this._x=0,this._y=Math.atan2(l,_));break;case"XZY":this._z=Math.asin(-St(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(g,h),this._y=Math.atan2(l,s)):(this._x=Math.atan2(-f,_),this._y=0);break;default:Qe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return vf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(vf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return bf.setFromEuler(this),this.setFromQuaternion(bf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};yi.DEFAULT_ORDER="XYZ";var ys=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Sb=0,xf=new ee,ns=new an,ki=new ht,Po=new ee,oa=new ee,Mb=new ee,wb=new an,yf=new ee(1,0,0),Sf=new ee(0,1,0),Mf=new ee(0,0,1),wf={type:"added"},Eb={type:"removed"},is={type:"childadded",child:null},nu={type:"childremoved",child:null},iu=!0,ru=!0,$t=class i extends xi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Sb++}),this.uuid=Ri(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new ee,t=new yi,n=new an,r=new ee(1,1,1);function s(){n.setFromEuler(t,!1)}function c(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(c),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new ht},normalMatrix:{value:new ft}}),this.matrix=new ht,this.matrixWorld=new ht,this.matrixAutoUpdate=iu,this.matrixWorldAutoUpdate=ru,this.matrixWorldNeedsUpdate=!1,this.layers=new ys,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ns.setFromAxisAngle(e,t),this.quaternion.multiply(ns),this}rotateOnWorldAxis(e,t){return ns.setFromAxisAngle(e,t),this.quaternion.premultiply(ns),this}rotateX(e){return this.rotateOnAxis(yf,e)}rotateY(e){return this.rotateOnAxis(Sf,e)}rotateZ(e){return this.rotateOnAxis(Mf,e)}translateOnAxis(e,t){return xf.copy(e).applyQuaternion(this.quaternion),this.position.add(xf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(yf,e)}translateY(e){return this.translateOnAxis(Sf,e)}translateZ(e){return this.translateOnAxis(Mf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ki.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Po.copy(e):Po.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),oa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ki.lookAt(oa,Po,this.up):ki.lookAt(Po,oa,this.up),this.quaternion.setFromRotationMatrix(ki),r&&(ki.extractRotation(r.matrixWorld),ns.setFromRotationMatrix(ki),this.quaternion.premultiply(ns.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ut("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(wf),is.child=e,this.dispatchEvent(is),is.child=null):ut("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Eb),nu.child=e,this.dispatchEvent(nu),nu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ki.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ki.multiply(e.parent.matrixWorld)),e.applyMatrix4(ki),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(wf),is.child=e,this.dispatchEvent(is),is.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let c=this.children[n].getObjectByProperty(e,t);if(c!==void 0)return c}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,c=r.length;s<c;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(oa,e,Mb),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(oa,wb,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*r,s[13]+=n-s[1]*t-s[5]*n-s[9]*r,s[14]+=r-s[2]*t-s[6]*n-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let s=this.children;for(let c=0,l=s.length;c<l;c++)s[c].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type="InstancedMesh",r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(l=>({...l})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(l,u){return l[u.uuid]===void 0&&(l[u.uuid]=u.toJSON(e)),u.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let u=l.shapes;if(Array.isArray(u))for(let h=0,f=u.length;h<f;h++){let m=u[h];s(e.shapes,m)}else s(e.shapes,u)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let u=0,h=this.material.length;u<h;u++)l.push(s(e.materials,this.material[u]));r.material=l}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let l=0;l<this.children.length;l++)r.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let l=0;l<this.animations.length;l++){let u=this.animations[l];r.animations.push(s(e.animations,u))}}if(t){let l=c(e.geometries),u=c(e.materials),h=c(e.textures),f=c(e.images),m=c(e.shapes),g=c(e.skeletons),_=c(e.animations),y=c(e.nodes);l.length>0&&(n.geometries=l),u.length>0&&(n.materials=u),h.length>0&&(n.textures=h),f.length>0&&(n.images=f),m.length>0&&(n.shapes=m),g.length>0&&(n.skeletons=g),_.length>0&&(n.animations=_),y.length>0&&(n.nodes=y)}return n.object=r,n;function c(l){let u=[];for(let h in l){let f=l[h];delete f.metadata,u.push(f)}return u}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Zn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),iu}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Zn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),iu=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Zn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ru}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Zn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ru=e}};$t.DEFAULT_UP=new ee(0,1,0);var Kt=class extends $t{constructor(){super(),this.isGroup=!0,this.type="Group"}},Tb={type:"move"},Ss=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Kt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Kt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ee,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ee),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Kt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ee,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ee,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,c=null,l=this._targetRay,u=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){c=!0;for(let E of e.hand.values()){let b=t.getJointPose(E,n),v=this._getHandJoint(h,E);b!==null&&(v.matrix.fromArray(b.transform.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=b.radius),v.visible=b!==null}let f=h.joints["index-finger-tip"],m=h.joints["thumb-tip"],g=f.position.distanceTo(m.position),_=.02,y=.005;h.inputState.pinching&&g>_+y?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&g<=_-y&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else u!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(u.matrix.fromArray(s.transform.matrix),u.matrix.decompose(u.position,u.quaternion,u.scale),u.matrixWorldNeedsUpdate=!0,s.linearVelocity?(u.hasLinearVelocity=!0,u.linearVelocity.copy(s.linearVelocity)):u.hasLinearVelocity=!1,s.angularVelocity?(u.hasAngularVelocity=!0,u.angularVelocity.copy(s.angularVelocity)):u.hasAngularVelocity=!1,u.eventsEnabled&&u.dispatchEvent({type:"gripUpdated",data:e,target:this})));l!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(Tb)))}return l!==null&&(l.visible=r!==null),u!==null&&(u.visible=s!==null),h!==null&&(h.visible=c!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Kt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Gp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},si={h:0,s:0,l:0},Er={h:0,s:0,l:0};function su(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Je=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=cn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,yt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=yt.workingColorSpace){return this.r=e,this.g=t,this.b=n,yt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=yt.workingColorSpace){if(e=ch(e,1),t=St(t,0,1),n=St(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,c=2*n-s;this.r=su(c,s,e+1/3),this.g=su(c,s,e),this.b=su(c,s,e-1/3)}return yt.colorSpaceToWorking(this,r),this}setStyle(e,t=cn){function n(s){s!==void 0&&parseFloat(s)<1&&Qe("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,c=r[1],l=r[2];switch(c){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Qe("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],c=s.length;if(c===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(c===6)return this.setHex(parseInt(s,16),t);Qe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=cn){let n=Gp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Qe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Wi(e.r),this.g=Wi(e.g),this.b=Wi(e.b),this}copyLinearToSRGB(e){return this.r=ps(e.r),this.g=ps(e.g),this.b=ps(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=cn){return yt.workingToColorSpace(wn.copy(this),e),Math.round(St(wn.r*255,0,255))*65536+Math.round(St(wn.g*255,0,255))*256+Math.round(St(wn.b*255,0,255))}getHexString(e=cn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=yt.workingColorSpace){yt.workingToColorSpace(wn.copy(this),t);let n=wn.r,r=wn.g,s=wn.b,c=Math.max(n,r,s),l=Math.min(n,r,s),u,h,f=(l+c)/2;if(l===c)u=0,h=0;else{let m=c-l;switch(h=f<=.5?m/(c+l):m/(2-c-l),c){case n:u=(r-s)/m+(r<s?6:0);break;case r:u=(s-n)/m+2;break;case s:u=(n-r)/m+4;break}u/=6}return e.h=u,e.s=h,e.l=f,e}getRGB(e,t=yt.workingColorSpace){return yt.workingToColorSpace(wn.copy(this),t),e.r=wn.r,e.g=wn.g,e.b=wn.b,e}getStyle(e=cn){yt.workingToColorSpace(wn.copy(this),e);let t=wn.r,n=wn.g,r=wn.b;return e!==cn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(si),this.setHSL(si.h+e,si.s+t,si.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(si),e.getHSL(Er),si.s===0&&(si.h=Er.h),Er.s===0&&(Er.h=si.h);let n=va(si.h,Er.h,t),r=va(si.s,Er.s,t),s=va(si.l,Er.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},wn=new Je;Je.NAMES=Gp;var Dr=class extends $t{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new yi,this.environmentIntensity=1,this.environmentRotation=new yi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ai=new ee,Bi=new ee,au=new ee,zi=new ee,rs=new ee,ss=new ee,Ef=new ee,ou=new ee,cu=new ee,lu=new ee,uu=new Ct,hu=new Ct,du=new Ct,Sa=class i{constructor(e=new ee,t=new ee,n=new ee){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),ai.subVectors(e,t),r.cross(ai);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){ai.subVectors(r,t),Bi.subVectors(n,t),au.subVectors(e,t);let c=ai.dot(ai),l=ai.dot(Bi),u=ai.dot(au),h=Bi.dot(Bi),f=Bi.dot(au),m=c*h-l*l;if(m===0)return s.set(0,0,0),null;let g=1/m,_=(h*u-l*f)*g,y=(c*f-l*u)*g;return s.set(1-_-y,y,_)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,zi)===null?!1:zi.x>=0&&zi.y>=0&&zi.x+zi.y<=1}static getInterpolation(e,t,n,r,s,c,l,u){return this.getBarycoord(e,t,n,r,zi)===null?(u.x=0,u.y=0,"z"in u&&(u.z=0),"w"in u&&(u.w=0),null):(u.setScalar(0),u.addScaledVector(s,zi.x),u.addScaledVector(c,zi.y),u.addScaledVector(l,zi.z),u)}static getInterpolatedAttribute(e,t,n,r,s,c){return uu.setScalar(0),hu.setScalar(0),du.setScalar(0),uu.fromBufferAttribute(e,t),hu.fromBufferAttribute(e,n),du.fromBufferAttribute(e,r),c.setScalar(0),c.addScaledVector(uu,s.x),c.addScaledVector(hu,s.y),c.addScaledVector(du,s.z),c}static isFrontFacing(e,t,n,r){return ai.subVectors(n,t),Bi.subVectors(e,t),ai.cross(Bi).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ai.subVectors(this.c,this.b),Bi.subVectors(this.a,this.b),ai.cross(Bi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,c,l;rs.subVectors(r,n),ss.subVectors(s,n),ou.subVectors(e,n);let u=rs.dot(ou),h=ss.dot(ou);if(u<=0&&h<=0)return t.copy(n);cu.subVectors(e,r);let f=rs.dot(cu),m=ss.dot(cu);if(f>=0&&m<=f)return t.copy(r);let g=u*m-f*h;if(g<=0&&u>=0&&f<=0&&u-f>0)return c=u/(u-f),t.copy(n).addScaledVector(rs,c);lu.subVectors(e,s);let _=rs.dot(lu),y=ss.dot(lu);if(y>=0&&_<=y)return t.copy(s);let E=_*h-u*y;if(E<=0&&h>=0&&y<=0)return l=h/(h-y),t.copy(n).addScaledVector(ss,l);let b=f*y-_*m;if(b<=0&&m-f>=0&&_-y>=0)return Ef.subVectors(s,r),l=(m-f)/(m-f+(_-y)),t.copy(r).addScaledVector(Ef,l);let v=1/(b+E+g);return c=E*v,l=g*v,t.copy(n).addScaledVector(rs,c).addScaledVector(ss,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Hn=class{constructor(e=new ee(1/0,1/0,1/0),t=new ee(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(oi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(oi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=oi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let c=0,l=s.count;c<l;c++)e.isMesh===!0?e.getVertexPosition(c,oi):oi.fromBufferAttribute(s,c),oi.applyMatrix4(e.matrixWorld),this.expandByPoint(oi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Io.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Io.copy(n.boundingBox)),Io.applyMatrix4(e.matrixWorld),this.union(Io)}let r=e.children;for(let s=0,c=r.length;s<c;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,oi),oi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ca),Lo.subVectors(this.max,ca),as.subVectors(e.a,ca),os.subVectors(e.b,ca),cs.subVectors(e.c,ca),!fu(Ab,as,os,cs,Lo)))return!1;rr.subVectors(os,as),sr.subVectors(cs,os),Tr.subVectors(as,cs);let t=[0,-rr.z,rr.y,0,-sr.z,sr.y,0,-Tr.z,Tr.y,rr.z,0,-rr.x,sr.z,0,-sr.x,Tr.z,0,-Tr.x,-rr.y,rr.x,0,-sr.y,sr.x,0,-Tr.y,Tr.x,0];return fu(t,as,os,cs,Lo)?(Do.crossVectors(rr,sr),t=[Do.x,Do.y,Do.z],fu(t,as,os,cs,Lo)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,oi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(oi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Gi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Gi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Gi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Gi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Gi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Gi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Gi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Gi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Gi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Gi=[new ee,new ee,new ee,new ee,new ee,new ee,new ee,new ee],oi=new ee,Io=new Hn,as=new ee,os=new ee,cs=new ee,rr=new ee,sr=new ee,Tr=new ee,ca=new ee,Lo=new ee,Do=new ee,Ar=new ee,Ab=[1,0,0,0,1,0,0,0,1];function fu(i,e,t,n,r){for(let s=0,c=i.length-3;s<=c;s+=3){Ar.fromArray(i,s);let l=r.x*Math.abs(Ar.x)+r.y*Math.abs(Ar.y)+r.z*Math.abs(Ar.z),u=e.dot(Ar),h=t.dot(Ar),f=n.dot(Ar);if(Math.max(-Math.max(u,h,f),Math.min(u,h,f))>l)return!1}return!0}var sn=new ee,Fo=new it,Rb=0,un=class extends xi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Rb++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ah,this.updateRanges=[],this.gpuType=Ln,this.version=0,this._normalizationScale=e!==void 0?gl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Fo.fromBufferAttribute(this,t),Fo.applyMatrix3(e),this.setXY(t,Fo.x,Fo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyMatrix3(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyMatrix4(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyNormalMatrix(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.transformDirection(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):lh(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):uh(e,this.array)}};var Ms=class extends un{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ws=class extends un{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var qt=class extends un{constructor(e,t,n){super(new Float32Array(e),t,n)}},Cb=new Hn,la=new ee,pu=new ee,Dn=class{constructor(e=new ee,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Cb.setFromPoints(e).getCenter(n);let r=0;for(let s=0,c=e.length;s<c;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;la.subVectors(e,this.center);let t=la.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(la,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(pu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(la.copy(e.center).add(pu)),this.expandByPoint(la.copy(e.center).sub(pu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Pb=0,$n=new ht,mu=new $t,ls=new ee,zn=new Hn,ua=new Hn,gi=new ee,No=new ee,Uo=new ee,on=class i extends xi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Pb++}),this.uuid=Ri(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Qv(e)?ws:Ms)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new ft().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return $n.makeRotationFromQuaternion(e),this.applyMatrix4($n),this}rotateX(e){return $n.makeRotationX(e),this.applyMatrix4($n),this}rotateY(e){return $n.makeRotationY(e),this.applyMatrix4($n),this}rotateZ(e){return $n.makeRotationZ(e),this.applyMatrix4($n),this}translate(e,t,n){return $n.makeTranslation(e,t,n),this.applyMatrix4($n),this}scale(e,t,n){return $n.makeScale(e,t,n),this.applyMatrix4($n),this}lookAt(e){return mu.lookAt(e),mu.updateMatrix(),this.applyMatrix4(mu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ls).negate(),this.translate(ls.x,ls.y,ls.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let c=e[r];n.push(c.x,c.y,c.z||0)}this.setAttribute("position",new qt(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&Qe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Hn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ut("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ee(-1/0,-1/0,-1/0),new ee(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];zn.setFromBufferAttribute(s),this.morphTargetsRelative?(No.addVectors(this.boundingBox.min,zn.min),Uo.addVectors(this.boundingBox.max,zn.max),this.boundingBox.expandByPoint(No),this.boundingBox.expandByPoint(Uo)):(this.boundingBox.expandByPoint(zn.min),this.boundingBox.expandByPoint(zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ut('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Dn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ut("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ee,1/0);return}if(e){let n=this.boundingSphere.center;if(zn.setFromBufferAttribute(e),t)for(let s=0,c=t.length;s<c;s++){let l=t[s];ua.setFromBufferAttribute(l),this.morphTargetsRelative?(No.addVectors(zn.min,ua.min),Uo.addVectors(zn.max,ua.max),zn.expandByPoint(No),zn.expandByPoint(Uo)):(zn.expandByPoint(ua.min),zn.expandByPoint(ua.max))}zn.getCenter(n);let r=0;for(let s=0,c=e.count;s<c;s++)gi.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(gi));if(t)for(let s=0,c=t.length;s<c;s++){let l=t[s],u=this.morphTargetsRelative;for(let h=0,f=l.count;h<f;h++)gi.fromBufferAttribute(l,h),u&&(ls.fromBufferAttribute(e,h),gi.add(ls)),r=Math.max(r,n.distanceToSquared(gi))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&ut('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ut("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv,c=this.getAttribute("tangent");(c===void 0||c.count!==n.count)&&(c=new un(new Float32Array(4*n.count),4),this.setAttribute("tangent",c));let l=[],u=[],h=new Uint8Array(n.count);for(let G=0;G<n.count;G++)l[G]=new ee,u[G]=new ee;let f=new ee,m=new ee,g=new ee,_=new it,y=new it,E=new it,b=new ee,v=new ee;function M(G,B,q){h[G]=h[B]=h[q]=1,f.fromBufferAttribute(n,G),m.fromBufferAttribute(n,B),g.fromBufferAttribute(n,q),_.fromBufferAttribute(s,G),y.fromBufferAttribute(s,B),E.fromBufferAttribute(s,q),m.sub(f),g.sub(f),y.sub(_),E.sub(_);let U=1/(y.x*E.y-E.x*y.y);isFinite(U)&&(b.copy(m).multiplyScalar(E.y).addScaledVector(g,-y.y).multiplyScalar(U),v.copy(g).multiplyScalar(y.x).addScaledVector(m,-E.x).multiplyScalar(U),l[G].add(b),l[B].add(b),l[q].add(b),u[G].add(v),u[B].add(v),u[q].add(v))}let R=this.groups;R.length===0&&(R=[{start:0,count:e.count}]);for(let G=0,B=R.length;G<B;++G){let q=R[G],U=q.start,z=q.count;for(let V=U,H=Math.min(e.count,U+z);V<H;V+=3)M(e.getX(V+0),e.getX(V+1),e.getX(V+2))}let A=new ee,L=new ee,P=new ee,S=new ee;function T(G){P.fromBufferAttribute(r,G),S.copy(P);let B=l[G];A.copy(B),A.sub(P.multiplyScalar(P.dot(B))).normalize(),A.lengthSq()===0&&(Math.abs(S.x)<.9?A.set(1,0,0):A.set(0,1,0),A.crossVectors(S,A).normalize()),L.crossVectors(S,B);let U=L.dot(u[G])<0?-1:1;c.setXYZW(G,A.x,A.y,A.z,U)}for(let G=0,B=n.count;G<B;++G)h[G]&&T(G);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new un(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let g=0,_=n.count;g<_;g++)n.setXYZ(g,0,0,0);let r=new ee,s=new ee,c=new ee,l=new ee,u=new ee,h=new ee,f=new ee,m=new ee;if(e)for(let g=0,_=e.count;g<_;g+=3){let y=e.getX(g+0),E=e.getX(g+1),b=e.getX(g+2);r.fromBufferAttribute(t,y),s.fromBufferAttribute(t,E),c.fromBufferAttribute(t,b),f.subVectors(c,s),m.subVectors(r,s),f.cross(m),l.fromBufferAttribute(n,y),u.fromBufferAttribute(n,E),h.fromBufferAttribute(n,b),l.add(f),u.add(f),h.add(f),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(E,u.x,u.y,u.z),n.setXYZ(b,h.x,h.y,h.z)}else for(let g=0,_=t.count;g<_;g+=3)r.fromBufferAttribute(t,g+0),s.fromBufferAttribute(t,g+1),c.fromBufferAttribute(t,g+2),f.subVectors(c,s),m.subVectors(r,s),f.cross(m),n.setXYZ(g+0,f.x,f.y,f.z),n.setXYZ(g+1,f.x,f.y,f.z),n.setXYZ(g+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)gi.fromBufferAttribute(e,t),gi.normalize(),e.setXYZ(t,gi.x,gi.y,gi.z)}toNonIndexed(){function e(l,u){let h=l.array,f=l.itemSize,m=l.normalized,g=new h.constructor(u.length*f),_=0,y=0;for(let E=0,b=u.length;E<b;E++){l.isInterleavedBufferAttribute?_=u[E]*l.data.stride+l.offset:_=u[E]*f;for(let v=0;v<f;v++)g[y++]=h[_++]}return new un(g,f,m)}if(this.index===null)return Qe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let l in r){let u=r[l],h=e(u,n);t.setAttribute(l,h)}let s=this.morphAttributes;for(let l in s){let u=[],h=s[l];for(let f=0,m=h.length;f<m;f++){let g=h[f],_=e(g,n);u.push(_)}t.morphAttributes[l]=u}t.morphTargetsRelative=this.morphTargetsRelative;let c=this.groups;for(let l=0,u=c.length;l<u;l++){let h=c[l];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let u=this.parameters;for(let h in u)u[h]!==void 0&&(e[h]=u[h]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let u in n){let h=n[u];e.data.attributes[u]=h.toJSON(e.data)}let r={},s=!1;for(let u in this.morphAttributes){let h=this.morphAttributes[u],f=[];for(let m=0,g=h.length;m<g;m++){let _=h[m];f.push(_.toJSON(e.data))}f.length>0&&(r[u]=f,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let c=this.groups;c.length>0&&(e.data.groups=JSON.parse(JSON.stringify(c)));let l=this.boundingSphere;return l!==null&&(e.data.boundingSphere=l.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let h in r){let f=r[h];this.setAttribute(h,f.clone(t))}let s=e.morphAttributes;for(let h in s){let f=[],m=s[h];for(let g=0,_=m.length;g<_;g++)f.push(m[g].clone(t));this.morphAttributes[h]=f}this.morphTargetsRelative=e.morphTargetsRelative;let c=e.groups;for(let h=0,f=c.length;h<f;h++){let m=c[h];this.addGroup(m.start,m.count,m.materialIndex)}let l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());let u=e.boundingSphere;return u!==null&&(this.boundingSphere=u.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Es=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ah,this.updateRanges=[],this.version=0,this.uuid=Ri()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Tf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Tf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Tf(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Ri()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Cn=new ee,Ts=class i{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e!==void 0?gl(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Cn.fromBufferAttribute(this,t),Cn.applyMatrix4(e),this.setXYZ(t,Cn.x,Cn.y,Cn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Cn.fromBufferAttribute(this,t),Cn.applyNormalMatrix(e),this.setXYZ(t,Cn.x,Cn.y,Cn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Cn.fromBufferAttribute(this,t),Cn.transformDirection(e),this.setXYZ(t,Cn.x,Cn.y,Cn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){xa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new un(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){xa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):lh(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):uh(e,this.data.array)}},gu=new ee,Ib=new ee,Lb=new ft,ci=class{constructor(e=new ee(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=gu.subVectors(n,t).cross(Ib.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(gu),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let c=-(e.start.dot(this.normal)+this.constant)/s;return n===!0&&(c<0||c>1)?null:t.copy(e.start).addScaledVector(r,c)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Lb.getNormalMatrix(e),r=this.coplanarPoint(gu).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Db=0,En=class extends xi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Db++}),this.uuid=Ri(),this.name="",this.type="Material",this.blending=Ns,this.side=Nn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Gu,this.blendDst=Hu,this.blendEquation=Hr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Je(0,0,0),this.blendAlpha=0,this.depthFunc=ms,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ip,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ac,this.stencilZFail=ac,this.stencilZPass=ac,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Qe(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){Qe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let c=[];for(let l in s){let u=s[l];delete u.metadata,c.push(u)}return c}if(t){let s=r(e.textures),c=r(e.images);s.length>0&&(n.textures=s),c.length>0&&(n.images=c)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Je().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new ci().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new it().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new it().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Hi=new ee,_u=new ee,Oo=new ee,ko=new ee,lr=class{constructor(e=new ee,t=new ee(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Hi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Hi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Hi.copy(this.origin).addScaledVector(this.direction,t),Hi.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){_u.copy(e).add(t).multiplyScalar(.5),Oo.copy(t).sub(e).normalize(),ko.copy(this.origin).sub(_u);let s=e.distanceTo(t)*.5,c=-this.direction.dot(Oo),l=ko.dot(this.direction),u=-ko.dot(Oo),h=ko.lengthSq(),f=Math.abs(1-c*c),m,g,_,y;if(f>0)if(m=c*u-l,g=c*l-u,y=s*f,m>=0)if(g>=-y)if(g<=y){let E=1/f;m*=E,g*=E,_=m*(m+c*g+2*l)+g*(c*m+g+2*u)+h}else g=s,m=Math.max(0,-(c*g+l)),_=-m*m+g*(g+2*u)+h;else g=-s,m=Math.max(0,-(c*g+l)),_=-m*m+g*(g+2*u)+h;else g<=-y?(m=Math.max(0,-(-c*s+l)),g=m>0?-s:Math.min(Math.max(-s,-u),s),_=-m*m+g*(g+2*u)+h):g<=y?(m=0,g=Math.min(Math.max(-s,-u),s),_=g*(g+2*u)+h):(m=Math.max(0,-(c*s+l)),g=m>0?s:Math.min(Math.max(-s,-u),s),_=-m*m+g*(g+2*u)+h);else g=c>0?-s:s,m=Math.max(0,-(c*g+l)),_=-m*m+g*(g+2*u)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,m),r&&r.copy(_u).addScaledVector(Oo,g),_}intersectSphere(e,t){if(e.radius<0)return null;Hi.subVectors(e.center,this.origin);let n=Hi.dot(this.direction),r=Hi.dot(Hi)-n*n,s=e.radius*e.radius;if(r>s)return null;let c=Math.sqrt(s-r),l=n-c,u=n+c;return u<0?null:l<0?this.at(u,t):this.at(l,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,c,l,u,h=1/this.direction.x,f=1/this.direction.y,m=1/this.direction.z,g=this.origin;return h>=0?(n=(e.min.x-g.x)*h,r=(e.max.x-g.x)*h):(n=(e.max.x-g.x)*h,r=(e.min.x-g.x)*h),f>=0?(s=(e.min.y-g.y)*f,c=(e.max.y-g.y)*f):(s=(e.max.y-g.y)*f,c=(e.min.y-g.y)*f),n>c||s>r||((s>n||isNaN(n))&&(n=s),(c<r||isNaN(r))&&(r=c),m>=0?(l=(e.min.z-g.z)*m,u=(e.max.z-g.z)*m):(l=(e.max.z-g.z)*m,u=(e.min.z-g.z)*m),n>u||l>r)||((l>n||n!==n)&&(n=l),(u<r||r!==r)&&(r=u),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Hi)!==null}intersectTriangle(e,t,n,r,s){let c=this.origin,l=this.direction,u=l.x,h=l.y,f=l.z,m=e.x-c.x,g=e.y-c.y,_=e.z-c.z,y=t.x-c.x,E=t.y-c.y,b=t.z-c.z,v=n.x-c.x,M=n.y-c.y,R=n.z-c.z,A=Math.abs(u),L=Math.abs(h),P=Math.abs(f),S,T,G,B,q,U,z,V,H,K,X,ie;if(A>=L&&A>=P?(G=u,U=m,H=y,ie=v,u>=0?(S=h,T=f,B=g,q=_,z=E,V=b,K=M,X=R):(S=f,T=h,B=_,q=g,z=b,V=E,K=R,X=M)):L>=P?(G=h,U=g,H=E,ie=M,h>=0?(S=f,T=u,B=_,q=m,z=b,V=y,K=R,X=v):(S=u,T=f,B=m,q=_,z=y,V=b,K=v,X=R)):(G=f,U=_,H=b,ie=R,f>=0?(S=u,T=h,B=m,q=g,z=y,V=E,K=v,X=M):(S=h,T=u,B=g,q=m,z=E,V=y,K=M,X=v)),G===0)return null;let ne=S/G,ue=T/G,we=1/G,Le=B-ne*U,Ye=q-ue*U,he=z-ne*H,Ee=V-ue*H,Ge=K-ne*ie,He=X-ue*ie,Ce=Ge*Ee-He*he,de=Le*He-Ye*Ge,oe=he*Ye-Ee*Le;if(r){if(Ce<0||de<0||oe<0)return null}else if((Ce<0||de<0||oe<0)&&(Ce>0||de>0||oe>0))return null;let j=Ce+de+oe;if(j===0)return null;let ce=we*(Ce*U+de*H+oe*ie);return(j>0?ce<0:ce>0)?null:this.at(ce/j,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Tn=class extends En{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yi,this.combine=Ic,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Af=new ht,Rr=new lr,Bo=new Dn,Rf=new ee,zo=new ee,Go=new ee,Ho=new ee,Cf=new ee,Pf=new ee,If=new ee,Vo=new it,Wo=new it,qo=new it,vu=new Ct,Xo=new Ct,Lf=new ee,jo=new ee,Ft=class extends $t{constructor(e=new on,t=new Tn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,c=r.length;s<c;s++){let l=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=s}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let r=this.geometry,s=r.attributes[e],c=r.morphAttributes[e],l=r.morphTargetsRelative;n.fromBufferAttribute(s,t);let u=this.morphTargetInfluences;if(c&&u){Xo.setScalar(0);for(let h=0,f=c.length;h<f;h++){let m=u[h];m!==0&&(vu.fromBufferAttribute(c[h],t),l?Xo.addScaledVector(vu,m):Xo.addScaledVector(vu.sub(n),m))}n.add(Xo)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Bo.copy(n.boundingSphere),Bo.applyMatrix4(s),Rr.copy(e.ray).recast(e.near),!(Bo.containsPoint(Rr.origin)===!1&&(Rr.intersectSphere(Bo,Rf)===null||Rr.origin.distanceToSquared(Rf)>(e.far-e.near)**2))&&(Af.copy(s).invert(),Rr.copy(e.ray).applyMatrix4(Af),!(n.boundingBox!==null&&Rr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Rr)))}_computeIntersections(e,t,n){let r,s=this.geometry,c=this.material,l=s.index,u=s.attributes.position,h=s.attributes.uv,f=s.attributes.uv1,m=s.attributes.normal,g=s.groups,_=s.drawRange;if(l!==null)if(Array.isArray(c))for(let y=0,E=g.length;y<E;y++){let b=g[y],v=c[b.materialIndex],M=Math.max(b.start,_.start),R=Math.min(l.count,Math.min(b.start+b.count,_.start+_.count));for(let A=M,L=R;A<L;A+=3){let P=l.getX(A),S=l.getX(A+1),T=l.getX(A+2);r=Ko(this,v,e,n,h,f,m,P,S,T),r&&(r.faceIndex=Math.floor(A/3),r.face.materialIndex=b.materialIndex,t.push(r))}}else{let y=Math.max(0,_.start),E=Math.min(l.count,_.start+_.count);for(let b=y,v=E;b<v;b+=3){let M=l.getX(b),R=l.getX(b+1),A=l.getX(b+2);r=Ko(this,c,e,n,h,f,m,M,R,A),r&&(r.faceIndex=Math.floor(b/3),t.push(r))}}else if(u!==void 0)if(Array.isArray(c))for(let y=0,E=g.length;y<E;y++){let b=g[y],v=c[b.materialIndex],M=Math.max(b.start,_.start),R=Math.min(u.count,Math.min(b.start+b.count,_.start+_.count));for(let A=M,L=R;A<L;A+=3){let P=A,S=A+1,T=A+2;r=Ko(this,v,e,n,h,f,m,P,S,T),r&&(r.faceIndex=Math.floor(A/3),r.face.materialIndex=b.materialIndex,t.push(r))}}else{let y=Math.max(0,_.start),E=Math.min(u.count,_.start+_.count);for(let b=y,v=E;b<v;b+=3){let M=b,R=b+1,A=b+2;r=Ko(this,c,e,n,h,f,m,M,R,A),r&&(r.faceIndex=Math.floor(b/3),t.push(r))}}}};function Fb(i,e,t,n,r,s,c,l){let u;if(e.side===Sn?u=n.intersectTriangle(c,s,r,!0,l):u=n.intersectTriangle(r,s,c,e.side===Nn,l),u===null)return null;jo.copy(l),jo.applyMatrix4(i.matrixWorld);let h=t.ray.origin.distanceTo(jo);return h<t.near||h>t.far?null:{distance:h,point:jo.clone(),object:i}}function Ko(i,e,t,n,r,s,c,l,u,h){i.getVertexAttribute("position",l,zo),i.getVertexAttribute("position",u,Go),i.getVertexAttribute("position",h,Ho);let f=Fb(i,e,t,n,zo,Go,Ho,Lf);if(f){let m=new ee;Sa.getBarycoord(Lf,zo,Go,Ho,m),r&&(i.getVertexAttribute("uv",l,Vo),i.getVertexAttribute("uv",u,Wo),i.getVertexAttribute("uv",h,qo),f.uv=new it().addScaledVector(Vo,m.x).addScaledVector(Wo,m.y).addScaledVector(qo,m.z)),s&&(i.getVertexAttribute("uv1",l,Vo),i.getVertexAttribute("uv1",u,Wo),i.getVertexAttribute("uv1",h,qo),f.uv1=new it().addScaledVector(Vo,m.x).addScaledVector(Wo,m.y).addScaledVector(qo,m.z)),c&&(i.getVertexAttribute("normal",l,Cf),i.getVertexAttribute("normal",u,Pf),i.getVertexAttribute("normal",h,If),f.normal=new ee().addScaledVector(Cf,m.x).addScaledVector(Pf,m.y).addScaledVector(If,m.z),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let g={a:l,b:u,c:h,normal:new ee,materialIndex:0};Sa.getNormal(zo,Go,Ho,g.normal),f.face=g,f.barycoord=m}return f}var ha=new Ct,Df=new Ct,Ff=new Ct,Nf=new Ct,da=new Ct,$o=new ee,bu=new Dn,Uf=new ht,xu=new lr,Ma=class extends Ft{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=wu,this.bindMatrix=new ht,this.bindMatrixInverse=new ht,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Hn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,$o),this.boundingBox.expandByPoint($o)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Dn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,$o),this.boundingSphere.expandByPoint($o)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),bu.copy(this.boundingSphere),bu.applyMatrix4(r),e.ray.intersectsSphere(bu)!==!1&&(Uf.copy(r).invert(),xu.copy(e.ray).applyMatrix4(Uf),!(this.boundingBox!==null&&xu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,xu)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(da.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,da),n.x=da.x,n.y=da.y,n.z=da.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Ct,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===wu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Ap?this.bindMatrixInverse.copy(this.bindMatrix).invert():Qe("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;Df.fromBufferAttribute(r.attributes.skinIndex,e),Ff.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(ha.copy(t),t.set(0,0,0,0)):(ha.set(t.x,t.y,t.z,1),t.set(0,0,0)),ha.applyMatrix4(this.bindMatrix);for(let s=0;s<4;s++){let c=Ff.getComponent(s);if(c!==0){let l=Df.getComponent(s);Nf.copy(ha).applyMatrix4(n.boneInverses[l]).applyMatrix4(n.bones[l].matrixWorld),t.addScaledVector(Nf,c)}}return t.isVector4&&(t.w=ha.w),t.applyMatrix4(this.bindMatrixInverse)}},As=class extends $t{constructor(){super(),this.isBone=!0,this.type="Bone"}},Rs=class extends dn{constructor(e=null,t=1,n=1,r,s,c,l,u,h=Xt,f=Xt,m,g){super(null,c,l,u,h,f,r,s,m,g),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Of=new ht,Nb=new ht,wa=class i{constructor(e=[],t=[]){this.uuid=Ri(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Qe("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,r=this.bones.length;n<r;n++)this.boneInverses.push(new ht)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new ht;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let s=0,c=e.length;s<c;s++){let l=e[s]?e[s].matrixWorld:Nb;Of.multiplyMatrices(l,t[s]),Of.toArray(n,s*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Rs(t,e,e,Qn,Ln);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let s=e.bones[n],c=t[s];c===void 0&&(Qe("Skeleton: No bone found with UUID:",s),c=new As),this.bones.push(c),this.boneInverses.push(new ht().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,s=t.length;r<s;r++){let c=t[r];e.bones.push(c.uuid);let l=n[r];e.boneInverses.push(l.toArray())}return e}},Vn=class extends un{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},us=new ht,kf=new ht,Yo=[],Bf=new Hn,Ub=new ht,fa=new Ft,pa=new Dn,Wn=class extends Ft{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Vn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,Ub)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Hn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,us),Bf.copy(e.boundingBox).applyMatrix4(us),this.boundingBox.union(Bf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Dn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,us),pa.copy(e.boundingSphere).applyMatrix4(us),this.boundingSphere.union(pa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,c=e*s+1;for(let l=0;l<n.length;l++)n[l]=r[c+l]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(fa.geometry=this.geometry,fa.material=this.material,fa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),pa.copy(this.boundingSphere),pa.applyMatrix4(n),e.ray.intersectsSphere(pa)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,us),kf.multiplyMatrices(n,us),fa.matrixWorld=kf,fa.raycast(e,Yo);for(let c=0,l=Yo.length;c<l;c++){let u=Yo[c];u.instanceId=s,u.object=this,t.push(u)}Yo.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Vn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Rs(new Float32Array(r*this.count),r,this.count,Uc,Ln));let s=this.morphTexture.source.data.data,c=0;for(let h=0;h<n.length;h++)c+=n[h];let l=this.geometry.morphTargetsRelative?1:1-c,u=r*e;return s[u]=l,s.set(n,u+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Cr=new Dn,Ob=new it(.5,.5),Jo=new ee,ur=class{constructor(e=new ci,t=new ci,n=new ci,r=new ci,s=new ci,c=new ci){this.planes=[e,t,n,r,s,c]}set(e,t,n,r,s,c){let l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(n),l[3].copy(r),l[4].copy(s),l[5].copy(c),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Jn,n=!1){let r=this.planes,s=e.elements,c=s[0],l=s[1],u=s[2],h=s[3],f=s[4],m=s[5],g=s[6],_=s[7],y=s[8],E=s[9],b=s[10],v=s[11],M=s[12],R=s[13],A=s[14],L=s[15];if(r[0].setComponents(h-c,_-f,v-y,L-M).normalize(),r[1].setComponents(h+c,_+f,v+y,L+M).normalize(),r[2].setComponents(h+l,_+m,v+E,L+R).normalize(),r[3].setComponents(h-l,_-m,v-E,L-R).normalize(),n)r[4].setComponents(u,g,b,A).normalize(),r[5].setComponents(h-u,_-g,v-b,L-A).normalize();else if(r[4].setComponents(h-u,_-g,v-b,L-A).normalize(),t===Jn)r[5].setComponents(h+u,_+g,v+b,L+A).normalize();else if(t===_s)r[5].setComponents(u,g,b,A).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Cr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Cr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Cr)}intersectsSprite(e){Cr.center.set(0,0,0);let t=Ob.distanceTo(e.center);return Cr.radius=.7071067811865476+t,Cr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Cr)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Jo.x=r.normal.x>0?e.max.x:e.min.x,Jo.y=r.normal.y>0?e.max.y:e.min.y,Jo.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Jo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},zf=new ht,_c=class i{constructor(){this.coordinateSystem=Jn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let r=0;r<t.length;r++){let s=t[r];zf.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[r]===void 0&&(n[r]=new ur),n[r].setFromProjectionMatrix(zf,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new ur),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Cs=class extends En{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Je(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},vc=new ee,bc=new ee,Gf=new ht,ma=new lr,Zo=new Dn,yu=new ee,Hf=new ee,Fr=class extends $t{constructor(e=new on,t=new Cs){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)vc.fromBufferAttribute(t,r-1),bc.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=vc.distanceTo(bc);e.setAttribute("lineDistance",new qt(n,1))}else Qe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,c=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Zo.copy(n.boundingSphere),Zo.applyMatrix4(r),Zo.radius+=s,e.ray.intersectsSphere(Zo)===!1)return;Gf.copy(r).invert(),ma.copy(e.ray).applyMatrix4(Gf);let l=s/r.getMaxScaleOnAxis(),u=l*l,h=this.isLineSegments?2:1,f=n.index,g=n.attributes.position;if(f!==null){let _=Math.max(0,c.start),y=Math.min(f.count,c.start+c.count);for(let E=_,b=y-1;E<b;E+=h){let v=f.getX(E),M=f.getX(E+1),R=Qo(this,e,ma,u,v,M,E);R&&t.push(R)}if(this.isLineLoop){let E=f.getX(y-1),b=f.getX(_),v=Qo(this,e,ma,u,E,b,y-1);v&&t.push(v)}}else{let _=Math.max(0,c.start),y=Math.min(g.count,c.start+c.count);for(let E=_,b=y-1;E<b;E+=h){let v=Qo(this,e,ma,u,E,E+1,E);v&&t.push(v)}if(this.isLineLoop){let E=Qo(this,e,ma,u,y-1,_,y-1);E&&t.push(E)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,c=r.length;s<c;s++){let l=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=s}}}}};function Qo(i,e,t,n,r,s,c){let l=i.geometry.attributes.position;if(vc.fromBufferAttribute(l,r),bc.fromBufferAttribute(l,s),t.distanceSqToSegment(vc,bc,yu,Hf)>n)return;yu.applyMatrix4(i.matrixWorld);let h=e.ray.origin.distanceTo(yu);if(!(h<e.near||h>e.far))return{distance:h,point:Hf.clone().applyMatrix4(i.matrixWorld),index:c,face:null,faceIndex:null,barycoord:null,object:i}}var Vf=new ee,Wf=new ee,Ea=class extends Fr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let r=0,s=t.count;r<s;r+=2)Vf.fromBufferAttribute(t,r),Wf.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+Vf.distanceTo(Wf);e.setAttribute("lineDistance",new qt(n,1))}else Qe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Ta=class extends Fr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Ps=class extends En{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Je(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},qf=new ht,Cu=new lr,ec=new Dn,tc=new ee,Aa=class extends $t{constructor(e=new on,t=new Ps){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,c=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ec.copy(n.boundingSphere),ec.applyMatrix4(r),ec.radius+=s,e.ray.intersectsSphere(ec)===!1)return;qf.copy(r).invert(),Cu.copy(e.ray).applyMatrix4(qf);let l=s/r.getMaxScaleOnAxis(),u=l*l,h=n.index,m=n.attributes.position;if(h!==null){let g=Math.max(0,c.start),_=Math.min(h.count,c.start+c.count);for(let y=g,E=_;y<E;y++){let b=h.getX(y);tc.fromBufferAttribute(m,b),Xf(tc,b,u,r,e,t,this)}}else{let g=Math.max(0,c.start),_=Math.min(m.count,c.start+c.count);for(let y=g,E=_;y<E;y++)tc.fromBufferAttribute(m,y),Xf(tc,y,u,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,c=r.length;s<c;s++){let l=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=s}}}}};function Xf(i,e,t,n,r,s,c){let l=Cu.distanceSqToPoint(i);if(l<t){let u=new ee;Cu.closestPointToPoint(i,u),u.applyMatrix4(n);let h=r.ray.origin.distanceTo(u);if(h<r.near||h>r.far)return;s.push({distance:h,distanceToRay:Math.sqrt(l),point:u,index:e,face:null,faceIndex:null,barycoord:null,object:c})}}var Ra=class extends dn{constructor(e=[],t=Zi,n,r,s,c,l,u,h,f){super(e,t,n,r,s,c,l,u,h,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ca=class extends dn{constructor(e,t,n,r,s,c,l,u,h){super(e,t,n,r,s,c,l,u,h),this.isCanvasTexture=!0,this.needsUpdate=!0}};var qi=class extends dn{constructor(e,t,n=li,r,s,c,l=Xt,u=Xt,h,f=bi,m=1){if(f!==bi&&f!==Ai)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let g={width:e,height:t,depth:m};super(g,r,s,c,l,u,f,n,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new xs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Pa=class extends qi{constructor(e,t=li,n=Zi,r,s,c=Xt,l=Xt,u,h=bi){let f={width:e,height:e,depth:1},m=[f,f,f,f,f,f];super(e,e,t,n,r,s,c,l,u,h),this.image=m,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ia=class extends dn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},fn=class i extends on{constructor(e=1,t=1,n=1,r=1,s=1,c=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:c};let l=this;r=Math.floor(r),s=Math.floor(s),c=Math.floor(c);let u=[],h=[],f=[],m=[],g=0,_=0;y("z","y","x",-1,-1,n,t,e,c,s,0),y("z","y","x",1,-1,n,t,-e,c,s,1),y("x","z","y",1,1,e,n,t,r,c,2),y("x","z","y",1,-1,e,n,-t,r,c,3),y("x","y","z",1,-1,e,t,n,r,s,4),y("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(u),this.setAttribute("position",new qt(h,3)),this.setAttribute("normal",new qt(f,3)),this.setAttribute("uv",new qt(m,2));function y(E,b,v,M,R,A,L,P,S,T,G){let B=A/S,q=L/T,U=A/2,z=L/2,V=P/2,H=S+1,K=T+1,X=0,ie=0,ne=new ee;for(let ue=0;ue<K;ue++){let we=ue*q-z;for(let Le=0;Le<H;Le++){let Ye=Le*B-U;ne[E]=Ye*M,ne[b]=we*R,ne[v]=V,h.push(ne.x,ne.y,ne.z),ne[E]=0,ne[b]=0,ne[v]=P>0?1:-1,f.push(ne.x,ne.y,ne.z),m.push(Le/S),m.push(1-ue/T),X+=1}}for(let ue=0;ue<T;ue++)for(let we=0;we<S;we++){let Le=g+we+H*ue,Ye=g+we+H*(ue+1),he=g+(we+1)+H*(ue+1),Ee=g+(we+1)+H*ue;u.push(Le,Ye,Ee),u.push(Ye,he,Ee),ie+=6}l.addGroup(_,ie,G),_+=ie,g+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Xi=class i extends on{constructor(e=1,t=1,n=1,r=32,s=1,c=!1,l=0,u=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:c,thetaStart:l,thetaLength:u};let h=this;r=Math.floor(r),s=Math.floor(s);let f=[],m=[],g=[],_=[],y=0,E=[],b=n/2,v=0;M(),c===!1&&(e>0&&R(!0),t>0&&R(!1)),this.setIndex(f),this.setAttribute("position",new qt(m,3)),this.setAttribute("normal",new qt(g,3)),this.setAttribute("uv",new qt(_,2));function M(){let A=new ee,L=new ee,P=0,S=(t-e)/n;for(let T=0;T<=s;T++){let G=[],B=T/s,q=B*(t-e)+e;for(let U=0;U<=r;U++){let z=U/r,V=z*u+l,H=Math.sin(V),K=Math.cos(V);L.x=q*H,L.y=-B*n+b,L.z=q*K,m.push(L.x,L.y,L.z),A.set(H,S,K).normalize(),g.push(A.x,A.y,A.z),_.push(z,1-B),G.push(y++)}E.push(G)}for(let T=0;T<r;T++)for(let G=0;G<s;G++){let B=E[G][T],q=E[G+1][T],U=E[G+1][T+1],z=E[G][T+1];(e>0||G!==0)&&(f.push(B,q,z),P+=3),(t>0||G!==s-1)&&(f.push(q,U,z),P+=3)}h.addGroup(v,P,0),v+=P}function R(A){let L=y,P=new it,S=new ee,T=0,G=A===!0?e:t,B=A===!0?1:-1;for(let U=1;U<=r;U++)m.push(0,b*B,0),g.push(0,B,0),_.push(.5,.5),y++;let q=y;for(let U=0;U<=r;U++){let V=U/r*u+l,H=Math.cos(V),K=Math.sin(V);S.x=G*K,S.y=b*B,S.z=G*H,m.push(S.x,S.y,S.z),g.push(0,B,0),P.x=H*.5+.5,P.y=K*.5*B+.5,_.push(P.x,P.y),y++}for(let U=0;U<r;U++){let z=L+U,V=q+U;A===!0?f.push(V,V+1,z):f.push(V+1,V,z),T+=3}h.addGroup(v,T,A===!0?1:2),v+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var La=class i extends on{constructor(e=[new it(0,-.5),new it(.5,0),new it(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=St(r,0,Math.PI*2);let s=[],c=[],l=[],u=[],h=[],f=1/t,m=new ee,g=new it,_=new ee,y=new ee,E=new ee,b=0,v=0;for(let M=0;M<=e.length-1;M++)switch(M){case 0:b=e[M+1].x-e[M].x,v=e[M+1].y-e[M].y,_.x=v*1,_.y=-b,_.z=v*0,E.copy(_),_.normalize(),u.push(_.x,_.y,_.z);break;case e.length-1:E.normalize(),u.push(E.x,E.y,E.z);break;default:b=e[M+1].x-e[M].x,v=e[M+1].y-e[M].y,_.x=v*1,_.y=-b,_.z=v*0,y.copy(_),_.x+=E.x,_.y+=E.y,_.z+=E.z,_.normalize(),u.push(_.x,_.y,_.z),E.copy(y)}for(let M=0;M<=t;M++){let R=n+M*f*r,A=Math.sin(R),L=Math.cos(R);for(let P=0;P<=e.length-1;P++){m.x=e[P].x*A,m.y=e[P].y,m.z=e[P].x*L,c.push(m.x,m.y,m.z),g.x=M/t,g.y=P/(e.length-1),l.push(g.x,g.y);let S=u[3*P+0]*A,T=u[3*P+1],G=u[3*P+0]*L;h.push(S,T,G)}}for(let M=0;M<t;M++)for(let R=0;R<e.length-1;R++){let A=R+M*e.length,L=A,P=A+e.length,S=A+e.length+1,T=A+1;s.push(L,P,T),s.push(S,T,P)}this.setIndex(s),this.setAttribute("position",new qt(c,3)),this.setAttribute("uv",new qt(l,2)),this.setAttribute("normal",new qt(h,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var Nr=class i extends on{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,c=t/2,l=Math.floor(n),u=Math.floor(r),h=l+1,f=u+1,m=e/l,g=t/u,_=[],y=[],E=[],b=[];for(let v=0;v<f;v++){let M=v*g-c;for(let R=0;R<h;R++){let A=R*m-s;y.push(A,-M,0),E.push(0,0,1),b.push(R/l),b.push(1-v/u)}}for(let v=0;v<u;v++)for(let M=0;M<l;M++){let R=M+h*v,A=M+h*(v+1),L=M+1+h*(v+1),P=M+1+h*v;_.push(R,A,P),_.push(A,L,P)}this.setIndex(_),this.setAttribute("position",new qt(y,3)),this.setAttribute("normal",new qt(E,3)),this.setAttribute("uv",new qt(b,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Da=class i extends on{constructor(e=.5,t=1,n=32,r=1,s=0,c=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:s,thetaLength:c},n=Math.max(3,n),r=Math.max(1,r);let l=[],u=[],h=[],f=[],m=e,g=(t-e)/r,_=new ee,y=new it;for(let E=0;E<=r;E++){for(let b=0;b<=n;b++){let v=s+b/n*c;_.x=m*Math.cos(v),_.y=m*Math.sin(v),u.push(_.x,_.y,_.z),h.push(0,0,1),y.x=(_.x/t+1)/2,y.y=(_.y/t+1)/2,f.push(y.x,y.y)}m+=g}for(let E=0;E<r;E++){let b=E*(n+1);for(let v=0;v<n;v++){let M=v+b,R=M,A=M+n+1,L=M+n+2,P=M+1;l.push(R,A,P),l.push(A,L,P)}}this.setIndex(l),this.setAttribute("position",new qt(u,3)),this.setAttribute("normal",new qt(h,3)),this.setAttribute("uv",new qt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Fa=class extends En{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Je(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};function Wr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];if(jf(r))r.isRenderTargetTexture?(Qe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone();else if(Array.isArray(r))if(jf(r[0])){let s=[];for(let c=0,l=r.length;c<l;c++)s[c]=r[c].clone();e[t][n]=s}else e[t][n]=r.slice();else e[t][n]=r}}return e}function An(i){let e={};for(let t=0;t<i.length;t++){let n=Wr(i[t]);for(let r in n)e[r]=n[r]}return e}function jf(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function kb(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function hh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:yt.workingColorSpace}var Hp={clone:Wr,merge:An},Bb=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,zb=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Si=class extends En{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Bb,this.fragmentShader=zb,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Wr(e.uniforms),this.uniformsGroups=kb(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let c=this.uniforms[r].value;c&&c.isTexture?t.uniforms[r]={type:"t",value:c.toJSON(e).uuid}:c&&c.isColor?t.uniforms[r]={type:"c",value:c.getHex()}:c&&c.isVector2?t.uniforms[r]={type:"v2",value:c.toArray()}:c&&c.isVector3?t.uniforms[r]={type:"v3",value:c.toArray()}:c&&c.isVector4?t.uniforms[r]={type:"v4",value:c.toArray()}:c&&c.isMatrix3?t.uniforms[r]={type:"m3",value:c.toArray()}:c&&c.isMatrix4?t.uniforms[r]={type:"m4",value:c.toArray()}:t.uniforms[r]={value:c}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case"t":this.uniforms[n].value=t[r.value]||null;break;case"c":this.uniforms[n].value=new Je().setHex(r.value);break;case"v2":this.uniforms[n].value=new it().fromArray(r.value);break;case"v3":this.uniforms[n].value=new ee().fromArray(r.value);break;case"v4":this.uniforms[n].value=new Ct().fromArray(r.value);break;case"m3":this.uniforms[n].value=new ft().fromArray(r.value);break;case"m4":this.uniforms[n].value=new ht().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},xc=class extends Si{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},xn=class extends En{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Je(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=to,this.normalScale=new it(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},In=class extends xn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new it(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Je(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Je(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Je(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return St(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Zn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Zn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Na=class extends En{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=to,this.normalScale=new it(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yi,this.combine=Ic,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},yc=class extends En{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Cp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Sc=class extends En{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function or(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function ga(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function Gb(i){function e(r,s){return i[r]-i[s]}let t=i.length,n=new Array(t);for(let r=0;r!==t;++r)n[r]=r;return n.sort(e),n}function Kf(i,e,t){let n=i.length,r=new i.constructor(n);for(let s=0,c=0;c!==n;++s){let l=t[s]*e;for(let u=0;u!==e;++u)r[c++]=i[l+u]}return r}function Hb(i,e,t,n){let r=1,s=i[0];for(;s!==void 0&&s[n]===void 0;)s=i[r++];if(s===void 0)return;let c=s[n];if(c!==void 0)if(Array.isArray(c))do c=s[n],c!==void 0&&(e.push(s.time),t.push(...c)),s=i[r++];while(s!==void 0);else if(c.toArray!==void 0)do c=s[n],c!==void 0&&(e.push(s.time),c.toArray(t,t.length)),s=i[r++];while(s!==void 0);else do c=s[n],c!==void 0&&(e.push(s.time),t.push(c)),s=i[r++];while(s!==void 0)}var Mi=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];e:{t:{let c;n:{i:if(!(e<r)){for(let l=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(s=r,r=t[++n],e<r)break t}c=t.length;break n}if(!(e>=s)){let l=t[1];e<l&&(n=2,s=l);for(let u=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===u)break;if(r=s,s=t[--n-1],e>=s)break t}c=n,n=0;break n}break e}for(;n<c;){let l=n+c>>>1;e<t[l]?c=l:n=l+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let c=0;c!==r;++c)t[c]=n[s+c];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Mc=class extends Mi{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Tu,endingEnd:Tu}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,c=e+1,l=r[s],u=r[c];if(l===void 0)switch(this.getSettings_().endingStart){case Au:s=e,l=2*t-n;break;case Ru:s=r.length-2,l=t+r[s]-r[s+1];break;default:s=e,l=n}if(u===void 0)switch(this.getSettings_().endingEnd){case Au:c=e,u=2*n-t;break;case Ru:c=1,u=n+r[1]-r[0];break;default:c=e-1,u=t}let h=(n-t)*.5,f=this.valueSize;this._weightPrev=h/(t-l),this._weightNext=h/(u-n),this._offsetPrev=s*f,this._offsetNext=c*f}interpolate_(e,t,n,r){let s=this.resultBuffer,c=this.sampleValues,l=this.valueSize,u=e*l,h=u-l,f=this._offsetPrev,m=this._offsetNext,g=this._weightPrev,_=this._weightNext,y=(n-t)/(r-t),E=y*y,b=E*y,v=-g*b+2*g*E-g*y,M=(1+g)*b+(-1.5-2*g)*E+(-.5+g)*y+1,R=(-1-_)*b+(1.5+_)*E+.5*y,A=_*b-_*E;for(let L=0;L!==l;++L)s[L]=v*c[f+L]+M*c[h+L]+R*c[u+L]+A*c[m+L];return s}},wc=class extends Mi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,c=this.sampleValues,l=this.valueSize,u=e*l,h=u-l,f=(n-t)/(r-t),m=1-f;for(let g=0;g!==l;++g)s[g]=c[h+g]*m+c[u+g]*f;return s}},Ec=class extends Mi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Tc=class extends Mi{interpolate_(e,t,n,r){let s=this.resultBuffer,c=this.sampleValues,l=this.valueSize,u=e*l,h=u-l,f=this.inTangents,m=this.outTangents;if(!f||!m){let y=(n-t)/(r-t),E=1-y;for(let b=0;b!==l;++b)s[b]=c[h+b]*E+c[u+b]*y;return s}let g=l*2,_=e-1;for(let y=0;y!==l;++y){let E=c[h+y],b=c[u+y],v=_*g+y*2,M=m[v],R=m[v+1],A=e*g+y*2,L=f[A],P=f[A+1],S=Wb(n,t,M,L,r);s[y]=Vp(S,E,R,P,b)}return s}};function Vp(i,e,t,n,r){let s=1-i;return s*s*s*e+3*s*s*i*t+3*s*i*i*n+i*i*i*r}function Vb(i,e,t,n,r){let s=1-i;return 3*s*s*(t-e)+6*s*i*(n-t)+3*i*i*(r-n)}function Wb(i,e,t,n,r){let s=(i-e)/(r-e);for(let c=0;c<8;c++){let l=Vp(s,e,t,n,r)-i;if(Math.abs(l)<1e-10)break;let u=Vb(s,e,t,n,r);if(Math.abs(u)<1e-10)break;s=Math.max(0,Math.min(1,s-l/u))}return s}var Fn=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=or(t,this.TimeBufferType),this.values=or(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:or(e.times,Array),values:or(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r),ga(e.settings)&&(n.settings={inTangents:or(e.settings.inTangents,Array),outTangents:or(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ec(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new wc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Mc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Tc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Pr:t=this.InterpolantFactoryMethodDiscrete;break;case Ir:t=this.InterpolantFactoryMethodLinear;break;case sc:t=this.InterpolantFactoryMethodSmooth;break;case Eu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Qe("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Pr;case this.InterpolantFactoryMethodLinear:return Ir;case this.InterpolantFactoryMethodSmooth:return sc;case this.InterpolantFactoryMethodBezier:return Eu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;ga(this.settings)&&($f(this.settings.inTangents,e),$f(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;ga(this.settings)&&(Yf(this.settings.inTangents,e),Yf(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,s=0,c=r-1;for(;s!==r&&n[s]<e;)++s;for(;c!==-1&&n[c]>t;)--c;if(++c,s!==0||c!==r){s>=c&&(c=Math.max(c,1),s=c-1);let l=this.getValueSize();this.times=n.slice(s,c),this.values=this.values.slice(s*l,c*l)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ut("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(ut("KeyframeTrack: Track is empty.",this),e=!1);let c=null;for(let l=0;l!==s;l++){let u=n[l];if(typeof u=="number"&&isNaN(u)){ut("KeyframeTrack: Time is not a valid number.",this,l,u),e=!1;break}if(c!==null&&c>u){ut("KeyframeTrack: Out of order keys.",this,l,u,c),e=!1;break}c=u}if(r!==void 0&&tb(r))for(let l=0,u=r.length;l!==u;++l){let h=r[l];if(isNaN(h)){ut("KeyframeTrack: Value is not a valid number.",this,l,h),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===sc,s=e.length-1,c=1;for(let l=1;l<s;++l){let u=!1,h=e[l],f=e[l+1];if(h!==f&&(l!==1||h!==e[0]))if(r)u=!0;else{let m=l*n,g=m-n,_=m+n;for(let y=0;y!==n;++y){let E=t[m+y];if(E!==t[g+y]||E!==t[_+y]){u=!0;break}}}if(u){if(l!==c){e[c]=e[l];let m=l*n,g=c*n;for(let _=0;_!==n;++_)t[g+_]=t[m+_]}++c}}if(s>0){e[c]=e[s];for(let l=s*n,u=c*n,h=0;h!==n;++h)t[u+h]=t[l+h];++c}return c!==e.length?(this.times=e.slice(0,c),this.values=t.slice(0,c*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,ga(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function $f(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Yf(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Fn.prototype.ValueTypeName="";Fn.prototype.TimeBufferType=Float32Array;Fn.prototype.ValueBufferType=Float32Array;Fn.prototype.DefaultInterpolation=Ir;var ji=class extends Fn{constructor(e,t,n){super(e,t,n)}};ji.prototype.ValueTypeName="bool";ji.prototype.ValueBufferType=Array;ji.prototype.DefaultInterpolation=Pr;ji.prototype.InterpolantFactoryMethodLinear=void 0;ji.prototype.InterpolantFactoryMethodSmooth=void 0;var Ua=class extends Fn{constructor(e,t,n,r){super(e,t,n,r)}};Ua.prototype.ValueTypeName="color";var Ki=class extends Fn{constructor(e,t,n,r){super(e,t,n,r)}};Ki.prototype.ValueTypeName="number";var Ac=class extends Mi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,c=this.sampleValues,l=this.valueSize,u=(n-t)/(r-t),h=e*l;for(let f=h+l;h!==f;h+=4)an.slerpFlat(s,0,c,h-l,c,h,u);return s}},$i=class extends Fn{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Ac(this.times,this.values,this.getValueSize(),e)}};$i.prototype.ValueTypeName="quaternion";$i.prototype.InterpolantFactoryMethodSmooth=void 0;var Yi=class extends Fn{constructor(e,t,n){super(e,t,n)}};Yi.prototype.ValueTypeName="string";Yi.prototype.ValueBufferType=Array;Yi.prototype.DefaultInterpolation=Pr;Yi.prototype.InterpolantFactoryMethodLinear=void 0;Yi.prototype.InterpolantFactoryMethodSmooth=void 0;var hr=class extends Fn{constructor(e,t,n,r){super(e,t,n,r)}};hr.prototype.ValueTypeName="vector";var Oa=class{constructor(e="",t=-1,n=[],r=Rp){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=Ri(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let c=0,l=n.length;c!==l;++c)t.push(Xb(n[c]).scale(r));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s.userData=JSON.parse(e.userData||"{}"),s}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let s=0,c=n.length;s!==c;++s)t.push(Fn.toJSON(n[s]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let s=t.length,c=[];for(let l=0;l<s;l++){let u=[],h=[];u.push((l+s-1)%s,l,(l+1)%s),h.push(0,1,0);let f=Gb(u);u=Kf(u,1,f),h=Kf(h,1,f),!r&&u[0]===0&&(u.push(s),h.push(h[0])),c.push(new Ki(".morphTargetInfluences["+t[l].name+"]",u,h).scale(1/n))}return new this(e,-1,c)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let r=e;n=r.geometry&&r.geometry.animations||r.animations}for(let r=0;r<n.length;r++)if(n[r].name===t)return n[r];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},s=/^([\w-]*?)([\d]+)$/;for(let l=0,u=e.length;l<u;l++){let h=e[l],f=h.name.match(s);if(f&&f.length>1){let m=f[1],g=r[m];g||(r[m]=g=[]),g.push(h)}}let c=[];for(let l in r)c.push(this.CreateFromMorphTargetSequence(l,r[l],t,n));return c}resetDuration(){let e=this.tracks,t=0;for(let n=0,r=e.length;n!==r;++n){let s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function qb(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ki;case"vector":case"vector2":case"vector3":case"vector4":return hr;case"color":return Ua;case"quaternion":return $i;case"bool":case"boolean":return ji;case"string":return Yi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Xb(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=qb(i.type);if(i.times===void 0){let n=[],r=[];Hb(i.keys,n,r,"value"),i.times=n,i.values=r}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),ga(i.settings)&&(t.settings={inTangents:or(i.settings.inTangents,Float32Array),outTangents:or(i.settings.outTangents,Float32Array)}),t}var vi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Jf(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Jf(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Jf(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Rc=class{constructor(e,t,n){let r=this,s=!1,c=0,l=0,u,h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(f){l++,s===!1&&r.onStart!==void 0&&r.onStart(f,c,l),s=!0},this.itemEnd=function(f){c++,r.onProgress!==void 0&&r.onProgress(f,c,l),c===l&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(f){r.onError!==void 0&&r.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),u?u(f):f},this.setURLModifier=function(f){return u=f,this},this.addHandler=function(f,m){return h.push(f,m),this},this.removeHandler=function(f){let m=h.indexOf(f);return m!==-1&&h.splice(m,2),this},this.getHandler=function(f){for(let m=0,g=h.length;m<g;m+=2){let _=h[m],y=h[m+1];if(_.global&&(_.lastIndex=0),_.test(f))return y}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Wp=new Rc,wi=class{constructor(e){this.manager=e!==void 0?e:Wp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};wi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Vi={},Pu=class extends Error{constructor(e,t){super(e),this.response=t}},Is=class extends wi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=vi.get(`file:${e}`);if(s!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0);return}if(Vi[e]!==void 0){Vi[e].push({onLoad:t,onProgress:n,onError:r});return}Vi[e]=[],Vi[e].push({onLoad:t,onProgress:n,onError:r});let c=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),l=this.mimeType,u=this.responseType;fetch(c).then(h=>{if(h.status===200||h.status===0){if(h.status===0&&Qe("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||h.body===void 0||h.body.getReader===void 0)return h;let f=Vi[e],m=h.body.getReader(),g=h.headers.get("X-File-Size")||h.headers.get("Content-Length"),_=g?parseInt(g):0,y=_!==0,E=0,b=new ReadableStream({start(v){M();function M(){m.read().then(({done:R,value:A})=>{if(R)v.close();else{E+=A.byteLength;let L=new ProgressEvent("progress",{lengthComputable:y,loaded:E,total:_});for(let P=0,S=f.length;P<S;P++){let T=f[P];T.onProgress&&T.onProgress(L)}v.enqueue(A),M()}},R=>{v.error(R)})}}});return new Response(b)}else throw new Pu(`fetch for "${h.url}" responded with ${h.status}: ${h.statusText}`,h)}).then(h=>{switch(u){case"arraybuffer":return h.arrayBuffer();case"blob":return h.blob();case"document":return h.text().then(f=>new DOMParser().parseFromString(f,l));case"json":return h.json();default:if(l==="")return h.text();{let m=/charset="?([^;"\s]*)"?/i.exec(l),g=m&&m[1]?m[1].toLowerCase():void 0,_=new TextDecoder(g);return h.arrayBuffer().then(y=>_.decode(y))}}}).then(h=>{vi.add(`file:${e}`,h);let f=Vi[e];delete Vi[e];for(let m=0,g=f.length;m<g;m++){let _=f[m];_.onLoad&&_.onLoad(h)}}).catch(h=>{let f=Vi[e];if(f===void 0)throw this.manager.itemError(e),h;delete Vi[e];for(let m=0,g=f.length;m<g;m++){let _=f[m];_.onError&&_.onError(h)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var hs=new WeakMap,Cc=class extends wi{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,c=vi.get(`image:${e}`);if(c!==void 0){if(c.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(c),s.manager.itemEnd(e)},0);else{let m=hs.get(c);m===void 0&&(m=[],hs.set(c,m)),m.push({onLoad:t,onError:r})}return c}let l=vs("img");function u(){f(),t&&t(this);let m=hs.get(this)||[];for(let g=0;g<m.length;g++){let _=m[g];_.onLoad&&_.onLoad(this)}hs.delete(this),s.manager.itemEnd(e)}function h(m){f(),r&&r(m),vi.remove(`image:${e}`);let g=hs.get(this)||[];for(let _=0;_<g.length;_++){let y=g[_];y.onError&&y.onError(m)}hs.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function f(){l.removeEventListener("load",u,!1),l.removeEventListener("error",h,!1)}return l.addEventListener("load",u,!1),l.addEventListener("error",h,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(l.crossOrigin=this.crossOrigin),vi.add(`image:${e}`,l),s.manager.itemStart(e),l.fetchPriority=this.priority,l.src=e,l}};var ka=class extends wi{constructor(e){super(e)}load(e,t,n,r){let s=new dn,c=new Cc(this.manager);return c.setPriority(this.priority),c.setCache(this.cache),c.setCrossOrigin(this.crossOrigin),c.setPath(this.path),c.load(e,function(l){s.image=l,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}},Ur=class extends $t{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Je(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Ba=class extends Ur{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy($t.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Je(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Su=new ht,Zf=new ee,Qf=new ee,Ls=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new it(512,512),this.mapType=On,this.map=null,this.mapPass=null,this.matrix=new ht,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ur,this._frameExtents=new it(1,1),this._viewportCount=1,this._viewports=[new Ct(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Zf.setFromMatrixPosition(e.matrixWorld),t.position.copy(Zf),Qf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Qf),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){Su.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Su,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,c=r?r.z/s.x:1,l=r?r.w/s.y:1,u=r?r.x/s.x:0,h=r?r.y/s.y:0;e.coordinateSystem===_s||e.reversedDepth?t.set(.5*c,0,0,.5*c+u,0,.5*l,0,.5*l+h,0,0,1,0,0,0,0,1):t.set(.5*c,0,0,.5*c+u,0,.5*l,0,.5*l+h,0,0,.5,.5,0,0,0,1),t.multiply(Su)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},nc=new ee,ic=new an,_i=new ee,za=class extends $t{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ht,this.projectionMatrix=new ht,this.projectionMatrixInverse=new ht,this.coordinateSystem=Jn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(nc,ic,_i),_i.x===1&&_i.y===1&&_i.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(nc,ic,_i.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(nc,ic,_i),_i.x===1&&_i.y===1&&_i.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(nc,ic,_i.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},ar=new ee,ep=new it,tp=new it,ln=class extends za{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Lr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(_a*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Lr*2*Math.atan(Math.tan(_a*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ar.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ar.x,ar.y).multiplyScalar(-e/ar.z),ar.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ar.x,ar.y).multiplyScalar(-e/ar.z)}getViewSize(e,t){return this.getViewBounds(e,ep,tp),t.subVectors(tp,ep)}setViewOffset(e,t,n,r,s,c){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=c,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(_a*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,c=this.view;if(this.view!==null&&this.view.enabled){let u=c.fullWidth,h=c.fullHeight;s+=c.offsetX*r/u,t-=c.offsetY*n/h,r*=c.width/u,n*=c.height/h}let l=this.filmOffset;l!==0&&(s+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Iu=class extends Ls{constructor(){super(new ln(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Lr*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;(n!==t.fov||r!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=r,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Ga=class extends Ur{constructor(e,t,n=0,r=Math.PI/3,s=0,c=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy($t.DEFAULT_UP),this.updateMatrix(),this.target=new $t,this.distance=n,this.angle=r,this.penumbra=s,this.decay=c,this.map=null,this.shadow=new Iu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Lu=class extends Ls{constructor(){super(new ln(90,1,.5,500)),this.isPointLightShadow=!0}},Or=class extends Ur{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new Lu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},kr=class extends za{constructor(e=-1,t=1,n=1,r=-1,s=.1,c=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=c,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,c){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=c,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,c=n+e,l=r+t,u=r-t;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=h*this.view.offsetX,c=s+h*this.view.width,l-=f*this.view.offsetY,u=l-f*this.view.height}this.projectionMatrix.makeOrthographic(s,c,l,u,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Du=class extends Ls{constructor(){super(new kr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Br=class extends Ur{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy($t.DEFAULT_UP),this.updateMatrix(),this.target=new $t,this.shadow=new Du}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Ji=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Mu=new WeakMap,Ha=class extends wi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Qe("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Qe("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,c=vi.get(`image-bitmap:${e}`);if(c!==void 0){if(s.manager.itemStart(e),c.then){c.then(h=>{Mu.has(c)===!0?(r&&r(Mu.get(c)),s.manager.itemError(e),s.manager.itemEnd(e)):(t&&t(h),s.manager.itemEnd(e))});return}setTimeout(function(){t&&t(c),s.manager.itemEnd(e)},0);return}let l={};l.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",l.headers=this.requestHeader,l.priority=this.priority,l.cache=this.cache,l.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let u=fetch(e,l).then(function(h){return h.blob()}).then(function(h){return createImageBitmap(h,Object.assign({},s.options,{colorSpaceConversion:"none"}))}).then(function(h){return vi.add(`image-bitmap:${e}`,h),t&&t(h),s.manager.itemEnd(e),h}).catch(function(h){r&&r(h),Mu.set(u,h),vi.remove(`image-bitmap:${e}`),s.manager.itemError(e),s.manager.itemEnd(e)});vi.add(`image-bitmap:${e}`,u),s.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var ds=-90,fs=1,Ds=class extends $t{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new ln(ds,fs,e,t);r.layers=this.layers,this.add(r);let s=new ln(ds,fs,e,t);s.layers=this.layers,this.add(s);let c=new ln(ds,fs,e,t);c.layers=this.layers,this.add(c);let l=new ln(ds,fs,e,t);l.layers=this.layers,this.add(l);let u=new ln(ds,fs,e,t);u.layers=this.layers,this.add(u);let h=new ln(ds,fs,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,c,l,u]=t;for(let h of t)this.remove(h);if(e===Jn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),c.up.set(0,0,1),c.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),u.up.set(0,1,0),u.lookAt(0,0,-1);else if(e===_s)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),c.up.set(0,0,-1),c.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),u.up.set(0,-1,0),u.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,c,l,u,h,f]=this.children,m=e.getRenderTarget(),g=e.getActiveCubeFace(),_=e.getActiveMipmapLevel(),y=e.xr.enabled;e.xr.enabled=!1;let E=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let b=!1;e.isWebGLRenderer===!0?b=e.state.buffers.depth.getReversed():b=e.reversedDepthBuffer,e.setRenderTarget(n,0,r),b&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,1,r),b&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,2,r),b&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,3,r),b&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(n,4,r),b&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),n.texture.mipmapsAutoUpdate=E,e.setRenderTarget(n,5,r),b&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),e.setRenderTarget(m,g,_),e.xr.enabled=y,n.texture.needsPMREMUpdate=!0}},Pc=class extends ln{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var dh="\\[\\]\\.:\\/",jb=new RegExp("["+dh+"]","g"),fh="[^"+dh+"]",Kb="[^"+dh.replace("\\.","")+"]",$b=/((?:WC+[\/:])*)/.source.replace("WC",fh),Yb=/(WCOD+)?/.source.replace("WCOD",Kb),Jb=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",fh),Zb=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",fh),Qb=new RegExp("^"+$b+Yb+Jb+Zb+"$"),ex=["material","materials","bones","map"],rc=["__proto__","constructor","prototype"],Fu=class{constructor(e,t,n){let r=n||Wt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Wt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(jb,"")}static parseTrackName(e){let t=Qb.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);ex.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let c=0;c<s.length;c++){let l=s[c];if(l.name===t||l.uuid===t)return l;let u=n(l.children);if(u)return u}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Qe("PropertyBinding: No target node found for track: "+this.path+".");return}if(rc.includes(n)||rc.includes(t.objectIndex)||rc.includes(r)||rc.includes(s)){ut("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let h=t.objectIndex;switch(n){case"materials":if(!e.material){ut("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ut("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ut("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let f=0;f<e.length;f++)if(e[f].name===h){h=f;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ut("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ut("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){ut("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(h!==void 0){if(e[h]===void 0){ut("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[h]}}let c=e[r];if(c===void 0){let h=t.nodeName;ut("PropertyBinding: Trying to update property for track: "+h+"."+r+" but it wasn't found.",e);return}let l=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?l=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let u=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){ut("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ut("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}if(c[s]===void 0){ut("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}u=this.BindingType.ArrayElement,this.resolvedProperty=c,this.propertyIndex=s}else c.fromArray!==void 0&&c.toArray!==void 0?(u=this.BindingType.HasFromToArray,this.resolvedProperty=c):Array.isArray(c)?(u=this.BindingType.EntireArray,this.resolvedProperty=c):this.propertyName=r;this.getValue=this.GetterByBindingType[u],this.setValue=this.SetterByBindingTypeAndVersioning[u][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Wt.Composite=Fu;Wt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Wt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Wt.prototype.GetterByBindingType=[Wt.prototype._getValue_direct,Wt.prototype._getValue_array,Wt.prototype._getValue_arrayElement,Wt.prototype._getValue_toArray];Wt.prototype.SetterByBindingTypeAndVersioning=[[Wt.prototype._setValue_direct,Wt.prototype._setValue_direct_setNeedsUpdate,Wt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Wt.prototype._setValue_array,Wt.prototype._setValue_array_setNeedsUpdate,Wt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Wt.prototype._setValue_arrayElement,Wt.prototype._setValue_arrayElement_setNeedsUpdate,Wt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Wt.prototype._setValue_fromArray,Wt.prototype._setValue_fromArray_setNeedsUpdate,Wt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var NE=new Float32Array(1);var np=new ht,Va=class{constructor(e,t,n=0,r=1/0){this.ray=new lr(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new ys,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):ut("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return np.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(np),this}intersectObject(e,t=!0,n=[]){return Nu(e,this,n,t),n.sort(ip),n}intersectObjects(e,t=!0,n=[]){for(let r=0,s=e.length;r<s;r++)Nu(e[r],this,n,t);return n.sort(ip),n}};function ip(i,e){return i.distance-e.distance}function Nu(i,e,t,n){let r=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(r=!1),r===!0&&n===!0){let s=i.children;for(let c=0,l=s.length;c<l;c++)Nu(s[c],e,t,!0)}}var Uu=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=r,this}};function ph(i,e,t,n){let r=tx(n);switch(t){case eh:return i*e;case Uc:return i*e/r.components*r.byteLength;case Oc:return i*e/r.components*r.byteLength;case fr:return i*e*2/r.components*r.byteLength;case kc:return i*e*2/r.components*r.byteLength;case th:return i*e*3/r.components*r.byteLength;case Qn:return i*e*4/r.components*r.byteLength;case Bc:return i*e*4/r.components*r.byteLength;case Ka:case $a:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ya:case Ja:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Gc:case Vc:return Math.max(i,16)*Math.max(e,8)/4;case zc:case Hc:return Math.max(i,8)*Math.max(e,8)/2;case Wc:case qc:case jc:case Kc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Xc:case Za:case $c:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Yc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Jc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Zc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Qc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case el:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case tl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case nl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case il:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case rl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case sl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case al:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case ol:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case cl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case ll:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case ul:case hl:case dl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case fl:case pl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Qa:case ml:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function tx(i){switch(i){case On:case Yu:return{byteLength:1,components:1};case Os:case Ju:case ui:return{byteLength:2,components:1};case Fc:case Nc:return{byteLength:2,components:4};case li:case Dc:case Ln:return{byteLength:4,components:1};case Zu:case Qu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Qe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function dm(){let i=null,e=!1,t=null,n=null;function r(s,c){n=i.requestAnimationFrame(r),t(s,c)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function ix(i){let e=new WeakMap;function t(u,h){let f=u.array,m=u.usage,g=f.byteLength,_=i.createBuffer();i.bindBuffer(h,_),i.bufferData(h,f,m),u.onUploadCallback();let y;if(f instanceof Float32Array)y=i.FLOAT;else if(typeof Float16Array<"u"&&f instanceof Float16Array)y=i.HALF_FLOAT;else if(f instanceof Uint16Array)y=i.UNSIGNED_SHORT;else if(f instanceof Int16Array)y=i.SHORT;else if(f instanceof Uint32Array)y=i.UNSIGNED_INT;else if(f instanceof Int32Array)y=i.INT;else if(f instanceof Int8Array)y=i.BYTE;else if(f instanceof Uint8Array)y=i.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)y=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:_,type:y,bytesPerElement:f.BYTES_PER_ELEMENT,version:u.version,size:g}}function n(u,h,f){let m=h.array,g=h.updateRanges;if(i.bindBuffer(f,u),g.length===0)i.bufferSubData(f,0,m);else{g.sort(r);let _=0;for(let y=1;y<g.length;y++){let E=g[_],b=g[y];b.start<=E.start+E.count+1?E.count=Math.max(E.count,b.start+b.count-E.start):(++_,g[_]=b)}g.length=_+1;for(let y=0,E=g.length;y<E;y++){let b=g[y];i.bufferSubData(f,b.start*m.BYTES_PER_ELEMENT,m,b.start,b.count)}h.clearUpdateRanges()}h.onUploadCallback()}function r(u,h){return u.start-h.start}function s(u){return u.isInterleavedBufferAttribute&&(u=u.data),e.get(u)}function c(u){u.isInterleavedBufferAttribute&&(u=u.data);let h=e.get(u);h&&(i.deleteBuffer(h.buffer),e.delete(u))}function l(u,h){if(u.isInterleavedBufferAttribute&&(u=u.data),u.isGLBufferAttribute){let m=e.get(u);(!m||m.version<u.version)&&e.set(u,{buffer:u.buffer,type:u.type,bytesPerElement:u.elementSize,version:u.version});return}let f=e.get(u);if(f===void 0)e.set(u,t(u,h));else if(f.version<u.version){if(f.size!==u.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(f.buffer,u,h),f.version=u.version}}return{get:s,remove:c,update:l}}var rx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,sx=`#ifdef USE_ALPHAHASH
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
#endif`,ax=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ox=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,cx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,lx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ux=`#ifdef USE_AOMAP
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
#endif`,hx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,dx=`#ifdef USE_BATCHING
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
#endif`,fx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,px=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,mx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,gx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,_x=`#ifdef USE_IRIDESCENCE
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
#endif`,vx=`#ifdef USE_BUMPMAP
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
#endif`,bx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,xx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,yx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Sx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Mx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,wx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ex=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Tx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Ax=`#define PI 3.141592653589793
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
} // validated`,Rx=`vec3 transformedNormal = objectNormal;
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
#endif`,Cx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Px=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ix=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Lx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Dx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Fx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Nx=`#ifdef USE_ENVMAP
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
#endif`,Ux=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Ox=`#ifdef USE_ENVMAP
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
#endif`,kx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Bx=`#ifdef USE_ENVMAP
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
#endif`,zx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Gx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Hx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Vx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Wx=`#ifdef USE_GRADIENTMAP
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
}`,qx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Xx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,jx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Kx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,$x=`#ifdef USE_ANISOTROPY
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
#endif`,Yx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Jx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Zx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Qx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ey=`PhysicalMaterial material;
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
#endif`,ty=`uniform sampler2D dfgLUT;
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
}`,ny=`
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
#endif`,iy=`#if defined( RE_IndirectDiffuse )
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
#endif`,ry=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,sy=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,ay=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,oy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ly=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,uy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,hy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,dy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,fy=`#if defined( USE_POINTS_UV )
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
#endif`,py=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,my=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,gy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,_y=`#if defined( USE_MORPHCOLORS )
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
#endif`,vy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,by=`#ifdef USE_MORPHTARGETS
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
#endif`,xy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Sy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,My=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ey=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Ty=`#ifdef USE_NORMALMAP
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
#endif`,Ay=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ry=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Cy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Py=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Iy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ly=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Dy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Fy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ny=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Uy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Oy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ky=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,By=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Gy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Hy=`float getShadowMask() {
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
}`,Vy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Wy=`#ifdef USE_SKINNING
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
#endif`,qy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Xy=`#ifdef USE_SKINNING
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
#endif`,jy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ky=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,$y=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Yy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Jy=`#ifdef USE_TRANSMISSION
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
#endif`,Zy=`#ifdef USE_TRANSMISSION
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
#endif`,Qy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,eS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nS=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,iS=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,rS=`uniform sampler2D t2D;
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
}`,sS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,aS=`uniform float backgroundBlurriness;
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
}`,oS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cS=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lS=`#include <common>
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
}`,uS=`#if DEPTH_PACKING == 3200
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
}`,hS=`#define DISTANCE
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
}`,dS=`#define DISTANCE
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
}`,fS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,pS=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mS=`uniform float scale;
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
}`,gS=`uniform vec3 diffuse;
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
}`,_S=`#include <common>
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
}`,vS=`uniform vec3 diffuse;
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
}`,bS=`#define LAMBERT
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
}`,xS=`#define LAMBERT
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
}`,yS=`#define MATCAP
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
}`,SS=`#define MATCAP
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
}`,MS=`#define NORMAL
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
}`,wS=`#define NORMAL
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
}`,ES=`#define PHONG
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
}`,TS=`#define PHONG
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
}`,AS=`#define STANDARD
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
}`,RS=`#define STANDARD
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
}`,CS=`#define TOON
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
}`,PS=`#define TOON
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
}`,IS=`uniform float size;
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
}`,LS=`uniform vec3 diffuse;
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
}`,DS=`#include <common>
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
}`,FS=`uniform vec3 color;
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
}`,NS=`uniform float rotation;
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
}`,US=`uniform vec3 diffuse;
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
}`,xt={alphahash_fragment:rx,alphahash_pars_fragment:sx,alphamap_fragment:ax,alphamap_pars_fragment:ox,alphatest_fragment:cx,alphatest_pars_fragment:lx,aomap_fragment:ux,aomap_pars_fragment:hx,batching_pars_vertex:dx,batching_vertex:fx,begin_vertex:px,beginnormal_vertex:mx,bsdfs:gx,iridescence_fragment:_x,bumpmap_pars_fragment:vx,clipping_planes_fragment:bx,clipping_planes_pars_fragment:xx,clipping_planes_pars_vertex:yx,clipping_planes_vertex:Sx,color_fragment:Mx,color_pars_fragment:wx,color_pars_vertex:Ex,color_vertex:Tx,common:Ax,defaultnormal_vertex:Rx,displacementmap_pars_vertex:Cx,displacementmap_vertex:Px,emissivemap_fragment:Ix,emissivemap_pars_fragment:Lx,colorspace_fragment:Dx,colorspace_pars_fragment:Fx,envmap_fragment:Nx,envmap_common_pars_fragment:Ux,envmap_pars_fragment:Ox,envmap_pars_vertex:kx,envmap_physical_pars_fragment:$x,envmap_vertex:Bx,fog_vertex:zx,fog_pars_vertex:Gx,fog_fragment:Hx,fog_pars_fragment:Vx,gradientmap_pars_fragment:Wx,lightmap_pars_fragment:qx,lights_lambert_fragment:Xx,lights_lambert_pars_fragment:jx,lights_pars_begin:Kx,lights_toon_fragment:Yx,lights_toon_pars_fragment:Jx,lights_phong_fragment:Zx,lights_phong_pars_fragment:Qx,lights_physical_fragment:ey,lights_physical_pars_fragment:ty,lights_fragment_begin:ny,lights_fragment_maps:iy,lights_fragment_end:ry,lightprobes_pars_fragment:sy,logdepthbuf_fragment:ay,logdepthbuf_pars_fragment:oy,logdepthbuf_pars_vertex:cy,logdepthbuf_vertex:ly,map_fragment:uy,map_pars_fragment:hy,map_particle_fragment:dy,map_particle_pars_fragment:fy,metalnessmap_fragment:py,metalnessmap_pars_fragment:my,morphinstance_vertex:gy,morphcolor_vertex:_y,morphnormal_vertex:vy,morphtarget_pars_vertex:by,morphtarget_vertex:xy,normal_fragment_begin:yy,normal_fragment_maps:Sy,normal_pars_fragment:My,normal_pars_vertex:wy,normal_vertex:Ey,normalmap_pars_fragment:Ty,clearcoat_normal_fragment_begin:Ay,clearcoat_normal_fragment_maps:Ry,clearcoat_pars_fragment:Cy,iridescence_pars_fragment:Py,opaque_fragment:Iy,packing:Ly,premultiplied_alpha_fragment:Dy,project_vertex:Fy,dithering_fragment:Ny,dithering_pars_fragment:Uy,roughnessmap_fragment:Oy,roughnessmap_pars_fragment:ky,shadowmap_pars_fragment:By,shadowmap_pars_vertex:zy,shadowmap_vertex:Gy,shadowmask_pars_fragment:Hy,skinbase_vertex:Vy,skinning_pars_vertex:Wy,skinning_vertex:qy,skinnormal_vertex:Xy,specularmap_fragment:jy,specularmap_pars_fragment:Ky,tonemapping_fragment:$y,tonemapping_pars_fragment:Yy,transmission_fragment:Jy,transmission_pars_fragment:Zy,uv_pars_fragment:Qy,uv_pars_vertex:eS,uv_vertex:tS,worldpos_vertex:nS,background_vert:iS,background_frag:rS,backgroundCube_vert:sS,backgroundCube_frag:aS,cube_vert:oS,cube_frag:cS,depth_vert:lS,depth_frag:uS,distance_vert:hS,distance_frag:dS,equirect_vert:fS,equirect_frag:pS,linedashed_vert:mS,linedashed_frag:gS,meshbasic_vert:_S,meshbasic_frag:vS,meshlambert_vert:bS,meshlambert_frag:xS,meshmatcap_vert:yS,meshmatcap_frag:SS,meshnormal_vert:MS,meshnormal_frag:wS,meshphong_vert:ES,meshphong_frag:TS,meshphysical_vert:AS,meshphysical_frag:RS,meshtoon_vert:CS,meshtoon_frag:PS,points_vert:IS,points_frag:LS,shadow_vert:DS,shadow_frag:FS,sprite_vert:NS,sprite_frag:US},so=class extends Gn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Ra(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new fn(5,5,5),s=new Si({name:"CubemapFromEquirect",uniforms:Wr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Sn,blending:Gr});s.uniforms.tEquirect.value=t;let c=new Ft(r,s),l=t.minFilter;return t.minFilter===Ti&&(t.minFilter=hn),new Ds(1,10,this).update(e,c),t.minFilter=l,c.geometry.dispose(),c.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let s=e.getRenderTarget();for(let c=0;c<6;c++)e.setRenderTarget(this,c),e.clear(t,n,r);e.setRenderTarget(s)}},bl=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Ds(1,10,null),this._boxMesh=new Ft(new fn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Zi||e.mapping===dr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Xp(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=qp(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,s=this._cubeCamera;r.material=n,s.renderTarget=e,s.activeMipmapLevel=t;let c=e.width>>t;e.viewport.set(0,0,c,c),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Xp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=qp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function xl(i,e,t){return new so(i,{minFilter:Ti,generateMipmaps:e,type:ui,colorSpace:Pn,depthBuffer:t})}function Hs(i,e,t){return new Si({name:i,uniforms:e,vertexShader:xt.cube_vert,fragmentShader:t,side:Sn,blending:Gr,depthTest:!1,depthWrite:!1})}function qp(i){return Hs(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Xp(i){return Hs(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var OS=256,jp=256,kS=512,_h=class{constructor(e){this._cubeMapGenerator=new bl(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,s=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,c=Math.min(Math.max(no(6/s),16),OS),l=Math.min(2*c,jp),u=2/l,h=2/c,f=Math.max(Math.sqrt(Math.max(s*s-h*h/3-u*u/6,0)),.25*h);n!==null&&n.width!==c&&(n.dispose(),n=null),n===null&&(n=xl(c,!1,!1),n.texture.minFilter=hn);let m=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=BS());let g=this._blurMaterial.uniforms;return g.envMap.value=m.texture,g.falloff.value=-.5/(f*f),g.level.value=Math.log2(m.width/l),g.sourceSize.value=l,g.radius.value=c>16?Math.ceil(4*f/u):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,r=e.mapping===Zi||e.mapping===dr?t[0].width||t[0].image.width:t.width/8,s=Math.min(Math.max(no(r),jp),kS);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=xl(s,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function BS(){return Hs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var We={common:{diffuse:{value:new Je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ft},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ft}},envmap:{envMap:{value:null},envMapRotation:{value:new ft},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ft}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ft}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ft},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ft},normalScale:{value:new it(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ft},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ft}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ft}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ft}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Je(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0},uvTransform:{value:new ft}},sprite:{diffuse:{value:new Je(16777215)},opacity:{value:1},center:{value:new it(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ft},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0}}},Pi={basic:{uniforms:An([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.fog]),vertexShader:xt.meshbasic_vert,fragmentShader:xt.meshbasic_frag},lambert:{uniforms:An([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.fog,We.lights,{emissive:{value:new Je(0)},envMapIntensity:{value:1}}]),vertexShader:xt.meshlambert_vert,fragmentShader:xt.meshlambert_frag},phong:{uniforms:An([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.fog,We.lights,{emissive:{value:new Je(0)},specular:{value:new Je(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:xt.meshphong_vert,fragmentShader:xt.meshphong_frag},standard:{uniforms:An([We.common,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.roughnessmap,We.metalnessmap,We.fog,We.lights,{emissive:{value:new Je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:xt.meshphysical_vert,fragmentShader:xt.meshphysical_frag},toon:{uniforms:An([We.common,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.gradientmap,We.fog,We.lights,{emissive:{value:new Je(0)}}]),vertexShader:xt.meshtoon_vert,fragmentShader:xt.meshtoon_frag},matcap:{uniforms:An([We.common,We.bumpmap,We.normalmap,We.displacementmap,We.fog,{matcap:{value:null}}]),vertexShader:xt.meshmatcap_vert,fragmentShader:xt.meshmatcap_frag},points:{uniforms:An([We.points,We.fog]),vertexShader:xt.points_vert,fragmentShader:xt.points_frag},dashed:{uniforms:An([We.common,We.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:xt.linedashed_vert,fragmentShader:xt.linedashed_frag},depth:{uniforms:An([We.common,We.displacementmap]),vertexShader:xt.depth_vert,fragmentShader:xt.depth_frag},normal:{uniforms:An([We.common,We.bumpmap,We.normalmap,We.displacementmap,{opacity:{value:1}}]),vertexShader:xt.meshnormal_vert,fragmentShader:xt.meshnormal_frag},sprite:{uniforms:An([We.sprite,We.fog]),vertexShader:xt.sprite_vert,fragmentShader:xt.sprite_frag},background:{uniforms:{uvTransform:{value:new ft},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:xt.background_vert,fragmentShader:xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ft}},vertexShader:xt.backgroundCube_vert,fragmentShader:xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:xt.cube_vert,fragmentShader:xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:xt.equirect_vert,fragmentShader:xt.equirect_frag},distance:{uniforms:An([We.common,We.displacementmap,{referencePosition:{value:new ee},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:xt.distance_vert,fragmentShader:xt.distance_frag},shadow:{uniforms:An([We.lights,We.fog,{color:{value:new Je(0)},opacity:{value:1}}]),vertexShader:xt.shadow_vert,fragmentShader:xt.shadow_frag}};Pi.physical={uniforms:An([Pi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ft},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ft},clearcoatNormalScale:{value:new it(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ft},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ft},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ft},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ft},sheen:{value:0},sheenColor:{value:new Je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ft},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ft},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ft},transmissionSamplerSize:{value:new it},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ft},attenuationDistance:{value:0},attenuationColor:{value:new Je(0)},specularColor:{value:new Je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ft},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ft},anisotropyVector:{value:new it},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ft}}]),vertexShader:xt.meshphysical_vert,fragmentShader:xt.meshphysical_frag};var _l={r:0,b:0,g:0},zS=new ht,fm=new ft;fm.set(-1,0,0,0,1,0,0,0,1);function GS(i,e,t,n,r,s){let c=new Je(0),l=r===!0?0:1,u,h,f=null,m=0,g=null,_=new WeakMap,y=null;function E(L){let P=L.isScene===!0?L.background:null;if(P&&P.isTexture){let S=P.mapping;(S===Zi||S===dr||S===qa||S===Xa)&&L.backgroundBlurriness>0&&P.isPMREMTexture===!1?P=b(L):P=e.get(P)}return P}function b(L){let P=L.background,S=_.get(L);S===void 0&&(S={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){S.texture.removeEventListener("dispose",S.onTextureDispose),S.texture=null,S.renderTarget.dispose(),S.renderTarget=null}},_.set(L,S));let T=L.backgroundBlurriness;if(S.texture!==P||S.version!==P.pmremVersion||S.blurriness!==T){let G=P.image;if(!(G&&(P.isCubeTexture===!0?G.length===6&&G.includes(void 0)===!1:G.height>0)))return null;y===null&&(y=new _h(i)),S.renderTarget=y.fromTexture(P,T,S.renderTarget),S.texture!==P&&(S.texture!==null&&S.texture.removeEventListener("dispose",S.onTextureDispose),P.addEventListener("dispose",S.onTextureDispose),S.texture=P),S.version=P.pmremVersion,S.blurriness=T}return S.renderTarget.texture}function v(L){let P=!1,S=E(L);S===null?R(c,l):S&&S.isColor&&(R(S,1),P=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,s):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(i.autoClear||P)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(L,P){let S=E(P);S&&S.isCubeTexture?(h===void 0&&(h=new Ft(new fn(1,1,1),new Si({name:"BackgroundCubeMaterial",uniforms:Wr(Pi.backgroundCube.uniforms),vertexShader:Pi.backgroundCube.vertexShader,fragmentShader:Pi.backgroundCube.fragmentShader,side:Sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,G,B){this.matrixWorld.copyPosition(B.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),h.material.uniforms.envMap.value=S,h.material.uniforms.backgroundBlurriness.value=P.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(zS.makeRotationFromEuler(P.backgroundRotation)).transpose(),S.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(fm),h.material.toneMapped=yt.getTransfer(S.colorSpace)!==Ot,(f!==S||m!==S.version||g!==i.toneMapping)&&(h.material.needsUpdate=!0,f=S,m=S.version,g=i.toneMapping),h.layers.enableAll(),L.unshift(h,h.geometry,h.material,0,0,null)):S&&S.isTexture&&(u===void 0&&(u=new Ft(new Nr(2,2),new Si({name:"BackgroundMaterial",uniforms:Wr(Pi.background.uniforms),vertexShader:Pi.background.vertexShader,fragmentShader:Pi.background.fragmentShader,side:Nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(u)),u.material.uniforms.t2D.value=S,u.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,u.material.toneMapped=yt.getTransfer(S.colorSpace)!==Ot,S.matrixAutoUpdate===!0&&S.updateMatrix(),u.material.uniforms.uvTransform.value.copy(S.matrix),(f!==S||m!==S.version||g!==i.toneMapping)&&(u.material.needsUpdate=!0,f=S,m=S.version,g=i.toneMapping),u.layers.enableAll(),L.unshift(u,u.geometry,u.material,0,0,null))}function R(L,P){L.getRGB(_l,hh(i)),t.buffers.color.setClear(_l.r,_l.g,_l.b,P,s)}function A(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),_=new WeakMap,y!==null&&(y.dispose(),y=null)}return{getClearColor:function(){return c},setClearColor:function(L,P=1){c.set(L),l=P,R(c,l)},getClearAlpha:function(){return l},setClearAlpha:function(L){l=L,R(c,l)},render:v,addToRenderList:M,dispose:A}}function HS(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=g(null),s=r,c=!1;function l(q,U,z,V,H){let K=!1,X=m(q,V,z,U);s!==X&&(s=X,h(s.object)),K=_(q,V,z,H),K&&y(q,V,z,H),H!==null&&e.update(H,i.ELEMENT_ARRAY_BUFFER),(K||c)&&(c=!1,A(q,U,z,V),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function u(){return i.createVertexArray()}function h(q){return i.bindVertexArray(q)}function f(q){return i.deleteVertexArray(q)}function m(q,U,z,V){let H=V.wireframe===!0,K=n[U.id];K===void 0&&(K={},n[U.id]=K);let X=q.isInstancedMesh===!0?q.id:0,ie=K[X];ie===void 0&&(ie={},K[X]=ie);let ne=ie[z.id];ne===void 0&&(ne={},ie[z.id]=ne);let ue=ne[H];return ue===void 0&&(ue=g(u()),ne[H]=ue),ue}function g(q){let U=[],z=[],V=[];for(let H=0;H<t;H++)U[H]=0,z[H]=0,V[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:z,attributeDivisors:V,object:q,attributes:{},index:null}}function _(q,U,z,V){let H=s.attributes,K=U.attributes,X=0,ie=z.getAttributes();for(let ne in ie)if(ie[ne].location>=0){let we=H[ne],Le=K[ne];if(Le===void 0&&(ne==="instanceMatrix"&&q.instanceMatrix&&(Le=q.instanceMatrix),ne==="instanceColor"&&q.instanceColor&&(Le=q.instanceColor)),we===void 0||we.attribute!==Le||Le&&we.data!==Le.data)return!0;X++}return s.attributesNum!==X||s.index!==V}function y(q,U,z,V){let H={},K=U.attributes,X=0,ie=z.getAttributes();for(let ne in ie)if(ie[ne].location>=0){let we=K[ne];we===void 0&&(ne==="instanceMatrix"&&q.instanceMatrix&&(we=q.instanceMatrix),ne==="instanceColor"&&q.instanceColor&&(we=q.instanceColor));let Le={};Le.attribute=we,we&&we.data&&(Le.data=we.data),H[ne]=Le,X++}s.attributes=H,s.attributesNum=X,s.index=V}function E(){let q=s.newAttributes;for(let U=0,z=q.length;U<z;U++)q[U]=0}function b(q){v(q,0)}function v(q,U){let z=s.newAttributes,V=s.enabledAttributes,H=s.attributeDivisors;z[q]=1,V[q]===0&&(i.enableVertexAttribArray(q),V[q]=1),H[q]!==U&&(i.vertexAttribDivisor(q,U),H[q]=U)}function M(){let q=s.newAttributes,U=s.enabledAttributes;for(let z=0,V=U.length;z<V;z++)U[z]!==q[z]&&(i.disableVertexAttribArray(z),U[z]=0)}function R(q,U,z,V,H,K,X){X===!0?i.vertexAttribIPointer(q,U,z,H,K):i.vertexAttribPointer(q,U,z,V,H,K)}function A(q,U,z,V){E();let H=V.attributes,K=z.getAttributes(),X=U.defaultAttributeValues;for(let ie in K){let ne=K[ie];if(ne.location>=0){let ue=H[ie];if(ue===void 0&&(ie==="instanceMatrix"&&q.instanceMatrix&&(ue=q.instanceMatrix),ie==="instanceColor"&&q.instanceColor&&(ue=q.instanceColor)),ue!==void 0){let we=ue.normalized,Le=ue.itemSize,Ye=e.get(ue);if(Ye===void 0)continue;let he=Ye.buffer,Ee=Ye.type,Ge=Ye.bytesPerElement,He=Ee===i.INT||Ee===i.UNSIGNED_INT||ue.gpuType===Dc;if(ue.isInterleavedBufferAttribute){let Ce=ue.data,de=Ce.isInterleavedBuffer===!0?Ce.stride:Ce.itemSize,oe=ue.offset;if(Ce.isInstancedInterleavedBuffer||Ce.isInstancedBufferAttribute){for(let j=0;j<ne.locationSize;j++)v(ne.location+j,Ce.meshPerAttribute);q.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=Ce.meshPerAttribute*Ce.count)}else for(let j=0;j<ne.locationSize;j++)b(ne.location+j);i.bindBuffer(i.ARRAY_BUFFER,he);for(let j=0;j<ne.locationSize;j++)R(ne.location+j,Le/ne.locationSize,Ee,we,de*Ge,(oe+Le/ne.locationSize*j)*Ge,He)}else{if(ue.isInstancedBufferAttribute){for(let Ce=0;Ce<ne.locationSize;Ce++)v(ne.location+Ce,ue.meshPerAttribute);q.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let Ce=0;Ce<ne.locationSize;Ce++)b(ne.location+Ce);i.bindBuffer(i.ARRAY_BUFFER,he);for(let Ce=0;Ce<ne.locationSize;Ce++)R(ne.location+Ce,Le/ne.locationSize,Ee,we,Le*Ge,Le/ne.locationSize*Ce*Ge,He)}}else if(X!==void 0){let we=X[ie];if(we!==void 0)switch(we.length){case 2:i.vertexAttrib2fv(ne.location,we);break;case 3:i.vertexAttrib3fv(ne.location,we);break;case 4:i.vertexAttrib4fv(ne.location,we);break;default:i.vertexAttrib1fv(ne.location,we)}}}}M()}function L(){G();for(let q in n){let U=n[q];for(let z in U){let V=U[z];for(let H in V){let K=V[H];for(let X in K)f(K[X].object),delete K[X];delete V[H]}}delete n[q]}}function P(q){if(n[q.id]===void 0)return;let U=n[q.id];for(let z in U){let V=U[z];for(let H in V){let K=V[H];for(let X in K)f(K[X].object),delete K[X];delete V[H]}}delete n[q.id]}function S(q){for(let U in n){let z=n[U];for(let V in z){let H=z[V];if(H[q.id]===void 0)continue;let K=H[q.id];for(let X in K)f(K[X].object),delete K[X];delete H[q.id]}}}function T(q){for(let U in n){let z=n[U],V=q.isInstancedMesh===!0?q.id:0,H=z[V];if(H!==void 0){for(let K in H){let X=H[K];for(let ie in X)f(X[ie].object),delete X[ie];delete H[K]}delete z[V],Object.keys(z).length===0&&delete n[U]}}}function G(){B(),c=!0,s!==r&&(s=r,h(s.object))}function B(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:l,reset:G,resetDefaultState:B,dispose:L,releaseStatesOfGeometry:P,releaseStatesOfObject:T,releaseStatesOfProgram:S,initAttributes:E,enableAttribute:b,disableUnusedAttributes:M}}function VS(i,e,t){let n;function r(u){n=u}function s(u,h){i.drawArrays(n,u,h),t.update(h,n,1)}function c(u,h,f){f!==0&&(i.drawArraysInstanced(n,u,h,f),t.update(h,n,f))}function l(u,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,u,0,h,0,f);let g=0;for(let _=0;_<f;_++)g+=h[_];t.update(g,n,1)}this.setMode=r,this.render=s,this.renderInstances=c,this.renderMultiDraw=l}function WS(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let S=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function c(S){return!(S!==Qn&&n.convert(S)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(S){let T=S===ui&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(S!==On&&S!==Ln&&!T&&n.convert(S)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function u(S){if(S==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp",f=u(h);f!==h&&(Qe("WebGLRenderer:",h,"not supported, using",f,"instead."),h=f);let m=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),g=t.logarithmicDepthBuffer===!0&&m===!1;t.reversedDepthBuffer===!0&&m===!1&&Qe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&m===!0&&Qe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let _=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),E=i.getParameter(i.MAX_TEXTURE_SIZE),b=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),v=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),R=i.getParameter(i.MAX_VARYING_VECTORS),A=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),L=i.getParameter(i.MAX_SAMPLES),P=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:u,textureFormatReadable:c,textureTypeReadable:l,precision:h,logarithmicDepthBuffer:g,reversedDepthBuffer:m,maxTextures:_,maxVertexTextures:y,maxTextureSize:E,maxCubemapSize:b,maxAttributes:v,maxVertexUniforms:M,maxVaryings:R,maxFragmentUniforms:A,maxSamples:L,samples:P}}function qS(i){let e=this,t=null,n=0,r=!1,s=!1,c=new ci,l=new ft,u={value:null,needsUpdate:!1};this.uniform=u,this.numPlanes=0,this.numIntersection=0,this.init=function(m,g){let _=m.length!==0||g||n!==0||r;return r=g,n=m.length,_},this.beginShadows=function(){s=!0,f(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(m,g){t=f(m,g,0)},this.setState=function(m,g,_){let y=m.clippingPlanes,E=m.clipIntersection,b=m.clipShadows,v=i.get(m);if(!r||y===null||y.length===0||s&&!b)s?f(null):h();else{let M=s?0:n,R=M*4,A=v.clippingState||null;u.value=A,A=f(y,g,R,_);for(let L=0;L!==R;++L)A[L]=t[L];v.clippingState=A,this.numIntersection=E?this.numPlanes:0,this.numPlanes+=M}};function h(){u.value!==t&&(u.value=t,u.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function f(m,g,_,y){let E=m!==null?m.length:0,b=null;if(E!==0){if(b=u.value,y!==!0||b===null){let v=_+E*4,M=g.matrixWorldInverse;l.getNormalMatrix(M),(b===null||b.length<v)&&(b=new Float32Array(v));for(let R=0,A=_;R!==E;++R,A+=4)c.copy(m[R]).applyMatrix4(M,l),c.normal.toArray(b,A),b[A+3]=c.constant}u.value=b,u.needsUpdate=!0}return e.numPlanes=E,e.numIntersection=0,b}}var Kp=256,XS=3,jS=20,pm=256,mm=16,KS=3,$S=new ee,YS=new Je,Gs=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new bl(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,s={}){let{size:c=256,position:l=$S}=s,u=this._renderer;this._setSize(c);let h=this._allocateTarget(),f=this._getSourceTarget(!0);t>0&&(f.texture.mipmapsAutoUpdate=!1);let m=u.autoClear,g=u.autoClearColor,_=u.autoClearDepth,y=u.autoClearStencil,E=e.background;u.autoClear=!0,u.autoClearColor=!0,u.autoClearDepth=!0,u.autoClearStencil=!0,E===null&&(e.background=u.getClearColor(YS));let b=new Ds(n,r,f);return b.position.copy(l),b.update(u,e),u.autoClear=m,u.autoClearColor=g,u.autoClearDepth=_,u.autoClearStencil=y,e.background=E,t>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(h,t)),this._applyPMREM(h),h}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Kp,no(e))}_fromTexture(e,t){e.mapping===Zi||e.mapping===dr?this._setSize(e.image.length===0?Kp:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=xl(e,!1,!1),n=Math.log2(e)-XS;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=xl(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=JS(),this._integrationMaterial=ZS());let t=this._cubeSize,n=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/mm);for(let c=0;c<=n;c++){let l=i.lodToRoughness(c,n);if(c>n-KS)s.roughness.value=l,this._cubeMapGenerator.render(e,c,this._integrationMaterial);else{let u=l>0?Math.log2(t)+.5*Math.log2(6/(pm*Math.pow(l,4)))+.5:0;r.roughness.value=l,r.lodBias.value=u,this._cubeMapGenerator.render(e,c,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=QS());let n=this._blurMaterial,r=n.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,n)}};function JS(){return Hs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${pm}u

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
	`)}function ZS(){return Hs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:mm}},`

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
	`)}function QS(){return Hs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${jS}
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
	`)}function eM(i){let e=new WeakMap,t=new WeakMap,n=null;function r(g,_=!1){return g==null?null:_?c(g):s(g)}function s(g){if(g&&g.isTexture){let _=g.mapping;if(_===qa||_===Xa)if(e.has(g)){let y=e.get(g).texture;return l(y,g.mapping)}else{let y=g.image;if(y&&y.height>0){let E=new so(y.height);return E.fromEquirectangularTexture(i,g),e.set(g,E),g.addEventListener("dispose",h),l(E.texture,g.mapping)}else return null}}return g}function c(g){if(g&&g.isTexture&&g.isPMREMTexture!==!0){let _=g.mapping,y=_===qa||_===Xa,E=_===Zi||_===dr;if(y||E){let b=t.get(g),v=b!==void 0?b.texture.pmremVersion:0;if(g.isRenderTargetTexture&&g.pmremVersion!==v)return n===null&&(n=new Gs(i)),b=y?n.fromEquirectangular(g,b):n.fromCubemap(g,b),b.texture.pmremVersion=g.pmremVersion,t.set(g,b),b.texture;if(b!==void 0)return b.texture;{let M=g.image;return y&&M&&M.height>0||E&&M&&u(M)?(n===null&&(n=new Gs(i)),b=y?n.fromEquirectangular(g):n.fromCubemap(g),b.texture.pmremVersion=g.pmremVersion,t.set(g,b),g.addEventListener("dispose",f),b.texture):null}}}return g}function l(g,_){return _===qa?g.mapping=Zi:_===Xa&&(g.mapping=dr),g}function u(g){let _=0,y=6;for(let E=0;E<y;E++)g[E]!==void 0&&_++;return _===y}function h(g){let _=g.target;_.removeEventListener("dispose",h);let y=e.get(_);y!==void 0&&(e.delete(_),y.dispose())}function f(g){let _=g.target;_.removeEventListener("dispose",f);let y=t.get(_);y!==void 0&&(t.delete(_),y.dispose())}function m(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:m}}function tM(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r=i.getExtension(n);return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&Zn("WebGLRenderer: "+n+" extension not supported."),r}}}function nM(i,e,t,n){let r={},s=new WeakMap,c=new FinalizationRegistry(y=>delete r[y]);function l(y){u(y.target)}function u(y){y.index!==null&&e.remove(y.index);for(let b in y.attributes)e.remove(y.attributes[b]);y.removeEventListener("dispose",l),delete r[y.id],c.unregister(y);let E=s.get(y);E&&(e.remove(E),s.delete(y)),n.releaseStatesOfGeometry(y),y.isInstancedBufferGeometry===!0&&delete y._maxInstanceCount,t.memory.geometries--}function h(y,E){return r[E.id]!==void 0||(E.addEventListener("dispose",l),r[E.id]=new WeakRef(E),c.register(E,E.id,E),t.memory.geometries++),E}function f(y){let E=y.attributes;for(let b in E)e.update(E[b],i.ARRAY_BUFFER)}function m(y){let E=y.index,b=y.attributes.position,v=0;if(b===void 0)return;let M=E!==null?E.count:b.count-1,R=b.count>=65535?ws:Ms,A=new R(Math.ceil(M/3)*6,1),L=A.array;if(E!==null){let S=E.array;v=E.version;for(let T=0,G=0;T<M;T+=3){let B=S[T+0],q=S[T+1],U=S[T+2];L[G++]=B,L[G++]=q,L[G++]=q,L[G++]=U,L[G++]=U,L[G++]=B}}else{v=b.version;for(let S=0,T=0;S<M;S+=3){let G=S+0,B=S+1,q=S+2;L[T++]=G,L[T++]=B,L[T++]=B,L[T++]=q,L[T++]=q,L[T++]=G}}A.version=v;let P=s.get(y);P&&e.remove(P),s.set(y,A)}function g(y){let E=s.get(y);if(E){let b=y.index;b!==null&&E.version<b.version&&m(y)}else m(y);return s.get(y)}function _(){for(let y in r){let E=r[y].deref();E!==void 0&&u(E)}}return{get:h,update:f,getWireframeAttribute:g,dispose:_}}function iM(i,e,t){let n;function r(m){n=m}let s,c;function l(m){s=m.type,c=m.bytesPerElement}function u(m,g){i.drawElements(n,g,s,m*c),t.update(g,n,1)}function h(m,g,_){_!==0&&(i.drawElementsInstanced(n,g,s,m*c,_),t.update(g,n,_))}function f(m,g,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,g,0,s,m,0,_);let E=0;for(let b=0;b<_;b++)E+=g[b];t.update(E,n,1)}this.setMode=r,this.setIndex=l,this.render=u,this.renderInstances=h,this.renderMultiDraw=f}function rM(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,c,l){switch(t.calls++,c){case i.TRIANGLES:t.triangles+=l*(s/3);break;case i.LINES:t.lines+=l*(s/2);break;case i.LINE_STRIP:t.lines+=l*(s-1);break;case i.LINE_LOOP:t.lines+=l*s;break;case i.POINTS:t.points+=l*s;break;default:ut("WebGLInfo: Unknown draw mode:",c);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function sM(i,e,t){let n=new WeakMap,r=new Ct;function s(c,l,u){let h=c.morphTargetInfluences,f=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,m=f!==void 0?f.length:0,g=n.get(l);if(g===void 0||g.count!==m){let G=function(){S.dispose(),n.delete(l),l.removeEventListener("dispose",G)};g!==void 0&&g.texture.dispose();let _=l.morphAttributes.position!==void 0,y=l.morphAttributes.normal!==void 0,E=l.morphAttributes.color!==void 0,b=l.morphAttributes.position||[],v=l.morphAttributes.normal||[],M=l.morphAttributes.color||[],R=0;_===!0&&(R=1),y===!0&&(R=2),E===!0&&(R=3);let A=l.attributes.position.count*R,L=1;A>e.maxTextureSize&&(L=Math.ceil(A/e.maxTextureSize),A=e.maxTextureSize);let P=new Float32Array(A*L*4*m),S=new ya(P,A,L,m);S.type=Ln,S.needsUpdate=!0;let T=R*4;for(let B=0;B<m;B++){let q=b[B],U=v[B],z=M[B],V=A*L*4*B;for(let H=0;H<q.count;H++){let K=H*T;_===!0&&(r.fromBufferAttribute(q,H),P[V+K+0]=r.x,P[V+K+1]=r.y,P[V+K+2]=r.z,P[V+K+3]=0),y===!0&&(r.fromBufferAttribute(U,H),P[V+K+4]=r.x,P[V+K+5]=r.y,P[V+K+6]=r.z,P[V+K+7]=0),E===!0&&(r.fromBufferAttribute(z,H),P[V+K+8]=r.x,P[V+K+9]=r.y,P[V+K+10]=r.z,P[V+K+11]=z.itemSize===4?r.w:1)}}g={count:m,texture:S,size:new it(A,L)},n.set(l,g),l.addEventListener("dispose",G)}if(c.isInstancedMesh===!0&&c.morphTexture!==null)u.getUniforms().setValue(i,"morphTexture",c.morphTexture,t);else{let _=0;for(let E=0;E<h.length;E++)_+=h[E];let y=l.morphTargetsRelative?1:1-_;u.getUniforms().setValue(i,"morphTargetBaseInfluence",y),u.getUniforms().setValue(i,"morphTargetInfluences",h)}u.getUniforms().setValue(i,"morphTargetsTexture",g.texture,t),u.getUniforms().setValue(i,"morphTargetsTextureSize",g.size)}return{update:s}}function aM(i,e,t,n,r){let s=new WeakMap;function c(h){let f=r.render.frame,m=h.geometry,g=e.get(h,m);if(s.get(g)!==f&&(e.update(g),s.set(g,f)),h.isInstancedMesh&&(h.hasEventListener("dispose",u)===!1&&h.addEventListener("dispose",u),s.get(h)!==f&&(t.update(h.instanceMatrix,i.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,i.ARRAY_BUFFER),s.set(h,f))),h.isSkinnedMesh){let _=h.skeleton;s.get(_)!==f&&(_.update(),s.set(_,f))}return g}function l(){s=new WeakMap}function u(h){let f=h.target;f.removeEventListener("dispose",u),n.releaseStatesOfObject(f),t.remove(f.instanceMatrix),f.instanceColor!==null&&t.remove(f.instanceColor)}return{update:c,dispose:l}}var oM={[Vu]:"LINEAR_TONE_MAPPING",[Wu]:"REINHARD_TONE_MAPPING",[qu]:"CINEON_TONE_MAPPING",[Wa]:"ACES_FILMIC_TONE_MAPPING",[ju]:"AGX_TONE_MAPPING",[Ku]:"NEUTRAL_TONE_MAPPING",[Xu]:"CUSTOM_TONE_MAPPING"};function cM(i,e,t,n,r,s){let c=new Gn(e,t,{type:i,depthBuffer:r,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,u=null,h=null,f=new on;f.setAttribute("position",new qt([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new qt([0,2,0,0,2,0],2));let m=new xc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),g=new Ft(f,m),_=new kr(-1,1,1,-1,0,1),y=null,E=null,b=!1,v,M=null,R=[],A=!1,L=performance.now();this.setSize=function(P,S){c.setSize(P,S),l!==null&&l.setSize(P,S),u!==null&&u.setSize(P,S);for(let T=0;T<R.length;T++){let G=R[T];G.setSize&&G.setSize(P,S)}},this.setEffects=function(P){R=P,A=R.length>0&&R[0].isRenderPass===!0;let S=c.width,T=c.height;R.length>0&&l===null&&(l=new Gn(S,T,{type:ui,depthBuffer:!1,stencilBuffer:!1}),u=new Gn(S,T,{type:ui,depthBuffer:!1,stencilBuffer:!1}));let G=r===!0&&R.some(B=>B.needsDepthTexture===!0);G!==(c.depthTexture!==null)&&(G===!0&&h===null&&(h=new qi(S,T),s===!0&&(h.format=Ai,h.type=Vr)),c.dispose(),c.depthTexture=G?h:null,c.resolveDepthBuffer=G,c.storeMultisampledDepthBuffer=G);for(let B=0;B<R.length;B++){let q=R[B];q.setSize&&q.setSize(S,T),G&&q.needsDepthTexture===!0&&q.setDepthTexture&&q.setDepthTexture(h)}},this.begin=function(P,S){if(b||P.toneMapping===Ei&&R.length===0)return!1;if(M=S,S!==null){let T=S.width,G=S.height;(c.width!==T||c.height!==G)&&this.setSize(T,G)}return A===!1&&P.setRenderTarget(c),v=P.toneMapping,P.toneMapping=Ei,!0},this.hasRenderPass=function(){return A},this.end=function(P){P.toneMapping=v,b=!0;let S=performance.now(),T=(S-L)/1e3;L=S;let G=c,B=l;for(let q=0;q<R.length;q++){let U=R[q];U.enabled!==!1&&(U.render(P,B,G,T),U.needsSwap!==!1&&(G=B,B=B===l?u:l))}if(y!==P.outputColorSpace||E!==P.toneMapping){y=P.outputColorSpace,E=P.toneMapping,m.defines={},yt.getTransfer(y)===Ot&&(m.defines.SRGB_TRANSFER="");let q=oM[E];q&&(m.defines[q]=""),m.needsUpdate=!0}m.uniforms.tDiffuse.value=G.texture,P.setRenderTarget(M),P.render(g,_),M=null,b=!1},this.isCompositing=function(){return b},this.dispose=function(){c.dispose(),l!==null&&l.dispose(),u!==null&&u.dispose(),h!==null&&h.dispose(),f.dispose(),m.dispose()}}var gm=new dn,_m=new qi(1,1),vm=new Pa(1),bm=new ya,xm=new gc,ym=new Ra,$p=[],Yp=[],Jp=new Float32Array(16),Zp=new Float32Array(9),Qp=new Float32Array(4);function Vs(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=$p[r];if(s===void 0&&(s=new Float32Array(r),$p[r]=s),e!==0){n.toArray(s,0);for(let c=1,l=0;c!==e;++c)l+=t,i[c].toArray(s,l)}return s}function pn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function mn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Sl(i,e){let t=Yp[e];t===void 0&&(t=new Int32Array(e),Yp[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function lM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function uM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pn(t,e))return;i.uniform2fv(this.addr,e),mn(t,e)}}function hM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(pn(t,e))return;i.uniform3fv(this.addr,e),mn(t,e)}}function dM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pn(t,e))return;i.uniform4fv(this.addr,e),mn(t,e)}}function fM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(pn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),mn(t,e)}else{if(pn(t,n))return;Qp.set(n),i.uniformMatrix2fv(this.addr,!1,Qp),mn(t,n)}}function pM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(pn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),mn(t,e)}else{if(pn(t,n))return;Zp.set(n),i.uniformMatrix3fv(this.addr,!1,Zp),mn(t,n)}}function mM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(pn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),mn(t,e)}else{if(pn(t,n))return;Jp.set(n),i.uniformMatrix4fv(this.addr,!1,Jp),mn(t,n)}}function gM(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function _M(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pn(t,e))return;i.uniform2iv(this.addr,e),mn(t,e)}}function vM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(pn(t,e))return;i.uniform3iv(this.addr,e),mn(t,e)}}function bM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pn(t,e))return;i.uniform4iv(this.addr,e),mn(t,e)}}function xM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function yM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pn(t,e))return;i.uniform2uiv(this.addr,e),mn(t,e)}}function SM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(pn(t,e))return;i.uniform3uiv(this.addr,e),mn(t,e)}}function MM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pn(t,e))return;i.uniform4uiv(this.addr,e),mn(t,e)}}function Ml(i){return i.version===0&&(i.compareFunction=sh,i.needsUpdate=!0),i}function wM(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?s=Ml(_m):s=gm,t.setTexture2D(e||s,r)}function EM(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||xm,r)}function TM(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_CUBE_SHADOW?s=Ml(vm):s=ym,t.setTextureCube(e||s,r)}function AM(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||bm,r)}function RM(i){switch(i){case 5126:return lM;case 35664:return uM;case 35665:return hM;case 35666:return dM;case 35674:return fM;case 35675:return pM;case 35676:return mM;case 5124:case 35670:return gM;case 35667:case 35671:return _M;case 35668:case 35672:return vM;case 35669:case 35673:return bM;case 5125:return xM;case 36294:return yM;case 36295:return SM;case 36296:return MM;case 35678:case 36198:case 36298:case 36306:case 35682:return wM;case 35679:case 36299:case 36307:return EM;case 35680:case 36300:case 36308:case 36293:return TM;case 36289:case 36303:case 36311:case 36292:return AM}}function CM(i,e){i.uniform1fv(this.addr,e)}function PM(i,e){let t=Vs(e,this.size,2);i.uniform2fv(this.addr,t)}function IM(i,e){let t=Vs(e,this.size,3);i.uniform3fv(this.addr,t)}function LM(i,e){let t=Vs(e,this.size,4);i.uniform4fv(this.addr,t)}function DM(i,e){let t=Vs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function FM(i,e){let t=Vs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function NM(i,e){let t=Vs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function UM(i,e){i.uniform1iv(this.addr,e)}function OM(i,e){i.uniform2iv(this.addr,e)}function kM(i,e){i.uniform3iv(this.addr,e)}function BM(i,e){i.uniform4iv(this.addr,e)}function zM(i,e){i.uniform1uiv(this.addr,e)}function GM(i,e){i.uniform2uiv(this.addr,e)}function HM(i,e){i.uniform3uiv(this.addr,e)}function VM(i,e){i.uniform4uiv(this.addr,e)}function WM(i,e,t){let n=this.cache,r=e.length,s=Sl(t,r);pn(n,s)||(i.uniform1iv(this.addr,s),mn(n,s));let c;this.type===i.SAMPLER_2D_SHADOW?c=Ml(_m):c=gm;for(let l=0;l!==r;++l)t.setTexture2D(e[l]||c,s[l])}function qM(i,e,t){let n=this.cache,r=e.length,s=Sl(t,r);pn(n,s)||(i.uniform1iv(this.addr,s),mn(n,s));for(let c=0;c!==r;++c)t.setTexture3D(e[c]||xm,s[c])}function XM(i,e,t){let n=this.cache,r=e.length,s=Sl(t,r);pn(n,s)||(i.uniform1iv(this.addr,s),mn(n,s));let c;this.type===i.SAMPLER_CUBE_SHADOW?c=Ml(vm):c=ym;for(let l=0;l!==r;++l)t.setTextureCube(e[l]||c,s[l])}function jM(i,e,t){let n=this.cache,r=e.length,s=Sl(t,r);pn(n,s)||(i.uniform1iv(this.addr,s),mn(n,s));for(let c=0;c!==r;++c)t.setTexture2DArray(e[c]||bm,s[c])}function KM(i){switch(i){case 5126:return CM;case 35664:return PM;case 35665:return IM;case 35666:return LM;case 35674:return DM;case 35675:return FM;case 35676:return NM;case 5124:case 35670:return UM;case 35667:case 35671:return OM;case 35668:case 35672:return kM;case 35669:case 35673:return BM;case 5125:return zM;case 36294:return GM;case 36295:return HM;case 36296:return VM;case 35678:case 36198:case 36298:case 36306:case 35682:return WM;case 35679:case 36299:case 36307:return qM;case 35680:case 36300:case 36308:case 36293:return XM;case 36289:case 36303:case 36311:case 36292:return jM}}var vh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=RM(t.type)}},bh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=KM(t.type)}},xh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,c=r.length;s!==c;++s){let l=r[s];l.setValue(e,t[l.id],n)}}},mh=/(\w+)(\])?(\[|\.)?/g;function em(i,e){i.seq.push(e),i.map[e.id]=e}function $M(i,e,t){let n=i.name,r=n.length;for(mh.lastIndex=0;;){let s=mh.exec(n),c=mh.lastIndex,l=s[1],u=s[2]==="]",h=s[3];if(u&&(l=l|0),h===void 0||h==="["&&c+2===r){em(t,h===void 0?new vh(l,i,e):new bh(l,i,e));break}else{let m=t.map[l];m===void 0&&(m=new xh(l),em(t,m)),t=m}}}var zs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let c=0;c<n;++c){let l=e.getActiveUniform(t,c),u=e.getUniformLocation(t,l.name);$M(l,u,this)}let r=[],s=[];for(let c of this.seq)c.type===e.SAMPLER_2D_SHADOW||c.type===e.SAMPLER_CUBE_SHADOW||c.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(c):s.push(c);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,c=t.length;s!==c;++s){let l=t[s],u=n[l.id];u.needsUpdate!==!1&&l.setValue(e,u.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let c=e[r];c.id in t&&n.push(c)}return n}};function tm(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var YM=37297,JM=0;function ZM(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let c=r;c<s;c++){let l=c+1;n.push(`${l===e?">":" "} ${l}: ${t[c]}`)}return n.join(`
`)}var nm=new ft;function QM(i){yt._getMatrix(nm,yt.workingColorSpace,i);let e=`mat3( ${nm.elements.map(t=>t.toFixed(4))} )`;switch(yt.getTransfer(i)){case ba:return[e,"LinearTransferOETF"];case Ot:return[e,"sRGBTransferOETF"];default:return Qe("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function im(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let c=/ERROR: 0:(\d+)/.exec(s);if(c){let l=parseInt(c[1]);return t.toUpperCase()+`

`+s+`

`+ZM(i.getShaderSource(e),l)}else return s}function ew(i,e){let t=QM(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var tw={[Vu]:"Linear",[Wu]:"Reinhard",[qu]:"Cineon",[Wa]:"ACESFilmic",[ju]:"AgX",[Ku]:"Neutral",[Xu]:"Custom"};function nw(i,e){let t=tw[e];return t===void 0?(Qe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var vl=new ee;function iw(){yt.getLuminanceCoefficients(vl);let i=vl.x.toFixed(4),e=vl.y.toFixed(4),t=vl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function rw(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ro).join(`
`)}function sw(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function aw(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),c=s.name,l=1;s.type===i.FLOAT_MAT2&&(l=2),s.type===i.FLOAT_MAT3&&(l=3),s.type===i.FLOAT_MAT4&&(l=4),t[c]={type:s.type,location:i.getAttribLocation(e,c),locationSize:l}}return t}function ro(i){return i!==""}function rm(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function sm(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var ow=/^[ \t]*#include +<([\w\d./]+)>/gm;function yh(i){return i.replace(ow,cw)}function cw(i,e){let t=xt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return yh(t)}var lw=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function am(i){return i.replace(lw,uw)}function uw(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function om(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var hw={[zr]:"SHADOWMAP_TYPE_PCF",[Fs]:"SHADOWMAP_TYPE_VSM"};function dw(i){return hw[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var fw={[dr]:"ENVMAP_MODE_REFRACTION"};function pw(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":fw[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var mw={[Ic]:"ENVMAP_BLENDING_MULTIPLY",[Ep]:"ENVMAP_BLENDING_MIX",[Tp]:"ENVMAP_BLENDING_ADD"};function gw(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":mw[i.combine]||"ENVMAP_BLENDING_NONE"}function _w(i,e,t,n){let r=i.getContext(),s=t.defines,c=t.vertexShader,l=t.fragmentShader,u=dw(t),h=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=pw(t),m=gw(t),g=rw(t),_=sw(s),y=r.createProgram(),E,b,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(E=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(ro).join(`
`),E.length>0&&(E+=`
`),b=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(ro).join(`
`),b.length>0&&(b+=`
`)):(E=[om(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+u:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ro).join(`
`),b=[om(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",t.envMap?"#define "+m:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+u:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ei?"#define TONE_MAPPING":"",t.toneMapping!==Ei?xt.tonemapping_pars_fragment:"",t.toneMapping!==Ei?nw("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",xt.colorspace_pars_fragment,ew("linearToOutputTexel",t.outputColorSpace),iw(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ro).join(`
`)),c=yh(c),c=rm(c,t),c=sm(c,t),l=yh(l),l=rm(l,t),l=sm(l,t),c=am(c),l=am(l),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,E=[g,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+E,b=["#define varying in",t.glslVersion===oh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===oh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+b);let M=v+E+c,R=v+b+l,A=tm(r,r.VERTEX_SHADER,M),L=tm(r,r.FRAGMENT_SHADER,R);r.attachShader(y,A),r.attachShader(y,L),t.index0AttributeName!==void 0?r.bindAttribLocation(y,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(y,0,"position"),r.linkProgram(y);function P(B){if(i.debug.checkShaderErrors){let q=r.getProgramInfoLog(y)||"",U=r.getShaderInfoLog(A)||"",z=r.getShaderInfoLog(L)||"",V=q.trim(),H=U.trim(),K=z.trim(),X=!0,ie=!0;if(r.getProgramParameter(y,r.LINK_STATUS)===!1)if(X=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,y,A,L);else{let ne=im(r,A,"vertex"),ue=im(r,L,"fragment");ut("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(y,r.VALIDATE_STATUS)+`

Material Name: `+B.name+`
Material Type: `+B.type+`

Program Info Log: `+V+`
`+ne+`
`+ue)}else V!==""?Qe("WebGLProgram: Program Info Log:",V):(H===""||K==="")&&(ie=!1);ie&&(B.diagnostics={runnable:X,programLog:V,vertexShader:{log:H,prefix:E},fragmentShader:{log:K,prefix:b}})}r.deleteShader(A),r.deleteShader(L),S=new zs(r,y),T=aw(r,y)}let S;this.getUniforms=function(){return S===void 0&&P(this),S};let T;this.getAttributes=function(){return T===void 0&&P(this),T};let G=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return G===!1&&(G=r.getProgramParameter(y,YM)),G},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=JM++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=A,this.fragmentShader=L,this}var vw=0,Sh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Mh(e),t.set(e,n)),n}},Mh=class{constructor(e){this.id=vw++,this.code=e,this.usedTimes=0}};function bw(i){return i===fr||i===Za||i===Qa}function xw(i,e,t,n,r,s){let c=new ys,l=new Sh,u=new Set,h=[],f=new Map,m=n.logarithmicDepthBuffer,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(S){return u.add(S),S===0?"uv":`uv${S}`}function y(S,T,G,B,q,U){let z=B.fog,V=q.geometry,H=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?B.environment:null,K=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap,X=e.get(S.envMap||H,K),ie=g[S.type],ne=n.precision;S.precision!==null&&(ne=n.getMaxPrecision(S.precision),ne!==S.precision&&Qe("WebGLProgram.getParameters:",S.precision,"not supported, using",ne,"instead."));let ue=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,we=ue!==void 0?ue.length:0,Le=0;V.morphAttributes.position!==void 0&&(Le=1),V.morphAttributes.normal!==void 0&&(Le=2),V.morphAttributes.color!==void 0&&(Le=3);let Ye,he,Ee,Ge;if(ie){let Fe=Pi[ie];Ye=Fe.vertexShader,he=Fe.fragmentShader}else{Ye=S.vertexShader,he=S.fragmentShader;let Fe=l.getVertexShaderStage(S),pt=l.getFragmentShaderStage(S);l.update(S,Fe,pt),Ee=Fe.id,Ge=pt.id}let He=i.getRenderTarget(),Ce=i.state.buffers.depth.getReversed(),de=q.isInstancedMesh===!0,oe=q.isBatchedMesh===!0,j=!!S.map,ce=!!S.matcap,pe=!!X,Ie=pe&&X.isPMREMTexture===!0,Oe=!!S.aoMap,qe=!!S.lightMap,ct=!!S.bumpMap&&S.wireframe===!1,mt=!!S.normalMap,Et=!!S.displacementMap,lt=!!S.emissiveMap,Bt=!!S.metalnessMap,zt=!!S.roughnessMap,Yt=S.anisotropy>0,J=S.clearcoat>0,tn=S.diffuseRoughness>0,Gt=S.dispersion>0,kt=S.retroreflectivity>0,Pe=S.iridescence>0,Pt=S.sheen>0,nt=S.transmission>0,dt=Yt&&!!S.anisotropyMap,O=J&&!!S.clearcoatMap,F=J&&!!S.clearcoatNormalMap,ae=J&&!!S.clearcoatRoughnessMap,Te=tn&&!!S.diffuseRoughnessMap,xe=Pe&&!!S.iridescenceMap,De=Pe&&!!S.iridescenceThicknessMap,ke=Pt&&!!S.sheenColorMap,ge=Pt&&!!S.sheenRoughnessMap,_e=!!S.specularMap,Ne=!!S.specularColorMap,je=!!S.specularIntensityMap,W=nt&&!!S.transmissionMap,me=nt&&!!S.thicknessMap,ye=!!S.gradientMap,Q=!!S.alphaMap,te=S.alphaTest>0,Ue=!!S.alphaHash,rt=!!S.extensions,Se=Ei;S.toneMapped&&(He===null||He.isXRRenderTarget===!0)&&(Se=i.toneMapping);let at=Ie?X.isCompressedCubeTexture?X.image[0].mipmaps:X.mipmaps:null,Ze={shaderID:ie,shaderType:S.type,shaderName:S.name,vertexShader:Ye,fragmentShader:he,defines:S.defines,customVertexShaderID:Ee,customFragmentShaderID:Ge,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:ne,batching:oe,batchingColor:oe&&q._colorsTexture!==null,instancing:de,instancingColor:de&&q.instanceColor!==null,instancingMorph:de&&q.morphTexture!==null,outputColorSpace:He===null?i.outputColorSpace:He.isXRRenderTarget===!0?He.texture.colorSpace:yt.workingColorSpace,alphaToCoverage:!!S.alphaToCoverage,map:j,matcap:ce,envMap:pe,envMapMode:pe&&X.mapping,envMapPMREM:Ie,envMapMaxLod:Ie?at.length-1:null,envMapSize:Ie?at[0].width:null,aoMap:Oe,lightMap:qe,bumpMap:ct,normalMap:mt,displacementMap:Et,emissiveMap:lt,normalMapObjectSpace:mt&&S.normalMapType===Pp,normalMapTangentSpace:mt&&S.normalMapType===to,packedNormalMap:mt&&S.normalMapType===to&&bw(S.normalMap.format),metalnessMap:Bt,roughnessMap:zt,anisotropy:Yt,anisotropyMap:dt,clearcoat:J,clearcoatMap:O,clearcoatNormalMap:F,clearcoatRoughnessMap:ae,diffuseRoughness:tn,diffuseRoughnessMap:Te,dispersion:Gt,retroreflection:kt,iridescence:Pe,iridescenceMap:xe,iridescenceThicknessMap:De,sheen:Pt,sheenColorMap:ke,sheenRoughnessMap:ge,specularMap:_e,specularColorMap:Ne,specularIntensityMap:je,transmission:nt,transmissionMap:W,thicknessMap:me,gradientMap:ye,opaque:S.transparent===!1&&S.blending===Ns&&S.alphaToCoverage===!1,alphaMap:Q,alphaTest:te,alphaHash:Ue,combine:S.combine,mapUv:j&&_(S.map.channel),aoMapUv:Oe&&_(S.aoMap.channel),lightMapUv:qe&&_(S.lightMap.channel),bumpMapUv:ct&&_(S.bumpMap.channel),normalMapUv:mt&&_(S.normalMap.channel),displacementMapUv:Et&&_(S.displacementMap.channel),emissiveMapUv:lt&&_(S.emissiveMap.channel),metalnessMapUv:Bt&&_(S.metalnessMap.channel),roughnessMapUv:zt&&_(S.roughnessMap.channel),anisotropyMapUv:dt&&_(S.anisotropyMap.channel),clearcoatMapUv:O&&_(S.clearcoatMap.channel),clearcoatNormalMapUv:F&&_(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ae&&_(S.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Te&&_(S.diffuseRoughnessMap.channel),iridescenceMapUv:xe&&_(S.iridescenceMap.channel),iridescenceThicknessMapUv:De&&_(S.iridescenceThicknessMap.channel),sheenColorMapUv:ke&&_(S.sheenColorMap.channel),sheenRoughnessMapUv:ge&&_(S.sheenRoughnessMap.channel),specularMapUv:_e&&_(S.specularMap.channel),specularColorMapUv:Ne&&_(S.specularColorMap.channel),specularIntensityMapUv:je&&_(S.specularIntensityMap.channel),transmissionMapUv:W&&_(S.transmissionMap.channel),thicknessMapUv:me&&_(S.thicknessMap.channel),alphaMapUv:Q&&_(S.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(mt||Yt),vertexNormals:!!V.attributes.normal,vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:q.isPoints===!0&&!!V.attributes.uv&&(j||Q),fog:!!z,useFog:S.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:S.wireframe===!1&&(S.flatShading===!0||V.attributes.normal===void 0&&mt===!1&&(S.isMeshLambertMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isMeshPhysicalMaterial)),sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:Ce,skinning:q.isSkinnedMesh===!0,hasPositionAttribute:V.attributes.position!==void 0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:we,morphTextureStride:Le,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbeGrids:U.filter(Fe=>Fe.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&G.length>0,shadowMapType:i.shadowMap.type,toneMapping:Se,decodeVideoTexture:j&&S.map.isVideoTexture===!0&&yt.getTransfer(S.map.colorSpace)===Ot,decodeVideoTextureEmissive:lt&&S.emissiveMap.isVideoTexture===!0&&yt.getTransfer(S.emissiveMap.colorSpace)===Ot,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Un,flipSided:S.side===Sn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:rt&&S.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(rt&&S.extensions.multiDraw===!0||oe)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Ze.vertexUv1s=u.has(1),Ze.vertexUv2s=u.has(2),Ze.vertexUv3s=u.has(3),u.clear(),Ze}function E(S){let T=[];if(S.shaderID?T.push(S.shaderID):(T.push(S.customVertexShaderID),T.push(S.customFragmentShaderID)),S.defines!==void 0)for(let G in S.defines)T.push(G),T.push(S.defines[G]);return S.isRawShaderMaterial===!1&&(b(T,S),v(T,S)),T.push(S.customProgramCacheKey),T.join()}function b(S,T){S.push(T.precision),S.push(T.outputColorSpace),S.push(T.envMapMode),S.push(T.envMapPMREM),S.push(T.envMapMaxLod),S.push(T.envMapSize),S.push(T.mapUv),S.push(T.alphaMapUv),S.push(T.lightMapUv),S.push(T.aoMapUv),S.push(T.bumpMapUv),S.push(T.normalMapUv),S.push(T.displacementMapUv),S.push(T.emissiveMapUv),S.push(T.metalnessMapUv),S.push(T.roughnessMapUv),S.push(T.anisotropyMapUv),S.push(T.clearcoatMapUv),S.push(T.clearcoatNormalMapUv),S.push(T.clearcoatRoughnessMapUv),S.push(T.diffuseRoughnessMapUv),S.push(T.iridescenceMapUv),S.push(T.iridescenceThicknessMapUv),S.push(T.sheenColorMapUv),S.push(T.sheenRoughnessMapUv),S.push(T.specularMapUv),S.push(T.specularColorMapUv),S.push(T.specularIntensityMapUv),S.push(T.transmissionMapUv),S.push(T.thicknessMapUv),S.push(T.combine),S.push(T.fogExp2),S.push(T.sizeAttenuation),S.push(T.morphTargetsCount),S.push(T.numSunLights),S.push(T.numDirLights),S.push(T.numPointLights),S.push(T.numSpotLights),S.push(T.numSpotLightMaps),S.push(T.numHemiLights),S.push(T.numRectAreaLights),S.push(T.numSunLightShadows),S.push(T.numDirLightShadows),S.push(T.numPointLightShadows),S.push(T.numSpotLightShadows),S.push(T.numSpotLightShadowsWithMaps),S.push(T.numLightProbeGrids),S.push(T.shadowMapType),S.push(T.toneMapping),S.push(T.numClippingPlanes),S.push(T.numClipIntersection),S.push(T.depthPacking)}function v(S,T){c.disableAll(),T.instancing&&c.enable(0),T.instancingColor&&c.enable(1),T.instancingMorph&&c.enable(2),T.matcap&&c.enable(3),T.envMap&&c.enable(4),T.normalMapObjectSpace&&c.enable(5),T.normalMapTangentSpace&&c.enable(6),T.clearcoat&&c.enable(7),T.iridescence&&c.enable(8),T.alphaTest&&c.enable(9),T.vertexColors&&c.enable(10),T.vertexAlphas&&c.enable(11),T.vertexUv1s&&c.enable(12),T.vertexUv2s&&c.enable(13),T.vertexUv3s&&c.enable(14),T.vertexTangents&&c.enable(15),T.anisotropy&&c.enable(16),T.alphaHash&&c.enable(17),T.batching&&c.enable(18),T.dispersion&&c.enable(19),T.retroreflection&&c.enable(24),T.diffuseRoughness&&c.enable(25),T.batchingColor&&c.enable(20),T.gradientMap&&c.enable(21),T.packedNormalMap&&c.enable(22),T.vertexNormals&&c.enable(23),S.push(c.mask),c.disableAll(),T.fog&&c.enable(0),T.useFog&&c.enable(1),T.flatShading&&c.enable(2),T.logarithmicDepthBuffer&&c.enable(3),T.reversedDepthBuffer&&c.enable(4),T.skinning&&c.enable(5),T.morphTargets&&c.enable(6),T.morphNormals&&c.enable(7),T.morphColors&&c.enable(8),T.premultipliedAlpha&&c.enable(9),T.shadowMapEnabled&&c.enable(10),T.doubleSided&&c.enable(11),T.flipSided&&c.enable(12),T.useDepthPacking&&c.enable(13),T.dithering&&c.enable(14),T.transmission&&c.enable(15),T.sheen&&c.enable(16),T.opaque&&c.enable(17),T.pointsUvs&&c.enable(18),T.decodeVideoTexture&&c.enable(19),T.decodeVideoTextureEmissive&&c.enable(20),T.alphaToCoverage&&c.enable(21),T.numLightProbeGrids>0&&c.enable(22),T.hasPositionAttribute&&c.enable(23),S.push(c.mask)}function M(S){let T=g[S.type],G;if(T){let B=Pi[T];G=Hp.clone(B.uniforms)}else G=S.uniforms;return G}function R(S,T){let G=f.get(T);return G!==void 0?++G.usedTimes:(G=new _w(i,T,S,r),h.push(G),f.set(T,G)),G}function A(S){if(--S.usedTimes===0){let T=h.indexOf(S);h[T]=h[h.length-1],h.pop(),f.delete(S.cacheKey),S.destroy()}}function L(S){l.remove(S)}function P(){l.dispose()}return{getParameters:y,getProgramCacheKey:E,getUniforms:M,acquireProgram:R,releaseProgram:A,releaseShaderCache:L,programs:h,dispose:P}}function yw(){let i=new WeakMap;function e(c){return i.has(c)}function t(c){let l=i.get(c);return l===void 0&&(l={},i.set(c,l)),l}function n(c){i.delete(c)}function r(c,l,u){i.get(c)[l]=u}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function Sw(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function cm(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function lm(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function c(g){let _=0;return g.isInstancedMesh&&(_+=2),g.isSkinnedMesh&&(_+=1),_}function l(g,_,y,E,b,v){let M=i[e];return M===void 0?(M={id:g.id,object:g,geometry:_,material:y,materialVariant:c(g),groupOrder:E,renderOrder:g.renderOrder,z:b,group:v},i[e]=M):(M.id=g.id,M.object=g,M.geometry=_,M.material=y,M.materialVariant=c(g),M.groupOrder=E,M.renderOrder=g.renderOrder,M.z=b,M.group=v),e++,M}function u(g,_,y,E,b,v,M){M.reversedDepth===!0&&(b=-b);let R=l(g,_,y,E,b,v);y.transmission>0?n.push(R):y.transparent===!0?r.push(R):t.push(R)}function h(g,_,y,E,b,v){let M=l(g,_,y,E,b,v);y.transmission>0?n.unshift(M):y.transparent===!0?r.unshift(M):t.unshift(M)}function f(g,_){t.length>1&&t.sort(g||Sw),n.length>1&&n.sort(_||cm),r.length>1&&r.sort(_||cm)}function m(){for(let g=e,_=i.length;g<_;g++){let y=i[g];if(y.id===null)break;y.id=null,y.object=null,y.geometry=null,y.material=null,y.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:u,unshift:h,finish:m,sort:f}}function Mw(){let i=new WeakMap;function e(n,r){let s=i.get(n),c;return s===void 0?(c=new lm,i.set(n,[c])):r>=s.length?(c=new lm,s.push(c)):c=s[r],c}function t(){i=new WeakMap}return{get:e,dispose:t}}function ww(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new ee,color:new Je};break;case"SpotLight":t={position:new ee,direction:new ee,color:new Je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new ee,color:new Je,distance:0,decay:0};break;case"HemisphereLight":t={direction:new ee,skyColor:new Je,groundColor:new Je};break;case"RectAreaLight":t={color:new Je,position:new ee,halfWidth:new ee,halfHeight:new ee};break}return i[e.id]=t,t}}}function Ew(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Tw=0;function Aw(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Rw(i){let e=new ww,t=Ew(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},r=new ee,s=new ht,c=new ht;function l(h){let f=0,m=0,g=0,_=0,y=0,E=0,b=0,v=0,M=0,R=0,A=0,L=0,P=0,S=0,T=0,G=0;h.sort(Aw);for(let q=0,U=h.length;q<U;q++){let z=h[q],V=z.color,H=z.intensity,K=z.distance,X=null;if(z.shadow&&z.shadow.map&&(z.shadow.map.texture.format===fr?X=z.shadow.map.texture:X=z.shadow.map.depthTexture||z.shadow.map.texture),z.isAmbientLight)f+=V.r*H,m+=V.g*H,g+=V.b*H;else if(z.isSunLight){let ie=e.get(z);if(ie.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){let ne=z.shadow,ue=t.get(z);ue.shadowIntensity=ne.intensity,ue.shadowBias=ne.bias,ue.shadowNormalBias=ne.normalBias,ue.shadowRadius=ne.radius,ue.shadowMapSize.copy(ne.mapSize).multiply(ne.getFrameExtents()),n.sunShadow[y]=ue,n.sunShadowMap[y]=X;let we=ne.getViewportCount();for(let Le=0;Le<we;Le++)n.sunShadowMatrix[E+Le]=ne.getMatrix(Le),n.sunShadowCascade[E+Le]=ne._cascadeData[Le];E+=we,y++}n.sun[_]=ie,_++}else if(z.isDirectionalLight){let ie=e.get(z);if(ie.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){let ne=z.shadow,ue=t.get(z);ue.shadowIntensity=ne.intensity,ue.shadowBias=ne.bias,ue.shadowNormalBias=ne.normalBias,ue.shadowRadius=ne.radius,ue.shadowMapSize=ne.mapSize,n.directionalShadow[b]=ue,n.directionalShadowMap[b]=X,n.directionalShadowMatrix[b]=z.shadow.matrix,L++}n.directional[b]=ie,b++}else if(z.isSpotLight){let ie=e.get(z);ie.position.setFromMatrixPosition(z.matrixWorld),ie.color.copy(V).multiplyScalar(H),ie.distance=K,ie.coneCos=Math.cos(z.angle),ie.penumbraCos=Math.cos(z.angle*(1-z.penumbra)),ie.decay=z.decay,n.spot[M]=ie;let ne=z.shadow;if(z.map&&(n.spotLightMap[T]=z.map,T++,ne.updateMatrices(z),z.castShadow&&G++),n.spotLightMatrix[M]=ne.matrix,z.castShadow){let ue=t.get(z);ue.shadowIntensity=ne.intensity,ue.shadowBias=ne.bias,ue.shadowNormalBias=ne.normalBias,ue.shadowRadius=ne.radius,ue.shadowMapSize=ne.mapSize,n.spotShadow[M]=ue,n.spotShadowMap[M]=X,S++}M++}else if(z.isRectAreaLight){let ie=e.get(z);ie.color.copy(V).multiplyScalar(H),ie.halfWidth.set(z.width*.5,0,0),ie.halfHeight.set(0,z.height*.5,0),n.rectArea[R]=ie,R++}else if(z.isPointLight){let ie=e.get(z);if(ie.color.copy(z.color).multiplyScalar(z.intensity),ie.distance=z.distance,ie.decay=z.decay,z.castShadow){let ne=z.shadow,ue=t.get(z);ue.shadowIntensity=ne.intensity,ue.shadowBias=ne.bias,ue.shadowNormalBias=ne.normalBias,ue.shadowRadius=ne.radius,ue.shadowMapSize=ne.mapSize,ue.shadowCameraNear=ne.camera.near,ue.shadowCameraFar=ne.camera.far,n.pointShadow[v]=ue,n.pointShadowMap[v]=X,n.pointShadowMatrix[v]=z.shadow.matrix,P++}n.point[v]=ie,v++}else if(z.isHemisphereLight){let ie=e.get(z);ie.skyColor.copy(z.color).multiplyScalar(H),ie.groundColor.copy(z.groundColor).multiplyScalar(H),n.hemi[A]=ie,A++}}R>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=We.LTC_FLOAT_1,n.rectAreaLTC2=We.LTC_FLOAT_2):(n.rectAreaLTC1=We.LTC_HALF_1,n.rectAreaLTC2=We.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=m,n.ambient[2]=g;let B=n.hash;(B.sunLength!==_||B.directionalLength!==b||B.pointLength!==v||B.spotLength!==M||B.rectAreaLength!==R||B.hemiLength!==A||B.numSunShadows!==y||B.numDirectionalShadows!==L||B.numPointShadows!==P||B.numSpotShadows!==S||B.numSpotMaps!==T)&&(n.sun.length=_,n.directional.length=b,n.spot.length=M,n.rectArea.length=R,n.point.length=v,n.hemi.length=A,n.sunShadow.length=y,n.sunShadowMap.length=y,n.sunShadowMatrix.length=E,n.sunShadowCascade.length=E,n.directionalShadow.length=L,n.directionalShadowMap.length=L,n.directionalShadowMatrix.length=L,n.pointShadow.length=P,n.pointShadowMap.length=P,n.pointShadowMatrix.length=P,n.spotShadow.length=S,n.spotShadowMap.length=S,n.spotLightMatrix.length=S+T-G,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=G,B.sunLength=_,B.directionalLength=b,B.pointLength=v,B.spotLength=M,B.rectAreaLength=R,B.hemiLength=A,B.numSunShadows=y,B.numDirectionalShadows=L,B.numPointShadows=P,B.numSpotShadows=S,B.numSpotMaps=T,n.version=Tw++)}function u(h,f){let m=0,g=0,_=0,y=0,E=0,b=0,v=f.matrixWorldInverse;for(let M=0,R=h.length;M<R;M++){let A=h[M];if(A.isSunLight){let L=n.sun[m];L.direction.setFromMatrixPosition(A.matrixWorld),L.direction.transformDirection(v),m++}else if(A.isDirectionalLight){let L=n.directional[g];L.direction.setFromMatrixPosition(A.matrixWorld),r.setFromMatrixPosition(A.target.matrixWorld),L.direction.sub(r),L.direction.transformDirection(v),g++}else if(A.isSpotLight){let L=n.spot[y];L.position.setFromMatrixPosition(A.matrixWorld),L.position.applyMatrix4(v),L.direction.setFromMatrixPosition(A.matrixWorld),r.setFromMatrixPosition(A.target.matrixWorld),L.direction.sub(r),L.direction.transformDirection(v),y++}else if(A.isRectAreaLight){let L=n.rectArea[E];L.position.setFromMatrixPosition(A.matrixWorld),L.position.applyMatrix4(v),c.identity(),s.copy(A.matrixWorld),s.premultiply(v),c.extractRotation(s),L.halfWidth.set(A.width*.5,0,0),L.halfHeight.set(0,A.height*.5,0),L.halfWidth.applyMatrix4(c),L.halfHeight.applyMatrix4(c),E++}else if(A.isPointLight){let L=n.point[_];L.position.setFromMatrixPosition(A.matrixWorld),L.position.applyMatrix4(v),_++}else if(A.isHemisphereLight){let L=n.hemi[b];L.direction.setFromMatrixPosition(A.matrixWorld),L.direction.transformDirection(v),b++}}}return{setup:l,setupView:u,state:n}}function um(i){let e=new Rw(i),t=[],n=[],r=[];function s(m){f.camera=m,t.length=0,n.length=0,r.length=0}function c(m){m.isLightProbeGrid?r.push(m):t.push(m)}function l(m){n.push(m)}function u(){e.setup(t),r.sort((m,g)=>m.priority-g.priority||m.id-g.id)}function h(m){e.setupView(t,m)}let f={lightsArray:t,shadowsArray:n,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:f,setupLights:u,setupLightsView:h,pushLight:c,pushShadow:l}}function Cw(i){let e=new WeakMap;function t(r,s=0){let c=e.get(r),l;return c===void 0?(l=new um(i),e.set(r,[l])):s>=c.length?(l=new um(i),c.push(l)):l=c[s],l}function n(){e=new WeakMap}return{get:t,dispose:n}}var Pw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Iw=`uniform sampler2D shadow_pass;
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
}`,Lw=[new ee(1,0,0),new ee(-1,0,0),new ee(0,1,0),new ee(0,-1,0),new ee(0,0,1),new ee(0,0,-1)],Dw=[new ee(0,-1,0),new ee(0,-1,0),new ee(0,0,1),new ee(0,0,-1),new ee(0,-1,0),new ee(0,-1,0)],hm=new ht,io=new ee,gh=new ee;function Fw(i,e,t){let n=new ur,r=new it,s=new it,c=new Ct,l=new yc,u=new Sc,h={},f=t.maxTextureSize,m={[Nn]:Sn,[Sn]:Nn,[Un]:Un},g=new Si({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new it},radius:{value:4}},vertexShader:Pw,fragmentShader:Iw}),_=g.clone();_.defines.HORIZONTAL_PASS=1;let y=new on;y.setAttribute("position",new un(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let E=new Ft(y,g),b=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=zr;let v=this.type;this.render=function(P,S,T){if(b.enabled===!1||b.autoUpdate===!1&&b.needsUpdate===!1||P.length===0)return;this.type===ap&&(Qe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=zr);let G=i.getRenderTarget(),B=i.getActiveCubeFace(),q=i.getActiveMipmapLevel(),U=i.state;U.setBlending(Gr),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let z=v!==this.type;z&&S.traverse(function(V){V.material&&(Array.isArray(V.material)?V.material.forEach(H=>H.needsUpdate=!0):V.material.needsUpdate=!0)});for(let V=0,H=P.length;V<H;V++){let K=P[V],X=K.shadow;if(X===void 0){Qe("WebGLShadowMap:",K,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;r.copy(X.mapSize);let ie=X.getFrameExtents();r.multiply(ie),s.copy(X.mapSize),(r.x>f||r.y>f)&&(r.x>f&&(s.x=Math.floor(f/ie.x),r.x=s.x*ie.x,X.mapSize.x=s.x),r.y>f&&(s.y=Math.floor(f/ie.y),r.y=s.y*ie.y,X.mapSize.y=s.y));let ne=i.state.buffers.depth.getReversed();if(X.camera._reversedDepth=ne,X.map===null||z===!0){if(X.map!==null&&(X.map.depthTexture!==null&&(X.map.depthTexture.dispose(),X.map.depthTexture=null),X.map.dispose()),this.type===Fs){if(K.isPointLight){Qe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}X.map=new Gn(r.x,r.y,{format:fr,type:ui,minFilter:hn,magFilter:hn,generateMipmaps:!1}),X.map.texture.name=K.name+".shadowMap",X.map.depthTexture=new qi(r.x,r.y,Ln),X.map.depthTexture.name=K.name+".shadowMapDepth",X.map.depthTexture.format=bi,X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=Xt,X.map.depthTexture.magFilter=Xt}else K.isPointLight?(X.map=new so(r.x),X.map.depthTexture=new Pa(r.x,li)):(X.map=new Gn(r.x,r.y),X.map.depthTexture=new qi(r.x,r.y,li)),X.map.depthTexture.name=K.name+".shadowMap",X.map.depthTexture.format=bi,this.type===zr?(X.map.depthTexture.compareFunction=ne?rh:ih,X.map.depthTexture.minFilter=hn,X.map.depthTexture.magFilter=hn):(X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=Xt,X.map.depthTexture.magFilter=Xt);X.camera.updateProjectionMatrix()}X.map.isWebGLCubeRenderTarget!==!0&&(X.map.width!==r.x||X.map.height!==r.y)&&X.map.setSize(r.x,r.y);let ue=X.map.isWebGLCubeRenderTarget?6:X.getViewportCount();K.isPointLight!==!0&&X.updateMatrices(K,T);let we=(X.camera.layers.mask&4294967294)!==0?X.camera.layers:T.layers;for(let Le=0;Le<ue;Le++){let Ye=X.getCamera(Le);if(K.isPointLight){let he=X.camera,Ee=X.matrix,Ge=K.distance||he.far;Ge!==he.far&&(he.far=Ge,he.updateProjectionMatrix()),io.setFromMatrixPosition(K.matrixWorld),he.position.copy(io),gh.copy(he.position),gh.add(Lw[Le]),he.up.copy(Dw[Le]),he.lookAt(gh),he.updateMatrixWorld(),Ee.makeTranslation(-io.x,-io.y,-io.z),hm.multiplyMatrices(he.projectionMatrix,he.matrixWorldInverse),X._frustum.setFromProjectionMatrix(hm,he.coordinateSystem,he.reversedDepth)}if(X.map.isWebGLCubeRenderTarget)i.setRenderTarget(X.map,Le),i.clear();else{Le===0&&(i.setRenderTarget(X.map),i.clear());let he=X.getViewport(Le);c.set(s.x*he.x,s.y*he.y,s.x*he.z,s.y*he.w),U.viewport(c)}n=X.getFrustum(Le),A(S,T,Ye,K,we,this.type)}X.isPointLightShadow!==!0&&this.type===Fs&&M(X,T),X.needsUpdate=!1}v=this.type,b.needsUpdate=!1,i.setRenderTarget(G,B,q)};function M(P,S){let T=e.update(E);g.defines.VSM_SAMPLES!==P.blurSamples&&(g.defines.VSM_SAMPLES=P.blurSamples,_.defines.VSM_SAMPLES=P.blurSamples,g.needsUpdate=!0,_.needsUpdate=!0),P.mapPass===null?P.mapPass=new Gn(r.x,r.y,{format:fr,type:ui}):(P.mapPass.width!==P.map.width||P.mapPass.height!==P.map.height)&&P.mapPass.setSize(P.map.width,P.map.height),g.uniforms.shadow_pass.value=P.map.depthTexture,g.uniforms.resolution.value.set(P.map.width,P.map.height),g.uniforms.radius.value=P.radius,i.setRenderTarget(P.mapPass),i.clear(),i.renderBufferDirect(S,null,T,g,E,null),_.uniforms.shadow_pass.value=P.mapPass.texture,_.uniforms.resolution.value.set(P.map.width,P.map.height),_.uniforms.radius.value=P.radius,i.setRenderTarget(P.map),i.clear(),i.renderBufferDirect(S,null,T,_,E,null)}function R(P,S,T,G){let B=null,q=T.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(q!==void 0)B=q;else if(B=T.isPointLight===!0?u:l,i.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0||S.alphaToCoverage===!0){let U=B.uuid,z=S.uuid,V=h[U];V===void 0&&(V={},h[U]=V);let H=V[z];H===void 0&&(H=B.clone(),V[z]=H,S.addEventListener("dispose",L)),B=H}if(B.visible=S.visible,B.wireframe=S.wireframe,G===Fs?B.side=S.shadowSide!==null?S.shadowSide:S.side:B.side=S.shadowSide!==null?S.shadowSide:m[S.side],B.alphaMap=S.alphaMap,B.alphaTest=S.alphaToCoverage===!0?.5:S.alphaTest,B.map=S.map,B.clipShadows=S.clipShadows,B.clippingPlanes=S.clippingPlanes,B.clipIntersection=S.clipIntersection,B.displacementMap=S.displacementMap,B.displacementScale=S.displacementScale,B.displacementBias=S.displacementBias,B.wireframeLinewidth=S.wireframeLinewidth,B.linewidth=S.linewidth,T.isPointLight===!0&&B.isMeshDistanceMaterial===!0){let U=i.properties.get(B);U.light=T}return B}function A(P,S,T,G,B,q){if(P.visible===!1)return;if(P.layers.test(B)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&q===Fs)&&(!P.frustumCulled||P.intersectsFrustum(n))){P.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,P.matrixWorld);let V=e.update(P),H=P.material;if(Array.isArray(H)){let K=V.groups;for(let X=0,ie=K.length;X<ie;X++){let ne=K[X],ue=H[ne.materialIndex];if(ue&&ue.visible){let we=R(P,ue,G,q);P.onBeforeShadow(i,P,S,T,V,we,ne),i.renderBufferDirect(T,null,V,we,P,ne),P.onAfterShadow(i,P,S,T,V,we,ne)}}}else if(H.visible){let K=R(P,H,G,q);P.onBeforeShadow(i,P,S,T,V,K,null),i.renderBufferDirect(T,null,V,K,P,null),P.onAfterShadow(i,P,S,T,V,K,null)}}let z=P.children;for(let V=0,H=z.length;V<H;V++)A(z[V],S,T,G,B,q)}function L(P){P.target.removeEventListener("dispose",L);for(let T in h){let G=h[T],B=P.target.uuid;B in G&&(G[B].dispose(),delete G[B])}}}function Nw(i,e){function t(){let W=!1,me=new Ct,ye=null,Q=new Ct(0,0,0,0);return{setMask:function(te){ye!==te&&!W&&(i.colorMask(te,te,te,te),ye=te)},setLocked:function(te){W=te},setClear:function(te,Ue,rt,Se,at){at===!0&&(te*=Se,Ue*=Se,rt*=Se),me.set(te,Ue,rt,Se),Q.equals(me)===!1&&(i.clearColor(te,Ue,rt,Se),Q.copy(me))},reset:function(){W=!1,ye=null,Q.set(-1,0,0,0)}}}function n(){let W=!1,me=!1,ye=null,Q=null,te=null;return{setReversed:function(Ue){if(me!==Ue){let rt=e.get("EXT_clip_control");Ue?rt.clipControlEXT(rt.LOWER_LEFT_EXT,rt.ZERO_TO_ONE_EXT):rt.clipControlEXT(rt.LOWER_LEFT_EXT,rt.NEGATIVE_ONE_TO_ONE_EXT),me=Ue;let Se=te;te=null,this.setClear(Se)}},getReversed:function(){return me},setTest:function(Ue){Ue?Ce(i.DEPTH_TEST):de(i.DEPTH_TEST)},setMask:function(Ue){ye!==Ue&&!W&&(i.depthMask(Ue),ye=Ue)},setFunc:function(Ue){if(me&&(Ue=zp[Ue]),Q!==Ue){switch(Ue){case oc:i.depthFunc(i.NEVER);break;case cc:i.depthFunc(i.ALWAYS);break;case lc:i.depthFunc(i.LESS);break;case ms:i.depthFunc(i.LEQUAL);break;case uc:i.depthFunc(i.EQUAL);break;case hc:i.depthFunc(i.GEQUAL);break;case dc:i.depthFunc(i.GREATER);break;case fc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Q=Ue}},setLocked:function(Ue){W=Ue},setClear:function(Ue){te!==Ue&&(te=Ue,me&&(Ue=1-Ue),i.clearDepth(Ue))},reset:function(){W=!1,ye=null,Q=null,te=null,me=!1}}}function r(){let W=!1,me=null,ye=null,Q=null,te=null,Ue=null,rt=null,Se=null,at=null;return{setTest:function(Ze){W||(Ze?Ce(i.STENCIL_TEST):de(i.STENCIL_TEST))},setMask:function(Ze){me!==Ze&&!W&&(i.stencilMask(Ze),me=Ze)},setFunc:function(Ze,Fe,pt){(ye!==Ze||Q!==Fe||te!==pt)&&(i.stencilFunc(Ze,Fe,pt),ye=Ze,Q=Fe,te=pt)},setOp:function(Ze,Fe,pt){(Ue!==Ze||rt!==Fe||Se!==pt)&&(i.stencilOp(Ze,Fe,pt),Ue=Ze,rt=Fe,Se=pt)},setLocked:function(Ze){W=Ze},setClear:function(Ze){at!==Ze&&(i.clearStencil(Ze),at=Ze)},reset:function(){W=!1,me=null,ye=null,Q=null,te=null,Ue=null,rt=null,Se=null,at=null}}}let s=new t,c=new n,l=new r,u={},h=new WeakMap,f={},m={},g={},_=new WeakMap,y=[],E=null,b=!1,v=null,M=null,R=null,A=null,L=null,P=null,S=null,T=new Je(0,0,0),G=0,B=!1,q=null,U=null,z=null,V=null,H=null,K=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,ie=0,ne=i.getParameter(i.VERSION);ne.indexOf("WebGL")!==-1?(ie=parseFloat(/^WebGL (\d)/.exec(ne)[1]),X=ie>=1):ne.indexOf("OpenGL ES")!==-1&&(ie=parseFloat(/^OpenGL ES (\d)/.exec(ne)[1]),X=ie>=2);let ue=null,we={},Le=i.getParameter(i.SCISSOR_BOX),Ye=i.getParameter(i.VIEWPORT),he=new Ct().fromArray(Le),Ee=new Ct().fromArray(Ye);function Ge(W,me,ye,Q){let te=new Uint8Array(4),Ue=i.createTexture();i.bindTexture(W,Ue),i.texParameteri(W,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(W,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let rt=0;rt<ye;rt++)W===i.TEXTURE_3D||W===i.TEXTURE_2D_ARRAY?i.texImage3D(me,0,i.RGBA,1,1,Q,0,i.RGBA,i.UNSIGNED_BYTE,te):i.texImage2D(me+rt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,te);return Ue}let He={};He[i.TEXTURE_2D]=Ge(i.TEXTURE_2D,i.TEXTURE_2D,1),He[i.TEXTURE_CUBE_MAP]=Ge(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),He[i.TEXTURE_2D_ARRAY]=Ge(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),He[i.TEXTURE_3D]=Ge(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),c.setClear(1),l.setClear(0),Ce(i.DEPTH_TEST),c.setFunc(ms),mt(!1),Et(Ou),Ce(i.CULL_FACE),qe(Gr);function Ce(W){f[W]!==!0&&(i.enable(W),f[W]=!0)}function de(W){f[W]!==!1&&(i.disable(W),f[W]=!1)}function oe(W,me){return W===i.FRAMEBUFFER?g[i.DRAW_FRAMEBUFFER]===me&&g[i.READ_FRAMEBUFFER]===me?!1:(i.bindFramebuffer(i.FRAMEBUFFER,me),g[i.DRAW_FRAMEBUFFER]=me,g[i.READ_FRAMEBUFFER]=me,!0):g[W]===me?!1:(i.bindFramebuffer(W,me),g[W]=me,!0)}function j(W){return W===i.FRAMEBUFFER&&(W=i.DRAW_FRAMEBUFFER),g[W]||null}function ce(W,me){let ye=y,Q=!1;if(W){ye=_.get(me),ye===void 0&&(ye=[],_.set(me,ye));let te=W.textures;if(ye.length!==te.length||ye[0]!==i.COLOR_ATTACHMENT0){for(let Ue=0,rt=te.length;Ue<rt;Ue++)ye[Ue]=i.COLOR_ATTACHMENT0+Ue;ye.length=te.length,Q=!0}}else ye[0]!==i.BACK&&(ye[0]=i.BACK,Q=!0);Q&&i.drawBuffers(ye)}function pe(W){return E!==W?(i.useProgram(W),E=W,!0):!1}let Ie={[Hr]:i.FUNC_ADD,[cp]:i.FUNC_SUBTRACT,[lp]:i.FUNC_REVERSE_SUBTRACT};Ie[up]=i.MIN,Ie[hp]=i.MAX;let Oe={[dp]:i.ZERO,[fp]:i.ONE,[pp]:i.SRC_COLOR,[Gu]:i.SRC_ALPHA,[xp]:i.SRC_ALPHA_SATURATE,[vp]:i.DST_COLOR,[gp]:i.DST_ALPHA,[mp]:i.ONE_MINUS_SRC_COLOR,[Hu]:i.ONE_MINUS_SRC_ALPHA,[bp]:i.ONE_MINUS_DST_COLOR,[_p]:i.ONE_MINUS_DST_ALPHA,[yp]:i.CONSTANT_COLOR,[Sp]:i.ONE_MINUS_CONSTANT_COLOR,[Mp]:i.CONSTANT_ALPHA,[wp]:i.ONE_MINUS_CONSTANT_ALPHA};function qe(W,me,ye,Q,te,Ue,rt,Se,at,Ze){if(W===Gr){b===!0&&(de(i.BLEND),b=!1);return}if(b===!1&&(Ce(i.BLEND),b=!0),W!==op){if(W!==v||Ze!==B){if((M!==Hr||L!==Hr)&&(i.blendEquation(i.FUNC_ADD),M=Hr,L=Hr),Ze)switch(W){case Ns:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ku:i.blendFunc(i.ONE,i.ONE);break;case Bu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case zu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ut("WebGLState: Invalid blending: ",W);break}else switch(W){case Ns:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ku:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Bu:ut("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case zu:ut("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ut("WebGLState: Invalid blending: ",W);break}R=null,A=null,P=null,S=null,T.set(0,0,0),G=0,v=W,B=Ze}return}te=te||me,Ue=Ue||ye,rt=rt||Q,(me!==M||te!==L)&&(i.blendEquationSeparate(Ie[me],Ie[te]),M=me,L=te),(ye!==R||Q!==A||Ue!==P||rt!==S)&&(i.blendFuncSeparate(Oe[ye],Oe[Q],Oe[Ue],Oe[rt]),R=ye,A=Q,P=Ue,S=rt),(Se.equals(T)===!1||at!==G)&&(i.blendColor(Se.r,Se.g,Se.b,at),T.copy(Se),G=at),v=W,B=!1}function ct(W,me){W.side===Un?de(i.CULL_FACE):Ce(i.CULL_FACE);let ye=W.side===Sn;me&&(ye=!ye),mt(ye),W.blending===Ns&&W.transparent===!1?qe(Gr):qe(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),c.setFunc(W.depthFunc),c.setTest(W.depthTest),c.setMask(W.depthWrite),s.setMask(W.colorWrite);let Q=W.stencilWrite;l.setTest(Q),Q&&(l.setMask(W.stencilWriteMask),l.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),l.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),Bt(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?Ce(i.SAMPLE_ALPHA_TO_COVERAGE):de(i.SAMPLE_ALPHA_TO_COVERAGE)}function mt(W){q!==W&&(W?i.frontFace(i.CW):i.frontFace(i.CCW),q=W)}function Et(W){W!==rp?(Ce(i.CULL_FACE),W!==U&&(W===Ou?i.cullFace(i.BACK):W===sp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):de(i.CULL_FACE),U=W}function lt(W){W!==z&&(X&&i.lineWidth(W),z=W)}function Bt(W,me,ye){W?(Ce(i.POLYGON_OFFSET_FILL),(V!==me||H!==ye)&&(V=me,H=ye,c.getReversed()&&(me=-me,ye=-ye),i.polygonOffset(me,ye))):de(i.POLYGON_OFFSET_FILL)}function zt(W){W?Ce(i.SCISSOR_TEST):de(i.SCISSOR_TEST)}function Yt(W){W===void 0&&(W=i.TEXTURE0+K-1),ue!==W&&(i.activeTexture(W),ue=W)}function J(W,me,ye){ye===void 0&&(ue===null?ye=i.TEXTURE0+K-1:ye=ue);let Q=we[ye];Q===void 0&&(Q={type:void 0,texture:void 0},we[ye]=Q),(Q.type!==W||Q.texture!==me)&&(ue!==ye&&(i.activeTexture(ye),ue=ye),i.bindTexture(W,me||He[W]),Q.type=W,Q.texture=me)}function tn(){let W=we[ue];W!==void 0&&W.type!==void 0&&(i.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function Gt(){try{i.compressedTexImage2D(...arguments)}catch(W){ut("WebGLState:",W)}}function kt(){try{i.compressedTexImage3D(...arguments)}catch(W){ut("WebGLState:",W)}}function Pe(){try{i.texSubImage2D(...arguments)}catch(W){ut("WebGLState:",W)}}function Pt(){try{i.texSubImage3D(...arguments)}catch(W){ut("WebGLState:",W)}}function nt(){try{i.compressedTexSubImage2D(...arguments)}catch(W){ut("WebGLState:",W)}}function dt(){try{i.compressedTexSubImage3D(...arguments)}catch(W){ut("WebGLState:",W)}}function O(){try{i.texStorage2D(...arguments)}catch(W){ut("WebGLState:",W)}}function F(){try{i.texStorage3D(...arguments)}catch(W){ut("WebGLState:",W)}}function ae(){try{i.texImage2D(...arguments)}catch(W){ut("WebGLState:",W)}}function Te(){try{i.texImage3D(...arguments)}catch(W){ut("WebGLState:",W)}}function xe(W){return m[W]!==void 0?m[W]:i.getParameter(W)}function De(W,me){m[W]!==me&&(i.pixelStorei(W,me),m[W]=me)}function ke(W){he.equals(W)===!1&&(i.scissor(W.x,W.y,W.z,W.w),he.copy(W))}function ge(W){Ee.equals(W)===!1&&(i.viewport(W.x,W.y,W.z,W.w),Ee.copy(W))}function _e(W,me){let ye=h.get(me);ye===void 0&&(ye=new WeakMap,h.set(me,ye));let Q=ye.get(W);Q===void 0&&(Q=i.getUniformBlockIndex(me,W.name),i.uniformBlockBinding(me,Q,Q),ye.set(W,Q))}function Ne(W,me,ye){let te=h.get(me).get(W);u[te]!==ye&&(i.bindBufferBase(i.UNIFORM_BUFFER,te,ye),u[te]=ye)}function je(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),c.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),f={},m={},ue=null,we={},g={},u={},_=new WeakMap,y=[],E=null,b=!1,v=null,M=null,R=null,A=null,L=null,P=null,S=null,T=new Je(0,0,0),G=0,B=!1,q=null,U=null,z=null,V=null,H=null,he.set(0,0,i.canvas.width,i.canvas.height),Ee.set(0,0,i.canvas.width,i.canvas.height),s.reset(),c.reset(),l.reset()}return{buffers:{color:s,depth:c,stencil:l},enable:Ce,disable:de,bindFramebuffer:oe,getBoundFramebuffer:j,drawBuffers:ce,useProgram:pe,setBlending:qe,setMaterial:ct,setFlipSided:mt,setCullFace:Et,setLineWidth:lt,setPolygonOffset:Bt,setScissorTest:zt,activeTexture:Yt,bindTexture:J,unbindTexture:tn,compressedTexImage2D:Gt,compressedTexImage3D:kt,texImage2D:ae,texImage3D:Te,pixelStorei:De,getParameter:xe,updateUBOMapping:_e,uniformBlockBinding:Ne,texStorage2D:O,texStorage3D:F,texSubImage2D:Pe,texSubImage3D:Pt,compressedTexSubImage2D:nt,compressedTexSubImage3D:dt,scissor:ke,viewport:ge,reset:je}}function Uw(i,e,t,n,r,s,c){let l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,u=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new it,f=new WeakMap,m=new Set,g,_=new WeakMap,y=new Set,E=new FinalizationRegistry(O=>y.delete(O)),b=!1;try{b=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(O,F){return b?new OffscreenCanvas(O,F):vs("canvas")}function M(O,F,ae){let Te=1,xe=dt(O);if((xe.width>ae||xe.height>ae)&&(Te=ae/Math.max(xe.width,xe.height)),Te<1)if(typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&O instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&O instanceof ImageBitmap||typeof VideoFrame<"u"&&O instanceof VideoFrame){let De=Math.floor(Te*xe.width),ke=Math.floor(Te*xe.height);g===void 0&&(g=v(De,ke));let ge=F?v(De,ke):g;return ge.width=De,ge.height=ke,ge.getContext("2d").drawImage(O,0,0,De,ke),Qe("WebGLRenderer: Texture has been resized from ("+xe.width+"x"+xe.height+") to ("+De+"x"+ke+")."),ge}else return"data"in O&&Qe("WebGLRenderer: Image in DataTexture is too big ("+xe.width+"x"+xe.height+")."),O;return O}function R(O){return O.type===Ln&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:O.generateMipmaps}function A(O){i.generateMipmap(O)}function L(O){return O.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:O.isWebGL3DRenderTarget?i.TEXTURE_3D:O.isWebGLArrayRenderTarget||O.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function P(O,F,ae,Te,xe,De=!1){if(O!==null){if(i[O]!==void 0)return i[O];Qe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+O+"'")}let ke;Te&&(ke=e.get("EXT_texture_norm16"),ke||Qe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ge=F;if(F===i.RED&&(ae===i.FLOAT&&(ge=i.R32F),ae===i.HALF_FLOAT&&(ge=i.R16F),ae===i.UNSIGNED_BYTE&&(ge=i.R8),ae===i.UNSIGNED_SHORT&&ke&&(ge=ke.R16_EXT),ae===i.SHORT&&ke&&(ge=ke.R16_SNORM_EXT)),F===i.RED_INTEGER&&(ae===i.UNSIGNED_BYTE&&(ge=i.R8UI),ae===i.UNSIGNED_SHORT&&(ge=i.R16UI),ae===i.UNSIGNED_INT&&(ge=i.R32UI),ae===i.BYTE&&(ge=i.R8I),ae===i.SHORT&&(ge=i.R16I),ae===i.INT&&(ge=i.R32I)),F===i.RG&&(ae===i.FLOAT&&(ge=i.RG32F),ae===i.HALF_FLOAT&&(ge=i.RG16F),ae===i.UNSIGNED_BYTE&&(ge=i.RG8),ae===i.UNSIGNED_SHORT&&ke&&(ge=ke.RG16_EXT),ae===i.SHORT&&ke&&(ge=ke.RG16_SNORM_EXT)),F===i.RG_INTEGER&&(ae===i.UNSIGNED_BYTE&&(ge=i.RG8UI),ae===i.UNSIGNED_SHORT&&(ge=i.RG16UI),ae===i.UNSIGNED_INT&&(ge=i.RG32UI),ae===i.BYTE&&(ge=i.RG8I),ae===i.SHORT&&(ge=i.RG16I),ae===i.INT&&(ge=i.RG32I)),F===i.RGB_INTEGER&&(ae===i.UNSIGNED_BYTE&&(ge=i.RGB8UI),ae===i.UNSIGNED_SHORT&&(ge=i.RGB16UI),ae===i.UNSIGNED_INT&&(ge=i.RGB32UI),ae===i.BYTE&&(ge=i.RGB8I),ae===i.SHORT&&(ge=i.RGB16I),ae===i.INT&&(ge=i.RGB32I)),F===i.RGBA_INTEGER&&(ae===i.UNSIGNED_BYTE&&(ge=i.RGBA8UI),ae===i.UNSIGNED_SHORT&&(ge=i.RGBA16UI),ae===i.UNSIGNED_INT&&(ge=i.RGBA32UI),ae===i.BYTE&&(ge=i.RGBA8I),ae===i.SHORT&&(ge=i.RGBA16I),ae===i.INT&&(ge=i.RGBA32I)),F===i.RGB&&(ae===i.UNSIGNED_SHORT&&ke&&(ge=ke.RGB16_EXT),ae===i.SHORT&&ke&&(ge=ke.RGB16_SNORM_EXT),ae===i.UNSIGNED_INT_5_9_9_9_REV&&(ge=i.RGB9_E5),ae===i.UNSIGNED_INT_10F_11F_11F_REV&&(ge=i.R11F_G11F_B10F)),F===i.RGBA){let _e=De?ba:yt.getTransfer(xe);ae===i.FLOAT&&(ge=i.RGBA32F),ae===i.HALF_FLOAT&&(ge=i.RGBA16F),ae===i.UNSIGNED_BYTE&&(ge=_e===Ot?i.SRGB8_ALPHA8:i.RGBA8),ae===i.UNSIGNED_SHORT&&ke&&(ge=ke.RGBA16_EXT),ae===i.SHORT&&ke&&(ge=ke.RGBA16_SNORM_EXT),ae===i.UNSIGNED_SHORT_4_4_4_4&&(ge=i.RGBA4),ae===i.UNSIGNED_SHORT_5_5_5_1&&(ge=i.RGB5_A1)}return(ge===i.R16F||ge===i.R32F||ge===i.RG16F||ge===i.RG32F||ge===i.RGBA16F||ge===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ge}function S(O,F){let ae;return O?F===null||F===li||F===Vr?ae=i.DEPTH24_STENCIL8:F===Ln?ae=i.DEPTH32F_STENCIL8:F===Os&&(ae=i.DEPTH24_STENCIL8,Qe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):F===null||F===li||F===Vr?ae=i.DEPTH_COMPONENT24:F===Ln?ae=i.DEPTH_COMPONENT32F:F===Os&&(ae=i.DEPTH_COMPONENT16),ae}function T(O,F){return R(O)===!0||O.isFramebufferTexture&&O.minFilter!==Xt&&O.minFilter!==hn?Math.log2(Math.max(F.width,F.height))+1:O.mipmaps.length>0?O.mipmaps.length:O.isCompressedTexture&&Array.isArray(O.image)?F.mipmaps.length:1}function G(O){let F=new WeakRef(O);n.get(O).__ref=F,y.add(F),E.register(O,F,F)}function B(O){let F=n.get(O).__ref;F!==void 0&&(y.delete(F),E.unregister(F))}function q(O){z(O.target)}function U(O){V(O.target)}function z(O){O.removeEventListener("dispose",q),B(O),K(O),O.isVideoTexture&&f.delete(O),O.isHTMLTexture&&m.delete(O)}function V(O){O.removeEventListener("dispose",U),B(O),ie(O)}function H(){for(let O of y){let F=O.deref();F!==void 0&&(F.isRenderTarget===!0?V(F):z(F))}y.clear(),m.clear()}function K(O){let F=n.get(O);if(F.__webglInit===void 0)return;let ae=O.source,Te=_.get(ae);if(Te){let xe=Te[F.__cacheKey];xe.usedTimes--,xe.usedTimes===0&&X(O),Object.keys(Te).length===0&&_.delete(ae)}n.remove(O)}function X(O){let F=n.get(O);i.deleteTexture(F.__webglTexture);let ae=O.source,Te=_.get(ae);delete Te[F.__cacheKey],c.memory.textures--}function ie(O){let F=n.get(O);F.__depthDisposeCallback&&F.__depthDisposeCallback();let ae=O.depthTexture;if(ae&&ae.renderTarget===O&&z(ae),O.isWebGLCubeRenderTarget)for(let xe=0;xe<6;xe++){if(Array.isArray(F.__webglFramebuffer[xe]))for(let De=0;De<F.__webglFramebuffer[xe].length;De++)i.deleteFramebuffer(F.__webglFramebuffer[xe][De]);else i.deleteFramebuffer(F.__webglFramebuffer[xe]);F.__webglDepthbuffer&&i.deleteRenderbuffer(F.__webglDepthbuffer[xe])}else{if(Array.isArray(F.__webglFramebuffer))for(let xe=0;xe<F.__webglFramebuffer.length;xe++)i.deleteFramebuffer(F.__webglFramebuffer[xe]);else i.deleteFramebuffer(F.__webglFramebuffer);if(F.__webglDepthbuffer&&i.deleteRenderbuffer(F.__webglDepthbuffer),F.__webglMultisampledFramebuffer&&i.deleteFramebuffer(F.__webglMultisampledFramebuffer),F.__webglColorRenderbuffer)for(let xe=0;xe<F.__webglColorRenderbuffer.length;xe++)F.__webglColorRenderbuffer[xe]&&i.deleteRenderbuffer(F.__webglColorRenderbuffer[xe]);F.__webglDepthRenderbuffer&&i.deleteRenderbuffer(F.__webglDepthRenderbuffer)}let Te=O.textures;for(let xe=0,De=Te.length;xe<De;xe++){let ke=n.get(Te[xe]);ke.__webglTexture&&(i.deleteTexture(ke.__webglTexture),c.memory.textures--),n.remove(Te[xe])}n.remove(O)}let ne=0;function ue(){ne=0}function we(){return ne}function Le(O){ne=O}function Ye(){let O=ne;return O>=r.maxTextures&&Qe("WebGLTextures: Trying to use "+(O+1)+" texture units while this GPU supports only "+r.maxTextures),ne+=1,O}function he(O){let F=[];return F.push(O.wrapS),F.push(O.wrapT),F.push(O.wrapR||0),F.push(O.magFilter),F.push(O.minFilter),F.push(O.anisotropy),F.push(O.internalFormat),F.push(O.format),F.push(O.type),F.push(O.generateMipmaps),F.push(O.mipmapsAutoUpdate),F.push(O.premultiplyAlpha),F.push(O.flipY),F.push(O.unpackAlignment),F.push(O.colorSpace),F.join()}function Ee(O,F){let ae=n.get(O);if(O.isVideoTexture&&Pt(O),O.isRenderTargetTexture===!1&&O.isExternalTexture!==!0&&O.version>0&&ae.__version!==O.version){let Te=O.image;if(Te===null)Qe("WebGLRenderer: Texture marked for update but no image data found.");else if(Te.complete===!1)Qe("WebGLRenderer: Texture marked for update but image is incomplete");else{qe(ae,O,F);return}}else O.isExternalTexture&&(ae.__webglTexture=O.sourceTexture?O.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,ae.__webglTexture,i.TEXTURE0+F)}function Ge(O,F){let ae=n.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&ae.__version!==O.version){qe(ae,O,F);return}else O.isExternalTexture&&(ae.__webglTexture=O.sourceTexture?O.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,ae.__webglTexture,i.TEXTURE0+F)}function He(O,F){let ae=n.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&ae.__version!==O.version){qe(ae,O,F);return}t.bindTexture(i.TEXTURE_3D,ae.__webglTexture,i.TEXTURE0+F)}function Ce(O,F){let ae=n.get(O);if(O.version>0&&ae.__version!==O.version){ct(ae,O,F);return}t.bindTexture(i.TEXTURE_CUBE_MAP,ae.__webglTexture,i.TEXTURE0+F)}let de={[cr]:i.REPEAT,[Yn]:i.CLAMP_TO_EDGE,[gs]:i.MIRRORED_REPEAT},oe={[Xt]:i.NEAREST,[Us]:i.NEAREST_MIPMAP_NEAREST,[ja]:i.NEAREST_MIPMAP_LINEAR,[hn]:i.LINEAR,[Lc]:i.LINEAR_MIPMAP_NEAREST,[Ti]:i.LINEAR_MIPMAP_LINEAR},j={[Lp]:i.NEVER,[sh]:i.ALWAYS,[Dp]:i.LESS,[ih]:i.LEQUAL,[Fp]:i.EQUAL,[rh]:i.GEQUAL,[Np]:i.GREATER,[Up]:i.NOTEQUAL};function ce(O,F){let ae=F.magFilter,Te=F.minFilter;if(F.type===Ln&&F.format!==bi&&F.format!==Ai&&e.has("OES_texture_float_linear")===!1&&((ae!==Xt||Te!==Xt&&Te!==Us)&&Zn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),ae=Xt,Te=Te!==Xt&&Te!==hn&&F.mipmaps.length>0?Us:Xt),i.texParameteri(O,i.TEXTURE_WRAP_S,de[F.wrapS]),i.texParameteri(O,i.TEXTURE_WRAP_T,de[F.wrapT]),(O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY)&&i.texParameteri(O,i.TEXTURE_WRAP_R,de[F.wrapR]),i.texParameteri(O,i.TEXTURE_MAG_FILTER,oe[ae]),i.texParameteri(O,i.TEXTURE_MIN_FILTER,oe[Te]),F.compareFunction&&(i.texParameteri(O,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(O,i.TEXTURE_COMPARE_FUNC,j[F.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(F.magFilter===Xt||F.minFilter!==ja&&F.minFilter!==Ti||F.type===Ln&&e.has("OES_texture_float_linear")===!1)return;if(F.anisotropy>1||n.get(F).__currentAnisotropy){let xe=e.get("EXT_texture_filter_anisotropic");i.texParameterf(O,xe.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(F.anisotropy,r.getMaxAnisotropy())),n.get(F).__currentAnisotropy=F.anisotropy}}}function pe(O,F){let ae=!1;O.__webglInit===void 0&&(O.__webglInit=!0,F.addEventListener("dispose",q),G(F));let Te=F.source,xe=_.get(Te);xe===void 0&&(xe={},_.set(Te,xe));let De=he(F);if(De!==O.__cacheKey){xe[De]===void 0&&(xe[De]={texture:i.createTexture(),usedTimes:0},c.memory.textures++,ae=!0),xe[De].usedTimes++;let ke=xe[O.__cacheKey];ke!==void 0&&(xe[O.__cacheKey].usedTimes--,ke.usedTimes===0&&X(F)),O.__cacheKey=De,O.__webglTexture=xe[De].texture}return ae}function Ie(O,F,ae){return Math.floor(Math.floor(O/ae)/F)}function Oe(O,F,ae,Te){let De=O.updateRanges;if(De.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,F.width,F.height,ae,Te,F.data);else{De.sort((je,W)=>je.start-W.start);let ke=0;for(let je=1;je<De.length;je++){let W=De[ke],me=De[je],ye=W.start+W.count,Q=Ie(me.start,F.width,4),te=Ie(W.start,F.width,4);me.start<=ye+1&&Q===te&&Ie(me.start+me.count-1,F.width,4)===Q?W.count=Math.max(W.count,me.start+me.count-W.start):(++ke,De[ke]=me)}De.length=ke+1;let ge=t.getParameter(i.UNPACK_ROW_LENGTH),_e=t.getParameter(i.UNPACK_SKIP_PIXELS),Ne=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,F.width);for(let je=0,W=De.length;je<W;je++){let me=De[je],ye=Math.floor(me.start/4),Q=Math.ceil(me.count/4),te=ye%F.width,Ue=Math.floor(ye/F.width),rt=Q,Se=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,te),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ue),t.texSubImage2D(i.TEXTURE_2D,0,te,Ue,rt,Se,ae,Te,F.data)}O.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ge),t.pixelStorei(i.UNPACK_SKIP_PIXELS,_e),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ne)}}function qe(O,F,ae){let Te=i.TEXTURE_2D;(F.isDataArrayTexture||F.isCompressedArrayTexture)&&(Te=i.TEXTURE_2D_ARRAY),F.isData3DTexture&&(Te=i.TEXTURE_3D);let xe=pe(O,F),De=F.source;t.bindTexture(Te,O.__webglTexture,i.TEXTURE0+ae);let ke=n.get(De);if(De.version!==ke.__version||xe===!0){if(t.activeTexture(i.TEXTURE0+ae),(typeof ImageBitmap<"u"&&F.image instanceof ImageBitmap)===!1){let Se=yt.getPrimaries(yt.workingColorSpace),at=F.colorSpace===Qi?null:yt.getPrimaries(F.colorSpace),Ze=F.colorSpace===Qi||Se===at?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,F.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ze)}t.pixelStorei(i.UNPACK_ALIGNMENT,F.unpackAlignment);let _e=M(F.image,!1,r.maxTextureSize);_e=nt(F,_e);let Ne=s.convert(F.format,F.colorSpace),je=s.convert(F.type),W=P(F.internalFormat,Ne,je,F.normalized,F.colorSpace,F.isVideoTexture);ce(Te,F);let me,ye=F.mipmaps,Q=F.isVideoTexture!==!0,te=ke.__version===void 0||xe===!0,Ue=De.dataReady,rt=T(F,_e);if(F.isDepthTexture)W=S(F.format===Ai,F.type),te&&(Q?t.texStorage2D(i.TEXTURE_2D,1,W,_e.width,_e.height):t.texImage2D(i.TEXTURE_2D,0,W,_e.width,_e.height,0,Ne,je,null));else if(F.isDataTexture)if(ye.length>0){Q&&te&&t.texStorage2D(i.TEXTURE_2D,rt,W,ye[0].width,ye[0].height);for(let Se=0,at=ye.length;Se<at;Se++)me=ye[Se],Q?Ue&&t.texSubImage2D(i.TEXTURE_2D,Se,0,0,me.width,me.height,Ne,je,me.data):t.texImage2D(i.TEXTURE_2D,Se,W,me.width,me.height,0,Ne,je,me.data);F.generateMipmaps=!1}else Q?(te&&t.texStorage2D(i.TEXTURE_2D,rt,W,_e.width,_e.height),Ue&&Oe(F,_e,Ne,je)):t.texImage2D(i.TEXTURE_2D,0,W,_e.width,_e.height,0,Ne,je,_e.data);else if(F.isCompressedTexture)if(F.isCompressedArrayTexture){Q&&te&&t.texStorage3D(i.TEXTURE_2D_ARRAY,rt,W,ye[0].width,ye[0].height,_e.depth);for(let Se=0,at=ye.length;Se<at;Se++)if(me=ye[Se],F.format!==Qn)if(Ne!==null)if(Q){if(Ue)if(F.layerUpdates.size>0){let Ze=ph(me.width,me.height,F.format,F.type);for(let Fe of F.layerUpdates){let pt=me.data.subarray(Fe*Ze/me.data.BYTES_PER_ELEMENT,(Fe+1)*Ze/me.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Se,0,0,Fe,me.width,me.height,1,Ne,pt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Se,0,0,0,me.width,me.height,_e.depth,Ne,me.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Se,W,me.width,me.height,_e.depth,0,me.data,0,0);else Qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Q?Ue&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Se,0,0,0,me.width,me.height,_e.depth,Ne,je,me.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Se,W,me.width,me.height,_e.depth,0,Ne,je,me.data);F.layerUpdates.size>0&&F.clearLayerUpdates()}else{Q&&te&&t.texStorage2D(i.TEXTURE_2D,rt,W,ye[0].width,ye[0].height);for(let Se=0,at=ye.length;Se<at;Se++)me=ye[Se],F.format!==Qn?Ne!==null?Q?Ue&&t.compressedTexSubImage2D(i.TEXTURE_2D,Se,0,0,me.width,me.height,Ne,me.data):t.compressedTexImage2D(i.TEXTURE_2D,Se,W,me.width,me.height,0,me.data):Qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Q?Ue&&t.texSubImage2D(i.TEXTURE_2D,Se,0,0,me.width,me.height,Ne,je,me.data):t.texImage2D(i.TEXTURE_2D,Se,W,me.width,me.height,0,Ne,je,me.data)}else if(F.isDataArrayTexture)if(Q){if(te&&t.texStorage3D(i.TEXTURE_2D_ARRAY,rt,W,_e.width,_e.height,_e.depth),Ue)if(F.layerUpdates.size>0){let Se=ph(_e.width,_e.height,F.format,F.type);for(let at of F.layerUpdates){let Ze=_e.data.subarray(at*Se/_e.data.BYTES_PER_ELEMENT,(at+1)*Se/_e.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,at,_e.width,_e.height,1,Ne,je,Ze)}F.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,_e.width,_e.height,_e.depth,Ne,je,_e.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,W,_e.width,_e.height,_e.depth,0,Ne,je,_e.data);else if(F.isData3DTexture)Q?(te&&t.texStorage3D(i.TEXTURE_3D,rt,W,_e.width,_e.height,_e.depth),Ue&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,_e.width,_e.height,_e.depth,Ne,je,_e.data)):t.texImage3D(i.TEXTURE_3D,0,W,_e.width,_e.height,_e.depth,0,Ne,je,_e.data);else if(F.isFramebufferTexture){if(te)if(Q)t.texStorage2D(i.TEXTURE_2D,rt,W,_e.width,_e.height);else{let Se=_e.width,at=_e.height;for(let Ze=0;Ze<rt;Ze++)t.texImage2D(i.TEXTURE_2D,Ze,W,Se,at,0,Ne,je,null),Se>>=1,at>>=1}}else if(F.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let Se=i.canvas;if(Se.getAttribute("content")!=="drawable"&&Se.setAttribute("content","drawable"),_e.hasAttribute("drawable")||_e.setAttribute("drawable",""),_e.parentNode!==Se){Se.appendChild(_e),m.add(F),Se.onpaint=pt=>{let Zt=pt.changedElements;for(let kn of m)Zt.includes(kn.image)&&(kn.needsUpdate=!0)},Se.requestPaint();return}let at;try{at=Se.getElementImageDefaultSize(_e)}catch(pt){if(pt.name!=="InvalidStateError")throw pt;Se.requestPaint();return}let Ze=Math.ceil(at.width),Fe=Math.ceil(at.height);if(Ze===0||Fe===0)return;(te||O.__width!==Ze||O.__height!==Fe)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ze,Fe,0,i.RGBA,i.UNSIGNED_BYTE,null),O.__width=Ze,O.__height=Fe),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,_e,{width:Ze,height:Fe}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ye.length>0){if(Q&&te){let Se=dt(ye[0]);t.texStorage2D(i.TEXTURE_2D,rt,W,Se.width,Se.height)}for(let Se=0,at=ye.length;Se<at;Se++)me=ye[Se],Q?Ue&&t.texSubImage2D(i.TEXTURE_2D,Se,0,0,Ne,je,me):t.texImage2D(i.TEXTURE_2D,Se,W,Ne,je,me);F.generateMipmaps=!1}else if(Q){if(te){let Se=dt(_e);t.texStorage2D(i.TEXTURE_2D,rt,W,Se.width,Se.height)}Ue&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ne,je,_e)}else t.texImage2D(i.TEXTURE_2D,0,W,Ne,je,_e);R(F)&&F.mipmapsAutoUpdate===!0&&A(Te),ke.__version=De.version,F.onUpdate&&F.onUpdate(F)}O.__version=F.version}function ct(O,F,ae){if(F.image.length!==6)return;let Te=pe(O,F),xe=F.source;t.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+ae);let De=n.get(xe);if(xe.version!==De.__version||Te===!0){t.activeTexture(i.TEXTURE0+ae);let ke=yt.getPrimaries(yt.workingColorSpace),ge=F.colorSpace===Qi?null:yt.getPrimaries(F.colorSpace),_e=F.colorSpace===Qi||ke===ge?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,F.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,F.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,_e);let Ne=F.isCompressedTexture||F.image[0].isCompressedTexture,je=F.image[0]&&F.image[0].isDataTexture,W=[];for(let Fe=0;Fe<6;Fe++)!Ne&&!je?W[Fe]=M(F.image[Fe],!0,r.maxCubemapSize):W[Fe]=je?F.image[Fe].image:F.image[Fe],W[Fe]=nt(F,W[Fe]);let me=W[0],ye=s.convert(F.format,F.colorSpace),Q=s.convert(F.type),te=P(F.internalFormat,ye,Q,F.normalized,F.colorSpace),Ue=F.isVideoTexture!==!0,rt=De.__version===void 0||Te===!0,Se=xe.dataReady,at=T(F,me);ce(i.TEXTURE_CUBE_MAP,F);let Ze;if(F.isDepthTexture){if(te=S(F.format===Ai,F.type),rt)if(Ue)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,te,me.width,me.height);else for(let Fe=0;Fe<6;Fe++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0,te,me.width,me.height,0,ye,Q,null)}else if(Ne){Ue&&rt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,at,te,me.width,me.height);for(let Fe=0;Fe<6;Fe++){Ze=W[Fe].mipmaps;for(let pt=0;pt<Ze.length;pt++){let Zt=Ze[pt];F.format!==Qn?ye!==null?Ue?Se&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,pt,0,0,Zt.width,Zt.height,ye,Zt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,pt,te,Zt.width,Zt.height,0,Zt.data):Qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ue?Se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,pt,0,0,Zt.width,Zt.height,ye,Q,Zt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,pt,te,Zt.width,Zt.height,0,ye,Q,Zt.data)}}}else{if(Ze=F.mipmaps,Ue&&rt){Ze.length>0&&at++;let Fe=dt(W[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,at,te,Fe.width,Fe.height)}for(let Fe=0;Fe<6;Fe++)if(je){Ue?Se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0,0,0,W[Fe].width,W[Fe].height,ye,Q,W[Fe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0,te,W[Fe].width,W[Fe].height,0,ye,Q,W[Fe].data);for(let pt=0;pt<Ze.length;pt++){let kn=Ze[pt].image[Fe].image;Ue?Se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,pt+1,0,0,kn.width,kn.height,ye,Q,kn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,pt+1,te,kn.width,kn.height,0,ye,Q,kn.data)}}else{Ue?Se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0,0,0,ye,Q,W[Fe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0,te,ye,Q,W[Fe]);for(let pt=0;pt<Ze.length;pt++){let Zt=Ze[pt];Ue?Se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,pt+1,0,0,ye,Q,Zt.image[Fe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,pt+1,te,ye,Q,Zt.image[Fe])}}}R(F)&&F.mipmapsAutoUpdate===!0&&A(i.TEXTURE_CUBE_MAP),De.__version=xe.version,F.onUpdate&&F.onUpdate(F)}O.__version=F.version}function mt(O,F,ae,Te,xe,De){let ke=s.convert(ae.format,ae.colorSpace),ge=s.convert(ae.type),_e=P(ae.internalFormat,ke,ge,ae.normalized,ae.colorSpace),Ne=n.get(F),je=n.get(ae);if(je.__renderTarget=F,!Ne.__hasExternalTextures){let W=Math.max(1,F.width>>De),me=Math.max(1,F.height>>De);xe===i.TEXTURE_3D||xe===i.TEXTURE_2D_ARRAY?t.texImage3D(xe,De,_e,W,me,F.depth,0,ke,ge,null):t.texImage2D(xe,De,_e,W,me,0,ke,ge,null)}t.bindFramebuffer(i.FRAMEBUFFER,O),Pe(F)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Te,xe,je.__webglTexture,0,kt(F)):(xe===i.TEXTURE_2D||xe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&xe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Te,xe,je.__webglTexture,De),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Et(O,F,ae){if(i.bindRenderbuffer(i.RENDERBUFFER,O),F.depthBuffer){let Te=F.depthTexture,xe=Te&&Te.isDepthTexture?Te.type:null,De=S(F.stencilBuffer,xe),ke=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Pe(F)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,kt(F),De,F.width,F.height):ae?i.renderbufferStorageMultisample(i.RENDERBUFFER,kt(F),De,F.width,F.height):i.renderbufferStorage(i.RENDERBUFFER,De,F.width,F.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ke,i.RENDERBUFFER,O)}else{let Te=F.textures;for(let xe=0;xe<Te.length;xe++){let De=Te[xe],ke=s.convert(De.format,De.colorSpace),ge=s.convert(De.type),_e=P(De.internalFormat,ke,ge,De.normalized,De.colorSpace);Pe(F)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,kt(F),_e,F.width,F.height):ae?i.renderbufferStorageMultisample(i.RENDERBUFFER,kt(F),_e,F.width,F.height):i.renderbufferStorage(i.RENDERBUFFER,_e,F.width,F.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function lt(O,F,ae){let Te=F.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,O),!(F.depthTexture&&F.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let xe=n.get(F.depthTexture);xe.__renderTarget=F;let De=Te?F.depthTexture.image[0]:F.depthTexture.image;(!xe.__webglTexture||De.width!==F.width||De.height!==F.height)&&(De.width=F.width,De.height=F.height,F.depthTexture.needsUpdate=!0),Te?Ce(F.depthTexture,0):Ee(F.depthTexture,0);let ke=xe.__webglTexture,ge=kt(F),_e=Te?i.TEXTURE_CUBE_MAP_POSITIVE_X+ae:i.TEXTURE_2D,Ne=F.depthTexture.format===Ai?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(F.depthTexture.format===bi)Pe(F)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ne,_e,ke,0,ge):i.framebufferTexture2D(i.FRAMEBUFFER,Ne,_e,ke,0);else if(F.depthTexture.format===Ai)Pe(F)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ne,_e,ke,0,ge):i.framebufferTexture2D(i.FRAMEBUFFER,Ne,_e,ke,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Bt(O){let F=n.get(O),ae=O.isWebGLCubeRenderTarget===!0;if(F.__boundDepthTexture!==O.depthTexture){let Te=O.depthTexture;if(F.__depthDisposeCallback&&F.__depthDisposeCallback(),Te){let xe=()=>{delete F.__boundDepthTexture,delete F.__depthDisposeCallback,Te.removeEventListener("dispose",xe)};Te.addEventListener("dispose",xe),F.__depthDisposeCallback=xe}F.__boundDepthTexture=Te}if(O.depthTexture&&!F.__autoAllocateDepthBuffer)if(ae)for(let Te=0;Te<6;Te++)lt(F.__webglFramebuffer[Te],O,Te);else O.texture.mipmaps.length>0?lt(F.__webglFramebuffer[0],O,0):lt(F.__webglFramebuffer,O,0);else if(ae){F.__webglDepthbuffer=[];for(let Te=0;Te<6;Te++)if(t.bindFramebuffer(i.FRAMEBUFFER,F.__webglFramebuffer[Te]),F.__webglDepthbuffer[Te]===void 0)F.__webglDepthbuffer[Te]=i.createRenderbuffer(),Et(F.__webglDepthbuffer[Te],O,!1);else{let xe=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,De=F.__webglDepthbuffer[Te];i.bindRenderbuffer(i.RENDERBUFFER,De),i.framebufferRenderbuffer(i.FRAMEBUFFER,xe,i.RENDERBUFFER,De)}}else if(O.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,F.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,F.__webglFramebuffer),F.__webglDepthbuffer===void 0)F.__webglDepthbuffer=i.createRenderbuffer(),Et(F.__webglDepthbuffer,O,!1);else{let xe=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,De=F.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,De),i.framebufferRenderbuffer(i.FRAMEBUFFER,xe,i.RENDERBUFFER,De)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function zt(O,F,ae){let Te=n.get(O);F!==void 0&&mt(Te.__webglFramebuffer,O,O.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),ae!==void 0&&Bt(O)}function Yt(O){let F=O.texture,ae=n.get(O),Te=n.get(F);O.addEventListener("dispose",U),G(O);let xe=O.textures,De=O.isWebGLCubeRenderTarget===!0,ke=xe.length>1;if(ke||(Te.__webglTexture===void 0&&(Te.__webglTexture=i.createTexture()),Te.__version=F.version,c.memory.textures++),De){ae.__webglFramebuffer=[];for(let ge=0;ge<6;ge++)if(F.mipmaps.length>0){ae.__webglFramebuffer[ge]=[];for(let _e=0;_e<F.mipmaps.length;_e++)ae.__webglFramebuffer[ge][_e]=i.createFramebuffer()}else ae.__webglFramebuffer[ge]=i.createFramebuffer()}else{if(F.mipmaps.length>0){ae.__webglFramebuffer=[];for(let ge=0;ge<F.mipmaps.length;ge++)ae.__webglFramebuffer[ge]=i.createFramebuffer()}else ae.__webglFramebuffer=i.createFramebuffer();if(ke)for(let ge=0,_e=xe.length;ge<_e;ge++){let Ne=n.get(xe[ge]);Ne.__webglTexture===void 0&&(Ne.__webglTexture=i.createTexture(),c.memory.textures++)}if(O.samples>0&&Pe(O)===!1){ae.__webglMultisampledFramebuffer=i.createFramebuffer(),ae.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,ae.__webglMultisampledFramebuffer);for(let ge=0;ge<xe.length;ge++){let _e=xe[ge];ae.__webglColorRenderbuffer[ge]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,ae.__webglColorRenderbuffer[ge]);let Ne=s.convert(_e.format,_e.colorSpace),je=s.convert(_e.type),W=P(_e.internalFormat,Ne,je,_e.normalized,_e.colorSpace,O.isXRRenderTarget===!0),me=kt(O);i.renderbufferStorageMultisample(i.RENDERBUFFER,me,W,O.width,O.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.RENDERBUFFER,ae.__webglColorRenderbuffer[ge])}i.bindRenderbuffer(i.RENDERBUFFER,null),O.depthBuffer&&(ae.__webglDepthRenderbuffer=i.createRenderbuffer(),Et(ae.__webglDepthRenderbuffer,O,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(De){t.bindTexture(i.TEXTURE_CUBE_MAP,Te.__webglTexture),ce(i.TEXTURE_CUBE_MAP,F);for(let ge=0;ge<6;ge++)if(F.mipmaps.length>0)for(let _e=0;_e<F.mipmaps.length;_e++)mt(ae.__webglFramebuffer[ge][_e],O,F,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,_e);else mt(ae.__webglFramebuffer[ge],O,F,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0);R(F)?A(i.TEXTURE_CUBE_MAP):F.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,F.mipmaps.length-1),t.unbindTexture()}else if(ke){for(let ge=0,_e=xe.length;ge<_e;ge++){let Ne=xe[ge],je=n.get(Ne),W=i.TEXTURE_2D;(O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(W=O.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(W,je.__webglTexture),ce(W,Ne),mt(ae.__webglFramebuffer,O,Ne,i.COLOR_ATTACHMENT0+ge,W,0),R(Ne)&&A(W)}t.unbindTexture()}else{let ge=i.TEXTURE_2D;if((O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(ge=O.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ge,Te.__webglTexture),ce(ge,F),F.mipmaps.length>0)for(let _e=0;_e<F.mipmaps.length;_e++)mt(ae.__webglFramebuffer[_e],O,F,i.COLOR_ATTACHMENT0,ge,_e);else mt(ae.__webglFramebuffer,O,F,i.COLOR_ATTACHMENT0,ge,0);R(F)?A(ge):F.mipmaps.length>0&&i.texParameteri(ge,i.TEXTURE_MAX_LEVEL,F.mipmaps.length-1),t.unbindTexture()}O.depthBuffer&&Bt(O)}function J(O){let F=O.textures;for(let ae=0,Te=F.length;ae<Te;ae++){let xe=F[ae];if(R(xe)&&xe.mipmapsAutoUpdate===!0){let De=L(O),ke=n.get(xe).__webglTexture;t.bindTexture(De,ke),A(De),t.unbindTexture()}}}let tn=[];function Gt(O){if(O.samples>0){if(Pe(O)===!1){let F=O.textures,ae=O.width,Te=O.height,xe=i.COLOR_BUFFER_BIT,De=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ke=n.get(O),ge=F.length>1;if(ge)for(let Ne=0;Ne<F.length;Ne++)t.bindFramebuffer(i.FRAMEBUFFER,ke.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ke.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ke.__webglMultisampledFramebuffer),O.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ke.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ke.__webglFramebuffer);for(let Ne=0;Ne<F.length;Ne++){if(O.resolveDepthBuffer&&(O.depthBuffer&&(xe|=i.DEPTH_BUFFER_BIT),O.stencilBuffer&&O.resolveStencilBuffer&&(xe|=i.STENCIL_BUFFER_BIT)),ge){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ke.__webglColorRenderbuffer[Ne]);let je=n.get(F[Ne]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,je,0)}i.blitFramebuffer(0,0,ae,Te,0,0,ae,Te,xe,i.NEAREST),u===!0&&(tn.length=0,tn.push(i.COLOR_ATTACHMENT0+Ne),O.depthBuffer&&O.storeMultisampledDepthBuffer===!1&&tn.push(De),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,tn))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ge)for(let Ne=0;Ne<F.length;Ne++){t.bindFramebuffer(i.FRAMEBUFFER,ke.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.RENDERBUFFER,ke.__webglColorRenderbuffer[Ne]);let je=n.get(F[Ne]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ke.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.TEXTURE_2D,je,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ke.__webglMultisampledFramebuffer)}else if(O.depthBuffer&&O.storeMultisampledDepthBuffer===!1&&u){let F=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[F])}}}function kt(O){return Math.min(r.maxSamples,O.samples)}function Pe(O){let F=n.get(O);return O.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&F.__useRenderToTexture!==!1}function Pt(O){let F=c.render.frame;f.get(O)!==F&&(f.set(O,F),O.update())}function nt(O,F){let ae=O.colorSpace,Te=O.format,xe=O.type;return O.isCompressedTexture===!0||O.isVideoTexture===!0||ae!==Pn&&ae!==Qi&&(yt.getTransfer(ae)===Ot?(Te!==Qn||xe!==On)&&Qe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ut("WebGLTextures: Unsupported texture color space:",ae)),F}function dt(O){return typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement?(h.width=O.naturalWidth||O.width,h.height=O.naturalHeight||O.height):typeof VideoFrame<"u"&&O instanceof VideoFrame?(h.width=O.displayWidth,h.height=O.displayHeight):(h.width=O.width,h.height=O.height),h}this.allocateTextureUnit=Ye,this.resetTextureUnits=ue,this.getTextureUnits=we,this.setTextureUnits=Le,this.setTexture2D=Ee,this.setTexture2DArray=Ge,this.setTexture3D=He,this.setTextureCube=Ce,this.rebindTextures=zt,this.setupRenderTarget=Yt,this.updateRenderTargetMipmap=J,this.updateMultisampleRenderTarget=Gt,this.setupDepthRenderbuffer=Bt,this.setupFrameBufferTexture=mt,this.useMultisampledRTT=Pe,this.dispose=H}function Ow(i,e){function t(n,r=Qi){let s,c=yt.getTransfer(r);if(n===On)return i.UNSIGNED_BYTE;if(n===Fc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Nc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Zu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Qu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Yu)return i.BYTE;if(n===Ju)return i.SHORT;if(n===Os)return i.UNSIGNED_SHORT;if(n===Dc)return i.INT;if(n===li)return i.UNSIGNED_INT;if(n===Ln)return i.FLOAT;if(n===ui)return i.HALF_FLOAT;if(n===eh)return i.ALPHA;if(n===th)return i.RGB;if(n===Qn)return i.RGBA;if(n===bi)return i.DEPTH_COMPONENT;if(n===Ai)return i.DEPTH_STENCIL;if(n===Uc)return i.RED;if(n===Oc)return i.RED_INTEGER;if(n===fr)return i.RG;if(n===kc)return i.RG_INTEGER;if(n===Bc)return i.RGBA_INTEGER;if(n===Ka||n===$a||n===Ya||n===Ja)if(c===Ot)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Ka)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===$a)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ya)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ja)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Ka)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===$a)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ya)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ja)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===zc||n===Gc||n===Hc||n===Vc)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===zc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Gc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Hc)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Vc)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Wc||n===qc||n===Xc||n===jc||n===Kc||n===Za||n===$c)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Wc||n===qc)return c===Ot?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Xc)return c===Ot?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===jc)return s.COMPRESSED_R11_EAC;if(n===Kc)return s.COMPRESSED_SIGNED_R11_EAC;if(n===Za)return s.COMPRESSED_RG11_EAC;if(n===$c)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Yc||n===Jc||n===Zc||n===Qc||n===el||n===tl||n===nl||n===il||n===rl||n===sl||n===al||n===ol||n===cl||n===ll)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Yc)return c===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Jc)return c===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Zc)return c===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Qc)return c===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===el)return c===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===tl)return c===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===nl)return c===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===il)return c===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===rl)return c===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===sl)return c===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===al)return c===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ol)return c===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===cl)return c===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ll)return c===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ul||n===hl||n===dl)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===ul)return c===Ot?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===hl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===dl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===fl||n===pl||n===Qa||n===ml)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===fl)return s.COMPRESSED_RED_RGTC1_EXT;if(n===pl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Qa)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ml)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Vr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var kw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Bw=`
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

}`,wh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ia(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Si({vertexShader:kw,fragmentShader:Bw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ft(new Nr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Eh=class extends xi{constructor(e,t){super();let n=this,r=null,s=1,c=null,l="local-floor",u=1,h=null,f=null,m=null,g=null,_=null,y=null,E=typeof XRWebGLBinding<"u",b=new wh,v={},M=t.getContextAttributes(),R=null,A=null,L=[],P=[],S=new it,T=null,G=null,B=new ln;B.viewport=new Ct;let q=new ln;q.viewport=new Ct;let U=[B,q],z=new Pc,V=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(he){let Ee=L[he];return Ee===void 0&&(Ee=new Ss,L[he]=Ee),Ee.getTargetRaySpace()},this.getControllerGrip=function(he){let Ee=L[he];return Ee===void 0&&(Ee=new Ss,L[he]=Ee),Ee.getGripSpace()},this.getHand=function(he){let Ee=L[he];return Ee===void 0&&(Ee=new Ss,L[he]=Ee),Ee.getHandSpace()};function K(he){let Ee=P.indexOf(he.inputSource);if(Ee===-1)return;let Ge=L[Ee];Ge!==void 0&&(Ge.update(he.inputSource,he.frame,h||c),Ge.dispatchEvent({type:he.type,data:he.inputSource}))}function X(){r.removeEventListener("select",K),r.removeEventListener("selectstart",K),r.removeEventListener("selectend",K),r.removeEventListener("squeeze",K),r.removeEventListener("squeezestart",K),r.removeEventListener("squeezeend",K),r.removeEventListener("end",X),r.removeEventListener("inputsourceschange",ie);for(let he=0;he<L.length;he++){let Ee=P[he];Ee!==null&&(P[he]=null,L[he].disconnect(Ee))}V=null,H=null,b.reset();for(let he in v)delete v[he];if(e.setRenderTarget(R),_=null,g=null,m=null,r=null,A=null,Ye.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(S.width,S.height,!1),G!==null){let he=G.camera;he.fov=G.fov,he.zoom=G.zoom,he.updateProjectionMatrix(),G=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(he){s=he,n.isPresenting===!0&&Qe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(he){l=he,n.isPresenting===!0&&Qe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||c},this.setReferenceSpace=function(he){h=he},this.getBaseLayer=function(){return g!==null?g:_},this.getBinding=function(){return m===null&&E&&(m=new XRWebGLBinding(r,t)),m},this.getFrame=function(){return y},this.getSession=function(){return r},this.setSession=async function(he){if(r=he,r!==null){if(R=e.getRenderTarget(),r.addEventListener("select",K),r.addEventListener("selectstart",K),r.addEventListener("selectend",K),r.addEventListener("squeeze",K),r.addEventListener("squeezestart",K),r.addEventListener("squeezeend",K),r.addEventListener("end",X),r.addEventListener("inputsourceschange",ie),M.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(S),E&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ge=null,He=null,Ce=null;M.depth&&(Ce=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ge=M.stencil?Ai:bi,He=M.stencil?Vr:li);let de={colorFormat:t.RGBA8,depthFormat:Ce,scaleFactor:s};m=this.getBinding(),g=m.createProjectionLayer(de),r.updateRenderState({layers:[g]}),e.setPixelRatio(1),e.setSize(g.textureWidth,g.textureHeight,!1),A=new Gn(g.textureWidth,g.textureHeight,{format:Qn,type:On,depthTexture:new qi(g.textureWidth,g.textureHeight,He,void 0,void 0,void 0,void 0,void 0,void 0,Ge),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}else{let Ge={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:s};_=new XRWebGLLayer(r,t,Ge),r.updateRenderState({baseLayer:_}),e.setPixelRatio(1),e.setSize(_.framebufferWidth,_.framebufferHeight,!1),A=new Gn(_.framebufferWidth,_.framebufferHeight,{format:Qn,type:On,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:_.ignoreDepthValues===!1,resolveStencilBuffer:_.ignoreDepthValues===!1,storeMultisampledDepthBuffer:_.ignoreDepthValues===!1,storeMultisampledStencilBuffer:_.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(u),h=null,c=await r.requestReferenceSpace(l),Ye.setContext(r),Ye.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return b.getDepthTexture()};function ie(he){for(let Ee=0;Ee<he.removed.length;Ee++){let Ge=he.removed[Ee],He=P.indexOf(Ge);He>=0&&(P[He]=null,L[He].disconnect(Ge))}for(let Ee=0;Ee<he.added.length;Ee++){let Ge=he.added[Ee],He=P.indexOf(Ge);if(He===-1){for(let de=0;de<L.length;de++)if(de>=P.length){P.push(Ge),He=de;break}else if(P[de]===null){P[de]=Ge,He=de;break}if(He===-1)break}let Ce=L[He];Ce&&Ce.connect(Ge)}}function ne(he,Ee){Ee===null?he.matrixWorld.copy(he.matrix):he.matrixWorld.multiplyMatrices(Ee.matrixWorld,he.matrix),he.matrixWorldInverse.copy(he.matrixWorld).invert()}this.updateCamera=function(he){if(r===null)return;let Ee=he.near,Ge=he.far;b.texture!==null&&(b.depthNear>0&&(Ee=b.depthNear),b.depthFar>0&&(Ge=b.depthFar)),z.near=q.near=B.near=Ee,z.far=q.far=B.far=Ge,(V!==z.near||H!==z.far)&&(r.updateRenderState({depthNear:z.near,depthFar:z.far}),V=z.near,H=z.far),z.layers.mask=he.layers.mask|6,B.layers.mask=z.layers.mask&-5,q.layers.mask=z.layers.mask&-3;let He=he.parent,Ce=z.cameras;ne(z,He);for(let de=0;de<Ce.length;de++)ne(Ce[de],He);z.projectionMatrix.copy(B.projectionMatrix),z.projectionMatrixInverse.copy(B.projectionMatrixInverse),G===null&&he.isPerspectiveCamera&&(G={camera:he,fov:he.fov,zoom:he.zoom}),ue(he,z,He)};function ue(he,Ee,Ge){Ge===null?he.matrix.copy(Ee.matrixWorld):(he.matrix.copy(Ge.matrixWorld),he.matrix.invert(),he.matrix.multiply(Ee.matrixWorld)),he.matrix.decompose(he.position,he.quaternion,he.scale),he.updateMatrixWorld(!0),he.projectionMatrix.copy(Ee.projectionMatrix),he.projectionMatrixInverse.copy(Ee.projectionMatrixInverse),he.isPerspectiveCamera&&(he.fov=Lr*2*Math.atan(1/he.projectionMatrix.elements[5]),he.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(g===null&&_===null))return u},this.setFoveation=function(he){u=he,g!==null&&(g.fixedFoveation=he),_!==null&&_.fixedFoveation!==void 0&&(_.fixedFoveation=he)},this.hasDepthSensing=function(){return b.texture!==null},this.getDepthSensingMesh=function(){return b.getMesh(z)},this.getCameraTexture=function(he){return v[he]};let we=null;function Le(he,Ee){if(f=Ee.getViewerPose(h||c),y=Ee,f!==null){let Ge=f.views;_!==null&&(e.setRenderTargetFramebuffer(A,_.framebuffer),e.setRenderTarget(A));let He=!1;Ge.length!==z.cameras.length&&(z.cameras.length=0,He=!0);for(let j=0;j<Ge.length;j++){let ce=Ge[j],pe=null;if(_!==null)pe=_.getViewport(ce);else{let Oe=m.getViewSubImage(g,ce);pe=Oe.viewport,j===0&&(e.setRenderTargetTextures(A,Oe.colorTexture,Oe.depthStencilTexture),e.setRenderTarget(A))}let Ie=U[j];Ie===void 0&&(Ie=new ln,Ie.layers.enable(j),Ie.viewport=new Ct,U[j]=Ie),Ie.matrix.fromArray(ce.transform.matrix),Ie.matrix.decompose(Ie.position,Ie.quaternion,Ie.scale),Ie.projectionMatrix.fromArray(ce.projectionMatrix),Ie.projectionMatrixInverse.copy(Ie.projectionMatrix).invert(),Ie.viewport.set(pe.x,pe.y,pe.width,pe.height),j===0&&(z.matrix.copy(Ie.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),He===!0&&z.cameras.push(Ie)}let Ce=r.enabledFeatures;if(Ce&&Ce.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&E){m=n.getBinding();let j=m.getDepthInformation(Ge[0]);j&&j.isValid&&j.texture&&b.init(j,r.renderState)}if(Ce&&Ce.includes("camera-access")&&E){e.state.unbindTexture(),m=n.getBinding();for(let j=0;j<Ge.length;j++){let ce=Ge[j].camera;if(ce){let pe=v[ce];pe||(pe=new Ia,v[ce]=pe);let Ie=m.getCameraImage(ce);pe.sourceTexture=Ie}}}}for(let Ge=0;Ge<L.length;Ge++){let He=P[Ge],Ce=L[Ge];He!==null&&Ce!==void 0&&Ce.update(He,Ee,h||c)}we&&we(he,Ee),Ee.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Ee}),y=null}let Ye=new dm;Ye.setAnimationLoop(Le),this.setAnimationLoop=function(he){we=he},this.dispose=function(){}}},zw=new ht,Sm=new ft;Sm.set(-1,0,0,0,1,0,0,0,1);function Gw(i,e){function t(b,v){b.matrixAutoUpdate===!0&&b.updateMatrix(),v.value.copy(b.matrix)}function n(b,v){v.color.getRGB(b.fogColor.value,hh(i)),v.isFog?(b.fogNear.value=v.near,b.fogFar.value=v.far):v.isFogExp2&&(b.fogDensity.value=v.density)}function r(b,v,M,R,A){v.isNodeMaterial?v.uniformsNeedUpdate=!1:v.isMeshBasicMaterial?s(b,v):v.isMeshLambertMaterial?(s(b,v),v.envMap&&(b.envMapIntensity.value=v.envMapIntensity)):v.isMeshToonMaterial?(s(b,v),m(b,v)):v.isMeshPhongMaterial?(s(b,v),f(b,v),v.envMap&&(b.envMapIntensity.value=v.envMapIntensity)):v.isMeshStandardMaterial?(s(b,v),g(b,v),v.isMeshPhysicalMaterial&&_(b,v,A)):v.isMeshMatcapMaterial?(s(b,v),y(b,v)):v.isMeshDepthMaterial?s(b,v):v.isMeshDistanceMaterial?(s(b,v),E(b,v)):v.isMeshNormalMaterial?s(b,v):v.isLineBasicMaterial?(c(b,v),v.isLineDashedMaterial&&l(b,v)):v.isPointsMaterial?u(b,v,M,R):v.isSpriteMaterial?h(b,v):v.isShadowMaterial?(b.color.value.copy(v.color),b.opacity.value=v.opacity):v.isShaderMaterial&&(v.uniformsNeedUpdate=!1)}function s(b,v){b.opacity.value=v.opacity,v.color&&b.diffuse.value.copy(v.color),v.emissive&&b.emissive.value.copy(v.emissive).multiplyScalar(v.emissiveIntensity),v.map&&(b.map.value=v.map,t(v.map,b.mapTransform)),v.alphaMap&&(b.alphaMap.value=v.alphaMap,t(v.alphaMap,b.alphaMapTransform)),v.bumpMap&&(b.bumpMap.value=v.bumpMap,t(v.bumpMap,b.bumpMapTransform),b.bumpScale.value=v.bumpScale,v.side===Sn&&(b.bumpScale.value*=-1)),v.normalMap&&(b.normalMap.value=v.normalMap,t(v.normalMap,b.normalMapTransform),b.normalScale.value.copy(v.normalScale),v.side===Sn&&b.normalScale.value.negate()),v.displacementMap&&(b.displacementMap.value=v.displacementMap,t(v.displacementMap,b.displacementMapTransform),b.displacementScale.value=v.displacementScale,b.displacementBias.value=v.displacementBias),v.emissiveMap&&(b.emissiveMap.value=v.emissiveMap,t(v.emissiveMap,b.emissiveMapTransform)),v.specularMap&&(b.specularMap.value=v.specularMap,t(v.specularMap,b.specularMapTransform)),v.alphaTest>0&&(b.alphaTest.value=v.alphaTest);let M=e.get(v),R=M.envMap,A=M.envMapRotation;R&&(b.envMap.value=R,b.envMapRotation.value.setFromMatrix4(zw.makeRotationFromEuler(A)).transpose(),R.isCubeTexture&&R.isRenderTargetTexture===!1&&b.envMapRotation.value.premultiply(Sm),b.reflectivity.value=v.reflectivity,b.ior.value=v.ior,b.refractionRatio.value=v.refractionRatio),v.lightMap&&(b.lightMap.value=v.lightMap,b.lightMapIntensity.value=v.lightMapIntensity,t(v.lightMap,b.lightMapTransform)),v.aoMap&&(b.aoMap.value=v.aoMap,b.aoMapIntensity.value=v.aoMapIntensity,t(v.aoMap,b.aoMapTransform))}function c(b,v){b.diffuse.value.copy(v.color),b.opacity.value=v.opacity,v.map&&(b.map.value=v.map,t(v.map,b.mapTransform))}function l(b,v){b.dashSize.value=v.dashSize,b.totalSize.value=v.dashSize+v.gapSize,b.scale.value=v.scale}function u(b,v,M,R){b.diffuse.value.copy(v.color),b.opacity.value=v.opacity,b.size.value=v.size*M,b.scale.value=R*.5,v.map&&(b.map.value=v.map,t(v.map,b.uvTransform)),v.alphaMap&&(b.alphaMap.value=v.alphaMap,t(v.alphaMap,b.alphaMapTransform)),v.alphaTest>0&&(b.alphaTest.value=v.alphaTest)}function h(b,v){b.diffuse.value.copy(v.color),b.opacity.value=v.opacity,b.rotation.value=v.rotation,v.map&&(b.map.value=v.map,t(v.map,b.mapTransform)),v.alphaMap&&(b.alphaMap.value=v.alphaMap,t(v.alphaMap,b.alphaMapTransform)),v.alphaTest>0&&(b.alphaTest.value=v.alphaTest)}function f(b,v){b.specular.value.copy(v.specular),b.shininess.value=Math.max(v.shininess,1e-4)}function m(b,v){v.gradientMap&&(b.gradientMap.value=v.gradientMap)}function g(b,v){b.metalness.value=v.metalness,v.metalnessMap&&(b.metalnessMap.value=v.metalnessMap,t(v.metalnessMap,b.metalnessMapTransform)),b.roughness.value=v.roughness,v.roughnessMap&&(b.roughnessMap.value=v.roughnessMap,t(v.roughnessMap,b.roughnessMapTransform)),v.envMap&&(b.envMapIntensity.value=v.envMapIntensity)}function _(b,v,M){b.ior.value=v.ior,v.diffuseRoughness>0&&(b.diffuseRoughness.value=v.diffuseRoughness,v.diffuseRoughnessMap&&(b.diffuseRoughnessMap.value=v.diffuseRoughnessMap,t(v.diffuseRoughnessMap,b.diffuseRoughnessMapTransform))),v.sheen>0&&(b.sheenColor.value.copy(v.sheenColor).multiplyScalar(v.sheen),b.sheenRoughness.value=v.sheenRoughness,v.sheenColorMap&&(b.sheenColorMap.value=v.sheenColorMap,t(v.sheenColorMap,b.sheenColorMapTransform)),v.sheenRoughnessMap&&(b.sheenRoughnessMap.value=v.sheenRoughnessMap,t(v.sheenRoughnessMap,b.sheenRoughnessMapTransform))),v.clearcoat>0&&(b.clearcoat.value=v.clearcoat,b.clearcoatRoughness.value=v.clearcoatRoughness,v.clearcoatMap&&(b.clearcoatMap.value=v.clearcoatMap,t(v.clearcoatMap,b.clearcoatMapTransform)),v.clearcoatRoughnessMap&&(b.clearcoatRoughnessMap.value=v.clearcoatRoughnessMap,t(v.clearcoatRoughnessMap,b.clearcoatRoughnessMapTransform)),v.clearcoatNormalMap&&(b.clearcoatNormalMap.value=v.clearcoatNormalMap,t(v.clearcoatNormalMap,b.clearcoatNormalMapTransform),b.clearcoatNormalScale.value.copy(v.clearcoatNormalScale),v.side===Sn&&b.clearcoatNormalScale.value.negate())),v.dispersion>0&&(b.dispersion.value=v.dispersion),v.retroreflectivity>0&&(b.retroreflectivity.value=v.retroreflectivity),v.iridescence>0&&(b.iridescence.value=v.iridescence,b.iridescenceIOR.value=v.iridescenceIOR,b.iridescenceThicknessMinimum.value=v.iridescenceThicknessMinimum,b.iridescenceThicknessMaximum.value=v.iridescenceThicknessMaximum,v.iridescenceMap&&(b.iridescenceMap.value=v.iridescenceMap,t(v.iridescenceMap,b.iridescenceMapTransform)),v.iridescenceThicknessMap&&(b.iridescenceThicknessMap.value=v.iridescenceThicknessMap,t(v.iridescenceThicknessMap,b.iridescenceThicknessMapTransform))),v.transmission>0&&(b.transmission.value=v.transmission,b.transmissionSamplerMap.value=M.texture,b.transmissionSamplerSize.value.set(M.width,M.height),v.transmissionMap&&(b.transmissionMap.value=v.transmissionMap,t(v.transmissionMap,b.transmissionMapTransform)),b.thickness.value=v.thickness,v.thicknessMap&&(b.thicknessMap.value=v.thicknessMap,t(v.thicknessMap,b.thicknessMapTransform)),b.attenuationDistance.value=v.attenuationDistance,b.attenuationColor.value.copy(v.attenuationColor)),v.anisotropy>0&&(b.anisotropyVector.value.set(v.anisotropy*Math.cos(v.anisotropyRotation),v.anisotropy*Math.sin(v.anisotropyRotation)),v.anisotropyMap&&(b.anisotropyMap.value=v.anisotropyMap,t(v.anisotropyMap,b.anisotropyMapTransform))),b.specularIntensity.value=v.specularIntensity,b.specularColor.value.copy(v.specularColor),v.specularColorMap&&(b.specularColorMap.value=v.specularColorMap,t(v.specularColorMap,b.specularColorMapTransform)),v.specularIntensityMap&&(b.specularIntensityMap.value=v.specularIntensityMap,t(v.specularIntensityMap,b.specularIntensityMapTransform))}function y(b,v){v.matcap&&(b.matcap.value=v.matcap)}function E(b,v){let M=e.get(v).light;b.referencePosition.value.setFromMatrixPosition(M.matrixWorld),b.nearDistance.value=M.shadow.camera.near,b.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function Hw(i,e,t,n){let r={},s={};function c(M,R){let A=R.program;n.uniformBlockBinding(M,A,r[M.id])}function l(M,R){let A=r[M.id];A===void 0&&(y(M),A=u(M),r[M.id]=A,M.addEventListener("dispose",b));let L=R.program;n.updateUBOMapping(M,L);let P=e.render.frame;s[M.id]!==P&&(h(M),s[M.id]=P)}function u(M){let R=i.createBuffer(),A=M.__size,L=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,R),i.bufferData(i.UNIFORM_BUFFER,A,L),i.bindBuffer(i.UNIFORM_BUFFER,null),R}function h(M){let R=r[M.id],A=M.uniforms,L=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,R);for(let P=0,S=A.length;P<S;P++){let T=A[P];if(Array.isArray(T))for(let G=0,B=T.length;G<B;G++)f(T[G],P,G,L);else f(T,P,0,L)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(M,R,A,L){if(g(M,R,A,L)===!0){let P=M.__offset,S=M.value;if(Array.isArray(S)){let T=0;for(let G=0;G<S.length;G++){let B=S[G],q=E(B,!0);m(B,M.__data,T),T+=q.storage/Float32Array.BYTES_PER_ELEMENT}}else m(S,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,P,M.__data)}}function m(M,R,A){typeof M=="number"||typeof M=="boolean"?R[A]=M:M.isMatrix3?(R[A]=M.elements[0],R[A+1]=M.elements[1],R[A+2]=M.elements[2],R[A+3]=0,R[A+4]=M.elements[3],R[A+5]=M.elements[4],R[A+6]=M.elements[5],R[A+7]=0,R[A+8]=M.elements[6],R[A+9]=M.elements[7],R[A+10]=M.elements[8],R[A+11]=0):ArrayBuffer.isView(M)?R.set(M.subarray(0,R.length-A),A):M.toArray(R,A)}function g(M,R,A,L){let P=M.value,S=R+"_"+A;if(Array.isArray(P)){L[S]===void 0&&(L[S]=[]);let T=L[S],G=!1;for(let B=0;B<P.length;B++)_(P[B],T,B)===!0&&(G=!0);return G}return _(P,L,S)}function _(M,R,A){if(R[A]===void 0)return typeof M=="number"||typeof M=="boolean"?R[A]=M:ArrayBuffer.isView(M)?R[A]=M.slice():R[A]=M.clone(),!0;{let L=R[A];if(typeof M=="number"||typeof M=="boolean"){if(L!==M)return R[A]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(L.equals(M)===!1)return L.copy(M),!0}}return!1}function y(M){let R=M.uniforms,A=0,L=16;for(let S=0,T=R.length;S<T;S++){let G=Array.isArray(R[S])?R[S]:[R[S]];for(let B=0,q=G.length;B<q;B++){let U=G[B],z=Array.isArray(U.value)?U.value:[U.value],V=Array.isArray(R[S])||Array.isArray(U.value),H=A;for(let X=0,ie=z.length;X<ie;X++){let ne=z[X],ue=E(ne,V),we=A%L,Le=we%ue.boundary,Ye=we+Le;A+=Le,Ye!==0&&L-Ye<ue.storage&&(A+=L-Ye),X===0&&(H=A),A+=ue.storage}let K=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new K((A-H)/Float32Array.BYTES_PER_ELEMENT),U.__offset=H}}let P=A%L;return P>0&&(A+=L-P),M.__size=A,M.__cache={},this}function E(M,R){let A={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(A.boundary=4,A.storage=4):M.isVector2?(A.boundary=8,A.storage=8):M.isVector3||M.isColor?(A.boundary=16,A.storage=12):M.isVector4?(A.boundary=16,A.storage=16):M.isMatrix3?(A.boundary=16,A.storage=48):M.isMatrix4?(A.boundary=16,A.storage=64):M.isTexture?Qe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(A.boundary=16,A.storage=M.byteLength):Qe("WebGLRenderer: Unsupported uniform value type.",M),R===!0&&(A.boundary=16,A.storage=Math.ceil(A.storage/16)*16),A}function b(M){let R=M.target;R.removeEventListener("dispose",b),i.deleteBuffer(r[R.id]),delete r[R.id],delete s[R.id]}function v(){for(let M in r)i.deleteBuffer(r[M]);r={},s={}}return{bind:c,update:l,dispose:v}}var Vw=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ci=null;function Ww(){return Ci===null&&(Ci=new Rs(Vw,16,16,fr,ui),Ci.name="DFG_LUT",Ci.minFilter=hn,Ci.magFilter=hn,Ci.wrapS=Yn,Ci.wrapT=Yn,Ci.generateMipmaps=!1,Ci.needsUpdate=!0),Ci}var yl=class{constructor(e={}){let{canvas:t=Op(),context:n=null,depth:r=!0,stencil:s=!1,alpha:c=!1,antialias:l=!1,premultipliedAlpha:u=!0,preserveDrawingBuffer:h=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:g=!1,outputBufferType:_=On}=e;this.isWebGLRenderer=!0;let y;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");y=n.getContextAttributes().alpha}else y=c;let E=_,b=new Set([Bc,kc,Oc]),v=new Set([On,li,Os,Vr,Fc,Nc]),M=new Uint32Array(4),R=new Int32Array(4),A={textures:[],min:[],max:[],resolution:[],intensity:[]},L=null,P=null,S=[],T=[],G=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ei,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let B=this,q=!1,U=null,z=null,V=null,H=null;this._outputColorSpace=cn;let K=0,X=0,ie=null,ne=-1,ue=null,we=new Ct,Le=new Ct,Ye=null,he=new Je(0),Ee=0,Ge=t.width,He=t.height,Ce=1,de=null,oe=null,j=new Ct(0,0,Ge,He),ce=new Ct(0,0,Ge,He),pe=!1,Ie=new ur,Oe=new _c,qe=!1,ct=!1,mt=new ht,Et=new ee,lt=new Ct,Bt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},zt=!1;function Yt(){return ie===null?Ce:1}let J=n;function tn(N,$){return t.getContext(N,$)}let Gt,kt,Pe,Pt,nt,dt,O,F,ae,Te,xe,De,ke,ge,_e,Ne,je,W,me,ye,Q,te,Ue;try{let N={alpha:!0,depth:r,stencil:s,antialias:l,premultipliedAlpha:u,preserveDrawingBuffer:h,powerPreference:f,failIfMajorPerformanceCaveat:m};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",at,!1),t.addEventListener("webglcontextrestored",Ze,!1),t.addEventListener("webglcontextcreationerror",Fe,!1),J===null){let $="webgl2";if(J=tn($,N),J===null)throw tn($)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}rt()}catch(N){throw t.removeEventListener("webglcontextlost",at,!1),t.removeEventListener("webglcontextrestored",Ze,!1),t.removeEventListener("webglcontextcreationerror",Fe,!1),ut("WebGLRenderer: "+N.message),N}function rt(){Gt=new tM(J),Gt.init(),Q=new Ow(J,Gt),kt=new WS(J,Gt,e,Q),Pe=new Nw(J,Gt),kt.reversedDepthBuffer&&g&&Pe.buffers.depth.setReversed(!0),z=J.createFramebuffer(),V=J.createFramebuffer(),H=J.createFramebuffer(),Pt=new rM(J),nt=new yw,dt=new Uw(J,Gt,Pe,nt,kt,Q,Pt),O=new eM(B),F=new ix(J),te=new HS(J,F),ae=new nM(J,F,Pt,te),Te=new aM(J,ae,F,te,Pt),W=new sM(J,kt,dt),_e=new qS(nt),xe=new xw(B,O,Gt,kt,te,_e),De=new Gw(B,nt),ke=new Mw,ge=new Cw(Gt),je=new GS(B,O,Pe,Te,y,u),Ne=new Fw(B,Te,kt),Ue=new Hw(J,Pt,kt,Pe),me=new VS(J,Gt,Pt),ye=new iM(J,Gt,Pt),Pt.programs=xe.programs,B.capabilities=kt,B.extensions=Gt,B.properties=nt,B.renderLists=ke,B.shadowMap=Ne,B.state=Pe,B.info=Pt}E!==On&&(G=new cM(E,t.width,t.height,l,r,s));let Se=new Eh(B,J);this.xr=Se,this.getContext=function(){return J},this.getContextAttributes=function(){return J.getContextAttributes()},this.forceContextLoss=function(){let N=Gt.get("WEBGL_lose_context");N&&N.loseContext()},this.forceContextRestore=function(){let N=Gt.get("WEBGL_lose_context");N&&N.restoreContext()},this.getPixelRatio=function(){return Ce},this.setPixelRatio=function(N){N===void 0||N===Ce||(Ce=N,this.setSize(Ge,He,!1))},this.getSize=function(N){return N.set(Ge,He)},this.setSize=function(N,$,le=!0){if(Se.isPresenting){Qe("WebGLRenderer: Can't change size while VR device is presenting.");return}Ge=N,He=$,t.width=Math.floor(N*Ce),t.height=Math.floor($*Ce),le===!0&&(t.style.width=N+"px",t.style.height=$+"px"),G!==null&&G.setSize(t.width,t.height),this.setViewport(0,0,N,$)},this.getDrawingBufferSize=function(N){return N.set(Ge*Ce,He*Ce).floor()},this.setDrawingBufferSize=function(N,$,le){Ge=N,He=$,Ce=le,t.width=Math.floor(N*le),t.height=Math.floor($*le),G!==null&&G.setSize(t.width,t.height),this.setViewport(0,0,N,$)},this.setEffects=function(N){if(E===On){ut("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(N){for(let $=0;$<N.length;$++)if(N[$].isOutputPass===!0){Qe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}G.setEffects(N||[])},this.getCurrentViewport=function(N){return N.copy(we)},this.getViewport=function(N){return N.copy(j)},this.setViewport=function(N,$,le,se){N.isVector4?j.set(N.x,N.y,N.z,N.w):j.set(N,$,le,se),Pe.viewport(we.copy(j).multiplyScalar(Yt()).round())},this.getScissor=function(N){return N.copy(ce)},this.setScissor=function(N,$,le,se){N.isVector4?ce.set(N.x,N.y,N.z,N.w):ce.set(N,$,le,se),Pe.scissor(Le.copy(ce).multiplyScalar(Yt()).round())},this.getScissorTest=function(){return pe},this.setScissorTest=function(N){Pe.setScissorTest(pe=N)},this.setOpaqueSort=function(N){de=N},this.setTransparentSort=function(N){oe=N},this.getClearColor=function(N){return N.copy(je.getClearColor())},this.setClearColor=function(){je.setClearColor(...arguments)},this.getClearAlpha=function(){return je.getClearAlpha()},this.setClearAlpha=function(){je.setClearAlpha(...arguments)},this.clear=function(N=!0,$=!0,le=!0){let se=0;if(N){let Y=!1;if(ie!==null){let Be=ie.texture.format;Y=b.has(Be)}if(Y){let Be=ie.texture.type,Ke=v.has(Be),ze=je.getClearColor(),Ve=je.getClearAlpha(),et=ze.r,ot=ze.g,wt=ze.b;Ke?(M[0]=et,M[1]=ot,M[2]=wt,M[3]=Ve,J.clearBufferuiv(J.COLOR,0,M)):(R[0]=et,R[1]=ot,R[2]=wt,R[3]=Ve,J.clearBufferiv(J.COLOR,0,R))}else se|=J.COLOR_BUFFER_BIT}$&&(se|=J.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),le&&(se|=J.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),se!==0&&J.clear(se)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(N){N.setRenderer(this),U=N},this.dispose=function(){t.removeEventListener("webglcontextlost",at,!1),t.removeEventListener("webglcontextrestored",Ze,!1),t.removeEventListener("webglcontextcreationerror",Fe,!1),G!==null&&G.dispose(),je.dispose(),ke.dispose(),ge.dispose(),dt.dispose(),nt.dispose(),O.dispose(),Te.dispose(),ae.dispose(),te.dispose(),Ue.dispose(),xe.dispose(),Se.dispose(),Se.removeEventListener("sessionstart",mr),Se.removeEventListener("sessionend",Kr),Di.stop()};function at(N){N.preventDefault(),xa("WebGLRenderer: Context Lost."),q=!0}function Ze(){xa("WebGLRenderer: Context Restored."),q=!1;let N=Pt.autoReset,$=Ne.enabled,le=Ne.autoUpdate,se=Ne.needsUpdate,Y=Ne.type;rt(),Pt.autoReset=N,Ne.enabled=$,Ne.autoUpdate=le,Ne.needsUpdate=se,Ne.type=Y}function Fe(N){ut("WebGLRenderer: A WebGL context could not be created. Reason: ",N.statusMessage)}function pt(N){let $=N.target;$.removeEventListener("dispose",pt),Zt($)}function Zt(N){kn(N),nt.remove(N)}function kn(N){let $=nt.get(N).programs;$!==void 0&&($.forEach(function(le){xe.releaseProgram(le)}),(N.isShaderMaterial||N.isNodeMaterial)&&xe.releaseShaderCache(N))}this.renderBufferDirect=function(N,$,le,se,Y,Be){$===null&&($=Bt);let Ke=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,ze=er(N,$,le,se,Y);Pe.setMaterial(se,Ke);let Ve=le.index,et=1;if(se.wireframe===!0){if(Ve=ae.getWireframeAttribute(le),Ve===void 0)return;et=2}let ot=le.drawRange,wt=le.attributes.position,$e=ot.start*et,bt=(ot.start+ot.count)*et;Be!==null&&($e=Math.max($e,Be.start*et),bt=Math.min(bt,(Be.start+Be.count)*et)),Ve!==null?($e=Math.max($e,0),bt=Math.min(bt,Ve.count)):wt!=null&&($e=Math.max($e,0),bt=Math.min(bt,wt.count));let jt=bt-$e;if(jt<0||jt===1/0)return;te.setup(Y,se,ze,le,Ve);let C,st=me;if(Ve!==null&&(C=F.get(Ve),st=ye,st.setIndex(C)),Y.isMesh)se.wireframe===!0?(Pe.setLineWidth(se.wireframeLinewidth*Yt()),st.setMode(J.LINES)):st.setMode(J.TRIANGLES);else if(Y.isLine){let gn=se.linewidth;gn===void 0&&(gn=1),Pe.setLineWidth(gn*Yt()),Y.isLineSegments?st.setMode(J.LINES):Y.isLineLoop?st.setMode(J.LINE_LOOP):st.setMode(J.LINE_STRIP)}else Y.isPoints?st.setMode(J.POINTS):Y.isSprite&&st.setMode(J.TRIANGLES);if(Y.isBatchedMesh)if(Gt.get("WEBGL_multi_draw"))st.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let gn=Y._multiDrawStarts,Xe=Y._multiDrawCounts,Qt=Y._multiDrawCount,It=Ve?F.get(Ve).bytesPerElement:1,Fi=nt.get(se).currentProgram.getUniforms();for(let _n=0;_n<Qt;_n++)Fi.setValue(J,"_gl_DrawID",_n),st.render(gn[_n]/It,Xe[_n])}else if(Y.isInstancedMesh)st.renderInstances($e,jt,Y.count);else if(le.isInstancedBufferGeometry){let gn=le._maxInstanceCount!==void 0?le._maxInstanceCount:1/0,Xe=Math.min(le.instanceCount,gn);st.renderInstances($e,jt,Xe)}else st.render($e,jt)};function qn(N,$,le,se){U!==null&&N.isNodeMaterial&&U.setObject(se,N),qe===!0&&_e.setState(N,le,!1),N.transparent===!0&&N.side===Un&&N.forceSinglePass===!1?(N.side=Sn,N.needsUpdate=!0,gr(N,$,se),N.side=Nn,N.needsUpdate=!0,gr(N,$,se),N.side=Un):gr(N,$,se)}this.compile=function(N,$,le=null){le===null&&(le=N),U!==null&&U.renderStart(N,$,le),P=ge.get(le),P.init($),T.push(P),le.traverseVisible(function(Y){Y.isLight&&Y.layers.test($.layers)&&(P.pushLight(Y),Y.castShadow&&P.pushShadow(Y))}),N!==le&&N.traverseVisible(function(Y){Y.isLight&&Y.layers.test($.layers)&&(P.pushLight(Y),Y.castShadow&&P.pushShadow(Y))}),P.setupLights(),U!==null&&U.updateLights(P.state.lightsArray),ct=this.localClippingEnabled,qe=_e.init(this.clippingPlanes,ct),qe===!0&&_e.setGlobalState(this.clippingPlanes,$),U!==null&&Ne.render(P.state.shadowsArray,le,$);let se=new Set;return N.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let Be=Y.material;if(Be)if(Array.isArray(Be))for(let Ke=0;Ke<Be.length;Ke++){let ze=Be[Ke];qn(ze,le,$,Y),se.add(ze)}else qn(Be,le,$,Y),se.add(Be)}),P=T.pop(),U!==null&&U.renderEnd(),se},this.compileAsync=function(N,$,le=null){let se=this.compile(N,$,le);return new Promise(Y=>{function Be(){if(se.forEach(function(Ke){let Ve=nt.get(Ke).currentProgram;(Ve===void 0||Ve.isReady())&&se.delete(Ke)}),se.size===0){Y(N);return}setTimeout(Be,10)}Gt.get("KHR_parallel_shader_compile")!==null?Be():setTimeout(Be,10)})};let js=null;function jr(N){js&&js(N)}function mr(){Di.stop()}function Kr(){Di.start()}let Di=new dm;Di.setAnimationLoop(jr),typeof self<"u"&&Di.setContext(self),this.setAnimationLoop=function(N){js=N,Se.setAnimationLoop(N),N===null?Di.stop():Di.start()},Se.addEventListener("sessionstart",mr),Se.addEventListener("sessionend",Kr),this.render=function(N,$){if($!==void 0&&$.isCamera!==!0){ut("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(q===!0)return;U!==null&&U.renderStart(N,$);let le=Se.enabled===!0&&Se.isPresenting===!0,se=G!==null&&(ie===null||le)&&G.begin(B,ie);if(N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),Se.enabled===!0&&Se.isPresenting===!0&&(G===null||G.isCompositing()===!1)&&(Se.cameraAutoUpdate===!0&&Se.updateCamera($),$=Se.getCamera()),N.isScene===!0&&N.onBeforeRender(B,N,$,ie),P=ge.get(N,T.length),P.init($),P.state.textureUnits=dt.getTextureUnits(),T.push(P),mt.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),$.isArrayCamera?Oe.setFromArrayCamera($):Ie.setFromProjectionMatrix(mt,Jn,$.reversedDepth),ct=this.localClippingEnabled,qe=_e.init(this.clippingPlanes,ct),L=ke.get(N,S.length),L.init(),S.push(L),this.info.render.frame++,Se.enabled===!0&&Se.isPresenting===!0){let Ke=B.xr.getDepthSensingMesh();Ke!==null&&Ks(Ke,$,-1/0,B.sortObjects)}Ks(N,$,0,B.sortObjects),L.finish(),U!==null&&U.updateLights(P.state.lightsArray),B.sortObjects===!0&&L.sort(de,oe),zt=Se.enabled===!1||Se.isPresenting===!1||Se.hasDepthSensing()===!1,zt&&je.addToRenderList(L,N),this.info.autoReset===!0&&this.info.reset(),qe===!0&&_e.beginShadows();let Y=P.state.shadowsArray;if(Ne.render(Y,N,$),qe===!0&&_e.endShadows(),(se&&G.hasRenderPass())===!1){let Ke=L.opaque,ze=L.transmissive;if(P.setupLights(),$.isArrayCamera){let Ve=$.cameras;if(ze.length>0)for(let et=0,ot=Ve.length;et<ot;et++){let wt=Ve[et];$s(Ke,ze,N,wt)}zt&&je.render(N);for(let et=0,ot=Ve.length;et<ot;et++){let wt=Ve[et];co(L,N,wt,wt.viewport)}}else ze.length>0&&$s(Ke,ze,N,$),zt&&je.render(N),co(L,N,$)}ie!==null&&X===0&&(dt.updateMultisampleRenderTarget(ie),dt.updateRenderTargetMipmap(ie)),se&&G.end(B),N.isScene===!0&&N.onAfterRender(B,N,$),te.resetDefaultState(),ne=-1,ue=null,T.pop(),T.length>0?(P=T[T.length-1],dt.setTextureUnits(P.state.textureUnits),qe===!0&&_e.setGlobalState(B.clippingPlanes,P.state.camera)):P=null,S.pop(),S.length>0?L=S[S.length-1]:L=null,U!==null&&U.renderEnd()};function Ks(N,$,le,se){if(N.visible===!1)return;if(N.layers.test($.layers)){if(N.isGroup)le=N.renderOrder;else if(N.isLOD)N.autoUpdate===!0&&N.update($);else if(N.isLight)P.pushLight(N),N.castShadow&&P.pushShadow(N);else if(N.isSprite){let Ke=$.isArrayCamera?Oe:Ie;if(!N.frustumCulled||N.intersectsFrustum(Ke)){se&&lt.setFromMatrixPosition(N.matrixWorld).applyMatrix4(mt);let ze=Te.update(N),Ve=N.material;Ve.visible&&L.push(N,ze,Ve,le,lt.z,null,$)}}else if(N.isMesh||N.isLine||N.isPoints){let Ke=$.isArrayCamera?Oe:Ie;if(!N.frustumCulled||N.intersectsFrustum(Ke)){let ze=Te.update(N),Ve=N.material;if(se&&(N.boundingSphere!==void 0?(N.boundingSphere===null&&N.computeBoundingSphere(),lt.copy(N.boundingSphere.center)):(ze.boundingSphere===null&&ze.computeBoundingSphere(),lt.copy(ze.boundingSphere.center)),lt.applyMatrix4(N.matrixWorld).applyMatrix4(mt)),Array.isArray(Ve)){let et=ze.groups;for(let ot=0,wt=et.length;ot<wt;ot++){let $e=et[ot],bt=Ve[$e.materialIndex];bt&&bt.visible&&L.push(N,ze,bt,le,lt.z,$e,$)}}else Ve.visible&&L.push(N,ze,Ve,le,lt.z,null,$)}}}let Be=N.children;for(let Ke=0,ze=Be.length;Ke<ze;Ke++)Ks(Be[Ke],$,le,se)}function co(N,$,le,se){let{opaque:Y,transmissive:Be,transparent:Ke}=N;P.setupLightsView(le),qe===!0&&_e.setGlobalState(B.clippingPlanes,le),se&&Pe.viewport(we.copy(se)),Y.length>0&&$r(Y,$,le),Be.length>0&&$r(Be,$,le),Ke.length>0&&$r(Ke,$,le),Pe.buffers.depth.setTest(!0),Pe.buffers.depth.setMask(!0),Pe.buffers.color.setMask(!0),Pe.setPolygonOffset(!1)}function $s(N,$,le,se){if((le.isScene===!0?le.overrideMaterial:null)!==null)return;if(P.state.transmissionRenderTarget[se.id]===void 0){let $e=Gt.has("EXT_color_buffer_half_float")||Gt.has("EXT_color_buffer_float");P.state.transmissionRenderTarget[se.id]=new Gn(1,1,{generateMipmaps:!0,type:$e?ui:On,minFilter:Ti,samples:Math.max(4,kt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:yt.workingColorSpace})}let Be=P.state.transmissionRenderTarget[se.id],Ke=se.viewport||we;Be.setSize(Ke.z*B.transmissionResolutionScale,Ke.w*B.transmissionResolutionScale);let ze=B.getRenderTarget(),Ve=B.getActiveCubeFace(),et=B.getActiveMipmapLevel();B.setRenderTarget(Be),B.getClearColor(he),Ee=B.getClearAlpha(),Ee<1&&B.setClearColor(16777215,.5),B.clear(),zt&&je.render(le);let ot=B.toneMapping;B.toneMapping=Ei;let wt=se.viewport;if(se.viewport!==void 0&&(se.viewport=void 0),P.setupLightsView(se),qe===!0&&_e.setGlobalState(B.clippingPlanes,se),$r(N,le,se),dt.updateMultisampleRenderTarget(Be),dt.updateRenderTargetMipmap(Be),Gt.has("WEBGL_multisampled_render_to_texture")===!1){let $e=!1;for(let bt=0,jt=$.length;bt<jt;bt++){let C=$[bt],{object:st,geometry:gn,material:Xe,group:Qt}=C;if(Xe.side===Un&&st.layers.test(se.layers)){let It=Xe.side;Xe.side=Sn,Xe.needsUpdate=!0,lo(st,le,se,gn,Xe,Qt),Xe.side=It,Xe.needsUpdate=!0,$e=!0}}$e===!0&&(dt.updateMultisampleRenderTarget(Be),dt.updateRenderTargetMipmap(Be))}B.setRenderTarget(ze,Ve,et),B.setClearColor(he,Ee),wt!==void 0&&(se.viewport=wt),B.toneMapping=ot}function $r(N,$,le){let se=$.isScene===!0?$.overrideMaterial:null;for(let Y=0,Be=N.length;Y<Be;Y++){let Ke=N[Y],{object:ze,geometry:Ve,group:et}=Ke,ot=Ke.material;ot.allowOverride===!0&&se!==null&&(ot=se),ze.layers.test(le.layers)&&lo(ze,$,le,Ve,ot,et)}}function lo(N,$,le,se,Y,Be){U!==null&&Y.isNodeMaterial&&U.setObject(N,Y),N.onBeforeRender(B,$,le,se,Y,Be),N.modelViewMatrix.multiplyMatrices(le.matrixWorldInverse,N.matrixWorld),N.normalMatrix.getNormalMatrix(N.modelViewMatrix),Y.onBeforeRender(B,$,le,se,N,Be),Y.transparent===!0&&Y.side===Un&&Y.forceSinglePass===!1?(Y.side=Sn,Y.needsUpdate=!0,B.renderBufferDirect(le,$,se,Y,N,Be),Y.side=Nn,Y.needsUpdate=!0,B.renderBufferDirect(le,$,se,Y,N,Be),Y.side=Un):B.renderBufferDirect(le,$,se,Y,N,Be),N.onAfterRender(B,$,le,se,Y,Be)}function uo(N){let $=0;for(let le of N)le.texture!==null&&$++;return $}function gr(N,$,le){$.isScene!==!0&&($=Bt);let se=nt.get(N),Y=P.state.lights,Be=P.state.shadowsArray,Ke=Y.state.version,ze=xe.getParameters(N,Y.state,Be,$,le,P.state.lightProbeGridArray),Ve=xe.getProgramCacheKey(ze),et=se.programs;se.environment=N.isMeshStandardMaterial||N.isMeshLambertMaterial||N.isMeshPhongMaterial?$.environment:null,se.fog=$.fog;let ot=N.isMeshStandardMaterial||N.isMeshLambertMaterial&&!N.envMap||N.isMeshPhongMaterial&&!N.envMap;se.envMap=O.get(N.envMap||se.environment,ot),se.envMapRotation=se.environment!==null&&N.envMap===null?$.environmentRotation:N.envMapRotation,et===void 0&&(N.addEventListener("dispose",pt),et=new Map,se.programs=et,se.programVariants=new Map);let wt=et.get(Ve);if(wt!==void 0){if(se.currentProgram===wt&&se.lightsStateVersion===Ke)return Ys(N,ze),wt}else ze.uniforms=xe.getUniforms(N),U!==null&&N.isNodeMaterial&&U.build(N,le,ze),N.onBeforeCompile(ze,B),wt=xe.acquireProgram(ze,Ve),et.set(Ve,wt),se.uniforms=ze.uniforms;let $e=se.uniforms;return(!N.isShaderMaterial&&!N.isRawShaderMaterial||N.clipping===!0)&&($e.clippingPlanes=_e.uniform),Ys(N,ze),se.needsLights=tr(N),se.lightsStateVersion=Ke,se.needsLights&&($e.ambientLightColor.value=Y.state.ambient,$e.sunLights.value=Y.state.sun,$e.sunLightShadows.value=Y.state.sunShadow,$e.directionalLights.value=Y.state.directional,$e.directionalLightShadows.value=Y.state.directionalShadow,$e.spotLights.value=Y.state.spot,$e.spotLightShadows.value=Y.state.spotShadow,$e.rectAreaLights.value=Y.state.rectArea,$e.ltc_1.value=Y.state.rectAreaLTC1,$e.ltc_2.value=Y.state.rectAreaLTC2,$e.pointLights.value=Y.state.point,$e.pointLightShadows.value=Y.state.pointShadow,$e.hemisphereLights.value=Y.state.hemi,$e.sunShadowMatrix.value=Y.state.sunShadowMatrix,$e.sunShadowCascade.value=Y.state.sunShadowCascade,$e.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,$e.spotLightMatrix.value=Y.state.spotLightMatrix,$e.spotLightMap.value=Y.state.spotLightMap,$e.pointShadowMatrix.value=Y.state.pointShadowMatrix),se.numLightProbeGrids=uo(P.state.lightProbeGridArray),se.currentProgram=wt,se.uniformsList=null,wt}function Nt(N,$,le,se,Y){let Be=nt.get(N),Ke=Be.currentProgram.id+","+se+","+Y,ze=Be.programVariants.get(Ke);return ze===void 0?(ze=gr(N,$,le),Be.programVariants.set(Ke,ze)):(Be.currentProgram=ze,Be.uniformsList=null,Be.outputColorSpace=se,Be.toneMapping=Y),ze}function ho(N){if(N.uniformsList===null){let $=N.currentProgram.getUniforms();N.uniformsList=zs.seqWithValue($.seq,N.uniforms)}return N.uniformsList}function Ys(N,$){let le=nt.get(N);le.outputColorSpace=$.outputColorSpace,le.batching=$.batching,le.batchingColor=$.batchingColor,le.instancing=$.instancing,le.instancingColor=$.instancingColor,le.instancingMorph=$.instancingMorph,le.skinning=$.skinning,le.morphTargets=$.morphTargets,le.morphNormals=$.morphNormals,le.morphColors=$.morphColors,le.morphTargetsCount=$.morphTargetsCount,le.numClippingPlanes=$.numClippingPlanes,le.numIntersection=$.numClipIntersection,le.vertexAlphas=$.vertexAlphas,le.vertexTangents=$.vertexTangents,le.toneMapping=$.toneMapping}function er(N,$,le,se,Y){$.isScene!==!0&&($=Bt),dt.resetTextureUnits();let Be=$.fog,Ke=se.isMeshStandardMaterial||se.isMeshLambertMaterial||se.isMeshPhongMaterial?$.environment:null,ze=ie===null?B.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:yt.workingColorSpace,Ve=se.isMeshStandardMaterial||se.isMeshLambertMaterial&&!se.envMap||se.isMeshPhongMaterial&&!se.envMap,et=O.get(se.envMap||Ke,Ve),ot=se.vertexColors===!0&&!!le.attributes.color&&le.attributes.color.itemSize===4,wt=!!le.attributes.tangent&&(!!se.normalMap||se.anisotropy>0),$e=!!le.morphAttributes.position,bt=!!le.morphAttributes.normal,jt=!!le.morphAttributes.color,C=Ei;se.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(C=B.toneMapping);let st=le.morphAttributes.position||le.morphAttributes.normal||le.morphAttributes.color,gn=st!==void 0?st.length:0,Xe=nt.get(se),Qt=P.state.lights;if(qe===!0&&(ct===!0||N!==ue)){let Lt=N===ue&&se.id===ne;_e.setState(se,N,Lt)}let It=!1,Fi=!1;se.version===Xe.__version?Xe.needsLights&&Xe.lightsStateVersion!==Qt.state.version||Y.isBatchedMesh&&Xe.batching===!1||!Y.isBatchedMesh&&Xe.batching===!0||Y.isBatchedMesh&&Xe.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&Xe.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&Xe.instancing===!1||!Y.isInstancedMesh&&Xe.instancing===!0||Y.isSkinnedMesh&&Xe.skinning===!1||!Y.isSkinnedMesh&&Xe.skinning===!0||Y.isInstancedMesh&&Xe.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Xe.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Xe.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Xe.instancingMorph===!1&&Y.morphTexture!==null||Xe.envMap!==et||se.fog===!0&&Xe.fog!==Be||Xe.numClippingPlanes!==void 0&&(Xe.numClippingPlanes!==_e.numPlanes||Xe.numIntersection!==_e.numIntersection)||Xe.vertexAlphas!==ot||Xe.vertexTangents!==wt||Xe.morphTargets!==$e||Xe.morphNormals!==bt||Xe.morphColors!==jt||Xe.morphTargetsCount!==gn||Xe.numLightProbeGrids!==uo(P.state.lightProbeGridArray)?It=!0:(Xe.outputColorSpace!==ze||Xe.toneMapping!==C)&&(Fi=!0):(It=!0,Xe.__version=se.version);let _n=Xe.currentProgram;(It===!0||Fi===!0)&&(_n=Fi===!0?Nt(se,$,Y,ze,C):gr(se,$,Y),U&&se.isNodeMaterial&&U.onUpdateProgram(se,_n,Xe));let Yr=!1,hi=!1,Ni=!1,At=_n.getUniforms(),nn=Xe.uniforms;if(Pe.useProgram(_n.program)&&(Yr=!0,hi=!0,Ni=!0),se.id!==ne&&(ne=se.id,hi=!0),Yr||ue!==N){Pe.buffers.depth.getReversed()&&N.reversedDepth!==!0&&(N._reversedDepth=!0,N.updateProjectionMatrix()),At.setValue(J,"projectionMatrix",N.projectionMatrix),At.setValue(J,"viewMatrix",N.matrixWorldInverse);let Vt=At.map.cameraPosition;Vt!==void 0&&Vt.setValue(J,Et.setFromMatrixPosition(N.matrixWorld)),kt.logarithmicDepthBuffer&&At.setValue(J,"logDepthBufFC",2/(Math.log(N.far+1)/Math.LN2)),(se.isMeshPhongMaterial||se.isMeshToonMaterial||se.isMeshLambertMaterial||se.isMeshBasicMaterial||se.isMeshStandardMaterial||se.isShaderMaterial)&&At.setValue(J,"isOrthographic",N.isOrthographicCamera===!0),ue!==N&&(ue=N,hi=!0,Ni=!0)}if(Xe.needsLights&&(Qt.state.sunShadowMap.length>0&&At.setValue(J,"sunShadowMap",Qt.state.sunShadowMap,dt),Qt.state.directionalShadowMap.length>0&&At.setValue(J,"directionalShadowMap",Qt.state.directionalShadowMap,dt),Qt.state.spotShadowMap.length>0&&At.setValue(J,"spotShadowMap",Qt.state.spotShadowMap,dt),Qt.state.pointShadowMap.length>0&&At.setValue(J,"pointShadowMap",Qt.state.pointShadowMap,dt)),Y.isSkinnedMesh){At.setOptional(J,Y,"bindMatrix"),At.setOptional(J,Y,"bindMatrixInverse");let Lt=Y.skeleton;Lt&&(Lt.boneTexture===null&&Lt.computeBoneTexture(),At.setValue(J,"boneTexture",Lt.boneTexture,dt))}Y.isBatchedMesh&&(At.setOptional(J,Y,"batchingTexture"),At.setValue(J,"batchingTexture",Y._matricesTexture,dt),At.setOptional(J,Y,"batchingIdTexture"),At.setValue(J,"batchingIdTexture",Y._indirectTexture,dt),At.setOptional(J,Y,"batchingColorTexture"),Y._colorsTexture!==null&&At.setValue(J,"batchingColorTexture",Y._colorsTexture,dt));let Dt=le.morphAttributes;if((Dt.position!==void 0||Dt.normal!==void 0||Dt.color!==void 0)&&W.update(Y,le,_n),(hi||Xe.receiveShadow!==Y.receiveShadow)&&(Xe.receiveShadow=Y.receiveShadow,At.setValue(J,"receiveShadow",Y.receiveShadow)),(se.isMeshStandardMaterial||se.isMeshLambertMaterial||se.isMeshPhongMaterial)&&se.envMap===null&&$.environment!==null&&(nn.envMapIntensity.value=$.environmentIntensity),nn.dfgLUT!==void 0&&(nn.dfgLUT.value=Ww()),hi){if(At.setValue(J,"toneMappingExposure",B.toneMappingExposure),Xe.needsLights&&Js(nn,Ni),Be&&se.fog===!0&&De.refreshFogUniforms(nn,Be),De.refreshMaterialUniforms(nn,se,Ce,He,P.state.transmissionRenderTarget[N.id]),Xe.needsLights&&Xe.numLightProbeGrids>0){let Lt=A,Vt=0;for(let Rn of P.state.lightProbeGridArray)Rn.texture!==null&&(Lt.textures[Vt]=Rn.texture,Lt.min[Vt]=Rn.boundingBox.min,Lt.max[Vt]=Rn.boundingBox.max,Lt.resolution[Vt]=Rn.resolution,Lt.intensity[Vt]=Rn.intensity,Vt++);for(let Rn in Lt)Lt[Rn].length=Vt;nn.probesSH.value=Lt.textures,nn.probesMin.value=Lt.min,nn.probesMax.value=Lt.max,nn.probesResolution.value=Lt.resolution,nn.probesIntensity.value=Lt.intensity}zs.upload(J,ho(Xe),nn,dt)}if(se.isShaderMaterial&&se.uniformsNeedUpdate===!0&&(zs.upload(J,ho(Xe),nn,dt),se.uniformsNeedUpdate=!1),se.isSpriteMaterial&&At.setValue(J,"center",Y.center),At.setValue(J,"modelViewMatrix",Y.modelViewMatrix),At.setValue(J,"normalMatrix",Y.normalMatrix),At.setValue(J,"modelMatrix",Y.matrixWorld),se.uniformsGroups!==void 0){let Lt=se.uniformsGroups;for(let Vt=0,Rn=Lt.length;Vt<Rn;Vt++){let nr=Lt[Vt];Ue.update(nr,_n),Ue.bind(nr,_n)}}return _n}function Js(N,$){N.ambientLightColor.needsUpdate=$,N.sunLights.needsUpdate=$,N.sunLightShadows.needsUpdate=$,N.directionalLights.needsUpdate=$,N.directionalLightShadows.needsUpdate=$,N.pointLights.needsUpdate=$,N.pointLightShadows.needsUpdate=$,N.spotLights.needsUpdate=$,N.spotLightShadows.needsUpdate=$,N.rectAreaLights.needsUpdate=$,N.hemisphereLights.needsUpdate=$}function tr(N){return N.isMeshLambertMaterial||N.isMeshToonMaterial||N.isMeshPhongMaterial||N.isMeshStandardMaterial||N.isShadowMaterial||N.isShaderMaterial&&N.lights===!0}this.getActiveCubeFace=function(){return K},this.getActiveMipmapLevel=function(){return X},this.getRenderTarget=function(){return ie},this.setRenderTargetTextures=function(N,$,le){let se=nt.get(N);se.__autoAllocateDepthBuffer=N.resolveDepthBuffer===!1,se.__autoAllocateDepthBuffer===!1&&(se.__useRenderToTexture=!1),nt.get(N.texture).__webglTexture=$,nt.get(N.depthTexture).__webglTexture=se.__autoAllocateDepthBuffer?void 0:le,se.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(N,$){let le=nt.get(N);le.__webglFramebuffer=$,le.__useDefaultFramebuffer=$===void 0},this.setRenderTarget=function(N,$=0,le=0){ie=N,K=$,X=le;let se=null,Y=!1,Be=!1;if(N){let ze=nt.get(N);if(ze.__useDefaultFramebuffer!==void 0){Pe.bindFramebuffer(J.FRAMEBUFFER,ze.__webglFramebuffer),we.copy(N.viewport),Le.copy(N.scissor),Ye=N.scissorTest,Pe.viewport(we),Pe.scissor(Le),Pe.setScissorTest(Ye),ne=-1;return}else if(ze.__webglFramebuffer===void 0)dt.setupRenderTarget(N);else if(ze.__hasExternalTextures)dt.rebindTextures(N,nt.get(N.texture).__webglTexture,nt.get(N.depthTexture).__webglTexture);else if(N.depthBuffer){let ot=N.depthTexture;if(ze.__boundDepthTexture!==ot){if(ot!==null&&nt.has(ot)&&(N.width!==ot.image.width||N.height!==ot.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");dt.setupDepthRenderbuffer(N)}}let Ve=N.texture;(Ve.isData3DTexture||Ve.isDataArrayTexture||Ve.isCompressedArrayTexture)&&(Be=!0);let et=nt.get(N).__webglFramebuffer;N.isWebGLCubeRenderTarget?(Array.isArray(et[$])?se=et[$][le]:se=et[$],Y=!0):N.samples>0&&dt.useMultisampledRTT(N)===!1?se=nt.get(N).__webglMultisampledFramebuffer:Array.isArray(et)?se=et[le]:se=et,we.copy(N.viewport),Le.copy(N.scissor),Ye=N.scissorTest}else we.copy(j).multiplyScalar(Ce).round(),Le.copy(ce).multiplyScalar(Ce).round(),Ye=pe;if(le!==0&&(se=z),Pe.bindFramebuffer(J.FRAMEBUFFER,se)&&Pe.drawBuffers(N,se),Pe.viewport(we),Pe.scissor(Le),Pe.setScissorTest(Ye),Y){let ze=nt.get(N.texture);J.framebufferTexture2D(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+$,ze.__webglTexture,le)}else if(Be){let ze=$;for(let Ve=0;Ve<N.textures.length;Ve++){let et=nt.get(N.textures[Ve]);J.framebufferTextureLayer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+Ve,et.__webglTexture,le,ze)}}else if(N!==null&&le!==0){let ze=nt.get(N.texture);J.framebufferTexture2D(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,ze.__webglTexture,le)}ne=-1};function Zs(N){let $=nt.get(N);return($.__readFormat!==N.format||$.__readType!==N.type)&&($.__readFormat=N.format,$.__readType=N.type,$.__formatReadable=kt.textureFormatReadable(N.format),$.__typeReadable=kt.textureTypeReadable(N.type)),$}this.readRenderTargetPixels=function(N,$,le,se,Y,Be,Ke,ze=0){if(!(N&&N.isWebGLRenderTarget)){ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ve=nt.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&Ke!==void 0&&(Ve=Ve[Ke]),Array.isArray(Ve)&&(Ve=Ve[0]),Ve){let et=Pe.getBoundFramebuffer(J.READ_FRAMEBUFFER);Pe.bindFramebuffer(J.READ_FRAMEBUFFER,Ve);try{let ot=N.textures[ze],wt=ot.format,$e=ot.type;N.textures.length>1&&J.readBuffer(J.COLOR_ATTACHMENT0+ze);let bt=Zs(ot);if(bt.__formatReadable===!1){ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(bt.__typeReadable===!1){ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=N.width-se&&le>=0&&le<=N.height-Y&&J.readPixels($,le,se,Y,Q.convert(wt),Q.convert($e),Be)}finally{Pe.bindFramebuffer(J.READ_FRAMEBUFFER,et)}}},this.readRenderTargetPixelsAsync=async function(N,$,le,se,Y,Be,Ke,ze=0){if(!(N&&N.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ve=nt.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&Ke!==void 0&&(Ve=Ve[Ke]),Array.isArray(Ve)&&(Ve=Ve[0]),Ve)if($>=0&&$<=N.width-se&&le>=0&&le<=N.height-Y){let et=Pe.getBoundFramebuffer(J.READ_FRAMEBUFFER);Pe.bindFramebuffer(J.READ_FRAMEBUFFER,Ve);let ot=N.textures[ze],wt=ot.format,$e=ot.type;N.textures.length>1&&J.readBuffer(J.COLOR_ATTACHMENT0+ze);let bt=Zs(ot);if(bt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(bt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let jt=J.createBuffer();J.bindBuffer(J.PIXEL_PACK_BUFFER,jt),J.bufferData(J.PIXEL_PACK_BUFFER,Be.byteLength,J.STREAM_READ),J.readPixels($,le,se,Y,Q.convert(wt),Q.convert($e),0),J.bindBuffer(J.PIXEL_PACK_BUFFER,null),Pe.bindFramebuffer(J.READ_FRAMEBUFFER,et);let C=J.fenceSync(J.SYNC_GPU_COMMANDS_COMPLETE,0);return J.flush(),await Bp(J,C,4),J.bindBuffer(J.PIXEL_PACK_BUFFER,jt),J.getBufferSubData(J.PIXEL_PACK_BUFFER,0,Be),J.bindBuffer(J.PIXEL_PACK_BUFFER,null),J.deleteBuffer(jt),J.deleteSync(C),Be}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(N,$=null,le=0){let se=Math.pow(2,-le),Y=Math.floor(N.image.width*se),Be=Math.floor(N.image.height*se),Ke=$!==null?$.x:0,ze=$!==null?$.y:0;dt.setTexture2D(N,0),Pe.activeTexture(J.TEXTURE0),J.copyTexSubImage2D(J.TEXTURE_2D,le,0,0,Ke,ze,Y,Be),Pe.unbindTexture()},this.copyTextureToTexture=function(N,$,le=null,se=null,Y=0,Be=0){let Ke,ze,Ve,et,ot,wt,$e,bt,jt,C=N.isCompressedTexture?N.mipmaps[Be]:N.image;if(le!==null)Ke=le.max.x-le.min.x,ze=le.max.y-le.min.y,Ve=le.isBox3?le.max.z-le.min.z:1,et=le.min.x,ot=le.min.y,wt=le.isBox3?le.min.z:0;else{let At=Math.pow(2,-Y);Ke=Math.floor(N.width*At),ze=Math.floor(N.height*At),N.isDataArrayTexture?Ve=C.depth:N.isData3DTexture?Ve=Math.floor(C.depth*At):Ve=1,et=0,ot=0,wt=0}se!==null?($e=se.x,bt=se.y,jt=se.z):($e=0,bt=0,jt=0);let st=Q.convert($.format),gn=Q.convert($.type),Xe;$.isData3DTexture?(dt.setTexture3D($,0),Xe=J.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(dt.setTexture2DArray($,0),Xe=J.TEXTURE_2D_ARRAY):(dt.setTexture2D($,0),Xe=J.TEXTURE_2D),Pe.activeTexture(J.TEXTURE0),Pe.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,$.flipY),Pe.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),Pe.pixelStorei(J.UNPACK_ALIGNMENT,$.unpackAlignment);let Qt=Pe.getParameter(J.UNPACK_ROW_LENGTH),It=Pe.getParameter(J.UNPACK_IMAGE_HEIGHT),Fi=Pe.getParameter(J.UNPACK_SKIP_PIXELS),_n=Pe.getParameter(J.UNPACK_SKIP_ROWS),Yr=Pe.getParameter(J.UNPACK_SKIP_IMAGES);Pe.pixelStorei(J.UNPACK_ROW_LENGTH,C.width),Pe.pixelStorei(J.UNPACK_IMAGE_HEIGHT,C.height),Pe.pixelStorei(J.UNPACK_SKIP_PIXELS,et),Pe.pixelStorei(J.UNPACK_SKIP_ROWS,ot),Pe.pixelStorei(J.UNPACK_SKIP_IMAGES,wt);let hi=N.isDataArrayTexture||N.isData3DTexture,Ni=$.isDataArrayTexture||$.isData3DTexture;if(N.isDepthTexture){let At=nt.get(N),nn=nt.get($),Dt=nt.get(At.__renderTarget),Lt=nt.get(nn.__renderTarget);Pe.bindFramebuffer(J.READ_FRAMEBUFFER,Dt.__webglFramebuffer),Pe.bindFramebuffer(J.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer);for(let Vt=0;Vt<Ve;Vt++)hi&&(J.framebufferTextureLayer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,nt.get(N).__webglTexture,Y,wt+Vt),J.framebufferTextureLayer(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,nt.get($).__webglTexture,Be,jt+Vt)),J.blitFramebuffer(et,ot,et+Ke,ot+ze,$e,bt,$e+Ke,bt+ze,J.DEPTH_BUFFER_BIT,J.NEAREST);Pe.bindFramebuffer(J.READ_FRAMEBUFFER,null),Pe.bindFramebuffer(J.DRAW_FRAMEBUFFER,null)}else if(Y!==0||N.isRenderTargetTexture||nt.has(N)){let At=nt.get(N),nn=nt.get($);Pe.bindFramebuffer(J.READ_FRAMEBUFFER,V),Pe.bindFramebuffer(J.DRAW_FRAMEBUFFER,H);for(let Dt=0;Dt<Ve;Dt++)hi?J.framebufferTextureLayer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,At.__webglTexture,Y,wt+Dt):J.framebufferTexture2D(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,At.__webglTexture,Y),Ni?J.framebufferTextureLayer(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,nn.__webglTexture,Be,jt+Dt):J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,nn.__webglTexture,Be),Y!==0?J.blitFramebuffer(et,ot,et+Ke,ot+ze,$e,bt,$e+Ke,bt+ze,J.COLOR_BUFFER_BIT,J.NEAREST):Ni?J.copyTexSubImage3D(Xe,Be,$e,bt,jt+Dt,et,ot,Ke,ze):J.copyTexSubImage2D(Xe,Be,$e,bt,et,ot,Ke,ze);Pe.bindFramebuffer(J.READ_FRAMEBUFFER,null),Pe.bindFramebuffer(J.DRAW_FRAMEBUFFER,null)}else Ni?N.isDataTexture||N.isData3DTexture?J.texSubImage3D(Xe,Be,$e,bt,jt,Ke,ze,Ve,st,gn,C.data):$.isCompressedArrayTexture?J.compressedTexSubImage3D(Xe,Be,$e,bt,jt,C.width,C.height,Ve,st,C.data):J.texSubImage3D(Xe,Be,$e,bt,jt,Ke,ze,Ve,st,gn,C):N.isDataTexture?J.texSubImage2D(J.TEXTURE_2D,Be,$e,bt,Ke,ze,st,gn,C.data):N.isCompressedTexture?J.compressedTexSubImage2D(J.TEXTURE_2D,Be,$e,bt,C.width,C.height,st,C.data):J.texSubImage2D(J.TEXTURE_2D,Be,$e,bt,Ke,ze,st,gn,C);Pe.pixelStorei(J.UNPACK_ROW_LENGTH,Qt),Pe.pixelStorei(J.UNPACK_IMAGE_HEIGHT,It),Pe.pixelStorei(J.UNPACK_SKIP_PIXELS,Fi),Pe.pixelStorei(J.UNPACK_SKIP_ROWS,_n),Pe.pixelStorei(J.UNPACK_SKIP_IMAGES,Yr),Be===0&&$.generateMipmaps===!0&&$.mipmapsAutoUpdate===!0&&J.generateMipmap(Xe),Pe.unbindTexture()},this.initRenderTarget=function(N){nt.get(N).__webglFramebuffer===void 0&&dt.setupRenderTarget(N)},this.initTexture=function(N){N.isCubeTexture?dt.setTextureCube(N,0):N.isData3DTexture?dt.setTexture3D(N,0):N.isDataArrayTexture||N.isCompressedArrayTexture?dt.setTexture2DArray(N,0):dt.setTexture2D(N,0),Pe.unbindTexture()},this.resetState=function(){K=0,X=0,ie=null,Pe.reset(),te.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=yt._getDrawingBufferColorSpace(e),t.unpackColorSpace=yt._getUnpackColorSpace()}};var ao=new ee;function ei(i,e,t,n,r,s){let c=2*Math.PI*r/4,l=Math.max(s-2*r,0),u=Math.PI/4;ao.copy(e),ao[n]=0,ao.normalize();let h=.5*c/(c+l),f=1-ao.angleTo(i)/u;return Math.sign(ao[t])===1?f*h:l/(c+l)+h+h*(1-f)}var qr=class i extends fn{constructor(e=1,t=1,n=1,r=2,s=.1){let c=r*2+1;if(s=Math.min(e/2,t/2,n/2,s),super(1,1,1,c,c,c),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:r,radius:s},c===1)return;let l=this.toNonIndexed();this.index=null,this.attributes.position=l.attributes.position,this.attributes.normal=l.attributes.normal,this.attributes.uv=l.attributes.uv;let u=new ee,h=new ee,f=new ee(e,t,n).divideScalar(2).subScalar(s),m=this.attributes.position.array,g=this.attributes.normal.array,_=this.attributes.uv.array,y=m.length/6,E=new ee,b=.5/c;for(let v=0,M=0;v<m.length;v+=3,M+=2)switch(u.fromArray(m,v),h.copy(u),h.x-=Math.sign(h.x)*b,h.y-=Math.sign(h.y)*b,h.z-=Math.sign(h.z)*b,h.normalize(),m[v+0]=f.x*Math.sign(u.x)+h.x*s,m[v+1]=f.y*Math.sign(u.y)+h.y*s,m[v+2]=f.z*Math.sign(u.z)+h.z*s,g[v+0]=h.x,g[v+1]=h.y,g[v+2]=h.z,Math.floor(v/y)){case 0:E.set(1,0,0),_[M+0]=ei(E,h,"z","y",s,n),_[M+1]=1-ei(E,h,"y","z",s,t);break;case 1:E.set(-1,0,0),_[M+0]=1-ei(E,h,"z","y",s,n),_[M+1]=1-ei(E,h,"y","z",s,t);break;case 2:E.set(0,1,0),_[M+0]=1-ei(E,h,"x","z",s,e),_[M+1]=ei(E,h,"z","x",s,n);break;case 3:E.set(0,-1,0),_[M+0]=1-ei(E,h,"x","z",s,e),_[M+1]=1-ei(E,h,"z","x",s,n);break;case 4:E.set(0,0,1),_[M+0]=1-ei(E,h,"x","y",s,e),_[M+1]=1-ei(E,h,"y","x",s,t);break;case 5:E.set(0,0,-1),_[M+0]=ei(E,h,"x","y",s,e),_[M+1]=1-ei(E,h,"y","x",s,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var wl=class extends Dr{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new fn;e.deleteAttribute("uv");let t=new xn({side:Sn}),n=new xn,r=new Or(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let s=new Ft(e,t);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);let c=new Wn(e,n,6),l=new $t;l.position.set(-10.906,2.009,1.846),l.rotation.set(0,-.195,0),l.scale.set(2.328,7.905,4.651),l.updateMatrix(),c.setMatrixAt(0,l.matrix),l.position.set(-5.607,-.754,-.758),l.rotation.set(0,.994,0),l.scale.set(1.97,1.534,3.955),l.updateMatrix(),c.setMatrixAt(1,l.matrix),l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),l.updateMatrix(),c.setMatrixAt(2,l.matrix),l.position.set(-2.017,.018,6.124),l.rotation.set(0,.333,0),l.scale.set(2.002,4.566,2.064),l.updateMatrix(),c.setMatrixAt(3,l.matrix),l.position.set(2.291,-.756,-2.621),l.rotation.set(0,-.286,0),l.scale.set(1.546,1.552,1.496),l.updateMatrix(),c.setMatrixAt(4,l.matrix),l.position.set(-2.193,-.369,-5.547),l.rotation.set(0,.516,0),l.scale.set(3.875,3.487,2.986),l.updateMatrix(),c.setMatrixAt(5,l.matrix),this.add(c);let u=new Ft(e,Ws(50));u.position.set(-16.116,14.37,8.208),u.scale.set(.1,2.428,2.739),this.add(u);let h=new Ft(e,Ws(50));h.position.set(-16.109,18.021,-8.207),h.scale.set(.1,2.425,2.751),this.add(h);let f=new Ft(e,Ws(17));f.position.set(14.904,12.198,-1.832),f.scale.set(.15,4.265,6.331),this.add(f);let m=new Ft(e,Ws(43));m.position.set(-.462,8.89,14.52),m.scale.set(4.38,5.441,.088),this.add(m);let g=new Ft(e,Ws(20));g.position.set(3.235,11.486,-12.541),g.scale.set(2.5,2,.1),this.add(g);let _=new Ft(e,Ws(100));_.position.set(0,20,0),_.scale.set(1,.1,1),this.add(_)}dispose(){super.dispose();let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Ws(i){return new Na({color:0,emissive:16777215,emissiveIntensity:i})}var qw=new Float64Array(1),HA=new Int32Array(qw.buffer);function Th(i,e){if(e===nh)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===ks||e===eo){let t=i.getIndex();if(t===null){let s=[],c=i.getAttribute("position");if(c!==void 0){for(let l=0;l<c.count;l++)s.push(l);i.setIndex(s),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,r=[];if(e===ks)for(let s=1;s<=n;s++)r.push(t.getX(0)),r.push(t.getX(s)),r.push(t.getX(s+1));else for(let s=0;s<n;s++)s%2===0?(r.push(t.getX(s)),r.push(t.getX(s+1)),r.push(t.getX(s+2))):(r.push(t.getX(s+2)),r.push(t.getX(s+1)),r.push(t.getX(s)));return r.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(r),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function wm(i){let e=new Map,t=new Map,n=i.clone();return Em(i,n,function(r,s){e.set(s,r),t.set(r,s)}),n.traverse(function(r){if(!r.isSkinnedMesh)return;let s=r,c=e.get(r),l=c.skeleton.bones;s.skeleton=c.skeleton.clone(),s.bindMatrix.copy(c.bindMatrix),s.skeleton.bones=l.map(function(u){return t.get(u)}),s.bind(s.skeleton,s.bindMatrix)}),n}function Em(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)Em(i.children[n],e.children[n],t)}var El=class extends wi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Dh(t)}),this.register(function(t){return new Fh(t)}),this.register(function(t){return new Nh(t)}),this.register(function(t){return new Wh(t)}),this.register(function(t){return new qh(t)}),this.register(function(t){return new Xh(t)}),this.register(function(t){return new Oh(t)}),this.register(function(t){return new kh(t)}),this.register(function(t){return new Bh(t)}),this.register(function(t){return new zh(t)}),this.register(function(t){return new Lh(t)}),this.register(function(t){return new Gh(t)}),this.register(function(t){return new Uh(t)}),this.register(function(t){return new Vh(t)}),this.register(function(t){return new Hh(t)}),this.register(function(t){return new Ph(t)}),this.register(function(t){return new Tl(t,Mt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Tl(t,Mt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new jh(t)})}load(e,t,n,r){let s=this,c;if(this.resourcePath!=="")c=this.resourcePath;else if(this.path!==""){let h=Ji.extractUrlBase(e);c=Ji.resolveURL(h,this.path)}else c=Ji.extractUrlBase(e);this.manager.itemStart(e);let l=function(h){r?r(h):console.error(h),s.manager.itemError(e),s.manager.itemEnd(e)},u=new Is(this.manager);u.setPriority(this.priority),u.setCache(this.cache),u.setPath(this.path),u.setResponseType("arraybuffer"),u.setRequestHeader(this.requestHeader),u.setWithCredentials(this.withCredentials),u.load(e,function(h){try{s.parse(h,c,function(f){t(f),s.manager.itemEnd(e)},l)}catch(f){l(f)}},n,l)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let s,c={},l={},u=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(u.decode(new Uint8Array(e,0,4))===Pm){try{c[Mt.KHR_BINARY_GLTF]=new Kh(e)}catch(m){r&&r(m);return}s=JSON.parse(c[Mt.KHR_BINARY_GLTF].content)}else s=JSON.parse(u.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){r&&r(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let h=new td(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});h.fileLoader.setRequestHeader(this.requestHeader);for(let f=0;f<this.pluginCallbacks.length;f++){let m=this.pluginCallbacks[f](h);m.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),l[m.name]=m,c[m.name]=!0}if(s.extensionsUsed)for(let f=0;f<s.extensionsUsed.length;++f){let m=s.extensionsUsed[f],g=s.extensionsRequired||[];switch(m){case Mt.KHR_MATERIALS_UNLIT:c[m]=new Ih;break;case Mt.KHR_DRACO_MESH_COMPRESSION:c[m]=new $h(s,this.dracoLoader);break;case Mt.KHR_TEXTURE_TRANSFORM:c[m]=new Yh;break;case Mt.KHR_MESH_QUANTIZATION:c[m]=new Jh;break;default:g.indexOf(m)>=0&&l[m]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+m+'".')}}h.setExtensions(c),h.setPlugins(l),h.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,s){n.parse(e,t,r,s)})}};function Xw(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function Jt(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var Mt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Ph=class{constructor(e){this.parser=e,this.name=Mt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let s=t[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,r=t.cache.get(n);if(r)return r;let s=t.json,u=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e],h,f=new Je(16777215);u.color!==void 0&&f.setRGB(u.color[0],u.color[1],u.color[2],Pn);let m=u.range!==void 0?u.range:0;switch(u.type){case"directional":h=new Br(f),h.target.position.set(0,0,-1),h.add(h.target);break;case"point":h=new Or(f),h.distance=m;break;case"spot":h=new Ga(f),h.distance=m,u.spot=u.spot||{},u.spot.innerConeAngle=u.spot.innerConeAngle!==void 0?u.spot.innerConeAngle:0,u.spot.outerConeAngle=u.spot.outerConeAngle!==void 0?u.spot.outerConeAngle:Math.PI/4,h.angle=u.spot.outerConeAngle,h.penumbra=1-u.spot.innerConeAngle/u.spot.outerConeAngle,h.target.position.set(0,0,-1),h.add(h.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+u.type)}return h.position.set(0,0,0),Ii(h,u),u.intensity!==void 0&&(h.intensity=u.intensity),h.name=t.createUniqueName(u.name||"light_"+e),r=Promise.resolve(h),t.cache.add(n,r),r}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,s=n.json.nodes[e],l=(s.extensions&&s.extensions[this.name]||{}).light;return l===void 0?null:this._loadLight(l).then(function(u){return n._getNodeRef(t.cache,l,u)})}},Ih=class{constructor(){this.name=Mt.KHR_MATERIALS_UNLIT}getMaterialType(){return Tn}extendParams(e,t,n){let r=[];e.color=new Je(1,1,1),e.opacity=1;let s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let c=s.baseColorFactor;e.color.setRGB(c[0],c[1],c[2],Pn),e.opacity=c[3]}s.baseColorTexture!==void 0&&r.push(n.assignTexture(e,"map",s.baseColorTexture,cn))}return Promise.all(r)}},Lh=class{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Jt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Dh=class{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Jt(this.parser,e,this.name)!==null?In:null}extendMaterialParams(e,t){let n=Jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&r.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(r.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let s=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new it(s,s)}return Promise.all(r)}},Fh=class{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Jt(this.parser,e,this.name)!==null?In:null}extendMaterialParams(e,t){let n=Jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(r)}},Nh=class{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Jt(this.parser,e,this.name)!==null?In:null}extendMaterialParams(e,t){let n=Jt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},Uh=class{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Jt(this.parser,e,this.name)!==null?In:null}extendMaterialParams(e,t){let n=Jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&r.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(r)}},Oh=class{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_SHEEN}getMaterialType(e){return Jt(this.parser,e,this.name)!==null?In:null}extendMaterialParams(e,t){let n=Jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(t.sheenColor=new Je(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let s=n.sheenColorFactor;t.sheenColor.setRGB(s[0],s[1],s[2],Pn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&r.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,cn)),n.sheenRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(r)}},kh=class{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Jt(this.parser,e,this.name)!==null?In:null}extendMaterialParams(e,t){let n=Jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&r.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(r)}},Bh=class{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_VOLUME}getMaterialType(e){return Jt(this.parser,e,this.name)!==null?In:null}extendMaterialParams(e,t){let n=Jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let s=n.attenuationColor||[1,1,1];return t.attenuationColor=new Je().setRGB(s[0],s[1],s[2],Pn),Promise.all(r)}},zh=class{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_IOR}getMaterialType(e){return Jt(this.parser,e,this.name)!==null?In:null}extendMaterialParams(e,t){let n=Jt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Gh=class{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Jt(this.parser,e,this.name)!==null?In:null}extendMaterialParams(e,t){let n=Jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&r.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let s=n.specularColorFactor||[1,1,1];return t.specularColor=new Je().setRGB(s[0],s[1],s[2],Pn),n.specularColorTexture!==void 0&&r.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,cn)),Promise.all(r)}},Hh=class{constructor(e){this.parser=e,this.name=Mt.EXT_MATERIALS_BUMP}getMaterialType(e){return Jt(this.parser,e,this.name)!==null?In:null}extendMaterialParams(e,t){let n=Jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&r.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(r)}},Vh=class{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Jt(this.parser,e,this.name)!==null?In:null}extendMaterialParams(e,t){let n=Jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&r.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(r)}},Wh=class{constructor(e){this.parser=e,this.name=Mt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let s=r.extensions[this.name],c=t.options.ktx2Loader;if(!c){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,c)}},qh=class{constructor(e){this.parser=e,this.name=Mt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,r=n.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;let c=s.extensions[t],l=r.images[c.source],u=n.textureLoader;if(l.uri){let h=n.options.manager.getHandler(l.uri);h!==null&&(u=h)}return n.loadTextureImage(e,c.source,u)}},Xh=class{constructor(e){this.parser=e,this.name=Mt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,r=n.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;let c=s.extensions[t],l=r.images[c.source],u=n.textureLoader;if(l.uri){let h=n.options.manager.getHandler(l.uri);h!==null&&(u=h)}return n.loadTextureImage(e,c.source,u)}},Tl=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let r=n.extensions[this.name],s=this.parser.getDependency("buffer",r.buffer),c=this.parser.options.meshoptDecoder;if(!c||!c.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(l){let u=r.byteOffset||0,h=r.byteLength||0,f=r.count,m=r.byteStride,g=new Uint8Array(l,u,h);return c.decodeGltfBufferAsync?c.decodeGltfBufferAsync(f,m,g,r.mode,r.filter).then(function(_){return _.buffer}):c.ready.then(function(){let _=new ArrayBuffer(f*m);return c.decodeGltfBuffer(new Uint8Array(_),f,m,g,r.mode,r.filter),_})})}else return null}},jh=class{constructor(e){this.name=Mt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let h of r.primitives)if(h.mode!==ti.TRIANGLES&&h.mode!==ti.TRIANGLE_STRIP&&h.mode!==ti.TRIANGLE_FAN&&h.mode!==void 0)return null;let c=n.extensions[this.name].attributes,l=[],u={};for(let h in c)l.push(this.parser.getDependency("accessor",c[h]).then(f=>(u[h]=f,u[h])));return l.length<1?null:(l.push(this.parser.createNodeMesh(e)),Promise.all(l).then(h=>{let f=h.pop(),m=f.isGroup?f.children:[f],g=h[0].count,_=[];for(let y of m){let E=new ht,b=new ee,v=new an,M=new ee(1,1,1),R=new Wn(y.geometry,y.material,g);for(let L=0;L<g;L++)u.TRANSLATION&&b.fromBufferAttribute(u.TRANSLATION,L),u.ROTATION&&v.fromBufferAttribute(u.ROTATION,L),u.SCALE&&M.fromBufferAttribute(u.SCALE,L),R.setMatrixAt(L,E.compose(b,v,M));let A=null;for(let L in u)if(L==="_COLOR_0"){let P=u[L];R.instanceColor=new Vn(P.array,P.itemSize,P.normalized)}else if(L!=="TRANSLATION"&&L!=="ROTATION"&&L!=="SCALE"){if(A===null){let S=R.geometry;A=new on,A.name=S.name;for(let T in S.attributes)A.setAttribute(T,S.attributes[T]);for(let T in S.morphAttributes)A.morphAttributes[T]=S.morphAttributes[T];S.index!==null&&A.setIndex(S.index),A.morphTargetsRelative=S.morphTargetsRelative;for(let T of S.groups)A.addGroup(T.start,T.count,T.materialIndex);S.boundingBox!==null&&(A.boundingBox=S.boundingBox.clone()),S.boundingSphere!==null&&(A.boundingSphere=S.boundingSphere.clone()),A.drawRange.start=S.drawRange.start,A.drawRange.count=S.drawRange.count,A.userData=Object.assign({},S.userData),R.geometry=A}let P=u[L];A.setAttribute(L,new Vn(P.array,P.itemSize,P.normalized))}$t.prototype.copy.call(R,y),this.parser.assignFinalMaterial(R),_.push(R)}return f.isGroup?(f.clear(),f.add(..._),f):_[0]}))}},Pm="glTF",oo=12,Tm={JSON:1313821514,BIN:5130562},Kh=class{constructor(e){this.name=Mt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,oo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Pm)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let r=this.header.length-oo,s=new DataView(e,oo),c=0;for(;c<r;){let l=s.getUint32(c,!0);c+=4;let u=s.getUint32(c,!0);if(c+=4,u===Tm.JSON){let h=new Uint8Array(e,oo+c,l);this.content=n.decode(h)}else if(u===Tm.BIN){let h=oo+c;this.body=e.slice(h,h+l)}c+=l}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},$h=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Mt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,s=e.extensions[this.name].bufferView,c=e.extensions[this.name].attributes,l={},u={},h={};for(let f in c){let m=Qh[f]||f.toLowerCase();l[m]=c[f]}for(let f in e.attributes){let m=Qh[f]||f.toLowerCase();if(c[f]!==void 0){let g=n.accessors[e.attributes[f]],_=qs[g.componentType];h[m]=_.name,u[m]=g.normalized===!0}}return t.getDependency("bufferView",s).then(function(f){return new Promise(function(m,g){r.decodeDracoFile(f,function(_){for(let y in _.attributes){let E=_.attributes[y],b=u[y];b!==void 0&&(E.normalized=b)}m(_)},l,h,Pn,g)})})}},Yh=class{constructor(){this.name=Mt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),r=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*r,e.offset.x,-e.repeat.x*r,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Jh=class{constructor(){this.name=Mt.KHR_MESH_QUANTIZATION}},Al=class extends Mi{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r*3+r;for(let c=0;c!==r;c++)t[c]=n[s+c];return t}interpolate_(e,t,n,r){let s=this.resultBuffer,c=this.sampleValues,l=this.valueSize,u=l*2,h=l*3,f=r-t,m=(n-t)/f,g=m*m,_=g*m,y=e*h,E=y-h,b=-2*_+3*g,v=_-g,M=1-b,R=v-g+m;for(let A=0;A!==l;A++){let L=c[E+A+l],P=c[E+A+u]*f,S=c[y+A+l],T=c[y+A]*f;s[A]=M*L+R*P+b*S+v*T}return s}},jw=new an,Zh=class extends Al{interpolate_(e,t,n,r){let s=super.interpolate_(e,t,n,r);return jw.fromArray(s).normalize().toArray(s),s}},ti={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},qs={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Am={9728:Xt,9729:hn,9984:Us,9985:Lc,9986:ja,9987:Ti},Rm={33071:Yn,33648:gs,10497:cr},Ah={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Qh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},pr={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Kw={CUBICSPLINE:void 0,LINEAR:Ir,STEP:Pr},Rh={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function $w(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new xn({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Nn})),i.DefaultMaterial}function Xr(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Ii(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Yw(i,e,t){let n=!1,r=!1,s=!1;for(let h=0,f=e.length;h<f;h++){let m=e[h];if(m.POSITION!==void 0&&(n=!0),m.NORMAL!==void 0&&(r=!0),m.COLOR_0!==void 0&&(s=!0),n&&r&&s)break}if(!n&&!r&&!s)return Promise.resolve(i);let c=[],l=[],u=[];for(let h=0,f=e.length;h<f;h++){let m=e[h];if(n){let g=m.POSITION!==void 0?t.getDependency("accessor",m.POSITION):i.attributes.position;c.push(g)}if(r){let g=m.NORMAL!==void 0?t.getDependency("accessor",m.NORMAL):i.attributes.normal;l.push(g)}if(s){let g=m.COLOR_0!==void 0?t.getDependency("accessor",m.COLOR_0):i.attributes.color;u.push(g)}}return Promise.all([Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(h){let f=h[0],m=h[1],g=h[2];return n&&(i.morphAttributes.position=f),r&&(i.morphAttributes.normal=m),s&&(i.morphAttributes.color=g),i.morphTargetsRelative=!0,i})}function Jw(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,r=t.length;n<r;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Zw(i){let e,t=i.extensions&&i.extensions[Mt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Ch(t.attributes):e=i.indices+":"+Ch(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,r=i.targets.length;n<r;n++)e+=":"+Ch(i.targets[n]);return e}function Ch(i){let e="",t=Object.keys(i).sort();for(let n=0,r=t.length;n<r;n++)e+=t[n]+":"+i[t[n]]+";";return e}function ed(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Qw(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var eE=new ht,td=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Xw,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,r=-1,s=!1,c=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let l=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(l)===!0;let u=l.match(/Version\/(\d+)/);r=n&&u?parseInt(u[1],10):-1,s=l.indexOf("Firefox")>-1,c=s?l.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&r<17||s&&c<98?(this.textureLoader=new ka(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Ha(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Is(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(c){return c._markDefs&&c._markDefs()}),Promise.all(this._invokeAll(function(c){return c.beforeRoot&&c.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(c){let l={scene:c[0][r.scene||0],scenes:c[0],animations:c[1],cameras:c[2],asset:r.asset,parser:n,userData:{}};return Xr(s,l,r),Ii(l,r),Promise.all(n._invokeAll(function(u){return u.afterRoot&&u.afterRoot(l)})).then(function(){for(let u of l.scenes)u.updateMatrixWorld();e(l)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let r=0,s=t.length;r<s;r++){let c=t[r].joints;for(let l=0,u=c.length;l<u;l++)e[c[l]].isBone=!0}for(let r=0,s=e.length;r<s;r++){let c=e[r];c.mesh!==void 0&&(this._addNodeRef(this.meshCache,c.mesh),c.skin!==void 0&&(n[c.mesh].isSkinnedMesh=!0)),c.camera!==void 0&&this._addNodeRef(this.cameraCache,c.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),s=(c,l)=>{let u=this.associations.get(c);u!=null&&this.associations.set(l,u);for(let[h,f]of c.children.entries())s(f,l.children[h])};return s(n,r),r.name+="_instance_"+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let s=e(t[r]);s&&n.push(s)}return n}getDependency(e,t){let n=e+":"+t,r=this.cache.get(n);if(!r){switch(e){case"scene":r=this.loadScene(t);break;case"node":r=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":r=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":r=this.loadAccessor(t);break;case"bufferView":r=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":r=this.loadBuffer(t);break;case"material":r=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":r=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":r=this.loadSkin(t);break;case"animation":r=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!r)throw new Error("Unknown type: "+e);break}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(r.map(function(s,c){return n.getDependency(e,c)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Mt.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(s,c){n.load(Ji.resolveURL(t.uri,r.path),s,void 0,function(){c(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let r=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+r)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let c=Ah[r.type],l=qs[r.componentType],u=r.normalized===!0,h=new l(r.count*c);return Promise.resolve(new un(h,c,u))}let s=[];return r.bufferView!==void 0?s.push(this.getDependency("bufferView",r.bufferView)):s.push(null),r.sparse!==void 0&&(s.push(this.getDependency("bufferView",r.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",r.sparse.values.bufferView))),Promise.all(s).then(function(c){let l=c[0],u=Ah[r.type],h=qs[r.componentType],f=h.BYTES_PER_ELEMENT,m=f*u,g=r.byteOffset||0,_=r.bufferView!==void 0?n.bufferViews[r.bufferView].byteStride:void 0,y=r.normalized===!0,E,b;if(_&&_!==m){let v=Math.floor(g/_),M="InterleavedBuffer:"+r.bufferView+":"+r.componentType+":"+v+":"+r.count,R=t.cache.get(M);R||(E=new h(l,v*_,r.count*_/f),R=new Es(E,_/f),t.cache.add(M,R)),b=new Ts(R,u,g%_/f,y)}else l===null?E=new h(r.count*u):E=new h(l,g,r.count*u),b=new un(E,u,y);if(r.sparse!==void 0){let v=Ah.SCALAR,M=qs[r.sparse.indices.componentType],R=r.sparse.indices.byteOffset||0,A=r.sparse.values.byteOffset||0,L=new M(c[1],R,r.sparse.count*v),P=new h(c[2],A,r.sparse.count*u);l!==null&&(b=new un(b.array.slice(),b.itemSize,b.normalized)),b.normalized=!1;for(let S=0,T=L.length;S<T;S++){let G=L[S];if(b.setX(G,P[S*u]),u>=2&&b.setY(G,P[S*u+1]),u>=3&&b.setZ(G,P[S*u+2]),u>=4&&b.setW(G,P[S*u+3]),u>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}b.normalized=y}return b})}loadTexture(e){let t=this.json,n=this.options,s=t.textures[e].source,c=t.images[s],l=this.textureLoader;if(c.uri){let u=n.manager.getHandler(c.uri);u!==null&&(l=u)}return this.loadTextureImage(e,s,l)}loadTextureImage(e,t,n){let r=this,s=this.json,c=s.textures[e],l=s.images[t],u=(l.uri||l.bufferView)+":"+c.sampler;if(this.textureCache[u])return this.textureCache[u];let h=this.loadImageSource(t,n).then(function(f){f.flipY=!1,f.name=c.name||l.name||"",f.name===""&&typeof l.uri=="string"&&l.uri.startsWith("data:image/")===!1&&(f.name=l.uri);let g=(s.samplers||{})[c.sampler]||{};return f.magFilter=Am[g.magFilter]||hn,f.minFilter=Am[g.minFilter]||Ti,f.wrapS=Rm[g.wrapS]||cr,f.wrapT=Rm[g.wrapT]||cr,f.generateMipmaps=!f.isCompressedTexture&&f.minFilter!==Xt&&f.minFilter!==hn,r.associations.set(f,{textures:e}),f}).catch(function(){return null});return this.textureCache[u]=h,h}loadImageSource(e,t){let n=this,r=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(g=>g.clone());let c=r.images[e],l=self.URL||self.webkitURL,u=c.uri||"",h=!1,f;if(t.isKTX2Loader===!0&&c.bufferView!==void 0)f=n.getDependency("bufferView",c.bufferView).then(function(g){return new Promise(function(_,y){t.parse(g,_,y)})});else{if(c.bufferView!==void 0)u=n.getDependency("bufferView",c.bufferView).then(function(g){h=!0;let _=new Blob([g],{type:c.mimeType});return u=l.createObjectURL(_),u});else if(c.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");f=Promise.resolve(u).then(function(g){return new Promise(function(_,y){let E=_;t.isImageBitmapLoader===!0&&(E=function(b){let v=new dn(b);v.needsUpdate=!0,_(v)}),t.load(Ji.resolveURL(g,s.path),E,void 0,y)})})}let m=f.then(function(g){return h===!0&&l.revokeObjectURL(u),Ii(g,c),g.userData.mimeType=c.mimeType||Qw(c.uri),g}).catch(function(g){throw console.error("THREE.GLTFLoader: Couldn't load texture",u),g});return this.sourceCache[e]=m,m}assignTexture(e,t,n,r){let s=this;return this.getDependency("texture",n.index).then(function(c){if(!c)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(c=c.clone(),c.channel=n.texCoord),s.extensions[Mt.KHR_TEXTURE_TRANSFORM]){let l=n.extensions!==void 0?n.extensions[Mt.KHR_TEXTURE_TRANSFORM]:void 0;if(l){let u=s.associations.get(c);c=s.extensions[Mt.KHR_TEXTURE_TRANSFORM].extendTexture(c,l),s.associations.set(c,u)}}return r!==void 0&&(c.colorSpace=r),e[t]=c,c})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,c=t.attributes.normal===void 0;if(e.isPoints){let l="PointsMaterial:"+n.uuid,u=this.cache.get(l);u||(u=new Ps,En.prototype.copy.call(u,n),u.color.copy(n.color),u.map=n.map,u.sizeAttenuation=!1,this.cache.add(l,u)),n=u}else if(e.isLine){let l="LineBasicMaterial:"+n.uuid,u=this.cache.get(l);u||(u=new Cs,En.prototype.copy.call(u,n),u.color.copy(n.color),u.map=n.map,this.cache.add(l,u)),n=u}if(r||s||c){let l="ClonedMaterial:"+n.uuid+":";r&&(l+="derivative-tangents:"),s&&(l+="vertex-colors:"),c&&(l+="flat-shading:");let u=this.cache.get(l);u||(u=n.clone(),s&&(u.vertexColors=!0),c&&(u.flatShading=!0),r&&(u.normalScale&&(u.normalScale.y*=-1),u.clearcoatNormalScale&&(u.clearcoatNormalScale.y*=-1)),this.cache.add(l,u),this.associations.set(u,this.associations.get(n))),n=u}e.material=n}getMaterialType(){return xn}loadMaterial(e){let t=this,n=this.json,r=this.extensions,s=n.materials[e],c,l={},u=s.extensions||{},h=[];if(u[Mt.KHR_MATERIALS_UNLIT]){let m=r[Mt.KHR_MATERIALS_UNLIT];c=m.getMaterialType(),h.push(m.extendParams(l,s,t))}else{let m=s.pbrMetallicRoughness||{};if(l.color=new Je(1,1,1),l.opacity=1,Array.isArray(m.baseColorFactor)){let g=m.baseColorFactor;l.color.setRGB(g[0],g[1],g[2],Pn),l.opacity=g[3]}m.baseColorTexture!==void 0&&h.push(t.assignTexture(l,"map",m.baseColorTexture,cn)),l.metalness=m.metallicFactor!==void 0?m.metallicFactor:1,l.roughness=m.roughnessFactor!==void 0?m.roughnessFactor:1,m.metallicRoughnessTexture!==void 0&&(h.push(t.assignTexture(l,"metalnessMap",m.metallicRoughnessTexture)),h.push(t.assignTexture(l,"roughnessMap",m.metallicRoughnessTexture))),c=this._invokeOne(function(g){return g.getMaterialType&&g.getMaterialType(e)}),h.push(Promise.all(this._invokeAll(function(g){return g.extendMaterialParams&&g.extendMaterialParams(e,l)})))}s.doubleSided===!0&&(l.side=Un);let f=s.alphaMode||Rh.OPAQUE;if(f===Rh.BLEND?(l.transparent=!0,l.depthWrite=!1):(l.transparent=!1,f===Rh.MASK&&(l.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&c!==Tn&&(h.push(t.assignTexture(l,"normalMap",s.normalTexture)),l.normalScale=new it(1,1),s.normalTexture.scale!==void 0)){let m=s.normalTexture.scale;l.normalScale.set(m,m)}if(s.occlusionTexture!==void 0&&c!==Tn&&(h.push(t.assignTexture(l,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(l.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&c!==Tn){let m=s.emissiveFactor;l.emissive=new Je().setRGB(m[0],m[1],m[2],Pn)}return s.emissiveTexture!==void 0&&c!==Tn&&h.push(t.assignTexture(l,"emissiveMap",s.emissiveTexture,cn)),Promise.all(h).then(function(){let m=new c(l);return s.name&&(m.name=s.name),Ii(m,s),t.associations.set(m,{materials:e}),s.extensions&&Xr(r,m,s),m})}createUniqueName(e){let t=Wt.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){let n=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,n),t+"_"+n}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function s(l){return n[Mt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(l,t).then(function(u){return Cm(u,l,t)})}let c=[];for(let l=0,u=e.length;l<u;l++){let h=e[l],f=Zw(h),m=r[f];if(m)c.push(m.promise);else{let g;h.extensions&&h.extensions[Mt.KHR_DRACO_MESH_COMPRESSION]?g=s(h):g=Cm(new on,h,t),h.mode===ti.TRIANGLE_STRIP?g=g.then(_=>Th(_,eo)):h.mode===ti.TRIANGLE_FAN&&(g=g.then(_=>Th(_,ks))),r[f]={primitive:h,promise:g},c.push(g)}}return Promise.all(c)}loadMesh(e){let t=this,n=this.json,r=this.extensions,s=n.meshes[e],c=s.primitives,l=[];for(let u=0,h=c.length;u<h;u++){let f=c[u].material===void 0?$w(this.cache):this.getDependency("material",c[u].material);l.push(f)}return l.push(t.loadGeometries(c)),Promise.all(l).then(async function(u){let h=u.slice(0,u.length-1),f=u[u.length-1],m=[];for(let _=0,y=f.length;_<y;_++){let E=f[_],b=c[_],v,M=h[_];if(b.mode===ti.TRIANGLES||b.mode===ti.TRIANGLE_STRIP||b.mode===ti.TRIANGLE_FAN||b.mode===void 0){let R=s.isSkinnedMesh===!0,A=E.hasAttribute("skinIndex")&&E.hasAttribute("skinWeight");R&&A===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),v=R&&A?new Ma(E,M):new Ft(E,M),v.isSkinnedMesh===!0&&v.normalizeSkinWeights()}else if(b.mode===ti.LINES)v=new Ea(E,M);else if(b.mode===ti.LINE_STRIP)v=new Fr(E,M);else if(b.mode===ti.LINE_LOOP)v=new Ta(E,M);else if(b.mode===ti.POINTS)v=new Aa(E,M);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+b.mode);Object.keys(v.geometry.morphAttributes).length>0&&Jw(v,s),v.name=t.createUniqueName(s.name||"mesh_"+e),Ii(v,s),b.extensions&&Xr(r,v,b),t.assignFinalMaterial(v),m.push(v)}for(let _=0,y=m.length;_<y;_++)t.associations.set(m[_],{meshes:e,primitives:_});if(m.length===1)return s.extensions&&Xr(r,m[0],s),m[0];let g=new Kt;s.extensions&&Xr(r,g,s),t.associations.set(g,{meshes:e});for(let _=0,y=m.length;_<y;_++)g.add(m[_]);return g})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new ln(Bs.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type==="orthographic"&&(t=new kr(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Ii(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let r=0,s=t.joints.length;r<s;r++)n.push(this._loadNodeShallow(t.joints[r]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(r){let s=r.pop(),c=r,l=[],u=[];for(let h=0,f=c.length;h<f;h++){let m=c[h];if(m){l.push(m);let g=new ht;s!==null&&g.fromArray(s.array,h*16),u.push(g)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[h])}return new wa(l,u)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],s=r.name?r.name:"animation_"+e,c=[],l=[],u=[],h=[],f=[];for(let m=0,g=r.channels.length;m<g;m++){let _=r.channels[m],y=r.samplers[_.sampler],E=_.target,b=E.node,v=r.parameters!==void 0?r.parameters[y.input]:y.input,M=r.parameters!==void 0?r.parameters[y.output]:y.output;E.node!==void 0&&(c.push(this.getDependency("node",b)),l.push(this.getDependency("accessor",v)),u.push(this.getDependency("accessor",M)),h.push(y),f.push(E))}return Promise.all([Promise.all(c),Promise.all(l),Promise.all(u),Promise.all(h),Promise.all(f)]).then(function(m){let g=m[0],_=m[1],y=m[2],E=m[3],b=m[4],v=[];for(let R=0,A=g.length;R<A;R++){let L=g[R],P=_[R],S=y[R],T=E[R],G=b[R];if(L===void 0)continue;L.updateMatrix&&L.updateMatrix();let B=n._createAnimationTracks(L,P,S,T,G);if(B)for(let q=0;q<B.length;q++)v.push(B[q])}let M=new Oa(s,void 0,v);return Ii(M,r),M})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency("mesh",r.mesh).then(function(s){let c=n._getNodeRef(n.meshCache,r.mesh,s);return r.weights!==void 0&&c.traverse(function(l){if(l.isMesh)for(let u=0,h=r.weights.length;u<h;u++)l.morphTargetInfluences[u]=r.weights[u]}),c})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],s=n._loadNodeShallow(e),c=[],l=r.children||[];for(let h=0,f=l.length;h<f;h++)c.push(n.getDependency("node",l[h]));let u=r.skin===void 0?Promise.resolve(null):n.getDependency("skin",r.skin);return Promise.all([s,Promise.all(c),u]).then(function(h){let f=h[0],m=h[1],g=h[2];g!==null&&f.traverse(function(_){_.isSkinnedMesh&&_.bind(g,eE)});for(let _=0,y=m.length;_<y;_++)f.add(m[_]);if(f.userData.pivot!==void 0&&m.length>0){let _=f.userData.pivot,y=m[0];f.pivot=new ee().fromArray(_),f.position.x-=_[0],f.position.y-=_[1],f.position.z-=_[2],y.position.set(0,0,0),delete f.userData.pivot}return f})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let s=t.nodes[e],c=s.name?r.createUniqueName(s.name):"",l=[],u=r._invokeOne(function(h){return h.createNodeMesh&&h.createNodeMesh(e)});return u&&l.push(u),s.camera!==void 0&&l.push(r.getDependency("camera",s.camera).then(function(h){return r._getNodeRef(r.cameraCache,s.camera,h)})),r._invokeAll(function(h){return h.createNodeAttachment&&h.createNodeAttachment(e)}).forEach(function(h){l.push(h)}),this.nodeCache[e]=Promise.all(l).then(function(h){let f;if(s.isBone===!0?f=new As:h.length>1?f=new Kt:h.length===1?f=h[0]:f=new $t,f!==h[0])for(let m=0,g=h.length;m<g;m++)f.add(h[m]);if(s.name&&(f.userData.name=s.name,f.name=c),Ii(f,s),s.extensions&&Xr(n,f,s),s.matrix!==void 0){let m=new ht;m.fromArray(s.matrix),f.applyMatrix4(m)}else s.translation!==void 0&&f.position.fromArray(s.translation),s.rotation!==void 0&&f.quaternion.fromArray(s.rotation),s.scale!==void 0&&f.scale.fromArray(s.scale);if(!r.associations.has(f))r.associations.set(f,{});else if(s.mesh!==void 0&&r.meshCache.refs[s.mesh]>1){let m=r.associations.get(f);r.associations.set(f,{...m})}return r.associations.get(f).nodes=e,f}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,s=new Kt;n.name&&(s.name=r.createUniqueName(n.name)),Ii(s,n),n.extensions&&Xr(t,s,n);let c=n.nodes||[],l=[];for(let u=0,h=c.length;u<h;u++)l.push(r.getDependency("node",c[u]));return Promise.all(l).then(function(u){for(let f=0,m=u.length;f<m;f++){let g=u[f];g.parent!==null?s.add(wm(g)):s.add(g)}let h=f=>{let m=new Map;for(let[g,_]of r.associations)(g instanceof En||g instanceof dn)&&m.set(g,_);return f.traverse(g=>{let _=r.associations.get(g);_!=null&&m.set(g,_)}),m};return r.associations=h(s),s})}_createAnimationTracks(e,t,n,r,s){let c=[],l=e.name?e.name:e.uuid,u=[];function h(_){_.morphTargetInfluences&&u.push(_.name?_.name:_.uuid)}pr[s.path]===pr.weights?(h(e),e.isGroup&&e.children.forEach(h)):u.push(l);let f;switch(pr[s.path]){case pr.weights:f=Ki;break;case pr.rotation:f=$i;break;case pr.translation:case pr.scale:f=hr;break;default:n.itemSize===1?f=Ki:f=hr;break}let m=r.interpolation!==void 0?Kw[r.interpolation]:Ir,g=this._getArrayFromAccessor(n);for(let _=0,y=u.length;_<y;_++){let E=new f(u[_]+"."+pr[s.path],t.array,g,m);r.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(E),c.push(E)}return c}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=ed(t.constructor),r=new Float32Array(t.length);for(let s=0,c=t.length;s<c;s++)r[s]=t[s]*n;t=r}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let r=this instanceof $i?Zh:Al;return new r(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function tE(i,e,t){let n=e.attributes,r=new Hn;if(n.POSITION!==void 0){let l=t.json.accessors[n.POSITION],u=l.min,h=l.max;if(u!==void 0&&h!==void 0){if(r.set(new ee(u[0],u[1],u[2]),new ee(h[0],h[1],h[2])),l.normalized){let f=ed(qs[l.componentType]);r.min.multiplyScalar(f),r.max.multiplyScalar(f)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=e.targets;if(s!==void 0){let l=new ee,u=new ee;for(let h=0,f=s.length;h<f;h++){let m=s[h];if(m.POSITION!==void 0){let g=t.json.accessors[m.POSITION],_=g.min,y=g.max;if(_!==void 0&&y!==void 0){if(u.setX(Math.max(Math.abs(_[0]),Math.abs(y[0]))),u.setY(Math.max(Math.abs(_[1]),Math.abs(y[1]))),u.setZ(Math.max(Math.abs(_[2]),Math.abs(y[2]))),g.normalized){let E=ed(qs[g.componentType]);u.multiplyScalar(E)}l.max(u)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}r.expandByVector(l)}i.boundingBox=r;let c=new Dn;r.getCenter(c.center),c.radius=r.min.distanceTo(r.max)/2,i.boundingSphere=c}function Cm(i,e,t){let n=e.attributes,r=[];function s(c,l){return t.getDependency("accessor",c).then(function(u){i.setAttribute(l,u)})}for(let c in n){let l=Qh[c]||c.toLowerCase();l in i.attributes||r.push(s(n[c],l))}if(e.indices!==void 0&&!i.index){let c=t.getDependency("accessor",e.indices).then(function(l){i.setIndex(l)});r.push(c)}return yt.workingColorSpace!==Pn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${yt.workingColorSpace}" not supported.`),Ii(i,e),tE(i,e,t),Promise.all(r).then(function(){return e.targets!==void 0?Yw(i,e.targets,t):i})}var Im=(function(){var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;X8:kdbk:kYi5ud9:du8Jjjjjbcjq9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCaAcethXaxaDfhiaOaeaoaeao6E9RhQalcl4cifcd4hLazcjdfaAfhKcbhYabaOad2fg8AhEaHh3incbh5dnawTmbaxaYcd4fRbbh5kcbh8Eazcjdfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcjdfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcjdfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaL6mva8FaLfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasaYcd4fRbbgociGPlbedrbkaATmdazaYfh8Fazcjdfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeazaYfhaazcjdfhhcbhoceh8EaKh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaQaocefgofmbka8FaXfh8FcdhoaacdfhaahaXfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8EazaYfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaKhainazcjdfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3aYclfgYad6mbkaza8AaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcjqf8Kjjjjbaok:bsesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:I9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:SBlEud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fgOavcjdfasaeaH9RaHasfae6EgAaAcsfgoc9WGgCSEhXaPaDfhQaocl4cifcd4hLavcj;cbfaCcetfhKavcj;cbfaCci2fhYavcj;cbfaCfh8AcbhEaoc;ab6h3incbh5dnawTmbaPaEcd4fRbbh5kcbh8Eavcj;cbfh8Findndndndna5a8Ecet4ciGgoc9:fPdebdkaxaQ9RaC6mwdnaCTmbavcj;cbfa8EaC2faQaC;8qbbkaQaAfhQxdkaCTmeavcj;cbfa8EaC2fcbaC;8kbxekaxaQ9RaL6moaoclVcbawEhraQaLfhocbhidna3mbaxao9Rc;Gb6mbcbhlina8FalfhidndndndndndnaQalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiczfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaicafaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaC0meaihlaxao9Rc;Fb0mbkkdnaiaC9pmbaici4hlinaxao9RcK6mwa8FaifhqdndndndndndnaQaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaoclffa8JRb:q:W:cjbfhoxikaqaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaocwffa8JRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbagaocdffa8JRb:q:W:cjbfhokalcdfhlaiczfgiaC6mbkkaohQaoTmoka8FaCfh8Fa8Ecefg8Ecl9hmbkdndndndnawTmbazaEcd4fRbbglciGPlbedwbkaCTmdaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep9Taapxeeeeeeeeeeeeeeeeghp9op9Hp9rgaa8Kp9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ughp9Abbbaladfglahaaaapmlvorlvorlvorlvorp9Ughp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp9Ughp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9AbbbaladfhlaoczfgoaC6mbxikkaCTmeaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep:neaapxebebebebebebebebghp9op:bep9rgaa8Kp:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeghp9Abbbaladfglahaaaapmlvorlvorlvorlvorp:oeghp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp:oeghp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9AbbbaladfhlaoczfgoaC6mbxdkkaCTmbaXaEfhrcbhocbalcl4gl9Rc8FGhiavaEfpbdbhhinaravcj;cbfaofpblbg8Ka8Aaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaKaofpblbg8NaYaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgaahp9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ma8PpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9AbbbaradfhraoczfgoaC6mbkkaEclfgEad6mbkdnaXavcjdf9hmbaAad2goTmbaOavcjdfao;8qbbkdnammbavaXaAcufad2fad;8qbbkaAaHfhHc9:hoaQhPaQmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkpPesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var r=WebAssembly.validate(t)?l(e):l(i),s,c=WebAssembly.instantiate(r,{}).then(function(v){s=v.instance,s.exports.__wasm_call_ctors()});function l(v){for(var M=new Uint8Array(v.length),R=0;R<v.length;++R){var A=v.charCodeAt(R);M[R]=A>96?A-97:A>64?A-39:A+4}for(var L=0,R=0;R<v.length;++R)M[L++]=M[R]<60?n[M[R]]:(M[R]-60)*64+M[++R];return M.buffer.slice(0,L)}function u(v,M,R,A,L,P,S){var T=v.exports.sbrk,G=A+3&-4,B=T(G*L),q=T(P.length),U=new Uint8Array(v.exports.memory.buffer);U.set(P,q);var z=M(B,A,L,q,P.length);if(z==0&&S&&S(B,G,L),R.set(U.subarray(B,B+A*L)),T(B-T(0)),z!=0)throw new Error("Malformed buffer data: "+z)}var h={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},f={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},m=[],g=0;function _(v){var M={object:new Worker(v),pending:0,requests:{}};return M.object.onmessage=function(R){var A=R.data;M.pending-=A.count,M.requests[A.id][A.action](A.value),delete M.requests[A.id]},M}function y(v){for(var M="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(r)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+b.name+";"+u.toString()+b.toString(),R=new Blob([M],{type:"text/javascript"}),A=URL.createObjectURL(R),L=m.length;L<v;++L)m[L]=_(A);for(var L=v;L<m.length;++L)m[L].object.postMessage({});m.length=v,URL.revokeObjectURL(A)}function E(v,M,R,A,L){for(var P=m[0],S=1;S<m.length;++S)m[S].pending<P.pending&&(P=m[S]);return new Promise(function(T,G){var B=new Uint8Array(R),q=++g;P.pending+=v,P.requests[q]={resolve:T,reject:G},P.object.postMessage({id:q,count:v,size:M,source:B,mode:A,filter:L},[B.buffer])})}function b(v){var M=v.data;self.ready.then(function(R){if(!M.id)return self.close();try{var A=new Uint8Array(M.count*M.size);u(R,R.exports[M.mode],A,M.count,M.size,M.source,R.exports[M.filter]),self.postMessage({id:M.id,count:M.count,action:"resolve",value:A},[A.buffer])}catch(L){self.postMessage({id:M.id,count:M.count,action:"reject",value:L})}})}return{ready:c,supported:!0,useWorkers:function(v){y(v)},decodeVertexBuffer:function(v,M,R,A,L){u(s,s.exports.meshopt_decodeVertexBuffer,v,M,R,A,s.exports[h[L]])},decodeIndexBuffer:function(v,M,R,A){u(s,s.exports.meshopt_decodeIndexBuffer,v,M,R,A)},decodeIndexSequence:function(v,M,R,A){u(s,s.exports.meshopt_decodeIndexSequence,v,M,R,A)},decodeGltfBuffer:function(v,M,R,A,L,P){u(s,s.exports[f[L]],v,M,R,A,s.exports[h[P]])},decodeGltfBufferAsync:function(v,M,R,A,L){return m.length>0?E(v,M,R,f[A],h[L]):c.then(function(){var P=new Uint8Array(v*M);return u(s,s.exports[f[A]],P,v,M,R,s.exports[h[L]]),P})}}})();var Li=(i,e,t=0,n)=>new xn({color:i,roughness:e,metalness:t,...n});async function Lm(i,e,t){let n={shell:Li(15987180,.42),dark:Li(2106412,.6,.15),rubber:Li(1382429,.9),steel:Li(11186618,.34,.85),accent:Li(15755802,.45),blue:Li(2444282,.42),band:Li(12172998,.4,.5),board:Li(13814715,.92),foam:Li(16448250,.95),light:new Tn({color:16777215}),beacon:Li(16747039,.4,0,{emissive:16738816,emissiveIntensity:0})},r=(oe,j,ce,pe=0,Ie=0,Oe=0,qe)=>{let ct=new Ft(j,ce);return ct.position.set(pe,Ie,Oe),qe&&ct.rotation.set(...qe),ct.castShadow=ct.receiveShadow=ce!==n.light,oe.add(ct),ct},s=(oe,j,ce,pe,Ie,Oe,qe,ct,mt=.01)=>r(oe,mt?new qr(ce,pe,Ie,3,Math.min(mt,ce/2.01,pe/2.01,Ie/2.01)):new fn(ce,pe,Ie),j,Oe,qe,ct),c=(oe,j,ce,pe,Ie,Oe,qe,ct)=>r(oe,new Xi(ce,ce,pe,28),j,Ie,Oe,qe,ct),l=()=>{let oe=new Kt;return i.add(oe),oe},u=[Math.PI/2,0,0],h=[0,0,Math.PI/2],f=l(),[m,g]=_t.half,_=_t.foot;s(f,n.shell,m*2,g*2-.08,.17,0,0,.255,.055),s(f,n.dark,m*2-.05,g*2-.12,.12,0,0,.145,.03),s(f,n.dark,m*2-.16,g*2-.2,.02,0,0,.343,.008);for(let oe of[-1,1])s(f,n.blue,.5,.006,.02,.02,oe*(g-.04),.285,.002),s(f,n.dark,.34,.03,.2,0,oe*(g-.05),.2,.012);for(let oe of[-1,1])s(f,n.light,.012,.13,.026,m-.002,oe*.19,.262,.006);s(f,n.dark,.02,.6,.05,m-.006,0,.262,.012),c(f,n.dark,.045,.05,m-.1,0,.368,u),c(f,n.steel,.036,.012,m-.1,0,.398,u),r(f,new Xi(.022,.026,.03,24),n.accent,m-.12,-.24,.372,u);let y=new Kt;y.position.set(_t.rack-.005,0,.93),y.rotation.y=-_t.lean,f.add(y);for(let oe of[-1,1])s(y,n.dark,.035,.045,1.2,-.115,oe*.36,-.06),s(y,n.steel,.14,.05,.02,-.055,oe*.36,-.625,.004),s(y,n.blue,.02,.05,.05,.015,oe*.36,-.6,.006);s(y,n.dark,.03,.8,.045,-.12,0,.35),s(y,n.dark,.03,.8,.045,-.12,0,-.45);let E=Array.from({length:4},(oe,j)=>s(y,n.board,.0125,1.22-.02,1.22-.02,-j*.022-.0125/2,0,0,0));for(let oe of[-.42,.42]){s(f,n.dark,.03,.18,.025,oe,g+.05,.335,.004);for(let j of[.005,.135])s(f,n.steel,.02,.012,.17,oe,g+j,.405,.003)}let b=Array.from({length:5},(oe,j)=>r(f,new fn(2.3,.036,.036),t,0,_t.studs[0]+[0,-.038,.038,-.02,.02][j],.42-[0,0,0,.038,.038][j])),v=oe=>{let j=l();c(j,n.rubber,_t.wheel,.06,0,oe*.02,0),c(j,n.shell,.078,.064,0,oe*.02,0);for(let ce=0;ce<5;ce++){let pe=ce/5*2*Math.PI;c(j,n.dark,.014,.068,Math.cos(pe)*.05,oe*.02,Math.sin(pe)*.05)}return j},M={left:v(1),right:v(-1)},R=[0,1,2,3].map(()=>{let oe=l();return c(oe,n.rubber,.05,.035,0,0,0),s(oe,n.dark,.05,.06,.05,0,0,.05),oe}),A=4,L=.62,P=new Wn(new qr(L,.014,.034,2,.006),n.shell,A*4),S=new Wn(new Xi(.013,.013,.46,16),n.steel,A+(A+1)*2);for(let oe of[P,S])oe.castShadow=oe.receiveShadow=!0,oe.frustumCulled=!1,f.add(oe);let T=new ht,G=new ee,B=new an,q=new ee(1,1,1),U=new ee(0,1,0),z=new an;function V(oe){let ce=Math.max(.03,(oe-.06-.355)/A),pe=Math.asin(Math.min(.98,ce/L)),Ie=Math.cos(pe)*L/2,Oe=0,qe=0;for(let ct=0;ct<=A;ct++){for(let mt of[-1,1])S.setMatrixAt(qe++,T.compose(G.set(_+mt*Ie*.96,0,.355+ce*ct),z,q));if(ct===A)break;S.setMatrixAt(qe++,T.compose(G.set(_,0,.355+ce*(ct+.5)),z,q));for(let mt of[-1,1])for(let Et of[-1,1])P.setMatrixAt(Oe++,T.compose(G.set(_,mt*(.2+Et*.008),.355+ce*(ct+.5)),B.setFromAxisAngle(U,Et*pe),q))}P.instanceMatrix.needsUpdate=S.instanceMatrix.needsUpdate=!0}let H=l();s(H,n.shell,.74,.54,.055,0,0,-.03,.02),s(H,n.dark,.66,.46,.02,0,0,-.062,.006),s(H,n.dark,.03,.78,.03,Mr-.09,0,.27);for(let oe of[-.2,.2])s(H,n.dark,.03,.03,.3,Mr-.09,oe,.13);for(let oe of[-.2,.2])s(H,n.dark,.07,.03,.03,Mr-.12,oe,-.01);let K=r(H,new Xi(.022,.026,.045,24),n.beacon,-.31,.21,.02,u),X={grip(oe){s(oe,n.shell,.09,.13,.055,0,0,.045,.014);let j=[-1,1].map(ce=>{let pe=new Kt;return oe.add(pe),s(pe,n.steel,.05,.016,.1,0,0,.115,.004),s(pe,n.blue,.044,.006,.045,0,-ce*.01,.142,.002),pe});return(ce,pe)=>j.forEach((Ie,Oe)=>{Ie.position.y=(Oe?1:-1)*(.032+pe*.028)})},cup(oe){s(oe,n.shell,.11,.11,.05,0,0,.035,.014);let j=[[1,1],[1,-1],[-1,1],[-1,-1]].map(([ce,pe])=>{let Ie=new Kt;oe.add(Ie);let Oe=s(Ie,n.steel,1,.022,.022,0,0,.05,.004),qe=new Kt;return Ie.add(qe),r(qe,new Xi(.058,.026,.045,28),n.blue,0,0,.127,u),c(qe,n.dark,.013,.06,0,0,.078,u),{a:ce,b:pe,beam:Oe,cup:qe}});return ce=>j.forEach(({a:pe,b:Ie,beam:Oe,cup:qe})=>{let ct=pe*(.06+.25*ce),mt=Ie*(.05+.29*ce);qe.position.set(ct,mt,0),Oe.position.set(ct/2,mt/2,.05),Oe.rotation.z=Math.atan2(mt,ct),Oe.scale.x=Math.hypot(ct,mt)})},drive(oe){return ie(oe,4,(j,ce)=>{c(j,n.accent,.021,.055,ce,0,.09,u),c(j,n.steel,.007,.05,ce,0,.128,u)})},tape(oe){let j=ie(oe,2,(pe,Ie)=>{Ie===0&&(c(pe,n.foam,.075,.045,-.1,0,.055,null),c(pe,n.blue,.03,.05,-.1,0,.055,null)),Ie>0&&c(pe,n.steel,.022,.07,.17,0,.128,null),Ie<0&&s(pe,n.steel,.012,.15,.05,-.16,0,.125,.003)}),ce=s(oe,n.steel,.012,.3,.05,-.02,0,.125,.003);return pe=>{j(pe),ce.scale.y=.35+.65*pe}},sand(oe){s(oe,n.shell,.13,.16,.06,0,0,.045,.014);let j=new Kt;return oe.add(j),s(j,n.blue,.42,1.12,.02,0,0,.1,.008),s(j,n.foam,.44,1.14,.036,0,0,.129,.012),s(j,n.dark,.05,1,.025,0,0,.08,.006),ce=>{j.scale.y=.14+.86*ce}}};function ie(oe,j,ce){s(oe,n.shell,.11,.12,.05,0,0,.035,.014);let pe=s(oe,n.dark,.05,1.16,.03,0,0,.06,.006),Ie=[];for(let Oe=0;Oe<j;Oe++){let qe=new Kt;oe.add(qe),s(qe,n.steel,.42,.026,.026,0,0,.07,.005);for(let ct of[-.17,0,.17])ce(qe,ct);Ie.push({j:qe,y:(Oe/(j-1)-.5)*1.12})}return Oe=>{let qe=.1+.9*Oe;pe.scale.y=qe;for(let{j:ct,y:mt}of Ie)ct.position.y=mt*qe}}let ne=l(),ue=new Kt;H.add(ue);let we=Object.fromEntries(Object.entries(X).map(([oe,j])=>{let ce=new Kt,pe=j(ce);return[oe,{g:ce,shape:pe}]})),Le=new an().setFromRotationMatrix(new ht().makeBasis(new ee(1,0,0),new ee(0,-1,0),new ee(0,0,-1))),Ye=r(ne,new fn(2.3,.038,.09),t,0,0,Ui),he=Array.from({length:5},()=>r(ne,new fn(1,1,.0125),n.board)),Ee=new Kt;ne.add(Ee),s(Ee,n.dark,.035,.12,.05,.075,0,0,.01);for(let oe of[-1,1])c(Ee,n.steel,.013,.012,.075,oe*.034,.028,u);let Ge=await new El().setMeshoptDecoder(Im).loadAsync(e),He={};for(let oe of[...Ge.scene.children]){let[j,ce]=oe.name.split("|");oe.traverse(pe=>{pe.isMesh&&(pe.material=n[ce],pe.castShadow=pe.receiveShadow=!0)}),j==="foot"?H.add(oe):(He[j]??=l()).add(oe)}let Ce=[f,H,ne,M.left,M.right,...R,...Object.values(He)],de=0;return{paint:n,all:Ce,pose(oe,j,ce){let pe=oe.data.xpos,Ie=oe.data.xquat,{ids:Oe}=oe,qe=(Et,lt)=>{Et.position.set(pe[lt*3],pe[lt*3+1],pe[lt*3+2]),Et.quaternion.set(Ie[lt*4+1],Ie[lt*4+2],Ie[lt*4+3],Ie[lt*4])};qe(f,Oe.base),qe(H,Oe.deck),qe(ne,Oe.tool),qe(M.left,Oe.left),qe(M.right,Oe.right),R.forEach((Et,lt)=>{qe(Et,Oe.casters[lt])});for(let Et=1;Et<=7;Et++)qe(He[`link${Et}`],Oe.first+Et-1);V(_t.deck+oe.state.lift);for(let[Et,{g:lt,shape:Bt}]of Object.entries(we)){let zt=j.tool===Et,Yt=zt?ne:ue;lt.parent!==Yt&&(Yt.add(lt),zt?(lt.position.set(0,0,0),lt.quaternion.identity()):(lt.position.set(Mr,sa[Et],.31),lt.quaternion.copy(Le))),lt.userData.open=(lt.userData.open??0)+((zt?j.open:0)-(lt.userData.open??0))*(1-Math.exp(-ce*16)),lt.userData.grip=(lt.userData.grip??1)+(j.grip-(lt.userData.grip??1))*(1-Math.exp(-ce*25)),Bt(lt.userData.open,lt.userData.grip)}Ye.visible=j.load==="stud";let ct=j.load==="board"&&j.section?j.section.boards[j.course]:[];he.forEach((Et,lt)=>{let Bt=ct[lt];if(Et.visible=!!Bt,!Bt)return;let zt=j.section,Yt=(zt.a+zt.b)/2,J=zt.panel.side;Et.scale.set(Bt.z1-Bt.z0-.004,Bt.b-Bt.a-.004,1),Et.position.set((Bt.z0+Bt.z1)/2-(j.course+.5)*1.22,-J*((Bt.a+Bt.b)/2-Yt),Ui+.0125/2)}),E.forEach((Et,lt)=>{Et.visible=lt<j.boards}),b.forEach((Et,lt)=>{Et.visible=lt<j.studs});let mt=Math.abs(oe.data.ctrl[2]-oe.state.lift)>.04;de=mt?de+ce*9:0,n.beacon.emissiveIntensity=mt?1.6+1.4*Math.sin(de):0}}}var nE={light:{paper:15197921,glow:16250352,shade:8358566,ink:2503242,grid:5994696,gridAlpha:.13,sun:16773337,sunPower:3.1,sky:14674175,ground:15260872,fill:1.15,env:.34,blue:2444282},dark:{paper:857380,glow:1714759,shade:198157,ink:12176885,grid:8364789,gridAlpha:.1,sun:16769725,sunPower:2.7,sky:8363744,ground:1581107,fill:.75,env:.2,blue:8166399}},iE=i=>i<=0?0:i>=1?1:1-Math.exp(-6.5*i)*Math.cos(5.2*i)*(1-i)**.6,Rl=new ee(0,0,1);function rE(){let i=[],e=(u,h,f,m,g=.018)=>{let _=Math.hypot(f-u,m-h)||1,y=-(m-h)/_*g/2,E=(f-u)/_*g/2;i.push(u+y,h+E,u-y,h-E,f-y,m-E,u+y,h+E,f-y,m-E,f+y,m+E)},t=(u,h,f,m,g,_=.01)=>{let y=Math.ceil(Math.abs(g-m)*14);for(let E=0;E<y;E++){let b=m+(g-m)*E/y,v=m+(g-m)*(E+1)/y;e(u+f*Math.cos(b),h+f*Math.sin(b),u+f*Math.cos(v),h+f*Math.sin(v),_)}};for(let u of yr){let h=na(u),f=u.t/2,m=[...u.doors.map(y=>[...y,0]),...u.windows].sort((y,E)=>y[0]-E[0]),g=(y,E)=>{let[b,v]=h.at(y);return[b-h.uy*E,v+h.ux*E]},_=0;for(let[y,E,b]of[...m,[h.length,0,-1]]){let v=y-E/2,M=y+E/2;for(let R of[-f,f])e(...g(_,R),...g(v,R),.028);for(let R=_+.12;R<v;R+=.12)e(...g(R-.05,-f),...g(Math.min(R+.03,v),f),.006);if(b!==-1)for(let R of[v,M])e(...g(R,-f),...g(R,f),.028);if(b>0)for(let R of[-f,0,f])e(...g(v,R),...g(M,R),.01);if(b===0){let R=E/2,A=h.angle,[L,P]=g(v,f),[S,T]=g(M,f);e(L,P,L-h.uy*R,P+h.ux*R),t(L,P,R,A,A+Math.PI/2),e(S,T,S-h.uy*R,T+h.ux*R),t(S,T,R,A+Math.PI/2,A+Math.PI)}_=M}}let n=[-6,-1.7,2.7,6],r=[-4.2,0,4.2],s=(u,h,f,m)=>{let g=Math.hypot(f-u,m-h),_=(f-u)/g,y=(m-h)/g;for(let E=0;E<g;E+=.62)e(u+_*E,h+y*E,u+_*Math.min(g,E+.4),h+y*Math.min(g,E+.4),.008),E+.52<g&&e(u+_*(E+.48),h+y*(E+.48),u+_*(E+.52),h+y*(E+.52),.008)};for(let u of n)s(u,-6.7,u,6.4),t(u,6.72,.32,0,2*Math.PI,.014);for(let u of r)s(-8.4,u,7.9,u),t(-8.72,u,.32,0,2*Math.PI,.014);let c=(u,h)=>e(u-.09,h-.09,u+.09,h+.09,.022);e(-6.2,5.55,6.2,5.55,.009),n.forEach(u=>c(u,5.55)),e(-7.45,-4.4,-7.45,4.4,.009),r.forEach(u=>c(-7.45,u));for(let[u,h,f]of[[[-10.2,-8.1],[9.8,8.1],.03],[[-10.4,-8.3],[10,8.3],.008]])e(u[0],u[1],h[0],u[1],f),e(h[0],u[1],h[0],h[1],f),e(h[0],h[1],u[0],h[1],f),e(u[0],h[1],u[0],u[1],f);let l=new Float32Array(i.length/2*3);for(let u=0;u<i.length/2;u++)l[u*3]=i[u*2],l[u*3+1]=i[u*2+1];return new on().setAttribute("position",new un(l,3))}function sE(i){let e=(y,E)=>`${Math.abs(E-y).toFixed(2)} m`,t=[...qd.map(y=>[y.name,...y.at,.3,0]),...[[-6,-1.7],[-1.7,2.7],[2.7,6]].map(([y,E])=>[e(y,E),(y+E)/2,5.75,.22,0]),...[[-4.2,0],[0,4.2]].map(([y,E])=>[e(y,E),-7.65,(y+E)/2,.22,Math.PI/2]),...[-6,-1.7,2.7,6].map((y,E)=>[String(E+1),y,6.72,.3,0]),...[-4.2,0,4.2].map((y,E)=>["ABC"[E],-8.72,y,.3,0])],n=document.createElement("canvas"),r=n.getContext("2d"),s=96,c=128;n.width=2048,n.height=1024;let l=`500 ${s}px "IBM Plex Mono", ui-monospace, monospace`;r.font=l,r.textBaseline="middle",r.fillStyle="#fff";let u=[],h=[],f=8,m=0;for(let[y,E,b,v,M]of t){let R=r.measureText(y).width+16;f+R>n.width&&(f=8,m+=c),r.fillText(y,f+8,m+c/2);let A=R/s*v/2,L=c/s*v/2,P=Math.cos(M),S=Math.sin(M),T=(G,B)=>{u.push(E+G*A*P-B*L*S,b+G*A*S+B*L*P,0),h.push((f+(G+1)/2*R)/n.width,1-(m+(1-B)/2*c)/n.height)};T(-1,-1),T(1,-1),T(1,1),T(-1,-1),T(1,1),T(-1,1),f+=R+8}let g=new Ca(n);g.anisotropy=i;let _=new on().setAttribute("position",new qt(u,3)).setAttribute("uv",new qt(h,2));return new Ft(_,new Tn({alphaMap:g,transparent:!0,depthWrite:!1,toneMapped:!1}))}var Fm={value:new Ct(0,0,-10,1.5)},aE=`
  { vec3 at = -vViewPosition;
    if (at.z > hole.z + 1.4) {
      vec2 d = at.xy * (hole.z / at.z) - hole.xy;
      float keep = smoothstep(hole.w * 0.72, hole.w * 1.25, length(d * vec2(1.0, 0.85)));
      if (keep < 0.04 + 0.92 * fract(52.9829189 * fract(dot(floor(gl_FragCoord.xy), vec2(0.06711056, 0.00583715))))) discard;
    } }`,Nm=i=>{i.uniforms.hole=Fm,i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
uniform vec4 hole;`).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>${aE}`)};function Dm(i){let e=new xn({color:16777215,roughness:.78});return e.customProgramCacheKey=()=>`wood${i}`,e.onBeforeCompile=t=>{i&&Nm(t),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWood; varying float vSeed;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vec3 size = vec3(1.0);
        #ifdef USE_INSTANCING
          size = vec3(length(instanceMatrix[0].xyz), length(instanceMatrix[1].xyz), length(instanceMatrix[2].xyz));
          vSeed = fract(instanceMatrix[3].x * 7.31 + instanceMatrix[3].y * 3.17) * 40.0;
        #endif
        vec3 q = position * size;
        vWood = size.z > size.x ? q.zxy : q.xzy;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
        varying vec3 vWood; varying float vSeed;
        float h1(vec2 p) { return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5); }
        float n1(vec2 p) { vec2 i = floor(p), f = fract(p); f *= f * (3.0 - 2.0 * f); return mix(mix(h1(i), h1(i + vec2(1, 0)), f.x), mix(h1(i + vec2(0, 1)), h1(i + 1.0), f.x), f.y); }`).replace("#include <color_fragment>",`#include <color_fragment>
        float across = (vWood.y + vWood.z) * 70.0 + n1(vec2(vWood.x * 1.6, vSeed)) * 3.0;
        float grain = n1(vec2(across, vWood.x * 1.3 + vSeed)) * 0.6 + n1(vec2(across * 3.1, vWood.x * 4.0 + vSeed)) * 0.4;
        diffuseColor.rgb *= 0.86 + 0.24 * grain;`)},e}function oE(){let i=new xn({color:16777215,roughness:.93});return i.onBeforeCompile=e=>{Nm(e),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
        attribute vec4 rect; attribute vec3 front; attribute vec4 span; varying vec2 vAt; varying vec3 vFront; varying vec4 vSpan; varying float vFace;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vAt = vec2(mix(rect.x, rect.y, position.x * 0.5 + 0.5), mix(rect.z, rect.w, position.z * 0.5 + 0.5)); vFront = front; vSpan = span; vFace = normal.y * span.w;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
        varying vec2 vAt; varying vec3 vFront; varying vec4 vSpan; varying float vFace;
        float h2(vec2 p) { return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5); }
        float n2(vec2 p) { vec2 i = floor(p), f = fract(p); f *= f * (3.0 - 2.0 * f); return mix(mix(h2(i), h2(i + vec2(1, 0)), f.x), mix(h2(i + vec2(0, 1)), h2(i + 1.0), f.x), f.y); }`).replace("#include <color_fragment>",`#include <color_fragment>
        vec3 tone = vec3(0.60, 0.565, 0.49) * (0.965 + 0.07 * n2(vAt * vec2(60.0, 9.0)));
        if (vFace > 0.5) {
          float s = vAt.x - vSpan.x, wide = vSpan.y - vSpan.x, z = vAt.y, top = vSpan.z;
          float stud = wide / 3.0, column = clamp(floor(s / stud + 0.5), 0.0, 3.0) * stud;
          column = clamp(column, 0.035, wide - 0.035);
          float row = clamp((floor(z / 0.244) + 0.5) * 0.244, 0.05, top - 0.05), screw = length(vec2(s - column, z - row)), px = fwidth(z);
          float course = floor(z / ${1.22.toFixed(2)} + 0.5) * ${1.22.toFixed(2)}, flat_ = course > 0.1 && course < top - 0.1 ? abs(z - course) : 9.0;
          float joint = min(min(s, wide - s), flat_);
          tone *= 1.0 - 0.35 * (1.0 - smoothstep(0.003, 0.003 + px, joint)); // the gap between boards
          float driven = step(vFront.x, z), taped = step(z, vFront.y), coated = 1.0 - smoothstep(-0.1, 0.02, z - vFront.y + 0.22 + 0.05 * n2(vAt * 23.0));
          tone = mix(tone, vec3(0.16, 0.17, 0.2), driven * (1.0 - smoothstep(0.011, 0.011 + px, screw)));
          tone = mix(tone, vec3(0.86, 0.84, 0.76), taped * (1.0 - smoothstep(0.027, 0.027 + px, joint)));
          float rough = 0.02 * n2(vAt * vec2(38.0, 7.0)) + 0.012 * n2(vAt * 90.0);
          float mud = max(1.0 - smoothstep(0.115, 0.135, joint + rough), 1.0 - smoothstep(0.04, 0.052, screw + rough * 0.6));
          tone = mix(tone, vec3(0.83, 0.82, 0.785) * (0.97 + 0.05 * n2(vAt * vec2(9.0, 70.0))), coated * mud);
        }
        tone = mix(tone, vec3(0.955, 0.95, 0.93), smoothstep(-0.02, 0.06, vAt.y - vFront.z) * step(-0.5, vFace));
        diffuseColor.rgb = tone;`)},i}async function Um(i,e,t,n){let r=new yl({canvas:i,antialias:!0,powerPreference:"high-performance"});r.shadowMap.enabled=!0,r.shadowMap.type=zr,r.toneMapping=Wa;let s=new Dr,c=new ln(30,1,.5,90);c.up.copy(Rl);let l=new Gs(r);s.environment=l.fromScene(new wl,.05).texture,s.environmentRotation.x=Math.PI/2,l.dispose();let u=new Br,h=new Ba;u.castShadow=!0,u.shadow.mapSize.set(2048,2048),u.shadow.radius=3.2,u.shadow.bias=-4e-4,u.shadow.normalBias=.018,Object.assign(u.shadow.camera,{left:-8.5,right:8.5,top:8.5,bottom:-8.5,near:1,far:40}),h.position.copy(Rl),s.add(u,u.target,h);let f=new Fa({toneMapped:!1}),m={paper:{value:new Je},glow:{value:new Je},shade:{value:new Je},grid:{value:new Je},gridAlpha:{value:0},middle:{value:new it}};f.transparent=!1,f.onBeforeCompile=de=>{Object.assign(de.uniforms,m),de.vertexShader=de.vertexShader.replace("void main() {",`varying vec2 vAt;
void main() {`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
vAt = (modelMatrix * vec4(position, 1.0)).xy;`),de.fragmentShader=de.fragmentShader.replace("void main() {",`uniform vec3 paper, glow, shade, grid; uniform float gridAlpha; uniform vec2 middle; varying vec2 vAt;
      float rule(float every, float w) { vec2 p = vAt / every, d = fwidth(p), a = abs(fract(p - 0.5) - 0.5); vec2 l = 1.0 - smoothstep(vec2(w), vec2(w) + 1.0, a / d); return max(l.x, l.y) * clamp(0.35 / max(d.x, d.y), 0.0, 1.0); }
      void main() {`).replace("gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );",`
        float far = length(vAt - middle), sheetMask = step(abs(vAt.x + 0.2), 10.2) * step(abs(vAt.y), 8.3);
        vec3 c = mix(glow, paper, smoothstep(2.0, 17.0, far));
        c = mix(c, grid, gridAlpha * sheetMask * max(rule(0.25, 0.0) * 0.45, rule(1.0, 0.2)) * (1.0 - smoothstep(9.0, 20.0, far)));
        c = mix(c, shade, 0.62 * (1.0 - getShadowMask()) * (1.0 - smoothstep(7.0, 10.0, far)));
        gl_FragColor = vec4(c, 1.0);`)};let g=new Ft(new Nr(140,140),f);g.receiveShadow=!0;let _=new Tn({transparent:!0,depthWrite:!1,toneMapped:!1,opacity:.88}),y=new Ft(rE(),_),E=sE(r.capabilities.getMaxAnisotropy());y.position.z=.003,E.position.z=.004,s.add(g,y,E);let b=n.pieces,v=["#e3c08f","#dcb680","#e8c99c","#d8b07a"].map(de=>new Je(de)),M=new Wn(new fn(2,2,2),Dm(!0),b.length);M.castShadow=M.receiveShadow=!0,M.material.shadowSide=Nn,M.frustumCulled=!1,s.add(M);let R=new ht,A=new ee,L=new ee,P=new Je,S=new Je;b.forEach((de,oe)=>{de.drawn=-1,de.tint=v[oe*7%4],de.turn=new an().setFromAxisAngle(Rl,de.angle)});let T=(de,oe)=>{let j=de.time<0?de.fall??0:iE(de.time/1.3);R.compose(A.set(de.x,de.y,Math.max(de.z*j,.001)),de.turn,j?L.set(de.hs,de.hd,Math.max(de.hz*j,5e-4)):L.set(0,0,0)),M.setMatrixAt(oe,R),M.setColorAt(oe,P.copy(S).lerp(de.tint,Math.min(1,j*1.4)))},{parts:G}=n,B=new fn(2,2,2),q=new Float32Array(G.length*4),U=new Float32Array(G.length*3),z=new Float32Array(G.length*4),V=new Wn(B,oE(),G.length);V.castShadow=V.receiveShadow=!0,V.frustumCulled=!1,V.material.shadowSide=Nn,s.add(V),G.forEach((de,oe)=>{let{panel:j,a:ce,b:pe}=de.section;q.set([de.a,de.b,de.z0,de.z1],oe*4),z.set([ce,pe,j.h,j.side],oe*4),de.turn=new an().setFromAxisAngle(Rl,j.angle),de.drawn=-2});let H=new Vn(U,3);B.setAttribute("rect",new Vn(q,4)),B.setAttribute("front",H),B.setAttribute("span",new Vn(z,4));let K=(de,oe)=>{let{panel:j}=de.section,ce=de.time<0?de.fall??0:1-(1-Math.min(1,de.time))**3,[pe,Ie]=j.at((de.a+de.b)/2),Oe=(de.z1-de.z0)/2*ce,qe=de.time<0?de.z0*ce:de.z0;R.compose(A.set(pe+j.nx*.0125/2,Ie+j.ny*.0125/2,qe+Oe),de.turn,ce?L.set((de.b-de.a)/2,.0125/2,Oe):L.set(0,0,0)),V.setMatrixAt(oe,R)},X=new xn({color:13081187,roughness:.9}),ie=new xn({color:15260088,roughness:.6}),ne=Dm(!1);ne.color.set("#e0bb87");let ue=new xn({color:2444282,roughness:.42});for(let de of[X,ie,ne,ue])de.shadowSide=Nn;let we=ra.map(de=>{let oe=new Kt,j=(ce,pe,Ie=0)=>{let Oe=new Ft(ce,pe);return Oe.position.z=Ie,Oe.castShadow=Oe.receiveShadow=!0,oe.add(Oe),Oe};if(de.kind==="bucket"){let[ce,pe]=de.size,Ie=[[0,-pe],[ce*.86,-pe],[ce,pe],[ce*.93,pe],[ce*.8,-pe+.02],[0,-pe+.02]].map(qe=>new it(...qe)),Oe=j(new La(Ie,40),ue);Oe.rotation.x=Math.PI/2,ue.side=Un}else{let[ce,pe,Ie]=de.size;if(j(new qr(ce*2,pe*2,Ie*2,2,de.kind==="box"?.008:.004),de.kind==="box"?X:ne),de.kind==="box"){let Oe=j(new fn(ce*2+.002,.05,Ie*2+.002),ie);Oe.castShadow=!1}}return s.add(oe),oe}),Le=await Lm(s,e,ne),Ye=new Ft(new Da(.13,.17,40),new Tn({transparent:!0,depthWrite:!1,toneMapped:!1}));Ye.position.z=.006,Ye.visible=!1,s.add(Ye);let he=new ee(0,-3,.9),Ee={turn:.5,tilt:1.45,far:13,dx:0,dy:0},Ge=new Va,He=new it,Ce={renderer:r,orbit:Ee,ratio:Math.min(devicePixelRatio,2),dress(de){let oe=nE[de];for(let j of["paper","glow","shade","grid"])m[j].value.set(oe[j]);m.gridAlpha.value=oe.gridAlpha,s.background=new Je(oe.paper),_.color.set(oe.ink),E.material.color.set(oe.ink),S.set(oe.ink),Ye.material.color.set(oe.blue),Le.paint.blue.color.set(oe.blue),u.color.set(oe.sun),u.intensity=oe.sunPower,h.color.set(oe.sky),h.groundColor.set(oe.ground),h.intensity=oe.fill,s.environmentIntensity=oe.env,b.forEach(T),G.forEach(K),V.instanceMatrix.needsUpdate=!0,M.instanceMatrix.needsUpdate=M.instanceColor.needsUpdate=!0},size(){let de=i.clientWidth,oe=i.clientHeight;r.setPixelRatio(Ce.ratio),r.setSize(de,oe,!1),c.aspect=de/oe;let j=de<oe*.9;c.fov=j?40:30,c.setViewOffset(de,oe,j?0:-de*.13,j?-oe*.1:-oe*.05,de,oe)},grow(de){let oe=!1,j=!1,ce=!1;b.forEach((pe,Ie)=>{pe.time>=0?(pe.fall=0,pe.time<1.3&&(pe.time+=de)):pe.fall===void 0&&pe.sink?pe.fall=1:pe.fall&&(pe.fall=Math.max(0,pe.fall-de*.9));let Oe=pe.time<0?pe.fall??0:Math.min(pe.time,1.3);pe.time>=0&&(pe.sink=!1),Oe!==pe.drawn&&(pe.drawn=Oe,T(pe,Ie),oe=!0)}),G.forEach((pe,Ie)=>{pe.time!==pe.drawn&&(pe.drawn=pe.time,K(pe,Ie),j=!0),pe.section.dirty&&(U.set([pe.section.screw,pe.section.tape,pe.section.smooth],Ie*3),ce=!0)});for(let{section:pe}of G)pe.dirty=!1;oe&&(M.instanceMatrix.needsUpdate=M.instanceColor.needsUpdate=!0),j&&(V.instanceMatrix.needsUpdate=!0),ce&&(H.needsUpdate=!0)},bind(de){Le.all.forEach(oe=>oe.traverse(j=>{j.userData.robot=!0})),we.forEach((oe,j)=>oe.traverse(ce=>{ce.userData.prop=j})),he.set(de.state.x,de.state.y,.9)},pose(de,oe,j){Le.pose(de,oe,j);let ce=de.data.xpos,pe=de.data.xquat;we.forEach((Ie,Oe)=>{let qe=de.firstProp+Oe;Ie.position.set(ce[qe*3],ce[qe*3+1],ce[qe*3+2]),Ie.quaternion.set(pe[qe*4+1],pe[qe*4+2],pe[qe*4+3],pe[qe*4])})},mark(de){Ye.visible=!!de,de&&Ye.position.set(de[0],de[1],.006)},follow(de,oe,j,ce,pe){let Ie=pe?1:1-Math.exp(-ce*1.7);he.x+=(de-he.x)*Ie,he.y+=(oe-he.y)*Ie,he.z+=(j-he.z)*Ie*.6;let Oe=Ee.turn+Ee.dx,qe=Bs.clamp(Ee.tilt+Ee.dy,.12,1.5),ct=Math.cos(qe)*Ee.far;c.position.set(he.x-Math.sin(Oe)*ct,he.y-Math.cos(Oe)*ct,he.z+Math.sin(qe)*Ee.far),c.lookAt(he),c.updateProjectionMatrix(),c.updateMatrixWorld(),A.set(de,oe,j).applyMatrix4(c.matrixWorldInverse),Fm.value.set(A.x,A.y,A.z,1.35),m.middle.value.set(he.x,he.y),u.target.position.set(he.x,he.y,0),u.position.set(he.x-6.4,he.y-5.6,8.4)},pick(de,oe){let j=i.getBoundingClientRect();He.set((de-j.left)/j.width*2-1,1-(oe-j.top)/j.height*2),Ge.setFromCamera(He,c);let ce=Ge.intersectObjects([...Le.all,...we],!0)[0];if(ce?.object.userData.prop!==void 0)return{prop:ce.object.userData.prop};let pe=Ge.ray.origin,Ie=Ge.ray.direction,Oe=-pe.z/Ie.z;return Oe>0?{place:[pe.x+Ie.x*Oe,pe.y+Ie.y*Oe]}:{}},draw(){r.render(s,c)}};return Ce.dress(t),Ce.size(),Ce.grow(0),Ce}var nd={KeyW:[0,1],ArrowUp:[0,1],KeyS:[0,-1],ArrowDown:[0,-1],KeyA:[-1,0],ArrowLeft:[-1,0],KeyD:[1,0],ArrowRight:[1,0]};async function pR(i,e){let t=i.querySelector("canvas"),n=i.querySelector(".stick"),r=U=>new URL(U,e).href,s=()=>document.documentElement.dataset.theme==="dark"?"dark":"light",c=hf();await document.fonts.load('500 20px "IBM Plex Mono"').catch(()=>{});let[l,u]=await Promise.all([fetch(r("mujoco.wasm.gz")).then(U=>new Response(U.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()).then(U=>Wd({wasmBinary:U})),Um(t,r("arm.glb"),s(),c)]),h=lf(l,Xd),f=df(h,c),m=uf(h,c,f);u.bind(h);let g=new Set,_=[0,0],{state:y}=h,E=!0,b=!1,v=0,M=0,R=0,A=0,L=0;function P(){let[U,z]=_;for(let ie of g)U+=nd[ie][0],z+=nd[ie][1];let V=u.orbit.turn+u.orbit.dx,H=Math.cos(V),K=Math.sin(V),X=Math.max(1,Math.hypot(U,z));return[(U*H+z*K)/X,(z*H-U*K)/X]}function S(U,z){let{orbit:V}=u,{panel:H}=m,K=1-Math.exp(-U*.9);if(H&&!g.size&&!_[0]&&!_[1]){let ue=Math.atan2(H.ny,H.nx),we=[.75,-.75].map(Le=>Math.atan2(-Math.cos(ue+Le),-Math.sin(ue+Le))).map(Le=>Oi(Le-V.turn)).sort((Le,Ye)=>Math.abs(Le)-Math.abs(Ye))[0];V.turn+=we*K*.8}let X=H?.h>3?1:0;V.tilt+=(.52-X*.06-V.tilt)*K,V.far+=(9.4+X*2.4-V.far)*K;let ie=f.panel?.sections[f.at],ne=ie?.4:0;u.follow(y.x+(ie?ie.x-y.x:0)*ne,y.y+(ie?ie.y-y.y:0)*ne,.95+X*.55+y.lift*.12,U,z)}function T(U){m.tick(U,...P()),u.mark(m.goal),u.grow(U),u.pose(h,f,U),S(U)}function G(U){v=requestAnimationFrame(G);let z=Math.min((U-M)/1e3,.1),V=performance.now();M=U,T(z),u.draw(),L+=performance.now()-V,R++,A+=z,R===90&&(i.dataset.fps=(R/A).toFixed(1),i.dataset.ms=(L/R).toFixed(2),A/R>1/50&&u.ratio>1&&(u.ratio=Math.max(1,u.ratio-.25),u.size()),R=A=L=0)}let B=()=>{let U=E&&!document.hidden&&!b;U&&!v&&(M=performance.now(),v=requestAnimationFrame(G)),!U&&v&&(cancelAnimationFrame(v),v=0,g.clear())};new IntersectionObserver(([U])=>{E=U.intersectionRatio>.05,B()},{threshold:[0,.05,.1]}).observe(i),document.addEventListener("visibilitychange",B),new ResizeObserver(()=>{u.size(),v||u.draw()}).observe(t),new MutationObserver(()=>{u.dress(s()),v||u.draw()}).observe(document.documentElement,{attributeFilter:["data-theme"]}),addEventListener("keydown",U=>{!nd[U.code]||U.metaKey||U.ctrlKey||U.altKey||!E||b||U.target.closest?.("input, textarea, select, [contenteditable]")||U.code.startsWith("Arrow")&&document.activeElement!==t||(g.add(U.code),U.preventDefault())}),addEventListener("keyup",U=>g.delete(U.code)),addEventListener("blur",()=>g.clear());let q=null;if(t.addEventListener("pointerdown",U=>{q={x:U.clientX,y:U.clientY,dx:u.orbit.dx,dy:u.orbit.dy,moved:!1}}),addEventListener("pointermove",U=>{if(U.pointerType==="touch")return;if(!q){f.look=U.target===t?u.pick(U.clientX,U.clientY).place??f.look:null;return}let z=U.clientX-q.x,V=U.clientY-q.y;Math.hypot(z,V)>6&&(q.moved=!0),q.moved&&(u.orbit.dx=q.dx+z*.005,u.orbit.dy=Math.min(.9,Math.max(-.4,q.dy+V*.004)))}),addEventListener("pointercancel",()=>{q=null}),addEventListener("pointerup",U=>{let z=q;if(q=null,!z||z.moved||b||Math.hypot(U.clientX-z.x,U.clientY-z.y)>10)return;let V=u.pick(U.clientX,U.clientY);(V.prop!==void 0||V.place)&&m.send(V.place,V.prop)}),n){let U=n.firstElementChild,z=V=>{let H=n.getBoundingClientRect(),K=H.width/2,X=(V.clientX-H.left-K)/K,ie=(H.top+K-V.clientY)/K,ne=Math.max(1,Math.hypot(X,ie));_[0]=X/ne,_[1]=ie/ne,U.style.transform=`translate(${_[0]*K*.55}px, ${-_[1]*K*.55}px)`};n.addEventListener("pointerdown",V=>{n.setPointerCapture(V.pointerId),z(V)}),n.addEventListener("pointermove",V=>{n.hasPointerCapture(V.pointerId)&&z(V)});for(let V of["pointerup","pointercancel"])n.addEventListener(V,()=>{_.fill(0),U.style.transform=""})}return S(0,!0),u.pose(h,f,0),u.draw(),i.classList.add("live"),B(),{sim:h,house:c,work:f,view:u,pilot:m,pause(){return b=!b,B(),b},play(U){for(let z=0;z<U;z+=1/60)T(1/60);u.draw()}}}export{pR as start};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
