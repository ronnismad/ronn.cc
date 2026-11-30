var cu=Object.defineProperty;var Ct=(i,e)=>()=>(i&&(e=i(i=0)),e);var lu=(i,e)=>{for(var t in e)cu(i,t,{get:e[t],enumerable:!0})};function gh(i){let e=(i%24+24)%24,t=e<2.6?"insert":e<8.4?"record":e<10.8?"analyse":e<20?"result":e<22.6?"withdraw":"ready",n=e<2.6?mh(e/2.6):e<20?1:e<22.6?1-mh((e-20)/2.6):0;return{phase:t,insertion:n,progress:Math.max(0,Math.min(1,(e-2.6)/8.2)),hasResults:e>=10.8&&e<22.6,contact:e>=2.6&&e<20,elapsed:e}}var Nr,mh,oo=Ct(()=>{Nr=Object.freeze({pulse:"72",spo2:"97.4",hba1c:"5.6",breathing:"14"}),mh=i=>{let e=Math.max(0,Math.min(1,i));return e*e*(3-2*e)}});function qt(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(It[i&255]+It[i>>8&255]+It[i>>16&255]+It[i>>24&255]+"-"+It[e&255]+It[e>>8&255]+"-"+It[e>>16&15|64]+It[e>>24&255]+"-"+It[t&63|128]+It[t>>8&255]+"-"+It[t>>16&255]+It[t>>24&255]+It[n&255]+It[n>>8&255]+It[n>>16&255]+It[n>>24&255]).toLowerCase()}function vt(i,e,t){return Math.max(e,Math.min(t,i))}function xl(i,e){return(i%e+e)%e}function Ku(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function Qu(i,e,t){return i!==e?(t-i)/(e-i):0}function $r(i,e,t){return(1-t)*i+t*e}function qu(i,e,t,n){return $r(i,e,1-Math.exp(-t*n))}function ju(i,e=1){return e-Math.abs(xl(i,e*2)-e)}function ep(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function tp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function np(i,e){return i+Math.floor(Math.random()*(e-i+1))}function ip(i,e){return i+Math.random()*(e-i)}function rp(i){return i*(.5-Math.random())}function sp(i){i!==void 0&&(Th=i);let e=Th+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function ap(i){return i*ar}function op(i){return i*gr}function cp(i){return(i&i-1)===0&&i!==0}function lp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function hp(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function dp(i,e,t,n,r){let s=Math.cos,a=Math.sin,o=s(t/2),c=a(t/2),l=s((e+n)/2),h=a((e+n)/2),d=s((e-n)/2),u=a((e-n)/2),p=s((n-e)/2),g=a((n-e)/2);switch(r){case"XYX":i.set(o*h,c*d,c*u,o*l);break;case"YZY":i.set(c*u,o*h,c*d,o*l);break;case"ZXZ":i.set(c*d,c*u,o*h,o*l);break;case"XZX":i.set(o*h,c*g,c*p,o*l);break;case"YXY":i.set(c*p,o*h,c*g,o*l);break;case"ZYZ":i.set(c*g,c*p,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function fn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function rt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}function td(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function jr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function up(){let i=jr("canvas");return i.style.display="block",i}function Xr(i){i in Rh||(Rh[i]=!0,console.warn(i))}function pp(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}function fp(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function mp(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}function Hn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function or(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}function ho(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Cc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}function po(i,e,t,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){Mi.fromArray(i,s);let o=r.x*Math.abs(Mi.x)+r.y*Math.abs(Mi.y)+r.z*Math.abs(Mi.z),c=e.dot(Mi),l=t.dot(Mi),h=n.dot(Mi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}function To(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}function Rp(i,e,t,n,r,s,a,o){let c;if(e.side===Et?c=n.intersectTriangle(a,s,r,!0,o):c=n.intersectTriangle(r,s,a,e.side===jt,o),c===null)return null;Bs.copy(o),Bs.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Bs);return l<t.near||l>t.far?null:{distance:l,point:Bs.clone(),object:i}}function Hs(i,e,t,n,r,s,a,o,c,l){i.getVertexPosition(o,Ns),i.getVertexPosition(c,Us),i.getVertexPosition(l,Fs);let h=Rp(i,e,t,n,Ns,Us,Fs,zh);if(h){let d=new T;ri.getBarycoord(zh,Ns,Us,Fs,d),r&&(h.uv=ri.getInterpolatedAttribute(r,o,c,l,d,new le)),s&&(h.uv1=ri.getInterpolatedAttribute(s,o,c,l,d,new le)),a&&(h.normal=ri.getInterpolatedAttribute(a,o,c,l,d,new T),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:c,c:l,normal:new T,materialIndex:0};ri.getNormal(Ns,Us,Fs,u.normal),h.face=u,h.barycoord=d}return h}function xr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function Ft(i){let e={};for(let t=0;t<i.length;t++){let n=xr(i[t]);for(let r in n)e[r]=n[r]}return e}function wp(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function id(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ke.workingColorSpace}function rd(){let i=null,e=!1,t=null,n=null;function r(s,a){t(s,a),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function Np(i){let e=new WeakMap;function t(o,c){let l=o.array,h=o.usage,d=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,h),o.onUploadCallback();let p;if(l instanceof Float32Array)p=i.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,c,l){let h=c.array,d=c.updateRanges;if(i.bindBuffer(l,o),d.length===0)i.bufferSubData(l,0,h);else{d.sort((p,g)=>p.start-g.start);let u=0;for(let p=1;p<d.length;p++){let g=d[u],_=d[p];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++u,d[u]=_)}d.length=u+1;for(let p=0,g=d.length;p<g;p++){let _=d[p];i.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:r,remove:s,update:a}}function g2(i,e,t,n,r,s,a){let o=new Fe(0),c=s===!0?0:1,l,h,d=null,u=0,p=null;function g(v){let M=v.isScene===!0?v.background:null;return M&&M.isTexture&&(M=(v.backgroundBlurriness>0?t:e).get(M)),M}function _(v){let M=!1,x=g(v);x===null?f(o,c):x&&x.isColor&&(f(x,1),M=!0);let D=i.xr.getEnvironmentBlendMode();D==="additive"?n.buffers.color.setClear(0,0,0,1,a):D==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(v,M){let x=g(M);x&&(x.isCubeTexture||x.mapping===za)?(h===void 0&&(h=new Pe(new Ot(1,1,1),new Mn({name:"BackgroundCubeMaterial",uniforms:xr(xn.backgroundCube.uniforms),vertexShader:xn.backgroundCube.vertexShader,fragmentShader:xn.backgroundCube.fragmentShader,side:Et,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(D,R,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),vi.copy(M.backgroundRotation),vi.x*=-1,vi.y*=-1,vi.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(vi.y*=-1,vi.z*=-1),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(m2.makeRotationFromEuler(vi)),h.material.toneMapped=Ke.getTransfer(x.colorSpace)!==st,(d!==x||u!==x.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,d=x,u=x.version,p=i.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Pe(new br(2,2),new Mn({name:"BackgroundMaterial",uniforms:xr(xn.background.uniforms),vertexShader:xn.background.vertexShader,fragmentShader:xn.background.fragmentShader,side:jt,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=Ke.getTransfer(x.colorSpace)!==st,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(d!==x||u!==x.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,d=x,u=x.version,p=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function f(v,M){v.getRGB(Gs,id(i)),n.buffers.color.setClear(Gs.r,Gs.g,Gs.b,M,a)}return{getClearColor:function(){return o},setClearColor:function(v,M=1){o.set(v),c=M,f(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,f(o,c)},render:_,addToRenderList:m}}function _2(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=u(null),s=r,a=!1;function o(A,C,H,O,F){let Y=!1,V=d(O,H,C);s!==V&&(s=V,l(s.object)),Y=p(A,O,H,F),Y&&g(A,O,H,F),F!==null&&e.update(F,i.ELEMENT_ARRAY_BUFFER),(Y||a)&&(a=!1,x(A,C,H,O),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function c(){return i.createVertexArray()}function l(A){return i.bindVertexArray(A)}function h(A){return i.deleteVertexArray(A)}function d(A,C,H){let O=H.wireframe===!0,F=n[A.id];F===void 0&&(F={},n[A.id]=F);let Y=F[C.id];Y===void 0&&(Y={},F[C.id]=Y);let V=Y[O];return V===void 0&&(V=u(c()),Y[O]=V),V}function u(A){let C=[],H=[],O=[];for(let F=0;F<t;F++)C[F]=0,H[F]=0,O[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:H,attributeDivisors:O,object:A,attributes:{},index:null}}function p(A,C,H,O){let F=s.attributes,Y=C.attributes,V=0,j=H.getAttributes();for(let z in j)if(j[z].location>=0){let me=F[z],Ae=Y[z];if(Ae===void 0&&(z==="instanceMatrix"&&A.instanceMatrix&&(Ae=A.instanceMatrix),z==="instanceColor"&&A.instanceColor&&(Ae=A.instanceColor)),me===void 0||me.attribute!==Ae||Ae&&me.data!==Ae.data)return!0;V++}return s.attributesNum!==V||s.index!==O}function g(A,C,H,O){let F={},Y=C.attributes,V=0,j=H.getAttributes();for(let z in j)if(j[z].location>=0){let me=Y[z];me===void 0&&(z==="instanceMatrix"&&A.instanceMatrix&&(me=A.instanceMatrix),z==="instanceColor"&&A.instanceColor&&(me=A.instanceColor));let Ae={};Ae.attribute=me,me&&me.data&&(Ae.data=me.data),F[z]=Ae,V++}s.attributes=F,s.attributesNum=V,s.index=O}function _(){let A=s.newAttributes;for(let C=0,H=A.length;C<H;C++)A[C]=0}function m(A){f(A,0)}function f(A,C){let H=s.newAttributes,O=s.enabledAttributes,F=s.attributeDivisors;H[A]=1,O[A]===0&&(i.enableVertexAttribArray(A),O[A]=1),F[A]!==C&&(i.vertexAttribDivisor(A,C),F[A]=C)}function v(){let A=s.newAttributes,C=s.enabledAttributes;for(let H=0,O=C.length;H<O;H++)C[H]!==A[H]&&(i.disableVertexAttribArray(H),C[H]=0)}function M(A,C,H,O,F,Y,V){V===!0?i.vertexAttribIPointer(A,C,H,F,Y):i.vertexAttribPointer(A,C,H,O,F,Y)}function x(A,C,H,O){_();let F=O.attributes,Y=H.getAttributes(),V=C.defaultAttributeValues;for(let j in Y){let z=Y[j];if(z.location>=0){let ce=F[j];if(ce===void 0&&(j==="instanceMatrix"&&A.instanceMatrix&&(ce=A.instanceMatrix),j==="instanceColor"&&A.instanceColor&&(ce=A.instanceColor)),ce!==void 0){let me=ce.normalized,Ae=ce.itemSize,Be=e.get(ce);if(Be===void 0)continue;let qe=Be.buffer,k=Be.type,ie=Be.bytesPerElement,Me=k===i.INT||k===i.UNSIGNED_INT||ce.gpuType===dl;if(ce.isInterleavedBufferAttribute){let re=ce.data,we=re.stride,Oe=ce.offset;if(re.isInstancedInterleavedBuffer){for(let Ne=0;Ne<z.locationSize;Ne++)f(z.location+Ne,re.meshPerAttribute);A.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let Ne=0;Ne<z.locationSize;Ne++)m(z.location+Ne);i.bindBuffer(i.ARRAY_BUFFER,qe);for(let Ne=0;Ne<z.locationSize;Ne++)M(z.location+Ne,Ae/z.locationSize,k,me,we*ie,(Oe+Ae/z.locationSize*Ne)*ie,Me)}else{if(ce.isInstancedBufferAttribute){for(let re=0;re<z.locationSize;re++)f(z.location+re,ce.meshPerAttribute);A.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let re=0;re<z.locationSize;re++)m(z.location+re);i.bindBuffer(i.ARRAY_BUFFER,qe);for(let re=0;re<z.locationSize;re++)M(z.location+re,Ae/z.locationSize,k,me,Ae*ie,Ae/z.locationSize*re*ie,Me)}}else if(V!==void 0){let me=V[j];if(me!==void 0)switch(me.length){case 2:i.vertexAttrib2fv(z.location,me);break;case 3:i.vertexAttrib3fv(z.location,me);break;case 4:i.vertexAttrib4fv(z.location,me);break;default:i.vertexAttrib1fv(z.location,me)}}}}v()}function D(){P();for(let A in n){let C=n[A];for(let H in C){let O=C[H];for(let F in O)h(O[F].object),delete O[F];delete C[H]}delete n[A]}}function R(A){if(n[A.id]===void 0)return;let C=n[A.id];for(let H in C){let O=C[H];for(let F in O)h(O[F].object),delete O[F];delete C[H]}delete n[A.id]}function I(A){for(let C in n){let H=n[C];if(H[A.id]===void 0)continue;let O=H[A.id];for(let F in O)h(O[F].object),delete O[F];delete H[A.id]}}function P(){y(),a=!0,s!==r&&(s=r,l(s.object))}function y(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:P,resetDefaultState:y,dispose:D,releaseStatesOfGeometry:R,releaseStatesOfProgram:I,initAttributes:_,enableAttribute:m,disableUnusedAttributes:v}}function x2(i,e,t){let n;function r(l){n=l}function s(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function a(l,h,d){d!==0&&(i.drawArraysInstanced(n,l,h,d),t.update(h,n,d))}function o(l,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,d);let p=0;for(let g=0;g<d;g++)p+=h[g];t.update(p,n,1)}function c(l,h,d,u){if(d===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<l.length;g++)a(l[g],h[g],u[g]);else{p.multiDrawArraysInstancedWEBGL(n,l,0,h,0,u,0,d);let g=0;for(let _=0;_<d;_++)g+=h[_]*u[_];t.update(g,n,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function b2(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let I=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(I){return!(I!==Qt&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(I){let P=I===ps&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(I!==Vn&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==mn&&!P)}function c(I){if(I==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let d=t.logarithmicDepthBuffer===!0,u=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),D=g>0,R=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reverseDepthBuffer:u,maxTextures:p,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:v,maxVaryings:M,maxFragmentUniforms:x,vertexTextures:D,maxSamples:R}}function A2(i){let e=this,t=null,n=0,r=!1,s=!1,a=new Fn,o=new ze,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let p=d.length!==0||u||n!==0||r;return r=u,n=d.length,p},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,p){let g=d.clippingPlanes,_=d.clipIntersection,m=d.clipShadows,f=i.get(d);if(!r||g===null||g.length===0||s&&!m)s?h(null):l();else{let v=s?0:n,M=v*4,x=f.clippingState||null;c.value=x,x=h(g,u,M,p);for(let D=0;D!==M;++D)x[D]=t[D];f.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,u,p,g){let _=d!==null?d.length:0,m=null;if(_!==0){if(m=c.value,g!==!0||m===null){let f=p+_*4,v=u.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<f)&&(m=new Float32Array(f));for(let M=0,x=p;M!==_;++M,x+=4)a.copy(d[M]).applyMatrix4(v,o),a.normal.toArray(m,x),m[x+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function M2(i){let e=new WeakMap;function t(a,o){return o===ec?a.mapping=hr:o===tc&&(a.mapping=dr),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===ec||o===tc)if(e.has(a)){let c=e.get(a).texture;return t(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new Dc(c.height);return l.fromEquirectangularTexture(i,a),e.set(a,l),a.addEventListener("dispose",r),t(l.texture,a.mapping)}else return null}}return a}function r(a){let o=a.target;o.removeEventListener("dispose",r);let c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}function y2(i){let e=[],t=[],n=[],r=i,s=i-nr+1+Jh.length;for(let a=0;a<s;a++){let o=Math.pow(2,r);t.push(o);let c=1/o;a>i-nr?c=Jh[a-i+nr-1]:a===0&&(c=0),n.push(c);let l=1/(o-2),h=-l,d=1+l,u=[h,h,d,h,d,d,h,h,d,d,h,d],p=6,g=6,_=3,m=2,f=1,v=new Float32Array(_*g*p),M=new Float32Array(m*g*p),x=new Float32Array(f*g*p);for(let R=0;R<p;R++){let I=R%3*2/3-1,P=R>2?0:-1,y=[I,P,0,I+2/3,P,0,I+2/3,P+1,0,I,P,0,I+2/3,P+1,0,I,P+1,0];v.set(y,_*g*R),M.set(u,m*g*R);let A=[R,R,R,R,R,R];x.set(A,f*g*R)}let D=new ft;D.setAttribute("position",new At(v,_)),D.setAttribute("uv",new At(M,m)),D.setAttribute("faceIndex",new At(x,f)),e.push(D),r>nr&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Kh(i,e,t){let n=new Gn(i,e,t);return n.texture.mapping=za,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ws(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function S2(i,e,t){let n=new Float32Array(wi),r=new T(0,1,0);return new Mn({name:"SphericalGaussianBlur",defines:{n:wi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:bl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:ai,depthTest:!1,depthWrite:!1})}function Qh(){return new Mn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:bl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:ai,depthTest:!1,depthWrite:!1})}function qh(){return new Mn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:bl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ai,depthTest:!1,depthWrite:!1})}function bl(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function v2(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let c=o.mapping,l=c===ec||c===tc,h=c===hr||c===dr;if(l||h){let d=e.get(o),u=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return t===null&&(t=new Mr(i)),d=l?t.fromEquirectangular(o,d):t.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),d.texture;if(d!==void 0)return d.texture;{let p=o.image;return l&&p&&p.height>0||h&&p&&r(p)?(t===null&&(t=new Mr(i)),d=l?t.fromEquirectangular(o):t.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),o.addEventListener("dispose",s),d.texture):null}}}return o}function r(o){let c=0,l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function s(o){let c=o.target;c.removeEventListener("dispose",s);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function E2(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&Xr("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function T2(i,e,t,n){let r={},s=new WeakMap;function a(d){let u=d.target;u.index!==null&&e.remove(u.index);for(let g in u.attributes)e.remove(u.attributes[g]);for(let g in u.morphAttributes){let _=u.morphAttributes[g];for(let m=0,f=_.length;m<f;m++)e.remove(_[m])}u.removeEventListener("dispose",a),delete r[u.id];let p=s.get(u);p&&(e.remove(p),s.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function o(d,u){return r[u.id]===!0||(u.addEventListener("dispose",a),r[u.id]=!0,t.memory.geometries++),u}function c(d){let u=d.attributes;for(let g in u)e.update(u[g],i.ARRAY_BUFFER);let p=d.morphAttributes;for(let g in p){let _=p[g];for(let m=0,f=_.length;m<f;m++)e.update(_[m],i.ARRAY_BUFFER)}}function l(d){let u=[],p=d.index,g=d.attributes.position,_=0;if(p!==null){let v=p.array;_=p.version;for(let M=0,x=v.length;M<x;M+=3){let D=v[M+0],R=v[M+1],I=v[M+2];u.push(D,R,R,I,I,D)}}else if(g!==void 0){let v=g.array;_=g.version;for(let M=0,x=v.length/3-1;M<x;M+=3){let D=M+0,R=M+1,I=M+2;u.push(D,R,R,I,I,D)}}else return;let m=new(td(u)?fa:pa)(u,1);m.version=_;let f=s.get(d);f&&e.remove(f),s.set(d,m)}function h(d){let u=s.get(d);if(u){let p=d.index;p!==null&&u.version<p.version&&l(d)}else l(d);return s.get(d)}return{get:o,update:c,getWireframeAttribute:h}}function R2(i,e,t){let n;function r(u){n=u}let s,a;function o(u){s=u.type,a=u.bytesPerElement}function c(u,p){i.drawElements(n,p,s,u*a),t.update(p,n,1)}function l(u,p,g){g!==0&&(i.drawElementsInstanced(n,p,s,u*a,g),t.update(p,n,g))}function h(u,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,s,u,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];t.update(m,n,1)}function d(u,p,g,_){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<u.length;f++)l(u[f]/a,p[f],_[f]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,s,u,0,_,0,g);let f=0;for(let v=0;v<g;v++)f+=p[v]*_[v];t.update(f,n,1)}}this.setMode=r,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function w2(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(s/3);break;case i.LINES:t.lines+=o*(s/2);break;case i.LINE_STRIP:t.lines+=o*(s-1);break;case i.LINE_LOOP:t.lines+=o*s;break;case i.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function C2(i,e,t){let n=new WeakMap,r=new et;function s(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==d){let y=function(){I.dispose(),n.delete(o),o.removeEventListener("dispose",y)};u!==void 0&&u.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],M=0;p===!0&&(M=1),g===!0&&(M=2),_===!0&&(M=3);let x=o.attributes.position.count*M,D=1;x>e.maxTextureSize&&(D=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let R=new Float32Array(x*D*4*d),I=new da(R,x,D,d);I.type=mn,I.needsUpdate=!0;let P=M*4;for(let A=0;A<d;A++){let C=m[A],H=f[A],O=v[A],F=x*D*4*A;for(let Y=0;Y<C.count;Y++){let V=Y*P;p===!0&&(r.fromBufferAttribute(C,Y),R[F+V+0]=r.x,R[F+V+1]=r.y,R[F+V+2]=r.z,R[F+V+3]=0),g===!0&&(r.fromBufferAttribute(H,Y),R[F+V+4]=r.x,R[F+V+5]=r.y,R[F+V+6]=r.z,R[F+V+7]=0),_===!0&&(r.fromBufferAttribute(O,Y),R[F+V+8]=r.x,R[F+V+9]=r.y,R[F+V+10]=r.z,R[F+V+11]=O.itemSize===4?r.w:1)}}u={count:d,texture:I,size:new le(x,D)},n.set(o,u),o.addEventListener("dispose",y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let p=0;for(let _=0;_<l.length;_++)p+=l[_];let g=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:s}}function I2(i,e,t,n){let r=new WeakMap;function s(c){let l=n.render.frame,h=c.geometry,d=e.get(c,h);if(r.get(d)!==l&&(e.update(d),r.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),r.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){let u=c.skeleton;r.get(u)!==l&&(u.update(),r.set(u,l))}return d}function a(){r=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:a}}function Cr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=e0[r];if(s===void 0&&(s=new Float32Array(r),e0[r]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(s,o)}return s}function Mt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function yt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Ja(i,e){let t=t0[e];t===void 0&&(t=new Int32Array(e),t0[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function P2(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function L2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mt(t,e))return;i.uniform2fv(this.addr,e),yt(t,e)}}function D2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Mt(t,e))return;i.uniform3fv(this.addr,e),yt(t,e)}}function N2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mt(t,e))return;i.uniform4fv(this.addr,e),yt(t,e)}}function U2(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Mt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),yt(t,e)}else{if(Mt(t,n))return;r0.set(n),i.uniformMatrix2fv(this.addr,!1,r0),yt(t,n)}}function F2(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Mt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),yt(t,e)}else{if(Mt(t,n))return;i0.set(n),i.uniformMatrix3fv(this.addr,!1,i0),yt(t,n)}}function O2(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Mt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),yt(t,e)}else{if(Mt(t,n))return;n0.set(n),i.uniformMatrix4fv(this.addr,!1,n0),yt(t,n)}}function B2(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function H2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mt(t,e))return;i.uniform2iv(this.addr,e),yt(t,e)}}function V2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Mt(t,e))return;i.uniform3iv(this.addr,e),yt(t,e)}}function G2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mt(t,e))return;i.uniform4iv(this.addr,e),yt(t,e)}}function W2(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function X2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mt(t,e))return;i.uniform2uiv(this.addr,e),yt(t,e)}}function z2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Mt(t,e))return;i.uniform3uiv(this.addr,e),yt(t,e)}}function Y2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mt(t,e))return;i.uniform4uiv(this.addr,e),yt(t,e)}}function $2(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(jh.compareFunction=ed,s=jh):s=sd,t.setTexture2D(e||s,r)}function J2(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||od,r)}function k2(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||cd,r)}function Z2(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||ad,r)}function K2(i){switch(i){case 5126:return P2;case 35664:return L2;case 35665:return D2;case 35666:return N2;case 35674:return U2;case 35675:return F2;case 35676:return O2;case 5124:case 35670:return B2;case 35667:case 35671:return H2;case 35668:case 35672:return V2;case 35669:case 35673:return G2;case 5125:return W2;case 36294:return X2;case 36295:return z2;case 36296:return Y2;case 35678:case 36198:case 36298:case 36306:case 35682:return $2;case 35679:case 36299:case 36307:return J2;case 35680:case 36300:case 36308:case 36293:return k2;case 36289:case 36303:case 36311:case 36292:return Z2}}function Q2(i,e){i.uniform1fv(this.addr,e)}function q2(i,e){let t=Cr(e,this.size,2);i.uniform2fv(this.addr,t)}function j2(i,e){let t=Cr(e,this.size,3);i.uniform3fv(this.addr,t)}function em(i,e){let t=Cr(e,this.size,4);i.uniform4fv(this.addr,t)}function tm(i,e){let t=Cr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function nm(i,e){let t=Cr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function im(i,e){let t=Cr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function rm(i,e){i.uniform1iv(this.addr,e)}function sm(i,e){i.uniform2iv(this.addr,e)}function am(i,e){i.uniform3iv(this.addr,e)}function om(i,e){i.uniform4iv(this.addr,e)}function cm(i,e){i.uniform1uiv(this.addr,e)}function lm(i,e){i.uniform2uiv(this.addr,e)}function hm(i,e){i.uniform3uiv(this.addr,e)}function dm(i,e){i.uniform4uiv(this.addr,e)}function um(i,e,t){let n=this.cache,r=e.length,s=Ja(t,r);Mt(n,s)||(i.uniform1iv(this.addr,s),yt(n,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||sd,s[a])}function pm(i,e,t){let n=this.cache,r=e.length,s=Ja(t,r);Mt(n,s)||(i.uniform1iv(this.addr,s),yt(n,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||od,s[a])}function fm(i,e,t){let n=this.cache,r=e.length,s=Ja(t,r);Mt(n,s)||(i.uniform1iv(this.addr,s),yt(n,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||cd,s[a])}function mm(i,e,t){let n=this.cache,r=e.length,s=Ja(t,r);Mt(n,s)||(i.uniform1iv(this.addr,s),yt(n,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||ad,s[a])}function gm(i){switch(i){case 5126:return Q2;case 35664:return q2;case 35665:return j2;case 35666:return em;case 35674:return tm;case 35675:return nm;case 35676:return im;case 5124:case 35670:return rm;case 35667:case 35671:return sm;case 35668:case 35672:return am;case 35669:case 35673:return om;case 5125:return cm;case 36294:return lm;case 36295:return hm;case 36296:return dm;case 35678:case 36198:case 36298:case 36306:case 35682:return um;case 35679:case 36299:case 36307:return pm;case 35680:case 36300:case 36308:case 36293:return fm;case 36289:case 36303:case 36311:case 36292:return mm}}function s0(i,e){i.seq.push(e),i.map[e.id]=e}function _m(i,e,t){let n=i.name,r=n.length;for(Uo.lastIndex=0;;){let s=Uo.exec(n),a=Uo.lastIndex,o=s[1],c=s[2]==="]",l=s[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===r){s0(t,l===void 0?new Nc(o,i,e):new Uc(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new Fc(o),s0(t,d)),t=d}}}function a0(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}function Am(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}function Mm(i){Ke._getMatrix(o0,Ke.workingColorSpace,i);let e=`mat3( ${o0.elements.map(t=>t.toFixed(4))} )`;switch(Ke.getTransfer(i)){case $a:return[e,"LinearTransferOETF"];case st:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function c0(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=i.getShaderInfoLog(e).trim();if(n&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let a=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+Am(i.getShaderSource(e),a)}else return r}function ym(i,e){let t=Mm(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Sm(i,e){let t;switch(e){case Lu:t="Linear";break;case Du:t="Reinhard";break;case Nu:t="Cineon";break;case ll:t="ACESFilmic";break;case Fu:t="AgX";break;case Ou:t="Neutral";break;case Uu:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function vm(){Ke.getLuminanceCoefficients(Xs);let i=Xs.x.toFixed(4),e=Xs.y.toFixed(4),t=Xs.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Em(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(zr).join(`
`)}function Tm(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Rm(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),a=s.name,o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function zr(i){return i!==""}function l0(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function h0(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function Oc(i){return i.replace(wm,Im)}function Im(i,e){let t=Ye[e];if(t===void 0){let n=Cm.get(e);if(n!==void 0)t=Ye[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Oc(t)}function d0(i){return i.replace(Pm,Lm)}function Lm(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function u0(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Dm(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===V0?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===cl?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Un&&(e="SHADOWMAP_TYPE_VSM"),e}function Nm(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case hr:case dr:e="ENVMAP_TYPE_CUBE";break;case za:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Um(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case dr:e="ENVMAP_MODE_REFRACTION";break}return e}function Fm(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case G0:e="ENVMAP_BLENDING_MULTIPLY";break;case Iu:e="ENVMAP_BLENDING_MIX";break;case Pu:e="ENVMAP_BLENDING_ADD";break}return e}function Om(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function Bm(i,e,t,n){let r=i.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,c=Dm(t),l=Nm(t),h=Um(t),d=Fm(t),u=Om(t),p=Em(t),g=Tm(s),_=r.createProgram(),m,f,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(zr).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(zr).join(`
`),f.length>0&&(f+=`
`)):(m=[u0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(zr).join(`
`),f=[u0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==oi?"#define TONE_MAPPING":"",t.toneMapping!==oi?Ye.tonemapping_pars_fragment:"",t.toneMapping!==oi?Sm("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ye.colorspace_pars_fragment,ym("linearToOutputTexel",t.outputColorSpace),vm(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(zr).join(`
`)),a=Oc(a),a=l0(a,t),a=h0(a,t),o=Oc(o),o=l0(o,t),o=h0(o,t),a=d0(a),o=d0(o),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",t.glslVersion===Eh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Eh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let M=v+m+a,x=v+f+o,D=a0(r,r.VERTEX_SHADER,M),R=a0(r,r.FRAGMENT_SHADER,x);r.attachShader(_,D),r.attachShader(_,R),t.index0AttributeName!==void 0?r.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(_,0,"position"),r.linkProgram(_);function I(C){if(i.debug.checkShaderErrors){let H=r.getProgramInfoLog(_).trim(),O=r.getShaderInfoLog(D).trim(),F=r.getShaderInfoLog(R).trim(),Y=!0,V=!0;if(r.getProgramParameter(_,r.LINK_STATUS)===!1)if(Y=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,_,D,R);else{let j=c0(r,D,"vertex"),z=c0(r,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(_,r.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+H+`
`+j+`
`+z)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(O===""||F==="")&&(V=!1);V&&(C.diagnostics={runnable:Y,programLog:H,vertexShader:{log:O,prefix:m},fragmentShader:{log:F,prefix:f}})}r.deleteShader(D),r.deleteShader(R),P=new cr(r,_),y=Rm(r,_)}let P;this.getUniforms=function(){return P===void 0&&I(this),P};let y;this.getAttributes=function(){return y===void 0&&I(this),y};let A=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=r.getProgramParameter(_,xm)),A},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=bm++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=D,this.fragmentShader=R,this}function Vm(i,e,t,n,r,s,a){let o=new ua,c=new Bc,l=new Set,h=[],d=r.logarithmicDepthBuffer,u=r.vertexTextures,p=r.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(y){return l.add(y),y===0?"uv":`uv${y}`}function m(y,A,C,H,O){let F=H.fog,Y=O.geometry,V=y.isMeshStandardMaterial?H.environment:null,j=(y.isMeshStandardMaterial?t:e).get(y.envMap||V),z=j&&j.mapping===za?j.image.height:null,ce=g[y.type];y.precision!==null&&(p=r.getMaxPrecision(y.precision),p!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",p,"instead."));let me=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Ae=me!==void 0?me.length:0,Be=0;Y.morphAttributes.position!==void 0&&(Be=1),Y.morphAttributes.normal!==void 0&&(Be=2),Y.morphAttributes.color!==void 0&&(Be=3);let qe,k,ie,Me;if(ce){let it=xn[ce];qe=it.vertexShader,k=it.fragmentShader}else qe=y.vertexShader,k=y.fragmentShader,c.update(y),ie=c.getVertexShaderID(y),Me=c.getFragmentShaderID(y);let re=i.getRenderTarget(),we=i.state.buffers.depth.getReversed(),Oe=O.isInstancedMesh===!0,Ne=O.isBatchedMesh===!0,Ze=!!y.map,Q=!!y.matcap,ne=!!j,w=!!y.aoMap,Se=!!y.lightMap,te=!!y.bumpMap,ge=!!y.normalMap,oe=!!y.displacementMap,De=!!y.emissiveMap,_e=!!y.metalnessMap,E=!!y.roughnessMap,b=y.anisotropy>0,B=y.clearcoat>0,$=y.dispersion>0,q=y.iridescence>0,J=y.sheen>0,ye=y.transmission>0,he=b&&!!y.anisotropyMap,pe=B&&!!y.clearcoatMap,$e=B&&!!y.clearcoatNormalMap,ee=B&&!!y.clearcoatRoughnessMap,be=q&&!!y.iridescenceMap,Le=q&&!!y.iridescenceThicknessMap,Ue=J&&!!y.sheenColorMap,Z=J&&!!y.sheenRoughnessMap,ve=!!y.specularMap,Ce=!!y.specularColorMap,Ge=!!y.specularIntensityMap,L=ye&&!!y.transmissionMap,ae=ye&&!!y.thicknessMap,X=!!y.gradientMap,K=!!y.alphaMap,de=y.alphaTest>0,fe=!!y.alphaHash,We=!!y.extensions,pt=oi;y.toneMapped&&(re===null||re.isXRRenderTarget===!0)&&(pt=i.toneMapping);let wt={shaderID:ce,shaderType:y.type,shaderName:y.name,vertexShader:qe,fragmentShader:k,defines:y.defines,customVertexShaderID:ie,customFragmentShaderID:Me,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:p,batching:Ne,batchingColor:Ne&&O._colorsTexture!==null,instancing:Oe,instancingColor:Oe&&O.instanceColor!==null,instancingMorph:Oe&&O.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:re===null?i.outputColorSpace:re.isXRRenderTarget===!0?re.texture.colorSpace:Dt,alphaToCoverage:!!y.alphaToCoverage,map:Ze,matcap:Q,envMap:ne,envMapMode:ne&&j.mapping,envMapCubeUVHeight:z,aoMap:w,lightMap:Se,bumpMap:te,normalMap:ge,displacementMap:u&&oe,emissiveMap:De,normalMapObjectSpace:ge&&y.normalMapType===Wu,normalMapTangentSpace:ge&&y.normalMapType===j0,metalnessMap:_e,roughnessMap:E,anisotropy:b,anisotropyMap:he,clearcoat:B,clearcoatMap:pe,clearcoatNormalMap:$e,clearcoatRoughnessMap:ee,dispersion:$,iridescence:q,iridescenceMap:be,iridescenceThicknessMap:Le,sheen:J,sheenColorMap:Ue,sheenRoughnessMap:Z,specularMap:ve,specularColorMap:Ce,specularIntensityMap:Ge,transmission:ye,transmissionMap:L,thicknessMap:ae,gradientMap:X,opaque:y.transparent===!1&&y.blending===rr&&y.alphaToCoverage===!1,alphaMap:K,alphaTest:de,alphaHash:fe,combine:y.combine,mapUv:Ze&&_(y.map.channel),aoMapUv:w&&_(y.aoMap.channel),lightMapUv:Se&&_(y.lightMap.channel),bumpMapUv:te&&_(y.bumpMap.channel),normalMapUv:ge&&_(y.normalMap.channel),displacementMapUv:oe&&_(y.displacementMap.channel),emissiveMapUv:De&&_(y.emissiveMap.channel),metalnessMapUv:_e&&_(y.metalnessMap.channel),roughnessMapUv:E&&_(y.roughnessMap.channel),anisotropyMapUv:he&&_(y.anisotropyMap.channel),clearcoatMapUv:pe&&_(y.clearcoatMap.channel),clearcoatNormalMapUv:$e&&_(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ee&&_(y.clearcoatRoughnessMap.channel),iridescenceMapUv:be&&_(y.iridescenceMap.channel),iridescenceThicknessMapUv:Le&&_(y.iridescenceThicknessMap.channel),sheenColorMapUv:Ue&&_(y.sheenColorMap.channel),sheenRoughnessMapUv:Z&&_(y.sheenRoughnessMap.channel),specularMapUv:ve&&_(y.specularMap.channel),specularColorMapUv:Ce&&_(y.specularColorMap.channel),specularIntensityMapUv:Ge&&_(y.specularIntensityMap.channel),transmissionMapUv:L&&_(y.transmissionMap.channel),thicknessMapUv:ae&&_(y.thicknessMap.channel),alphaMapUv:K&&_(y.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(ge||b),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!Y.attributes.uv&&(Ze||K),fog:!!F,useFog:y.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:we,skinning:O.isSkinnedMesh===!0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:Ae,morphTextureStride:Be,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:pt,decodeVideoTexture:Ze&&y.map.isVideoTexture===!0&&Ke.getTransfer(y.map.colorSpace)===st,decodeVideoTextureEmissive:De&&y.emissiveMap.isVideoTexture===!0&&Ke.getTransfer(y.emissiveMap.colorSpace)===st,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Kt,flipSided:y.side===Et,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:We&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(We&&y.extensions.multiDraw===!0||Ne)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return wt.vertexUv1s=l.has(1),wt.vertexUv2s=l.has(2),wt.vertexUv3s=l.has(3),l.clear(),wt}function f(y){let A=[];if(y.shaderID?A.push(y.shaderID):(A.push(y.customVertexShaderID),A.push(y.customFragmentShaderID)),y.defines!==void 0)for(let C in y.defines)A.push(C),A.push(y.defines[C]);return y.isRawShaderMaterial===!1&&(v(A,y),M(A,y),A.push(i.outputColorSpace)),A.push(y.customProgramCacheKey),A.join()}function v(y,A){y.push(A.precision),y.push(A.outputColorSpace),y.push(A.envMapMode),y.push(A.envMapCubeUVHeight),y.push(A.mapUv),y.push(A.alphaMapUv),y.push(A.lightMapUv),y.push(A.aoMapUv),y.push(A.bumpMapUv),y.push(A.normalMapUv),y.push(A.displacementMapUv),y.push(A.emissiveMapUv),y.push(A.metalnessMapUv),y.push(A.roughnessMapUv),y.push(A.anisotropyMapUv),y.push(A.clearcoatMapUv),y.push(A.clearcoatNormalMapUv),y.push(A.clearcoatRoughnessMapUv),y.push(A.iridescenceMapUv),y.push(A.iridescenceThicknessMapUv),y.push(A.sheenColorMapUv),y.push(A.sheenRoughnessMapUv),y.push(A.specularMapUv),y.push(A.specularColorMapUv),y.push(A.specularIntensityMapUv),y.push(A.transmissionMapUv),y.push(A.thicknessMapUv),y.push(A.combine),y.push(A.fogExp2),y.push(A.sizeAttenuation),y.push(A.morphTargetsCount),y.push(A.morphAttributeCount),y.push(A.numDirLights),y.push(A.numPointLights),y.push(A.numSpotLights),y.push(A.numSpotLightMaps),y.push(A.numHemiLights),y.push(A.numRectAreaLights),y.push(A.numDirLightShadows),y.push(A.numPointLightShadows),y.push(A.numSpotLightShadows),y.push(A.numSpotLightShadowsWithMaps),y.push(A.numLightProbes),y.push(A.shadowMapType),y.push(A.toneMapping),y.push(A.numClippingPlanes),y.push(A.numClipIntersection),y.push(A.depthPacking)}function M(y,A){o.disableAll(),A.supportsVertexTextures&&o.enable(0),A.instancing&&o.enable(1),A.instancingColor&&o.enable(2),A.instancingMorph&&o.enable(3),A.matcap&&o.enable(4),A.envMap&&o.enable(5),A.normalMapObjectSpace&&o.enable(6),A.normalMapTangentSpace&&o.enable(7),A.clearcoat&&o.enable(8),A.iridescence&&o.enable(9),A.alphaTest&&o.enable(10),A.vertexColors&&o.enable(11),A.vertexAlphas&&o.enable(12),A.vertexUv1s&&o.enable(13),A.vertexUv2s&&o.enable(14),A.vertexUv3s&&o.enable(15),A.vertexTangents&&o.enable(16),A.anisotropy&&o.enable(17),A.alphaHash&&o.enable(18),A.batching&&o.enable(19),A.dispersion&&o.enable(20),A.batchingColor&&o.enable(21),y.push(o.mask),o.disableAll(),A.fog&&o.enable(0),A.useFog&&o.enable(1),A.flatShading&&o.enable(2),A.logarithmicDepthBuffer&&o.enable(3),A.reverseDepthBuffer&&o.enable(4),A.skinning&&o.enable(5),A.morphTargets&&o.enable(6),A.morphNormals&&o.enable(7),A.morphColors&&o.enable(8),A.premultipliedAlpha&&o.enable(9),A.shadowMapEnabled&&o.enable(10),A.doubleSided&&o.enable(11),A.flipSided&&o.enable(12),A.useDepthPacking&&o.enable(13),A.dithering&&o.enable(14),A.transmission&&o.enable(15),A.sheen&&o.enable(16),A.opaque&&o.enable(17),A.pointsUvs&&o.enable(18),A.decodeVideoTexture&&o.enable(19),A.decodeVideoTextureEmissive&&o.enable(20),A.alphaToCoverage&&o.enable(21),y.push(o.mask)}function x(y){let A=g[y.type],C;if(A){let H=xn[A];C=Cp.clone(H.uniforms)}else C=y.uniforms;return C}function D(y,A){let C;for(let H=0,O=h.length;H<O;H++){let F=h[H];if(F.cacheKey===A){C=F,++C.usedTimes;break}}return C===void 0&&(C=new Bm(i,A,y,s),h.push(C)),C}function R(y){if(--y.usedTimes===0){let A=h.indexOf(y);h[A]=h[h.length-1],h.pop(),y.destroy()}}function I(y){c.remove(y)}function P(){c.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:x,acquireProgram:D,releaseProgram:R,releaseShaderCache:I,programs:h,dispose:P}}function Gm(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function r(a,o,c){i.get(a)[o]=c}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function Wm(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function p0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function f0(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function a(d,u,p,g,_,m){let f=i[e];return f===void 0?(f={id:d.id,object:d,geometry:u,material:p,groupOrder:g,renderOrder:d.renderOrder,z:_,group:m},i[e]=f):(f.id=d.id,f.object=d,f.geometry=u,f.material=p,f.groupOrder=g,f.renderOrder=d.renderOrder,f.z=_,f.group=m),e++,f}function o(d,u,p,g,_,m){let f=a(d,u,p,g,_,m);p.transmission>0?n.push(f):p.transparent===!0?r.push(f):t.push(f)}function c(d,u,p,g,_,m){let f=a(d,u,p,g,_,m);p.transmission>0?n.unshift(f):p.transparent===!0?r.unshift(f):t.unshift(f)}function l(d,u){t.length>1&&t.sort(d||Wm),n.length>1&&n.sort(u||p0),r.length>1&&r.sort(u||p0)}function h(){for(let d=e,u=i.length;d<u;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:o,unshift:c,finish:h,sort:l}}function Xm(){let i=new WeakMap;function e(n,r){let s=i.get(n),a;return s===void 0?(a=new f0,i.set(n,[a])):r>=s.length?(a=new f0,s.push(a)):a=s[r],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function zm(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new T,color:new Fe};break;case"SpotLight":t={position:new T,direction:new T,color:new Fe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new T,color:new Fe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new T,skyColor:new Fe,groundColor:new Fe};break;case"RectAreaLight":t={color:new Fe,position:new T,halfWidth:new T,halfHeight:new T};break}return i[e.id]=t,t}}}function Ym(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}function Jm(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function km(i){let e=new zm,t=Ym(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new T);let r=new T,s=new Ve,a=new Ve;function o(l){let h=0,d=0,u=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let p=0,g=0,_=0,m=0,f=0,v=0,M=0,x=0,D=0,R=0,I=0;l.sort(Jm);for(let y=0,A=l.length;y<A;y++){let C=l[y],H=C.color,O=C.intensity,F=C.distance,Y=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=H.r*O,d+=H.g*O,u+=H.b*O;else if(C.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(C.sh.coefficients[V],O);I++}else if(C.isDirectionalLight){let V=e.get(C);if(V.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let j=C.shadow,z=t.get(C);z.shadowIntensity=j.intensity,z.shadowBias=j.bias,z.shadowNormalBias=j.normalBias,z.shadowRadius=j.radius,z.shadowMapSize=j.mapSize,n.directionalShadow[p]=z,n.directionalShadowMap[p]=Y,n.directionalShadowMatrix[p]=C.shadow.matrix,v++}n.directional[p]=V,p++}else if(C.isSpotLight){let V=e.get(C);V.position.setFromMatrixPosition(C.matrixWorld),V.color.copy(H).multiplyScalar(O),V.distance=F,V.coneCos=Math.cos(C.angle),V.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),V.decay=C.decay,n.spot[_]=V;let j=C.shadow;if(C.map&&(n.spotLightMap[D]=C.map,D++,j.updateMatrices(C),C.castShadow&&R++),n.spotLightMatrix[_]=j.matrix,C.castShadow){let z=t.get(C);z.shadowIntensity=j.intensity,z.shadowBias=j.bias,z.shadowNormalBias=j.normalBias,z.shadowRadius=j.radius,z.shadowMapSize=j.mapSize,n.spotShadow[_]=z,n.spotShadowMap[_]=Y,x++}_++}else if(C.isRectAreaLight){let V=e.get(C);V.color.copy(H).multiplyScalar(O),V.halfWidth.set(C.width*.5,0,0),V.halfHeight.set(0,C.height*.5,0),n.rectArea[m]=V,m++}else if(C.isPointLight){let V=e.get(C);if(V.color.copy(C.color).multiplyScalar(C.intensity),V.distance=C.distance,V.decay=C.decay,C.castShadow){let j=C.shadow,z=t.get(C);z.shadowIntensity=j.intensity,z.shadowBias=j.bias,z.shadowNormalBias=j.normalBias,z.shadowRadius=j.radius,z.shadowMapSize=j.mapSize,z.shadowCameraNear=j.camera.near,z.shadowCameraFar=j.camera.far,n.pointShadow[g]=z,n.pointShadowMap[g]=Y,n.pointShadowMatrix[g]=C.shadow.matrix,M++}n.point[g]=V,g++}else if(C.isHemisphereLight){let V=e.get(C);V.skyColor.copy(C.color).multiplyScalar(O),V.groundColor.copy(C.groundColor).multiplyScalar(O),n.hemi[f]=V,f++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ue.LTC_FLOAT_1,n.rectAreaLTC2=ue.LTC_FLOAT_2):(n.rectAreaLTC1=ue.LTC_HALF_1,n.rectAreaLTC2=ue.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let P=n.hash;(P.directionalLength!==p||P.pointLength!==g||P.spotLength!==_||P.rectAreaLength!==m||P.hemiLength!==f||P.numDirectionalShadows!==v||P.numPointShadows!==M||P.numSpotShadows!==x||P.numSpotMaps!==D||P.numLightProbes!==I)&&(n.directional.length=p,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=f,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=x+D-R,n.spotLightMap.length=D,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=I,P.directionalLength=p,P.pointLength=g,P.spotLength=_,P.rectAreaLength=m,P.hemiLength=f,P.numDirectionalShadows=v,P.numPointShadows=M,P.numSpotShadows=x,P.numSpotMaps=D,P.numLightProbes=I,n.version=$m++)}function c(l,h){let d=0,u=0,p=0,g=0,_=0,m=h.matrixWorldInverse;for(let f=0,v=l.length;f<v;f++){let M=l[f];if(M.isDirectionalLight){let x=n.directional[d];x.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(m),d++}else if(M.isSpotLight){let x=n.spot[p];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(m),p++}else if(M.isRectAreaLight){let x=n.rectArea[g];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(m),a.identity(),s.copy(M.matrixWorld),s.premultiply(m),a.extractRotation(s),x.halfWidth.set(M.width*.5,0,0),x.halfHeight.set(0,M.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),g++}else if(M.isPointLight){let x=n.point[u];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(m),u++}else if(M.isHemisphereLight){let x=n.hemi[_];x.direction.setFromMatrixPosition(M.matrixWorld),x.direction.transformDirection(m),_++}}}return{setup:o,setupView:c,state:n}}function m0(i){let e=new km(i),t=[],n=[];function r(h){l.camera=h,t.length=0,n.length=0}function s(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:o,setupLightsView:c,pushLight:s,pushShadow:a}}function Zm(i){let e=new WeakMap;function t(r,s=0){let a=e.get(r),o;return a===void 0?(o=new m0(i),e.set(r,[o])):s>=a.length?(o=new m0(i),a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}function qm(i,e,t){let n=new es,r=new le,s=new le,a=new et,o=new Vc({depthPacking:Gu}),c=new Gc,l={},h=t.maxTextureSize,d={[jt]:Et,[Et]:jt,[Kt]:Kt},u=new Mn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new le},radius:{value:4}},vertexShader:Km,fragmentShader:Qm}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let g=new ft;g.setAttribute("position",new At(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Pe(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=V0;let f=this.type;this.render=function(R,I,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||R.length===0)return;let y=i.getRenderTarget(),A=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),H=i.state;H.setBlending(ai),H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let O=f!==Un&&this.type===Un,F=f===Un&&this.type!==Un;for(let Y=0,V=R.length;Y<V;Y++){let j=R[Y],z=j.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;r.copy(z.mapSize);let ce=z.getFrameExtents();if(r.multiply(ce),s.copy(z.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/ce.x),r.x=s.x*ce.x,z.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/ce.y),r.y=s.y*ce.y,z.mapSize.y=s.y)),z.map===null||O===!0||F===!0){let Ae=this.type!==Un?{minFilter:Lt,magFilter:Lt}:{};z.map!==null&&z.map.dispose(),z.map=new Gn(r.x,r.y,Ae),z.map.texture.name=j.name+".shadowMap",z.camera.updateProjectionMatrix()}i.setRenderTarget(z.map),i.clear();let me=z.getViewportCount();for(let Ae=0;Ae<me;Ae++){let Be=z.getViewport(Ae);a.set(s.x*Be.x,s.y*Be.y,s.x*Be.z,s.y*Be.w),H.viewport(a),z.updateMatrices(j,Ae),n=z.getFrustum(),x(I,P,z.camera,j,this.type)}z.isPointLightShadow!==!0&&this.type===Un&&v(z,P),z.needsUpdate=!1}f=this.type,m.needsUpdate=!1,i.setRenderTarget(y,A,C)};function v(R,I){let P=e.update(_);u.defines.VSM_SAMPLES!==R.blurSamples&&(u.defines.VSM_SAMPLES=R.blurSamples,p.defines.VSM_SAMPLES=R.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new Gn(r.x,r.y)),u.uniforms.shadow_pass.value=R.map.texture,u.uniforms.resolution.value=R.mapSize,u.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(I,null,P,u,_,null),p.uniforms.shadow_pass.value=R.mapPass.texture,p.uniforms.resolution.value=R.mapSize,p.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(I,null,P,p,_,null)}function M(R,I,P,y){let A=null,C=P.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(C!==void 0)A=C;else if(A=P.isPointLight===!0?c:o,i.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0){let H=A.uuid,O=I.uuid,F=l[H];F===void 0&&(F={},l[H]=F);let Y=F[O];Y===void 0&&(Y=A.clone(),F[O]=Y,I.addEventListener("dispose",D)),A=Y}if(A.visible=I.visible,A.wireframe=I.wireframe,y===Un?A.side=I.shadowSide!==null?I.shadowSide:I.side:A.side=I.shadowSide!==null?I.shadowSide:d[I.side],A.alphaMap=I.alphaMap,A.alphaTest=I.alphaTest,A.map=I.map,A.clipShadows=I.clipShadows,A.clippingPlanes=I.clippingPlanes,A.clipIntersection=I.clipIntersection,A.displacementMap=I.displacementMap,A.displacementScale=I.displacementScale,A.displacementBias=I.displacementBias,A.wireframeLinewidth=I.wireframeLinewidth,A.linewidth=I.linewidth,P.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let H=i.properties.get(A);H.light=P}return A}function x(R,I,P,y,A){if(R.visible===!1)return;if(R.layers.test(I.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&A===Un)&&(!R.frustumCulled||n.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,R.matrixWorld);let O=e.update(R),F=R.material;if(Array.isArray(F)){let Y=O.groups;for(let V=0,j=Y.length;V<j;V++){let z=Y[V],ce=F[z.materialIndex];if(ce&&ce.visible){let me=M(R,ce,y,A);R.onBeforeShadow(i,R,I,P,O,me,z),i.renderBufferDirect(P,null,O,me,R,z),R.onAfterShadow(i,R,I,P,O,me,z)}}}else if(F.visible){let Y=M(R,F,y,A);R.onBeforeShadow(i,R,I,P,O,Y,null),i.renderBufferDirect(P,null,O,Y,R,null),R.onAfterShadow(i,R,I,P,O,Y,null)}}let H=R.children;for(let O=0,F=H.length;O<F;O++)x(H[O],I,P,y,A)}function D(R){R.target.removeEventListener("dispose",D);for(let P in l){let y=l[P],A=R.target.uuid;A in y&&(y[A].dispose(),delete y[A])}}}function e3(i,e){function t(){let L=!1,ae=new et,X=null,K=new et(0,0,0,0);return{setMask:function(de){X!==de&&!L&&(i.colorMask(de,de,de,de),X=de)},setLocked:function(de){L=de},setClear:function(de,fe,We,pt,wt){wt===!0&&(de*=pt,fe*=pt,We*=pt),ae.set(de,fe,We,pt),K.equals(ae)===!1&&(i.clearColor(de,fe,We,pt),K.copy(ae))},reset:function(){L=!1,X=null,K.set(-1,0,0,0)}}}function n(){let L=!1,ae=!1,X=null,K=null,de=null;return{setReversed:function(fe){if(ae!==fe){let We=e.get("EXT_clip_control");ae?We.clipControlEXT(We.LOWER_LEFT_EXT,We.ZERO_TO_ONE_EXT):We.clipControlEXT(We.LOWER_LEFT_EXT,We.NEGATIVE_ONE_TO_ONE_EXT);let pt=de;de=null,this.setClear(pt)}ae=fe},getReversed:function(){return ae},setTest:function(fe){fe?re(i.DEPTH_TEST):we(i.DEPTH_TEST)},setMask:function(fe){X!==fe&&!L&&(i.depthMask(fe),X=fe)},setFunc:function(fe){if(ae&&(fe=jm[fe]),K!==fe){switch(fe){case Jo:i.depthFunc(i.NEVER);break;case ko:i.depthFunc(i.ALWAYS);break;case Zo:i.depthFunc(i.LESS);break;case lr:i.depthFunc(i.LEQUAL);break;case Ko:i.depthFunc(i.EQUAL);break;case Qo:i.depthFunc(i.GEQUAL);break;case qo:i.depthFunc(i.GREATER);break;case jo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}K=fe}},setLocked:function(fe){L=fe},setClear:function(fe){de!==fe&&(ae&&(fe=1-fe),i.clearDepth(fe),de=fe)},reset:function(){L=!1,X=null,K=null,de=null,ae=!1}}}function r(){let L=!1,ae=null,X=null,K=null,de=null,fe=null,We=null,pt=null,wt=null;return{setTest:function(it){L||(it?re(i.STENCIL_TEST):we(i.STENCIL_TEST))},setMask:function(it){ae!==it&&!L&&(i.stencilMask(it),ae=it)},setFunc:function(it,ln,Rn){(X!==it||K!==ln||de!==Rn)&&(i.stencilFunc(it,ln,Rn),X=it,K=ln,de=Rn)},setOp:function(it,ln,Rn){(fe!==it||We!==ln||pt!==Rn)&&(i.stencilOp(it,ln,Rn),fe=it,We=ln,pt=Rn)},setLocked:function(it){L=it},setClear:function(it){wt!==it&&(i.clearStencil(it),wt=it)},reset:function(){L=!1,ae=null,X=null,K=null,de=null,fe=null,We=null,pt=null,wt=null}}}let s=new t,a=new n,o=new r,c=new WeakMap,l=new WeakMap,h={},d={},u=new WeakMap,p=[],g=null,_=!1,m=null,f=null,v=null,M=null,x=null,D=null,R=null,I=new Fe(0,0,0),P=0,y=!1,A=null,C=null,H=null,O=null,F=null,Y=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,j=0,z=i.getParameter(i.VERSION);z.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(z)[1]),V=j>=1):z.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),V=j>=2);let ce=null,me={},Ae=i.getParameter(i.SCISSOR_BOX),Be=i.getParameter(i.VIEWPORT),qe=new et().fromArray(Ae),k=new et().fromArray(Be);function ie(L,ae,X,K){let de=new Uint8Array(4),fe=i.createTexture();i.bindTexture(L,fe),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let We=0;We<X;We++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(ae,0,i.RGBA,1,1,K,0,i.RGBA,i.UNSIGNED_BYTE,de):i.texImage2D(ae+We,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,de);return fe}let Me={};Me[i.TEXTURE_2D]=ie(i.TEXTURE_2D,i.TEXTURE_2D,1),Me[i.TEXTURE_CUBE_MAP]=ie(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Me[i.TEXTURE_2D_ARRAY]=ie(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Me[i.TEXTURE_3D]=ie(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),re(i.DEPTH_TEST),a.setFunc(lr),te(!1),ge(_h),re(i.CULL_FACE),w(ai);function re(L){h[L]!==!0&&(i.enable(L),h[L]=!0)}function we(L){h[L]!==!1&&(i.disable(L),h[L]=!1)}function Oe(L,ae){return d[L]!==ae?(i.bindFramebuffer(L,ae),d[L]=ae,L===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=ae),L===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=ae),!0):!1}function Ne(L,ae){let X=p,K=!1;if(L){X=u.get(ae),X===void 0&&(X=[],u.set(ae,X));let de=L.textures;if(X.length!==de.length||X[0]!==i.COLOR_ATTACHMENT0){for(let fe=0,We=de.length;fe<We;fe++)X[fe]=i.COLOR_ATTACHMENT0+fe;X.length=de.length,K=!0}}else X[0]!==i.BACK&&(X[0]=i.BACK,K=!0);K&&i.drawBuffers(X)}function Ze(L){return g!==L?(i.useProgram(L),g=L,!0):!1}let Q={[Ri]:i.FUNC_ADD,[pu]:i.FUNC_SUBTRACT,[fu]:i.FUNC_REVERSE_SUBTRACT};Q[mu]=i.MIN,Q[gu]=i.MAX;let ne={[_u]:i.ZERO,[xu]:i.ONE,[bu]:i.SRC_COLOR,[Yo]:i.SRC_ALPHA,[Eu]:i.SRC_ALPHA_SATURATE,[Su]:i.DST_COLOR,[Mu]:i.DST_ALPHA,[Au]:i.ONE_MINUS_SRC_COLOR,[$o]:i.ONE_MINUS_SRC_ALPHA,[vu]:i.ONE_MINUS_DST_COLOR,[yu]:i.ONE_MINUS_DST_ALPHA,[Tu]:i.CONSTANT_COLOR,[Ru]:i.ONE_MINUS_CONSTANT_COLOR,[wu]:i.CONSTANT_ALPHA,[Cu]:i.ONE_MINUS_CONSTANT_ALPHA};function w(L,ae,X,K,de,fe,We,pt,wt,it){if(L===ai){_===!0&&(we(i.BLEND),_=!1);return}if(_===!1&&(re(i.BLEND),_=!0),L!==uu){if(L!==m||it!==y){if((f!==Ri||x!==Ri)&&(i.blendEquation(i.FUNC_ADD),f=Ri,x=Ri),it)switch(L){case rr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ca:i.blendFunc(i.ONE,i.ONE);break;case xh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case bh:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case rr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ca:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case xh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case bh:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}v=null,M=null,D=null,R=null,I.set(0,0,0),P=0,m=L,y=it}return}de=de||ae,fe=fe||X,We=We||K,(ae!==f||de!==x)&&(i.blendEquationSeparate(Q[ae],Q[de]),f=ae,x=de),(X!==v||K!==M||fe!==D||We!==R)&&(i.blendFuncSeparate(ne[X],ne[K],ne[fe],ne[We]),v=X,M=K,D=fe,R=We),(pt.equals(I)===!1||wt!==P)&&(i.blendColor(pt.r,pt.g,pt.b,wt),I.copy(pt),P=wt),m=L,y=!1}function Se(L,ae){L.side===Kt?we(i.CULL_FACE):re(i.CULL_FACE);let X=L.side===Et;ae&&(X=!X),te(X),L.blending===rr&&L.transparent===!1?w(ai):w(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),s.setMask(L.colorWrite);let K=L.stencilWrite;o.setTest(K),K&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),De(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?re(i.SAMPLE_ALPHA_TO_COVERAGE):we(i.SAMPLE_ALPHA_TO_COVERAGE)}function te(L){A!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),A=L)}function ge(L){L!==hu?(re(i.CULL_FACE),L!==C&&(L===_h?i.cullFace(i.BACK):L===du?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):we(i.CULL_FACE),C=L}function oe(L){L!==H&&(V&&i.lineWidth(L),H=L)}function De(L,ae,X){L?(re(i.POLYGON_OFFSET_FILL),(O!==ae||F!==X)&&(i.polygonOffset(ae,X),O=ae,F=X)):we(i.POLYGON_OFFSET_FILL)}function _e(L){L?re(i.SCISSOR_TEST):we(i.SCISSOR_TEST)}function E(L){L===void 0&&(L=i.TEXTURE0+Y-1),ce!==L&&(i.activeTexture(L),ce=L)}function b(L,ae,X){X===void 0&&(ce===null?X=i.TEXTURE0+Y-1:X=ce);let K=me[X];K===void 0&&(K={type:void 0,texture:void 0},me[X]=K),(K.type!==L||K.texture!==ae)&&(ce!==X&&(i.activeTexture(X),ce=X),i.bindTexture(L,ae||Me[L]),K.type=L,K.texture=ae)}function B(){let L=me[ce];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function $(){try{i.compressedTexImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function q(){try{i.compressedTexImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function J(){try{i.texSubImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ye(){try{i.texSubImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function he(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function pe(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function $e(){try{i.texStorage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ee(){try{i.texStorage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function be(){try{i.texImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Le(){try{i.texImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Ue(L){qe.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),qe.copy(L))}function Z(L){k.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),k.copy(L))}function ve(L,ae){let X=l.get(ae);X===void 0&&(X=new WeakMap,l.set(ae,X));let K=X.get(L);K===void 0&&(K=i.getUniformBlockIndex(ae,L.name),X.set(L,K))}function Ce(L,ae){let K=l.get(ae).get(L);c.get(ae)!==K&&(i.uniformBlockBinding(ae,K,L.__bindingPointIndex),c.set(ae,K))}function Ge(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},ce=null,me={},d={},u=new WeakMap,p=[],g=null,_=!1,m=null,f=null,v=null,M=null,x=null,D=null,R=null,I=new Fe(0,0,0),P=0,y=!1,A=null,C=null,H=null,O=null,F=null,qe.set(0,0,i.canvas.width,i.canvas.height),k.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:re,disable:we,bindFramebuffer:Oe,drawBuffers:Ne,useProgram:Ze,setBlending:w,setMaterial:Se,setFlipSided:te,setCullFace:ge,setLineWidth:oe,setPolygonOffset:De,setScissorTest:_e,activeTexture:E,bindTexture:b,unbindTexture:B,compressedTexImage2D:$,compressedTexImage3D:q,texImage2D:be,texImage3D:Le,updateUBOMapping:ve,uniformBlockBinding:Ce,texStorage2D:$e,texStorage3D:ee,texSubImage2D:J,texSubImage3D:ye,compressedTexSubImage2D:he,compressedTexSubImage3D:pe,scissor:Ue,viewport:Z,reset:Ge}}function g0(i,e,t,n){let r=t3(n);switch(t){case $0:return i*e;case k0:return i*e;case Z0:return i*e*2;case fl:return i*e/r.components*r.byteLength;case ml:return i*e/r.components*r.byteLength;case K0:return i*e*2/r.components*r.byteLength;case gl:return i*e*2/r.components*r.byteLength;case J0:return i*e*3/r.components*r.byteLength;case Qt:return i*e*4/r.components*r.byteLength;case _l:return i*e*4/r.components*r.byteLength;case ia:case ra:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case sa:case aa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ic:case sc:return Math.max(i,16)*Math.max(e,8)/4;case nc:case rc:return Math.max(i,8)*Math.max(e,8)/2;case ac:case oc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case cc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case lc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case hc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case dc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case uc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case pc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case fc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case mc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case gc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case _c:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case xc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case bc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Ac:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Mc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case yc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case oa:case Sc:case vc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Q0:case Ec:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Tc:case Rc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function t3(i){switch(i){case Vn:case X0:return{byteLength:1,components:1};case qr:case z0:case ps:return{byteLength:2,components:1};case ul:case pl:return{byteLength:2,components:4};case Ii:case dl:case mn:return{byteLength:4,components:1};case Y0:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function n3(i,e,t,n,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new le,h=new WeakMap,d,u=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,b){return p?new OffscreenCanvas(E,b):jr("canvas")}function _(E,b,B){let $=1,q=_e(E);if((q.width>B||q.height>B)&&($=B/Math.max(q.width,q.height)),$<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let J=Math.floor($*q.width),ye=Math.floor($*q.height);d===void 0&&(d=g(J,ye));let he=b?g(J,ye):d;return he.width=J,he.height=ye,he.getContext("2d").drawImage(E,0,0,J,ye),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+q.width+"x"+q.height+") to ("+J+"x"+ye+")."),he}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+q.width+"x"+q.height+")."),E;return E}function m(E){return E.generateMipmaps}function f(E){i.generateMipmap(E)}function v(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(E,b,B,$,q=!1){if(E!==null){if(i[E]!==void 0)return i[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let J=b;if(b===i.RED&&(B===i.FLOAT&&(J=i.R32F),B===i.HALF_FLOAT&&(J=i.R16F),B===i.UNSIGNED_BYTE&&(J=i.R8)),b===i.RED_INTEGER&&(B===i.UNSIGNED_BYTE&&(J=i.R8UI),B===i.UNSIGNED_SHORT&&(J=i.R16UI),B===i.UNSIGNED_INT&&(J=i.R32UI),B===i.BYTE&&(J=i.R8I),B===i.SHORT&&(J=i.R16I),B===i.INT&&(J=i.R32I)),b===i.RG&&(B===i.FLOAT&&(J=i.RG32F),B===i.HALF_FLOAT&&(J=i.RG16F),B===i.UNSIGNED_BYTE&&(J=i.RG8)),b===i.RG_INTEGER&&(B===i.UNSIGNED_BYTE&&(J=i.RG8UI),B===i.UNSIGNED_SHORT&&(J=i.RG16UI),B===i.UNSIGNED_INT&&(J=i.RG32UI),B===i.BYTE&&(J=i.RG8I),B===i.SHORT&&(J=i.RG16I),B===i.INT&&(J=i.RG32I)),b===i.RGB_INTEGER&&(B===i.UNSIGNED_BYTE&&(J=i.RGB8UI),B===i.UNSIGNED_SHORT&&(J=i.RGB16UI),B===i.UNSIGNED_INT&&(J=i.RGB32UI),B===i.BYTE&&(J=i.RGB8I),B===i.SHORT&&(J=i.RGB16I),B===i.INT&&(J=i.RGB32I)),b===i.RGBA_INTEGER&&(B===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),B===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),B===i.UNSIGNED_INT&&(J=i.RGBA32UI),B===i.BYTE&&(J=i.RGBA8I),B===i.SHORT&&(J=i.RGBA16I),B===i.INT&&(J=i.RGBA32I)),b===i.RGB&&B===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),b===i.RGBA){let ye=q?$a:Ke.getTransfer($);B===i.FLOAT&&(J=i.RGBA32F),B===i.HALF_FLOAT&&(J=i.RGBA16F),B===i.UNSIGNED_BYTE&&(J=ye===st?i.SRGB8_ALPHA8:i.RGBA8),B===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),B===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function x(E,b){let B;return E?b===null||b===Ii||b===ur?B=i.DEPTH24_STENCIL8:b===mn?B=i.DEPTH32F_STENCIL8:b===qr&&(B=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Ii||b===ur?B=i.DEPTH_COMPONENT24:b===mn?B=i.DEPTH_COMPONENT32F:b===qr&&(B=i.DEPTH_COMPONENT16),B}function D(E,b){return m(E)===!0||E.isFramebufferTexture&&E.minFilter!==Lt&&E.minFilter!==Gt?Math.log2(Math.max(b.width,b.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?b.mipmaps.length:1}function R(E){let b=E.target;b.removeEventListener("dispose",R),P(b),b.isVideoTexture&&h.delete(b)}function I(E){let b=E.target;b.removeEventListener("dispose",I),A(b)}function P(E){let b=n.get(E);if(b.__webglInit===void 0)return;let B=E.source,$=u.get(B);if($){let q=$[b.__cacheKey];q.usedTimes--,q.usedTimes===0&&y(E),Object.keys($).length===0&&u.delete(B)}n.remove(E)}function y(E){let b=n.get(E);i.deleteTexture(b.__webglTexture);let B=E.source,$=u.get(B);delete $[b.__cacheKey],a.memory.textures--}function A(E){let b=n.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),n.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(b.__webglFramebuffer[$]))for(let q=0;q<b.__webglFramebuffer[$].length;q++)i.deleteFramebuffer(b.__webglFramebuffer[$][q]);else i.deleteFramebuffer(b.__webglFramebuffer[$]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[$])}else{if(Array.isArray(b.__webglFramebuffer))for(let $=0;$<b.__webglFramebuffer.length;$++)i.deleteFramebuffer(b.__webglFramebuffer[$]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let $=0;$<b.__webglColorRenderbuffer.length;$++)b.__webglColorRenderbuffer[$]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[$]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let B=E.textures;for(let $=0,q=B.length;$<q;$++){let J=n.get(B[$]);J.__webglTexture&&(i.deleteTexture(J.__webglTexture),a.memory.textures--),n.remove(B[$])}n.remove(E)}let C=0;function H(){C=0}function O(){let E=C;return E>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+r.maxTextures),C+=1,E}function F(E){let b=[];return b.push(E.wrapS),b.push(E.wrapT),b.push(E.wrapR||0),b.push(E.magFilter),b.push(E.minFilter),b.push(E.anisotropy),b.push(E.internalFormat),b.push(E.format),b.push(E.type),b.push(E.generateMipmaps),b.push(E.premultiplyAlpha),b.push(E.flipY),b.push(E.unpackAlignment),b.push(E.colorSpace),b.join()}function Y(E,b){let B=n.get(E);if(E.isVideoTexture&&oe(E),E.isRenderTargetTexture===!1&&E.version>0&&B.__version!==E.version){let $=E.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{k(B,E,b);return}}t.bindTexture(i.TEXTURE_2D,B.__webglTexture,i.TEXTURE0+b)}function V(E,b){let B=n.get(E);if(E.version>0&&B.__version!==E.version){k(B,E,b);return}t.bindTexture(i.TEXTURE_2D_ARRAY,B.__webglTexture,i.TEXTURE0+b)}function j(E,b){let B=n.get(E);if(E.version>0&&B.__version!==E.version){k(B,E,b);return}t.bindTexture(i.TEXTURE_3D,B.__webglTexture,i.TEXTURE0+b)}function z(E,b){let B=n.get(E);if(E.version>0&&B.__version!==E.version){ie(B,E,b);return}t.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+b)}let ce={[Ci]:i.REPEAT,[On]:i.CLAMP_TO_EDGE,[Qr]:i.MIRRORED_REPEAT},me={[Lt]:i.NEAREST,[hl]:i.NEAREST_MIPMAP_NEAREST,[tr]:i.NEAREST_MIPMAP_LINEAR,[Gt]:i.LINEAR,[Yr]:i.LINEAR_MIPMAP_NEAREST,[bn]:i.LINEAR_MIPMAP_LINEAR},Ae={[Xu]:i.NEVER,[Zu]:i.ALWAYS,[zu]:i.LESS,[ed]:i.LEQUAL,[Yu]:i.EQUAL,[ku]:i.GEQUAL,[$u]:i.GREATER,[Ju]:i.NOTEQUAL};function Be(E,b){if(b.type===mn&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===Gt||b.magFilter===Yr||b.magFilter===tr||b.magFilter===bn||b.minFilter===Gt||b.minFilter===Yr||b.minFilter===tr||b.minFilter===bn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(E,i.TEXTURE_WRAP_S,ce[b.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,ce[b.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,ce[b.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,me[b.magFilter]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,me[b.minFilter]),b.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,Ae[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Lt||b.minFilter!==tr&&b.minFilter!==bn||b.type===mn&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let B=e.get("EXT_texture_filter_anisotropic");i.texParameterf(E,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,r.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function qe(E,b){let B=!1;E.__webglInit===void 0&&(E.__webglInit=!0,b.addEventListener("dispose",R));let $=b.source,q=u.get($);q===void 0&&(q={},u.set($,q));let J=F(b);if(J!==E.__cacheKey){q[J]===void 0&&(q[J]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,B=!0),q[J].usedTimes++;let ye=q[E.__cacheKey];ye!==void 0&&(q[E.__cacheKey].usedTimes--,ye.usedTimes===0&&y(b)),E.__cacheKey=J,E.__webglTexture=q[J].texture}return B}function k(E,b,B){let $=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&($=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&($=i.TEXTURE_3D);let q=qe(E,b),J=b.source;t.bindTexture($,E.__webglTexture,i.TEXTURE0+B);let ye=n.get(J);if(J.version!==ye.__version||q===!0){t.activeTexture(i.TEXTURE0+B);let he=Ke.getPrimaries(Ke.workingColorSpace),pe=b.colorSpace===ii?null:Ke.getPrimaries(b.colorSpace),$e=b.colorSpace===ii||he===pe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$e);let ee=_(b.image,!1,r.maxTextureSize);ee=De(b,ee);let be=s.convert(b.format,b.colorSpace),Le=s.convert(b.type),Ue=M(b.internalFormat,be,Le,b.colorSpace,b.isVideoTexture);Be($,b);let Z,ve=b.mipmaps,Ce=b.isVideoTexture!==!0,Ge=ye.__version===void 0||q===!0,L=J.dataReady,ae=D(b,ee);if(b.isDepthTexture)Ue=x(b.format===pr,b.type),Ge&&(Ce?t.texStorage2D(i.TEXTURE_2D,1,Ue,ee.width,ee.height):t.texImage2D(i.TEXTURE_2D,0,Ue,ee.width,ee.height,0,be,Le,null));else if(b.isDataTexture)if(ve.length>0){Ce&&Ge&&t.texStorage2D(i.TEXTURE_2D,ae,Ue,ve[0].width,ve[0].height);for(let X=0,K=ve.length;X<K;X++)Z=ve[X],Ce?L&&t.texSubImage2D(i.TEXTURE_2D,X,0,0,Z.width,Z.height,be,Le,Z.data):t.texImage2D(i.TEXTURE_2D,X,Ue,Z.width,Z.height,0,be,Le,Z.data);b.generateMipmaps=!1}else Ce?(Ge&&t.texStorage2D(i.TEXTURE_2D,ae,Ue,ee.width,ee.height),L&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ee.width,ee.height,be,Le,ee.data)):t.texImage2D(i.TEXTURE_2D,0,Ue,ee.width,ee.height,0,be,Le,ee.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Ce&&Ge&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ae,Ue,ve[0].width,ve[0].height,ee.depth);for(let X=0,K=ve.length;X<K;X++)if(Z=ve[X],b.format!==Qt)if(be!==null)if(Ce){if(L)if(b.layerUpdates.size>0){let de=g0(Z.width,Z.height,b.format,b.type);for(let fe of b.layerUpdates){let We=Z.data.subarray(fe*de/Z.data.BYTES_PER_ELEMENT,(fe+1)*de/Z.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,fe,Z.width,Z.height,1,be,We)}b.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,0,Z.width,Z.height,ee.depth,be,Z.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,X,Ue,Z.width,Z.height,ee.depth,0,Z.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ce?L&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,0,Z.width,Z.height,ee.depth,be,Le,Z.data):t.texImage3D(i.TEXTURE_2D_ARRAY,X,Ue,Z.width,Z.height,ee.depth,0,be,Le,Z.data)}else{Ce&&Ge&&t.texStorage2D(i.TEXTURE_2D,ae,Ue,ve[0].width,ve[0].height);for(let X=0,K=ve.length;X<K;X++)Z=ve[X],b.format!==Qt?be!==null?Ce?L&&t.compressedTexSubImage2D(i.TEXTURE_2D,X,0,0,Z.width,Z.height,be,Z.data):t.compressedTexImage2D(i.TEXTURE_2D,X,Ue,Z.width,Z.height,0,Z.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ce?L&&t.texSubImage2D(i.TEXTURE_2D,X,0,0,Z.width,Z.height,be,Le,Z.data):t.texImage2D(i.TEXTURE_2D,X,Ue,Z.width,Z.height,0,be,Le,Z.data)}else if(b.isDataArrayTexture)if(Ce){if(Ge&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ae,Ue,ee.width,ee.height,ee.depth),L)if(b.layerUpdates.size>0){let X=g0(ee.width,ee.height,b.format,b.type);for(let K of b.layerUpdates){let de=ee.data.subarray(K*X/ee.data.BYTES_PER_ELEMENT,(K+1)*X/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,K,ee.width,ee.height,1,be,Le,de)}b.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,be,Le,ee.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ue,ee.width,ee.height,ee.depth,0,be,Le,ee.data);else if(b.isData3DTexture)Ce?(Ge&&t.texStorage3D(i.TEXTURE_3D,ae,Ue,ee.width,ee.height,ee.depth),L&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,be,Le,ee.data)):t.texImage3D(i.TEXTURE_3D,0,Ue,ee.width,ee.height,ee.depth,0,be,Le,ee.data);else if(b.isFramebufferTexture){if(Ge)if(Ce)t.texStorage2D(i.TEXTURE_2D,ae,Ue,ee.width,ee.height);else{let X=ee.width,K=ee.height;for(let de=0;de<ae;de++)t.texImage2D(i.TEXTURE_2D,de,Ue,X,K,0,be,Le,null),X>>=1,K>>=1}}else if(ve.length>0){if(Ce&&Ge){let X=_e(ve[0]);t.texStorage2D(i.TEXTURE_2D,ae,Ue,X.width,X.height)}for(let X=0,K=ve.length;X<K;X++)Z=ve[X],Ce?L&&t.texSubImage2D(i.TEXTURE_2D,X,0,0,be,Le,Z):t.texImage2D(i.TEXTURE_2D,X,Ue,be,Le,Z);b.generateMipmaps=!1}else if(Ce){if(Ge){let X=_e(ee);t.texStorage2D(i.TEXTURE_2D,ae,Ue,X.width,X.height)}L&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,be,Le,ee)}else t.texImage2D(i.TEXTURE_2D,0,Ue,be,Le,ee);m(b)&&f($),ye.__version=J.version,b.onUpdate&&b.onUpdate(b)}E.__version=b.version}function ie(E,b,B){if(b.image.length!==6)return;let $=qe(E,b),q=b.source;t.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+B);let J=n.get(q);if(q.version!==J.__version||$===!0){t.activeTexture(i.TEXTURE0+B);let ye=Ke.getPrimaries(Ke.workingColorSpace),he=b.colorSpace===ii?null:Ke.getPrimaries(b.colorSpace),pe=b.colorSpace===ii||ye===he?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,pe);let $e=b.isCompressedTexture||b.image[0].isCompressedTexture,ee=b.image[0]&&b.image[0].isDataTexture,be=[];for(let K=0;K<6;K++)!$e&&!ee?be[K]=_(b.image[K],!0,r.maxCubemapSize):be[K]=ee?b.image[K].image:b.image[K],be[K]=De(b,be[K]);let Le=be[0],Ue=s.convert(b.format,b.colorSpace),Z=s.convert(b.type),ve=M(b.internalFormat,Ue,Z,b.colorSpace),Ce=b.isVideoTexture!==!0,Ge=J.__version===void 0||$===!0,L=q.dataReady,ae=D(b,Le);Be(i.TEXTURE_CUBE_MAP,b);let X;if($e){Ce&&Ge&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ae,ve,Le.width,Le.height);for(let K=0;K<6;K++){X=be[K].mipmaps;for(let de=0;de<X.length;de++){let fe=X[de];b.format!==Qt?Ue!==null?Ce?L&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,de,0,0,fe.width,fe.height,Ue,fe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,de,ve,fe.width,fe.height,0,fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ce?L&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,de,0,0,fe.width,fe.height,Ue,Z,fe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,de,ve,fe.width,fe.height,0,Ue,Z,fe.data)}}}else{if(X=b.mipmaps,Ce&&Ge){X.length>0&&ae++;let K=_e(be[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ae,ve,K.width,K.height)}for(let K=0;K<6;K++)if(ee){Ce?L&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,be[K].width,be[K].height,Ue,Z,be[K].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,ve,be[K].width,be[K].height,0,Ue,Z,be[K].data);for(let de=0;de<X.length;de++){let We=X[de].image[K].image;Ce?L&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,de+1,0,0,We.width,We.height,Ue,Z,We.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,de+1,ve,We.width,We.height,0,Ue,Z,We.data)}}else{Ce?L&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,Ue,Z,be[K]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,ve,Ue,Z,be[K]);for(let de=0;de<X.length;de++){let fe=X[de];Ce?L&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,de+1,0,0,Ue,Z,fe.image[K]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,de+1,ve,Ue,Z,fe.image[K])}}}m(b)&&f(i.TEXTURE_CUBE_MAP),J.__version=q.version,b.onUpdate&&b.onUpdate(b)}E.__version=b.version}function Me(E,b,B,$,q,J){let ye=s.convert(B.format,B.colorSpace),he=s.convert(B.type),pe=M(B.internalFormat,ye,he,B.colorSpace),$e=n.get(b),ee=n.get(B);if(ee.__renderTarget=b,!$e.__hasExternalTextures){let be=Math.max(1,b.width>>J),Le=Math.max(1,b.height>>J);q===i.TEXTURE_3D||q===i.TEXTURE_2D_ARRAY?t.texImage3D(q,J,pe,be,Le,b.depth,0,ye,he,null):t.texImage2D(q,J,pe,be,Le,0,ye,he,null)}t.bindFramebuffer(i.FRAMEBUFFER,E),ge(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,$,q,ee.__webglTexture,0,te(b)):(q===i.TEXTURE_2D||q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,$,q,ee.__webglTexture,J),t.bindFramebuffer(i.FRAMEBUFFER,null)}function re(E,b,B){if(i.bindRenderbuffer(i.RENDERBUFFER,E),b.depthBuffer){let $=b.depthTexture,q=$&&$.isDepthTexture?$.type:null,J=x(b.stencilBuffer,q),ye=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=te(b);ge(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,he,J,b.width,b.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,he,J,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,J,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ye,i.RENDERBUFFER,E)}else{let $=b.textures;for(let q=0;q<$.length;q++){let J=$[q],ye=s.convert(J.format,J.colorSpace),he=s.convert(J.type),pe=M(J.internalFormat,ye,he,J.colorSpace),$e=te(b);B&&ge(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,$e,pe,b.width,b.height):ge(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,$e,pe,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,pe,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function we(E,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,E),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let $=n.get(b.depthTexture);$.__renderTarget=b,(!$.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),Y(b.depthTexture,0);let q=$.__webglTexture,J=te(b);if(b.depthTexture.format===sr)ge(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,q,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,q,0);else if(b.depthTexture.format===pr)ge(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,q,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,q,0);else throw new Error("Unknown depthTexture format")}function Oe(E){let b=n.get(E),B=E.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==E.depthTexture){let $=E.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),$){let q=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,$.removeEventListener("dispose",q)};$.addEventListener("dispose",q),b.__depthDisposeCallback=q}b.__boundDepthTexture=$}if(E.depthTexture&&!b.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");we(b.__webglFramebuffer,E)}else if(B){b.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[$]),b.__webglDepthbuffer[$]===void 0)b.__webglDepthbuffer[$]=i.createRenderbuffer(),re(b.__webglDepthbuffer[$],E,!1);else{let q=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=b.__webglDepthbuffer[$];i.bindRenderbuffer(i.RENDERBUFFER,J),i.framebufferRenderbuffer(i.FRAMEBUFFER,q,i.RENDERBUFFER,J)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),re(b.__webglDepthbuffer,E,!1);else{let $=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,q),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,q)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ne(E,b,B){let $=n.get(E);b!==void 0&&Me($.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),B!==void 0&&Oe(E)}function Ze(E){let b=E.texture,B=n.get(E),$=n.get(b);E.addEventListener("dispose",I);let q=E.textures,J=E.isWebGLCubeRenderTarget===!0,ye=q.length>1;if(ye||($.__webglTexture===void 0&&($.__webglTexture=i.createTexture()),$.__version=b.version,a.memory.textures++),J){B.__webglFramebuffer=[];for(let he=0;he<6;he++)if(b.mipmaps&&b.mipmaps.length>0){B.__webglFramebuffer[he]=[];for(let pe=0;pe<b.mipmaps.length;pe++)B.__webglFramebuffer[he][pe]=i.createFramebuffer()}else B.__webglFramebuffer[he]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){B.__webglFramebuffer=[];for(let he=0;he<b.mipmaps.length;he++)B.__webglFramebuffer[he]=i.createFramebuffer()}else B.__webglFramebuffer=i.createFramebuffer();if(ye)for(let he=0,pe=q.length;he<pe;he++){let $e=n.get(q[he]);$e.__webglTexture===void 0&&($e.__webglTexture=i.createTexture(),a.memory.textures++)}if(E.samples>0&&ge(E)===!1){B.__webglMultisampledFramebuffer=i.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let he=0;he<q.length;he++){let pe=q[he];B.__webglColorRenderbuffer[he]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,B.__webglColorRenderbuffer[he]);let $e=s.convert(pe.format,pe.colorSpace),ee=s.convert(pe.type),be=M(pe.internalFormat,$e,ee,pe.colorSpace,E.isXRRenderTarget===!0),Le=te(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,Le,be,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.RENDERBUFFER,B.__webglColorRenderbuffer[he])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(B.__webglDepthRenderbuffer=i.createRenderbuffer(),re(B.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(J){t.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture),Be(i.TEXTURE_CUBE_MAP,b);for(let he=0;he<6;he++)if(b.mipmaps&&b.mipmaps.length>0)for(let pe=0;pe<b.mipmaps.length;pe++)Me(B.__webglFramebuffer[he][pe],E,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+he,pe);else Me(B.__webglFramebuffer[he],E,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0);m(b)&&f(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ye){for(let he=0,pe=q.length;he<pe;he++){let $e=q[he],ee=n.get($e);t.bindTexture(i.TEXTURE_2D,ee.__webglTexture),Be(i.TEXTURE_2D,$e),Me(B.__webglFramebuffer,E,$e,i.COLOR_ATTACHMENT0+he,i.TEXTURE_2D,0),m($e)&&f(i.TEXTURE_2D)}t.unbindTexture()}else{let he=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(he=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(he,$.__webglTexture),Be(he,b),b.mipmaps&&b.mipmaps.length>0)for(let pe=0;pe<b.mipmaps.length;pe++)Me(B.__webglFramebuffer[pe],E,b,i.COLOR_ATTACHMENT0,he,pe);else Me(B.__webglFramebuffer,E,b,i.COLOR_ATTACHMENT0,he,0);m(b)&&f(he),t.unbindTexture()}E.depthBuffer&&Oe(E)}function Q(E){let b=E.textures;for(let B=0,$=b.length;B<$;B++){let q=b[B];if(m(q)){let J=v(E),ye=n.get(q).__webglTexture;t.bindTexture(J,ye),f(J),t.unbindTexture()}}}let ne=[],w=[];function Se(E){if(E.samples>0){if(ge(E)===!1){let b=E.textures,B=E.width,$=E.height,q=i.COLOR_BUFFER_BIT,J=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ye=n.get(E),he=b.length>1;if(he)for(let pe=0;pe<b.length;pe++)t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ye.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ye.__webglFramebuffer);for(let pe=0;pe<b.length;pe++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(q|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(q|=i.STENCIL_BUFFER_BIT)),he){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ye.__webglColorRenderbuffer[pe]);let $e=n.get(b[pe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,$e,0)}i.blitFramebuffer(0,0,B,$,0,0,B,$,q,i.NEAREST),c===!0&&(ne.length=0,w.length=0,ne.push(i.COLOR_ATTACHMENT0+pe),E.depthBuffer&&E.resolveDepthBuffer===!1&&(ne.push(J),w.push(J),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,w)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ne))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),he)for(let pe=0;pe<b.length;pe++){t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.RENDERBUFFER,ye.__webglColorRenderbuffer[pe]);let $e=n.get(b[pe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.TEXTURE_2D,$e,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ye.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&c){let b=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function te(E){return Math.min(r.maxSamples,E.samples)}function ge(E){let b=n.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function oe(E){let b=a.render.frame;h.get(E)!==b&&(h.set(E,b),E.update())}function De(E,b){let B=E.colorSpace,$=E.format,q=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||B!==Dt&&B!==ii&&(Ke.getTransfer(B)===st?($!==Qt||q!==Vn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),b}function _e(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(l.width=E.naturalWidth||E.width,l.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(l.width=E.displayWidth,l.height=E.displayHeight):(l.width=E.width,l.height=E.height),l}this.allocateTextureUnit=O,this.resetTextureUnits=H,this.setTexture2D=Y,this.setTexture2DArray=V,this.setTexture3D=j,this.setTextureCube=z,this.rebindTextures=Ne,this.setupRenderTarget=Ze,this.updateRenderTargetMipmap=Q,this.updateMultisampleRenderTarget=Se,this.setupDepthRenderbuffer=Oe,this.setupFrameBufferTexture=Me,this.useMultisampledRTT=ge}function i3(i,e){function t(n,r=ii){let s,a=Ke.getTransfer(r);if(n===Vn)return i.UNSIGNED_BYTE;if(n===ul)return i.UNSIGNED_SHORT_4_4_4_4;if(n===pl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Y0)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===X0)return i.BYTE;if(n===z0)return i.SHORT;if(n===qr)return i.UNSIGNED_SHORT;if(n===dl)return i.INT;if(n===Ii)return i.UNSIGNED_INT;if(n===mn)return i.FLOAT;if(n===ps)return i.HALF_FLOAT;if(n===$0)return i.ALPHA;if(n===J0)return i.RGB;if(n===Qt)return i.RGBA;if(n===k0)return i.LUMINANCE;if(n===Z0)return i.LUMINANCE_ALPHA;if(n===sr)return i.DEPTH_COMPONENT;if(n===pr)return i.DEPTH_STENCIL;if(n===fl)return i.RED;if(n===ml)return i.RED_INTEGER;if(n===K0)return i.RG;if(n===gl)return i.RG_INTEGER;if(n===_l)return i.RGBA_INTEGER;if(n===ia||n===ra||n===sa||n===aa)if(a===st)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===ia)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ra)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===sa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===aa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===ia)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ra)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===sa)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===aa)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===nc||n===ic||n===rc||n===sc)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===nc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ic)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===rc)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===sc)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ac||n===oc||n===cc)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===ac||n===oc)return a===st?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===cc)return a===st?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===lc||n===hc||n===dc||n===uc||n===pc||n===fc||n===mc||n===gc||n===_c||n===xc||n===bc||n===Ac||n===Mc||n===yc)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===lc)return a===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===hc)return a===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===dc)return a===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===uc)return a===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===pc)return a===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===fc)return a===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===mc)return a===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===gc)return a===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===_c)return a===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===xc)return a===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===bc)return a===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ac)return a===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Mc)return a===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===yc)return a===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===oa||n===Sc||n===vc)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===oa)return a===st?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Sc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===vc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Q0||n===Ec||n===Tc||n===Rc)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===oa)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Ec)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Tc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Rc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ur?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}function c3(i,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,id(i)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function r(m,f,v,M,x){f.isMeshBasicMaterial||f.isMeshLambertMaterial?s(m,f):f.isMeshToonMaterial?(s(m,f),d(m,f)):f.isMeshPhongMaterial?(s(m,f),h(m,f)):f.isMeshStandardMaterial?(s(m,f),u(m,f),f.isMeshPhysicalMaterial&&p(m,f,x)):f.isMeshMatcapMaterial?(s(m,f),g(m,f)):f.isMeshDepthMaterial?s(m,f):f.isMeshDistanceMaterial?(s(m,f),_(m,f)):f.isMeshNormalMaterial?s(m,f):f.isLineBasicMaterial?(a(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?c(m,f,v,M):f.isSpriteMaterial?l(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Et&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Et&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let v=e.get(f),M=v.envMap,x=v.envMapRotation;M&&(m.envMap.value=M,Ei.copy(x),Ei.x*=-1,Ei.y*=-1,Ei.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Ei.y*=-1,Ei.z*=-1),m.envMapRotation.value.setFromMatrix4(o3.makeRotationFromEuler(Ei)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function a(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function c(m,f,v,M){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*v,m.scale.value=M*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function l(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function d(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function u(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,v){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Et&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function _(m,f){let v=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function l3(i,e,t,n){let r={},s={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,M){let x=M.program;n.uniformBlockBinding(v,x)}function l(v,M){let x=r[v.id];x===void 0&&(g(v),x=h(v),r[v.id]=x,v.addEventListener("dispose",m));let D=M.program;n.updateUBOMapping(v,D);let R=e.render.frame;s[v.id]!==R&&(u(v),s[v.id]=R)}function h(v){let M=d();v.__bindingPointIndex=M;let x=i.createBuffer(),D=v.__size,R=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,D,R),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,x),x}function d(){for(let v=0;v<o;v++)if(a.indexOf(v)===-1)return a.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(v){let M=r[v.id],x=v.uniforms,D=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let R=0,I=x.length;R<I;R++){let P=Array.isArray(x[R])?x[R]:[x[R]];for(let y=0,A=P.length;y<A;y++){let C=P[y];if(p(C,R,y,D)===!0){let H=C.__offset,O=Array.isArray(C.value)?C.value:[C.value],F=0;for(let Y=0;Y<O.length;Y++){let V=O[Y],j=_(V);typeof V=="number"||typeof V=="boolean"?(C.__data[0]=V,i.bufferSubData(i.UNIFORM_BUFFER,H+F,C.__data)):V.isMatrix3?(C.__data[0]=V.elements[0],C.__data[1]=V.elements[1],C.__data[2]=V.elements[2],C.__data[3]=0,C.__data[4]=V.elements[3],C.__data[5]=V.elements[4],C.__data[6]=V.elements[5],C.__data[7]=0,C.__data[8]=V.elements[6],C.__data[9]=V.elements[7],C.__data[10]=V.elements[8],C.__data[11]=0):(V.toArray(C.__data,F),F+=j.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,H,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(v,M,x,D){let R=v.value,I=M+"_"+x;if(D[I]===void 0)return typeof R=="number"||typeof R=="boolean"?D[I]=R:D[I]=R.clone(),!0;{let P=D[I];if(typeof R=="number"||typeof R=="boolean"){if(P!==R)return D[I]=R,!0}else if(P.equals(R)===!1)return P.copy(R),!0}return!1}function g(v){let M=v.uniforms,x=0,D=16;for(let I=0,P=M.length;I<P;I++){let y=Array.isArray(M[I])?M[I]:[M[I]];for(let A=0,C=y.length;A<C;A++){let H=y[A],O=Array.isArray(H.value)?H.value:[H.value];for(let F=0,Y=O.length;F<Y;F++){let V=O[F],j=_(V),z=x%D,ce=z%j.boundary,me=z+ce;x+=ce,me!==0&&D-me<j.storage&&(x+=D-me),H.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=x,x+=j.storage}}}let R=x%D;return R>0&&(x+=D-R),v.__size=x,v.__cache={},this}function _(v){let M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=48,M.storage=48):v.isMatrix4?(M.boundary=64,M.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),M}function m(v){let M=v.target;M.removeEventListener("dispose",m);let x=a.indexOf(M.__bindingPointIndex);a.splice(x,1),i.deleteBuffer(r[M.id]),delete r[M.id],delete s[M.id]}function f(){for(let v in r)i.deleteBuffer(r[v]);a=[],r={},s={}}return{bind:c,update:l,dispose:f}}function Js(i,e,t,n,r,s){let a=i.geometry.attributes.position;if(Sa.fromBufferAttribute(a,r),va.fromBufferAttribute(a,s),t.distanceSqToSegment(Sa,va,Bo,T0)>n)return;Bo.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Bo);if(!(c<e.near||c>e.far))return{distance:c,point:T0.clone().applyMatrix4(i.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:i}}function I0(i,e,t,n,r,s,a){let o=Yc.distanceSqToPoint(i);if(o<t){let c=new T;Yc.closestPointToPoint(i,c),c.applyMatrix4(n);let l=r.ray.origin.distanceTo(c);if(l<r.near||l>r.far)return;s.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}function Al(){let i=0,e=0,t=0,n=0;function r(s,a,o,c){i=s,e=o,t=-3*s+3*a-2*o-c,n=2*s-2*a+o+c}return{initCatmullRom:function(s,a,o,c,l){r(a,o,l*(o-s),l*(c-a))},initNonuniformCatmullRom:function(s,a,o,c,l,h,d){let u=(a-s)/l-(o-s)/(l+h)+(o-a)/h,p=(o-a)/h-(c-a)/(h+d)+(c-o)/d;u*=h,p*=h,r(a,o,u,p)},calc:function(s){let a=s*s,o=a*s;return i+e*s+t*a+n*o}}}function P0(i,e,t,n,r){let s=(n-e)*.5,a=(r-t)*.5,o=i*i,c=i*o;return(2*t-2*n+s+a)*c+(-3*t+3*n-2*s-a)*o+s*i+t}function p3(i,e){let t=1-i;return t*t*e}function f3(i,e){return 2*(1-i)*i*e}function m3(i,e){return i*i*e}function kr(i,e,t,n){return p3(i,e)+f3(i,t)+m3(i,n)}function g3(i,e){let t=1-i;return t*t*t*e}function _3(i,e){let t=1-i;return 3*t*t*i*e}function x3(i,e){return 3*(1-i)*i*i*e}function b3(i,e){return i*i*i*e}function Zr(i,e,t,n,r){return g3(i,e)+_3(i,t)+x3(i,n)+b3(i,r)}function ld(i,e,t,n,r){let s,a;if(r===F3(i,e,t,n)>0)for(s=e;s<t;s+=n)a=L0(s,i[s],i[s+1],a);else for(s=t-n;s>=e;s-=n)a=L0(s,i[s],i[s+1],a);return a&&ka(a,a.next)&&(ls(a),a=a.next),a}function Ui(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(ka(t,t.next)||dt(t.prev,t,t.next)===0)){if(ls(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function os(i,e,t,n,r,s,a){if(!i)return;!a&&s&&I3(i,n,r,s);let o=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,s?y3(i,n,r,s):M3(i)){e.push(c.i/t|0),e.push(i.i/t|0),e.push(l.i/t|0),ls(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=S3(Ui(i),e,t),os(i,e,t,n,r,s,2)):a===2&&v3(i,e,t,n,r,s):os(Ui(i),e,t,n,r,s,1);break}}}function M3(i){let e=i.prev,t=i,n=i.next;if(dt(e,t,n)>=0)return!1;let r=e.x,s=t.x,a=n.x,o=e.y,c=t.y,l=n.y,h=r<s?r<a?r:a:s<a?s:a,d=o<c?o<l?o:l:c<l?c:l,u=r>s?r>a?r:a:s>a?s:a,p=o>c?o>l?o:l:c>l?c:l,g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=u&&g.y>=d&&g.y<=p&&ir(r,o,s,c,a,l,g.x,g.y)&&dt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function y3(i,e,t,n){let r=i.prev,s=i,a=i.next;if(dt(r,s,a)>=0)return!1;let o=r.x,c=s.x,l=a.x,h=r.y,d=s.y,u=a.y,p=o<c?o<l?o:l:c<l?c:l,g=h<d?h<u?h:u:d<u?d:u,_=o>c?o>l?o:l:c>l?c:l,m=h>d?h>u?h:u:d>u?d:u,f=kc(p,g,e,t,n),v=kc(_,m,e,t,n),M=i.prevZ,x=i.nextZ;for(;M&&M.z>=f&&x&&x.z<=v;){if(M.x>=p&&M.x<=_&&M.y>=g&&M.y<=m&&M!==r&&M!==a&&ir(o,h,c,d,l,u,M.x,M.y)&&dt(M.prev,M,M.next)>=0||(M=M.prevZ,x.x>=p&&x.x<=_&&x.y>=g&&x.y<=m&&x!==r&&x!==a&&ir(o,h,c,d,l,u,x.x,x.y)&&dt(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;M&&M.z>=f;){if(M.x>=p&&M.x<=_&&M.y>=g&&M.y<=m&&M!==r&&M!==a&&ir(o,h,c,d,l,u,M.x,M.y)&&dt(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;x&&x.z<=v;){if(x.x>=p&&x.x<=_&&x.y>=g&&x.y<=m&&x!==r&&x!==a&&ir(o,h,c,d,l,u,x.x,x.y)&&dt(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function S3(i,e,t){let n=i;do{let r=n.prev,s=n.next.next;!ka(r,s)&&hd(r,n,n.next,s)&&cs(r,s)&&cs(s,r)&&(e.push(r.i/t|0),e.push(n.i/t|0),e.push(s.i/t|0),ls(n),ls(n.next),n=i=s),n=n.next}while(n!==i);return Ui(n)}function v3(i,e,t,n,r,s){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&D3(a,o)){let c=dd(a,o);a=Ui(a,a.next),c=Ui(c,c.next),os(a,e,t,n,r,s,0),os(c,e,t,n,r,s,0);return}o=o.next}a=a.next}while(a!==i)}function E3(i,e,t,n){let r=[],s,a,o,c,l;for(s=0,a=e.length;s<a;s++)o=e[s]*n,c=s<a-1?e[s+1]*n:i.length,l=ld(i,o,c,n,!1),l===l.next&&(l.steiner=!0),r.push(L3(l));for(r.sort(T3),s=0;s<r.length;s++)t=R3(r[s],t);return t}function T3(i,e){return i.x-e.x}function R3(i,e){let t=w3(i,e);if(!t)return e;let n=dd(t,i);return Ui(n,n.next),Ui(t,t.next)}function w3(i,e){let t=e,n=-1/0,r,s=i.x,a=i.y;do{if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){let u=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=s&&u>n&&(n=u,r=t.x<t.next.x?t:t.next,u===s))return r}t=t.next}while(t!==e);if(!r)return null;let o=r,c=r.x,l=r.y,h=1/0,d;t=r;do s>=t.x&&t.x>=c&&s!==t.x&&ir(a<l?s:n,a,c,l,a<l?n:s,a,t.x,t.y)&&(d=Math.abs(a-t.y)/(s-t.x),cs(t,i)&&(d<h||d===h&&(t.x>r.x||t.x===r.x&&C3(r,t)))&&(r=t,h=d)),t=t.next;while(t!==o);return r}function C3(i,e){return dt(i.prev,i,e.prev)<0&&dt(e.next,i,i.next)<0}function I3(i,e,t,n){let r=i;do r.z===0&&(r.z=kc(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,P3(r)}function P3(i){let e,t,n,r,s,a,o,c,l=1;do{for(t=i,i=null,s=null,a=0;t;){for(a++,n=t,o=0,e=0;e<l&&(o++,n=n.nextZ,!!n);e++);for(c=l;o>0||c>0&&n;)o!==0&&(c===0||!n||t.z<=n.z)?(r=t,t=t.nextZ,o--):(r=n,n=n.nextZ,c--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;t=n}s.nextZ=null,l*=2}while(a>1);return i}function kc(i,e,t,n,r){return i=(i-t)*r|0,e=(e-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function L3(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function ir(i,e,t,n,r,s,a,o){return(r-a)*(e-o)>=(i-a)*(s-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(r-a)*(n-o)}function D3(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!N3(i,e)&&(cs(i,e)&&cs(e,i)&&U3(i,e)&&(dt(i.prev,i,e.prev)||dt(i,e.prev,e))||ka(i,e)&&dt(i.prev,i,i.next)>0&&dt(e.prev,e,e.next)>0)}function dt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function ka(i,e){return i.x===e.x&&i.y===e.y}function hd(i,e,t,n){let r=ta(dt(i,e,t)),s=ta(dt(i,e,n)),a=ta(dt(t,n,i)),o=ta(dt(t,n,e));return!!(r!==s&&a!==o||r===0&&ea(i,t,e)||s===0&&ea(i,n,e)||a===0&&ea(t,i,n)||o===0&&ea(t,e,n))}function ea(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function ta(i){return i>0?1:i<0?-1:0}function N3(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&hd(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function cs(i,e){return dt(i.prev,i,i.next)<0?dt(i,e,i.next)>=0&&dt(i,i.prev,e)>=0:dt(i,e,i.prev)<0||dt(i,i.next,e)<0}function U3(i,e){let t=i,n=!1,r=(i.x+e.x)/2,s=(i.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function dd(i,e){let t=new Zc(i.i,i.x,i.y),n=new Zc(e.i,e.x,e.y),r=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function L0(i,e,t,n){let r=new Zc(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function ls(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Zc(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function F3(i,e,t,n){let r=0;for(let s=e,a=t-n;s<t;s+=n)r+=(i[a]-i[s])*(i[s+1]+i[a+1]),a=s;return r}function D0(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function N0(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}function B3(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){let s=i[n];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}function U0(i,e,t){let n=`${i.x},${i.y},${i.z}-${e.x},${e.y},${e.z}`,r=`${e.x},${e.y},${e.z}-${i.x},${i.y},${i.z}`;return t.has(n)===!0||t.has(r)===!0?!1:(t.add(n),t.add(r),!0)}function na(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function H3(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function V3(i){function e(r,s){return i[r]-i[s]}let t=i.length,n=new Array(t);for(let r=0;r!==t;++r)n[r]=r;return n.sort(e),n}function F0(i,e,t){let n=i.length,r=new i.constructor(n);for(let s=0,a=0;a!==n;++s){let o=t[s]*e;for(let c=0;c!==e;++c)r[a++]=i[o+c]}return r}function ud(i,e,t,n){let r=1,s=i[0];for(;s!==void 0&&s[n]===void 0;)s=i[r++];if(s===void 0)return;let a=s[n];if(a!==void 0)if(Array.isArray(a))do a=s[n],a!==void 0&&(e.push(s.time),t.push.apply(t,a)),s=i[r++];while(s!==void 0);else if(a.toArray!==void 0)do a=s[n],a!==void 0&&(e.push(s.time),a.toArray(t,t.length)),s=i[r++];while(s!==void 0);else do a=s[n],a!==void 0&&(e.push(s.time),t.push(a)),s=i[r++];while(s!==void 0)}function G3(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Wn;case"vector":case"vector2":case"vector3":case"vector4":return zn;case"color":return Ba;case"quaternion":return Xn;case"bool":case"boolean":return hi;case"string":return di}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function W3(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=G3(i.type);if(i.times===void 0){let t=[],n=[];ud(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var ol,hu,_h,du,V0,cl,Un,jt,Et,Kt,ai,rr,ca,xh,bh,uu,Ri,pu,fu,mu,gu,_u,xu,bu,Au,Yo,$o,Mu,yu,Su,vu,Eu,Tu,Ru,wu,Cu,Jo,ko,Zo,lr,Ko,Qo,qo,jo,G0,Iu,Pu,oi,Lu,Du,Nu,ll,Uu,Fu,Ou,Ah,Bu,W0,hr,dr,ec,tc,za,Ci,On,Qr,Lt,hl,tr,Gt,Yr,bn,Vn,X0,z0,qr,dl,Ii,mn,ps,ul,pl,ur,Y0,$0,J0,Qt,k0,Z0,sr,pr,fl,ml,K0,gl,_l,ia,ra,sa,aa,nc,ic,rc,sc,ac,oc,cc,lc,hc,dc,uc,pc,fc,mc,gc,_c,xc,bc,Ac,Mc,yc,oa,Sc,vc,Q0,Ec,Tc,Rc,fr,mr,co,Mh,yh,Sh,Hu,q0,Ya,fs,Vu,Gu,j0,Wu,ii,_t,Dt,$a,st,Vi,vh,Xu,zu,Yu,ed,$u,Ju,ku,Zu,wc,Eh,Bn,la,ci,It,Th,ar,gr,Bt,le,ze,lo,Rh,Ke,wh,Ch,Ih,Ph,Lh,Gi,Cc,gp,ha,_p,Tt,et,Ic,Gn,da,Pc,en,T,uo,Dh,tn,Cn,dn,vs,Wi,Xi,zi,Qn,qn,Ai,Ur,Es,Ts,Mi,xp,Fr,fo,$t,In,mo,Rs,jn,go,ws,_o,_r,Ve,Yi,un,bp,Ap,ei,Cs,zt,Nh,Uh,An,ua,Mp,Fh,$i,Pn,Is,Or,yp,Sp,Oh,Bh,Hh,Vh,vp,Ji,xo,ut,pn,Ln,bo,Dn,ki,Zi,Gh,Ao,Mo,yo,So,vo,Eo,ri,nd,ti,Ps,Fe,Pt,Ep,Wt,mt,gt,Ls,At,pa,fa,Qe,Tp,Zt,Ro,Ki,Yt,Br,St,ft,Wh,yi,Ds,Xh,Ns,Us,Fs,wo,Os,zh,Bs,Pe,Ot,Cp,Ip,Pp,Mn,ma,ni,Yh,$h,xt,Qi,qi,Lc,ga,Dc,Co,Lp,Dp,Fn,Si,Vs,es,br,Up,Fp,Op,Bp,Hp,Vp,Gp,Wp,Xp,zp,Yp,$p,Jp,kp,Zp,Kp,Qp,qp,jp,ef,tf,nf,rf,sf,af,of,cf,lf,hf,df,uf,pf,ff,mf,gf,_f,xf,bf,Af,Mf,yf,Sf,vf,Ef,Tf,Rf,wf,Cf,If,Pf,Lf,Df,Nf,Uf,Ff,Of,Bf,Hf,Vf,Gf,Wf,Xf,zf,Yf,$f,Jf,kf,Zf,Kf,Qf,qf,jf,e1,t1,n1,i1,r1,s1,a1,o1,c1,l1,h1,d1,u1,p1,f1,m1,g1,_1,x1,b1,A1,M1,y1,S1,v1,E1,T1,R1,w1,C1,I1,P1,L1,D1,N1,U1,F1,O1,B1,H1,V1,G1,W1,X1,z1,Y1,$1,J1,k1,Z1,K1,Q1,q1,j1,e2,t2,n2,i2,r2,s2,a2,o2,c2,l2,h2,d2,u2,p2,f2,Ye,ue,xn,Gs,vi,m2,Ar,nr,Jh,wi,Io,kh,Po,Lo,Do,No,Ti,ji,Zh,Mr,_a,sd,jh,ad,od,cd,e0,t0,n0,i0,r0,Nc,Uc,Fc,Uo,cr,xm,bm,o0,Xs,wm,Cm,Pm,Hm,Bc,Hc,$m,Vc,Gc,Km,Qm,jm,Wc,bt,r3,Jr,s3,a3,Xc,zc,Ei,o3,xa,yr,ts,Ut,ns,_0,x0,b0,h3,A0,zs,Fo,M0,Oo,ba,is,Aa,y0,d3,Ma,Pi,er,S0,Ys,v0,u3,Hr,Vr,ya,yn,Sa,va,E0,Gr,$s,Bo,T0,Sr,R0,w0,Sn,Ea,rs,C0,Yc,ks,Zs,Ta,ss,nn,as,$c,Ks,Ho,Vo,Go,Li,Ra,Di,wa,Jc,Ca,Ia,Pa,La,Da,Ni,vn,Na,Qs,qs,Wo,js,vr,Er,A3,Kr,hs,O3,Ua,Tr,Fi,Rr,Fa,Oa,at,Jt,li,Kc,Qc,qc,rn,hi,Ba,Wn,jc,Xn,di,zn,Ha,si,el,X3,Yn,Nn,tl,ds,nl,Va,wr,Ga,Xo,O0,B0,us,il,Wa,H0,Wr,zo,rl,ui,sl,pi,fi,Xa,Ml,z3,yl,Y3,$3,J3,k3,Z3,K3,Q3,al,ct,C5,En=Ct(()=>{ol="170",hu=0,_h=1,du=2,V0=1,cl=2,Un=3,jt=0,Et=1,Kt=2,ai=0,rr=1,ca=2,xh=3,bh=4,uu=5,Ri=100,pu=101,fu=102,mu=103,gu=104,_u=200,xu=201,bu=202,Au=203,Yo=204,$o=205,Mu=206,yu=207,Su=208,vu=209,Eu=210,Tu=211,Ru=212,wu=213,Cu=214,Jo=0,ko=1,Zo=2,lr=3,Ko=4,Qo=5,qo=6,jo=7,G0=0,Iu=1,Pu=2,oi=0,Lu=1,Du=2,Nu=3,ll=4,Uu=5,Fu=6,Ou=7,Ah="attached",Bu="detached",W0=300,hr=301,dr=302,ec=303,tc=304,za=306,Ci=1e3,On=1001,Qr=1002,Lt=1003,hl=1004,tr=1005,Gt=1006,Yr=1007,bn=1008,Vn=1009,X0=1010,z0=1011,qr=1012,dl=1013,Ii=1014,mn=1015,ps=1016,ul=1017,pl=1018,ur=1020,Y0=35902,$0=1021,J0=1022,Qt=1023,k0=1024,Z0=1025,sr=1026,pr=1027,fl=1028,ml=1029,K0=1030,gl=1031,_l=1033,ia=33776,ra=33777,sa=33778,aa=33779,nc=35840,ic=35841,rc=35842,sc=35843,ac=36196,oc=37492,cc=37496,lc=37808,hc=37809,dc=37810,uc=37811,pc=37812,fc=37813,mc=37814,gc=37815,_c=37816,xc=37817,bc=37818,Ac=37819,Mc=37820,yc=37821,oa=36492,Sc=36494,vc=36495,Q0=36283,Ec=36284,Tc=36285,Rc=36286,fr=2300,mr=2301,co=2302,Mh=2400,yh=2401,Sh=2402,Hu=2500,q0=0,Ya=1,fs=2,Vu=3200,Gu=3201,j0=0,Wu=1,ii="",_t="srgb",Dt="srgb-linear",$a="linear",st="srgb",Vi=7680,vh=519,Xu=512,zu=513,Yu=514,ed=515,$u=516,Ju=517,ku=518,Zu=519,wc=35044,Eh="300 es",Bn=2e3,la=2001,ci=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let r=this._listeners[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},It=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Th=1234567,ar=Math.PI/180,gr=180/Math.PI;Bt={DEG2RAD:ar,RAD2DEG:gr,generateUUID:qt,clamp:vt,euclideanModulo:xl,mapLinear:Ku,inverseLerp:Qu,lerp:$r,damp:qu,pingpong:ju,smoothstep:ep,smootherstep:tp,randInt:np,randFloat:ip,randFloatSpread:rp,seededRandom:sp,degToRad:ap,radToDeg:op,isPowerOfTwo:cp,ceilPowerOfTwo:lp,floorPowerOfTwo:hp,setQuaternionFromProperEuler:dp,normalize:rt,denormalize:fn},le=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(vt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*r+e.x,this.y=s*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ze=class i{constructor(e,t,n,r,s,a,o,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,c,l)}set(e,t,n,r,s,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=r,h[2]=o,h[3]=t,h[4]=s,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],d=n[7],u=n[2],p=n[5],g=n[8],_=r[0],m=r[3],f=r[6],v=r[1],M=r[4],x=r[7],D=r[2],R=r[5],I=r[8];return s[0]=a*_+o*v+c*D,s[3]=a*m+o*M+c*R,s[6]=a*f+o*x+c*I,s[1]=l*_+h*v+d*D,s[4]=l*m+h*M+d*R,s[7]=l*f+h*x+d*I,s[2]=u*_+p*v+g*D,s[5]=u*m+p*M+g*R,s[8]=u*f+p*x+g*I,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*s*h+n*o*c+r*s*l-r*a*c}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],d=h*a-o*l,u=o*c-h*s,p=l*s-a*c,g=t*d+n*u+r*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=d*_,e[1]=(r*l-h*n)*_,e[2]=(o*n-r*a)*_,e[3]=u*_,e[4]=(h*t-r*c)*_,e[5]=(r*s-o*t)*_,e[6]=p*_,e[7]=(n*c-l*t)*_,e[8]=(a*t-n*s)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,a,o){let c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-r*l,r*c,-r*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(lo.makeScale(e,t)),this}rotate(e){return this.premultiply(lo.makeRotation(-e)),this}translate(e,t){return this.premultiply(lo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},lo=new ze;Rh={};Ke={enabled:!0,workingColorSpace:Dt,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===st&&(i.r=Hn(i.r),i.g=Hn(i.g),i.b=Hn(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===st&&(i.r=or(i.r),i.g=or(i.g),i.b=or(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ii?$a:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};wh=[.64,.33,.3,.6,.15,.06],Ch=[.2126,.7152,.0722],Ih=[.3127,.329],Ph=new ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Lh=new ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Ke.define({[Dt]:{primaries:wh,whitePoint:Ih,transfer:$a,toXYZ:Ph,fromXYZ:Lh,luminanceCoefficients:Ch,workingColorSpaceConfig:{unpackColorSpace:_t},outputColorSpaceConfig:{drawingBufferColorSpace:_t}},[_t]:{primaries:wh,whitePoint:Ih,transfer:st,toXYZ:Ph,fromXYZ:Lh,luminanceCoefficients:Ch,outputColorSpaceConfig:{drawingBufferColorSpace:_t}}});Cc=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Gi===void 0&&(Gi=jr("canvas")),Gi.width=e.width,Gi.height=e.height;let n=Gi.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Gi}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=jr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Hn(s[a]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Hn(t[n]/255)*255):t[n]=Hn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},gp=0,ha=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:gp++}),this.uuid=qt(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(ho(r[a].image)):s.push(ho(r[a]))}else s=ho(r);n.url=s}return t||(e.images[this.uuid]=n),n}};_p=0,Tt=class i extends ci{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=On,r=On,s=Gt,a=bn,o=Qt,c=Vn,l=i.DEFAULT_ANISOTROPY,h=ii){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:_p++}),this.uuid=qt(),this.name="",this.source=new ha(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new le(0,0),this.repeat=new le(1,1),this.center=new le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ze,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==W0)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ci:e.x=e.x-Math.floor(e.x);break;case On:e.x=e.x<0?0:1;break;case Qr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ci:e.y=e.y-Math.floor(e.y);break;case On:e.y=e.y<0?0:1;break;case Qr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Tt.DEFAULT_IMAGE=null;Tt.DEFAULT_MAPPING=W0;Tt.DEFAULT_ANISOTROPY=1;et=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,c=e.elements,l=c[0],h=c[4],d=c[8],u=c[1],p=c[5],g=c[9],_=c[2],m=c[6],f=c[10];if(Math.abs(h-u)<.01&&Math.abs(d-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+_)<.1&&Math.abs(g+m)<.1&&Math.abs(l+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(l+1)/2,x=(p+1)/2,D=(f+1)/2,R=(h+u)/4,I=(d+_)/4,P=(g+m)/4;return M>x&&M>D?M<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(M),r=R/n,s=I/n):x>D?x<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(x),n=R/r,s=P/r):D<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(D),n=I/s,r=P/s),this.set(n,r,s,t),this}let v=Math.sqrt((m-g)*(m-g)+(d-_)*(d-_)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(d-_)/v,this.z=(u-h)/v,this.w=Math.acos((l+p+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ic=class extends ci{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new et(0,0,e,t),this.scissorTest=!1,this.viewport=new et(0,0,e,t);let r={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Gt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let s=new Tt(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,r=e.textures.length;n<r;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new ha(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Gn=class extends Ic{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},da=class extends Tt{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Lt,this.minFilter=Lt,this.wrapR=On,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Pc=class extends Tt{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Lt,this.minFilter=Lt,this.wrapR=On,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},en=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,a,o){let c=n[r+0],l=n[r+1],h=n[r+2],d=n[r+3],u=s[a+0],p=s[a+1],g=s[a+2],_=s[a+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=d;return}if(o===1){e[t+0]=u,e[t+1]=p,e[t+2]=g,e[t+3]=_;return}if(d!==_||c!==u||l!==p||h!==g){let m=1-o,f=c*u+l*p+h*g+d*_,v=f>=0?1:-1,M=1-f*f;if(M>Number.EPSILON){let D=Math.sqrt(M),R=Math.atan2(D,f*v);m=Math.sin(m*R)/D,o=Math.sin(o*R)/D}let x=o*v;if(c=c*m+u*x,l=l*m+p*x,h=h*m+g*x,d=d*m+_*x,m===1-o){let D=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=D,l*=D,h*=D,d*=D}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,r,s,a){let o=n[r],c=n[r+1],l=n[r+2],h=n[r+3],d=s[a],u=s[a+1],p=s[a+2],g=s[a+3];return e[t]=o*g+h*d+c*p-l*u,e[t+1]=c*g+h*u+l*d-o*p,e[t+2]=l*g+h*p+o*u-c*d,e[t+3]=h*g-o*d-c*u-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(r/2),d=o(s/2),u=c(n/2),p=c(r/2),g=c(s/2);switch(a){case"XYZ":this._x=u*h*d+l*p*g,this._y=l*p*d-u*h*g,this._z=l*h*g+u*p*d,this._w=l*h*d-u*p*g;break;case"YXZ":this._x=u*h*d+l*p*g,this._y=l*p*d-u*h*g,this._z=l*h*g-u*p*d,this._w=l*h*d+u*p*g;break;case"ZXY":this._x=u*h*d-l*p*g,this._y=l*p*d+u*h*g,this._z=l*h*g+u*p*d,this._w=l*h*d-u*p*g;break;case"ZYX":this._x=u*h*d-l*p*g,this._y=l*p*d+u*h*g,this._z=l*h*g-u*p*d,this._w=l*h*d+u*p*g;break;case"YZX":this._x=u*h*d+l*p*g,this._y=l*p*d+u*h*g,this._z=l*h*g-u*p*d,this._w=l*h*d-u*p*g;break;case"XZY":this._x=u*h*d-l*p*g,this._y=l*p*d-u*h*g,this._z=l*h*g+u*p*d,this._w=l*h*d+u*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],d=t[10],u=n+o+d;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-c)*p,this._y=(s-l)*p,this._z=(a-r)*p}else if(n>o&&n>d){let p=2*Math.sqrt(1+n-o-d);this._w=(h-c)/p,this._x=.25*p,this._y=(r+a)/p,this._z=(s+l)/p}else if(o>d){let p=2*Math.sqrt(1+o-n-d);this._w=(s-l)/p,this._x=(r+a)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+d-n-o);this._w=(a-r)/p,this._x=(s+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(vt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+r*l-s*c,this._y=r*h+a*c+s*o-n*l,this._z=s*h+a*l+n*c-r*o,this._w=a*h-n*o-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,s=this._z,a=this._w,o=a*e._w+n*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=r,this._z=s,this;let c=1-o*o;if(c<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*n+t*this._x,this._y=p*r+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),d=Math.sin((1-t)*h)/l,u=Math.sin(t*h)/l;return this._w=a*d+this._w*u,this._x=n*d+this._x*u,this._y=r*d+this._y*u,this._z=s*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},T=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Dh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Dh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*r-o*n),h=2*(o*t-s*r),d=2*(s*n-a*t);return this.x=t+c*l+a*d-o*h,this.y=n+c*h+o*l-s*d,this.z=r+c*d+s*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,a=t.x,o=t.y,c=t.z;return this.x=r*c-s*o,this.y=s*a-n*c,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return uo.copy(this).projectOnVector(e),this.sub(uo)}reflect(e){return this.sub(uo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(vt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},uo=new T,Dh=new en,tn=class{constructor(e=new T(1/0,1/0,1/0),t=new T(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(dn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(dn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=dn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,dn):dn.fromBufferAttribute(s,a),dn.applyMatrix4(e.matrixWorld),this.expandByPoint(dn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),vs.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),vs.copy(n.boundingBox)),vs.applyMatrix4(e.matrixWorld),this.union(vs)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,dn),dn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ur),Es.subVectors(this.max,Ur),Wi.subVectors(e.a,Ur),Xi.subVectors(e.b,Ur),zi.subVectors(e.c,Ur),Qn.subVectors(Xi,Wi),qn.subVectors(zi,Xi),Ai.subVectors(Wi,zi);let t=[0,-Qn.z,Qn.y,0,-qn.z,qn.y,0,-Ai.z,Ai.y,Qn.z,0,-Qn.x,qn.z,0,-qn.x,Ai.z,0,-Ai.x,-Qn.y,Qn.x,0,-qn.y,qn.x,0,-Ai.y,Ai.x,0];return!po(t,Wi,Xi,zi,Es)||(t=[1,0,0,0,1,0,0,0,1],!po(t,Wi,Xi,zi,Es))?!1:(Ts.crossVectors(Qn,qn),t=[Ts.x,Ts.y,Ts.z],po(t,Wi,Xi,zi,Es))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,dn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(dn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Cn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Cn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Cn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Cn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Cn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Cn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Cn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Cn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Cn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Cn=[new T,new T,new T,new T,new T,new T,new T,new T],dn=new T,vs=new tn,Wi=new T,Xi=new T,zi=new T,Qn=new T,qn=new T,Ai=new T,Ur=new T,Es=new T,Ts=new T,Mi=new T;xp=new tn,Fr=new T,fo=new T,$t=class{constructor(e=new T,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):xp.setFromPoints(e).getCenter(n);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Fr.subVectors(e,this.center);let t=Fr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(Fr,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(fo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Fr.copy(e.center).add(fo)),this.expandByPoint(Fr.copy(e.center).sub(fo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},In=new T,mo=new T,Rs=new T,jn=new T,go=new T,ws=new T,_o=new T,_r=class{constructor(e=new T,t=new T(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,In)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=In.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(In.copy(this.origin).addScaledVector(this.direction,t),In.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){mo.copy(e).add(t).multiplyScalar(.5),Rs.copy(t).sub(e).normalize(),jn.copy(this.origin).sub(mo);let s=e.distanceTo(t)*.5,a=-this.direction.dot(Rs),o=jn.dot(this.direction),c=-jn.dot(Rs),l=jn.lengthSq(),h=Math.abs(1-a*a),d,u,p,g;if(h>0)if(d=a*c-o,u=a*o-c,g=s*h,d>=0)if(u>=-g)if(u<=g){let _=1/h;d*=_,u*=_,p=d*(d+a*u+2*o)+u*(a*d+u+2*c)+l}else u=s,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*c)+l;else u=-s,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*c)+l;else u<=-g?(d=Math.max(0,-(-a*s+o)),u=d>0?-s:Math.min(Math.max(-s,-c),s),p=-d*d+u*(u+2*c)+l):u<=g?(d=0,u=Math.min(Math.max(-s,-c),s),p=u*(u+2*c)+l):(d=Math.max(0,-(a*s+o)),u=d>0?s:Math.min(Math.max(-s,-c),s),p=-d*d+u*(u+2*c)+l);else u=a>0?-s:s,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(mo).addScaledVector(Rs,u),p}intersectSphere(e,t){In.subVectors(e.center,this.origin);let n=In.dot(this.direction),r=In.dot(In)-n*n,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,a,o,c,l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return l>=0?(n=(e.min.x-u.x)*l,r=(e.max.x-u.x)*l):(n=(e.max.x-u.x)*l,r=(e.min.x-u.x)*l),h>=0?(s=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(s=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),d>=0?(o=(e.min.z-u.z)*d,c=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,c=(e.min.z-u.z)*d),n>c||o>r)||((o>n||n!==n)&&(n=o),(c<r||r!==r)&&(r=c),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,In)!==null}intersectTriangle(e,t,n,r,s){go.subVectors(t,e),ws.subVectors(n,e),_o.crossVectors(go,ws);let a=this.direction.dot(_o),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;jn.subVectors(this.origin,e);let c=o*this.direction.dot(ws.crossVectors(jn,ws));if(c<0)return null;let l=o*this.direction.dot(go.cross(jn));if(l<0||c+l>a)return null;let h=-o*jn.dot(_o);return h<0?null:this.at(h/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ve=class i{constructor(e,t,n,r,s,a,o,c,l,h,d,u,p,g,_,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,c,l,h,d,u,p,g,_,m)}set(e,t,n,r,s,a,o,c,l,h,d,u,p,g,_,m){let f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=r,f[1]=s,f[5]=a,f[9]=o,f[13]=c,f[2]=l,f[6]=h,f[10]=d,f[14]=u,f[3]=p,f[7]=g,f[11]=_,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/Yi.setFromMatrixColumn(e,0).length(),s=1/Yi.setFromMatrixColumn(e,1).length(),a=1/Yi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(r),l=Math.sin(r),h=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){let u=a*h,p=a*d,g=o*h,_=o*d;t[0]=c*h,t[4]=-c*d,t[8]=l,t[1]=p+g*l,t[5]=u-_*l,t[9]=-o*c,t[2]=_-u*l,t[6]=g+p*l,t[10]=a*c}else if(e.order==="YXZ"){let u=c*h,p=c*d,g=l*h,_=l*d;t[0]=u+_*o,t[4]=g*o-p,t[8]=a*l,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=p*o-g,t[6]=_+u*o,t[10]=a*c}else if(e.order==="ZXY"){let u=c*h,p=c*d,g=l*h,_=l*d;t[0]=u-_*o,t[4]=-a*d,t[8]=g+p*o,t[1]=p+g*o,t[5]=a*h,t[9]=_-u*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let u=a*h,p=a*d,g=o*h,_=o*d;t[0]=c*h,t[4]=g*l-p,t[8]=u*l+_,t[1]=c*d,t[5]=_*l+u,t[9]=p*l-g,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let u=a*c,p=a*l,g=o*c,_=o*l;t[0]=c*h,t[4]=_-u*d,t[8]=g*d+p,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=p*d+g,t[10]=u-_*d}else if(e.order==="XZY"){let u=a*c,p=a*l,g=o*c,_=o*l;t[0]=c*h,t[4]=-d,t[8]=l*h,t[1]=u*d+_,t[5]=a*h,t[9]=p*d-g,t[2]=g*d-p,t[6]=o*h,t[10]=_*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(bp,e,Ap)}lookAt(e,t,n){let r=this.elements;return zt.subVectors(e,t),zt.lengthSq()===0&&(zt.z=1),zt.normalize(),ei.crossVectors(n,zt),ei.lengthSq()===0&&(Math.abs(n.z)===1?zt.x+=1e-4:zt.z+=1e-4,zt.normalize(),ei.crossVectors(n,zt)),ei.normalize(),Cs.crossVectors(zt,ei),r[0]=ei.x,r[4]=Cs.x,r[8]=zt.x,r[1]=ei.y,r[5]=Cs.y,r[9]=zt.y,r[2]=ei.z,r[6]=Cs.z,r[10]=zt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],d=n[5],u=n[9],p=n[13],g=n[2],_=n[6],m=n[10],f=n[14],v=n[3],M=n[7],x=n[11],D=n[15],R=r[0],I=r[4],P=r[8],y=r[12],A=r[1],C=r[5],H=r[9],O=r[13],F=r[2],Y=r[6],V=r[10],j=r[14],z=r[3],ce=r[7],me=r[11],Ae=r[15];return s[0]=a*R+o*A+c*F+l*z,s[4]=a*I+o*C+c*Y+l*ce,s[8]=a*P+o*H+c*V+l*me,s[12]=a*y+o*O+c*j+l*Ae,s[1]=h*R+d*A+u*F+p*z,s[5]=h*I+d*C+u*Y+p*ce,s[9]=h*P+d*H+u*V+p*me,s[13]=h*y+d*O+u*j+p*Ae,s[2]=g*R+_*A+m*F+f*z,s[6]=g*I+_*C+m*Y+f*ce,s[10]=g*P+_*H+m*V+f*me,s[14]=g*y+_*O+m*j+f*Ae,s[3]=v*R+M*A+x*F+D*z,s[7]=v*I+M*C+x*Y+D*ce,s[11]=v*P+M*H+x*V+D*me,s[15]=v*y+M*O+x*j+D*Ae,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],d=e[6],u=e[10],p=e[14],g=e[3],_=e[7],m=e[11],f=e[15];return g*(+s*c*d-r*l*d-s*o*u+n*l*u+r*o*p-n*c*p)+_*(+t*c*p-t*l*u+s*a*u-r*a*p+r*l*h-s*c*h)+m*(+t*l*d-t*o*p-s*a*d+n*a*p+s*o*h-n*l*h)+f*(-r*o*h-t*c*d+t*o*u+r*a*d-n*a*u+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],d=e[9],u=e[10],p=e[11],g=e[12],_=e[13],m=e[14],f=e[15],v=d*m*l-_*u*l+_*c*p-o*m*p-d*c*f+o*u*f,M=g*u*l-h*m*l-g*c*p+a*m*p+h*c*f-a*u*f,x=h*_*l-g*d*l+g*o*p-a*_*p-h*o*f+a*d*f,D=g*d*c-h*_*c-g*o*u+a*_*u+h*o*m-a*d*m,R=t*v+n*M+r*x+s*D;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/R;return e[0]=v*I,e[1]=(_*u*s-d*m*s-_*r*p+n*m*p+d*r*f-n*u*f)*I,e[2]=(o*m*s-_*c*s+_*r*l-n*m*l-o*r*f+n*c*f)*I,e[3]=(d*c*s-o*u*s-d*r*l+n*u*l+o*r*p-n*c*p)*I,e[4]=M*I,e[5]=(h*m*s-g*u*s+g*r*p-t*m*p-h*r*f+t*u*f)*I,e[6]=(g*c*s-a*m*s-g*r*l+t*m*l+a*r*f-t*c*f)*I,e[7]=(a*u*s-h*c*s+h*r*l-t*u*l-a*r*p+t*c*p)*I,e[8]=x*I,e[9]=(g*d*s-h*_*s-g*n*p+t*_*p+h*n*f-t*d*f)*I,e[10]=(a*_*s-g*o*s+g*n*l-t*_*l-a*n*f+t*o*f)*I,e[11]=(h*o*s-a*d*s-h*n*l+t*d*l+a*n*p-t*o*p)*I,e[12]=D*I,e[13]=(h*_*r-g*d*r+g*n*u-t*_*u-h*n*m+t*d*m)*I,e[14]=(g*o*r-a*_*r-g*n*c+t*_*c+a*n*m-t*o*m)*I,e[15]=(a*d*r-h*o*r+h*n*c-t*d*c-a*n*u+t*o*u)*I,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,a=e.x,o=e.y,c=e.z,l=s*a,h=s*o;return this.set(l*a+n,l*o-r*c,l*c+r*o,0,l*o+r*c,h*o+n,h*c-r*a,0,l*c-r*o,h*c+r*a,s*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,a){return this.set(1,n,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,a=t._y,o=t._z,c=t._w,l=s+s,h=a+a,d=o+o,u=s*l,p=s*h,g=s*d,_=a*h,m=a*d,f=o*d,v=c*l,M=c*h,x=c*d,D=n.x,R=n.y,I=n.z;return r[0]=(1-(_+f))*D,r[1]=(p+x)*D,r[2]=(g-M)*D,r[3]=0,r[4]=(p-x)*R,r[5]=(1-(u+f))*R,r[6]=(m+v)*R,r[7]=0,r[8]=(g+M)*I,r[9]=(m-v)*I,r[10]=(1-(u+_))*I,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=Yi.set(r[0],r[1],r[2]).length(),a=Yi.set(r[4],r[5],r[6]).length(),o=Yi.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],un.copy(this);let l=1/s,h=1/a,d=1/o;return un.elements[0]*=l,un.elements[1]*=l,un.elements[2]*=l,un.elements[4]*=h,un.elements[5]*=h,un.elements[6]*=h,un.elements[8]*=d,un.elements[9]*=d,un.elements[10]*=d,t.setFromRotationMatrix(un),n.x=s,n.y=a,n.z=o,this}makePerspective(e,t,n,r,s,a,o=Bn){let c=this.elements,l=2*s/(t-e),h=2*s/(n-r),d=(t+e)/(t-e),u=(n+r)/(n-r),p,g;if(o===Bn)p=-(a+s)/(a-s),g=-2*a*s/(a-s);else if(o===la)p=-a/(a-s),g=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,s,a,o=Bn){let c=this.elements,l=1/(t-e),h=1/(n-r),d=1/(a-s),u=(t+e)*l,p=(n+r)*h,g,_;if(o===Bn)g=(a+s)*d,_=-2*d;else if(o===la)g=s*d,_=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-u,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=_,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Yi=new T,un=new Ve,bp=new T(0,0,0),Ap=new T(1,1,1),ei=new T,Cs=new T,zt=new T,Nh=new Ve,Uh=new en,An=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],c=r[1],l=r[5],h=r[9],d=r[2],u=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(vt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-vt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(vt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-vt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(vt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-vt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Nh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Nh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Uh.setFromEuler(this),this.setFromQuaternion(Uh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};An.DEFAULT_ORDER="XYZ";ua=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Mp=0,Fh=new T,$i=new en,Pn=new Ve,Is=new T,Or=new T,yp=new T,Sp=new en,Oh=new T(1,0,0),Bh=new T(0,1,0),Hh=new T(0,0,1),Vh={type:"added"},vp={type:"removed"},Ji={type:"childadded",child:null},xo={type:"childremoved",child:null},ut=class i extends ci{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Mp++}),this.uuid=qt(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new T,t=new An,n=new en,r=new T(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Ve},normalMatrix:{value:new ze}}),this.matrix=new Ve,this.matrixWorld=new Ve,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ua,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return $i.setFromAxisAngle(e,t),this.quaternion.multiply($i),this}rotateOnWorldAxis(e,t){return $i.setFromAxisAngle(e,t),this.quaternion.premultiply($i),this}rotateX(e){return this.rotateOnAxis(Oh,e)}rotateY(e){return this.rotateOnAxis(Bh,e)}rotateZ(e){return this.rotateOnAxis(Hh,e)}translateOnAxis(e,t){return Fh.copy(e).applyQuaternion(this.quaternion),this.position.add(Fh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Oh,e)}translateY(e){return this.translateOnAxis(Bh,e)}translateZ(e){return this.translateOnAxis(Hh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Pn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Is.copy(e):Is.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Or.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Pn.lookAt(Or,Is,this.up):Pn.lookAt(Is,Or,this.up),this.quaternion.setFromRotationMatrix(Pn),r&&(Pn.extractRotation(r.matrixWorld),$i.setFromRotationMatrix(Pn),this.quaternion.premultiply($i.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Vh),Ji.child=e,this.dispatchEvent(Ji),Ji.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(vp),xo.child=e,this.dispatchEvent(xo),xo.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Pn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Pn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Pn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Vh),Ji.child=e,this.dispatchEvent(Ji),Ji.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Or,e,yp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Or,Sp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let d=c[l];s(e.shapes,d)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(s(e.materials,this.material[c]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];r.animations.push(s(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),d=a(e.shapes),u=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=r,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};ut.DEFAULT_UP=new T(0,1,0);ut.DEFAULT_MATRIX_AUTO_UPDATE=!0;ut.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;pn=new T,Ln=new T,bo=new T,Dn=new T,ki=new T,Zi=new T,Gh=new T,Ao=new T,Mo=new T,yo=new T,So=new et,vo=new et,Eo=new et,ri=class i{constructor(e=new T,t=new T,n=new T){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),pn.subVectors(e,t),r.cross(pn);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){pn.subVectors(r,t),Ln.subVectors(n,t),bo.subVectors(e,t);let a=pn.dot(pn),o=pn.dot(Ln),c=pn.dot(bo),l=Ln.dot(Ln),h=Ln.dot(bo),d=a*l-o*o;if(d===0)return s.set(0,0,0),null;let u=1/d,p=(l*c-o*h)*u,g=(a*h-o*c)*u;return s.set(1-p-g,g,p)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Dn)===null?!1:Dn.x>=0&&Dn.y>=0&&Dn.x+Dn.y<=1}static getInterpolation(e,t,n,r,s,a,o,c){return this.getBarycoord(e,t,n,r,Dn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Dn.x),c.addScaledVector(a,Dn.y),c.addScaledVector(o,Dn.z),c)}static getInterpolatedAttribute(e,t,n,r,s,a){return So.setScalar(0),vo.setScalar(0),Eo.setScalar(0),So.fromBufferAttribute(e,t),vo.fromBufferAttribute(e,n),Eo.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(So,s.x),a.addScaledVector(vo,s.y),a.addScaledVector(Eo,s.z),a}static isFrontFacing(e,t,n,r){return pn.subVectors(n,t),Ln.subVectors(e,t),pn.cross(Ln).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return pn.subVectors(this.c,this.b),Ln.subVectors(this.a,this.b),pn.cross(Ln).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,a,o;ki.subVectors(r,n),Zi.subVectors(s,n),Ao.subVectors(e,n);let c=ki.dot(Ao),l=Zi.dot(Ao);if(c<=0&&l<=0)return t.copy(n);Mo.subVectors(e,r);let h=ki.dot(Mo),d=Zi.dot(Mo);if(h>=0&&d<=h)return t.copy(r);let u=c*d-h*l;if(u<=0&&c>=0&&h<=0)return a=c/(c-h),t.copy(n).addScaledVector(ki,a);yo.subVectors(e,s);let p=ki.dot(yo),g=Zi.dot(yo);if(g>=0&&p<=g)return t.copy(s);let _=p*l-c*g;if(_<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(n).addScaledVector(Zi,o);let m=h*g-p*d;if(m<=0&&d-h>=0&&p-g>=0)return Gh.subVectors(s,r),o=(d-h)/(d-h+(p-g)),t.copy(r).addScaledVector(Gh,o);let f=1/(m+_+u);return a=_*f,o=u*f,t.copy(n).addScaledVector(ki,a).addScaledVector(Zi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},nd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ti={h:0,s:0,l:0},Ps={h:0,s:0,l:0};Fe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=_t){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ke.toWorkingColorSpace(this,t),this}setRGB(e,t,n,r=Ke.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ke.toWorkingColorSpace(this,r),this}setHSL(e,t,n,r=Ke.workingColorSpace){if(e=xl(e,1),t=vt(t,0,1),n=vt(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=To(a,s,e+1/3),this.g=To(a,s,e),this.b=To(a,s,e-1/3)}return Ke.toWorkingColorSpace(this,r),this}setStyle(e,t=_t){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=_t){let n=nd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Hn(e.r),this.g=Hn(e.g),this.b=Hn(e.b),this}copyLinearToSRGB(e){return this.r=or(e.r),this.g=or(e.g),this.b=or(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=_t){return Ke.fromWorkingColorSpace(Pt.copy(this),e),Math.round(vt(Pt.r*255,0,255))*65536+Math.round(vt(Pt.g*255,0,255))*256+Math.round(vt(Pt.b*255,0,255))}getHexString(e=_t){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ke.workingColorSpace){Ke.fromWorkingColorSpace(Pt.copy(this),t);let n=Pt.r,r=Pt.g,s=Pt.b,a=Math.max(n,r,s),o=Math.min(n,r,s),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let d=a-o;switch(l=h<=.5?d/(a+o):d/(2-a-o),a){case n:c=(r-s)/d+(r<s?6:0);break;case r:c=(s-n)/d+2;break;case s:c=(n-r)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=Ke.workingColorSpace){return Ke.fromWorkingColorSpace(Pt.copy(this),t),e.r=Pt.r,e.g=Pt.g,e.b=Pt.b,e}getStyle(e=_t){Ke.fromWorkingColorSpace(Pt.copy(this),e);let t=Pt.r,n=Pt.g,r=Pt.b;return e!==_t?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(ti),this.setHSL(ti.h+e,ti.s+t,ti.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ti),e.getHSL(Ps);let n=$r(ti.h,Ps.h,t),r=$r(ti.s,Ps.s,t),s=$r(ti.l,Ps.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Pt=new Fe;Fe.NAMES=nd;Ep=0,Wt=class extends ci{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ep++}),this.uuid=qt(),this.name="",this.blending=rr,this.side=jt,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Yo,this.blendDst=$o,this.blendEquation=Ri,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Fe(0,0,0),this.blendAlpha=0,this.depthFunc=lr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=vh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Vi,this.stencilZFail=Vi,this.stencilZPass=Vi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==rr&&(n.blending=this.blending),this.side!==jt&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Yo&&(n.blendSrc=this.blendSrc),this.blendDst!==$o&&(n.blendDst=this.blendDst),this.blendEquation!==Ri&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==lr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==vh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Vi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Vi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Vi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let a=[];for(let o in s){let c=s[o];delete c.metadata,a.push(c)}return a}if(t){let s=r(e.textures),a=r(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},mt=class extends Wt{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.combine=G0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},gt=new T,Ls=new le,At=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=wc,this.updateRanges=[],this.gpuType=mn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ls.fromBufferAttribute(this,t),Ls.applyMatrix3(e),this.setXY(t,Ls.x,Ls.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)gt.fromBufferAttribute(this,t),gt.applyMatrix3(e),this.setXYZ(t,gt.x,gt.y,gt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)gt.fromBufferAttribute(this,t),gt.applyMatrix4(e),this.setXYZ(t,gt.x,gt.y,gt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)gt.fromBufferAttribute(this,t),gt.applyNormalMatrix(e),this.setXYZ(t,gt.x,gt.y,gt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)gt.fromBufferAttribute(this,t),gt.transformDirection(e),this.setXYZ(t,gt.x,gt.y,gt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=fn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=rt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=fn(t,this.array)),t}setX(e,t){return this.normalized&&(t=rt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=fn(t,this.array)),t}setY(e,t){return this.normalized&&(t=rt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=fn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=rt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=fn(t,this.array)),t}setW(e,t){return this.normalized&&(t=rt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=rt(t,this.array),n=rt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=rt(t,this.array),n=rt(n,this.array),r=rt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=rt(t,this.array),n=rt(n,this.array),r=rt(r,this.array),s=rt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==wc&&(e.usage=this.usage),e}},pa=class extends At{constructor(e,t,n){super(new Uint16Array(e),t,n)}},fa=class extends At{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Qe=class extends At{constructor(e,t,n){super(new Float32Array(e),t,n)}},Tp=0,Zt=new Ve,Ro=new ut,Ki=new T,Yt=new tn,Br=new tn,St=new T,ft=class i extends ci{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Tp++}),this.uuid=qt(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(td(e)?fa:pa)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new ze().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Zt.makeRotationFromQuaternion(e),this.applyMatrix4(Zt),this}rotateX(e){return Zt.makeRotationX(e),this.applyMatrix4(Zt),this}rotateY(e){return Zt.makeRotationY(e),this.applyMatrix4(Zt),this}rotateZ(e){return Zt.makeRotationZ(e),this.applyMatrix4(Zt),this}translate(e,t,n){return Zt.makeTranslation(e,t,n),this.applyMatrix4(Zt),this}scale(e,t,n){return Zt.makeScale(e,t,n),this.applyMatrix4(Zt),this}lookAt(e){return Ro.lookAt(e),Ro.updateMatrix(),this.applyMatrix4(Ro.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ki).negate(),this.translate(Ki.x,Ki.y,Ki.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Qe(n,3))}else{for(let n=0,r=t.count;n<r;n++){let s=e[n];t.setXYZ(n,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new tn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new T(-1/0,-1/0,-1/0),new T(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];Yt.setFromBufferAttribute(s),this.morphTargetsRelative?(St.addVectors(this.boundingBox.min,Yt.min),this.boundingBox.expandByPoint(St),St.addVectors(this.boundingBox.max,Yt.max),this.boundingBox.expandByPoint(St)):(this.boundingBox.expandByPoint(Yt.min),this.boundingBox.expandByPoint(Yt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $t);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new T,1/0);return}if(e){let n=this.boundingSphere.center;if(Yt.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];Br.setFromBufferAttribute(o),this.morphTargetsRelative?(St.addVectors(Yt.min,Br.min),Yt.expandByPoint(St),St.addVectors(Yt.max,Br.max),Yt.expandByPoint(St)):(Yt.expandByPoint(Br.min),Yt.expandByPoint(Br.max))}Yt.getCenter(n);let r=0;for(let s=0,a=e.count;s<a;s++)St.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(St));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)St.fromBufferAttribute(o,l),c&&(Ki.fromBufferAttribute(e,l),St.add(Ki)),r=Math.max(r,n.distanceToSquared(St))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new At(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let P=0;P<n.count;P++)o[P]=new T,c[P]=new T;let l=new T,h=new T,d=new T,u=new le,p=new le,g=new le,_=new T,m=new T;function f(P,y,A){l.fromBufferAttribute(n,P),h.fromBufferAttribute(n,y),d.fromBufferAttribute(n,A),u.fromBufferAttribute(s,P),p.fromBufferAttribute(s,y),g.fromBufferAttribute(s,A),h.sub(l),d.sub(l),p.sub(u),g.sub(u);let C=1/(p.x*g.y-g.x*p.y);isFinite(C)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(d,-p.y).multiplyScalar(C),m.copy(d).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(C),o[P].add(_),o[y].add(_),o[A].add(_),c[P].add(m),c[y].add(m),c[A].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let P=0,y=v.length;P<y;++P){let A=v[P],C=A.start,H=A.count;for(let O=C,F=C+H;O<F;O+=3)f(e.getX(O+0),e.getX(O+1),e.getX(O+2))}let M=new T,x=new T,D=new T,R=new T;function I(P){D.fromBufferAttribute(r,P),R.copy(D);let y=o[P];M.copy(y),M.sub(D.multiplyScalar(D.dot(y))).normalize(),x.crossVectors(R,y);let C=x.dot(c[P])<0?-1:1;a.setXYZW(P,M.x,M.y,M.z,C)}for(let P=0,y=v.length;P<y;++P){let A=v[P],C=A.start,H=A.count;for(let O=C,F=C+H;O<F;O+=3)I(e.getX(O+0)),I(e.getX(O+1)),I(e.getX(O+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new At(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);let r=new T,s=new T,a=new T,o=new T,c=new T,l=new T,h=new T,d=new T;if(e)for(let u=0,p=e.count;u<p;u+=3){let g=e.getX(u+0),_=e.getX(u+1),m=e.getX(u+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,_),a.fromBufferAttribute(t,m),h.subVectors(a,s),d.subVectors(r,s),h.cross(d),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,m),o.add(h),c.add(h),l.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let u=0,p=t.count;u<p;u+=3)r.fromBufferAttribute(t,u+0),s.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,s),d.subVectors(r,s),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)St.fromBufferAttribute(e,t),St.normalize(),e.setXYZ(t,St.x,St.y,St.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,d=o.normalized,u=new l.constructor(c.length*h),p=0,g=0;for(let _=0,m=c.length;_<m;_++){o.isInterleavedBufferAttribute?p=c[_]*o.data.stride+o.offset:p=c[_]*h;for(let f=0;f<h;f++)u[g++]=l[p++]}return new At(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let o in r){let c=r[o],l=e(c,n);t.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let c=[],l=s[o];for(let h=0,d=l.length;h<d;h++){let u=l[h],p=e(u,n);c.push(p)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let r={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let d=0,u=l.length;d<u;d++){let p=l[d];h.push(p.toJSON(e.data))}h.length>0&&(r[c]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let r=e.attributes;for(let l in r){let h=r[l];this.setAttribute(l,h.clone(t))}let s=e.morphAttributes;for(let l in s){let h=[],d=s[l];for(let u=0,p=d.length;u<p;u++)h.push(d[u].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Wh=new Ve,yi=new _r,Ds=new $t,Xh=new T,Ns=new T,Us=new T,Fs=new T,wo=new T,Os=new T,zh=new T,Bs=new T,Pe=class extends ut{constructor(e=new ft,t=new mt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(s&&o){Os.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let h=o[c],d=s[c];h!==0&&(wo.fromBufferAttribute(d,e),a?Os.addScaledVector(wo,h):Os.addScaledVector(wo.sub(t),h))}t.add(Os)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ds.copy(n.boundingSphere),Ds.applyMatrix4(s),yi.copy(e.ray).recast(e.near),!(Ds.containsPoint(yi.origin)===!1&&(yi.intersectSphere(Ds,Xh)===null||yi.origin.distanceToSquared(Xh)>(e.far-e.near)**2))&&(Wh.copy(s).invert(),yi.copy(e.ray).applyMatrix4(Wh),!(n.boundingBox!==null&&yi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,yi)))}_computeIntersections(e,t,n){let r,s=this.geometry,a=this.material,o=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,d=s.attributes.normal,u=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=u.length;g<_;g++){let m=u[g],f=a[m.materialIndex],v=Math.max(m.start,p.start),M=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let x=v,D=M;x<D;x+=3){let R=o.getX(x),I=o.getX(x+1),P=o.getX(x+2);r=Hs(this,f,e,n,l,h,d,R,I,P),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,p.start),_=Math.min(o.count,p.start+p.count);for(let m=g,f=_;m<f;m+=3){let v=o.getX(m),M=o.getX(m+1),x=o.getX(m+2);r=Hs(this,a,e,n,l,h,d,v,M,x),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,_=u.length;g<_;g++){let m=u[g],f=a[m.materialIndex],v=Math.max(m.start,p.start),M=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let x=v,D=M;x<D;x+=3){let R=x,I=x+1,P=x+2;r=Hs(this,f,e,n,l,h,d,R,I,P),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,p.start),_=Math.min(c.count,p.start+p.count);for(let m=g,f=_;m<f;m+=3){let v=m,M=m+1,x=m+2;r=Hs(this,a,e,n,l,h,d,v,M,x),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};Ot=class i extends ft{constructor(e=1,t=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let c=[],l=[],h=[],d=[],u=0,p=0;g("z","y","x",-1,-1,n,t,e,a,s,0),g("z","y","x",1,-1,n,t,-e,a,s,1),g("x","z","y",1,1,e,n,t,r,a,2),g("x","z","y",1,-1,e,n,-t,r,a,3),g("x","y","z",1,-1,e,t,n,r,s,4),g("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(c),this.setAttribute("position",new Qe(l,3)),this.setAttribute("normal",new Qe(h,3)),this.setAttribute("uv",new Qe(d,2));function g(_,m,f,v,M,x,D,R,I,P,y){let A=x/I,C=D/P,H=x/2,O=D/2,F=R/2,Y=I+1,V=P+1,j=0,z=0,ce=new T;for(let me=0;me<V;me++){let Ae=me*C-O;for(let Be=0;Be<Y;Be++){let qe=Be*A-H;ce[_]=qe*v,ce[m]=Ae*M,ce[f]=F,l.push(ce.x,ce.y,ce.z),ce[_]=0,ce[m]=0,ce[f]=R>0?1:-1,h.push(ce.x,ce.y,ce.z),d.push(Be/I),d.push(1-me/P),j+=1}}for(let me=0;me<P;me++)for(let Ae=0;Ae<I;Ae++){let Be=u+Ae+Y*me,qe=u+Ae+Y*(me+1),k=u+(Ae+1)+Y*(me+1),ie=u+(Ae+1)+Y*me;c.push(Be,qe,ie),c.push(qe,k,ie),z+=6}o.addGroup(p,z,y),p+=z,u+=j}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};Cp={clone:xr,merge:Ft},Ip=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Pp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Mn=class extends Wt{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ip,this.fragmentShader=Pp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=xr(e.uniforms),this.uniformsGroups=wp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},ma=class extends ut{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ve,this.projectionMatrix=new Ve,this.projectionMatrixInverse=new Ve,this.coordinateSystem=Bn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ni=new T,Yh=new le,$h=new le,xt=class extends ma{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=gr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ar*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return gr*2*Math.atan(Math.tan(ar*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ni.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ni.x,ni.y).multiplyScalar(-e/ni.z),ni.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ni.x,ni.y).multiplyScalar(-e/ni.z)}getViewSize(e,t){return this.getViewBounds(e,Yh,$h),t.subVectors($h,Yh)}setViewOffset(e,t,n,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ar*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;s+=a.offsetX*r/c,t-=a.offsetY*n/l,r*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Qi=-90,qi=1,Lc=class extends ut{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new xt(Qi,qi,e,t);r.layers=this.layers,this.add(r);let s=new xt(Qi,qi,e,t);s.layers=this.layers,this.add(s);let a=new xt(Qi,qi,e,t);a.layers=this.layers,this.add(a);let o=new xt(Qi,qi,e,t);o.layers=this.layers,this.add(o);let c=new xt(Qi,qi,e,t);c.layers=this.layers,this.add(c);let l=new xt(Qi,qi,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,a,o,c]=t;for(let l of t)this.remove(l);if(e===Bn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===la)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,c,l,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,a),e.setRenderTarget(n,2,r),e.render(t,o),e.setRenderTarget(n,3,r),e.render(t,c),e.setRenderTarget(n,4,r),e.render(t,l),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,r),e.render(t,h),e.setRenderTarget(d,u,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},ga=class extends Tt{constructor(e,t,n,r,s,a,o,c,l,h){e=e!==void 0?e:[],t=t!==void 0?t:hr,super(e,t,n,r,s,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Dc=class extends Gn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new ga(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Gt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ot(5,5,5),s=new Mn({name:"CubemapFromEquirect",uniforms:xr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Et,blending:ai});s.uniforms.tEquirect.value=t;let a=new Pe(r,s),o=t.minFilter;return t.minFilter===bn&&(t.minFilter=Gt),new Lc(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,r){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,r);e.setRenderTarget(s)}},Co=new T,Lp=new T,Dp=new ze,Fn=class{constructor(e=new T(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Co.subVectors(n,t).cross(Lp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Co),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Dp.getNormalMatrix(e),r=this.coplanarPoint(Co).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Si=new $t,Vs=new T,es=class{constructor(e=new Fn,t=new Fn,n=new Fn,r=new Fn,s=new Fn,a=new Fn){this.planes=[e,t,n,r,s,a]}set(e,t,n,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Bn){let n=this.planes,r=e.elements,s=r[0],a=r[1],o=r[2],c=r[3],l=r[4],h=r[5],d=r[6],u=r[7],p=r[8],g=r[9],_=r[10],m=r[11],f=r[12],v=r[13],M=r[14],x=r[15];if(n[0].setComponents(c-s,u-l,m-p,x-f).normalize(),n[1].setComponents(c+s,u+l,m+p,x+f).normalize(),n[2].setComponents(c+a,u+h,m+g,x+v).normalize(),n[3].setComponents(c-a,u-h,m-g,x-v).normalize(),n[4].setComponents(c-o,u-d,m-_,x-M).normalize(),t===Bn)n[5].setComponents(c+o,u+d,m+_,x+M).normalize();else if(t===la)n[5].setComponents(o,d,_,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Si.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Si.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Si)}intersectsSprite(e){return Si.center.set(0,0,0),Si.radius=.7071067811865476,Si.applyMatrix4(e.matrixWorld),this.intersectsSphere(Si)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Vs.x=r.normal.x>0?e.max.x:e.min.x,Vs.y=r.normal.y>0?e.max.y:e.min.y,Vs.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Vs)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};br=class i extends ft{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(n),c=Math.floor(r),l=o+1,h=c+1,d=e/o,u=t/c,p=[],g=[],_=[],m=[];for(let f=0;f<h;f++){let v=f*u-a;for(let M=0;M<l;M++){let x=M*d-s;g.push(x,-v,0),_.push(0,0,1),m.push(M/o),m.push(1-f/c)}}for(let f=0;f<c;f++)for(let v=0;v<o;v++){let M=v+l*f,x=v+l*(f+1),D=v+1+l*(f+1),R=v+1+l*f;p.push(M,x,R),p.push(x,D,R)}this.setIndex(p),this.setAttribute("position",new Qe(g,3)),this.setAttribute("normal",new Qe(_,3)),this.setAttribute("uv",new Qe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Up=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Fp=`#ifdef USE_ALPHAHASH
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
#endif`,Op=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Bp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Hp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Vp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Gp=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Wp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Xp=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,zp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Yp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,$p=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Jp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,kp=`#ifdef USE_IRIDESCENCE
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
#endif`,Zp=`#ifdef USE_BUMPMAP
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
#endif`,Kp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Qp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,qp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,jp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ef=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,tf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,nf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,rf=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,sf=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,af=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,of=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,cf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,lf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,hf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,df=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,uf="gl_FragColor = linearToOutputTexel( gl_FragColor );",pf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ff=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,mf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,gf=`#ifdef USE_ENVMAP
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
#endif`,_f=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,xf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,bf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Af=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Mf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,yf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Sf=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,vf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ef=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Tf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Rf=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif`,wf=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Cf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,If=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Pf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Lf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Df=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,Nf=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Uf=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Ff=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Of=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Bf=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Hf=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vf=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gf=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Wf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Xf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,zf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Yf=`#if defined( USE_POINTS_UV )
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
#endif`,$f=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Jf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,kf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Zf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Kf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qf=`#ifdef USE_MORPHTARGETS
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
#endif`,qf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,e1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,t1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,n1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,i1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,r1=`#ifdef USE_NORMALMAP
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
#endif`,s1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,a1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,o1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,c1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,l1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,h1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,d1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,u1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,p1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,f1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,m1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,g1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,_1=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,x1=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,b1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,A1=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,M1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,y1=`#ifdef USE_SKINNING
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
#endif`,S1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,v1=`#ifdef USE_SKINNING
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
#endif`,E1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,T1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,R1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,w1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,C1=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,I1=`#ifdef USE_TRANSMISSION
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
#endif`,P1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,L1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,D1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,N1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,U1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,F1=`uniform sampler2D t2D;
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
}`,O1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,B1=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,H1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,V1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,G1=`#include <common>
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
}`,W1=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,X1=`#define DISTANCE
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
}`,z1=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Y1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,$1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,J1=`uniform float scale;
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
}`,k1=`uniform vec3 diffuse;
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
}`,Z1=`#include <common>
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
}`,K1=`uniform vec3 diffuse;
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
}`,Q1=`#define LAMBERT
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
}`,q1=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,j1=`#define MATCAP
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
}`,e2=`#define MATCAP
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
}`,t2=`#define NORMAL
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
}`,n2=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,i2=`#define PHONG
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
}`,r2=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,s2=`#define STANDARD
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
}`,a2=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,o2=`#define TOON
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
}`,c2=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,l2=`uniform float size;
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
}`,h2=`uniform vec3 diffuse;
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
}`,d2=`#include <common>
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
}`,u2=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,p2=`uniform float rotation;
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
}`,f2=`uniform vec3 diffuse;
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
}`,Ye={alphahash_fragment:Up,alphahash_pars_fragment:Fp,alphamap_fragment:Op,alphamap_pars_fragment:Bp,alphatest_fragment:Hp,alphatest_pars_fragment:Vp,aomap_fragment:Gp,aomap_pars_fragment:Wp,batching_pars_vertex:Xp,batching_vertex:zp,begin_vertex:Yp,beginnormal_vertex:$p,bsdfs:Jp,iridescence_fragment:kp,bumpmap_pars_fragment:Zp,clipping_planes_fragment:Kp,clipping_planes_pars_fragment:Qp,clipping_planes_pars_vertex:qp,clipping_planes_vertex:jp,color_fragment:ef,color_pars_fragment:tf,color_pars_vertex:nf,color_vertex:rf,common:sf,cube_uv_reflection_fragment:af,defaultnormal_vertex:of,displacementmap_pars_vertex:cf,displacementmap_vertex:lf,emissivemap_fragment:hf,emissivemap_pars_fragment:df,colorspace_fragment:uf,colorspace_pars_fragment:pf,envmap_fragment:ff,envmap_common_pars_fragment:mf,envmap_pars_fragment:gf,envmap_pars_vertex:_f,envmap_physical_pars_fragment:wf,envmap_vertex:xf,fog_vertex:bf,fog_pars_vertex:Af,fog_fragment:Mf,fog_pars_fragment:yf,gradientmap_pars_fragment:Sf,lightmap_pars_fragment:vf,lights_lambert_fragment:Ef,lights_lambert_pars_fragment:Tf,lights_pars_begin:Rf,lights_toon_fragment:Cf,lights_toon_pars_fragment:If,lights_phong_fragment:Pf,lights_phong_pars_fragment:Lf,lights_physical_fragment:Df,lights_physical_pars_fragment:Nf,lights_fragment_begin:Uf,lights_fragment_maps:Ff,lights_fragment_end:Of,logdepthbuf_fragment:Bf,logdepthbuf_pars_fragment:Hf,logdepthbuf_pars_vertex:Vf,logdepthbuf_vertex:Gf,map_fragment:Wf,map_pars_fragment:Xf,map_particle_fragment:zf,map_particle_pars_fragment:Yf,metalnessmap_fragment:$f,metalnessmap_pars_fragment:Jf,morphinstance_vertex:kf,morphcolor_vertex:Zf,morphnormal_vertex:Kf,morphtarget_pars_vertex:Qf,morphtarget_vertex:qf,normal_fragment_begin:jf,normal_fragment_maps:e1,normal_pars_fragment:t1,normal_pars_vertex:n1,normal_vertex:i1,normalmap_pars_fragment:r1,clearcoat_normal_fragment_begin:s1,clearcoat_normal_fragment_maps:a1,clearcoat_pars_fragment:o1,iridescence_pars_fragment:c1,opaque_fragment:l1,packing:h1,premultiplied_alpha_fragment:d1,project_vertex:u1,dithering_fragment:p1,dithering_pars_fragment:f1,roughnessmap_fragment:m1,roughnessmap_pars_fragment:g1,shadowmap_pars_fragment:_1,shadowmap_pars_vertex:x1,shadowmap_vertex:b1,shadowmask_pars_fragment:A1,skinbase_vertex:M1,skinning_pars_vertex:y1,skinning_vertex:S1,skinnormal_vertex:v1,specularmap_fragment:E1,specularmap_pars_fragment:T1,tonemapping_fragment:R1,tonemapping_pars_fragment:w1,transmission_fragment:C1,transmission_pars_fragment:I1,uv_pars_fragment:P1,uv_pars_vertex:L1,uv_vertex:D1,worldpos_vertex:N1,background_vert:U1,background_frag:F1,backgroundCube_vert:O1,backgroundCube_frag:B1,cube_vert:H1,cube_frag:V1,depth_vert:G1,depth_frag:W1,distanceRGBA_vert:X1,distanceRGBA_frag:z1,equirect_vert:Y1,equirect_frag:$1,linedashed_vert:J1,linedashed_frag:k1,meshbasic_vert:Z1,meshbasic_frag:K1,meshlambert_vert:Q1,meshlambert_frag:q1,meshmatcap_vert:j1,meshmatcap_frag:e2,meshnormal_vert:t2,meshnormal_frag:n2,meshphong_vert:i2,meshphong_frag:r2,meshphysical_vert:s2,meshphysical_frag:a2,meshtoon_vert:o2,meshtoon_frag:c2,points_vert:l2,points_frag:h2,shadow_vert:d2,shadow_frag:u2,sprite_vert:p2,sprite_frag:f2},ue={common:{diffuse:{value:new Fe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ze}},envmap:{envMap:{value:null},envMapRotation:{value:new ze},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ze},normalScale:{value:new le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Fe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Fe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0},uvTransform:{value:new ze}},sprite:{diffuse:{value:new Fe(16777215)},opacity:{value:1},center:{value:new le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}}},xn={basic:{uniforms:Ft([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.fog]),vertexShader:Ye.meshbasic_vert,fragmentShader:Ye.meshbasic_frag},lambert:{uniforms:Ft([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new Fe(0)}}]),vertexShader:Ye.meshlambert_vert,fragmentShader:Ye.meshlambert_frag},phong:{uniforms:Ft([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new Fe(0)},specular:{value:new Fe(1118481)},shininess:{value:30}}]),vertexShader:Ye.meshphong_vert,fragmentShader:Ye.meshphong_frag},standard:{uniforms:Ft([ue.common,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.roughnessmap,ue.metalnessmap,ue.fog,ue.lights,{emissive:{value:new Fe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag},toon:{uniforms:Ft([ue.common,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.gradientmap,ue.fog,ue.lights,{emissive:{value:new Fe(0)}}]),vertexShader:Ye.meshtoon_vert,fragmentShader:Ye.meshtoon_frag},matcap:{uniforms:Ft([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,{matcap:{value:null}}]),vertexShader:Ye.meshmatcap_vert,fragmentShader:Ye.meshmatcap_frag},points:{uniforms:Ft([ue.points,ue.fog]),vertexShader:Ye.points_vert,fragmentShader:Ye.points_frag},dashed:{uniforms:Ft([ue.common,ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ye.linedashed_vert,fragmentShader:Ye.linedashed_frag},depth:{uniforms:Ft([ue.common,ue.displacementmap]),vertexShader:Ye.depth_vert,fragmentShader:Ye.depth_frag},normal:{uniforms:Ft([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,{opacity:{value:1}}]),vertexShader:Ye.meshnormal_vert,fragmentShader:Ye.meshnormal_frag},sprite:{uniforms:Ft([ue.sprite,ue.fog]),vertexShader:Ye.sprite_vert,fragmentShader:Ye.sprite_frag},background:{uniforms:{uvTransform:{value:new ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ye.background_vert,fragmentShader:Ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ze}},vertexShader:Ye.backgroundCube_vert,fragmentShader:Ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ye.cube_vert,fragmentShader:Ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ye.equirect_vert,fragmentShader:Ye.equirect_frag},distanceRGBA:{uniforms:Ft([ue.common,ue.displacementmap,{referencePosition:{value:new T},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ye.distanceRGBA_vert,fragmentShader:Ye.distanceRGBA_frag},shadow:{uniforms:Ft([ue.lights,ue.fog,{color:{value:new Fe(0)},opacity:{value:1}}]),vertexShader:Ye.shadow_vert,fragmentShader:Ye.shadow_frag}};xn.physical={uniforms:Ft([xn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ze},clearcoatNormalScale:{value:new le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ze},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ze},sheen:{value:0},sheenColor:{value:new Fe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ze},transmissionSamplerSize:{value:new le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ze},attenuationDistance:{value:0},attenuationColor:{value:new Fe(0)},specularColor:{value:new Fe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ze},anisotropyVector:{value:new le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ze}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag};Gs={r:0,b:0,g:0},vi=new An,m2=new Ve;Ar=class extends ma{constructor(e=-1,t=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,a=n+e,o=r+t,c=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,a=s+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},nr=4,Jh=[.125,.215,.35,.446,.526,.582],wi=20,Io=new Ar,kh=new Fe,Po=null,Lo=0,Do=0,No=!1,Ti=(1+Math.sqrt(5))/2,ji=1/Ti,Zh=[new T(-Ti,ji,0),new T(Ti,ji,0),new T(-ji,0,Ti),new T(ji,0,Ti),new T(0,Ti,-ji),new T(0,Ti,ji),new T(-1,1,-1),new T(1,1,-1),new T(-1,1,1),new T(1,1,1)],Mr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100){Po=this._renderer.getRenderTarget(),Lo=this._renderer.getActiveCubeFace(),Do=this._renderer.getActiveMipmapLevel(),No=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=qh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Qh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Po,Lo,Do),this._renderer.xr.enabled=No,e.scissorTest=!1,Ws(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===hr||e.mapping===dr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Po=this._renderer.getRenderTarget(),Lo=this._renderer.getActiveCubeFace(),Do=this._renderer.getActiveMipmapLevel(),No=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Gt,minFilter:Gt,generateMipmaps:!1,type:ps,format:Qt,colorSpace:Dt,depthBuffer:!1},r=Kh(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Kh(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=y2(s)),this._blurMaterial=S2(s,e,t)}return r}_compileMaterial(e){let t=new Pe(this._lodPlanes[0],e);this._renderer.compile(t,Io)}_sceneToCubeUV(e,t,n,r){let o=new xt(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,u=h.toneMapping;h.getClearColor(kh),h.toneMapping=oi,h.autoClear=!1;let p=new mt({name:"PMREM.Background",side:Et,depthWrite:!1,depthTest:!1}),g=new Pe(new Ot,p),_=!1,m=e.background;m?m.isColor&&(p.color.copy(m),e.background=null,_=!0):(p.color.copy(kh),_=!0);for(let f=0;f<6;f++){let v=f%3;v===0?(o.up.set(0,c[f],0),o.lookAt(l[f],0,0)):v===1?(o.up.set(0,0,c[f]),o.lookAt(0,l[f],0)):(o.up.set(0,c[f],0),o.lookAt(0,0,l[f]));let M=this._cubeSize;Ws(r,v*M,f>2?M:0,M,M),h.setRenderTarget(r),_&&h.render(g,o),h.render(e,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=u,h.autoClear=d,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===hr||e.mapping===dr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=qh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Qh());let s=r?this._cubemapMaterial:this._equirectMaterial,a=new Pe(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;let c=this._cubeSize;Ws(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(a,Io)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Zh[(r-s-1)%Zh.length];this._blur(e,s-1,s,a,o)}t.autoClear=n}_blur(e,t,n,r,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,"latitudinal",s),this._halfBlur(a,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new Pe(this._lodPlanes[r],l),u=l.uniforms,p=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*wi-1),_=s/g,m=isFinite(s)?1+Math.floor(h*_):wi;m>wi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${wi}`);let f=[],v=0;for(let I=0;I<wi;++I){let P=I/_,y=Math.exp(-P*P/2);f.push(y),I===0?v+=y:I<m&&(v+=2*y)}for(let I=0;I<f.length;I++)f[I]=f[I]/v;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=f,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:M}=this;u.dTheta.value=g,u.mipInt.value=M-n;let x=this._sizeLods[r],D=3*x*(r>M-nr?r-M+nr:0),R=4*(this._cubeSize-x);Ws(t,D,R,3*x,2*x),c.setRenderTarget(t),c.render(d,Io)}};_a=class extends Tt{constructor(e,t,n,r,s,a,o,c,l,h=sr){if(h!==sr&&h!==pr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===sr&&(n=Ii),n===void 0&&h===pr&&(n=ur),super(null,r,s,a,o,c,h,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Lt,this.minFilter=c!==void 0?c:Lt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},sd=new Tt,jh=new _a(1,1),ad=new da,od=new Pc,cd=new ga,e0=[],t0=[],n0=new Float32Array(16),i0=new Float32Array(9),r0=new Float32Array(4);Nc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=K2(t.type)}},Uc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=gm(t.type)}},Fc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,t[o.id],n)}}},Uo=/(\w+)(\])?(\[|\.)?/g;cr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=e.getActiveUniform(t,r),a=e.getUniformLocation(t,s.name);_m(s,a,this)}}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&n.push(a)}return n}};xm=37297,bm=0;o0=new ze;Xs=new T;wm=/^[ \t]*#include +<([\w\d./]+)>/gm;Cm=new Map;Pm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;Hm=0,Bc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Hc(e),t.set(e,n)),n}},Hc=class{constructor(e){this.id=Hm++,this.code=e,this.usedTimes=0}};$m=0;Vc=class extends Wt{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Vu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Gc=class extends Wt{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Km=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Qm=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;jm={[Jo]:ko,[Zo]:qo,[Ko]:jo,[lr]:Qo,[ko]:Jo,[qo]:Zo,[jo]:Ko,[Qo]:lr};Wc=class extends xt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},bt=class extends ut{constructor(){super(),this.isGroup=!0,this.type="Group"}},r3={type:"move"},Jr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new bt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new bt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new T,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new T),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new bt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new T,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new T),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,n),f=this._getHandJoint(l,_);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],u=h.position.distanceTo(d.position),p=.02,g=.005;l.inputState.pinching&&u>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(r3)))}return o!==null&&(o.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new bt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},s3=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,a3=`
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

}`,Xc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let r=new Tt,s=e.properties.get(r);s.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Mn({vertexShader:s3,fragmentShader:a3,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Pe(new br(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},zc=class extends ci{constructor(e,t){super();let n=this,r=null,s=1,a=null,o="local-floor",c=1,l=null,h=null,d=null,u=null,p=null,g=null,_=new Xc,m=t.getContextAttributes(),f=null,v=null,M=[],x=[],D=new le,R=null,I=new xt;I.viewport=new et;let P=new xt;P.viewport=new et;let y=[I,P],A=new Wc,C=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let ie=M[k];return ie===void 0&&(ie=new Jr,M[k]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function(k){let ie=M[k];return ie===void 0&&(ie=new Jr,M[k]=ie),ie.getGripSpace()},this.getHand=function(k){let ie=M[k];return ie===void 0&&(ie=new Jr,M[k]=ie),ie.getHandSpace()};function O(k){let ie=x.indexOf(k.inputSource);if(ie===-1)return;let Me=M[ie];Me!==void 0&&(Me.update(k.inputSource,k.frame,l||a),Me.dispatchEvent({type:k.type,data:k.inputSource}))}function F(){r.removeEventListener("select",O),r.removeEventListener("selectstart",O),r.removeEventListener("selectend",O),r.removeEventListener("squeeze",O),r.removeEventListener("squeezestart",O),r.removeEventListener("squeezeend",O),r.removeEventListener("end",F),r.removeEventListener("inputsourceschange",Y);for(let k=0;k<M.length;k++){let ie=x[k];ie!==null&&(x[k]=null,M[k].disconnect(ie))}C=null,H=null,_.reset(),e.setRenderTarget(f),p=null,u=null,d=null,r=null,v=null,qe.stop(),n.isPresenting=!1,e.setPixelRatio(R),e.setSize(D.width,D.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){s=k,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){o=k,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(k){l=k},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(k){if(r=k,r!==null){if(f=e.getRenderTarget(),r.addEventListener("select",O),r.addEventListener("selectstart",O),r.addEventListener("selectend",O),r.addEventListener("squeeze",O),r.addEventListener("squeezestart",O),r.addEventListener("squeezeend",O),r.addEventListener("end",F),r.addEventListener("inputsourceschange",Y),m.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(D),r.renderState.layers===void 0){let ie={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,ie),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),v=new Gn(p.framebufferWidth,p.framebufferHeight,{format:Qt,type:Vn,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let ie=null,Me=null,re=null;m.depth&&(re=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ie=m.stencil?pr:sr,Me=m.stencil?ur:Ii);let we={colorFormat:t.RGBA8,depthFormat:re,scaleFactor:s};d=new XRWebGLBinding(r,t),u=d.createProjectionLayer(we),r.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),v=new Gn(u.textureWidth,u.textureHeight,{format:Qt,type:Vn,depthTexture:new _a(u.textureWidth,u.textureHeight,Me,void 0,void 0,void 0,void 0,void 0,void 0,ie),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await r.requestReferenceSpace(o),qe.setContext(r),qe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function Y(k){for(let ie=0;ie<k.removed.length;ie++){let Me=k.removed[ie],re=x.indexOf(Me);re>=0&&(x[re]=null,M[re].disconnect(Me))}for(let ie=0;ie<k.added.length;ie++){let Me=k.added[ie],re=x.indexOf(Me);if(re===-1){for(let Oe=0;Oe<M.length;Oe++)if(Oe>=x.length){x.push(Me),re=Oe;break}else if(x[Oe]===null){x[Oe]=Me,re=Oe;break}if(re===-1)break}let we=M[re];we&&we.connect(Me)}}let V=new T,j=new T;function z(k,ie,Me){V.setFromMatrixPosition(ie.matrixWorld),j.setFromMatrixPosition(Me.matrixWorld);let re=V.distanceTo(j),we=ie.projectionMatrix.elements,Oe=Me.projectionMatrix.elements,Ne=we[14]/(we[10]-1),Ze=we[14]/(we[10]+1),Q=(we[9]+1)/we[5],ne=(we[9]-1)/we[5],w=(we[8]-1)/we[0],Se=(Oe[8]+1)/Oe[0],te=Ne*w,ge=Ne*Se,oe=re/(-w+Se),De=oe*-w;if(ie.matrixWorld.decompose(k.position,k.quaternion,k.scale),k.translateX(De),k.translateZ(oe),k.matrixWorld.compose(k.position,k.quaternion,k.scale),k.matrixWorldInverse.copy(k.matrixWorld).invert(),we[10]===-1)k.projectionMatrix.copy(ie.projectionMatrix),k.projectionMatrixInverse.copy(ie.projectionMatrixInverse);else{let _e=Ne+oe,E=Ze+oe,b=te-De,B=ge+(re-De),$=Q*Ze/E*_e,q=ne*Ze/E*_e;k.projectionMatrix.makePerspective(b,B,$,q,_e,E),k.projectionMatrixInverse.copy(k.projectionMatrix).invert()}}function ce(k,ie){ie===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices(ie.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(r===null)return;let ie=k.near,Me=k.far;_.texture!==null&&(_.depthNear>0&&(ie=_.depthNear),_.depthFar>0&&(Me=_.depthFar)),A.near=P.near=I.near=ie,A.far=P.far=I.far=Me,(C!==A.near||H!==A.far)&&(r.updateRenderState({depthNear:A.near,depthFar:A.far}),C=A.near,H=A.far),I.layers.mask=k.layers.mask|2,P.layers.mask=k.layers.mask|4,A.layers.mask=I.layers.mask|P.layers.mask;let re=k.parent,we=A.cameras;ce(A,re);for(let Oe=0;Oe<we.length;Oe++)ce(we[Oe],re);we.length===2?z(A,I,P):A.projectionMatrix.copy(I.projectionMatrix),me(k,A,re)};function me(k,ie,Me){Me===null?k.matrix.copy(ie.matrixWorld):(k.matrix.copy(Me.matrixWorld),k.matrix.invert(),k.matrix.multiply(ie.matrixWorld)),k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy(ie.projectionMatrix),k.projectionMatrixInverse.copy(ie.projectionMatrixInverse),k.isPerspectiveCamera&&(k.fov=gr*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(!(u===null&&p===null))return c},this.setFoveation=function(k){c=k,u!==null&&(u.fixedFoveation=k),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=k)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(A)};let Ae=null;function Be(k,ie){if(h=ie.getViewerPose(l||a),g=ie,h!==null){let Me=h.views;p!==null&&(e.setRenderTargetFramebuffer(v,p.framebuffer),e.setRenderTarget(v));let re=!1;Me.length!==A.cameras.length&&(A.cameras.length=0,re=!0);for(let Oe=0;Oe<Me.length;Oe++){let Ne=Me[Oe],Ze=null;if(p!==null)Ze=p.getViewport(Ne);else{let ne=d.getViewSubImage(u,Ne);Ze=ne.viewport,Oe===0&&(e.setRenderTargetTextures(v,ne.colorTexture,u.ignoreDepthValues?void 0:ne.depthStencilTexture),e.setRenderTarget(v))}let Q=y[Oe];Q===void 0&&(Q=new xt,Q.layers.enable(Oe),Q.viewport=new et,y[Oe]=Q),Q.matrix.fromArray(Ne.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(Ne.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(Ze.x,Ze.y,Ze.width,Ze.height),Oe===0&&(A.matrix.copy(Q.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),re===!0&&A.cameras.push(Q)}let we=r.enabledFeatures;if(we&&we.includes("depth-sensing")){let Oe=d.getDepthInformation(Me[0]);Oe&&Oe.isValid&&Oe.texture&&_.init(e,Oe,r.renderState)}}for(let Me=0;Me<M.length;Me++){let re=x[Me],we=M[Me];re!==null&&we!==void 0&&we.update(re,ie,l||a)}Ae&&Ae(k,ie),ie.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ie}),g=null}let qe=new rd;qe.setAnimationLoop(Be),this.setAnimationLoop=function(k){Ae=k},this.dispose=function(){}}},Ei=new An,o3=new Ve;xa=class{constructor(e={}){let{canvas:t=up(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let g=new Uint32Array(4),_=new Int32Array(4),m=null,f=null,v=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=_t,this.toneMapping=oi,this.toneMappingExposure=1;let x=this,D=!1,R=0,I=0,P=null,y=-1,A=null,C=new et,H=new et,O=null,F=new Fe(0),Y=0,V=t.width,j=t.height,z=1,ce=null,me=null,Ae=new et(0,0,V,j),Be=new et(0,0,V,j),qe=!1,k=new es,ie=!1,Me=!1,re=new Ve,we=new Ve,Oe=new T,Ne=new et,Ze={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Q=!1;function ne(){return P===null?z:1}let w=n;function Se(S,N){return t.getContext(S,N)}try{let S={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${ol}`),t.addEventListener("webglcontextlost",K,!1),t.addEventListener("webglcontextrestored",de,!1),t.addEventListener("webglcontextcreationerror",fe,!1),w===null){let N="webgl2";if(w=Se(N,S),w===null)throw Se(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let te,ge,oe,De,_e,E,b,B,$,q,J,ye,he,pe,$e,ee,be,Le,Ue,Z,ve,Ce,Ge,L;function ae(){te=new E2(w),te.init(),Ce=new i3(w,te),ge=new b2(w,te,e,Ce),oe=new e3(w,te),ge.reverseDepthBuffer&&u&&oe.buffers.depth.setReversed(!0),De=new w2(w),_e=new Gm,E=new n3(w,te,oe,_e,ge,Ce,De),b=new M2(x),B=new v2(x),$=new Np(w),Ge=new _2(w,$),q=new T2(w,$,De,Ge),J=new I2(w,q,$,De),Ue=new C2(w,ge,E),ee=new A2(_e),ye=new Vm(x,b,B,te,ge,Ge,ee),he=new c3(x,_e),pe=new Xm,$e=new Zm(te),Le=new g2(x,b,B,oe,J,p,c),be=new qm(x,J,ge),L=new l3(w,De,ge,oe),Z=new x2(w,te,De),ve=new R2(w,te,De),De.programs=ye.programs,x.capabilities=ge,x.extensions=te,x.properties=_e,x.renderLists=pe,x.shadowMap=be,x.state=oe,x.info=De}ae();let X=new zc(x,w);this.xr=X,this.getContext=function(){return w},this.getContextAttributes=function(){return w.getContextAttributes()},this.forceContextLoss=function(){let S=te.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=te.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(S){S!==void 0&&(z=S,this.setSize(V,j,!1))},this.getSize=function(S){return S.set(V,j)},this.setSize=function(S,N,G=!0){if(X.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=S,j=N,t.width=Math.floor(S*z),t.height=Math.floor(N*z),G===!0&&(t.style.width=S+"px",t.style.height=N+"px"),this.setViewport(0,0,S,N)},this.getDrawingBufferSize=function(S){return S.set(V*z,j*z).floor()},this.setDrawingBufferSize=function(S,N,G){V=S,j=N,z=G,t.width=Math.floor(S*G),t.height=Math.floor(N*G),this.setViewport(0,0,S,N)},this.getCurrentViewport=function(S){return S.copy(C)},this.getViewport=function(S){return S.copy(Ae)},this.setViewport=function(S,N,G,W){S.isVector4?Ae.set(S.x,S.y,S.z,S.w):Ae.set(S,N,G,W),oe.viewport(C.copy(Ae).multiplyScalar(z).round())},this.getScissor=function(S){return S.copy(Be)},this.setScissor=function(S,N,G,W){S.isVector4?Be.set(S.x,S.y,S.z,S.w):Be.set(S,N,G,W),oe.scissor(H.copy(Be).multiplyScalar(z).round())},this.getScissorTest=function(){return qe},this.setScissorTest=function(S){oe.setScissorTest(qe=S)},this.setOpaqueSort=function(S){ce=S},this.setTransparentSort=function(S){me=S},this.getClearColor=function(S){return S.copy(Le.getClearColor())},this.setClearColor=function(){Le.setClearColor.apply(Le,arguments)},this.getClearAlpha=function(){return Le.getClearAlpha()},this.setClearAlpha=function(){Le.setClearAlpha.apply(Le,arguments)},this.clear=function(S=!0,N=!0,G=!0){let W=0;if(S){let U=!1;if(P!==null){let se=P.texture.format;U=se===_l||se===gl||se===ml}if(U){let se=P.texture.type,xe=se===Vn||se===Ii||se===qr||se===ur||se===ul||se===pl,Ee=Le.getClearColor(),Te=Le.getClearAlpha(),He=Ee.r,Xe=Ee.g,Re=Ee.b;xe?(g[0]=He,g[1]=Xe,g[2]=Re,g[3]=Te,w.clearBufferuiv(w.COLOR,0,g)):(_[0]=He,_[1]=Xe,_[2]=Re,_[3]=Te,w.clearBufferiv(w.COLOR,0,_))}else W|=w.COLOR_BUFFER_BIT}N&&(W|=w.DEPTH_BUFFER_BIT),G&&(W|=w.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),w.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",K,!1),t.removeEventListener("webglcontextrestored",de,!1),t.removeEventListener("webglcontextcreationerror",fe,!1),pe.dispose(),$e.dispose(),_e.dispose(),b.dispose(),B.dispose(),J.dispose(),Ge.dispose(),L.dispose(),ye.dispose(),X.dispose(),X.removeEventListener("sessionstart",oh),X.removeEventListener("sessionend",ch),bi.stop()};function K(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),D=!0}function de(){console.log("THREE.WebGLRenderer: Context Restored."),D=!1;let S=De.autoReset,N=be.enabled,G=be.autoUpdate,W=be.needsUpdate,U=be.type;ae(),De.autoReset=S,be.enabled=N,be.autoUpdate=G,be.needsUpdate=W,be.type=U}function fe(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function We(S){let N=S.target;N.removeEventListener("dispose",We),pt(N)}function pt(S){wt(S),_e.remove(S)}function wt(S){let N=_e.get(S).programs;N!==void 0&&(N.forEach(function(G){ye.releaseProgram(G)}),S.isShaderMaterial&&ye.releaseShaderCache(S))}this.renderBufferDirect=function(S,N,G,W,U,se){N===null&&(N=Ze);let xe=U.isMesh&&U.matrixWorld.determinant()<0,Ee=su(S,N,G,W,U);oe.setMaterial(W,xe);let Te=G.index,He=1;if(W.wireframe===!0){if(Te=q.getWireframeAttribute(G),Te===void 0)return;He=2}let Xe=G.drawRange,Re=G.attributes.position,je=Xe.start*He,ot=(Xe.start+Xe.count)*He;se!==null&&(je=Math.max(je,se.start*He),ot=Math.min(ot,(se.start+se.count)*He)),Te!==null?(je=Math.max(je,0),ot=Math.min(ot,Te.count)):Re!=null&&(je=Math.max(je,0),ot=Math.min(ot,Re.count));let lt=ot-je;if(lt<0||lt===1/0)return;Ge.setup(U,W,Ee,G,Te);let Vt,tt=Z;if(Te!==null&&(Vt=$.get(Te),tt=ve,tt.setIndex(Vt)),U.isMesh)W.wireframe===!0?(oe.setLineWidth(W.wireframeLinewidth*ne()),tt.setMode(w.LINES)):tt.setMode(w.TRIANGLES);else if(U.isLine){let Ie=W.linewidth;Ie===void 0&&(Ie=1),oe.setLineWidth(Ie*ne()),U.isLineSegments?tt.setMode(w.LINES):U.isLineLoop?tt.setMode(w.LINE_LOOP):tt.setMode(w.LINE_STRIP)}else U.isPoints?tt.setMode(w.POINTS):U.isSprite&&tt.setMode(w.TRIANGLES);if(U.isBatchedMesh)if(U._multiDrawInstances!==null)tt.renderMultiDrawInstances(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount,U._multiDrawInstances);else if(te.get("WEBGL_multi_draw"))tt.renderMultiDraw(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount);else{let Ie=U._multiDrawStarts,wn=U._multiDrawCounts,nt=U._multiDrawCount,hn=Te?$.get(Te).bytesPerElement:1,Hi=_e.get(W).currentProgram.getUniforms();for(let Xt=0;Xt<nt;Xt++)Hi.setValue(w,"_gl_DrawID",Xt),tt.render(Ie[Xt]/hn,wn[Xt])}else if(U.isInstancedMesh)tt.renderInstances(je,lt,U.count);else if(G.isInstancedBufferGeometry){let Ie=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,wn=Math.min(G.instanceCount,Ie);tt.renderInstances(je,lt,wn)}else tt.render(je,lt)};function it(S,N,G){S.transparent===!0&&S.side===Kt&&S.forceSinglePass===!1?(S.side=Et,S.needsUpdate=!0,Ss(S,N,G),S.side=jt,S.needsUpdate=!0,Ss(S,N,G),S.side=Kt):Ss(S,N,G)}this.compile=function(S,N,G=null){G===null&&(G=S),f=$e.get(G),f.init(N),M.push(f),G.traverseVisible(function(U){U.isLight&&U.layers.test(N.layers)&&(f.pushLight(U),U.castShadow&&f.pushShadow(U))}),S!==G&&S.traverseVisible(function(U){U.isLight&&U.layers.test(N.layers)&&(f.pushLight(U),U.castShadow&&f.pushShadow(U))}),f.setupLights();let W=new Set;return S.traverse(function(U){if(!(U.isMesh||U.isPoints||U.isLine||U.isSprite))return;let se=U.material;if(se)if(Array.isArray(se))for(let xe=0;xe<se.length;xe++){let Ee=se[xe];it(Ee,G,U),W.add(Ee)}else it(se,G,U),W.add(se)}),M.pop(),f=null,W},this.compileAsync=function(S,N,G=null){let W=this.compile(S,N,G);return new Promise(U=>{function se(){if(W.forEach(function(xe){_e.get(xe).currentProgram.isReady()&&W.delete(xe)}),W.size===0){U(S);return}setTimeout(se,10)}te.get("KHR_parallel_shader_compile")!==null?se():setTimeout(se,10)})};let ln=null;function Rn(S){ln&&ln(S)}function oh(){bi.stop()}function ch(){bi.start()}let bi=new rd;bi.setAnimationLoop(Rn),typeof self<"u"&&bi.setContext(self),this.setAnimationLoop=function(S){ln=S,X.setAnimationLoop(S),S===null?bi.stop():bi.start()},X.addEventListener("sessionstart",oh),X.addEventListener("sessionend",ch),this.render=function(S,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),X.enabled===!0&&X.isPresenting===!0&&(X.cameraAutoUpdate===!0&&X.updateCamera(N),N=X.getCamera()),S.isScene===!0&&S.onBeforeRender(x,S,N,P),f=$e.get(S,M.length),f.init(N),M.push(f),we.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),k.setFromProjectionMatrix(we),Me=this.localClippingEnabled,ie=ee.init(this.clippingPlanes,Me),m=pe.get(S,v.length),m.init(),v.push(m),X.enabled===!0&&X.isPresenting===!0){let se=x.xr.getDepthSensingMesh();se!==null&&ao(se,N,-1/0,x.sortObjects)}ao(S,N,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(ce,me),Q=X.enabled===!1||X.isPresenting===!1||X.hasDepthSensing()===!1,Q&&Le.addToRenderList(m,S),this.info.render.frame++,ie===!0&&ee.beginShadows();let G=f.state.shadowsArray;be.render(G,S,N),ie===!0&&ee.endShadows(),this.info.autoReset===!0&&this.info.reset();let W=m.opaque,U=m.transmissive;if(f.setupLights(),N.isArrayCamera){let se=N.cameras;if(U.length>0)for(let xe=0,Ee=se.length;xe<Ee;xe++){let Te=se[xe];hh(W,U,S,Te)}Q&&Le.render(S);for(let xe=0,Ee=se.length;xe<Ee;xe++){let Te=se[xe];lh(m,S,Te,Te.viewport)}}else U.length>0&&hh(W,U,S,N),Q&&Le.render(S),lh(m,S,N);P!==null&&(E.updateMultisampleRenderTarget(P),E.updateRenderTargetMipmap(P)),S.isScene===!0&&S.onAfterRender(x,S,N),Ge.resetDefaultState(),y=-1,A=null,M.pop(),M.length>0?(f=M[M.length-1],ie===!0&&ee.setGlobalState(x.clippingPlanes,f.state.camera)):f=null,v.pop(),v.length>0?m=v[v.length-1]:m=null};function ao(S,N,G,W){if(S.visible===!1)return;if(S.layers.test(N.layers)){if(S.isGroup)G=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(N);else if(S.isLight)f.pushLight(S),S.castShadow&&f.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||k.intersectsSprite(S)){W&&Ne.setFromMatrixPosition(S.matrixWorld).applyMatrix4(we);let xe=J.update(S),Ee=S.material;Ee.visible&&m.push(S,xe,Ee,G,Ne.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||k.intersectsObject(S))){let xe=J.update(S),Ee=S.material;if(W&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Ne.copy(S.boundingSphere.center)):(xe.boundingSphere===null&&xe.computeBoundingSphere(),Ne.copy(xe.boundingSphere.center)),Ne.applyMatrix4(S.matrixWorld).applyMatrix4(we)),Array.isArray(Ee)){let Te=xe.groups;for(let He=0,Xe=Te.length;He<Xe;He++){let Re=Te[He],je=Ee[Re.materialIndex];je&&je.visible&&m.push(S,xe,je,G,Ne.z,Re)}}else Ee.visible&&m.push(S,xe,Ee,G,Ne.z,null)}}let se=S.children;for(let xe=0,Ee=se.length;xe<Ee;xe++)ao(se[xe],N,G,W)}function lh(S,N,G,W){let U=S.opaque,se=S.transmissive,xe=S.transparent;f.setupLightsView(G),ie===!0&&ee.setGlobalState(x.clippingPlanes,G),W&&oe.viewport(C.copy(W)),U.length>0&&ys(U,N,G),se.length>0&&ys(se,N,G),xe.length>0&&ys(xe,N,G),oe.buffers.depth.setTest(!0),oe.buffers.depth.setMask(!0),oe.buffers.color.setMask(!0),oe.setPolygonOffset(!1)}function hh(S,N,G,W){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[W.id]===void 0&&(f.state.transmissionRenderTarget[W.id]=new Gn(1,1,{generateMipmaps:!0,type:te.has("EXT_color_buffer_half_float")||te.has("EXT_color_buffer_float")?ps:Vn,minFilter:bn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ke.workingColorSpace}));let se=f.state.transmissionRenderTarget[W.id],xe=W.viewport||C;se.setSize(xe.z,xe.w);let Ee=x.getRenderTarget();x.setRenderTarget(se),x.getClearColor(F),Y=x.getClearAlpha(),Y<1&&x.setClearColor(16777215,.5),x.clear(),Q&&Le.render(G);let Te=x.toneMapping;x.toneMapping=oi;let He=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),f.setupLightsView(W),ie===!0&&ee.setGlobalState(x.clippingPlanes,W),ys(S,G,W),E.updateMultisampleRenderTarget(se),E.updateRenderTargetMipmap(se),te.has("WEBGL_multisampled_render_to_texture")===!1){let Xe=!1;for(let Re=0,je=N.length;Re<je;Re++){let ot=N[Re],lt=ot.object,Vt=ot.geometry,tt=ot.material,Ie=ot.group;if(tt.side===Kt&&lt.layers.test(W.layers)){let wn=tt.side;tt.side=Et,tt.needsUpdate=!0,dh(lt,G,W,Vt,tt,Ie),tt.side=wn,tt.needsUpdate=!0,Xe=!0}}Xe===!0&&(E.updateMultisampleRenderTarget(se),E.updateRenderTargetMipmap(se))}x.setRenderTarget(Ee),x.setClearColor(F,Y),He!==void 0&&(W.viewport=He),x.toneMapping=Te}function ys(S,N,G){let W=N.isScene===!0?N.overrideMaterial:null;for(let U=0,se=S.length;U<se;U++){let xe=S[U],Ee=xe.object,Te=xe.geometry,He=W===null?xe.material:W,Xe=xe.group;Ee.layers.test(G.layers)&&dh(Ee,N,G,Te,He,Xe)}}function dh(S,N,G,W,U,se){S.onBeforeRender(x,N,G,W,U,se),S.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),U.onBeforeRender(x,N,G,W,S,se),U.transparent===!0&&U.side===Kt&&U.forceSinglePass===!1?(U.side=Et,U.needsUpdate=!0,x.renderBufferDirect(G,N,W,U,S,se),U.side=jt,U.needsUpdate=!0,x.renderBufferDirect(G,N,W,U,S,se),U.side=Kt):x.renderBufferDirect(G,N,W,U,S,se),S.onAfterRender(x,N,G,W,U,se)}function Ss(S,N,G){N.isScene!==!0&&(N=Ze);let W=_e.get(S),U=f.state.lights,se=f.state.shadowsArray,xe=U.state.version,Ee=ye.getParameters(S,U.state,se,N,G),Te=ye.getProgramCacheKey(Ee),He=W.programs;W.environment=S.isMeshStandardMaterial?N.environment:null,W.fog=N.fog,W.envMap=(S.isMeshStandardMaterial?B:b).get(S.envMap||W.environment),W.envMapRotation=W.environment!==null&&S.envMap===null?N.environmentRotation:S.envMapRotation,He===void 0&&(S.addEventListener("dispose",We),He=new Map,W.programs=He);let Xe=He.get(Te);if(Xe!==void 0){if(W.currentProgram===Xe&&W.lightsStateVersion===xe)return ph(S,Ee),Xe}else Ee.uniforms=ye.getUniforms(S),S.onBeforeCompile(Ee,x),Xe=ye.acquireProgram(Ee,Te),He.set(Te,Xe),W.uniforms=Ee.uniforms;let Re=W.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Re.clippingPlanes=ee.uniform),ph(S,Ee),W.needsLights=ou(S),W.lightsStateVersion=xe,W.needsLights&&(Re.ambientLightColor.value=U.state.ambient,Re.lightProbe.value=U.state.probe,Re.directionalLights.value=U.state.directional,Re.directionalLightShadows.value=U.state.directionalShadow,Re.spotLights.value=U.state.spot,Re.spotLightShadows.value=U.state.spotShadow,Re.rectAreaLights.value=U.state.rectArea,Re.ltc_1.value=U.state.rectAreaLTC1,Re.ltc_2.value=U.state.rectAreaLTC2,Re.pointLights.value=U.state.point,Re.pointLightShadows.value=U.state.pointShadow,Re.hemisphereLights.value=U.state.hemi,Re.directionalShadowMap.value=U.state.directionalShadowMap,Re.directionalShadowMatrix.value=U.state.directionalShadowMatrix,Re.spotShadowMap.value=U.state.spotShadowMap,Re.spotLightMatrix.value=U.state.spotLightMatrix,Re.spotLightMap.value=U.state.spotLightMap,Re.pointShadowMap.value=U.state.pointShadowMap,Re.pointShadowMatrix.value=U.state.pointShadowMatrix),W.currentProgram=Xe,W.uniformsList=null,Xe}function uh(S){if(S.uniformsList===null){let N=S.currentProgram.getUniforms();S.uniformsList=cr.seqWithValue(N.seq,S.uniforms)}return S.uniformsList}function ph(S,N){let G=_e.get(S);G.outputColorSpace=N.outputColorSpace,G.batching=N.batching,G.batchingColor=N.batchingColor,G.instancing=N.instancing,G.instancingColor=N.instancingColor,G.instancingMorph=N.instancingMorph,G.skinning=N.skinning,G.morphTargets=N.morphTargets,G.morphNormals=N.morphNormals,G.morphColors=N.morphColors,G.morphTargetsCount=N.morphTargetsCount,G.numClippingPlanes=N.numClippingPlanes,G.numIntersection=N.numClipIntersection,G.vertexAlphas=N.vertexAlphas,G.vertexTangents=N.vertexTangents,G.toneMapping=N.toneMapping}function su(S,N,G,W,U){N.isScene!==!0&&(N=Ze),E.resetTextureUnits();let se=N.fog,xe=W.isMeshStandardMaterial?N.environment:null,Ee=P===null?x.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Dt,Te=(W.isMeshStandardMaterial?B:b).get(W.envMap||xe),He=W.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,Xe=!!G.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Re=!!G.morphAttributes.position,je=!!G.morphAttributes.normal,ot=!!G.morphAttributes.color,lt=oi;W.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(lt=x.toneMapping);let Vt=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,tt=Vt!==void 0?Vt.length:0,Ie=_e.get(W),wn=f.state.lights;if(ie===!0&&(Me===!0||S!==A)){let kt=S===A&&W.id===y;ee.setState(W,S,kt)}let nt=!1;W.version===Ie.__version?(Ie.needsLights&&Ie.lightsStateVersion!==wn.state.version||Ie.outputColorSpace!==Ee||U.isBatchedMesh&&Ie.batching===!1||!U.isBatchedMesh&&Ie.batching===!0||U.isBatchedMesh&&Ie.batchingColor===!0&&U.colorTexture===null||U.isBatchedMesh&&Ie.batchingColor===!1&&U.colorTexture!==null||U.isInstancedMesh&&Ie.instancing===!1||!U.isInstancedMesh&&Ie.instancing===!0||U.isSkinnedMesh&&Ie.skinning===!1||!U.isSkinnedMesh&&Ie.skinning===!0||U.isInstancedMesh&&Ie.instancingColor===!0&&U.instanceColor===null||U.isInstancedMesh&&Ie.instancingColor===!1&&U.instanceColor!==null||U.isInstancedMesh&&Ie.instancingMorph===!0&&U.morphTexture===null||U.isInstancedMesh&&Ie.instancingMorph===!1&&U.morphTexture!==null||Ie.envMap!==Te||W.fog===!0&&Ie.fog!==se||Ie.numClippingPlanes!==void 0&&(Ie.numClippingPlanes!==ee.numPlanes||Ie.numIntersection!==ee.numIntersection)||Ie.vertexAlphas!==He||Ie.vertexTangents!==Xe||Ie.morphTargets!==Re||Ie.morphNormals!==je||Ie.morphColors!==ot||Ie.toneMapping!==lt||Ie.morphTargetsCount!==tt)&&(nt=!0):(nt=!0,Ie.__version=W.version);let hn=Ie.currentProgram;nt===!0&&(hn=Ss(W,N,U));let Hi=!1,Xt=!1,Lr=!1,ht=hn.getUniforms(),_n=Ie.uniforms;if(oe.useProgram(hn.program)&&(Hi=!0,Xt=!0,Lr=!0),W.id!==y&&(y=W.id,Xt=!0),Hi||A!==S){oe.buffers.depth.getReversed()?(re.copy(S.projectionMatrix),fp(re),mp(re),ht.setValue(w,"projectionMatrix",re)):ht.setValue(w,"projectionMatrix",S.projectionMatrix),ht.setValue(w,"viewMatrix",S.matrixWorldInverse);let Zn=ht.map.cameraPosition;Zn!==void 0&&Zn.setValue(w,Oe.setFromMatrixPosition(S.matrixWorld)),ge.logarithmicDepthBuffer&&ht.setValue(w,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&ht.setValue(w,"isOrthographic",S.isOrthographicCamera===!0),A!==S&&(A=S,Xt=!0,Lr=!0)}if(U.isSkinnedMesh){ht.setOptional(w,U,"bindMatrix"),ht.setOptional(w,U,"bindMatrixInverse");let kt=U.skeleton;kt&&(kt.boneTexture===null&&kt.computeBoneTexture(),ht.setValue(w,"boneTexture",kt.boneTexture,E))}U.isBatchedMesh&&(ht.setOptional(w,U,"batchingTexture"),ht.setValue(w,"batchingTexture",U._matricesTexture,E),ht.setOptional(w,U,"batchingIdTexture"),ht.setValue(w,"batchingIdTexture",U._indirectTexture,E),ht.setOptional(w,U,"batchingColorTexture"),U._colorsTexture!==null&&ht.setValue(w,"batchingColorTexture",U._colorsTexture,E));let Dr=G.morphAttributes;if((Dr.position!==void 0||Dr.normal!==void 0||Dr.color!==void 0)&&Ue.update(U,G,hn),(Xt||Ie.receiveShadow!==U.receiveShadow)&&(Ie.receiveShadow=U.receiveShadow,ht.setValue(w,"receiveShadow",U.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(_n.envMap.value=Te,_n.flipEnvMap.value=Te.isCubeTexture&&Te.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&N.environment!==null&&(_n.envMapIntensity.value=N.environmentIntensity),Xt&&(ht.setValue(w,"toneMappingExposure",x.toneMappingExposure),Ie.needsLights&&au(_n,Lr),se&&W.fog===!0&&he.refreshFogUniforms(_n,se),he.refreshMaterialUniforms(_n,W,z,j,f.state.transmissionRenderTarget[S.id]),cr.upload(w,uh(Ie),_n,E)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(cr.upload(w,uh(Ie),_n,E),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&ht.setValue(w,"center",U.center),ht.setValue(w,"modelViewMatrix",U.modelViewMatrix),ht.setValue(w,"normalMatrix",U.normalMatrix),ht.setValue(w,"modelMatrix",U.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){let kt=W.uniformsGroups;for(let Zn=0,Kn=kt.length;Zn<Kn;Zn++){let fh=kt[Zn];L.update(fh,hn),L.bind(fh,hn)}}return hn}function au(S,N){S.ambientLightColor.needsUpdate=N,S.lightProbe.needsUpdate=N,S.directionalLights.needsUpdate=N,S.directionalLightShadows.needsUpdate=N,S.pointLights.needsUpdate=N,S.pointLightShadows.needsUpdate=N,S.spotLights.needsUpdate=N,S.spotLightShadows.needsUpdate=N,S.rectAreaLights.needsUpdate=N,S.hemisphereLights.needsUpdate=N}function ou(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(S,N,G){_e.get(S.texture).__webglTexture=N,_e.get(S.depthTexture).__webglTexture=G;let W=_e.get(S);W.__hasExternalTextures=!0,W.__autoAllocateDepthBuffer=G===void 0,W.__autoAllocateDepthBuffer||te.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),W.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(S,N){let G=_e.get(S);G.__webglFramebuffer=N,G.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(S,N=0,G=0){P=S,R=N,I=G;let W=!0,U=null,se=!1,xe=!1;if(S){let Te=_e.get(S);if(Te.__useDefaultFramebuffer!==void 0)oe.bindFramebuffer(w.FRAMEBUFFER,null),W=!1;else if(Te.__webglFramebuffer===void 0)E.setupRenderTarget(S);else if(Te.__hasExternalTextures)E.rebindTextures(S,_e.get(S.texture).__webglTexture,_e.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let Re=S.depthTexture;if(Te.__boundDepthTexture!==Re){if(Re!==null&&_e.has(Re)&&(S.width!==Re.image.width||S.height!==Re.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");E.setupDepthRenderbuffer(S)}}let He=S.texture;(He.isData3DTexture||He.isDataArrayTexture||He.isCompressedArrayTexture)&&(xe=!0);let Xe=_e.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Xe[N])?U=Xe[N][G]:U=Xe[N],se=!0):S.samples>0&&E.useMultisampledRTT(S)===!1?U=_e.get(S).__webglMultisampledFramebuffer:Array.isArray(Xe)?U=Xe[G]:U=Xe,C.copy(S.viewport),H.copy(S.scissor),O=S.scissorTest}else C.copy(Ae).multiplyScalar(z).floor(),H.copy(Be).multiplyScalar(z).floor(),O=qe;if(oe.bindFramebuffer(w.FRAMEBUFFER,U)&&W&&oe.drawBuffers(S,U),oe.viewport(C),oe.scissor(H),oe.setScissorTest(O),se){let Te=_e.get(S.texture);w.framebufferTexture2D(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_CUBE_MAP_POSITIVE_X+N,Te.__webglTexture,G)}else if(xe){let Te=_e.get(S.texture),He=N||0;w.framebufferTextureLayer(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,Te.__webglTexture,G||0,He)}y=-1},this.readRenderTargetPixels=function(S,N,G,W,U,se,xe){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ee=_e.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&xe!==void 0&&(Ee=Ee[xe]),Ee){oe.bindFramebuffer(w.FRAMEBUFFER,Ee);try{let Te=S.texture,He=Te.format,Xe=Te.type;if(!ge.textureFormatReadable(He)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ge.textureTypeReadable(Xe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=S.width-W&&G>=0&&G<=S.height-U&&w.readPixels(N,G,W,U,Ce.convert(He),Ce.convert(Xe),se)}finally{let Te=P!==null?_e.get(P).__webglFramebuffer:null;oe.bindFramebuffer(w.FRAMEBUFFER,Te)}}},this.readRenderTargetPixelsAsync=async function(S,N,G,W,U,se,xe){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ee=_e.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&xe!==void 0&&(Ee=Ee[xe]),Ee){let Te=S.texture,He=Te.format,Xe=Te.type;if(!ge.textureFormatReadable(He))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ge.textureTypeReadable(Xe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(N>=0&&N<=S.width-W&&G>=0&&G<=S.height-U){oe.bindFramebuffer(w.FRAMEBUFFER,Ee);let Re=w.createBuffer();w.bindBuffer(w.PIXEL_PACK_BUFFER,Re),w.bufferData(w.PIXEL_PACK_BUFFER,se.byteLength,w.STREAM_READ),w.readPixels(N,G,W,U,Ce.convert(He),Ce.convert(Xe),0);let je=P!==null?_e.get(P).__webglFramebuffer:null;oe.bindFramebuffer(w.FRAMEBUFFER,je);let ot=w.fenceSync(w.SYNC_GPU_COMMANDS_COMPLETE,0);return w.flush(),await pp(w,ot,4),w.bindBuffer(w.PIXEL_PACK_BUFFER,Re),w.getBufferSubData(w.PIXEL_PACK_BUFFER,0,se),w.deleteBuffer(Re),w.deleteSync(ot),se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(S,N=null,G=0){S.isTexture!==!0&&(Xr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),N=arguments[0]||null,S=arguments[1]);let W=Math.pow(2,-G),U=Math.floor(S.image.width*W),se=Math.floor(S.image.height*W),xe=N!==null?N.x:0,Ee=N!==null?N.y:0;E.setTexture2D(S,0),w.copyTexSubImage2D(w.TEXTURE_2D,G,0,0,xe,Ee,U,se),oe.unbindTexture()},this.copyTextureToTexture=function(S,N,G=null,W=null,U=0){S.isTexture!==!0&&(Xr("WebGLRenderer: copyTextureToTexture function signature has changed."),W=arguments[0]||null,S=arguments[1],N=arguments[2],U=arguments[3]||0,G=null);let se,xe,Ee,Te,He,Xe,Re,je,ot,lt=S.isCompressedTexture?S.mipmaps[U]:S.image;G!==null?(se=G.max.x-G.min.x,xe=G.max.y-G.min.y,Ee=G.isBox3?G.max.z-G.min.z:1,Te=G.min.x,He=G.min.y,Xe=G.isBox3?G.min.z:0):(se=lt.width,xe=lt.height,Ee=lt.depth||1,Te=0,He=0,Xe=0),W!==null?(Re=W.x,je=W.y,ot=W.z):(Re=0,je=0,ot=0);let Vt=Ce.convert(N.format),tt=Ce.convert(N.type),Ie;N.isData3DTexture?(E.setTexture3D(N,0),Ie=w.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(E.setTexture2DArray(N,0),Ie=w.TEXTURE_2D_ARRAY):(E.setTexture2D(N,0),Ie=w.TEXTURE_2D),w.pixelStorei(w.UNPACK_FLIP_Y_WEBGL,N.flipY),w.pixelStorei(w.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),w.pixelStorei(w.UNPACK_ALIGNMENT,N.unpackAlignment);let wn=w.getParameter(w.UNPACK_ROW_LENGTH),nt=w.getParameter(w.UNPACK_IMAGE_HEIGHT),hn=w.getParameter(w.UNPACK_SKIP_PIXELS),Hi=w.getParameter(w.UNPACK_SKIP_ROWS),Xt=w.getParameter(w.UNPACK_SKIP_IMAGES);w.pixelStorei(w.UNPACK_ROW_LENGTH,lt.width),w.pixelStorei(w.UNPACK_IMAGE_HEIGHT,lt.height),w.pixelStorei(w.UNPACK_SKIP_PIXELS,Te),w.pixelStorei(w.UNPACK_SKIP_ROWS,He),w.pixelStorei(w.UNPACK_SKIP_IMAGES,Xe);let Lr=S.isDataArrayTexture||S.isData3DTexture,ht=N.isDataArrayTexture||N.isData3DTexture;if(S.isRenderTargetTexture||S.isDepthTexture){let _n=_e.get(S),Dr=_e.get(N),kt=_e.get(_n.__renderTarget),Zn=_e.get(Dr.__renderTarget);oe.bindFramebuffer(w.READ_FRAMEBUFFER,kt.__webglFramebuffer),oe.bindFramebuffer(w.DRAW_FRAMEBUFFER,Zn.__webglFramebuffer);for(let Kn=0;Kn<Ee;Kn++)Lr&&w.framebufferTextureLayer(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,_e.get(S).__webglTexture,U,Xe+Kn),S.isDepthTexture?(ht&&w.framebufferTextureLayer(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,_e.get(N).__webglTexture,U,ot+Kn),w.blitFramebuffer(Te,He,se,xe,Re,je,se,xe,w.DEPTH_BUFFER_BIT,w.NEAREST)):ht?w.copyTexSubImage3D(Ie,U,Re,je,ot+Kn,Te,He,se,xe):w.copyTexSubImage2D(Ie,U,Re,je,ot+Kn,Te,He,se,xe);oe.bindFramebuffer(w.READ_FRAMEBUFFER,null),oe.bindFramebuffer(w.DRAW_FRAMEBUFFER,null)}else ht?S.isDataTexture||S.isData3DTexture?w.texSubImage3D(Ie,U,Re,je,ot,se,xe,Ee,Vt,tt,lt.data):N.isCompressedArrayTexture?w.compressedTexSubImage3D(Ie,U,Re,je,ot,se,xe,Ee,Vt,lt.data):w.texSubImage3D(Ie,U,Re,je,ot,se,xe,Ee,Vt,tt,lt):S.isDataTexture?w.texSubImage2D(w.TEXTURE_2D,U,Re,je,se,xe,Vt,tt,lt.data):S.isCompressedTexture?w.compressedTexSubImage2D(w.TEXTURE_2D,U,Re,je,lt.width,lt.height,Vt,lt.data):w.texSubImage2D(w.TEXTURE_2D,U,Re,je,se,xe,Vt,tt,lt);w.pixelStorei(w.UNPACK_ROW_LENGTH,wn),w.pixelStorei(w.UNPACK_IMAGE_HEIGHT,nt),w.pixelStorei(w.UNPACK_SKIP_PIXELS,hn),w.pixelStorei(w.UNPACK_SKIP_ROWS,Hi),w.pixelStorei(w.UNPACK_SKIP_IMAGES,Xt),U===0&&N.generateMipmaps&&w.generateMipmap(Ie),oe.unbindTexture()},this.copyTextureToTexture3D=function(S,N,G=null,W=null,U=0){return S.isTexture!==!0&&(Xr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),G=arguments[0]||null,W=arguments[1]||null,S=arguments[2],N=arguments[3],U=arguments[4]||0),Xr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(S,N,G,W,U)},this.initRenderTarget=function(S){_e.get(S).__webglFramebuffer===void 0&&E.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?E.setTextureCube(S,0):S.isData3DTexture?E.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?E.setTexture2DArray(S,0):E.setTexture2D(S,0),oe.unbindTexture()},this.resetState=function(){R=0,I=0,P=null,oe.reset(),Ge.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Bn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=Ke._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ke._getUnpackColorSpace()}},yr=class extends ut{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new An,this.environmentIntensity=1,this.environmentRotation=new An,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},ts=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=wc,this.updateRanges=[],this.version=0,this.uuid=qt()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=qt()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=qt()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Ut=new T,ns=class i{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix4(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyNormalMatrix(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.transformDirection(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=fn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=rt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=rt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=fn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=fn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=fn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=fn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=rt(t,this.array),n=rt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=rt(t,this.array),n=rt(n,this.array),r=rt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=rt(t,this.array),n=rt(n,this.array),r=rt(r,this.array),s=rt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new At(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},_0=new T,x0=new et,b0=new et,h3=new T,A0=new Ve,zs=new T,Fo=new $t,M0=new Ve,Oo=new _r,ba=class extends Pe{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Ah,this.bindMatrix=new Ve,this.bindMatrixInverse=new Ve,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new tn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,zs),this.boundingBox.expandByPoint(zs)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new $t),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,zs),this.boundingSphere.expandByPoint(zs)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Fo.copy(this.boundingSphere),Fo.applyMatrix4(r),e.ray.intersectsSphere(Fo)!==!1&&(M0.copy(r).invert(),Oo.copy(e.ray).applyMatrix4(M0),!(this.boundingBox!==null&&Oo.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Oo)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new et,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Ah?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Bu?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;x0.fromBufferAttribute(r.attributes.skinIndex,e),b0.fromBufferAttribute(r.attributes.skinWeight,e),_0.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){let a=b0.getComponent(s);if(a!==0){let o=x0.getComponent(s);A0.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(h3.copy(_0).applyMatrix4(A0),a)}}return t.applyMatrix4(this.bindMatrixInverse)}},is=class extends ut{constructor(){super(),this.isBone=!0,this.type="Bone"}},Aa=class extends Tt{constructor(e=null,t=1,n=1,r,s,a,o,c,l=Lt,h=Lt,d,u){super(null,a,o,c,l,h,r,s,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},y0=new Ve,d3=new Ve,Ma=class i{constructor(e=[],t=[]){this.uuid=qt(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,r=this.bones.length;n<r;n++)this.boneInverses.push(new Ve)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ve;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let s=0,a=e.length;s<a;s++){let o=e[s]?e[s].matrixWorld:d3;y0.multiplyMatrices(o,t[s]),y0.toArray(n,s*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Aa(t,e,e,Qt,mn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let s=e.bones[n],a=t[s];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),a=new is),this.bones.push(a),this.boneInverses.push(new Ve().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,s=t.length;r<s;r++){let a=t[r];e.bones.push(a.uuid);let o=n[r];e.boneInverses.push(o.toArray())}return e}},Pi=class extends At{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},er=new Ve,S0=new Ve,Ys=[],v0=new tn,u3=new Ve,Hr=new Pe,Vr=new $t,ya=class extends Pe{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Pi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,u3)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new tn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,er),v0.copy(e.boundingBox).applyMatrix4(er),this.boundingBox.union(v0)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new $t),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,er),Vr.copy(e.boundingSphere).applyMatrix4(er),this.boundingSphere.union(Vr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,a=e*s+1;for(let o=0;o<n.length;o++)n[o]=r[a+o]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Hr.geometry=this.geometry,Hr.material=this.material,Hr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Vr.copy(this.boundingSphere),Vr.applyMatrix4(n),e.ray.intersectsSphere(Vr)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,er),S0.multiplyMatrices(n,er),Hr.matrixWorld=S0,Hr.raycast(e,Ys);for(let a=0,o=Ys.length;a<o;a++){let c=Ys[a];c.instanceId=s,c.object=this,t.push(c)}Ys.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Pi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Aa(new Float32Array(r*this.count),r,this.count,fl,mn));let s=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=r*e;s[c]=o,s.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}},yn=class extends Wt{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new Fe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Sa=new T,va=new T,E0=new Ve,Gr=new _r,$s=new $t,Bo=new T,T0=new T,Sr=class extends ut{constructor(e=new ft,t=new yn){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)Sa.fromBufferAttribute(t,r-1),va.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=Sa.distanceTo(va);e.setAttribute("lineDistance",new Qe(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),$s.copy(n.boundingSphere),$s.applyMatrix4(r),$s.radius+=s,e.ray.intersectsSphere($s)===!1)return;E0.copy(r).invert(),Gr.copy(e.ray).applyMatrix4(E0);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let p=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let _=p,m=g-1;_<m;_+=l){let f=h.getX(_),v=h.getX(_+1),M=Js(this,e,Gr,c,f,v);M&&t.push(M)}if(this.isLineLoop){let _=h.getX(g-1),m=h.getX(p),f=Js(this,e,Gr,c,_,m);f&&t.push(f)}}else{let p=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let _=p,m=g-1;_<m;_+=l){let f=Js(this,e,Gr,c,_,_+1);f&&t.push(f)}if(this.isLineLoop){let _=Js(this,e,Gr,c,g-1,p);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};R0=new T,w0=new T,Sn=class extends Sr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let r=0,s=t.count;r<s;r+=2)R0.fromBufferAttribute(t,r),w0.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+R0.distanceTo(w0);e.setAttribute("lineDistance",new Qe(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Ea=class extends Sr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},rs=class extends Wt{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new Fe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},C0=new Ve,Yc=new _r,ks=new $t,Zs=new T,Ta=class extends ut{constructor(e=new ft,t=new rs){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ks.copy(n.boundingSphere),ks.applyMatrix4(r),ks.radius+=s,e.ray.intersectsSphere(ks)===!1)return;C0.copy(r).invert(),Yc.copy(e.ray).applyMatrix4(C0);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,d=n.attributes.position;if(l!==null){let u=Math.max(0,a.start),p=Math.min(l.count,a.start+a.count);for(let g=u,_=p;g<_;g++){let m=l.getX(g);Zs.fromBufferAttribute(d,m),I0(Zs,m,c,r,e,t,this)}}else{let u=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let g=u,_=p;g<_;g++)Zs.fromBufferAttribute(d,g),I0(Zs,g,c,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};ss=class extends Tt{constructor(e,t,n,r,s,a,o,c,l){super(e,t,n,r,s,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},nn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),r=0,s=n.length,a;t?a=t:a=e*n[s-1];let o=0,c=s-1,l;for(;o<=c;)if(r=Math.floor(o+(c-o)/2),l=n[r]-a,l<0)o=r+1;else if(l>0)c=r-1;else{c=r;break}if(r=c,n[r]===a)return r/(s-1);let h=n[r],u=n[r+1]-h,p=(a-h)/u;return(r+p)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let a=this.getPoint(r),o=this.getPoint(s),c=t||(a.isVector2?new le:new T);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new T,r=[],s=[],a=[],o=new T,c=new Ve;for(let p=0;p<=e;p++){let g=p/e;r[p]=this.getTangentAt(g,new T)}s[0]=new T,a[0]=new T;let l=Number.MAX_VALUE,h=Math.abs(r[0].x),d=Math.abs(r[0].y),u=Math.abs(r[0].z);h<=l&&(l=h,n.set(1,0,0)),d<=l&&(l=d,n.set(0,1,0)),u<=l&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(r[p-1],r[p]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(vt(r[p-1].dot(r[p]),-1,1));s[p].applyMatrix4(c.makeRotationAxis(o,g))}a[p].crossVectors(r[p],s[p])}if(t===!0){let p=Math.acos(vt(s[0].dot(s[e]),-1,1));p/=e,r[0].dot(o.crossVectors(s[0],s[e]))>0&&(p=-p);for(let g=1;g<=e;g++)s[g].applyMatrix4(c.makeRotationAxis(r[g],p*g)),a[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},as=class extends nn{constructor(e=0,t=0,n=1,r=1,s=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new le){let n=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(a?s=0:s=r),this.aClockwise===!0&&!a&&(s===r?s=-r:s=s-r);let o=this.aStartAngle+e*s,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=c-this.aX,p=l-this.aY;c=u*h-p*d+this.aX,l=u*d+p*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},$c=class extends as{constructor(e,t,n,r,s,a){super(e,t,n,n,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};Ks=new T,Ho=new Al,Vo=new Al,Go=new Al,Li=class extends nn{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new T){let n=t,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:c===0&&o===s-1&&(o=s-2,c=1);let l,h;this.closed||o>0?l=r[(o-1)%s]:(Ks.subVectors(r[0],r[1]).add(r[0]),l=Ks);let d=r[o%s],u=r[(o+1)%s];if(this.closed||o+2<s?h=r[(o+2)%s]:(Ks.subVectors(r[s-1],r[s-2]).add(r[s-1]),h=Ks),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(d),p),_=Math.pow(d.distanceToSquared(u),p),m=Math.pow(u.distanceToSquared(h),p);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),Ho.initNonuniformCatmullRom(l.x,d.x,u.x,h.x,g,_,m),Vo.initNonuniformCatmullRom(l.y,d.y,u.y,h.y,g,_,m),Go.initNonuniformCatmullRom(l.z,d.z,u.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&(Ho.initCatmullRom(l.x,d.x,u.x,h.x,this.tension),Vo.initCatmullRom(l.y,d.y,u.y,h.y,this.tension),Go.initCatmullRom(l.z,d.z,u.z,h.z,this.tension));return n.set(Ho.calc(c),Vo.calc(c),Go.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new T().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};Ra=class extends nn{constructor(e=new le,t=new le,n=new le,r=new le){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new le){let n=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Zr(e,r.x,s.x,a.x,o.x),Zr(e,r.y,s.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Di=class extends nn{constructor(e=new T,t=new T,n=new T,r=new T){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new T){let n=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Zr(e,r.x,s.x,a.x,o.x),Zr(e,r.y,s.y,a.y,o.y),Zr(e,r.z,s.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},wa=class extends nn{constructor(e=new le,t=new le){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new le){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new le){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Jc=class extends nn{constructor(e=new T,t=new T){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new T){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new T){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ca=class extends nn{constructor(e=new le,t=new le,n=new le){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new le){let n=t,r=this.v0,s=this.v1,a=this.v2;return n.set(kr(e,r.x,s.x,a.x),kr(e,r.y,s.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ia=class extends nn{constructor(e=new T,t=new T,n=new T){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new T){let n=t,r=this.v0,s=this.v1,a=this.v2;return n.set(kr(e,r.x,s.x,a.x),kr(e,r.y,s.y,a.y),kr(e,r.z,s.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Pa=class extends nn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new le){let n=t,r=this.points,s=(r.length-1)*e,a=Math.floor(s),o=s-a,c=r[a===0?a:a-1],l=r[a],h=r[a>r.length-2?r.length-1:a+1],d=r[a>r.length-3?r.length-1:a+2];return n.set(P0(o,c.x,l.x,h.x,d.x),P0(o,c.y,l.y,h.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new le().fromArray(r))}return this}},La=Object.freeze({__proto__:null,ArcCurve:$c,CatmullRomCurve3:Li,CubicBezierCurve:Ra,CubicBezierCurve3:Di,EllipseCurve:as,LineCurve:wa,LineCurve3:Jc,QuadraticBezierCurve:Ca,QuadraticBezierCurve3:Ia,SplineCurve:Pa}),Da=class extends nn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new La[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=n){let a=r[s]-n,o=this.curves[s],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,s=this.curves;r<s.length;r++){let a=s[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(new La[r.type]().fromJSON(r))}return this}},Ni=class extends Da{constructor(e){super(),this.type="Path",this.currentPoint=new le,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new wa(this.currentPoint.clone(),new le(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let s=new Ca(this.currentPoint.clone(),new le(e,t),new le(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,s,a){let o=new Ra(this.currentPoint.clone(),new le(e,t),new le(n,r),new le(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Pa(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,s,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,r,s,a),this}absarc(e,t,n,r,s,a){return this.absellipse(e,t,n,n,r,s,a),this}ellipse(e,t,n,r,s,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,r,s,a,o,c),this}absellipse(e,t,n,r,s,a,o,c){let l=new as(e,t,n,r,s,a,o,c);if(this.curves.length>0){let d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},vn=class i extends ft{constructor(e=1,t=1,n=1,r=32,s=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:c};let l=this;r=Math.floor(r),s=Math.floor(s);let h=[],d=[],u=[],p=[],g=0,_=[],m=n/2,f=0;v(),a===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Qe(d,3)),this.setAttribute("normal",new Qe(u,3)),this.setAttribute("uv",new Qe(p,2));function v(){let x=new T,D=new T,R=0,I=(t-e)/n;for(let P=0;P<=s;P++){let y=[],A=P/s,C=A*(t-e)+e;for(let H=0;H<=r;H++){let O=H/r,F=O*c+o,Y=Math.sin(F),V=Math.cos(F);D.x=C*Y,D.y=-A*n+m,D.z=C*V,d.push(D.x,D.y,D.z),x.set(Y,I,V).normalize(),u.push(x.x,x.y,x.z),p.push(O,1-A),y.push(g++)}_.push(y)}for(let P=0;P<r;P++)for(let y=0;y<s;y++){let A=_[y][P],C=_[y+1][P],H=_[y+1][P+1],O=_[y][P+1];(e>0||y!==0)&&(h.push(A,C,O),R+=3),(t>0||y!==s-1)&&(h.push(C,H,O),R+=3)}l.addGroup(f,R,0),f+=R}function M(x){let D=g,R=new le,I=new T,P=0,y=x===!0?e:t,A=x===!0?1:-1;for(let H=1;H<=r;H++)d.push(0,m*A,0),u.push(0,A,0),p.push(.5,.5),g++;let C=g;for(let H=0;H<=r;H++){let F=H/r*c+o,Y=Math.cos(F),V=Math.sin(F);I.x=y*V,I.y=m*A,I.z=y*Y,d.push(I.x,I.y,I.z),u.push(0,A,0),R.x=Y*.5+.5,R.y=V*.5*A+.5,p.push(R.x,R.y),g++}for(let H=0;H<r;H++){let O=D+H,F=C+H;x===!0?h.push(F,F+1,O):h.push(F+1,F,O),P+=3}l.addGroup(f,P,x===!0?1:2),f+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Na=class i extends vn{constructor(e=1,t=1,n=32,r=1,s=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Qs=new T,qs=new T,Wo=new T,js=new ri,vr=class extends ft{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let r=Math.pow(10,4),s=Math.cos(ar*t),a=e.getIndex(),o=e.getAttribute("position"),c=a?a.count:o.count,l=[0,0,0],h=["a","b","c"],d=new Array(3),u={},p=[];for(let g=0;g<c;g+=3){a?(l[0]=a.getX(g),l[1]=a.getX(g+1),l[2]=a.getX(g+2)):(l[0]=g,l[1]=g+1,l[2]=g+2);let{a:_,b:m,c:f}=js;if(_.fromBufferAttribute(o,l[0]),m.fromBufferAttribute(o,l[1]),f.fromBufferAttribute(o,l[2]),js.getNormal(Wo),d[0]=`${Math.round(_.x*r)},${Math.round(_.y*r)},${Math.round(_.z*r)}`,d[1]=`${Math.round(m.x*r)},${Math.round(m.y*r)},${Math.round(m.z*r)}`,d[2]=`${Math.round(f.x*r)},${Math.round(f.y*r)},${Math.round(f.z*r)}`,!(d[0]===d[1]||d[1]===d[2]||d[2]===d[0]))for(let v=0;v<3;v++){let M=(v+1)%3,x=d[v],D=d[M],R=js[h[v]],I=js[h[M]],P=`${x}_${D}`,y=`${D}_${x}`;y in u&&u[y]?(Wo.dot(u[y].normal)<=s&&(p.push(R.x,R.y,R.z),p.push(I.x,I.y,I.z)),u[y]=null):P in u||(u[P]={index0:l[v],index1:l[M],normal:Wo.clone()})}}for(let g in u)if(u[g]){let{index0:_,index1:m}=u[g];Qs.fromBufferAttribute(o,_),qs.fromBufferAttribute(o,m),p.push(Qs.x,Qs.y,Qs.z),p.push(qs.x,qs.y,qs.z)}this.setAttribute("position",new Qe(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Er=class extends Ni{constructor(e){super(e),this.uuid=qt(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(new Ni().fromJSON(r))}return this}},A3={triangulate:function(i,e,t=2){let n=e&&e.length,r=n?e[0]*t:i.length,s=ld(i,0,r,t,!0),a=[];if(!s||s.next===s.prev)return a;let o,c,l,h,d,u,p;if(n&&(s=E3(i,e,s,t)),i.length>80*t){o=l=i[0],c=h=i[1];for(let g=t;g<r;g+=t)d=i[g],u=i[g+1],d<o&&(o=d),u<c&&(c=u),d>l&&(l=d),u>h&&(h=u);p=Math.max(l-o,h-c),p=p!==0?32767/p:0}return os(s,a,t,o,c,p,0),a}};Kr=class i{static area(e){let t=e.length,n=0;for(let r=t-1,s=0;s<t;r=s++)n+=e[r].x*e[s].y-e[s].x*e[r].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],r=[],s=[];D0(e),N0(n,e);let a=e.length;t.forEach(D0);for(let c=0;c<t.length;c++)r.push(a),a+=t[c].length,N0(n,t[c]);let o=A3.triangulate(n,r);for(let c=0;c<o.length;c+=3)s.push(o.slice(c,c+3));return s}};hs=class i extends ft{constructor(e=new Er([new le(.5,.5),new le(-.5,.5),new le(-.5,-.5),new le(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],s=[];for(let o=0,c=e.length;o<c;o++){let l=e[o];a(l)}this.setAttribute("position",new Qe(r,3)),this.setAttribute("uv",new Qe(s,2)),this.computeVertexNormals();function a(o){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:p-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,f=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:O3,M,x=!1,D,R,I,P;f&&(M=f.getSpacedPoints(h),x=!0,u=!1,D=f.computeFrenetFrames(h,!1),R=new T,I=new T,P=new T),u||(m=0,p=0,g=0,_=0);let y=o.extractPoints(l),A=y.shape,C=y.holes;if(!Kr.isClockWise(A)){A=A.reverse();for(let Q=0,ne=C.length;Q<ne;Q++){let w=C[Q];Kr.isClockWise(w)&&(C[Q]=w.reverse())}}let O=Kr.triangulateShape(A,C),F=A;for(let Q=0,ne=C.length;Q<ne;Q++){let w=C[Q];A=A.concat(w)}function Y(Q,ne,w){return ne||console.error("THREE.ExtrudeGeometry: vec does not exist"),Q.clone().addScaledVector(ne,w)}let V=A.length,j=O.length;function z(Q,ne,w){let Se,te,ge,oe=Q.x-ne.x,De=Q.y-ne.y,_e=w.x-Q.x,E=w.y-Q.y,b=oe*oe+De*De,B=oe*E-De*_e;if(Math.abs(B)>Number.EPSILON){let $=Math.sqrt(b),q=Math.sqrt(_e*_e+E*E),J=ne.x-De/$,ye=ne.y+oe/$,he=w.x-E/q,pe=w.y+_e/q,$e=((he-J)*E-(pe-ye)*_e)/(oe*E-De*_e);Se=J+oe*$e-Q.x,te=ye+De*$e-Q.y;let ee=Se*Se+te*te;if(ee<=2)return new le(Se,te);ge=Math.sqrt(ee/2)}else{let $=!1;oe>Number.EPSILON?_e>Number.EPSILON&&($=!0):oe<-Number.EPSILON?_e<-Number.EPSILON&&($=!0):Math.sign(De)===Math.sign(E)&&($=!0),$?(Se=-De,te=oe,ge=Math.sqrt(b)):(Se=oe,te=De,ge=Math.sqrt(b/2))}return new le(Se/ge,te/ge)}let ce=[];for(let Q=0,ne=F.length,w=ne-1,Se=Q+1;Q<ne;Q++,w++,Se++)w===ne&&(w=0),Se===ne&&(Se=0),ce[Q]=z(F[Q],F[w],F[Se]);let me=[],Ae,Be=ce.concat();for(let Q=0,ne=C.length;Q<ne;Q++){let w=C[Q];Ae=[];for(let Se=0,te=w.length,ge=te-1,oe=Se+1;Se<te;Se++,ge++,oe++)ge===te&&(ge=0),oe===te&&(oe=0),Ae[Se]=z(w[Se],w[ge],w[oe]);me.push(Ae),Be=Be.concat(Ae)}for(let Q=0;Q<m;Q++){let ne=Q/m,w=p*Math.cos(ne*Math.PI/2),Se=g*Math.sin(ne*Math.PI/2)+_;for(let te=0,ge=F.length;te<ge;te++){let oe=Y(F[te],ce[te],Se);re(oe.x,oe.y,-w)}for(let te=0,ge=C.length;te<ge;te++){let oe=C[te];Ae=me[te];for(let De=0,_e=oe.length;De<_e;De++){let E=Y(oe[De],Ae[De],Se);re(E.x,E.y,-w)}}}let qe=g+_;for(let Q=0;Q<V;Q++){let ne=u?Y(A[Q],Be[Q],qe):A[Q];x?(I.copy(D.normals[0]).multiplyScalar(ne.x),R.copy(D.binormals[0]).multiplyScalar(ne.y),P.copy(M[0]).add(I).add(R),re(P.x,P.y,P.z)):re(ne.x,ne.y,0)}for(let Q=1;Q<=h;Q++)for(let ne=0;ne<V;ne++){let w=u?Y(A[ne],Be[ne],qe):A[ne];x?(I.copy(D.normals[Q]).multiplyScalar(w.x),R.copy(D.binormals[Q]).multiplyScalar(w.y),P.copy(M[Q]).add(I).add(R),re(P.x,P.y,P.z)):re(w.x,w.y,d/h*Q)}for(let Q=m-1;Q>=0;Q--){let ne=Q/m,w=p*Math.cos(ne*Math.PI/2),Se=g*Math.sin(ne*Math.PI/2)+_;for(let te=0,ge=F.length;te<ge;te++){let oe=Y(F[te],ce[te],Se);re(oe.x,oe.y,d+w)}for(let te=0,ge=C.length;te<ge;te++){let oe=C[te];Ae=me[te];for(let De=0,_e=oe.length;De<_e;De++){let E=Y(oe[De],Ae[De],Se);x?re(E.x,E.y+M[h-1].y,M[h-1].x+w):re(E.x,E.y,d+w)}}}k(),ie();function k(){let Q=r.length/3;if(u){let ne=0,w=V*ne;for(let Se=0;Se<j;Se++){let te=O[Se];we(te[2]+w,te[1]+w,te[0]+w)}ne=h+m*2,w=V*ne;for(let Se=0;Se<j;Se++){let te=O[Se];we(te[0]+w,te[1]+w,te[2]+w)}}else{for(let ne=0;ne<j;ne++){let w=O[ne];we(w[2],w[1],w[0])}for(let ne=0;ne<j;ne++){let w=O[ne];we(w[0]+V*h,w[1]+V*h,w[2]+V*h)}}n.addGroup(Q,r.length/3-Q,0)}function ie(){let Q=r.length/3,ne=0;Me(F,ne),ne+=F.length;for(let w=0,Se=C.length;w<Se;w++){let te=C[w];Me(te,ne),ne+=te.length}n.addGroup(Q,r.length/3-Q,1)}function Me(Q,ne){let w=Q.length;for(;--w>=0;){let Se=w,te=w-1;te<0&&(te=Q.length-1);for(let ge=0,oe=h+m*2;ge<oe;ge++){let De=V*ge,_e=V*(ge+1),E=ne+Se+De,b=ne+te+De,B=ne+te+_e,$=ne+Se+_e;Oe(E,b,B,$)}}}function re(Q,ne,w){c.push(Q),c.push(ne),c.push(w)}function we(Q,ne,w){Ne(Q),Ne(ne),Ne(w);let Se=r.length/3,te=v.generateTopUV(n,r,Se-3,Se-2,Se-1);Ze(te[0]),Ze(te[1]),Ze(te[2])}function Oe(Q,ne,w,Se){Ne(Q),Ne(ne),Ne(Se),Ne(ne),Ne(w),Ne(Se);let te=r.length/3,ge=v.generateSideWallUV(n,r,te-6,te-3,te-2,te-1);Ze(ge[0]),Ze(ge[1]),Ze(ge[3]),Ze(ge[1]),Ze(ge[2]),Ze(ge[3])}function Ne(Q){r.push(c[Q*3+0]),r.push(c[Q*3+1]),r.push(c[Q*3+2])}function Ze(Q){s.push(Q.x),s.push(Q.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return B3(t,n,e)}static fromJSON(e,t){let n=[];for(let s=0,a=e.shapes.length;s<a;s++){let o=t[e.shapes[s]];n.push(o)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new La[r.type]().fromJSON(r)),new i(n,e.options)}},O3={generateTopUV:function(i,e,t,n,r){let s=e[t*3],a=e[t*3+1],o=e[n*3],c=e[n*3+1],l=e[r*3],h=e[r*3+1];return[new le(s,a),new le(o,c),new le(l,h)]},generateSideWallUV:function(i,e,t,n,r,s){let a=e[t*3],o=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],d=e[n*3+2],u=e[r*3],p=e[r*3+1],g=e[r*3+2],_=e[s*3],m=e[s*3+1],f=e[s*3+2];return Math.abs(o-h)<Math.abs(a-l)?[new le(a,1-c),new le(l,1-d),new le(u,1-g),new le(_,1-f)]:[new le(o,1-c),new le(h,1-d),new le(p,1-g),new le(m,1-f)]}};Ua=class i extends ft{constructor(e=.5,t=1,n=32,r=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:s,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],c=[],l=[],h=[],d=e,u=(t-e)/r,p=new T,g=new le;for(let _=0;_<=r;_++){for(let m=0;m<=n;m++){let f=s+m/n*a;p.x=d*Math.cos(f),p.y=d*Math.sin(f),c.push(p.x,p.y,p.z),l.push(0,0,1),g.x=(p.x/t+1)/2,g.y=(p.y/t+1)/2,h.push(g.x,g.y)}d+=u}for(let _=0;_<r;_++){let m=_*(n+1);for(let f=0;f<n;f++){let v=f+m,M=v,x=v+n+1,D=v+n+2,R=v+1;o.push(M,x,R),o.push(x,D,R)}}this.setIndex(o),this.setAttribute("position",new Qe(c,3)),this.setAttribute("normal",new Qe(l,3)),this.setAttribute("uv",new Qe(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Tr=class i extends ft{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],d=new T,u=new T,p=[],g=[],_=[],m=[];for(let f=0;f<=n;f++){let v=[],M=f/n,x=0;f===0&&a===0?x=.5/t:f===n&&c===Math.PI&&(x=-.5/t);for(let D=0;D<=t;D++){let R=D/t;d.x=-e*Math.cos(r+R*s)*Math.sin(a+M*o),d.y=e*Math.cos(a+M*o),d.z=e*Math.sin(r+R*s)*Math.sin(a+M*o),g.push(d.x,d.y,d.z),u.copy(d).normalize(),_.push(u.x,u.y,u.z),m.push(R+x,1-M),v.push(l++)}h.push(v)}for(let f=0;f<n;f++)for(let v=0;v<t;v++){let M=h[f][v+1],x=h[f][v],D=h[f+1][v],R=h[f+1][v+1];(f!==0||a>0)&&p.push(M,x,R),(f!==n-1||c<Math.PI)&&p.push(x,D,R)}this.setIndex(p),this.setAttribute("position",new Qe(g,3)),this.setAttribute("normal",new Qe(_,3)),this.setAttribute("uv",new Qe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Fi=class i extends ft{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);let a=[],o=[],c=[],l=[],h=new T,d=new T,u=new T;for(let p=0;p<=n;p++)for(let g=0;g<=r;g++){let _=g/r*s,m=p/n*Math.PI*2;d.x=(e+t*Math.cos(m))*Math.cos(_),d.y=(e+t*Math.cos(m))*Math.sin(_),d.z=t*Math.sin(m),o.push(d.x,d.y,d.z),h.x=e*Math.cos(_),h.y=e*Math.sin(_),u.subVectors(d,h).normalize(),c.push(u.x,u.y,u.z),l.push(g/r),l.push(p/n)}for(let p=1;p<=n;p++)for(let g=1;g<=r;g++){let _=(r+1)*p+g-1,m=(r+1)*(p-1)+g-1,f=(r+1)*(p-1)+g,v=(r+1)*p+g;a.push(_,m,v),a.push(m,f,v)}this.setIndex(a),this.setAttribute("position",new Qe(o,3)),this.setAttribute("normal",new Qe(c,3)),this.setAttribute("uv",new Qe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},Rr=class i extends ft{constructor(e=new Ia(new T(-1,-1,0),new T(-1,1,0),new T(1,1,0)),t=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:s};let a=e.computeFrenetFrames(t,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new T,c=new T,l=new le,h=new T,d=[],u=[],p=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new Qe(d,3)),this.setAttribute("normal",new Qe(u,3)),this.setAttribute("uv",new Qe(p,2));function _(){for(let M=0;M<t;M++)m(M);m(s===!1?t:0),v(),f()}function m(M){h=e.getPointAt(M/t,h);let x=a.normals[M],D=a.binormals[M];for(let R=0;R<=r;R++){let I=R/r*Math.PI*2,P=Math.sin(I),y=-Math.cos(I);c.x=y*x.x+P*D.x,c.y=y*x.y+P*D.y,c.z=y*x.z+P*D.z,c.normalize(),u.push(c.x,c.y,c.z),o.x=h.x+n*c.x,o.y=h.y+n*c.y,o.z=h.z+n*c.z,d.push(o.x,o.y,o.z)}}function f(){for(let M=1;M<=t;M++)for(let x=1;x<=r;x++){let D=(r+1)*(M-1)+(x-1),R=(r+1)*M+(x-1),I=(r+1)*M+x,P=(r+1)*(M-1)+x;g.push(D,R,P),g.push(R,I,P)}}function v(){for(let M=0;M<=t;M++)for(let x=0;x<=r;x++)l.x=M/t,l.y=x/r,p.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new La[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},Fa=class extends ft{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,r=new T,s=new T;if(e.index!==null){let a=e.attributes.position,o=e.index,c=e.groups;c.length===0&&(c=[{start:0,count:o.count,materialIndex:0}]);for(let l=0,h=c.length;l<h;++l){let d=c[l],u=d.start,p=d.count;for(let g=u,_=u+p;g<_;g+=3)for(let m=0;m<3;m++){let f=o.getX(g+m),v=o.getX(g+(m+1)%3);r.fromBufferAttribute(a,f),s.fromBufferAttribute(a,v),U0(r,s,n)===!0&&(t.push(r.x,r.y,r.z),t.push(s.x,s.y,s.z))}}}else{let a=e.attributes.position;for(let o=0,c=a.count/3;o<c;o++)for(let l=0;l<3;l++){let h=3*o+l,d=3*o+(l+1)%3;r.fromBufferAttribute(a,h),s.fromBufferAttribute(a,d),U0(r,s,n)===!0&&(t.push(r.x,r.y,r.z),t.push(s.x,s.y,s.z))}}this.setAttribute("position",new Qe(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};Oa=class extends Wt{static get type(){return"ShadowMaterial"}constructor(e){super(),this.isShadowMaterial=!0,this.color=new Fe(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}},at=class extends Wt{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Fe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Fe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=j0,this.normalScale=new le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Jt=class extends at{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new le(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return vt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Fe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Fe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Fe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};li=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let a;t:{i:if(!(e<r)){for(let o=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=r,r=t[++n],e<r)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(n=2,s=o);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(r=s,s=t[--n-1],e>=s)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Kc=class extends li{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Mh,endingEnd:Mh}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],c=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case yh:s=e,o=2*t-n;break;case Sh:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case yh:a=e,c=2*n-t;break;case Sh:a=1,c=n+r[1]-r[0];break;default:a=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,p=this._weightNext,g=(n-t)/(r-t),_=g*g,m=_*g,f=-u*m+2*u*_-u*g,v=(1+u)*m+(-1.5-2*u)*_+(-.5+u)*g+1,M=(-1-p)*m+(1.5+p)*_+.5*g,x=p*m-p*_;for(let D=0;D!==o;++D)s[D]=f*a[h+D]+v*a[l+D]+M*a[c+D]+x*a[d+D];return s}},Qc=class extends li{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(r-t),d=1-h;for(let u=0;u!==o;++u)s[u]=a[l+u]*d+a[c+u]*h;return s}},qc=class extends li{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},rn=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=na(t,this.TimeBufferType),this.values=na(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:na(e.times,Array),values:na(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new qc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Qc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Kc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case fr:t=this.InterpolantFactoryMethodDiscrete;break;case mr:t=this.InterpolantFactoryMethodLinear;break;case co:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return fr;case this.InterpolantFactoryMethodLinear:return mr;case this.InterpolantFactoryMethodSmooth:return co}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,a=r-1;for(;s!==r&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(r!==void 0&&H3(r))for(let o=0,c=r.length;o!==c;++o){let l=r[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===co,s=e.length-1,a=1;for(let o=1;o<s;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(r)c=!0;else{let d=o*n,u=d-n,p=d+n;for(let g=0;g!==n;++g){let _=t[d+g];if(_!==t[u+g]||_!==t[p+g]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let d=o*n,u=a*n;for(let p=0;p!==n;++p)t[u+p]=t[d+p]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};rn.prototype.TimeBufferType=Float32Array;rn.prototype.ValueBufferType=Float32Array;rn.prototype.DefaultInterpolation=mr;hi=class extends rn{constructor(e,t,n){super(e,t,n)}};hi.prototype.ValueTypeName="bool";hi.prototype.ValueBufferType=Array;hi.prototype.DefaultInterpolation=fr;hi.prototype.InterpolantFactoryMethodLinear=void 0;hi.prototype.InterpolantFactoryMethodSmooth=void 0;Ba=class extends rn{};Ba.prototype.ValueTypeName="color";Wn=class extends rn{};Wn.prototype.ValueTypeName="number";jc=class extends li{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(r-t),l=e*o;for(let h=l+o;l!==h;l+=4)en.slerpFlat(s,0,a,l-o,a,l,c);return s}},Xn=class extends rn{InterpolantFactoryMethodLinear(e){return new jc(this.times,this.values,this.getValueSize(),e)}};Xn.prototype.ValueTypeName="quaternion";Xn.prototype.InterpolantFactoryMethodSmooth=void 0;di=class extends rn{constructor(e,t,n){super(e,t,n)}};di.prototype.ValueTypeName="string";di.prototype.ValueBufferType=Array;di.prototype.DefaultInterpolation=fr;di.prototype.InterpolantFactoryMethodLinear=void 0;di.prototype.InterpolantFactoryMethodSmooth=void 0;zn=class extends rn{};zn.prototype.ValueTypeName="vector";Ha=class{constructor(e="",t=-1,n=[],r=Hu){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=qt(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(W3(n[a]).scale(r));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let s=0,a=n.length;s!==a;++s)t.push(rn.toJSON(n[s]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let s=t.length,a=[];for(let o=0;o<s;o++){let c=[],l=[];c.push((o+s-1)%s,o,(o+1)%s),l.push(0,1,0);let h=V3(c);c=F0(c,1,h),l=F0(l,1,h),!r&&c[0]===0&&(c.push(s),l.push(l[0])),a.push(new Wn(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let r=e;n=r.geometry&&r.geometry.animations||r.animations}for(let r=0;r<n.length;r++)if(n[r].name===t)return n[r];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},s=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){let l=e[o],h=l.name.match(s);if(h&&h.length>1){let d=h[1],u=r[d];u||(r[d]=u=[]),u.push(l)}}let a=[];for(let o in r)a.push(this.CreateFromMorphTargetSequence(o,r[o],t,n));return a}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(d,u,p,g,_){if(p.length!==0){let m=[],f=[];ud(p,m,f,g),m.length!==0&&_.push(new d(u,m,f))}},r=[],s=e.name||"default",a=e.fps||30,o=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let d=0;d<l.length;d++){let u=l[d].keys;if(!(!u||u.length===0))if(u[0].morphTargets){let p={},g;for(g=0;g<u.length;g++)if(u[g].morphTargets)for(let _=0;_<u[g].morphTargets.length;_++)p[u[g].morphTargets[_]]=-1;for(let _ in p){let m=[],f=[];for(let v=0;v!==u[g].morphTargets.length;++v){let M=u[g];m.push(M.time),f.push(M.morphTarget===_?1:0)}r.push(new Wn(".morphTargetInfluence["+_+"]",m,f))}c=p.length*a}else{let p=".bones["+t[d].name+"]";n(zn,p+".position",u,"pos",r),n(Xn,p+".quaternion",u,"rot",r),n(zn,p+".scale",u,"scl",r)}}return r.length===0?null:new this(s,c,r,o)}resetDuration(){let e=this.tracks,t=0;for(let n=0,r=e.length;n!==r;++n){let s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};si={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},el=class{constructor(e,t,n){let r=this,s=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){o++,s===!1&&r.onStart!==void 0&&r.onStart(h,a,o),s=!0},this.itemEnd=function(h){a++,r.onProgress!==void 0&&r.onProgress(h,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){let d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=l.length;d<u;d+=2){let p=l[d],g=l[d+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null}}},X3=new el,Yn=class{constructor(e){this.manager=e!==void 0?e:X3,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Yn.DEFAULT_MATERIAL_NAME="__DEFAULT";Nn={},tl=class extends Error{constructor(e,t){super(e),this.response=t}},ds=class extends Yn{constructor(e){super(e)}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=si.get(e);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if(Nn[e]!==void 0){Nn[e].push({onLoad:t,onProgress:n,onError:r});return}Nn[e]=[],Nn[e].push({onLoad:t,onProgress:n,onError:r});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=Nn[e],d=l.body.getReader(),u=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),p=u?parseInt(u):0,g=p!==0,_=0,m=new ReadableStream({start(f){v();function v(){d.read().then(({done:M,value:x})=>{if(M)f.close();else{_+=x.byteLength;let D=new ProgressEvent("progress",{lengthComputable:g,loaded:_,total:p});for(let R=0,I=h.length;R<I;R++){let P=h[R];P.onProgress&&P.onProgress(D)}f.enqueue(x),v()}},M=>{f.error(M)})}}});return new Response(m)}else throw new tl(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return l.json();default:if(o===void 0)return l.text();{let d=/charset="?([^;"\s]*)"?/i.exec(o),u=d&&d[1]?d[1].toLowerCase():void 0,p=new TextDecoder(u);return l.arrayBuffer().then(g=>p.decode(g))}}}).then(l=>{si.add(e,l);let h=Nn[e];delete Nn[e];for(let d=0,u=h.length;d<u;d++){let p=h[d];p.onLoad&&p.onLoad(l)}}).catch(l=>{let h=Nn[e];if(h===void 0)throw this.manager.itemError(e),l;delete Nn[e];for(let d=0,u=h.length;d<u;d++){let p=h[d];p.onError&&p.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}},nl=class extends Yn{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=si.get(e);if(a!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0),a;let o=jr("img");function c(){h(),si.add(e,this),t&&t(this),s.manager.itemEnd(e)}function l(d){h(),r&&r(d),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),s.manager.itemStart(e),o.src=e,o}},Va=class extends Yn{constructor(e){super(e)}load(e,t,n,r){let s=new Tt,a=new nl(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}},wr=class extends ut{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Fe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Ga=class extends wr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ut.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Fe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Xo=new Ve,O0=new T,B0=new T,us=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new le(512,512),this.map=null,this.mapPass=null,this.matrix=new Ve,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new es,this._frameExtents=new le(1,1),this._viewportCount=1,this._viewports=[new et(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;O0.setFromMatrixPosition(e.matrixWorld),t.position.copy(O0),B0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(B0),t.updateMatrixWorld(),Xo.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Xo),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Xo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},il=class extends us{constructor(){super(new xt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=gr*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height,s=e.distance||t.far;(n!==t.fov||r!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=r,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Wa=class extends wr{constructor(e,t,n=0,r=Math.PI/3,s=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ut.DEFAULT_UP),this.updateMatrix(),this.target=new ut,this.distance=n,this.angle=r,this.penumbra=s,this.decay=a,this.map=null,this.shadow=new il}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},H0=new Ve,Wr=new T,zo=new T,rl=class extends us{constructor(){super(new xt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new le(4,2),this._viewportCount=6,this._viewports=[new et(2,1,1,1),new et(0,1,1,1),new et(3,1,1,1),new et(1,1,1,1),new et(3,0,1,1),new et(1,0,1,1)],this._cubeDirections=[new T(1,0,0),new T(-1,0,0),new T(0,0,1),new T(0,0,-1),new T(0,1,0),new T(0,-1,0)],this._cubeUps=[new T(0,1,0),new T(0,1,0),new T(0,1,0),new T(0,1,0),new T(0,0,1),new T(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,r=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Wr.setFromMatrixPosition(e.matrixWorld),n.position.copy(Wr),zo.copy(n.position),zo.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(zo),n.updateMatrixWorld(),r.makeTranslation(-Wr.x,-Wr.y,-Wr.z),H0.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(H0)}},ui=class extends wr{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new rl}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},sl=class extends us{constructor(){super(new Ar(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},pi=class extends wr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ut.DEFAULT_UP),this.updateMatrix(),this.target=new ut,this.shadow=new sl}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},fi=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,r=e.length;n<r;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Xa=class extends Yn{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=si.get(e);if(a!==void 0){if(s.manager.itemStart(e),a.then){a.then(l=>{t&&t(l),s.manager.itemEnd(e)}).catch(l=>{r&&r(l)});return}return setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0),a}let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader;let c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(l){return si.add(e,l),t&&t(l),s.manager.itemEnd(e),l}).catch(function(l){r&&r(l),si.remove(e),s.manager.itemError(e),s.manager.itemEnd(e)});si.add(e,c),s.manager.itemStart(e)}},Ml="\\[\\]\\.:\\/",z3=new RegExp("["+Ml+"]","g"),yl="[^"+Ml+"]",Y3="[^"+Ml.replace("\\.","")+"]",$3=/((?:WC+[\/:])*)/.source.replace("WC",yl),J3=/(WCOD+)?/.source.replace("WCOD",Y3),k3=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",yl),Z3=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",yl),K3=new RegExp("^"+$3+J3+k3+Z3+"$"),Q3=["material","materials","bones","map"],al=class{constructor(e,t,n){let r=n||ct.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ct=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(z3,"")}static parseTrackName(e){let t=K3.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);Q3.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[r];if(a===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ct.Composite=al;ct.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ct.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ct.prototype.GetterByBindingType=[ct.prototype._getValue_direct,ct.prototype._getValue_array,ct.prototype._getValue_arrayElement,ct.prototype._getValue_toArray];ct.prototype.SetterByBindingTypeAndVersioning=[[ct.prototype._setValue_direct,ct.prototype._setValue_direct_setNeedsUpdate,ct.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ct.prototype._setValue_array,ct.prototype._setValue_array_setNeedsUpdate,ct.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ct.prototype._setValue_arrayElement,ct.prototype._setValue_arrayElement_setNeedsUpdate,ct.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ct.prototype._setValue_fromArray,ct.prototype._setValue_fromArray_setNeedsUpdate,ct.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];C5=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ol}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ol)});function sn(i,e,t,n,r,s){let a=2*Math.PI*r/4,o=Math.max(s-2*r,0),c=Math.PI/4;gs.copy(e),gs[n]=0,gs.normalize();let l=.5*a/(a+o),h=1-gs.angleTo(i)/c;return Math.sign(gs[t])===1?h*l:o/(a+o)+l+l*(1-h)}var gs,Za,pd=Ct(()=>{En();gs=new T;Za=class extends Ot{constructor(e=1,t=1,n=1,r=2,s=.1){if(r=r*2+1,s=Math.min(e/2,t/2,n/2,s),super(1,1,1,r,r,r),r===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let o=new T,c=new T,l=new T(e,t,n).divideScalar(2).subScalar(s),h=this.attributes.position.array,d=this.attributes.normal.array,u=this.attributes.uv.array,p=h.length/6,g=new T,_=.5/r;for(let m=0,f=0;m<h.length;m+=3,f+=2)switch(o.fromArray(h,m),c.copy(o),c.x-=Math.sign(c.x)*_,c.y-=Math.sign(c.y)*_,c.z-=Math.sign(c.z)*_,c.normalize(),h[m+0]=l.x*Math.sign(o.x)+c.x*s,h[m+1]=l.y*Math.sign(o.y)+c.y*s,h[m+2]=l.z*Math.sign(o.z)+c.z*s,d[m+0]=c.x,d[m+1]=c.y,d[m+2]=c.z,Math.floor(m/p)){case 0:g.set(1,0,0),u[f+0]=sn(g,c,"z","y",s,n),u[f+1]=1-sn(g,c,"y","z",s,t);break;case 1:g.set(-1,0,0),u[f+0]=1-sn(g,c,"z","y",s,n),u[f+1]=1-sn(g,c,"y","z",s,t);break;case 2:g.set(0,1,0),u[f+0]=1-sn(g,c,"x","z",s,e),u[f+1]=sn(g,c,"z","x",s,n);break;case 3:g.set(0,-1,0),u[f+0]=1-sn(g,c,"x","z",s,e),u[f+1]=1-sn(g,c,"z","x",s,n);break;case 4:g.set(0,0,1),u[f+0]=1-sn(g,c,"x","y",s,e),u[f+1]=1-sn(g,c,"y","x",s,t);break;case 5:g.set(0,0,-1),u[f+0]=sn(g,c,"x","y",s,e),u[f+1]=1-sn(g,c,"y","x",s,t);break}}}});function Ir(i){let e=new mt;return e.color.setScalar(i),e}var Ka,fd=Ct(()=>{En();Ka=class extends yr{constructor(){super();let e=new Ot;e.deleteAttribute("uv");let t=new at({side:Et}),n=new at,r=new ui(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let s=new Pe(e,t);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);let a=new Pe(e,n);a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),this.add(a);let o=new Pe(e,n);o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),this.add(o);let c=new Pe(e,n);c.position.set(6.167,.857,7.803),c.rotation.set(0,.561,0),c.scale.set(3.927,6.285,3.687),this.add(c);let l=new Pe(e,n);l.position.set(-2.017,.018,6.124),l.rotation.set(0,.333,0),l.scale.set(2.002,4.566,2.064),this.add(l);let h=new Pe(e,n);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);let d=new Pe(e,n);d.position.set(-2.193,-.369,-5.547),d.rotation.set(0,.516,0),d.scale.set(3.875,3.487,2.986),this.add(d);let u=new Pe(e,Ir(50));u.position.set(-16.116,14.37,8.208),u.scale.set(.1,2.428,2.739),this.add(u);let p=new Pe(e,Ir(50));p.position.set(-16.109,18.021,-8.207),p.scale.set(.1,2.425,2.751),this.add(p);let g=new Pe(e,Ir(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);let _=new Pe(e,Ir(43));_.position.set(-.462,8.89,14.52),_.scale.set(4.38,5.441,.088),this.add(_);let m=new Pe(e,Ir(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);let f=new Pe(e,Ir(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}}});var gd,md=Ct(()=>{gd=[{outline:[[-.05738,.20759],[-.05738,-.427],[.11477,-.427],[.11477,.0827],[.11814,.08608],[.12489,.07595],[.12489,.0692],[.15865,-.00844],[.16203,-.02532],[.16878,-.03544],[.16878,-.04219],[.20253,-.11983],[.20591,-.13671],[.21266,-.14684],[.21266,-.15359],[.21941,-.16371],[.21941,-.17046],[.25316,-.2481],[.25654,-.26498],[.26329,-.27511],[.26329,-.28186],[.27004,-.29198],[.27004,-.29873],[.3038,-.37637],[.32068,-.427],[.50295,-.427],[.50295,-.42025],[.5097,-.41013],[.5097,-.40338],[.51646,-.39325],[.51646,-.3865],[.55021,-.30886],[.55359,-.29198],[.56034,-.28186],[.56034,-.27511],[.59409,-.19747],[.59747,-.18059],[.60422,-.17046],[.60422,-.16371],[.61097,-.15359],[.61097,-.14684],[.64473,-.0692],[.6481,-.05232],[.65485,-.04219],[.65485,-.03544],[.68861,.04219],[.69198,.05907],[.70549,.08608],[.70886,.0827],[.70886,-.427],[.88101,-.427],[.88101,.20759],[.58397,.20759],[.57384,.17722],[.56709,.16709],[.56709,.16034],[.55696,.14346],[.55696,.13671],[.53671,.09283],[.53671,.08608],[.51308,.03544],[.51308,.02869],[.50295,.01181],[.50295,.00506],[.4962,-.00506],[.4827,-.04557],[.47257,-.06245],[.45907,-.10295],[.44895,-.11983],[.44895,-.12658],[.44219,-.13671],[.42869,-.17722],[.41857,-.19409],[.41857,-.20084],[.41181,-.20759],[.40506,-.20084],[.40506,-.19409],[.39831,-.18397],[.38481,-.14346],[.37468,-.12658],[.36118,-.08608],[.35105,-.0692],[.35105,-.06245],[.3443,-.05232],[.3308,-.01181],[.32068,.00506],[.32068,.01181],[.29705,.06245],[.29705,.0692],[.2903,.07932],[.2903,.08608],[.28354,.0962],[.28354,.10295],[.26667,.13671],[.26667,.14346],[.25992,.15359],[.25992,.16034],[.25316,.17046],[.25316,.17722],[.24304,.19409],[.23966,.20759]],holes:[]},{outline:[[-.76287,.20759],[-.76287,.0557],[-.52996,.0557],[-.52658,.05232],[-.52658,-.427],[-.35781,-.427],[-.35781,.05232],[-.35443,.0557],[-.11477,.0557],[-.11477,.20759]],holes:[]},{outline:[[-1.6,.20759],[-1.6,-.427],[-1.24557,-.427],[-1.24557,-.42025],[-1.21857,-.35949],[-1.21519,-.34262],[-1.20844,-.33249],[-1.20844,-.32574],[-1.17468,-.2481],[-1.17131,-.23122],[-1.16456,-.2211],[-1.16456,-.21435],[-1.15781,-.20422],[-1.15781,-.19747],[-1.12405,-.11983],[-1.12068,-.10295],[-1.11392,-.09283],[-1.11392,-.08608],[-1.10717,-.07595],[-1.10717,-.0692],[-1.10042,-.05907],[-1.10042,-.05232],[-1.07342,.00844],[-1.07004,.02532],[-1.06329,.03544],[-1.06329,.04219],[-1.05654,.05232],[-1.05654,.05907],[-1.04979,.0692],[-1.04979,.07595],[-1.02954,.11983],[-1.02616,.13671],[-1.01941,.14684],[-1.01941,.15359],[-.99578,.20759],[-.99241,.20422],[-.99241,-.427],[-.82025,-.427],[-.82025,.20759],[-1.16456,.20759],[-1.17468,.17722],[-1.19831,.12658],[-1.19831,.11983],[-1.22194,.0692],[-1.22194,.06245],[-1.22869,.05232],[-1.22869,.04557],[-1.23882,.02869],[-1.25232,-.01181],[-1.26245,-.02869],[-1.26245,-.03544],[-1.2692,-.04557],[-1.2827,-.08608],[-1.29283,-.10295],[-1.30633,-.14346],[-1.31646,-.16034],[-1.31646,-.16709],[-1.32321,-.17722],[-1.33671,-.21772],[-1.34684,-.2346],[-1.36034,-.27511],[-1.37046,-.29198],[-1.37046,-.29873],[-1.37722,-.30886],[-1.39072,-.34937],[-1.40084,-.36624],[-1.41435,-.40675],[-1.42447,-.42363],[-1.42785,-.42025],[-1.42785,.20759]],holes:[]},{outline:[[1.15105,.20084],[1.08692,.17384],[1.03291,.13671],[.98565,.08608],[.94852,.01857],[.94177,-.00169],[.94177,-.01181],[.9384,-.01519],[.9384,-.02532],[.93502,-.02869],[.93165,-.07257],[.92827,-.07595],[.92827,-.14346],[.93165,-.14684],[.93502,-.19072],[.9384,-.19409],[.9384,-.20422],[.94177,-.20759],[.94177,-.21772],[.94852,-.23797],[.98565,-.30549],[1.03291,-.35612],[1.07004,-.38312],[1.1308,-.4135],[1.15105,-.42025],[1.16118,-.42025],[1.16456,-.42363],[1.17468,-.42363],[1.17806,-.427],[1.21519,-.43038],[1.21857,-.43376],[1.30633,-.43376],[1.3097,-.43038],[1.32996,-.43038],[1.33333,-.427],[1.34684,-.427],[1.35021,-.42363],[1.36034,-.42363],[1.36371,-.42025],[1.37384,-.42025],[1.39409,-.4135],[1.45485,-.38312],[1.49198,-.35612],[1.53924,-.30549],[1.57637,-.23797],[1.58312,-.21772],[1.58312,-.20759],[1.5865,-.20422],[1.5865,-.19409],[1.58987,-.19072],[1.59325,-.14684],[1.59662,-.14346],[1.59662,-.07595],[1.59325,-.07257],[1.59325,-.04557],[1.58987,-.04219],[1.58987,-.02869],[1.5865,-.02532],[1.5865,-.01519],[1.58312,-.01181],[1.58312,-.00169],[1.57637,.01857],[1.56624,.03544],[1.56287,.04895],[1.52911,.09958],[1.47511,.15021],[1.41097,.18734],[1.40422,.18734],[1.37384,.20084],[1.36371,.20084],[1.34684,.20759],[1.33333,.20759],[1.32996,.21097],[1.3097,.21097],[1.30633,.21435],[1.21857,.21435],[1.21519,.21097],[1.19494,.21097],[1.19156,.20759],[1.17806,.20759],[1.17468,.20422]],holes:[[[1.19494,.05232],[1.21519,.05907],[1.22869,.05907],[1.23207,.06245],[1.29283,.06245],[1.2962,.05907],[1.3097,.05907],[1.32996,.05232],[1.36709,.03207],[1.39747,.00169],[1.4211,-.04219],[1.4211,-.05232],[1.42785,-.06582],[1.42785,-.08608],[1.43122,-.08945],[1.43122,-.12996],[1.42785,-.13333],[1.42785,-.15021],[1.42447,-.15359],[1.42447,-.16371],[1.41772,-.18397],[1.39409,-.22447],[1.35696,-.25823],[1.32996,-.27173],[1.3097,-.27511],[1.30633,-.27848],[1.29283,-.27848],[1.28945,-.28186],[1.23544,-.28186],[1.23207,-.27848],[1.21857,-.27848],[1.21519,-.27511],[1.19494,-.27173],[1.15443,-.2481],[1.12068,-.21097],[1.10717,-.18397],[1.10042,-.16371],[1.10042,-.15359],[1.09705,-.15021],[1.09705,-.13333],[1.09367,-.12996],[1.09367,-.08945],[1.09705,-.08608],[1.09705,-.0692],[1.10042,-.06582],[1.10042,-.0557],[1.10717,-.03544],[1.12743,.00169],[1.15781,.03207]]]},{outline:[[-.92827,.43713],[-.96203,.42025],[-.98228,.39662],[-.99241,.36962],[-.99241,.33586],[-.9789,.30549],[-.95865,.28523],[-.92827,.27173],[-.88439,.27173],[-.85063,.28861],[-.83038,.31224],[-.82025,.34262],[-.82363,.37975],[-.84051,.41013],[-.86076,.427],[-.88776,.43713]],holes:[]}]});function Sl(i,e){if(e===q0)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===fs||e===Ya){let t=i.getIndex();if(t===null){let a=[],o=i.getAttribute("position");if(o!==void 0){for(let c=0;c<o.count;c++)a.push(c);i.setIndex(a),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,r=[];if(e===fs)for(let a=1;a<=n;a++)r.push(t.getX(0)),r.push(t.getX(a)),r.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(r.push(t.getX(a)),r.push(t.getX(a+1)),r.push(t.getX(a+2))):(r.push(t.getX(a+2)),r.push(t.getX(a+1)),r.push(t.getX(a)));r.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let s=i.clone();return s.setIndex(r),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var _d=Ct(()=>{En()});function j3(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function n5(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new at({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:jt})),i.DefaultMaterial}function Oi(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function $n(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function i5(i,e,t){let n=!1,r=!1,s=!1;for(let l=0,h=e.length;l<h;l++){let d=e[l];if(d.POSITION!==void 0&&(n=!0),d.NORMAL!==void 0&&(r=!0),d.COLOR_0!==void 0&&(s=!0),n&&r&&s)break}if(!n&&!r&&!s)return Promise.resolve(i);let a=[],o=[],c=[];for(let l=0,h=e.length;l<h;l++){let d=e[l];if(n){let u=d.POSITION!==void 0?t.getDependency("accessor",d.POSITION):i.attributes.position;a.push(u)}if(r){let u=d.NORMAL!==void 0?t.getDependency("accessor",d.NORMAL):i.attributes.normal;o.push(u)}if(s){let u=d.COLOR_0!==void 0?t.getDependency("accessor",d.COLOR_0):i.attributes.color;c.push(u)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){let h=l[0],d=l[1],u=l[2];return n&&(i.morphAttributes.position=h),r&&(i.morphAttributes.normal=d),s&&(i.morphAttributes.color=u),i.morphTargetsRelative=!0,i})}function r5(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,r=t.length;n<r;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function s5(i){let e,t=i.extensions&&i.extensions[ke.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Tl(t.attributes):e=i.indices+":"+Tl(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,r=i.targets.length;n<r;n++)e+=":"+Tl(i.targets[n]);return e}function Tl(i){let e="",t=Object.keys(i).sort();for(let n=0,r=t.length;n<r;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Ql(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function a5(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}function c5(i,e,t){let n=e.attributes,r=new tn;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(r.set(new T(c[0],c[1],c[2]),new T(l[0],l[1],l[2])),o.normalized){let h=Ql(Pr[o.componentType]);r.min.multiplyScalar(h),r.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=e.targets;if(s!==void 0){let o=new T,c=new T;for(let l=0,h=s.length;l<h;l++){let d=s[l];if(d.POSITION!==void 0){let u=t.json.accessors[d.POSITION],p=u.min,g=u.max;if(p!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(p[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(p[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(p[2]),Math.abs(g[2]))),u.normalized){let _=Ql(Pr[u.componentType]);c.multiplyScalar(_)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}r.expandByVector(o)}i.boundingBox=r;let a=new $t;r.getCenter(a.center),a.radius=r.min.distanceTo(r.max)/2,i.boundingSphere=a}function Md(i,e,t){let n=e.attributes,r=[];function s(a,o){return t.getDependency("accessor",a).then(function(c){i.setAttribute(o,c)})}for(let a in n){let o=Kl[a]||a.toLowerCase();o in i.attributes||r.push(s(n[a],o))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});r.push(a)}return Ke.workingColorSpace!==Dt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Ke.workingColorSpace}" not supported.`),$n(i,e),c5(i,e,t),Promise.all(r).then(function(){return e.targets!==void 0?i5(i,e.targets,t):i})}var Qa,ke,Rl,wl,Cl,Il,Pl,Ll,Dl,Nl,Ul,Fl,Ol,Bl,Hl,Vl,Gl,Wl,Xl,zl,yd,_s,xd,Yl,$l,Jl,kl,qa,e5,Zl,an,Pr,bd,Ad,vl,Kl,mi,t5,El,o5,ql,Sd=Ct(()=>{En();_d();Qa=class extends Yn{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Il(t)}),this.register(function(t){return new Pl(t)}),this.register(function(t){return new Vl(t)}),this.register(function(t){return new Gl(t)}),this.register(function(t){return new Wl(t)}),this.register(function(t){return new Dl(t)}),this.register(function(t){return new Nl(t)}),this.register(function(t){return new Ul(t)}),this.register(function(t){return new Fl(t)}),this.register(function(t){return new Cl(t)}),this.register(function(t){return new Ol(t)}),this.register(function(t){return new Ll(t)}),this.register(function(t){return new Hl(t)}),this.register(function(t){return new Bl(t)}),this.register(function(t){return new Rl(t)}),this.register(function(t){return new Xl(t)}),this.register(function(t){return new zl(t)})}load(e,t,n,r){let s=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let l=fi.extractUrlBase(e);a=fi.resolveURL(l,this.path)}else a=fi.extractUrlBase(e);this.manager.itemStart(e);let o=function(l){r?r(l):console.error(l),s.manager.itemError(e),s.manager.itemEnd(e)},c=new ds(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{s.parse(l,a,function(h){t(h),s.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let s,a={},o={},c=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===yd){try{a[ke.KHR_BINARY_GLTF]=new Yl(e)}catch(d){r&&r(d);return}s=JSON.parse(a[ke.KHR_BINARY_GLTF].content)}else s=JSON.parse(c.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){r&&r(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new ql(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let d=this.pluginCallbacks[h](l);d.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[d.name]=d,a[d.name]=!0}if(s.extensionsUsed)for(let h=0;h<s.extensionsUsed.length;++h){let d=s.extensionsUsed[h],u=s.extensionsRequired||[];switch(d){case ke.KHR_MATERIALS_UNLIT:a[d]=new wl;break;case ke.KHR_DRACO_MESH_COMPRESSION:a[d]=new $l(s,this.dracoLoader);break;case ke.KHR_TEXTURE_TRANSFORM:a[d]=new Jl;break;case ke.KHR_MESH_QUANTIZATION:a[d]=new kl;break;default:u.indexOf(d)>=0&&o[d]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+d+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,s){n.parse(e,t,r,s)})}};ke={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Rl=class{constructor(e){this.parser=e,this.name=ke.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let s=t[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,r=t.cache.get(n);if(r)return r;let s=t.json,c=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e],l,h=new Fe(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],Dt);let d=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new pi(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new ui(h),l.distance=d;break;case"spot":l=new Wa(h),l.distance=d,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),l.decay=2,$n(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),r=Promise.resolve(l),t.cache.add(n,r),r}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,s=n.json.nodes[e],o=(s.extensions&&s.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(t.cache,o,c)})}},wl=class{constructor(){this.name=ke.KHR_MATERIALS_UNLIT}getMaterialType(){return mt}extendParams(e,t,n){let r=[];e.color=new Fe(1,1,1),e.opacity=1;let s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let a=s.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],Dt),e.opacity=a[3]}s.baseColorTexture!==void 0&&r.push(n.assignTexture(e,"map",s.baseColorTexture,_t))}return Promise.all(r)}},Cl=class{constructor(e){this.parser=e,this.name=ke.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=r.extensions[this.name].emissiveStrength;return s!==void 0&&(t.emissiveIntensity=s),Promise.resolve()}},Il=class{constructor(e){this.parser=e,this.name=ke.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Jt}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],a=r.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(s.push(n.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){let o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new le(o,o)}return Promise.all(s)}},Pl=class{constructor(e){this.parser=e,this.name=ke.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Jt}extendMaterialParams(e,t){let r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=r.extensions[this.name];return t.dispersion=s.dispersion!==void 0?s.dispersion:0,Promise.resolve()}},Ll=class{constructor(e){this.parser=e,this.name=ke.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Jt}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],a=r.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(s)}},Dl=class{constructor(e){this.parser=e,this.name=ke.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Jt}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[];t.sheenColor=new Fe(0,0,0),t.sheenRoughness=0,t.sheen=1;let a=r.extensions[this.name];if(a.sheenColorFactor!==void 0){let o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],Dt)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&s.push(n.assignTexture(t,"sheenColorMap",a.sheenColorTexture,_t)),a.sheenRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(s)}},Nl=class{constructor(e){this.parser=e,this.name=ke.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Jt}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],a=r.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&s.push(n.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(s)}},Ul=class{constructor(e){this.parser=e,this.name=ke.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Jt}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],a=r.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&s.push(n.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;let o=a.attenuationColor||[1,1,1];return t.attenuationColor=new Fe().setRGB(o[0],o[1],o[2],Dt),Promise.all(s)}},Fl=class{constructor(e){this.parser=e,this.name=ke.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Jt}extendMaterialParams(e,t){let r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=r.extensions[this.name];return t.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}},Ol=class{constructor(e){this.parser=e,this.name=ke.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Jt}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],a=r.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&s.push(n.assignTexture(t,"specularIntensityMap",a.specularTexture));let o=a.specularColorFactor||[1,1,1];return t.specularColor=new Fe().setRGB(o[0],o[1],o[2],Dt),a.specularColorTexture!==void 0&&s.push(n.assignTexture(t,"specularColorMap",a.specularColorTexture,_t)),Promise.all(s)}},Bl=class{constructor(e){this.parser=e,this.name=ke.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Jt}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],a=r.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&s.push(n.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(s)}},Hl=class{constructor(e){this.parser=e,this.name=ke.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Jt}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],a=r.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&s.push(n.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(s)}},Vl=class{constructor(e){this.parser=e,this.name=ke.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let s=r.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,a)}},Gl=class{constructor(e){this.parser=e,this.name=ke.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,r=n.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;let a=s.extensions[t],o=r.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,a.source,c);if(r.extensionsRequired&&r.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Wl=class{constructor(e){this.parser=e,this.name=ke.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,r=n.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;let a=s.extensions[t],o=r.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,a.source,c);if(r.extensionsRequired&&r.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Xl=class{constructor(e){this.name=ke.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let r=n.extensions[this.name],s=this.parser.getDependency("buffer",r.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(o){let c=r.byteOffset||0,l=r.byteLength||0,h=r.count,d=r.byteStride,u=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,d,u,r.mode,r.filter).then(function(p){return p.buffer}):a.ready.then(function(){let p=new ArrayBuffer(h*d);return a.decodeGltfBuffer(new Uint8Array(p),h,d,u,r.mode,r.filter),p})})}else return null}},zl=class{constructor(e){this.name=ke.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let l of r.primitives)if(l.mode!==an.TRIANGLES&&l.mode!==an.TRIANGLE_STRIP&&l.mode!==an.TRIANGLE_FAN&&l.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],c={};for(let l in a)o.push(this.parser.getDependency("accessor",a[l]).then(h=>(c[l]=h,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{let h=l.pop(),d=h.isGroup?h.children:[h],u=l[0].count,p=[];for(let g of d){let _=new Ve,m=new T,f=new en,v=new T(1,1,1),M=new ya(g.geometry,g.material,u);for(let x=0;x<u;x++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,x),c.ROTATION&&f.fromBufferAttribute(c.ROTATION,x),c.SCALE&&v.fromBufferAttribute(c.SCALE,x),M.setMatrixAt(x,_.compose(m,f,v));for(let x in c)if(x==="_COLOR_0"){let D=c[x];M.instanceColor=new Pi(D.array,D.itemSize,D.normalized)}else x!=="TRANSLATION"&&x!=="ROTATION"&&x!=="SCALE"&&g.geometry.setAttribute(x,c[x]);ut.prototype.copy.call(M,g),this.parser.assignFinalMaterial(M),p.push(M)}return h.isGroup?(h.clear(),h.add(...p),h):p[0]}))}},yd="glTF",_s=12,xd={JSON:1313821514,BIN:5130562},Yl=class{constructor(e){this.name=ke.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,_s),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==yd)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let r=this.header.length-_s,s=new DataView(e,_s),a=0;for(;a<r;){let o=s.getUint32(a,!0);a+=4;let c=s.getUint32(a,!0);if(a+=4,c===xd.JSON){let l=new Uint8Array(e,_s+a,o);this.content=n.decode(l)}else if(c===xd.BIN){let l=_s+a;this.body=e.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},$l=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ke.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,s=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},c={},l={};for(let h in a){let d=Kl[h]||h.toLowerCase();o[d]=a[h]}for(let h in e.attributes){let d=Kl[h]||h.toLowerCase();if(a[h]!==void 0){let u=n.accessors[e.attributes[h]],p=Pr[u.componentType];l[d]=p.name,c[d]=u.normalized===!0}}return t.getDependency("bufferView",s).then(function(h){return new Promise(function(d,u){r.decodeDracoFile(h,function(p){for(let g in p.attributes){let _=p.attributes[g],m=c[g];m!==void 0&&(_.normalized=m)}d(p)},o,l,Dt,u)})})}},Jl=class{constructor(){this.name=ke.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},kl=class{constructor(){this.name=ke.KHR_MESH_QUANTIZATION}},qa=class extends li{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r*3+r;for(let a=0;a!==r;a++)t[a]=n[s+a];return t}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,h=r-t,d=(n-t)/h,u=d*d,p=u*d,g=e*l,_=g-l,m=-2*p+3*u,f=p-u,v=1-m,M=f-u+d;for(let x=0;x!==o;x++){let D=a[_+x+o],R=a[_+x+c]*h,I=a[g+x+o],P=a[g+x]*h;s[x]=v*D+M*R+m*I+f*P}return s}},e5=new en,Zl=class extends qa{interpolate_(e,t,n,r){let s=super.interpolate_(e,t,n,r);return e5.fromArray(s).normalize().toArray(s),s}},an={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Pr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},bd={9728:Lt,9729:Gt,9984:hl,9985:Yr,9986:tr,9987:bn},Ad={33071:On,33648:Qr,10497:Ci},vl={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Kl={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},mi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},t5={CUBICSPLINE:void 0,LINEAR:mr,STEP:fr},El={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};o5=new Ve,ql=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new j3,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,r=-1,s=!1,a=-1;if(typeof navigator<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let c=o.match(/Version\/(\d+)/);r=n&&c?parseInt(c[1],10):-1,s=o.indexOf("Firefox")>-1,a=s?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&r<17||s&&a<98?this.textureLoader=new Va(this.options.manager):this.textureLoader=new Xa(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new ds(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][r.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:r.asset,parser:n,userData:{}};return Oi(s,o,r),$n(o,r),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(let c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let r=0,s=t.length;r<s;r++){let a=t[r].joints;for(let o=0,c=a.length;o<c;o++)e[a[o]].isBone=!0}for(let r=0,s=e.length;r<s;r++){let a=e[r];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),s=(a,o)=>{let c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(let[l,h]of a.children.entries())s(h,o.children[l])};return s(n,r),r.name+="_instance_"+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let s=e(t[r]);s&&n.push(s)}return n}getDependency(e,t){let n=e+":"+t,r=this.cache.get(n);if(!r){switch(e){case"scene":r=this.loadScene(t);break;case"node":r=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":r=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":r=this.loadAccessor(t);break;case"bufferView":r=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":r=this.loadBuffer(t);break;case"material":r=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":r=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":r=this.loadSkin(t);break;case"animation":r=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!r)throw new Error("Unknown type: "+e);break}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(r.map(function(s,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[ke.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(s,a){n.load(fi.resolveURL(t.uri,r.path),s,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let r=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+r)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let a=vl[r.type],o=Pr[r.componentType],c=r.normalized===!0,l=new o(r.count*a);return Promise.resolve(new At(l,a,c))}let s=[];return r.bufferView!==void 0?s.push(this.getDependency("bufferView",r.bufferView)):s.push(null),r.sparse!==void 0&&(s.push(this.getDependency("bufferView",r.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",r.sparse.values.bufferView))),Promise.all(s).then(function(a){let o=a[0],c=vl[r.type],l=Pr[r.componentType],h=l.BYTES_PER_ELEMENT,d=h*c,u=r.byteOffset||0,p=r.bufferView!==void 0?n.bufferViews[r.bufferView].byteStride:void 0,g=r.normalized===!0,_,m;if(p&&p!==d){let f=Math.floor(u/p),v="InterleavedBuffer:"+r.bufferView+":"+r.componentType+":"+f+":"+r.count,M=t.cache.get(v);M||(_=new l(o,f*p,r.count*p/h),M=new ts(_,p/h),t.cache.add(v,M)),m=new ns(M,c,u%p/h,g)}else o===null?_=new l(r.count*c):_=new l(o,u,r.count*c),m=new At(_,c,g);if(r.sparse!==void 0){let f=vl.SCALAR,v=Pr[r.sparse.indices.componentType],M=r.sparse.indices.byteOffset||0,x=r.sparse.values.byteOffset||0,D=new v(a[1],M,r.sparse.count*f),R=new l(a[2],x,r.sparse.count*c);o!==null&&(m=new At(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let I=0,P=D.length;I<P;I++){let y=D[I];if(m.setX(y,R[I*c]),c>=2&&m.setY(y,R[I*c+1]),c>=3&&m.setZ(y,R[I*c+2]),c>=4&&m.setW(y,R[I*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,s=t.textures[e].source,a=t.images[s],o=this.textureLoader;if(a.uri){let c=n.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(e,s,o)}loadTextureImage(e,t,n){let r=this,s=this.json,a=s.textures[e],o=s.images[t],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let u=(s.samplers||{})[a.sampler]||{};return h.magFilter=bd[u.magFilter]||Gt,h.minFilter=bd[u.minFilter]||bn,h.wrapS=Ad[u.wrapS]||Ci,h.wrapT=Ad[u.wrapT]||Ci,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Lt&&h.minFilter!==Gt,r.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,r=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());let a=r.images[e],o=self.URL||self.webkitURL,c=a.uri||"",l=!1;if(a.bufferView!==void 0)c=n.getDependency("bufferView",a.bufferView).then(function(d){l=!0;let u=new Blob([d],{type:a.mimeType});return c=o.createObjectURL(u),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(c).then(function(d){return new Promise(function(u,p){let g=u;t.isImageBitmapLoader===!0&&(g=function(_){let m=new Tt(_);m.needsUpdate=!0,u(m)}),t.load(fi.resolveURL(d,s.path),g,void 0,p)})}).then(function(d){return l===!0&&o.revokeObjectURL(c),$n(d,a),d.userData.mimeType=a.mimeType||a5(a.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),d});return this.sourceCache[e]=h,h}assignTexture(e,t,n,r){let s=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),s.extensions[ke.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[ke.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let c=s.associations.get(a);a=s.extensions[ke.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),s.associations.set(a,c)}}return r!==void 0&&(a.colorSpace=r),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new rs,Wt.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new yn,Wt.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(r||s||a){let o="ClonedMaterial:"+n.uuid+":";r&&(o+="derivative-tangents:"),s&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),s&&(c.vertexColors=!0),a&&(c.flatShading=!0),r&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return at}loadMaterial(e){let t=this,n=this.json,r=this.extensions,s=n.materials[e],a,o={},c=s.extensions||{},l=[];if(c[ke.KHR_MATERIALS_UNLIT]){let d=r[ke.KHR_MATERIALS_UNLIT];a=d.getMaterialType(),l.push(d.extendParams(o,s,t))}else{let d=s.pbrMetallicRoughness||{};if(o.color=new Fe(1,1,1),o.opacity=1,Array.isArray(d.baseColorFactor)){let u=d.baseColorFactor;o.color.setRGB(u[0],u[1],u[2],Dt),o.opacity=u[3]}d.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",d.baseColorTexture,_t)),o.metalness=d.metallicFactor!==void 0?d.metallicFactor:1,o.roughness=d.roughnessFactor!==void 0?d.roughnessFactor:1,d.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",d.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",d.metallicRoughnessTexture))),a=this._invokeOne(function(u){return u.getMaterialType&&u.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(u){return u.extendMaterialParams&&u.extendMaterialParams(e,o)})))}s.doubleSided===!0&&(o.side=Kt);let h=s.alphaMode||El.OPAQUE;if(h===El.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===El.MASK&&(o.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&a!==mt&&(l.push(t.assignTexture(o,"normalMap",s.normalTexture)),o.normalScale=new le(1,1),s.normalTexture.scale!==void 0)){let d=s.normalTexture.scale;o.normalScale.set(d,d)}if(s.occlusionTexture!==void 0&&a!==mt&&(l.push(t.assignTexture(o,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&a!==mt){let d=s.emissiveFactor;o.emissive=new Fe().setRGB(d[0],d[1],d[2],Dt)}return s.emissiveTexture!==void 0&&a!==mt&&l.push(t.assignTexture(o,"emissiveMap",s.emissiveTexture,_t)),Promise.all(l).then(function(){let d=new a(o);return s.name&&(d.name=s.name),$n(d,s),t.associations.set(d,{materials:e}),s.extensions&&Oi(r,d,s),d})}createUniqueName(e){let t=ct.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function s(o){return n[ke.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return Md(c,o,t)})}let a=[];for(let o=0,c=e.length;o<c;o++){let l=e[o],h=s5(l),d=r[h];if(d)a.push(d.promise);else{let u;l.extensions&&l.extensions[ke.KHR_DRACO_MESH_COMPRESSION]?u=s(l):u=Md(new ft,l,t),r[h]={primitive:l,promise:u},a.push(u)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,r=this.extensions,s=n.meshes[e],a=s.primitives,o=[];for(let c=0,l=a.length;c<l;c++){let h=a[c].material===void 0?n5(this.cache):this.getDependency("material",a[c].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],d=[];for(let p=0,g=h.length;p<g;p++){let _=h[p],m=a[p],f,v=l[p];if(m.mode===an.TRIANGLES||m.mode===an.TRIANGLE_STRIP||m.mode===an.TRIANGLE_FAN||m.mode===void 0)f=s.isSkinnedMesh===!0?new ba(_,v):new Pe(_,v),f.isSkinnedMesh===!0&&f.normalizeSkinWeights(),m.mode===an.TRIANGLE_STRIP?f.geometry=Sl(f.geometry,Ya):m.mode===an.TRIANGLE_FAN&&(f.geometry=Sl(f.geometry,fs));else if(m.mode===an.LINES)f=new Sn(_,v);else if(m.mode===an.LINE_STRIP)f=new Sr(_,v);else if(m.mode===an.LINE_LOOP)f=new Ea(_,v);else if(m.mode===an.POINTS)f=new Ta(_,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(f.geometry.morphAttributes).length>0&&r5(f,s),f.name=t.createUniqueName(s.name||"mesh_"+e),$n(f,s),m.extensions&&Oi(r,f,m),t.assignFinalMaterial(f),d.push(f)}for(let p=0,g=d.length;p<g;p++)t.associations.set(d[p],{meshes:e,primitives:p});if(d.length===1)return s.extensions&&Oi(r,d[0],s),d[0];let u=new bt;s.extensions&&Oi(r,u,s),t.associations.set(u,{meshes:e});for(let p=0,g=d.length;p<g;p++)u.add(d[p]);return u})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new xt(Bt.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type==="orthographic"&&(t=new Ar(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),$n(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let r=0,s=t.joints.length;r<s;r++)n.push(this._loadNodeShallow(t.joints[r]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(r){let s=r.pop(),a=r,o=[],c=[];for(let l=0,h=a.length;l<h;l++){let d=a[l];if(d){o.push(d);let u=new Ve;s!==null&&u.fromArray(s.array,l*16),c.push(u)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Ma(o,c)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],s=r.name?r.name:"animation_"+e,a=[],o=[],c=[],l=[],h=[];for(let d=0,u=r.channels.length;d<u;d++){let p=r.channels[d],g=r.samplers[p.sampler],_=p.target,m=_.node,f=r.parameters!==void 0?r.parameters[g.input]:g.input,v=r.parameters!==void 0?r.parameters[g.output]:g.output;_.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",f)),c.push(this.getDependency("accessor",v)),l.push(g),h.push(_))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(d){let u=d[0],p=d[1],g=d[2],_=d[3],m=d[4],f=[];for(let v=0,M=u.length;v<M;v++){let x=u[v],D=p[v],R=g[v],I=_[v],P=m[v];if(x===void 0)continue;x.updateMatrix&&x.updateMatrix();let y=n._createAnimationTracks(x,D,R,I,P);if(y)for(let A=0;A<y.length;A++)f.push(y[A])}return new Ha(s,void 0,f)})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency("mesh",r.mesh).then(function(s){let a=n._getNodeRef(n.meshCache,r.mesh,s);return r.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=r.weights.length;c<l;c++)o.morphTargetInfluences[c]=r.weights[c]}),a})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],s=n._loadNodeShallow(e),a=[],o=r.children||[];for(let l=0,h=o.length;l<h;l++)a.push(n.getDependency("node",o[l]));let c=r.skin===void 0?Promise.resolve(null):n.getDependency("skin",r.skin);return Promise.all([s,Promise.all(a),c]).then(function(l){let h=l[0],d=l[1],u=l[2];u!==null&&h.traverse(function(p){p.isSkinnedMesh&&p.bind(u,o5)});for(let p=0,g=d.length;p<g;p++)h.add(d[p]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let s=t.nodes[e],a=s.name?r.createUniqueName(s.name):"",o=[],c=r._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),s.camera!==void 0&&o.push(r.getDependency("camera",s.camera).then(function(l){return r._getNodeRef(r.cameraCache,s.camera,l)})),r._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let h;if(s.isBone===!0?h=new is:l.length>1?h=new bt:l.length===1?h=l[0]:h=new ut,h!==l[0])for(let d=0,u=l.length;d<u;d++)h.add(l[d]);if(s.name&&(h.userData.name=s.name,h.name=a),$n(h,s),s.extensions&&Oi(n,h,s),s.matrix!==void 0){let d=new Ve;d.fromArray(s.matrix),h.applyMatrix4(d)}else s.translation!==void 0&&h.position.fromArray(s.translation),s.rotation!==void 0&&h.quaternion.fromArray(s.rotation),s.scale!==void 0&&h.scale.fromArray(s.scale);return r.associations.has(h)||r.associations.set(h,{}),r.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,s=new bt;n.name&&(s.name=r.createUniqueName(n.name)),$n(s,n),n.extensions&&Oi(t,s,n);let a=n.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(r.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let h=0,d=c.length;h<d;h++)s.add(c[h]);let l=h=>{let d=new Map;for(let[u,p]of r.associations)(u instanceof Wt||u instanceof Tt)&&d.set(u,p);return h.traverse(u=>{let p=r.associations.get(u);p!=null&&d.set(u,p)}),d};return r.associations=l(s),s})}_createAnimationTracks(e,t,n,r,s){let a=[],o=e.name?e.name:e.uuid,c=[];mi[s.path]===mi.weights?e.traverse(function(u){u.morphTargetInfluences&&c.push(u.name?u.name:u.uuid)}):c.push(o);let l;switch(mi[s.path]){case mi.weights:l=Wn;break;case mi.rotation:l=Xn;break;case mi.position:case mi.scale:l=zn;break;default:switch(n.itemSize){case 1:l=Wn;break;case 2:case 3:default:l=zn;break}break}let h=r.interpolation!==void 0?t5[r.interpolation]:mr,d=this._getArrayFromAccessor(n);for(let u=0,p=c.length;u<p;u++){let g=new l(c[u]+"."+mi[s.path],t.array,d,h);r.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),a.push(g)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Ql(t.constructor),r=new Float32Array(t.length);for(let s=0,a=t.length;s<a;s++)r[s]=t[s]*n;t=r}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let r=this instanceof Xn?Zl:qa;return new r(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}});var Ed,vd=Ct(()=>{Ed="./hand-pointing-v1-JFR3YXBC.glb"});var Rd,Td=Ct(()=>{Rd="./hand-wire-v1-YCUCXBNS.glb"});function d5(i,e,t,n){let r=i.computeFrenetFrames(e,!1),s=[],a=[],o=[],c=[],l=8;for(let d=0;d<=e;d++){let u=d/e,p=i.getPointAt(u),g=Bt.lerp(t,n,u*u*(3-2*u));for(let _=0;_<=l;_++){let m=_/l*Math.PI*2,f=r.normals[d].clone().multiplyScalar(Math.cos(m)).addScaledVector(r.binormals[d],Math.sin(m)),v=p.clone().addScaledVector(f,g);if(s.push(v.x,v.y,v.z),a.push(f.x,f.y,f.z),o.push(u,_/l),d>0&&_>0){let M=(d-1)*(l+1)+_-1,x=d*(l+1)+_-1,D=d*(l+1)+_,R=(d-1)*(l+1)+_;c.push(M,R,x,x,R,D)}}}let h=new ft;return h.setAttribute("position",new Qe(s,3)),h.setAttribute("normal",new Qe(a,3)),h.setAttribute("uv",new Qe(o,2)),h.setIndex(c),h}function wd(i){let e=new bt,t=new at({color:13015968,emissive:3478299,emissiveIntensity:.025,roughness:.7,transparent:!0,opacity:.45,depthWrite:!1}),n=new at({color:9614023,emissive:1059900,emissiveIntensity:.025,roughness:.65,transparent:!0,opacity:.62,depthWrite:!1}),r=t.clone();r.opacity=.15,r.emissiveIntensity=.012;for(let s of i.paths){let a=new Li(s.points.map(l=>new T().fromArray(l)),!1,"centripetal"),o=s.kind==="vein"?n:s.layer==="deep"?r:t,c=new Pe(d5(a,Math.max(48,Math.min(140,s.points.length*2)),s.r0,s.r1),o);c.name=s.name,c.renderOrder=s.kind==="vein"?2:1,e.add(c)}return{group:e,arterial:t,venous:n,deep:r}}var Cd=Ct(()=>{En()});var Pd,Id=Ct(()=>{Pd={illustration:!0,description:"Selected major palmar arterial and dorsal venous routes, fitted to a generic posed hand. Not patient-specific anatomy.",sources:["https://anatomy.ttuhscep.edu/musculoskeletal_system/hand_tables.html","https://medicine.uams.edu/neuroscience/education/medical-school-courses/human-structure-module/anatomy-tables/vein-tables/selected-veins-of-the-upper-limb/"],nodes:{"radial-in":[-.4,-1.2842479795678643,8.18],"ulnar-in":[1.8,-1.6186690690255932,8.18],"superficial-ulnar":[2.62,-1.0798118049037444,7.12],"superficial-radial":[-.43,-1.3617511804173752,6.78],"deep-radial":[-.56,-1.1254077086711516,7.6],"deep-ulnar":[2.25,-.8060677171349253,7.55],"radial-superficial-origin":[-.6218866808776514,-1.3178879988426233,7.930726605384599],"ulnar-deep-origin":[2.3985536383041413,-1.395302651572013,7.70529696853267],"web-0":[.7021983215749739,-.18549664507440883,4.8937586203932915],"common-origin-0":[.5287535315417797,-.9806445780749493,6.253505207440591],"web-1":[1.880220282646205,.06295371172455942,5.494991988718133],"common-origin-1":[1.570729290086771,-.8405680460059785,6.269656567437486],"web-2":[2.893521753064967,-.21062469206184325,6.228245094150577],"common-origin-2":[2.4911360284759154,-.9189832966712987,6.7261032004450545],"thumb-fork":[-1.5641453781498942,-1.57533022576435,6.9546633970768825],"dorsal-radial":[-.55,-.6158779687635965,7.55],"dorsal-ulnar":[2.5,-.533694986102422,7.65],"index-venous-drain":[-.08537601574137038,-.4298619160251151,7.2846819765574695],"middle-venous-drain":[.6564858680222159,-.2923627253209502,7.138053505682589],"ring-venous-drain":[1.5239724341064187,-.2685714441507744,7.1848534282936445],"pinky-venous-drain":[2.2643685271261353,-.4057555339647725,7.450820123742458]},paths:[{id:"ulnar",name:"Ulnar artery",kind:"artery",layer:"superficial",from:"ulnar-in",to:"superficial-ulnar",parent:null,parentAt:null,r0:.047,r1:.039,points:[[1.8,-1.6186691,8.18],[1.8128095,-1.6162826,8.1723127],[1.8256028,-1.6138028,8.1646259],[1.8383772,-1.6112329,8.1569329],[1.8511299,-1.6085758,8.1492279],[1.8638495,-1.605836,8.141511],[1.876543,-1.6030138,8.1337716],[1.8892028,-1.6001123,8.1260086],[1.901827,-1.5971333,8.1182178],[1.9144145,-1.5940783,8.110395],[1.9269612,-1.590949,8.102538],[1.9394658,-1.5877468,8.0946431],[1.9519276,-1.5844723,8.0867067],[1.9643398,-1.5811279,8.078729],[1.9767066,-1.5777131,8.0707037],[1.9890211,-1.5742298,8.0626313],[2.0012824,-1.5706787,8.054509],[2.013491,-1.5670598,8.0463331],[2.0256426,-1.5633744,8.038103],[2.0377336,-1.5596236,8.0298179],[2.0497653,-1.5558069,8.0214737],[2.0617353,-1.551925,8.013069],[2.0736404,-1.5479786,8.0046029],[2.085477,-1.5439687,7.9960749],[2.0972456,-1.5398948,7.9874817],[2.1089439,-1.5357575,7.9788221],[2.1205697,-1.531557,7.9700946],[2.1321208,-1.5272936,7.9612979],[2.143594,-1.5229681,7.9524316],[2.1549873,-1.5185806,7.9434945],[2.1662993,-1.5141312,7.9344845],[2.1775279,-1.50962,7.9254006],[2.1886706,-1.5050474,7.9162419],[2.1997252,-1.5004135,7.9070072],[2.2106893,-1.4957187,7.8976956],[2.2215607,-1.4909631,7.8883063],[2.2323368,-1.486147,7.8788384],[2.2430153,-1.4812707,7.8692911],[2.2535938,-1.4763344,7.8596636],[2.2640698,-1.4713384,7.8499553],[2.2744408,-1.4662828,7.8401654],[2.2847044,-1.4611681,7.8302935],[2.294858,-1.4559945,7.8203389],[2.3048991,-1.4507624,7.8103013],[2.3148251,-1.4454719,7.8001801],[2.3246335,-1.4401236,7.7899751],[2.3343217,-1.4347178,7.779686],[2.343887,-1.4292548,7.7693125],[2.3533269,-1.4237351,7.7588545],[2.3626388,-1.4181591,7.748312],[2.37182,-1.4125274,7.7376849],[2.380868,-1.4068404,7.7269732],[2.38978,-1.4010986,7.7161772],[2.3985536,-1.3953027,7.705297],[2.4071862,-1.3894531,7.6943329],[2.4156752,-1.3835507,7.6832853],[2.424018,-1.3775959,7.6721546],[2.4322122,-1.3715896,7.6609414],[2.4402552,-1.3655325,7.6496461],[2.4481447,-1.3594253,7.6382697],[2.4558782,-1.3532688,7.6268126],[2.4634527,-1.3470646,7.6152771],[2.4708665,-1.340813,7.603663],[2.4781174,-1.3345149,7.5919714],[2.4852033,-1.3281711,7.5802031],[2.4921222,-1.3217828,7.5683593],[2.4988719,-1.3153509,7.5564414],[2.5054506,-1.3088764,7.5444504],[2.5118557,-1.3023613,7.5323893],[2.5180856,-1.2958064,7.5202591],[2.5241393,-1.2892124,7.5080604],[2.530015,-1.2825804,7.4957946],[2.5357115,-1.2759116,7.4834635],[2.541227,-1.2692075,7.4710693],[2.5465594,-1.2624708,7.458616],[2.5517088,-1.255701,7.4461027],[2.5566741,-1.2488995,7.433531],[2.5614546,-1.2420674,7.4209027],[2.5660482,-1.2352079,7.4082233],[2.570455,-1.2283214,7.3954927],[2.574675,-1.2214083,7.3827113],[2.5787079,-1.2144698,7.369881],[2.5825517,-1.2075104,7.3570094],[2.5862077,-1.2005286,7.3440938],[2.5896761,-1.1935255,7.3311352],[2.5929561,-1.1865041,7.3181392],[2.5960479,-1.1794661,7.3051085],[2.5989529,-1.1724104,7.2920406],[2.6016706,-1.1653401,7.278941],[2.6042013,-1.1582578,7.265814],[2.6065469,-1.1511613,7.2526553],[2.608707,-1.1440553,7.2394732],[2.6106829,-1.13694,7.226268],[2.6124763,-1.1298137,7.2130363],[2.6140867,-1.1226844,7.1997923],[2.6155168,-1.1155466,7.1865259],[2.616767,-1.1084048,7.173245],[2.6178389,-1.1012601,7.1599516],[2.6187342,-1.0941108,7.1466424],[2.6194538,-1.0869636,7.1333293],[2.62,-1.0798118,7.12]]},{id:"radial",name:"Radial artery",kind:"artery",layer:"deep",from:"radial-in",to:"deep-radial",parent:null,parentAt:null,r0:.044,r1:.035,points:[[-.4,-1.284248,8.18],[-.4054638,-1.2872504,8.1756049],[-.4109353,-1.2901549,8.1711547],[-.4164128,-1.2929612,8.1666494],[-.4218944,-1.2956689,8.1620894],[-.4273781,-1.2982775,8.1574749],[-.4328619,-1.3007867,8.152806],[-.4383446,-1.3031964,8.1480824],[-.4438236,-1.305506,8.1433049],[-.4492968,-1.3077152,8.1384736],[-.454762,-1.3098235,8.1335888],[-.4602174,-1.3118307,8.1286507],[-.4656606,-1.3137365,8.1236596],[-.4710896,-1.3155407,8.1186156],[-.4765023,-1.3172428,8.1135188],[-.4818964,-1.3188426,8.1083696],[-.4872698,-1.32034,8.1031678],[-.4926202,-1.3217345,8.0979137],[-.4979452,-1.3230259,8.0926077],[-.5032423,-1.3242139,8.08725],[-.5085092,-1.3252983,8.0818407],[-.5137432,-1.3262786,8.07638],[-.518942,-1.3271547,8.0708682],[-.5241029,-1.3279262,8.0653055],[-.5292233,-1.328593,8.059692],[-.5343005,-1.3291546,8.054028],[-.5393317,-1.3296108,8.0483137],[-.5443141,-1.3299613,8.0425494],[-.5492447,-1.3302058,8.0367353],[-.5541205,-1.330344,8.0308718],[-.5589385,-1.3303757,8.0249591],[-.5636954,-1.3303004,8.0189977],[-.5683881,-1.330118,8.0129879],[-.5730132,-1.3298281,8.0069301],[-.5775671,-1.3294305,8.0008248],[-.5820465,-1.3289249,7.9946726],[-.5864478,-1.328311,7.9884737],[-.5907672,-1.3275886,7.9822289],[-.5950008,-1.3267576,7.975939],[-.5991446,-1.3258176,7.9696048],[-.6031945,-1.3247687,7.9632273],[-.6071463,-1.3236108,7.9568074],[-.6109959,-1.3223437,7.9503462],[-.6147387,-1.3209675,7.9438449],[-.6183703,-1.3194822,7.9373048],[-.6218867,-1.317888,7.9307266],[-.6252826,-1.3161851,7.9241127],[-.6285535,-1.314374,7.9174647],[-.6316945,-1.3124551,7.9107846],[-.6347009,-1.310429,7.9040745],[-.6375678,-1.3082963,7.8973364],[-.6402906,-1.3060577,7.8905723],[-.6428641,-1.3037146,7.8837855],[-.6452835,-1.301268,7.8769788],[-.6475442,-1.2987193,7.8701551],[-.6496416,-1.2960701,7.8633174],[-.651571,-1.293322,7.8564691],[-.6533281,-1.2904772,7.8496141],[-.6549087,-1.2875378,7.842756],[-.6563088,-1.2845062,7.8358988],[-.6575247,-1.2813851,7.8290467],[-.6585531,-1.2781775,7.8222039],[-.659391,-1.2748863,7.8153748],[-.6600356,-1.2715148,7.8085637],[-.6604846,-1.2680667,7.8017753],[-.6607363,-1.2645459,7.7950146],[-.6607893,-1.2609559,7.7882858],[-.6606426,-1.2573007,7.7815932],[-.6602958,-1.2535846,7.7749415],[-.6597489,-1.2498117,7.7683349],[-.6590028,-1.2459871,7.7617791],[-.6580582,-1.2421146,7.7552771],[-.6569167,-1.2381986,7.7488328],[-.6555803,-1.2342435,7.74245],[-.6540513,-1.2302536,7.7361321],[-.6523327,-1.2262333,7.7298825],[-.6504274,-1.2221869,7.7237043],[-.6483391,-1.2181184,7.7176001],[-.6460716,-1.2140319,7.7115724],[-.6436289,-1.2099313,7.7056234],[-.6410154,-1.2058202,7.699755],[-.6382355,-1.2017021,7.6939687],[-.6352938,-1.1975803,7.6882657],[-.6321951,-1.1934579,7.682647],[-.6289439,-1.1893377,7.6771133],[-.6255452,-1.1852225,7.671665],[-.6220035,-1.1811145,7.6663021],[-.6183235,-1.177016,7.6610246],[-.6145106,-1.1729299,7.6558332],[-.6105708,-1.1688593,7.6507293],[-.6065067,-1.164804,7.6457096],[-.6023225,-1.1607652,7.6407731],[-.5980227,-1.1567447,7.6359196],[-.5936157,-1.1527474,7.6311524],[-.5891009,-1.1487701,7.6264653],[-.5844816,-1.1448134,7.6218568],[-.579769,-1.1408842,7.6173328],[-.5749594,-1.1369771,7.6128849],[-.5700587,-1.1330946,7.6085139],[-.5650735,-1.1292399,7.6042215],[-.56,-1.1254077,7.6]]},{id:"superficial-arch",name:"Superficial palmar arch",kind:"artery",layer:"superficial",from:"superficial-ulnar",to:"superficial-radial",parent:null,parentAt:null,r0:.037,r1:.03,points:[[2.62,-1.0798118,7.12],[2.6200294,-1.0642092,7.0856286],[2.6182212,-1.0488363,7.0512008],[2.6144973,-1.0337446,7.0168057],[2.6087939,-1.0189879,6.9825424],[2.6010651,-1.0046213,6.9485176],[2.5912855,-.9906976,6.9148401],[2.5794492,-.9772642,6.8816119],[2.565586,-.9643767,6.8489644],[2.5497435,-.9520755,6.8170009],[2.5319908,-.9403931,6.7858142],[2.5124205,-.9293572,6.755493],[2.491136,-.9189833,6.7261032],[2.4682574,-.9092818,6.6977041],[2.4439025,-.9002511,6.6703282],[2.4181905,-.8918835,6.6439949],[2.3912453,-.8841679,6.6187173],[2.3631878,-.8770884,6.5944974],[2.3341176,-.8706222,6.5713155],[2.3041359,-.864747,6.5491534],[2.2733359,-.8594395,6.5279879],[2.2418028,-.8546754,6.5077917],[2.2096229,-.8504316,6.4885404],[2.1768551,-.846683,6.4701963],[2.1435611,-.8434063,6.4527273],[2.1097961,-.8405795,6.4361016],[2.0756095,-.8381817,6.4202882],[2.0410451,-.836193,6.4052566],[2.0061421,-.8345947,6.3909777],[1.9709352,-.8333693,6.3774236],[1.9354554,-.8325005,6.3645677],[1.8997367,-.8319733,6.3523872],[1.8638024,-.8317733,6.3408576],[1.8276709,-.8318875,6.3299557],[1.7913621,-.8323036,6.3196606],[1.7548937,-.8330105,6.3099532],[1.7182822,-.8339978,6.3008154],[1.681544,-.8352559,6.2922313],[1.6447047,-.8367754,6.2841877],[1.6077626,-.8385486,6.2766671],[1.5707293,-.840568,6.2696566],[1.5336155,-.8428268,6.263144],[1.4964406,-.8453178,6.2571198],[1.4592084,-.8480356,6.2515727],[1.4219226,-.850975,6.2464928],[1.3845918,-.8541312,6.2418717],[1.347233,-.8574989,6.2377029],[1.3098449,-.8610747,6.2339784],[1.2724332,-.8648551,6.2306919],[1.2350072,-.8688364,6.2278385],[1.1975755,-.8730156,6.2254135],[1.1601388,-.8773904,6.2234124],[1.1227044,-.8819586,6.221832],[1.0852804,-.8867178,6.2206697],[1.0478694,-.8916668,6.2199233],[1.0104781,-.8968041,6.2195912],[.9731116,-.9021286,6.2196728],[.9357745,-.9076397,6.2201678],[.8984742,-.9133368,6.2210766],[.8612165,-.9192195,6.2224003],[.8240019,-.9252888,6.2241408],[.7868421,-.9315441,6.2263004],[.7497444,-.937986,6.228882],[.7127078,-.9446165,6.2318898],[.6757421,-.9514366,6.2353283],[.6388587,-.958447,6.2392024],[.6020657,-.9656492,6.2435178],[.5653574,-.9730483,6.2482832],[.5287535,-.9806446,6.2535052],[.4922649,-.9884405,6.2591921],[.4559015,-.9964393,6.2653534],[.4196652,-1.0046464,6.2720015],[.383568,-1.013066,6.2791483],[.3476296,-1.0217008,6.2868057],[.3118637,-1.0305556,6.294988],[.2762851,-1.0396359,6.3037109],[.2409099,-1.0489477,6.3129918],[.2057543,-1.0584978,6.3228504],[.1708325,-1.068295,6.3333092],[.1361762,-1.0783444,6.3443884],[.1018111,-1.088654,6.3561127],[.067766,-1.0992323,6.3685087],[.0340737,-1.1100885,6.3816055],[7712e-7,-1.1212321,6.3954343],[-.0320988,-1.132673,6.410029],[-.0644879,-1.1444216,6.4254257],[-.0963508,-1.1564922,6.4416683],[-.1276212,-1.1688946,6.4587974],[-.1582216,-1.1816372,6.4768537],[-.1880681,-1.1947293,6.4958817],[-.2170651,-1.2081789,6.5159264],[-.245132,-1.222006,6.5370548],[-.2721197,-1.2362024,6.5592931],[-.2978936,-1.2507699,6.5826849],[-.3223184,-1.265715,6.6072836],[-.3451988,-1.2810106,6.6330895],[-.3663753,-1.2966527,6.660141],[-.3856329,-1.312595,6.6884028],[-.4027844,-1.3288019,6.717854],[-.4176317,-1.3452111,6.7484198],[-.43,-1.3617512,6.78]]},{id:"deep-arch",name:"Deep palmar arch",kind:"artery",layer:"deep",from:"deep-radial",to:"deep-ulnar",parent:null,parentAt:null,r0:.031,r1:.024,points:[[-.56,-1.1254077,7.6],[-.5401514,-1.1123136,7.5798484],[-.5196058,-1.099408,7.5602816],[-.4984037,-1.086696,7.5412959],[-.4765843,-1.0741819,7.5228862],[-.4541851,-1.0618685,7.5050453],[-.431242,-1.049758,7.4877652],[-.4077888,-1.0378517,7.4710364],[-.3838576,-1.0261499,7.4548488],[-.3594785,-1.0146525,7.4391918],[-.3346799,-1.0033589,7.424054],[-.3094881,-.992268,7.409424],[-.283928,-.9813782,7.3952903],[-.2580226,-.9706879,7.3816413],[-.2317933,-.960195,7.3684654],[-.2052601,-.9498974,7.3557511],[-.1784418,-.9397928,7.3434875],[-.1513555,-.929879,7.3316636],[-.1240175,-.9201534,7.3202687],[-.0964427,-.9106138,7.3092928],[-.0686497,-.9012592,7.2987275],[-.0406483,-.8920862,7.2885621],[-.0124494,-.8830922,7.278787],[.0159355,-.8742748,7.2693934],[.0444959,-.865632,7.2603731],[.0732218,-.8571617,7.251718],[.1021017,-.8488627,7.2434213],[.1311247,-.8407336,7.2354763],[.1602874,-.8327713,7.2278748],[.1895819,-.8249743,7.2206104],[.2190009,-.8173411,7.2136771],[.2485353,-.8098708,7.2070696],[.2781772,-.8025625,7.2007827],[.3079247,-.795414,7.1948104],[.3377717,-.7884243,7.1891481],[.3677126,-.7815926,7.1837914],[.3977378,-.7749191,7.1787368],[.4278471,-.7684019,7.1739796],[.4580357,-.7620407,7.1695165],[.4882987,-.755835,7.165344],[.5186298,-.749785,7.1614596],[.5490269,-.7438901,7.1578602],[.5794863,-.7381502,7.1545435],[.6100038,-.7325656,7.1515072],[.6405754,-.7271364,7.1487495],[.6711982,-.721863,7.1462687],[.7018684,-.716746,7.1440636],[.7325823,-.7117861,7.1421329],[.7633384,-.7069839,7.1404759],[.7941323,-.7023404,7.1390919],[.8249603,-.6978569,7.1379808],[.8558187,-.6935349,7.1371425],[.8867079,-.6893752,7.1365772],[.9176228,-.6853799,7.1362855],[.9485589,-.681551,7.1362683],[.9795128,-.6778905,7.1365266],[1.0104841,-.6744004,7.1370619],[1.0414707,-.6710831,7.137876],[1.0724657,-.6679417,7.138971],[1.1034654,-.6649791,7.1403491],[1.1344661,-.6621986,7.1420131],[1.165469,-.6596033,7.1439664],[1.1964695,-.657197,7.1462126],[1.2274601,-.6549842,7.1487553],[1.2584368,-.6529692,7.1515989],[1.2893951,-.6511568,7.1547481],[1.3203306,-.6495523,7.1582082],[1.3512394,-.648161,7.1619851],[1.3821213,-.646989,7.1660858],[1.4129645,-.646043,7.1705165],[1.4437629,-.6453301,7.1752847],[1.4745099,-.6448578,7.1803987],[1.5051983,-.6446345,7.1858673],[1.5358201,-.644669,7.1917002],[1.5663665,-.644971,7.1979078],[1.5968278,-.6455509,7.2045015],[1.6271931,-.64642,7.2114935],[1.6574504,-.6475906,7.2188971],[1.6875858,-.6490759,7.2267266],[1.7175839,-.6508903,7.2349972],[1.7474273,-.6530492,7.2437255],[1.7770989,-.6555699,7.25293],[1.806586,-.6584714,7.2626331],[1.8358531,-.6617729,7.2728523],[1.8648713,-.6654957,7.2836091],[1.8936071,-.6696626,7.2949264],[1.9220434,-.6743018,7.3068371],[1.9501245,-.6794384,7.3193624],[1.9777951,-.6850996,7.332526],[2.0050316,-.691323,7.3463718],[2.0317405,-.6981344,7.3609136],[2.0578765,-.7055747,7.3761949],[2.0833377,-.7136731,7.3922319],[2.1080592,-.7224742,7.4090685],[2.1319161,-.7320059,7.4267136],[2.1548026,-.7423044,7.445191],[2.1765996,-.7534028,7.4645171],[2.1971612,-.7653197,7.4846831],[2.2163456,-.77807,7.5056758],[2.2340066,-.7916567,7.5274648],[2.25,-.8060677,7.55]]},{id:"radial-superficial",name:"Superficial radial contribution",kind:"artery",layer:"deep",from:"radial-superficial-origin",to:"superficial-radial",parent:"radial",parentAt:.45,r0:.021,r1:.021,points:[[-.6218867,-1.317888,7.9307266],[-.6242085,-1.3283777,7.9235593],[-.6264098,-1.3387048,7.9161229],[-.6284872,-1.3488594,7.9084181],[-.6304379,-1.3588313,7.9004465],[-.6322588,-1.3686106,7.8922105],[-.6339477,-1.3781877,7.8837134],[-.6355021,-1.3875532,7.8749592],[-.6369204,-1.3966982,7.8659529],[-.638201,-1.4056143,7.8567],[-.6393429,-1.4142947,7.8472056],[-.6403453,-1.4227306,7.8374786],[-.6412077,-1.4309153,7.8275267],[-.6419304,-1.4388429,7.8173584],[-.6425137,-1.4465085,7.8069823],[-.6429586,-1.4539081,7.7964073],[-.6432662,-1.4610375,7.7856438],[-.6434382,-1.4678941,7.7747016],[-.6434764,-1.4744761,7.7635907],[-.643383,-1.4807822,7.7523213],[-.6431606,-1.4868121,7.7409036],[-.6428118,-1.492566,7.7293475],[-.6423394,-1.4980452,7.7176627],[-.6417466,-1.5032513,7.7058586],[-.6410366,-1.5081859,7.6939458],[-.6402127,-1.512852,7.6819327],[-.6392782,-1.517253,7.6698276],[-.6382365,-1.5213922,7.6576388],[-.637091,-1.5252736,7.6453744],[-.6358454,-1.528901,7.6330423],[-.634503,-1.5322786,7.6206507],[-.6330673,-1.5354113,7.608205],[-.6315414,-1.5383037,7.5957117],[-.6299289,-1.5409605,7.5831769],[-.6282327,-1.5433865,7.5706061],[-.6264562,-1.5455865,7.5580047],[-.6246024,-1.5475654,7.5453777],[-.6226743,-1.549328,7.5327298],[-.6206749,-1.5508789,7.5200657],[-.618607,-1.5522229,7.5073894],[-.6164731,-1.5533647,7.494704],[-.614276,-1.5543088,7.4820131],[-.612018,-1.5550597,7.4693199],[-.6097018,-1.5556216,7.4566273],[-.6073295,-1.5559989,7.4439382],[-.6049035,-1.5561955,7.4312552],[-.6024259,-1.5562156,7.4185806],[-.5998988,-1.5560629,7.4059166],[-.5973242,-1.5557411,7.3932654],[-.594704,-1.5552539,7.3806287],[-.5920401,-1.5546047,7.3680085],[-.5893341,-1.5537969,7.3554063],[-.5865879,-1.5528337,7.3428237],[-.583803,-1.5517182,7.3302621],[-.5809811,-1.5504534,7.3177234],[-.5781238,-1.5490422,7.3052086],[-.5752323,-1.5474872,7.2927187],[-.5723081,-1.5457912,7.2802547],[-.5693526,-1.5439566,7.2678176],[-.566367,-1.5419857,7.2554085],[-.5633525,-1.5398811,7.2430283],[-.5603105,-1.5376447,7.2306778],[-.557242,-1.5352787,7.218358],[-.5541482,-1.5327851,7.2060696],[-.5510302,-1.5301659,7.1938136],[-.5478893,-1.5274229,7.1815912],[-.5447262,-1.5245578,7.1694025],[-.5415419,-1.5215722,7.1572481],[-.5383374,-1.5184675,7.1451288],[-.5351137,-1.5152454,7.1330451],[-.5318716,-1.5119071,7.1209979],[-.5286121,-1.5084541,7.1089877],[-.5253362,-1.5048875,7.0970157],[-.5220445,-1.5012086,7.085082],[-.5187379,-1.4974182,7.0731873],[-.5154172,-1.4935176,7.0613322],[-.5120831,-1.4895075,7.0495173],[-.5087366,-1.4853889,7.0377433],[-.5053783,-1.4811626,7.026011],[-.5020091,-1.4768293,7.014321],[-.4986296,-1.4723897,7.0026739],[-.4952406,-1.4678444,6.9910704],[-.4918428,-1.4631939,6.9795112],[-.4884369,-1.4584387,6.9679971],[-.4850237,-1.4535793,6.9565289],[-.4816039,-1.4486159,6.9451072],[-.4781781,-1.4435489,6.9337327],[-.474747,-1.4383784,6.9224065],[-.4713115,-1.4331048,6.9111294],[-.4678723,-1.427728,6.8999023],[-.4644299,-1.4222483,6.8887262],[-.4609853,-1.4166656,6.8776021],[-.457539,-1.4109796,6.8665306],[-.4540916,-1.4051902,6.8555127],[-.4506442,-1.3992974,6.8445499],[-.4471973,-1.3933009,6.8336434],[-.4437519,-1.3872005,6.8227945],[-.4403086,-1.3809958,6.8120042],[-.4368684,-1.3746863,6.8012742],[-.4334319,-1.3682717,6.7906056],[-.43,-1.3617512,6.78]]},{id:"ulnar-deep",name:"Deep ulnar contribution",kind:"artery",layer:"deep",from:"ulnar-deep-origin",to:"deep-ulnar",parent:"ulnar",parentAt:.53,r0:.022,r1:.022,points:[[2.3985536,-1.3953027,7.705297],[2.3970682,-1.3894108,7.7037441],[2.3955827,-1.3835187,7.7021912],[2.3940972,-1.3776265,7.7006383],[2.3926117,-1.3717341,7.6990853],[2.3911262,-1.3658418,7.6975323],[2.3896406,-1.3599493,7.6959793],[2.388155,-1.3540568,7.6944263],[2.3866694,-1.3481642,7.6928733],[2.3851838,-1.3422715,7.6913203],[2.3836984,-1.3363795,7.6897674],[2.3822129,-1.3304875,7.6882145],[2.3807274,-1.3245954,7.6866616],[2.3792419,-1.3187032,7.6851086],[2.3777564,-1.3128109,7.6835557],[2.3762708,-1.3069184,7.6820027],[2.3747852,-1.3010258,7.6804496],[2.3732996,-1.295133,7.6788966],[2.371814,-1.2892406,7.6773436],[2.3703286,-1.2833486,7.6757907],[2.3688431,-1.2774565,7.6742378],[2.3673576,-1.2715641,7.6726848],[2.365872,-1.2656715,7.6711318],[2.3643863,-1.2597787,7.6695787],[2.3629009,-1.2538866,7.6680258],[2.3614154,-1.2479945,7.6664729],[2.3599298,-1.2421021,7.6649199],[2.3584442,-1.2362096,7.6633669],[2.3569586,-1.2303169,7.6618138],[2.3554732,-1.2244248,7.6602609],[2.3539876,-1.2185326,7.658708],[2.3525021,-1.2126401,7.657155],[2.3510165,-1.2067476,7.655602],[2.349531,-1.2008552,7.654049],[2.3480455,-1.194963,7.6524961],[2.3465599,-1.1890706,7.6509431],[2.3450743,-1.1831782,7.6493901],[2.3435888,-1.1772857,7.6478371],[2.3421033,-1.1713934,7.6462841],[2.3406177,-1.165501,7.6447312],[2.3391322,-1.1596086,7.6431782],[2.3376466,-1.1537163,7.6416252],[2.3361611,-1.1478239,7.6400722],[2.3346755,-1.1419315,7.6385192],[2.33319,-1.1360391,7.6369663],[2.3317045,-1.1301469,7.6354133],[2.3302189,-1.1242544,7.6338603],[2.3287333,-1.1183619,7.6323073],[2.3272478,-1.1124695,7.6307543],[2.3257623,-1.1065773,7.6292014],[2.3242768,-1.1006851,7.6276485],[2.3227912,-1.0947924,7.6260954],[2.3213056,-1.0888999,7.6245424],[2.3198201,-1.0830076,7.6229894],[2.3183346,-1.0771156,7.6214365],[2.3168491,-1.0712232,7.6198836],[2.3153634,-1.0653305,7.6183305],[2.3138779,-1.059438,7.6167775],[2.3123923,-1.0535457,7.6152245],[2.3109069,-1.0476536,7.6136716],[2.3094215,-1.0417617,7.6121188],[2.3079358,-1.0358688,7.6105657],[2.3064502,-1.0299761,7.6090126],[2.3049646,-1.0240836,7.6074596],[2.303479,-1.0181912,7.6059066],[2.3019935,-1.012299,7.6043537],[2.3005081,-1.0064069,7.6028008],[2.2990226,-1.0005149,7.6012479],[2.2975371,-.9946228,7.599695],[2.2960515,-.9887301,7.5981419],[2.2945659,-.9828375,7.5965889],[2.2930803,-.9769449,7.5950359],[2.2915947,-.9710524,7.5934829],[2.2901092,-.96516,7.5919299],[2.2886236,-.9592675,7.5903769],[2.2871381,-.9533752,7.5888239],[2.2856526,-.9474829,7.587271],[2.2841671,-.9415907,7.585718],[2.2826816,-.9356986,7.5841651],[2.2811962,-.9298068,7.5826123],[2.2797106,-.9239142,7.5810593],[2.2782249,-.9180211,7.5795061],[2.2767392,-.9121282,7.577953],[2.2752536,-.9062357,7.5764],[2.2737682,-.9003438,7.5748471],[2.272283,-.8944528,7.5732945],[2.270797,-.8885588,7.5717411],[2.2693114,-.8826662,7.5701881],[2.2678264,-.8767757,7.5686356],[2.2663403,-.8708814,7.5670821],[2.264855,-.8649898,7.5655293],[2.2633693,-.8590967,7.5639762],[2.261884,-.8532053,7.5624234],[2.2603981,-.8473116,7.5608701],[2.2589129,-.8414206,7.5593175],[2.2574274,-.8355283,7.5577645],[2.2559415,-.8296347,7.5562113],[2.2544559,-.823742,7.5546582],[2.2529704,-.8178496,7.5531052],[2.251485,-.8119578,7.5515524],[2.25,-.8060677,7.55]]},{id:"common-0",name:"Common palmar digital artery 1",kind:"artery",layer:"superficial",from:"common-origin-0",to:"web-0",parent:"superficial-arch",parentAt:.68,r0:.027,r1:.022,points:[[.5287535,-.9806446,6.2535052],[.52887,-.9801105,6.2374732],[.5292002,-.9785969,6.2215083],[.5297171,-.9762272,6.2056543],[.530397,-.97311,6.189934],[.5312198,-.9693379,6.1743567],[.5321669,-.9649963,6.1589458],[.5332241,-.9601495,6.1436851],[.5343777,-.9548607,6.1285863],[.5356182,-.9491741,6.113628],[.5369342,-.9431407,6.0988255],[.538319,-.9367922,6.0841585],[.5397657,-.9301598,6.0696196],[.5412682,-.9232719,6.0552038],[.542821,-.9161531,6.0409058],[.5444191,-.9088268,6.0267237],[.5460589,-.9013092,6.0126464],[.5477369,-.8936162,5.9986675],[.54945,-.8857626,5.9847816],[.5511954,-.8777613,5.9709836],[.5529703,-.8696242,5.9572692],[.5547722,-.8613636,5.9436364],[.5565994,-.8529869,5.9300775],[.5584501,-.8445025,5.9165881],[.5603227,-.8359177,5.903164],[.5622156,-.8272396,5.889801],[.5641275,-.8184745,5.8764956],[.5660564,-.8096317,5.8632496],[.5680014,-.8007149,5.8500567],[.5699619,-.7917271,5.8369113],[.5719368,-.7826732,5.8238106],[.5739245,-.7735607,5.8107565],[.5759244,-.7643926,5.7977448],[.577936,-.7551704,5.7847697],[.5799585,-.7458985,5.7718299],[.5819902,-.7365841,5.7589286],[.5840315,-.7272258,5.7460569],[.5860817,-.7178267,5.7332132],[.5881392,-.7083945,5.7204017],[.5902043,-.698927,5.7076139],[.5922764,-.6894276,5.6948489],[.5943542,-.679902,5.682109],[.596438,-.670349,5.6693877],[.5985269,-.6607723,5.6566848],[.6006204,-.6511751,5.644],[.6027181,-.6415579,5.6313293],[.6048195,-.6319242,5.6186727],[.6069242,-.6222755,5.6060279],[.6090317,-.6126137,5.5933931],[.6111415,-.6029415,5.5807673],[.6132533,-.5932603,5.5681484],[.6153664,-.5835725,5.5555351],[.6174808,-.5738796,5.5429252],[.6195956,-.5641842,5.5303182],[.6217107,-.5544878,5.5177115],[.6238255,-.5447923,5.5051036],[.6259395,-.5351009,5.4924944],[.6280526,-.5254134,5.4798793],[.630164,-.5157338,5.4672589],[.6322731,-.5060649,5.4546327],[.6343802,-.4964051,5.441994],[.6364839,-.4867606,5.429346],[.6385839,-.4771333,5.4166866],[.6406805,-.4675219,5.4040089],[.6427721,-.4579331,5.3913167],[.6448581,-.4483696,5.378608],[.6469393,-.4388287,5.3658737],[.6490137,-.4293187,5.3531186],[.6510807,-.4198426,5.3403409],[.6531404,-.4104,5.3275332],[.6551918,-.4009954,5.3146944],[.6572337,-.3916346,5.3018252],[.6592651,-.3823216,5.2889229],[.6612859,-.3730573,5.2759803],[.6632951,-.3638464,5.2629946],[.665291,-.3546962,5.249966],[.6672725,-.345612,5.2368911],[.6692385,-.3365992,5.2237659],[.6711875,-.3276638,5.2105861],[.6731182,-.3188126,5.1973472],[.6750294,-.3100508,5.1840411],[.6769187,-.3013898,5.170667],[.6787839,-.2928389,5.1572198],[.6806227,-.2844091,5.1436937],[.6824324,-.2761123,5.1300831],[.6842105,-.2679606,5.1163782],[.6859537,-.2599693,5.1025711],[.6876574,-.2521585,5.0886572],[.6893171,-.2445498,5.0746298],[.6909271,-.2371689,5.0604822],[.6924828,-.230037,5.04619],[.6939754,-.2231942,5.0317542],[.6953961,-.2166812,5.0171643],[.6967349,-.2105432,5.0023993],[.6979785,-.2048422,4.9874523],[.6991102,-.1996538,4.9723177],[.7001108,-.1950668,4.956981],[.7009554,-.1911948,4.9414354],[.7016126,-.188182,4.9256885],[.7020429,-.1862093,4.9097727],[.7021983,-.1854966,4.8937586]]},{id:"digital-index-ulnar",name:"index ulnar proper digital artery",kind:"artery",layer:"superficial",from:"web-0",to:null,parent:null,parentAt:null,r0:.021,r1:.0095,points:[[.7021983,-.1854966,4.8937586],[.6693033,-.201859,4.8653369],[.6340687,-.2194196,4.8360025],[.5970287,-.2379047,4.8059639],[.5588348,-.2569822,4.7755224],[.5223172,-.275231,4.7466924],[.485591,-.2935866,4.7177811],[.4490939,-.3118249,4.6889591],[.4132633,-.3297219,4.6603971],[.3749484,-.3488432,4.6293243],[.3378437,-.3673344,4.5983882],[.3033911,-.3844674,4.5684866],[.2711539,-.4004473,4.5388493],[.2328704,-.4193026,4.499734],[.2050679,-.4327904,4.464707],[.1871603,-.440945,4.4243647],[.1900042,-.4380222,4.3760007],[.1912727,-.4354445,4.3263514],[.190543,-.4334985,4.2766167],[.1898475,-.4312576,4.2268945],[.1891826,-.4287519,4.1771805],[.1885417,-.4260454,4.1274847],[.18792,-.4231758,4.0777938],[.187315,-.4201671,4.0281098],[.1867219,-.4170594,3.9784328],[.1861399,-.4138599,3.9287618],[.1855667,-.4105861,3.8790951],[.1850012,-.4072485,3.8294339],[.1844398,-.4038764,3.7797724],[.1838815,-.4004789,3.7301138],[.1833246,-.3970676,3.6804563],[.182768,-.3936534,3.6307989],[.1822114,-.3902389,3.5811414],[.1816502,-.3868593,3.5314817],[.181084,-.3835185,3.4818198],[.180511,-.3802309,3.4321537],[.1799297,-.3770081,3.3824831],[.1793386,-.373863,3.332809],[.1787328,-.3708319,3.2831276],[.1781105,-.3679305,3.2334381],[.1774663,-.3651985,3.1837396],[.176799,-.362646,3.1340319],[.1760979,-.3603258,3.0843132],[.1753635,-.3583028,3.0345811],[.1746511,-.3568446,2.9848309],[.1737581,-.3556786,2.9350751],[.1724377,-.3546876,2.8853248],[.1710389,-.3534392,2.8355827],[.1696414,-.3517894,2.7858517],[.1683426,-.3497792,2.7361318],[.167136,-.3474339,2.686424],[.1659714,-.3448925,2.6367249],[.1648483,-.3421672,2.5870347],[.163758,-.339301,2.5373512],[.1626936,-.3363263,2.4876738],[.1616507,-.3332638,2.4380014],[.1606238,-.3301385,2.3883324],[.1596118,-.326956,2.3386669],[.1586098,-.3237389,2.2890033],[.157616,-.3204959,2.2393412],[.1566246,-.3172541,2.189679],[.1556332,-.3140248,2.1400159],[.1546392,-.3108204,2.0903515],[.1536387,-.3076594,2.0406843],[.1526307,-.3045467,1.9910137],[.1516082,-.301516,1.941339],[.1505692,-.2985769,1.8916593],[.149505,-.2957706,1.8419721],[.1484107,-.2931206,1.7922763],[.1472795,-.2906512,1.7425734],[.1460995,-.288462,1.6928581],[.1448742,-.2866239,1.643129],[.1435357,-.2851691,1.5933913],[.1420645,-.2840355,1.5436485],[.1401522,-.2814322,1.4939779],[.1379905,-.2775183,1.4444017],[.136114,-.2723094,1.3949346],[.1343639,-.2661407,1.3455717],[.1326934,-.2592933,1.2962958],[.1310914,-.2519127,1.2470945],[.1295512,-.2440631,1.1979637],[.1280574,-.2358798,1.1488861],[.1266075,-.227385,1.0998599],[.1251905,-.2186729,1.050871],[.1238019,-.2097802,1.0019135],[.1224329,-.2007809,.9529754],[.1210781,-.1917174,.9040485],[.1197342,-.1826171,.8551282],[.1183947,-.173535,.8062044],[.1170578,-.1644842,.7572743],[.1157149,-.1555386,.7083256],[.1143626,-.1467258,.6593535],[.1129914,-.1381267,.6103427],[.1115948,-.1297957,.561287],[.1101681,-.1217753,.5121804],[.1086959,-.1141965,.4630051],[.107175,-.1070899,.4137616],[.1055778,-.1006917,.3644226],[.1038938,-.095089,.3149839],[.1020335,-.0910463,.2654136],[.100078,-.0878506,.2157779]]},{id:"digital-middle-radial",name:"middle radial proper digital artery",kind:"artery",layer:"superficial",from:"web-0",to:null,parent:null,parentAt:null,r0:.021,r1:.0095,points:[[.7021983,-.1854966,4.8937586],[.7392529,-.1591824,4.8979631],[.7789343,-.129982,4.903373],[.8205471,-.0986595,4.9096691],[.861599,-.0673547,4.9162399],[.9012792,-.0369288,4.9227397],[.9409042,-.0065635,4.9292142],[.9799417,.0231562,4.935419],[1.0221297,.0548208,4.9417214],[1.0643477,.0856976,4.947308],[1.1033216,.1130101,4.951406],[1.1476974,.1416108,4.9538523],[1.1935537,.1645203,4.9504731],[1.2228504,.1561485,4.9280148],[1.2241312,.1184192,4.8939674],[1.2302834,.0840496,4.8589122],[1.2386657,.0510706,4.822398],[1.2473749,.0191853,4.7850028],[1.2563192,-.0118899,4.7469822],[1.2653366,-.042711,4.7087745],[1.2744534,-.0731834,4.6703098],[1.2836702,-.1032962,4.6315883],[1.292929,-.1332671,4.5927661],[1.30221,-.1631701,4.5538958],[1.3115178,-.1929854,4.5149656],[1.3208496,-.2227246,4.4759829],[1.3301569,-.2525747,4.437079],[1.3394435,-.2825197,4.3982436],[1.3487188,-.3125237,4.3594502],[1.3579574,-.3426819,4.320768],[1.3671234,-.3731275,4.2822948],[1.3762287,-.4038136,4.2439985],[1.3852845,-.434698,4.2058497],[1.3942292,-.4659933,4.1680118],[1.4030491,-.4977415,4.1305228],[1.4117572,-.5298914,4.0933517],[1.4203406,-.5624789,4.0565335],[1.4287041,-.5957834,4.0203133],[1.4368495,-.6297819,3.9846927],[1.4447863,-.6644328,3.9496567],[1.4524086,-.699992,3.915477],[1.4596349,-.7366339,3.882366],[1.4663609,-.7745535,3.8506228],[1.4725676,-.8137237,3.8203203],[1.477942,-.8546652,3.7923128],[1.4824148,-.8973575,3.7668329],[1.4852295,-.9427101,3.7462646],[1.4860771,-.9904434,3.731867],[1.4829023,-1.0400619,3.730866],[1.4770511,-1.0885913,3.740943],[1.4697994,-1.1329564,3.7622985],[1.4617757,-1.1753009,3.787471],[1.4533644,-1.2178887,3.8121042],[1.4446381,-1.2600929,3.8372786],[1.4356406,-1.3019655,3.8629098],[1.4264425,-1.3434946,3.8890224],[1.4170526,-1.3846746,3.9156151],[1.4075128,-1.4254973,3.9427006],[1.3978287,-1.4659498,3.9702863],[1.388024,-1.5060117,3.9983939],[1.3781066,-1.5456571,4.0270464],[1.3680883,-1.5848677,4.0562587],[1.3579813,-1.6235802,4.0860961],[1.3477927,-1.6617726,4.1165704],[1.3375355,-1.6993349,4.1477939],[1.3272151,-1.7362379,4.1797761],[1.3168476,-1.7723187,4.2126647],[1.3064417,-1.8075108,4.2464919],[1.2960202,-1.8415824,4.2814432],[1.2856091,-1.874311,4.3176518],[1.2752377,-1.9054752,4.3552353],[1.2650153,-1.9340599,4.3948318],[1.2551004,-1.9586144,4.4371274],[1.2454271,-1.9811369,4.4805968],[1.2360017,-2.0017384,4.5250813],[1.2265416,-2.0254049,4.5679669],[1.2170801,-2.0523283,4.608914],[1.2078453,-2.0815667,4.6482801],[1.1988128,-2.1128226,4.686135],[1.1898942,-2.1452622,4.7229962],[1.1810882,-2.1787642,4.7589292],[1.1723669,-2.2130291,4.7941563],[1.1637161,-2.2478957,4.8288062],[1.1551251,-2.2832576,4.862966],[1.1465767,-2.3189629,4.8967773],[1.1380674,-2.3549764,4.9302702],[1.12958,-2.3911626,4.963582],[1.1211113,-2.4274962,4.9967383],[1.1126428,-2.4638319,5.029892],[1.10417,-2.5001342,5.0630805],[1.0956804,-2.5363047,5.0964095],[1.0871651,-2.5722653,5.129958],[1.0786176,-2.6079571,5.1637833],[1.0700207,-2.6432169,5.1980445],[1.0613711,-2.6780109,5.2327722],[1.0526433,-2.7120332,5.2682301],[1.0438354,-2.7452147,5.3044568],[1.0349141,-2.7770519,5.3418447],[1.0258758,-2.8072442,5.3805457],[1.016664,-2.8339133,5.4216875],[1.0073836,-2.8587796,5.4639604]]},{id:"common-1",name:"Common palmar digital artery 2",kind:"artery",layer:"superficial",from:"common-origin-1",to:"web-1",parent:"superficial-arch",parentAt:.4,r0:.027,r1:.022,points:[[1.5707293,-.840568,6.2696566],[1.5708693,-.8401594,6.2568121],[1.5712906,-.8389292,6.244032],[1.5719919,-.8368819,6.2313666],[1.5729661,-.834038,6.2188749],[1.5742015,-.8304315,6.2066061],[1.5756832,-.8261057,6.1945965],[1.5773926,-.8211153,6.1828834],[1.5793119,-.8155121,6.1714782],[1.5814203,-.8093568,6.1604003],[1.5837,-.8027015,6.1496478],[1.5861339,-.7955962,6.139216],[1.5887028,-.7880966,6.1291084],[1.5913943,-.780239,6.1193045],[1.5941949,-.772063,6.1097928],[1.5970926,-.7636035,6.1005601],[1.6000761,-.7548936,6.0915942],[1.603136,-.7459606,6.0828807],[1.606265,-.7368258,6.0744026],[1.6094559,-.7275104,6.066146],[1.6127023,-.7180328,6.0580977],[1.6159988,-.7084091,6.0502447],[1.6193405,-.6986535,6.0425748],[1.622723,-.6887786,6.0350764],[1.6261421,-.6787969,6.0277399],[1.629594,-.6687195,6.0205556],[1.6330766,-.6585526,6.0135121],[1.6365872,-.6483038,6.0066005],[1.6401235,-.6379801,5.9998121],[1.6436833,-.6275875,5.9931389],[1.6472634,-.6171359,5.9865761],[1.6508625,-.6066287,5.9801155],[1.65448,-.5960679,5.9737489],[1.6581144,-.5854578,5.9674699],[1.6617626,-.5748071,5.9612757],[1.6654245,-.5641166,5.9551587],[1.6690997,-.5533874,5.9491126],[1.6727862,-.5426251,5.9431336],[1.6764825,-.5318342,5.9372178],[1.6801891,-.5210132,5.9313583],[1.6839045,-.5101666,5.9255519],[1.6876272,-.4992986,5.9197951],[1.6913578,-.4884077,5.914082],[1.6950946,-.4774985,5.9084098],[1.698837,-.4665728,5.9027747],[1.7025851,-.4556307,5.8971719],[1.7063374,-.4446764,5.891599],[1.7100938,-.43371,5.8860516],[1.7138538,-.4227332,5.8805261],[1.7176164,-.4117487,5.8750196],[1.7213815,-.400757,5.8695282],[1.7251484,-.3897601,5.8640486],[1.7289166,-.3787593,5.8585773],[1.7326854,-.3677567,5.8531111],[1.7364546,-.356753,5.8476463],[1.7402235,-.3457501,5.8421797],[1.7439912,-.3347507,5.8367083],[1.7477583,-.3237532,5.831227],[1.751523,-.3127625,5.8257339],[1.7552851,-.3017797,5.8202251],[1.7590448,-.2908036,5.8146955],[1.7628002,-.2798401,5.8091432],[1.7665513,-.2688892,5.8035635],[1.7702982,-.2579507,5.7979509],[1.7740387,-.2470308,5.7923036],[1.7777725,-.2361304,5.7866164],[1.7815002,-.2252476,5.7808824],[1.7852192,-.2143904,5.7750998],[1.7889285,-.2035618,5.7692635],[1.7926288,-.1927591,5.7633652],[1.7963182,-.1819884,5.7574008],[1.7999946,-.1712555,5.7513654],[1.8036569,-.1605639,5.7452526],[1.8073044,-.1499154,5.739054],[1.8109363,-.1393126,5.7327609],[1.8145493,-.1287649,5.7263679],[1.8181415,-.1182778,5.7198662],[1.8217108,-.1078577,5.7132466],[1.8252547,-.0975118,5.7064987],[1.8287703,-.0872483,5.6996117],[1.8322545,-.0770767,5.6925735],[1.8357034,-.067008,5.6853712],[1.8391127,-.0570549,5.6779906],[1.8424772,-.0472326,5.6704166],[1.8457909,-.0375588,5.6626328],[1.8490465,-.0280544,5.6546215],[1.8522356,-.0187441,5.6463641],[1.8553508,-.0096497,5.6378334],[1.8583794,-8082e-7,5.6290096],[1.861306,.0077356,5.6198748],[1.8641182,.0159457,5.6103928],[1.8667938,.0237566,5.6005509],[1.8693131,.0311116,5.5903161],[1.8716478,.0379273,5.5796812],[1.8737702,.0441235,5.5686263],[1.8756469,.0496023,5.5571559],[1.8772429,.0542617,5.5452904],[1.8785244,.0580027,5.5330682],[1.879461,.060737,5.5205518],[1.8800301,.0623986,5.5078262],[1.8802203,.0629537,5.494992]]},{id:"digital-middle-ulnar",name:"middle ulnar proper digital artery",kind:"artery",layer:"superficial",from:"web-1",to:null,parent:null,parentAt:null,r0:.021,r1:.0095,points:[[1.8802203,.0629537,5.494992],[1.8538194,.0705357,5.4575012],[1.825013,.0797662,5.4179786],[1.794565,.0901215,5.3770696],[1.7652396,.1003748,5.3380732],[1.7358752,.1106895,5.299094],[1.7069905,.1206754,5.2605199],[1.6767448,.1306981,5.2195013],[1.6475785,.1395655,5.1787934],[1.6216024,.1462468,5.1407801],[1.5925937,.1507335,5.0940287],[1.5729763,.1477228,5.0536738],[1.5693128,.1244127,5.0136618],[1.5825075,.087102,4.9838285],[1.5907452,.0541034,4.9479637],[1.5990471,.0221705,4.9111007],[1.6076787,-.0086554,4.873378],[1.616487,-.0388682,4.8352017],[1.6253772,-.0687933,4.79682],[1.6343623,-.0983812,4.758199],[1.6434424,-.1276257,4.7193407],[1.6525555,-.1567551,4.6804027],[1.6616954,-.1857936,4.641401],[1.6708605,-.2147411,4.6023401],[1.6800438,-.2436268,4.5632374],[1.6892032,-.2726088,4.5242001],[1.6983437,-.3016664,4.4852151],[1.7074712,-.3307783,4.4462667],[1.7165579,-.360045,4.4074254],[1.7255741,-.3895744,4.368767],[1.7345284,-.4193313,4.3302694],[1.743431,-.4492799,4.2919077],[1.7522199,-.4796295,4.253837],[1.7608814,-.5104212,4.2160934],[1.7694261,-.5416129,4.1786528],[1.7778451,-.5732268,4.1415384],[1.7860364,-.6055691,4.1050076],[1.794,-.6386217,4.0690656],[1.8017381,-.6723578,4.0337145],[1.8091661,-.7069893,3.9991739],[1.8161698,-.7427825,3.9657452],[1.822656,-.7798991,3.9336959],[1.828587,-.8183642,3.903148],[1.8336737,-.8586588,3.8749183],[1.8378823,-.9006805,3.8491337],[1.8404773,-.9452875,3.8280416],[1.8413464,-.9921447,3.8121067],[1.8393905,-1.0410763,3.8061712],[1.8345995,-1.0901257,3.8102306],[1.8258051,-1.1362509,3.8251435],[1.8144442,-1.1790128,3.8474358],[1.8025825,-1.2209109,3.8708263],[1.7902722,-1.2619594,3.8955553],[1.7780945,-1.3030509,3.9202723],[1.7658457,-1.3438389,3.9454519],[1.7535042,-1.3842799,3.9711415],[1.7410836,-1.4243834,3.9973168],[1.7285866,-1.4641463,4.0239719],[1.7160137,-1.5035471,4.0511239],[1.7033664,-1.5425763,4.0787733],[1.6906418,-1.5811928,4.1069611],[1.67784,-1.6193768,4.1356991],[1.6649567,-1.6570669,4.1650449],[1.6519903,-1.6942208,4.1950298],[1.6389376,-1.7307781,4.2257051],[1.6257929,-1.7666383,4.2571514],[1.6125572,-1.8017463,4.2893997],[1.5992167,-1.8358866,4.3226261],[1.5857792,-1.8690098,4.3568321],[1.5722245,-1.9006703,4.3923399],[1.5585673,-1.9307932,4.4291418],[1.544651,-1.9579046,4.4680933],[1.530611,-1.9819804,4.508968],[1.5169978,-2.0028887,4.5516611],[1.5039112,-2.0225958,4.5951091],[1.4918975,-2.0469093,4.6364724],[1.4804543,-2.0739955,4.6762584],[1.4690194,-2.1034145,4.7143495],[1.4577729,-2.1344705,4.7511811],[1.4467255,-2.1667676,4.7869942],[1.4358255,-2.1999577,4.8220266],[1.4250632,-2.2339256,4.85635],[1.4144011,-2.2684272,4.890168],[1.4038359,-2.3034267,4.9235025],[1.3933356,-2.3387439,4.95652],[1.3828966,-2.3743559,4.9892395],[1.3724935,-2.410135,5.0217877],[1.3621162,-2.4460337,5.0542129],[1.3517402,-2.481936,5.0866333],[1.3413516,-2.5177805,5.1191137],[1.3309374,-2.5535084,5.1517149],[1.3204738,-2.589008,5.1845485],[1.3099551,-2.6242471,5.2176429],[1.2993444,-2.6590445,5.2511712],[1.2886379,-2.6933766,5.2851526],[1.277782,-2.7269353,5.3198442],[1.266768,-2.7596404,5.3552926],[1.2555237,-2.791022,5.3918505],[1.2440159,-2.8207381,5.4296943],[1.232039,-2.8469411,5.4698866],[1.2198621,-2.8714267,5.51112]]},{id:"digital-ring-radial",name:"ring radial proper digital artery",kind:"artery",layer:"superficial",from:"web-1",to:null,parent:null,parentAt:null,r0:.021,r1:.0095,points:[[1.8802203,.0629537,5.494992],[1.9210012,.06647,5.502616],[1.9651629,.0718208,5.5120659],[2.0075923,.0775046,5.5215651],[2.0496138,.0829698,5.5308461],[2.0943731,.0877696,5.5399416],[2.135109,.0899529,5.5465288],[2.1806548,.0852846,5.5483933],[2.2052753,.0597185,5.5318],[2.2088682,.0247218,5.5051893],[2.2188831,-.0084022,5.4791892],[2.2302333,-.040858,5.4524643],[2.2419553,-.0725575,5.4250047],[2.2539608,-.1036552,5.396982],[2.2660548,-.1345443,5.368768],[2.2782605,-.1651777,5.3403212],[2.2905485,-.1956123,5.3117032],[2.3028965,-.2258963,5.2829567],[2.3152791,-.2561057,5.2541295],[2.3276728,-.2862765,5.2252698],[2.3400546,-.3164548,5.1964236],[2.352417,-.3466712,5.1676049],[2.3647571,-.3769317,5.1388206],[2.3770402,-.4073098,5.1101369],[2.389253,-.437834,5.0815791],[2.4013839,-.468531,5.0531717],[2.4134346,-.499396,5.0249132],[2.4253549,-.5305279,4.9968939],[2.437137,-.561941,4.9691274],[2.4487605,-.5936701,4.9416578],[2.460226,-.625711,4.914486],[2.4714416,-.6582176,4.8877665],[2.4824005,-.6911889,4.8615133],[2.4930717,-.724668,4.8357908],[2.5034369,-.7586686,4.8106306],[2.5132976,-.7934519,4.7863595],[2.5226327,-.8290138,4.7630211],[2.5313078,-.8654804,4.7408615],[2.5391982,-.9029394,4.7201065],[2.5459456,-.9416426,4.7013276],[2.5511327,-.9818289,4.6854636],[2.5537132,-1.0239659,4.6746863],[2.5528911,-1.06725,4.6711097],[2.5455002,-1.1082129,4.6828353],[2.5345738,-1.1455129,4.7026821],[2.5219146,-1.179874,4.7260813],[2.5081507,-1.2126674,4.7512422],[2.4941893,-1.2461494,4.7753229],[2.4798474,-1.2793958,4.7995181],[2.465185,-1.3122716,4.8240257],[2.4502589,-1.3448129,4.8488185],[2.4351005,-1.3770182,4.8739082],[2.4197465,-1.408862,4.8993369],[2.4042105,-1.4403415,4.925108],[2.3885222,-1.4714053,4.9512862],[2.3726895,-1.5020459,4.9778743],[2.3567335,-1.5321919,5.0049487],[2.3406601,-1.5618334,5.0325069],[2.3244901,-1.5908648,5.0606507],[2.3082301,-1.6192709,5.0893762],[2.2919058,-1.6468896,5.1188211],[2.2755272,-1.6736915,5.148985],[2.2591347,-1.6994135,5.1800623],[2.2427482,-1.7239854,5.2120678],[2.2264486,-1.7469603,5.2452705],[2.2102962,-1.7681098,5.2797337],[2.1945442,-1.7862857,5.3160273],[2.1792509,-1.8014408,5.3538784],[2.1647588,-1.8120138,5.3935115],[2.1506274,-1.8205202,5.4338182],[2.1356908,-1.8318467,5.4731235],[2.1205575,-1.8450173,5.5117755],[2.1057477,-1.860629,5.5496246],[2.0910837,-1.8778853,5.5868232],[2.0765026,-1.8961924,5.6235449],[2.0620163,-1.9154667,5.6598082],[2.0476165,-1.9355493,5.6956657],[2.0332926,-1.956292,5.7311763],[2.0190403,-1.9776239,5.7663644],[2.0048404,-1.9993688,5.8013198],[1.9906857,-2.0214671,5.8360741],[1.9765648,-2.0438137,5.8706819],[1.962475,-2.066384,5.905156],[1.9484063,-2.0891063,5.9395393],[1.9343587,-2.1119773,5.9738327],[1.920313,-2.1348586,6.0081198],[1.9062679,-2.157741,6.0424064],[1.8922104,-2.1805303,6.07675],[1.8781401,-2.2032211,6.1111533],[1.8640466,-2.2257368,6.1456621],[1.8499281,-2.2480611,6.1802854],[1.8357647,-2.27003,6.2151162],[1.8215551,-2.2916207,6.2501637],[1.8072821,-2.3126701,6.2855141],[1.7929434,-2.3331226,6.3211869],[1.7785243,-2.3527827,6.357269],[1.76402,-2.3714983,6.3938103],[1.7494133,-2.3889941,6.4309231],[1.7347001,-2.404875,6.4687165],[1.7198673,-2.4177438,6.5075634],[1.704997,-2.4293261,6.5468215]]},{id:"common-2",name:"Common palmar digital artery 3",kind:"artery",layer:"superficial",from:"common-origin-2",to:"web-2",parent:"superficial-arch",parentAt:.12,r0:.027,r1:.022,points:[[2.491136,-.9189833,6.7261032],[2.4912556,-.9187728,6.7157682],[2.4916241,-.9181241,6.7054563],[2.4922553,-.917013,6.6951961],[2.493161,-.9154186,6.6850213],[2.49435,-.9133255,6.6749683],[2.4958277,-.910724,6.6650754],[2.4975955,-.9076121,6.6553805],[2.499651,-.9039935,6.6459167],[2.5019854,-.899884,6.636724],[2.5045871,-.8953041,6.6278303],[2.5074406,-.8902808,6.6192589],[2.510528,-.8848457,6.6110266],[2.5138304,-.8790322,6.6031418],[2.5173272,-.8728765,6.5956089],[2.5209981,-.8664142,6.5884261],[2.5248255,-.8596764,6.581584],[2.5287917,-.8526943,6.5750719],[2.5328806,-.8454964,6.5688768],[2.5370762,-.8381103,6.5629854],[2.5413663,-.8305582,6.557381],[2.5457398,-.822859,6.5520465],[2.5501866,-.8150308,6.5469658],[2.554698,-.807089,6.5421231],[2.5592662,-.7990472,6.5375031],[2.5638844,-.7909173,6.5330912],[2.5685468,-.7827095,6.5288735],[2.5732485,-.7744328,6.5248368],[2.5779845,-.7660954,6.5209691],[2.5827499,-.7577065,6.5172596],[2.5875428,-.7492692,6.5136963],[2.5923602,-.7407886,6.5102688],[2.5971996,-.7322693,6.5069678],[2.6020588,-.7237152,6.5037841],[2.6069342,-.7151325,6.5007104],[2.6118243,-.706524,6.4977385],[2.6167288,-.6978901,6.4948601],[2.6216464,-.6892333,6.4920684],[2.626574,-.6805587,6.4893574],[2.631511,-.6718676,6.4867207],[2.6364576,-.6631597,6.4841516],[2.6414123,-.6544374,6.4816448],[2.6463726,-.6457053,6.4791954],[2.6513399,-.6369609,6.4767974],[2.6563131,-.628206,6.4744457],[2.66129,-.6194448,6.4721364],[2.6662716,-.6106752,6.4698638],[2.6712571,-.6018987,6.4676235],[2.676245,-.593118,6.4654115],[2.6812358,-.5843323,6.463223],[2.6862287,-.5755428,6.4610537],[2.691223,-.5667508,6.4588995],[2.6962186,-.5579566,6.456756],[2.7012146,-.5491616,6.4546191],[2.7062113,-.5403655,6.4524844],[2.7112075,-.5315702,6.4503479],[2.7162028,-.5227764,6.4482052],[2.7211977,-.5139834,6.4460517],[2.7261905,-.5051941,6.4438834],[2.7311808,-.4964092,6.4416957],[2.7361697,-.4876268,6.4394833],[2.7411547,-.4788511,6.4372422],[2.7461351,-.4700837,6.4349675],[2.7511128,-.4613209,6.4326529],[2.7560849,-.4525681,6.4302938],[2.7610503,-.4438271,6.4278849],[2.7660089,-.435098,6.4254198],[2.7709613,-.4263798,6.4228913],[2.7759042,-.4176782,6.4202939],[2.7808365,-.4089954,6.4176203],[2.7857569,-.4003336,6.414863],[2.7906658,-.3916919,6.4120125],[2.7955606,-.3830753,6.4090606],[2.8004383,-.3744886,6.4059983],[2.8052967,-.3659357,6.4028151],[2.8101334,-.3574213,6.3994998],[2.8149453,-.3489504,6.3960402],[2.8197288,-.3405295,6.3924229],[2.8244798,-.3321659,6.3886333],[2.8291933,-.3238683,6.3846558],[2.8338632,-.3156474,6.3804729],[2.8384824,-.3075158,6.3760662],[2.8430424,-.2994884,6.3714155],[2.8475328,-.2915835,6.3664991],[2.8519441,-.2838179,6.3612911],[2.8562616,-.2762174,6.355767],[2.8604662,-.2688157,6.3499041],[2.8645402,-.2616437,6.3436742],[2.8684615,-.2547407,6.3370509],[2.8722011,-.2481576,6.3300168],[2.8757325,-.2419408,6.3225489],[2.8790209,-.2361519,6.3146435],[2.882034,-.2308477,6.3062995],[2.8847384,-.2260869,6.2975333],[2.8871046,-.2219215,6.2883747],[2.8891087,-.2183934,6.2788702],[2.8907364,-.215528,6.2690741],[2.8919824,-.2133346,6.2590512],[2.8928517,-.2118043,6.248867],[2.893358,-.2109129,6.2385832],[2.8935218,-.2106247,6.2282451]]},{id:"digital-ring-ulnar",name:"ring ulnar proper digital artery",kind:"artery",layer:"superficial",from:"web-2",to:null,parent:null,parentAt:null,r0:.021,r1:.0095,points:[[2.8935218,-.2106247,6.2282451],[2.8724144,-.1926232,6.194941],[2.8495182,-.1724245,6.1598655],[2.8252762,-.1505726,6.1234574],[2.8007095,-.1281418,6.0870096],[2.7770789,-.1064336,6.0521578],[2.7533962,-.0846612,6.0172543],[2.73001,-.0632531,5.9826444],[2.7062719,-.0417401,5.9471735],[2.681291,-.0195201,5.9091895],[2.6582003,378e-6,5.8730772],[2.6375395,.0172915,5.8393711],[2.6121964,.0356715,5.7943223],[2.594577,.0436109,5.7554299],[2.5904179,.0275096,5.7185572],[2.6035498,-.011834,5.6954753],[2.6139886,-.0470567,5.6665594],[2.6244518,-.0810225,5.6357824],[2.6354643,-.1141164,5.6042562],[2.6468354,-.1466338,5.5722572],[2.658391,-.1788609,5.5400353],[2.670111,-.2108297,5.5076143],[2.6819747,-.2425719,5.4750233],[2.6939269,-.2741835,5.4423379],[2.7059569,-.3056831,5.4095728],[2.7179949,-.3371955,5.3768231],[2.7300405,-.368719,5.3440898],[2.7420893,-.4002685,5.3113769],[2.7540979,-.4319152,5.2787457],[2.7660222,-.4637387,5.2462567],[2.7778637,-.4957366,5.2139087],[2.7896274,-.5278989,5.1816954],[2.8012166,-.5603913,5.1497516],[2.8126206,-.5932277,5.1180934],[2.8238418,-.6263994,5.0867219],[2.834831,-.659982,5.0557076],[2.845445,-.6941934,5.0252551],[2.8556784,-.7290227,4.9953808],[2.8655596,-.7644166,4.9660503],[2.8747972,-.800758,4.9376956],[2.8832937,-.8381375,4.9104724],[2.8908292,-.876749,4.8847376],[2.8973219,-.9165962,4.8606431],[2.9021323,-.9581628,4.8392345],[2.9048644,-1.0014781,4.8212425],[2.9043483,-1.0467909,4.8086834],[2.8997146,-1.0931663,4.8037754],[2.8894784,-1.1384386,4.8107182],[2.8747065,-1.1801223,4.8263212],[2.8554496,-1.2156676,4.8503313],[2.8356859,-1.2503677,4.8751296],[2.8157355,-1.284901,4.9000289],[2.7956354,-1.3191478,4.9252004],[2.775372,-1.3530681,4.950684],[2.754967,-1.3866372,4.9765126],[2.7344217,-1.4198386,5.0027045],[2.7137472,-1.452658,5.029274],[2.6929452,-1.4850554,5.0562575],[2.6720201,-1.517017,5.0836635],[2.6509707,-1.5484769,5.1115497],[2.6298003,-1.5794166,5.1399229],[2.6085048,-1.6097351,5.1688658],[2.5870858,-1.6393842,5.1984057],[2.5655396,-1.6682287,5.2286413],[2.5438661,-1.6961319,5.2596549],[2.5220705,-1.7229787,5.2915104],[2.5001483,-1.7483904,5.3244313],[2.4781312,-1.7722795,5.358417],[2.4559898,-1.793627,5.3939541],[2.4337948,-1.8121745,5.4310237],[2.4117759,-1.8246435,5.4705665],[2.3906313,-1.8329737,5.5117184],[2.372468,-1.8446322,5.5534773],[2.3556342,-1.8584791,5.5951375],[2.3382864,-1.8750962,5.6355409],[2.3210535,-1.8934723,5.6752348],[2.3040051,-1.9132266,5.714345],[2.287093,-1.9340429,5.752959],[2.2703173,-1.9558397,5.7910898],[2.2536484,-1.9783419,5.8288547],[2.2370822,-2.0014933,5.8662726],[2.2205831,-2.0250457,5.9034681],[2.2041471,-2.0489671,5.9404559],[2.1877597,-2.0731672,5.9772838],[2.1714098,-2.0975783,6.013989],[2.1550931,-2.1221731,6.0505862],[2.1387812,-2.1467964,6.0871663],[2.1224687,-2.1714191,6.1237466],[2.1061376,-2.1959444,6.1603839],[2.089784,-2.2203514,6.1970899],[2.0733943,-2.2445638,6.233909],[2.0569525,-2.2684924,6.2708909],[2.0404398,-2.2920156,6.308098],[2.0238333,-2.314994,6.3456031],[2.0071268,-2.3373681,6.3834292],[1.9902839,-2.3588651,6.4216985],[1.9733041,-2.379426,6.4604197],[1.9561348,-2.3985654,6.4997803],[1.9387689,-2.4160613,6.5398231],[1.9211028,-2.43023,6.5809981],[1.9033043,-2.442643,6.6227079]]},{id:"digital-pinky-radial",name:"pinky radial proper digital artery",kind:"artery",layer:"superficial",from:"web-2",to:null,parent:null,parentAt:null,r0:.021,r1:.0095,points:[[2.8935218,-.2106247,6.2282451],[2.9179524,-.222508,6.2355992],[2.9441919,-.2345998,6.2439419],[2.971697,-.2468376,6.2529766],[2.9983846,-.2584893,6.2618897],[3.0249144,-.2700127,6.2707896],[3.0511845,-.2815061,6.2795476],[3.0781082,-.2935329,6.2883596],[3.1055829,-.3062899,6.2970316],[3.130917,-.3188002,6.3045335],[3.1573849,-.3332632,6.3114494],[3.1831393,-.3504039,6.3161487],[3.2014434,-.3703585,6.3143696],[3.2059668,-.3952584,6.3009084],[3.2094071,-.4207316,6.2856154],[3.2156575,-.4462159,6.2710752],[3.2223578,-.4712394,6.2559506],[3.229479,-.4958122,6.240284],[3.2367106,-.5202662,6.2244845],[3.2440805,-.5445687,6.2085158],[3.2516004,-.5687027,6.1923621],[3.2592165,-.59273,6.1760943],[3.2668506,-.6167431,6.159815],[3.274528,-.6407119,6.1434903],[3.2822648,-.6646163,6.1270992],[3.2899872,-.6885462,6.1107388],[3.2976751,-.7125263,6.0944358],[3.3053522,-.7365275,6.0781587],[3.3130149,-.7605542,6.0619122],[3.3205917,-.784692,6.0457909],[3.328089,-.8089323,6.0297869],[3.3355222,-.8332572,6.0138812],[3.3428576,-.8577033,5.9981173],[3.3500473,-.8823235,5.9825569],[3.3570906,-.9071166,5.9672039],[3.3639904,-.9320737,5.9520591],[3.3706766,-.9572651,5.9372072],[3.3771303,-.9827021,5.922672],[3.3833101,-1.0084179,5.9085152],[3.3892045,-1.0344146,5.8947536],[3.3946606,-1.0608013,5.8815694],[3.3996533,-1.0875775,5.8689993],[3.4041175,-1.1147681,5.8571388],[3.4078476,-1.1424624,5.8462433],[3.4106245,-1.1707281,5.8365738],[3.4118142,-1.1996819,5.8290213],[3.4114202,-1.2291744,5.8234373],[3.4065802,-1.2584693,5.8248449],[3.3959881,-1.2842158,5.8360005],[3.3836374,-1.3062616,5.8519938],[3.3701774,-1.3242148,5.8719321],[3.3566302,-1.3426771,5.8913067],[3.3429433,-1.361299,5.9104332],[3.3291213,-1.3796487,5.9297252],[3.3151696,-1.3977502,5.949158],[3.30111,-1.4155969,5.9687474],[3.2869474,-1.4331692,5.9885095],[3.2726901,-1.4504567,6.0084554],[3.2583428,-1.4674206,6.0286124],[3.2439095,-1.4840503,6.0489855],[3.2293925,-1.5002879,6.0696136],[3.2147953,-1.5161214,6.0904982],[3.20012,-1.5314656,6.1116898],[3.1853704,-1.5462937,6.1331958],[3.1705505,-1.5604904,6.1550756],[3.1556679,-1.5739737,6.1773593],[3.1407324,-1.5866052,6.2001039],[3.1257695,-1.5981299,6.2234029],[3.1108043,-1.6084648,6.2472623],[3.0959258,-1.6166553,6.2719731],[3.0811938,-1.6220673,6.2975363],[3.0672125,-1.625341,6.323857],[3.0541519,-1.6264713,6.3508454],[3.041275,-1.6287274,6.3778412],[3.0285513,-1.6320499,6.4048046],[3.0156578,-1.6362092,6.4315677],[3.0026551,-1.6410879,6.458159],[2.989563,-1.6464042,6.4846208],[2.9763717,-1.6521218,6.5109501],[2.9630714,-1.6581418,6.537157],[2.949657,-1.6644186,6.5632451],[2.9361258,-1.6709228,6.589217],[2.9224691,-1.6775985,6.6150794],[2.9086862,-1.6844351,6.6408328],[2.8947564,-1.6913581,6.6664837],[2.8806773,-1.6983602,6.6920315],[2.8664302,-1.7053982,6.717476],[2.8520113,-1.7124639,6.7428159],[2.837408,-1.7195294,6.7680501],[2.8226016,-1.7265646,6.7931739],[2.8075731,-1.7335347,6.818184],[2.7922893,-1.7403977,6.8430685],[2.7767384,-1.7471344,6.8678217],[2.7608684,-1.7536805,6.8924228],[2.7446745,-1.7600253,6.9168651],[2.7280701,-1.7660613,6.9411091],[2.7110421,-1.7717643,6.9651403],[2.6934556,-1.7769578,6.9888811],[2.6752504,-1.7815221,7.0122814],[2.6560034,-1.7847801,7.0350525],[2.6362647,-1.7874053,7.0574909]]},{id:"radialis-indicis",name:"Radialis indicis and radial index digital artery",kind:"artery",layer:"superficial",from:"deep-radial",to:null,parent:null,parentAt:null,r0:.023,r1:.0095,points:[[-.56,-1.1254077,7.6],[-.5527006,-1.1110493,7.5348246],[-.5451718,-1.0962353,7.4678985],[-.5374285,-1.0809954,7.3993355],[-.5294856,-1.0653591,7.3292496],[-.521358,-1.0493562,7.2577547],[-.5130607,-1.0330162,7.1849646],[-.5046086,-1.0163688,7.1109932],[-.4960166,-.9994436,7.0359544],[-.4872997,-.9822703,6.9599621],[-.4784727,-.9648784,6.8831303],[-.4695506,-.9472978,6.8055727],[-.4605484,-.9295579,6.7274032],[-.4521507,-.9130086,6.6545458],[-.4437324,-.8964178,6.5815544],[-.4352819,-.8797633,6.5083179],[-.4268111,-.8630683,6.4349261],[-.4183317,-.8463562,6.3614688],[-.4098554,-.8296505,6.2880356],[-.4013941,-.8129744,6.2147164],[-.3929595,-.7963513,6.141601],[-.3845634,-.7798047,6.0687792],[-.3762175,-.7633578,5.9963406],[-.3679336,-.747034,5.9243752],[-.3597234,-.7308566,5.8529726],[-.3515988,-.7148492,5.7822227],[-.3424011,-.6967293,5.7019984],[-.3332754,-.6787536,5.6222409],[-.3243161,-.6611082,5.5437525],[-.3155412,-.6438292,5.4666722],[-.3069691,-.6269527,5.3911387],[-.2986178,-.6105149,5.3172909],[-.2905057,-.5945519,5.2452674],[-.2826509,-.5790997,5.1752072],[-.2750715,-.5641946,5.1072491],[-.2677858,-.5498727,5.0415318],[-.2608119,-.53617,4.9781941],[-.2512875,-.5174681,4.8908329],[-.2412643,-.4978076,4.7974624],[-.2323176,-.4802846,4.7123058],[-.2245318,-.4650668,4.6360075],[-.2179913,-.452322,4.5692119],[-.2127807,-.4422179,4.5125636],[-.2089843,-.4349222,4.466707],[-.205572,-.4288963,4.3947243],[-.2052506,-.428753,4.3198862],[-.2040703,-.4256882,4.2449567],[-.2029425,-.4219911,4.1700526],[-.2018536,-.4178399,4.0951801],[-.2007926,-.4133637,4.0203155],[-.199752,-.4086551,3.9454698],[-.1987274,-.4037616,3.8706352],[-.1977139,-.3987411,3.7958087],[-.1967061,-.3936546,3.7209865],[-.1957003,-.3885418,3.6461665],[-.1946941,-.3834303,3.571346],[-.1936807,-.3783938,3.4965208],[-.1926567,-.3734676,3.421688],[-.1916181,-.3686973,3.3468455],[-.1905577,-.3641558,3.2719894],[-.1894665,-.3599374,3.1971146],[-.1883359,-.356131,3.1222188],[-.1871477,-.3528653,3.0472973],[-.1859833,-.3506725,2.972338],[-.18425,-.3491076,2.8973736],[-.1820771,-.3472892,2.8224261],[-.1799487,-.3445959,2.7475036],[-.1780137,-.3411322,2.6726072],[-.1761651,-.3372047,2.5977317],[-.1743834,-.3329381,2.5228727],[-.1726497,-.3284386,2.4480264],[-.1709513,-.3237763,2.3731892],[-.1692788,-.3190034,2.2983584],[-.1676228,-.3141716,2.2235309],[-.1659719,-.3093449,2.1487031],[-.164317,-.3045747,2.073872],[-.1626502,-.2999055,1.9990343],[-.1609603,-.2954014,1.9241872],[-.1592328,-.291146,1.8493266],[-.1574495,-.2872392,1.7744481],[-.1555891,-.2838167,1.6995488],[-.1536302,-.2811562,1.6246186],[-.1514424,-.2794402,1.5496698],[-.1483542,-.2753802,1.4748489],[-.1451264,-.2683454,1.4002534],[-.1421993,-.2590003,1.3258947],[-.1393996,-.2482188,1.2517257],[-.136703,-.2363981,1.1777109],[-.134086,-.22383,1.1038165],[-.1315311,-.2107243,1.0300132],[-.1290198,-.1972917,.9562672],[-.1265376,-.183697,.8825498],[-.1240728,-.1700724,.8088376],[-.1216141,-.1565445,.735106],[-.1191481,-.1432719,.6613309],[-.1166564,-.1304667,.5874722],[-.1141223,-.1183317,.5135026],[-.1115233,-.1071372,.4393877],[-.1088264,-.0972805,.3650869],[-.1059725,-.0894608,.2905512],[-.1028867,-.0845441,.2157779]]},{id:"fifth-ulnar",name:"Ulnar border digital artery of fifth digit",kind:"artery",layer:"superficial",from:"superficial-ulnar",to:null,parent:null,parentAt:null,r0:.021,r1:.009,points:[[2.62,-1.0798118,7.12],[2.6433501,-1.0604528,7.1021903],[2.6675891,-1.0400497,7.0837942],[2.6926373,-1.0186962,7.0648644],[2.7184148,-.9964862,7.0454536],[2.7448417,-.9735135,7.0256144],[2.7718381,-.9498719,7.0053996],[2.7993241,-.9256552,6.9848617],[2.82722,-.9009572,6.9640536],[2.8552394,-.8760554,6.9431815],[2.8812308,-.8528932,6.9238388],[2.9073704,-.8295569,6.9043985],[2.9335973,-.806118,6.8849005],[2.9598508,-.7826479,6.8653849],[2.98607,-.759218,6.845892],[3.0121942,-.7358998,6.8264617],[3.0381626,-.7127645,6.8071342],[3.0639144,-.6898836,6.7879496],[3.0893888,-.6673286,6.768948],[3.1159711,-.6438995,6.7490881],[3.145133,-.6183538,6.727254],[3.1736322,-.5935866,6.705857],[3.2013681,-.5697158,6.6849635],[3.2282404,-.5468593,6.6646397],[3.2541486,-.5251351,6.6449517],[3.2789924,-.504661,6.6259659],[3.3026713,-.4855551,6.6077484],[3.3261345,-.4671233,6.5895477],[3.3636885,-.4390718,6.5599837],[3.39595,-.4172364,6.5339107],[3.4222889,-.4023569,6.5117443],[3.4420753,-.3951733,6.4939],[3.4604097,-.4053251,6.4723745],[3.4638194,-.4423678,6.4578589],[3.4726141,-.4759589,6.4384744],[3.4821487,-.5087526,6.4180972],[3.492252,-.540882,6.3969443],[3.5025456,-.5727782,6.3755325],[3.5130701,-.6043865,6.3538085],[3.523742,-.6358082,6.331886],[3.534465,-.6671649,6.3098959],[3.5452663,-.6984213,6.2878011],[3.5560665,-.7296803,6.2657095],[3.5668206,-.7609995,6.2436815],[3.5775604,-.7923392,6.2216743],[3.5881839,-.8238275,6.1998244],[3.5986722,-.8554872,6.1781576],[3.609054,-.8872813,6.1566363],[3.6191819,-.9193826,6.1354535],[3.6290565,-.951784,6.1146109],[3.6386796,-.984477,6.0941081],[3.6478208,-1.0176952,6.0742407],[3.6564817,-1.0514153,6.0550139],[3.6645606,-1.0857053,6.0365635],[3.6716874,-1.1208521,6.0193684],[3.6776364,-1.1569355,6.0037467],[3.681926,-1.1941163,5.9903653],[3.6839405,-1.2324744,5.9800856],[3.6815984,-1.2719386,5.9760856],[3.6727922,-1.3097827,5.9822327],[3.6565127,-1.3408565,6.001006],[3.6361463,-1.3656533,6.0242797],[3.6149797,-1.3888423,6.0486824],[3.5941725,-1.4125618,6.0728947],[3.5732513,-1.4358368,6.0974379],[3.552234,-1.4586873,6.1222956],[3.5311136,-1.4810782,6.1474818],[3.5098827,-1.5029684,6.1730135],[3.4885266,-1.5242754,6.1989305],[3.467035,-1.5449186,6.2252688],[3.4453997,-1.5648122,6.2520623],[3.423605,-1.5838066,6.2793742],[3.4016343,-1.6016941,6.3072843],[3.379479,-1.6182322,6.3358679],[3.3571326,-1.6330926,6.3652215],[3.3346001,-1.6455009,6.3955495],[3.3118715,-1.6538508,6.4270339],[3.2891543,-1.6558304,6.459615],[3.2660919,-1.6578549,6.491954],[3.2430656,-1.6609395,6.5242288],[3.2203257,-1.6657742,6.5564978],[3.1976789,-1.6715222,6.5886814],[3.1750801,-1.6779927,6.6207624],[3.1524905,-1.6850373,6.6527298],[3.1298719,-1.6925215,6.6845752],[3.1071655,-1.7003006,6.7162883],[3.0843367,-1.7082998,6.7478585],[3.0613497,-1.7164482,6.7792747],[3.0381731,-1.7246875,6.810528],[3.0147634,-1.732948,6.8416012],[2.9910796,-1.7411678,6.8724768],[2.9670569,-1.7492618,6.903123],[2.9426503,-1.757174,6.9335123],[2.9178087,-1.7648391,6.9636107],[2.8924677,-1.7721732,6.9933732],[2.8664906,-1.7790142,7.0227012],[2.8397774,-1.7852335,7.0514995],[2.8122278,-1.7906933,7.0796593],[2.7836332,-1.7951066,7.1069445],[2.7536519,-1.7979799,7.132899],[2.7224678,-1.7994014,7.1575442]]},{id:"princeps-pollicis",name:"Princeps pollicis stem",kind:"artery",layer:"superficial",from:"deep-radial",to:"thumb-fork",parent:null,parentAt:null,r0:.025,r1:.021,points:[[-.56,-1.1254077,7.6],[-.5657576,-1.1356191,7.5940589],[-.5716633,-1.1457116,7.588077],[-.5777221,-1.1556893,7.5820506],[-.5839337,-1.1655479,7.575981],[-.5902952,-1.1752788,7.5698723],[-.5968122,-1.1848876,7.56372],[-.6034801,-1.1943639,7.5575295],[-.6102977,-1.2037038,7.5513025],[-.6172693,-1.2129107,7.5450358],[-.6243901,-1.2219761,7.5387345],[-.6316585,-1.2308964,7.5324003],[-.6390758,-1.2396718,7.5260325],[-.6466405,-1.2482995,7.5196328],[-.6543488,-1.2567745,7.5132045],[-.6621992,-1.2650948,7.506749],[-.6701918,-1.2732605,7.5002663],[-.6783236,-1.2812687,7.4937587],[-.686591,-1.2891164,7.4872288],[-.6949916,-1.2968024,7.4806783],[-.703523,-1.3043254,7.4741089],[-.7121844,-1.3116862,7.4675207],[-.7209708,-1.3188822,7.4609169],[-.7298791,-1.3259128,7.4542995],[-.7389062,-1.3327776,7.4476699],[-.748049,-1.3394768,7.4410299],[-.7573042,-1.3460105,7.434381],[-.7666697,-1.3523799,7.427724],[-.7761406,-1.3585846,7.4210614],[-.7857136,-1.3646257,7.4143948],[-.7953851,-1.3705041,7.4077255],[-.8051519,-1.3762211,7.401055],[-.8150103,-1.3817784,7.3943845],[-.824957,-1.3871776,7.3877153],[-.8349889,-1.3924208,7.3810484],[-.8451025,-1.39751,7.3743849],[-.855294,-1.4024472,7.3677262],[-.8655603,-1.4072348,7.3610733],[-.875898,-1.4118755,7.3544269],[-.8863041,-1.4163717,7.3477881],[-.8967753,-1.4207264,7.3411575],[-.9073087,-1.4249425,7.3345358],[-.9179014,-1.4290229,7.3279237],[-.9285504,-1.4329708,7.3213217],[-.9392529,-1.4367894,7.3147303],[-.9500066,-1.4404822,7.3081497],[-.9608086,-1.4440522,7.3015805],[-.9716562,-1.447503,7.2950229],[-.9825472,-1.450838,7.2884772],[-.993479,-1.4540608,7.2819436],[-1.0044495,-1.457175,7.275422],[-1.0154564,-1.4601843,7.2689127],[-1.0264977,-1.4630922,7.2624156],[-1.0375714,-1.4659025,7.2559306],[-1.0486754,-1.4686191,7.2494575],[-1.0598079,-1.4712457,7.2429964],[-1.0709671,-1.4737861,7.2365469],[-1.0821513,-1.4762442,7.2301088],[-1.0933588,-1.4786239,7.2236818],[-1.1045881,-1.4809292,7.2172655],[-1.1158374,-1.4831641,7.2108597],[-1.1271055,-1.4853326,7.2044638],[-1.1383907,-1.4874387,7.1980774],[-1.1496918,-1.4894867,7.1917],[-1.1610073,-1.4914807,7.185331],[-1.1723359,-1.4934249,7.17897],[-1.1836764,-1.4953237,7.1726162],[-1.1950274,-1.4971815,7.1662691],[-1.2063878,-1.4990027,7.159928],[-1.2177561,-1.500792,7.1535922],[-1.2291313,-1.5025539,7.1472609],[-1.240512,-1.5042932,7.1409334],[-1.2518971,-1.5060149,7.1346089],[-1.2632851,-1.507724,7.1282865],[-1.2746748,-1.5094257,7.1219655],[-1.2860647,-1.5111253,7.1156449],[-1.2974536,-1.5128285,7.1093239],[-1.3088402,-1.5145409,7.1030014],[-1.3202246,-1.5162689,7.0966753],[-1.3316034,-1.5180183,7.0903458],[-1.3429749,-1.5197957,7.0840119],[-1.354337,-1.5216079,7.0776725],[-1.3656876,-1.5234619,7.0713267],[-1.3770272,-1.5253658,7.0649719],[-1.3883525,-1.5273273,7.0586075],[-1.399659,-1.5293544,7.0522335],[-1.4109435,-1.5314559,7.0458488],[-1.4222084,-1.5336422,7.0394493],[-1.4334453,-1.5359225,7.0330365],[-1.444649,-1.5383069,7.02661],[-1.4558226,-1.5408085,7.0201646],[-1.4669536,-1.5434376,7.0137035],[-1.4780402,-1.5462081,7.0072235],[-1.4890759,-1.5491337,7.000724],[-1.5000525,-1.5522289,6.994205],[-1.5109633,-1.5555099,6.987665],[-1.5217986,-1.5589936,6.981104],[-1.5325457,-1.5626971,6.9745237],[-1.5431984,-1.5666418,6.9679208],[-1.5537365,-1.5708456,6.9613002],[-1.5641454,-1.5753302,6.9546634]]},{id:"thumb-radial",name:"Thumb radial digital branch",kind:"artery",layer:"superficial",from:"thumb-fork",to:null,parent:null,parentAt:null,r0:.018,r1:.0095,points:[[-1.5641454,-1.5753302,6.9546634],[-1.5955789,-1.5750225,6.9302118],[-1.6278106,-1.5752521,6.9061594],[-1.6598382,-1.5750668,6.8814856],[-1.6901502,-1.5731657,6.854904],[-1.7142712,-1.5668996,6.8248616],[-1.7308332,-1.5552657,6.7905209],[-1.7485535,-1.5442504,6.7563933],[-1.7671844,-1.5338148,6.722595],[-1.7861381,-1.5236283,6.6889009],[-1.8053987,-1.5136809,6.6553082],[-1.8247772,-1.5038381,6.6217535],[-1.8442784,-1.4941047,6.5882405],[-1.8638716,-1.4844539,6.5547545],[-1.8835566,-1.4748864,6.5212962],[-1.9033113,-1.465393,6.4878608],[-1.9231336,-1.4559713,6.4544452],[-1.9429623,-1.4465841,6.4210231],[-1.9628027,-1.4372348,6.3875975],[-1.9826796,-1.4279358,6.3541794],[-2.0025854,-1.4186833,6.3207656],[-2.0224581,-1.409445,6.2873282],[-2.0423033,-1.4002238,6.2538699],[-2.062131,-1.391023,6.2203955],[-2.0819384,-1.3818412,6.1869034],[-2.10171,-1.3726717,6.1533874],[-2.121442,-1.3635125,6.1198453],[-2.1410891,-1.3543423,6.0862562],[-2.1606589,-1.3451647,6.052624],[-2.1801797,-1.3359917,6.0189621],[-2.1996418,-1.3268193,5.985266],[-2.219003,-1.3176299,5.9515166],[-2.2382647,-1.3084241,5.9177146],[-2.2574035,-1.2991922,5.8838501],[-2.2764246,-1.2899365,5.8499258],[-2.2953486,-1.2806654,5.8159515],[-2.3141612,-1.2713737,5.781921],[-2.3327982,-1.2620374,5.7478061],[-2.3512695,-1.2526605,5.7136121],[-2.3695841,-1.2432464,5.6793445],[-2.3877357,-1.2337932,5.645001],[-2.4057115,-1.2242973,5.6105767],[-2.4234964,-1.2147542,5.5760666],[-2.4410121,-1.205138,5.5414392],[-2.458277,-1.1954558,5.5067045],[-2.4753335,-1.1857212,5.4718816],[-2.4921524,-1.1759261,5.4369601],[-2.5086531,-1.1660483,5.4019105],[-2.5248339,-1.1560879,5.366735],[-2.5406388,-1.146029,5.3314175],[-2.5560762,-1.1358759,5.2959642],[-2.5711718,-1.1256378,5.2603888],[-2.5858678,-1.1153018,5.2246744],[-2.5999767,-1.1048273,5.1887648],[-2.6135424,-1.0942253,5.1526826],[-2.6266374,-1.083508,5.1164619],[-2.639169,-1.0726639,5.0800798],[-2.6509144,-1.0616944,5.043474],[-2.6618776,-1.0505443,5.006679],[-2.6719542,-1.038985,4.9697597],[-2.6811246,-1.0271838,4.9326801],[-2.689524,-1.0152994,4.895444],[-2.6966413,-1.0036436,4.8578744],[-2.7008548,-.9933266,4.8194918],[-2.7030962,-.9838408,4.7807174],[-2.7046263,-.9745079,4.7418761],[-2.7056523,-.9652812,4.7029891],[-2.7074381,-.9556258,4.6642356],[-2.7095459,-.9457442,4.625555],[-2.7116742,-.9357942,4.5868916],[-2.7138837,-.9257517,4.5482567],[-2.7161571,-.9156417,4.5096446],[-2.7184949,-.9054632,4.4710538],[-2.7208901,-.8952247,4.4324821],[-2.7233373,-.8849337,4.3939277],[-2.7258229,-.8746078,4.3553852],[-2.7283475,-.8642464,4.3168548],[-2.7309069,-.8538554,4.2783346],[-2.7334988,-.8434377,4.2398238],[-2.7361183,-.8329997,4.2013203],[-2.7387627,-.8225456,4.1628229],[-2.7414254,-.8120855,4.1243284],[-2.7441068,-.8016184,4.0858372],[-2.7468067,-.7911448,4.0473489],[-2.7495205,-.7806718,4.0088614],[-2.7522413,-.7702109,3.9703713],[-2.7549697,-.7597612,3.9318789],[-2.7577058,-.7493229,3.8933833],[-2.7604451,-.7389038,3.8548824],[-2.7631826,-.7285129,3.8163751],[-2.7659161,-.7181546,3.7778585],[-2.7686418,-.7078368,3.7393296],[-2.7713572,-.6975645,3.7007884],[-2.7740611,-.6873402,3.6622333],[-2.7767451,-.6771814,3.6236594],[-2.7794017,-.6671026,3.5850632],[-2.7820219,-.6571238,3.5464384],[-2.7845955,-.6472669,3.5077789],[-2.787114,-.6375488,3.4690805],[-2.7895472,-.6280378,3.4303258],[-2.7919476,-.6186073,3.3915491]]},{id:"thumb-ulnar",name:"Thumb ulnar digital branch",kind:"artery",layer:"superficial",from:"thumb-fork",to:null,parent:null,parentAt:null,r0:.018,r1:.0095,points:[[-1.5641454,-1.5753302,6.9546634],[-1.5442817,-1.5762588,6.9214126],[-1.5218426,-1.5777117,6.8867839],[-1.4995618,-1.5792778,6.8532961],[-1.4775961,-1.5807467,6.8197368],[-1.45606,-1.5818665,6.7845074],[-1.4375762,-1.5820561,6.7486673],[-1.4264534,-1.5800787,6.711909],[-1.4357057,-1.5723658,6.6746556],[-1.4576062,-1.5619261,6.6428384],[-1.4748937,-1.5524369,6.6080272],[-1.4923496,-1.5430687,6.5732752],[-1.5102789,-1.5339002,6.5386912],[-1.5284948,-1.5248633,6.5042257],[-1.5469082,-1.5159243,6.4698531],[-1.5654755,-1.5070628,6.4355374],[-1.5841318,-1.4982567,6.4012545],[-1.6029106,-1.4895178,6.3670218],[-1.6218356,-1.4808546,6.3328506],[-1.6408232,-1.4722361,6.2987027],[-1.6598421,-1.4636508,6.2645638],[-1.6789136,-1.4551058,6.2304443],[-1.6980442,-1.446603,6.1963471],[-1.7172005,-1.4381305,6.162257],[-1.7363811,-1.4296877,6.1281731],[-1.7555407,-1.4212581,6.0940741],[-1.7746743,-1.4128401,6.0599578],[-1.7938122,-1.4044437,6.0258385],[-1.8129534,-1.3960684,5.9917157],[-1.8320426,-1.3876959,5.9575633],[-1.8510807,-1.3793265,5.9233819],[-1.8700582,-1.3709566,5.8891665],[-1.8889766,-1.3625866,5.8549181],[-1.907846,-1.3542203,5.8206424],[-1.9266511,-1.3458527,5.7863316],[-1.9453346,-1.3374666,5.7519588],[-1.9639111,-1.3290664,5.7175316],[-1.9823992,-1.3206575,5.6830589],[-2.0007826,-1.3122356,5.6485334],[-2.0190464,-1.3037967,5.6139486],[-2.037167,-1.2953344,5.5792941],[-2.0550973,-1.2868362,5.54455],[-2.0728645,-1.2783099,5.5097289],[-2.0904992,-1.2697639,5.4748453],[-2.1079418,-1.2611834,5.4398747],[-2.1251606,-1.2525598,5.4048018],[-2.1421383,-1.2438906,5.3696239],[-2.15886,-1.2351724,5.3343358],[-2.1753246,-1.226406,5.2989391],[-2.1915519,-1.2175966,5.2634428],[-2.2074184,-1.2087161,5.2278024],[-2.2228862,-1.1997563,5.1920062],[-2.2379931,-1.1907293,5.1560733],[-2.2527588,-1.1816413,5.1200146],[-2.2669951,-1.1724485,5.0837702],[-2.2806847,-1.1631487,5.0473416],[-2.2937923,-1.1537441,5.010727],[-2.306307,-1.1442363,4.9739349],[-2.3180376,-1.1345668,4.9369251],[-2.3289339,-1.1247348,4.8996973],[-2.3380338,-1.114677,4.8620649],[-2.345636,-1.1044042,4.8241512],[-2.3533495,-1.0938776,4.786328],[-2.3611729,-1.0830862,4.7486017],[-2.3701307,-1.0719081,4.7112452],[-2.37965,-1.0604629,4.6741096],[-2.3885457,-1.0490261,4.6368116],[-2.3971471,-1.0375402,4.5994588],[-2.405627,-1.0260003,4.5621012],[-2.4139648,-1.014412,4.5247244],[-2.4221805,-1.0027837,4.4873318],[-2.4302907,-.9911228,4.4499267],[-2.4383193,-.9794385,4.4125115],[-2.4462711,-.967733,4.3750864],[-2.4541537,-.9560091,4.3376524],[-2.4619756,-.9442704,4.3002104],[-2.4697402,-.932518,4.2627607],[-2.4774624,-.9207583,4.2253045],[-2.4851488,-.9089945,4.1878423],[-2.4928004,-.8972266,4.1503743],[-2.5004158,-.8854539,4.1129003],[-2.5080121,-.8736846,4.0754214],[-2.5155928,-.8619202,4.0379378],[-2.5231583,-.850161,4.0004496],[-2.5307078,-.8384066,3.9629565],[-2.5382569,-.8266649,3.9254594],[-2.545806,-.8149363,3.8879584],[-2.5533612,-.8032242,3.8504533],[-2.560923,-.7915289,3.812944],[-2.5685005,-.7798557,3.7754313],[-2.5760955,-.7682058,3.7379151],[-2.5837252,-.7565892,3.7003953],[-2.5913896,-.7450063,3.6628722],[-2.5990938,-.7334607,3.6253459],[-2.6068462,-.7219575,3.5878166],[-2.6146697,-.7105109,3.5502843],[-2.6225761,-.699129,3.5127498],[-2.630598,-.6878337,3.4752139],[-2.6387428,-.6766292,3.437677],[-2.6470685,-.6655556,3.4001414],[-2.655472,-.6545385,3.3626062]]},{id:"dorsal-network",name:"Selected dorsal venous network",kind:"vein",layer:"dorsal",from:"dorsal-radial",to:"dorsal-ulnar",parent:null,parentAt:null,r0:.031,r1:.034,points:[[-.55,-.615878,7.55],[-.5270351,-.6025552,7.5294994],[-.5033171,-.5895375,7.5096642],[-.4788957,-.5768263,7.4904875],[-.4538236,-.5644244,7.4719644],[-.4281462,-.5523309,7.4540843],[-.4019005,-.5405412,7.4368316],[-.3751263,-.5290527,7.4201938],[-.3478608,-.5178621,7.4041579],[-.3201438,-.5069678,7.3887133],[-.2920045,-.4963641,7.373844],[-.26347,-.4860457,7.3595346],[-.2345679,-.4760078,7.3457714],[-.2053238,-.4662459,7.3325408],[-.1757615,-.456755,7.3198294],[-.1459028,-.4475306,7.3076241],[-.1157681,-.4385677,7.2959124],[-.085376,-.4298619,7.284682],[-.054744,-.4214086,7.273921],[-.0238879,-.4132034,7.2636183],[.0071772,-.405242,7.2537628],[.0384377,-.3975204,7.2443444],[.0698808,-.3900348,7.2353531],[.1014945,-.3827813,7.2267796],[.1332679,-.3757566,7.218615],[.1651905,-.3689572,7.2108509],[.1972527,-.3623801,7.2034794],[.2294455,-.3560224,7.196493],[.2617604,-.3498813,7.1898845],[.2941893,-.3439544,7.1836475],[.3267246,-.3382393,7.1777757],[.3593566,-.3327343,7.1722638],[.3920799,-.3274372,7.167106],[.4248895,-.322346,7.1622971],[.4577794,-.3174591,7.1578323],[.4907438,-.312775,7.1537074],[.5237769,-.3082927,7.1499184],[.5568735,-.304011,7.1464616],[.5900264,-.2999293,7.1433339],[.6232317,-.2960468,7.1405322],[.6564859,-.2923627,7.1380535],[.6897843,-.2888767,7.1358955],[.7231222,-.2855886,7.1340562],[.7564952,-.2824984,7.1325336],[.7898979,-.2796063,7.1313262],[.823327,-.2769125,7.1304328],[.8567788,-.2744174,7.1298524],[.890249,-.2721217,7.1295841],[.9237332,-.2700263,7.1296276],[.9572272,-.268132,7.1299827],[.9907278,-.26644,7.1306494],[1.0242305,-.2649516,7.1316283],[1.057731,-.2636685,7.1329197],[1.0912249,-.2625922,7.1345248],[1.1247077,-.2617248,7.1364446],[1.1581758,-.2610681,7.1386805],[1.1916262,-.2606246,7.1412346],[1.2250525,-.2603968,7.1441086],[1.2584499,-.2603872,7.1473048],[1.2918133,-.260599,7.1508259],[1.3251376,-.2610351,7.1546747],[1.3584175,-.261699,7.1588544],[1.3916512,-.2625944,7.1633689],[1.4248301,-.2637251,7.1682218],[1.4579476,-.2650952,7.1734171],[1.4909973,-.2667091,7.1789594],[1.5239724,-.2685714,7.1848534],[1.556866,-.2706872,7.1911043],[1.5896705,-.2730617,7.1977177],[1.6223779,-.2757004,7.2046994],[1.6549799,-.2786092,7.2120557],[1.6874694,-.2817947,7.2197938],[1.7198356,-.2852632,7.2279205],[1.7520671,-.2890216,7.2364431],[1.7841527,-.2930772,7.2453692],[1.8160805,-.2974377,7.2547072],[1.8478375,-.302111,7.2644656],[1.8794101,-.3071057,7.2746535],[1.9107831,-.3124304,7.2852801],[1.9419406,-.3180944,7.2963553],[1.972865,-.3241072,7.3078891],[2.0035376,-.3304788,7.3198918],[2.033938,-.3372193,7.3323739],[2.0640486,-.3443405,7.3453482],[2.0938422,-.3518523,7.3588242],[2.1232931,-.3597659,7.3728129],[2.1523734,-.3680925,7.387325],[2.1810536,-.3768433,7.4023713],[2.2093016,-.3860296,7.4179622],[2.2370833,-.3956626,7.4341074],[2.2643685,-.4057555,7.4508201],[2.2911139,-.4163175,7.4681063],[2.317276,-.4273576,7.4859716],[2.342811,-.4388846,7.5044216],[2.3676774,-.4509084,7.5234631],[2.3918268,-.4634356,7.5430979],[2.4152053,-.4764689,7.5633218],[2.4377626,-.4900114,7.5841315],[2.4594516,-.5040669,7.6055248],[2.4802144,-.5186296,7.6274855],[2.5,-.533695,7.65]]},{id:"dorsal-index",name:"index dorsal digital and metacarpal venous tributary",kind:"vein",layer:"dorsal",from:null,to:"index-venous-drain",parent:"dorsal-network",parentAt:.17,r0:.0085,r1:.024,points:[[.0048086,.0355439,.215778],[.0049461,.0373135,.2866796],[.00503,.0361794,.3575893],[.0050704,.0327018,.4284266],[.0050812,.0276195,.4991677],[.0050702,.021368,.5698153],[.0050435,.0142556,.6403815],[.0050058,.0065358,.710884],[.0049613,-.0015762,.7813425],[.0049132,-.0099153,.8517746],[.0048641,-.0183531,.9221949],[.0048166,-.0267574,.9926192],[.0047749,-.0349171,1.0630722],[.0047427,-.0426619,1.133572],[.0047237,-.0498002,1.2041357],[.004723,-.0560971,1.274779],[.0047473,-.0612366,1.3455157],[.0048076,-.0646813,1.4163547],[.0049499,-.0646473,1.4872664],[.0051059,-.0630091,1.5581691],[.0051884,-.0627039,1.6290919],[.005248,-.0635238,1.7000108],[.0052929,-.0650534,1.7709182],[.0053266,-.0671078,1.8418123],[.0053518,-.0695555,1.9126941],[.0053707,-.0722948,1.9835651],[.0053855,-.0752303,2.0544284],[.0053977,-.0782949,2.1252862],[.0054083,-.0814445,2.1961402],[.0054185,-.0846276,2.2669928],[.0054296,-.0877883,2.3378464],[.0054428,-.0908677,2.4087035],[.0054596,-.0938169,2.4795662],[.0054811,-.0965752,2.5504365],[.0055097,-.0990522,2.6213172],[.005548,-.1011375,2.6922105],[.0055992,-.1027005,2.763117],[.0056749,-.1033904,2.8340374],[.0057672,-.103107,2.9049601],[.0058411,-.1026083,2.9758822],[.0058796,-.1027384,3.0468055],[.0059026,-.1040109,3.1177178],[.0059141,-.105855,3.1886177],[.0059166,-.1081598,3.2595042],[.0059118,-.110831,3.3303779],[.0059017,-.1137777,3.4012407],[.0058879,-.1169089,3.4720955],[.0058712,-.1201854,3.5429438],[.0058526,-.123562,3.6137874],[.0058333,-.1269781,3.6846291],[.0058141,-.1303911,3.755471],[.0057955,-.1337769,3.8263142],[.0057788,-.1370709,3.8971617],[.0057652,-.1402157,3.9680159],[.0057554,-.1431715,4.0388783],[.0057511,-.1458677,4.109751],[.0057541,-.1482005,4.1806366],[.005767,-.1500558,4.2515362],[.0057935,-.1512532,4.32245],[.0058421,-.1513837,4.3933728],[.0058639,-.1509505,4.4642952],[.0052774,-.1525378,4.5351967],[.0041348,-.1558742,4.6060322],[.0026122,-.1604071,4.6767942],[8115e-7,-.1658155,4.7474886],[-.0012015,-.1718932,4.8181229],[-.0033818,-.1784986,4.8887049],[-.0056967,-.1855286,4.9592416],[-.0081214,-.1929058,5.0297392],[-.0106367,-.2005696,5.100203],[-.0132272,-.2084715,5.1706378],[-.01588,-.2165715,5.2410478],[-.0185845,-.2248361,5.3114367],[-.0213316,-.2332365,5.3818079],[-.0241132,-.2417476,5.4521645],[-.0269222,-.250347,5.5225092],[-.0297521,-.2590145,5.5928447],[-.032597,-.2677314,5.6631735],[-.0354512,-.2764802,5.7334979],[-.0383093,-.2852443,5.8038203],[-.0411663,-.2940074,5.8741429],[-.0440169,-.3027535,5.9444679],[-.046856,-.3114665,6.0147974],[-.0496782,-.3201301,6.0851337],[-.0524782,-.3287272,6.155479],[-.0552501,-.3372398,6.2258358],[-.0579876,-.3456487,6.2962063],[-.0606839,-.3539327,6.3665933],[-.0633316,-.3620685,6.4369993],[-.0659221,-.3700301,6.5074274],[-.0684457,-.3777874,6.5778808],[-.0708911,-.3853054,6.6483628],[-.073245,-.3925431,6.7188772],[-.0754911,-.3994504,6.7894283],[-.0776095,-.4059659,6.8600205],[-.079575,-.412012,6.9306589],[-.0813548,-.4174875,7.0013487],[-.0829047,-.4222563,7.0720949],[-.0841625,-.4261269,7.1429015],[-.0850358,-.4288147,7.2137684],[-.085376,-.4298619,7.284682]]},{id:"dorsal-middle",name:"middle dorsal digital and metacarpal venous tributary",kind:"vein",layer:"dorsal",from:null,to:"middle-venous-drain",parent:"dorsal-network",parentAt:.4,r0:.0085,r1:.024,points:[[1.1214356,-2.9915242,5.439434],[1.1376489,-2.9669169,5.3733155],[1.1536501,-2.9362509,5.3097673],[1.1693454,-2.9000997,5.2490554],[1.1847701,-2.8604578,5.1904891],[1.1999784,-2.8184749,5.133518],[1.2150108,-2.7747893,5.0777913],[1.2299053,-2.7298728,5.0230127],[1.2447011,-2.6841229,4.9689009],[1.2594416,-2.6379193,4.9151607],[1.2741668,-2.5915871,4.8615269],[1.288914,-2.5454232,4.8077544],[1.303721,-2.4997363,4.7535926],[1.3186388,-2.4549697,4.6986978],[1.3337202,-2.4116583,4.6426938],[1.3490255,-2.3705529,4.585117],[1.3646076,-2.3326306,4.5254741],[1.3807354,-2.3053426,4.4605328],[1.3969931,-2.2777182,4.3957527],[1.4130942,-2.240707,4.3356864],[1.4294279,-2.1980347,4.279566],[1.4457649,-2.1510753,4.2269713],[1.4620124,-2.1007933,4.1775037],[1.4781153,-2.0479674,4.1307109],[1.494066,-1.9932026,4.0861472],[1.5098609,-1.9368552,4.0435417],[1.5254981,-1.8791878,4.0026781],[1.5409775,-1.8204157,3.9633576],[1.5562938,-1.7606839,3.925444],[1.5714376,-1.7000838,3.8888622],[1.5863981,-1.6386866,3.8535558],[1.6011619,-1.5765512,3.8194798],[1.6157023,-1.5137114,3.7866209],[1.6299818,-1.450168,3.7550253],[1.6439533,-1.3859078,3.7247708],[1.6575376,-1.3208724,3.6960345],[1.6708093,-1.2552921,3.6684092],[1.6830609,-1.188294,3.6439408],[1.6935092,-1.1192352,3.6250298],[1.7017543,-1.0482778,3.6135418],[1.7052831,-.9763244,3.6181817],[1.704592,-.9064307,3.6368697],[1.701131,-.8397367,3.6646982],[1.6952002,-.7771279,3.7004721],[1.6876961,-.7178919,3.7413771],[1.6790325,-.661592,3.7860355],[1.6694056,-.6079516,3.8336726],[1.6590557,-.5565014,3.8835241],[1.6481562,-.5067742,3.9349855],[1.6368069,-.4584964,3.9877143],[1.6250337,-.4116384,4.0416184],[1.6129899,-.3656746,4.0962288],[1.6006814,-.3206049,4.1515209],[1.5881354,-.2763483,4.2074139],[1.5754554,-.232535,4.2636249],[1.5626191,-.1892502,4.3202085],[1.5496862,-.1462818,4.3770113],[1.5367127,-.103427,4.4338905],[1.5236767,-.0607636,4.4908992],[1.5106812,-.0179207,4.5477822],[1.497752,.0251948,4.6044742],[1.4849031,.0686315,4.6609384],[1.4722733,.1128704,4.7168261],[1.4600005,.1583603,4.7717803],[1.4482853,.2057003,4.8252677],[1.4374257,.2556992,4.8764744],[1.4241224,.3005289,4.9315395],[1.4050488,.3305446,4.9944576],[1.3822379,.3473592,5.0609992],[1.3573119,.3540523,5.1285944],[1.3312315,.35328,5.1960983],[1.3045329,.3469626,5.2630748],[1.2775189,.3364373,5.3293974],[1.2503689,.322643,5.3950642],[1.2231943,.3062554,5.4601237],[1.1960681,.2877739,5.524641],[1.1690409,.267578,5.5886846],[1.1421499,.2459635,5.6523215],[1.1154241,.2231665,5.7156148],[1.0888878,.1993802,5.7786232],[1.0625628,.1747658,5.841402],[1.0364697,.1494612,5.904003],[1.0106292,.123587,5.966476],[.9850631,.0972512,6.0288689],[.9597947,.0705529,6.0912291],[.9348503,.0435855,6.1536039],[.9102595,.0164396,6.2160417],[.8860569,-.010794,6.2785928],[.8622831,-.0380221,6.3413105],[.8389864,-.0651451,6.4042524],[.8162258,-.0920533,6.4674819],[.7940739,-.1186219,6.53107],[.7726219,-.1447038,6.5950978],[.7519867,-.1701194,6.6596596],[.7323218,-.1946416,6.724866],[.7138348,-.2179715,6.7908492],[.6968155,-.2396986,6.8577665],[.6816865,-.2592319,6.925802],[.6690949,-.2756709,6.9951545],[.6600916,-.287555,7.0659684],[.6564859,-.2923627,7.1380535]]},{id:"dorsal-ring",name:"ring dorsal digital and metacarpal venous tributary",kind:"vein",layer:"dorsal",from:null,to:"ring-venous-drain",parent:"dorsal-network",parentAt:.66,r0:.0085,r1:.024,points:[[1.8074356,-2.5556702,6.5676032],[1.830824,-2.5475811,6.5080251],[1.8542033,-2.5349634,6.4492615],[1.8774583,-2.5175981,6.3916505],[1.9005474,-2.4970534,6.3350268],[1.9234814,-2.4742804,6.2791962],[1.9462675,-2.4497255,6.2240624],[1.9689234,-2.4237933,6.1695084],[1.9914852,-2.3969442,6.1153603],[2.0139778,-2.3694569,6.0615038],[2.0364225,-2.3415419,6.0078476],[2.0588409,-2.3133963,5.954301],[2.0812582,-2.2852402,5.9007595],[2.1036998,-2.2572916,5.8471196],[2.1261944,-2.2298086,5.7932619],[2.1487735,-2.2031019,5.7390503],[2.171465,-2.1775004,5.6843555],[2.1942922,-2.1533695,5.6290536],[2.2172891,-2.1313376,5.5729517],[2.2405,-2.1133337,5.5155317],[2.2638981,-2.0997089,5.4569809],[2.2874667,-2.0907831,5.3975938],[2.3116741,-2.0732777,5.3404935],[2.3364299,-2.0478692,5.2866315],[2.3618457,-2.0168591,5.2361093],[2.3872934,-1.981987,5.1881836],[2.4126622,-1.9440272,5.142611],[2.4378799,-1.9036027,5.09912],[2.4629195,-1.8612546,5.0573921],[2.4877648,-1.8173177,5.0172177],[2.5124031,-1.7720176,4.9784532],[2.5368288,-1.7255611,4.9409432],[2.561033,-1.6781118,4.9045484],[2.5849982,-1.6297639,4.8691924],[2.6087072,-1.5806006,4.8348011],[2.6321265,-1.5306782,4.8013168],[2.6552105,-1.4800153,4.7687237],[2.6779076,-1.4286195,4.7370185],[2.7001243,-1.3764477,4.7062546],[2.7218912,-1.3237908,4.6759982],[2.7426716,-1.2699246,4.6472391],[2.761504,-1.2137221,4.6218075],[2.7778803,-1.1547867,4.6013381],[2.789303,-1.0923211,4.5910812],[2.7934321,-1.028153,4.5954668],[2.7931153,-.9650755,4.6087419],[2.7887968,-.9043141,4.629871],[2.7812408,-.8464288,4.6573059],[2.771793,-.7908288,4.6886087],[2.7608011,-.7373031,4.7228908],[2.748531,-.6856879,4.7595907],[2.7352259,-.6357673,4.7982246],[2.721244,-.5869585,4.8380243],[2.7066201,-.5392564,4.8789202],[2.6914155,-.492592,4.9207912],[2.6758465,-.4465549,4.9632193],[2.659913,-.4011728,5.0062137],[2.6436713,-.3563498,5.0496774],[2.6272328,-.3118671,5.0934159],[2.6106226,-.2676876,5.1373962],[2.5938923,-.2237125,5.1815356],[2.577099,-.1798295,5.2257426],[2.5603336,-.1358674,5.2698817],[2.5436284,-.0917633,5.3139018],[2.5270475,-.0473963,5.3577036],[2.5107785,-.0024216,5.4009998],[2.4949769,.0434261,5.4435465],[2.4799448,.0906298,5.484864],[2.466331,.1401517,5.5239025],[2.4508066,.1873859,5.5649011],[2.4284004,.2246897,5.612394],[2.4002164,.2504725,5.664285],[2.3681848,.2655359,5.718159],[2.3339208,.2717775,5.7724273],[2.2984791,.2711396,5.8263083],[2.2624824,.2651984,5.8795019],[2.2262897,.2551368,5.9319422],[2.1901105,.2418265,5.983666],[2.1540709,.2259146,6.0347502],[2.11825,.2078895,6.0852845],[2.0827002,.1881278,6.1353597],[2.0474592,.1669267,6.1850634],[2.0125564,.1445256,6.234479],[1.9780177,.1211224,6.2836858],[1.9438681,.0968847,6.3327601],[1.9101339,.0719581,6.3817768],[1.8768451,.0464727,6.4308107],[1.8440361,.0205491,6.4799382],[1.8117489,-.0056976,6.5292396],[1.7800348,-.0321526,6.5788009],[1.7489578,-.0586963,6.6287169],[1.7185994,-.0851986,6.6790949],[1.6890654,-.1115107,6.7300591],[1.6604957,-.1374535,6.7817565],[1.6330805,-.1628005,6.8343658],[1.6070868,-.1872493,6.8881084],[1.5829047,-.2103728,6.9432621],[1.5611308,-.2315296,7.0001761],[1.5427322,-.2496898,7.0592645],[1.5293694,-.2630848,7.1209002],[1.5239724,-.2685714,7.1848534]]},{id:"dorsal-pinky",name:"pinky dorsal digital and metacarpal venous tributary",kind:"vein",layer:"dorsal",from:null,to:"pinky-venous-drain",parent:"dorsal-network",parentAt:.9,r0:.0085,r1:.024,points:[[2.672053,-1.8884797,7.1060807],[2.7062336,-1.8933783,7.0730306],[2.7386573,-1.8955358,7.0380006],[2.7693665,-1.8952782,7.0013779],[2.7988071,-1.8934168,6.9637718],[2.8272397,-1.8904195,6.9254693],[2.8548442,-1.8866075,6.8866365],[2.881738,-1.8821942,6.8473703],[2.9080241,-1.8773661,6.8077428],[2.9337942,-1.872294,6.7678081],[2.9591385,-1.8671779,6.7276073],[2.9841065,-1.8621571,6.6871596],[3.0087427,-1.8573781,6.64648],[3.0330896,-1.8530045,6.6055813],[3.057192,-1.8492775,6.5644743],[3.0810848,-1.8465092,6.5231701],[3.1047911,-1.8451806,6.4816903],[3.1283111,-1.8459552,6.4400907],[3.1515714,-1.8504505,6.3985861],[3.1757485,-1.8492647,6.357466],[3.2006305,-1.8407797,6.3175647],[3.2257553,-1.827555,6.2791283],[3.2508169,-1.8107825,6.2420566],[3.2757073,-1.7912144,6.2062563],[3.3003745,-1.7694075,6.17161],[3.3248023,-1.7458071,6.1379836],[3.3489971,-1.7207721,6.1052374],[3.3729656,-1.6945372,6.0732726],[3.3967125,-1.6672654,6.0420174],[3.4202434,-1.639089,6.0114077],[3.443563,-1.6101185,5.9813833],[3.4666676,-1.5804221,5.9519065],[3.4895458,-1.5500366,5.92296],[3.5121789,-1.5189804,5.8945377],[3.5345298,-1.487232,5.8666618],[3.5567627,-1.4553046,5.8388957],[3.5778347,-1.4209611,5.8132319],[3.5968439,-1.383029,5.7912701],[3.6135319,-1.3420329,5.7733447],[3.6242981,-1.2963136,5.7650891],[3.6304187,-1.2489461,5.7642203],[3.6327144,-1.201512,5.7693491],[3.6312117,-1.1550354,5.7803241],[3.62761,-1.1095817,5.7946258],[3.6220395,-1.065405,5.8119763],[3.6149103,-1.0224534,5.8316931],[3.606784,-.9803926,5.8528886],[3.5977087,-.939248,5.8754534],[3.5879215,-.89882,5.8989974],[3.577556,-.8589969,5.923313],[3.5667003,-.8197056,5.9482718],[3.5554483,-.7808441,5.9737232],[3.5438922,-.7423196,5.9995482],[3.5320835,-.7040762,6.0256751],[3.5200684,-.6660605,6.0520393],[3.5079412,-.6281643,6.0785239],[3.4957194,-.5903653,6.1051039],[3.4834902,-.5525595,6.1316707],[3.4713342,-.5146504,6.1581236],[3.4592575,-.4766302,6.1844532],[3.4474787,-.4382447,6.2103842],[3.4361442,-.3993383,6.2357297],[3.4255321,-.3596376,6.2601321],[3.4163588,-.3184927,6.2826582],[3.4053585,-.2783782,6.3061409],[3.3884851,-.2422689,6.3324466],[3.3659448,-.211349,6.3610227],[3.3386467,-.1861747,6.3910632],[3.3077513,-.1666334,6.4218176],[3.2743322,-.1521665,6.4527505],[3.2392229,-.1420536,6.4835496],[3.2030148,-.1355939,6.514064],[3.1661116,-.1321804,6.5442407],[3.1287866,-.1313133,6.5740797],[3.091226,-.132589,6.6036086],[3.0535591,-.1356829,6.6328675],[3.0158778,-.1403331,6.6619019],[2.9782494,-.1463261,6.6907588],[2.9407248,-.1534862,6.719485],[2.9033444,-.1616673,6.7481267],[2.8661416,-.1707461,6.7767293],[2.8291457,-.1806174,6.805338],[2.7923841,-.19119,6.8339982],[2.7558838,-.2023839,6.8627562],[2.7196724,-.2141272,6.8916601],[2.6837803,-.2263549,6.9207608],[2.6482414,-.2390058,6.950113],[2.6130952,-.2520219,6.9797767],[2.5783888,-.2653457,7.0098189],[2.5441793,-.2789185,7.0403164],[2.5105384,-.292678,7.0713574],[2.4775569,-.3065549,7.1030469],[2.4453536,-.3204681,7.1355109],[2.4140874,-.3343185,7.1689039],[2.3839779,-.3479772,7.2034186],[2.3553378,-.3612684,7.2392993],[2.3286337,-.3739365,7.2768556],[2.30459,-.3855894,7.3164748],[2.2843838,-.3955903,7.3585967],[2.2699693,-.402873,7.4035346],[2.2643685,-.4057555,7.4508201]]},{id:"dorsal-thumb",name:"Thumb dorsal venous tributary",kind:"vein",layer:"dorsal",from:null,to:"dorsal-radial",parent:null,parentAt:null,r0:.0085,r1:.024,points:[[-2.6609586,-.4449664,3.4201616],[-2.6541696,-.4590229,3.4688021],[-2.6474267,-.4732079,3.5174116],[-2.6407432,-.4875583,3.5659808],[-2.6341064,-.5020388,3.6145178],[-2.6275046,-.516617,3.6630304],[-2.6209312,-.5312745,3.7115228],[-2.6143766,-.5459855,3.7600017],[-2.6078396,-.5607469,3.8084676],[-2.6013184,-.5755534,3.8569218],[-2.5948073,-.5903897,3.9053683],[-2.5883042,-.6052507,3.9538083],[-2.5818074,-.6201317,4.002243],[-2.5753153,-.6350283,4.0506736],[-2.5688251,-.6499332,4.0991018],[-2.5623338,-.6648391,4.1475296],[-2.5558417,-.6797465,4.1959568],[-2.549346,-.6946481,4.2443853],[-2.5428432,-.7095351,4.2928174],[-2.5363328,-.7244066,4.3412532],[-2.5298124,-.7392563,4.3896943],[-2.5232787,-.7540762,4.4381428],[-2.5167276,-.768856,4.4866012],[-2.5101568,-.7835902,4.5350707],[-2.5035646,-.7982744,4.5835526],[-2.4969375,-.8128798,4.6320535],[-2.4902793,-.8274027,4.6805748],[-2.4836134,-.841858,4.7291154],[-2.4770395,-.8563583,4.7776547],[-2.4701832,-.8704056,4.8262842],[-2.4613662,-.8815104,4.8753547],[-2.4510712,-.8914527,4.9243915],[-2.4392973,-.9008535,4.9732017],[-2.4255207,-.9104903,5.0214364],[-2.4103238,-.9200486,5.0692609],[-2.3939731,-.9294441,5.1167362],[-2.3767172,-.9387333,5.1639108],[-2.3585781,-.9479138,5.2107746],[-2.3395995,-.9569869,5.2573259],[-2.320069,-.9659884,5.3036626],[-2.2999405,-.9749104,5.349758],[-2.2791902,-.9837473,5.3955935],[-2.2580227,-.9925267,5.4412488],[-2.236445,-1.0012486,5.486723],[-2.21447,-1.0099138,5.5320172],[-2.1921205,-1.0185251,5.5771383],[-2.1694563,-1.0270908,5.6221109],[-2.1465663,-1.0356244,5.666975],[-2.1233888,-1.0441155,5.7116994],[-2.0999535,-1.0525686,5.7562965],[-2.0763145,-1.0609922,5.8007916],[-2.0525222,-1.0693943,5.8452089],[-2.0285746,-1.0777745,5.8895469],[-2.0044308,-1.0861257,5.9337838],[-1.9801782,-1.0944628,5.9779639],[-1.9558354,-1.1027891,6.0220963],[-1.9314041,-1.1111046,6.0661819],[-1.906883,-1.1194092,6.1102197],[-1.8822883,-1.1277059,6.1542177],[-1.857708,-1.1360109,6.1982224],[-1.833102,-1.1443167,6.2422126],[-1.808467,-1.1526227,6.2861864],[-1.7838623,-1.1609404,6.3301751],[-1.7593278,-1.1692773,6.3741992],[-1.7348892,-1.1776383,6.4182721],[-1.7105014,-1.186015,6.4623702],[-1.6862641,-1.1944268,6.5065444],[-1.6622509,-1.2028881,6.5508315],[-1.6383992,-1.2113861,6.5951987],[-1.6148131,-1.2199417,6.6396969],[-1.5915802,-1.2285717,6.6843661],[-1.5690489,-1.2373448,6.7293643],[-1.5470048,-1.2462162,6.7745852],[-1.5251823,-1.2551317,6.8199046],[-1.4925238,-1.2415023,6.8540743],[-1.4562731,-1.21744,6.8808406],[-1.4200225,-1.1933777,6.9076067],[-1.3837718,-1.1693153,6.9343729],[-1.3475205,-1.1452526,6.9611396],[-1.3112698,-1.1211903,6.9879058],[-1.2750187,-1.0971277,7.0146723],[-1.2387677,-1.0730652,7.0414387],[-1.2025169,-1.0490028,7.068205],[-1.1662659,-1.0249403,7.0949714],[-1.130015,-1.0008778,7.1217378],[-1.093764,-.9768153,7.1485042],[-1.0575132,-.9527528,7.1752706],[-1.0212621,-.9286902,7.2020371],[-.9850113,-.9046279,7.2288033],[-.9487602,-.8805653,7.2555698],[-.9125092,-.8565027,7.2823363],[-.8762586,-.8324405,7.3091024],[-.8400073,-.8083777,7.335869],[-.8037565,-.7843154,7.3626353],[-.7675054,-.7602528,7.3894018],[-.7312545,-.7361903,7.4161682],[-.6950038,-.712128,7.4429344],[-.658753,-.6880655,7.4697007],[-.6225017,-.6640029,7.4964673],[-.586251,-.6399405,7.5232336],[-.55,-.615878,7.55]]},{id:"cephalic",name:"Cephalic radial outflow",kind:"vein",layer:"dorsal",from:"dorsal-radial",to:null,parent:null,parentAt:null,r0:.034,r1:.039,points:[[-.55,-.615878,7.55],[-.5499563,-.6185618,7.5583475],[-.5498246,-.6212021,7.5667035],[-.549604,-.6237994,7.5750721],[-.5492934,-.6263529,7.5834526],[-.5488922,-.6288601,7.59184],[-.5483993,-.6313219,7.6002394],[-.547814,-.633736,7.6086459],[-.5471357,-.636101,7.6170569],[-.5463634,-.6384172,7.6254763],[-.5454965,-.6406827,7.6339],[-.5445348,-.6428962,7.6423255],[-.5434774,-.6450571,7.6507534],[-.5423236,-.6471649,7.6591844],[-.5410735,-.6492176,7.6676138],[-.5397268,-.6512144,7.6760406],[-.5382828,-.6531547,7.6844651],[-.5367413,-.6550377,7.692887],[-.5351025,-.656862,7.7013025],[-.5333664,-.6586268,7.7097105],[-.5315329,-.6603311,7.7181098],[-.5296021,-.6619744,7.7265003],[-.5275739,-.6635559,7.7348806],[-.525449,-.6650745,7.7432481],[-.5232278,-.6665295,7.7516015],[-.5209107,-.6679203,7.7599395],[-.5184983,-.6692461,7.7682608],[-.5159911,-.6705064,7.7765642],[-.5133895,-.6717007,7.784849],[-.5106946,-.6728283,7.7931136],[-.5079073,-.6738887,7.8013563],[-.5050286,-.6748815,7.8095757],[-.5020594,-.6758062,7.8177708],[-.4990008,-.6766625,7.8259404],[-.4958542,-.6774501,7.8340834],[-.4926205,-.6781686,7.8421985],[-.4893013,-.6788179,7.8502849],[-.4858978,-.6793977,7.8583415],[-.4824114,-.679908,7.8663673],[-.4788437,-.6803485,7.8743615],[-.4751962,-.6807193,7.8823231],[-.4714705,-.6810204,7.8902514],[-.4676682,-.6812517,7.8981456],[-.463791,-.6814133,7.9060051],[-.4598406,-.6815052,7.9138292],[-.4558187,-.6815278,7.9216173],[-.4517272,-.681481,7.9293689],[-.4475678,-.681365,7.9370836],[-.4433424,-.6811802,7.9447611],[-.4390528,-.6809267,7.9524009],[-.4347009,-.6806048,7.9600028],[-.4302887,-.6802148,7.9675665],[-.4258179,-.679757,7.9750921],[-.4212904,-.6792317,7.9825792],[-.4167083,-.6786393,7.990028],[-.4120734,-.6779802,7.9974385],[-.4073877,-.6772547,8.0048106],[-.4026531,-.6764631,8.0121446],[-.3978714,-.675606,8.0194406],[-.3930446,-.6746836,8.0266988],[-.3881747,-.6736964,8.0339196],[-.3832636,-.6726448,8.0411032],[-.3783131,-.6715291,8.0482501],[-.3733252,-.6703499,8.0553606],[-.3683017,-.6691074,8.0624351],[-.3632445,-.6678021,8.0694746],[-.3581554,-.6664343,8.0764792],[-.3530366,-.6650045,8.0834495],[-.3478897,-.663513,8.0903862],[-.3427167,-.6619602,8.0972899],[-.3375195,-.6603465,8.1041612],[-.3322999,-.6586721,8.111001],[-.3270598,-.6569375,8.1178099],[-.3218011,-.655143,8.1245888],[-.3165255,-.6532887,8.1313387],[-.3112348,-.651375,8.1380605],[-.3059312,-.6494022,8.1447547],[-.3006164,-.6473706,8.1514224],[-.2952924,-.6452803,8.1580645],[-.2899612,-.6431317,8.1646818],[-.2846246,-.6409249,8.1712755],[-.2792842,-.6386599,8.177847],[-.2739423,-.636337,8.1843971],[-.2686008,-.6339564,8.1909267],[-.263262,-.6315182,8.1974368],[-.2579279,-.6290225,8.2039286],[-.2526002,-.6264692,8.2104036],[-.2472809,-.6238583,8.2168633],[-.2419726,-.62119,8.2233082],[-.2366777,-.6184644,8.2297396],[-.2313984,-.6156815,8.2361586],[-.2261361,-.6128406,8.242568],[-.2208941,-.6099422,8.2489678],[-.215675,-.6069864,8.2553591],[-.2104811,-.6039727,8.2617439],[-.2053144,-.6009007,8.2681244],[-.2001786,-.5977707,8.2745008],[-.1950766,-.5945827,8.2808744],[-.1900101,-.5913356,8.2872487],[-.1849834,-.5880299,8.2936235],[-.18,-.5846656,8.3]]},{id:"basilic",name:"Basilic ulnar outflow",kind:"vein",layer:"dorsal",from:"dorsal-ulnar",to:null,parent:null,parentAt:null,r0:.034,r1:.039,points:[[2.5,-.533695,7.65],[2.4943193,-.5357702,7.6568099],[2.4886348,-.5378479,7.6636107],[2.4829418,-.5399299,7.6704078],[2.4772444,-.5420145,7.6771964],[2.4715391,-.544103,7.6839803],[2.4658286,-.5461944,7.6907567],[2.4601113,-.5482893,7.6975274],[2.4543876,-.5503875,7.7042916],[2.4486582,-.5524887,7.7110486],[2.4429212,-.5545937,7.7178006],[2.4371795,-.5567011,7.7245442],[2.4314294,-.5588125,7.7312836],[2.4256741,-.5609266,7.7380151],[2.4199123,-.5630438,7.7447402],[2.4141433,-.5651644,7.7514597],[2.4083692,-.5672875,7.7581709],[2.402587,-.5694142,7.7648775],[2.396799,-.5715437,7.7715767],[2.3910055,-.5736757,7.7782682],[2.3852035,-.5758114,7.7849554],[2.3793961,-.5779496,7.7916345],[2.3735827,-.5800904,7.7983065],[2.3677611,-.5822345,7.8049737],[2.3619341,-.5843811,7.811633],[2.3561011,-.5865301,7.8182849],[2.3502597,-.5886825,7.8249321],[2.3444126,-.5908371,7.8315717],[2.3385596,-.592994,7.8382037],[2.3326989,-.5951539,7.8448302],[2.3268315,-.5973163,7.8514502],[2.320958,-.5994809,7.8580626],[2.3150786,-.6016475,7.8646677],[2.3091908,-.6038171,7.8712679],[2.3032968,-.6059889,7.8778609],[2.2973966,-.6081626,7.8844466],[2.2914901,-.6103382,7.8910251],[2.2855762,-.6125162,7.8975976],[2.2796552,-.6146964,7.904164],[2.2737278,-.6168783,7.9107232],[2.2677939,-.619062,7.9172754],[2.2618537,-.6212473,7.9238205],[2.2559068,-.6234343,7.9303589],[2.249952,-.6256233,7.9368918],[2.2439907,-.6278138,7.9434178],[2.2380228,-.6300057,7.9499369],[2.2320484,-.6321989,7.9564492],[2.2260673,-.6343933,7.9629547],[2.2200795,-.6365888,7.9694535],[2.2140851,-.6387854,7.9759457],[2.2080839,-.6409829,7.9824313],[2.202076,-.6431813,7.9889104],[2.1960609,-.6453806,7.9953833],[2.1900391,-.6475806,8.0018499],[2.1840106,-.6497811,8.0083099],[2.1779754,-.6519819,8.0147634],[2.1719335,-.654183,8.0212106],[2.165885,-.6563842,8.0276513],[2.1598298,-.6585854,8.0340857],[2.153768,-.6607865,8.0405139],[2.1476996,-.6629872,8.0469357],[2.1416245,-.6651876,8.0533516],[2.1355423,-.6673875,8.0597617],[2.1294536,-.6695866,8.0661658],[2.1233583,-.6717848,8.0725639],[2.1172565,-.6739818,8.078956],[2.1111483,-.6761775,8.0853423],[2.1050337,-.6783717,8.0917226],[2.0989128,-.6805642,8.0980971],[2.0927858,-.6827547,8.1044658],[2.0866515,-.6849434,8.1108299],[2.0805106,-.6871298,8.1171888],[2.0743638,-.6893136,8.1235421],[2.0682111,-.6914945,8.1298899],[2.0620526,-.6936722,8.1362322],[2.0558864,-.6958471,8.1425712],[2.0497146,-.6980183,8.1489048],[2.0435375,-.7001855,8.1552331],[2.0373539,-.7023487,8.1615574],[2.0311638,-.7045076,8.167878],[2.0249689,-.7066615,8.1741934],[2.0187676,-.7088105,8.1805054],[2.0125603,-.7109542,8.186814],[2.0063487,-.7130917,8.1931177],[2.0001298,-.7152238,8.1994198],[1.9939067,-.7173488,8.2057175],[1.9876777,-.7194672,8.2120128],[1.9814438,-.7215782,8.2183052],[1.9752047,-.7236814,8.2245953],[1.9689608,-.7257764,8.2308831],[1.9627119,-.7278627,8.2371693],[1.9564589,-.7299396,8.2434533],[1.9502005,-.7320072,8.2497371],[1.943939,-.734064,8.2560186],[1.937672,-.7361105,8.2623009],[1.9314017,-.7381453,8.2685824],[1.9251285,-.7401678,8.2748633],[1.9188503,-.7421781,8.2811462],[1.9125693,-.7441748,8.2874296],[1.9062858,-.7461571,8.293714],[1.9,-.7481245,8.3]]}]}});var jl=Ct(()=>{});async function Ld(){let i=new Qa,[e,t]=await Promise.all([i.loadAsync(new URL(Ed,import.meta.url).href),i.loadAsync(new URL(Rd,import.meta.url).href)]),n=new bt;n.name="Volumetric mesh hand with illustrative vasculature";let r={uContactLight:{value:0},uFingerOffset:{value:0}},s=new at({color:5021331,emissive:731429,emissiveIntensity:.2,transparent:!0,opacity:.19,roughness:.52,metalness:.08,depthWrite:!1,side:jt});s.onBeforeCompile=l=>{Object.assign(l.uniforms,r),l.vertexShader=`varying vec3 vHandPosition;
`+l.vertexShader,l.vertexShader=l.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vHandPosition=transformed;`),l.fragmentShader=`varying vec3 vHandPosition;
uniform float uContactLight;
uniform float uFingerOffset;
`+l.fragmentShader,l.fragmentShader=l.fragmentShader.replace("#include <opaque_fragment>",`
      float edge=pow(1.0-abs(dot(normalize(normal),normalize(vViewPosition))),2.2);
      diffuseColor.a*=.28+edge*.72;
      float contact=1.0-smoothstep(.03,.22,abs(vHandPosition.z*${.96}+uFingerOffset-2.34));
      outgoingLight+=vec3(.2,.5,.4)*contact*uContactLight*.4;
      #include <opaque_fragment>
    `)},e.scene.traverse(l=>{l.isMesh&&(l.material=s,l.castShadow=!1,l.receiveShadow=!1,l.renderOrder=3)}),n.add(e.scene);let a;t.scene.traverse(l=>{l.isMesh&&(a=l)}),a.updateMatrixWorld(!0);let o=new Sn(new Fa(a.geometry),new yn({color:8638397,transparent:!0,opacity:.13,depthWrite:!1,depthTest:!0}));o.name="Anatomical hand mesh",o.renderOrder=4,n.add(o);let c=wd(Pd);return n.add(c.group),{finger:n,fingerLight:r,updateAnatomy:l=>{c.arterial.emissiveIntensity=.025+(l.contact?.018:0)*(1+Math.sin(l.elapsed*Math.PI*2*1.2))}}}var Dd=Ct(()=>{En();Sd();vd();Td();Cd();Id();jl()});function Nd(){let i=new T().fromArray(ja.emitter),e=new T().fromArray(ja.detector);return[[-.045,-.115,1.36],[0,-.005,1.58],[.045,.075,1.8]].map((n,r)=>{let s=new T().fromArray(n),a=new Di(i.clone(),new T(-.205,-.2,1.48+(r-1)*.09),s.clone().add(new T(-.1,-.025,-.075)),s.clone()),o=new Di(s.clone(),s.clone().add(new T(.105,-.035,.075)),new T(.205,-.2,1.66+(r-1)*.09),e.clone());return{outgoing:a,returned:o,scatter:s,primary:r===1}})}var Tn,ja,Ud=Ct(()=>{En();Tn=Object.freeze({outgoing:16765579,returned:9035758,scatter:14213852}),ja=Object.freeze({emitter:[-.23,-.363,1.57],detector:[.24,-.363,1.57],scatter:[0,-.005,1.58]})});function Fd(i,e){let t=new Set(e),n=[],r=new yn({color:9099463,transparent:!0,opacity:0,depthWrite:!1});i.traverse(y=>{y.isMesh&&t.has(y.material)&&n.push(y)});let s=[...t].map(y=>({material:y,opacity:y.opacity,depthWrite:y.depthWrite}));for(let{material:y}of s)y.transparent=!0;for(let y of n){let A=new Sn(new vr(y.geometry,5),r);if(A.name="Case inspection mesh",A.renderOrder=5,y.add(A),y.geometry.type==="BoxGeometry"){y.geometry.computeBoundingBox();let C=y.geometry.boundingBox,H=C.getSize(new T),O=C.getCenter(new T),F=new Sn(new vr(new Ot(H.x,H.y,H.z)),r);F.position.copy(O),F.renderOrder=5,y.add(F)}}let a=new bt;a.name="Reflective PPG optical chamber",i.add(a);let o=Object.fromEntries(Object.entries(ja).map(([y,A])=>[y,new T().fromArray(A)])),c=new Pe(new Ot(1.02,.038,1.05),new at({color:1059880,metalness:.08,roughness:.65}));c.position.set(0,-.478,1.57),c.name="Optical sensor board",a.add(c);let l=new at({color:3293759,metalness:.18,roughness:.45}),h=new Pe(new vn(.091,.091,.081,24),l);h.position.set(-.23,-.4185,1.57),a.add(h);let d=new at({color:Tn.outgoing,emissive:Tn.outgoing,emissiveIntensity:1.05,roughness:.3,metalness:0}),u=new Pe(new Tr(.065,24,12,0,Math.PI*2,0,Math.PI/2),d);u.position.set(-.23,-.394,1.57),u.scale.y=.48,u.name="Light emitter",a.add(u);let p=new Pe(new Fi(.078,.009,6,28),new mt({color:Tn.outgoing,toneMapped:!1}));p.rotation.x=-Math.PI/2,p.position.set(-.23,-.377,1.57),a.add(p);let g=new Pe(new Ot(.232,.081,.216),l);g.position.set(.24,-.4185,1.57),a.add(g);let _=new at({color:3307400,emissive:Tn.returned,emissiveIntensity:.33,roughness:.28,metalness:.1}),m=new Pe(new Ot(.166,.014,.15),_);m.position.set(.24,-.371,1.57),m.name="Photodetector on same underside plane",a.add(m);let f=new Sn(new vr(new Ot(.19,.014,.174)),new yn({color:Tn.returned}));f.position.copy(m.position),f.renderOrder=7,a.add(f);let v=Nd(),M=[],x=[],D=new Tr(.022,10,8),R={outgoing:new mt({color:Tn.outgoing,toneMapped:!1}),returned:new mt({color:Tn.returned,toneMapped:!1})},I=new T(0,1,0);for(let[y,A]of v.entries()){for(let C of["outgoing","returned"]){let H=Tn[C],O=A[C],F=new mt({color:H,transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1}),Y=new Pe(new Rr(O,40,A.primary?.013:.0075,6,!1),F);if(Y.name=(C==="outgoing"?"Emitted light into tissue":"Backscattered light to detector")+" "+y,Y.renderOrder=7,a.add(Y),M.push({material:F,primary:A.primary,name:C}),A.primary){let V=new Pe(new Na(.027,.078,8),R[C]),j=C==="outgoing"?.54:.61;V.position.copy(O.getPointAt(j)),V.quaternion.setFromUnitVectors(I,O.getTangentAt(j).normalize()),V.name=C+" direction",a.add(V)}}for(let C=0;C<2;C++){let H=new Pe(D,R.outgoing);H.name="Light packet "+y+" "+C,a.add(H),x.push({mesh:H,route:A,offset:(C*.5+y*.11)%1})}for(let C=0;C<4;C++){let H=A.scatter.clone().add(new T(Math.sin(C*2.3+y)*.035,Math.cos(C*1.7)*.025,Math.sin(C*1.9)*.028)),O=new mt({color:Tn.scatter,transparent:!0,opacity:0,depthWrite:!1}),F=new Pe(new Tr(.009,6,4),O);F.position.copy(H),F.renderOrder=7,F.name="Illustrative tissue scattering site",a.add(F),M.push({material:O,primary:!1,name:"scatter"})}}let P=0;return a.visible=!1,{anchors:o,group:a,update(y,A){let C=y.phase==="record"||y.phase==="analyse",H=C?1:0;P=Bt.lerp(P,H,1-Math.exp(-Math.min(A||1/60,.1)*7));for(let{material:F,opacity:Y,depthWrite:V}of s)F.opacity=Y*(1-P*.98),F.depthWrite=P<.15&&V;r.opacity=P*.115,a.visible=P>.02;let O=.92+.08*Math.sin(y.elapsed*Math.PI*2*1.2);d.emissiveIntensity=.85+O*.35,_.emissiveIntensity=.22+.18*O;for(let F of M)F.material.opacity=P*(F.name==="scatter"?.42:F.primary?.82:.31)*(F.name==="returned"?O:1);for(let F of x){let Y=(y.elapsed*.43+F.offset)%1,V=Y<.5?"outgoing":"returned",j=F.route[V];F.mesh.position.copy(j.getPointAt(Y<.5?Y*2:(Y-.5)*2)),F.mesh.material=R[V],F.mesh.scale.setScalar(F.route.primary?1:.72)}return P}}}var Od=Ct(()=>{En();Ud()});var Bd={};lu(Bd,{createDevice:()=>x5});function _5(i){let e=new bt,t=(n,r)=>{let s=new r;return n.forEach(([a,o],c)=>c?s.lineTo(a,o):s.moveTo(a,o)),s.closePath(),s};for(let n of gd){let r=t(n.outline,Er);for(let a of n.holes)r.holes.push(t(a,Ni));let s=new Pe(new hs(r,{depth:.026,bevelEnabled:!0,bevelSegments:2,steps:1,bevelSize:.004,bevelThickness:.004,curveSegments:12}),i);s.rotation.z=Math.PI/2,s.castShadow=!0,s.receiveShadow=!0,e.add(s)}return e.rotation.x=-Math.PI/2,e.position.y=.77,e}async function x5(i,e,t,n=()=>{}){let r=matchMedia("(prefers-reduced-motion: reduce)"),s=!r.matches,a=0,o=0,c=!1,l=()=>{};i.classList.remove("ready"),i.setAttribute("aria-busy","true");let h=new xa({alpha:!0,antialias:!0,powerPreference:"low-power"});h.setPixelRatio(Math.min(devicePixelRatio,1.7)),h.toneMapping=ll,h.toneMappingExposure=.95,h.shadowMap.enabled=!0,h.shadowMap.type=cl,h.setClearColor(0,0),h.domElement.setAttribute("aria-hidden","true"),i.append(h.domElement),h.domElement.addEventListener("webglcontextlost",Z=>{Z.preventDefault(),c=!0,i.classList.remove("ready"),i.setAttribute("aria-busy","true"),cancelAnimationFrame(a),a=0}),h.domElement.addEventListener("webglcontextrestored",()=>{c=!1,o=0,l()});let d=new yr,u=new xt(34,1,.1,80),p=new Mr(h),g=new Ka;d.environment=p.fromScene(g,.04).texture,g.dispose(),p.dispose(),d.environmentIntensity=.35,d.add(new Ga(16054261,2108710,.85));let _=new pi(16777215,2.3);_.position.set(-3,7,5),_.castShadow=!0,_.shadow.mapSize.set(1024,1024),Object.assign(_.shadow.camera,{left:-7,right:7,top:7,bottom:-7}),_.shadow.normalBias=.025,d.add(_);let m=new pi(14348004,3);m.position.set(5,3,-3),d.add(m);let f=new pi(16777215,1);f.position.set(1,1,7),d.add(f);let v=new bt;d.add(v);let M=3481,x=()=>(M=1664525*M+1013904223>>>0,M/4294967296),D=document.createElement("canvas");D.width=1024,D.height=1536;let R=D.getContext("2d"),I=R.createImageData(1024,1536);for(let Z=0;Z<I.data.length;Z+=4){let ve=155+x()*90;I.data[Z]=ve,I.data[Z+1]=ve,I.data[Z+2]=ve,I.data[Z+3]=255}R.putImageData(I,0,0);let P=new ss(D);P.colorSpace=_t,P.anisotropy=8;let y=new at({color:329222,roughness:.82,metalness:0,map:P,bumpMap:P,bumpScale:.027}),A=y.clone();A.color.set(526601),A.bumpScale=.037;let C=y.clone();C.color.set(1053201),C.roughness=.72;let H=new at({color:197892,roughness:.86,side:Et}),O=new at({color:131843,roughness:.9}),F=(Z,ve,Ce,Ge,L,ae,X=y,K=.035)=>{let de=new Pe(new Za(Z,ve,Ce,3,K),X);return de.position.set(Ge,L,ae),de.castShadow=!0,de.receiveShadow=!0,v.add(de),de};F(2.7,.17,4.5,0,-.59,0),F(.18,1.12,4.5,-1.26,-.015,0),F(.18,1.12,4.5,1.26,-.015,0),F(2.44,1.12,.18,0,-.015,-2.16),F(2.7,.045,4.5,0,.56,0,O,.012),F(2.73,.18,4.53,0,.675,0,A,.035),v.add(_5(C));let Y=new Er;Y.moveTo(-1.3,-.64),Y.lineTo(1.3,-.64),Y.quadraticCurveTo(1.35,-.64,1.35,-.59),Y.lineTo(1.35,.51),Y.quadraticCurveTo(1.35,.56,1.3,.56),Y.lineTo(-1.3,.56),Y.quadraticCurveTo(-1.35,.56,-1.35,.51),Y.lineTo(-1.35,-.59),Y.quadraticCurveTo(-1.35,-.64,-1.3,-.64);let V=new Ni;V.absarc(0,-.015,.505,0,Math.PI*2,!0),Y.holes.push(V);let j=new Pe(new hs(Y,{depth:.19,bevelEnabled:!0,bevelSegments:2,bevelSize:.009,bevelThickness:.009,curveSegments:64}),y);j.position.z=2.14,j.castShadow=!0,j.receiveShadow=!0,v.add(j);let z=new Pe(new vn(.505,.505,2.3,64,1,!0),H);z.rotation.x=Math.PI/2,z.position.set(0,-.015,.99),z.receiveShadow=!0,v.add(z);let ce=new Pe(new Fi(.515,.025,12,64),C);ce.position.set(0,-.015,2.34),v.add(ce);let me=new at({color:3422518,metalness:.88,roughness:.32}),Ae=new at({color:131843,roughness:.7});for(let Z of[-1.05,1.05])for(let ve of[-1.86,1.86]){let Ce=new Pe(new vn(.155,.155,.012,32),O);Ce.position.set(Z,.77,ve),v.add(Ce);let Ge=new Pe(new vn(.12,.135,.027,32),me);Ge.position.set(Z,.785,ve),Ge.castShadow=!0,v.add(Ge);let L=new Pe(new vn(.054,.054,.005,6),Ae);L.position.set(Z,.801,ve),L.rotation.y=.25,v.add(L)}let Be=new at({color:527113,emissive:16777215,emissiveIntensity:.02,roughness:.6}),qe=new Pe(new Fi(.486,.008,8,96),Be);qe.position.set(0,-.015,2.352),v.add(qe);let k=new ui(16775920,2.5,2.8,1.5);k.position.set(0,.2,1.72),v.add(k);let ie=document.createElement("canvas");ie.width=256,ie.height=256;let Me=ie.getContext("2d"),re=Me.createRadialGradient(128,128,0,128,128,128);re.addColorStop(0,"rgba(255,255,255,0)"),re.addColorStop(.83,"rgba(255,255,255,0)"),re.addColorStop(.9,"rgba(255,255,255,.8)"),re.addColorStop(.96,"rgba(255,255,255,.15)"),re.addColorStop(1,"rgba(255,255,255,0)"),Me.fillStyle=re,Me.fillRect(0,0,256,256);let we=new Pe(new Ua(.443,.545,96),new mt({map:new ss(ie),color:15990775,transparent:!0,opacity:.025,depthWrite:!1,depthTest:!0,blending:ca,toneMapped:!1}));we.position.set(0,-.015,2.369),we.renderOrder=6,v.add(we);let Oe=new at({color:12107193,roughness:.85});F(.47,.22,.32,0,-.16,-2.31,O),F(.38,.18,.35,0,-.16,-2.45,Oe);let Ne=new Li([new T(0,-.16,-2.6),new T(.06,-.1,-3.2),new T(.4,0,-3.7),new T(.4,.13,-4.5),new T(.13,.19,-5)]),Ze=new Pe(new Rr(Ne,48,.06,10,!1),Oe);Ze.castShadow=!0,v.add(Ze);let Q=Fd(v,[y,A,C,H,O,me,Ae]),ne=i.querySelector(".optical-labels"),w=["source","detector"].map(Z=>({name:Z,node:ne.querySelector("."+Z+"-part"),line:ne.querySelector("."+Z+"-leader"),point:ne.querySelector("."+Z+"-point")})),Se=new T,te=Z=>{if(ne.classList.toggle("visible",Z>.55),Z<=.02)return;v.updateMatrixWorld(!0);let ve=i.clientWidth,Ce=i.clientHeight;for(let Ge of w){Se.copy(Q.anchors[Ge.name==="source"?"emitter":"detector"]).applyMatrix4(v.matrixWorld).project(u);let L=(Se.x*.5+.5)*ve,ae=(-Se.y*.5+.5)*Ce,X=Bt.clamp(L+(Ge.name==="source"?-116:24),12,ve-108),K=Bt.clamp(ae+(Ge.name==="source"?34:66),12,Ce-40);Ge.node.style.transform=`translate(${X}px,${K}px)`;for(let[de,fe]of Object.entries({x1:L,y1:ae,x2:X+48,y2:K}))Ge.line.setAttribute(de,String(fe));Ge.point.setAttribute("cx",String(L)),Ge.point.setAttribute("cy",String(ae))}},{finger:ge,fingerLight:oe,updateAnatomy:De}=await Ld();ge.scale.setScalar(.96),ge.position.y=-.015+.16,v.add(ge);let _e=new Pe(new br(20,20),new Oa({opacity:.1,depthWrite:!1}));_e.rotation.x=-Math.PI/2,_e.position.y=-1.8,_e.receiveShadow=!0,d.add(_e);let E=!0,b=!1,B=0,$=0,q=0,J=0,ye=0,he=0,pe=r.matches?12:0,$e=0,ee=-1,be=()=>{e.setAttribute("aria-pressed",String(s)),t(s)},Le=Z=>{if(a=0,!E||document.hidden||c)return;let ve=(o?Math.max(0,(Z-o)/1e3):0)*1.2;o=Z,s&&(pe+=ve);let Ce=gh(pe);ge.position.z=Bt.lerp(3.28,1.22,Ce.insertion);let Ge=-.12+q+ye+(s?Math.sin(pe*.16)*.06:0),L=.01+J+he;v.rotation.y=Bt.lerp(v.rotation.y,Ge,.075),v.rotation.x=Bt.lerp(v.rotation.x,L,.075),v.rotation.z=-.025,v.position.y=s?Math.sin(pe*.45)*.035:0;let ae=Ce.contact?Bt.smoothstep(Ce.elapsed,2.6,4):Ce.phase==="withdraw"?Math.pow(Ce.insertion,2):0;Be.emissiveIntensity=.02+ae*3.8,k.intensity=.15+ae*4,we.material.opacity=.025+ae*.95,oe.uContactLight.value=ae,oe.uFingerOffset.value=ge.position.z,De(Ce);let X=Q.update(Ce,ve);i.dataset.cutaway=String(X>.5),i.dataset.opticalMode="reflective",te(X),(Z-ee>80||ee<0)&&(n(Ce),ee=Z),h.render(d,u),!c&&!i.classList.contains("ready")&&(i.classList.add("ready"),i.setAttribute("aria-busy","false")),!c&&(s||b||$e-- >0)&&(a=requestAnimationFrame(Le))};l=()=>{$e=35,!a&&E&&!document.hidden&&!c&&(a=requestAnimationFrame(Le))};let Ue=()=>{let Z=i.clientWidth,ve=i.clientHeight;!Z||!ve||(u.aspect=Z/ve,u.position.set(2.8,10,u.aspect<.85?19:18),u.lookAt(.9,-.5,2),u.updateProjectionMatrix(),h.setSize(Z,ve),l())};new ResizeObserver(Ue).observe(i),new IntersectionObserver(([Z])=>{E=Z.isIntersecting,o=0,E?l():a&&(cancelAnimationFrame(a),a=0)},{rootMargin:"100px"}).observe(i),document.addEventListener("visibilitychange",()=>{o=0,document.hidden&&a?(cancelAnimationFrame(a),a=0):l()}),i.addEventListener("pointerdown",Z=>{b=!0,B=Z.clientX,$=Z.clientY,i.setPointerCapture(Z.pointerId),l()}),i.addEventListener("pointermove",Z=>{if(b)q=Bt.clamp(q+(Z.clientX-B)*.006,-.65,.65),J=Bt.clamp(J+(Z.clientY-$)*.003,-.16,.2),B=Z.clientX,$=Z.clientY;else if(s&&Z.pointerType!=="touch"){let ve=i.getBoundingClientRect();ye=((Z.clientX-ve.left)/ve.width-.5)*.07,he=((Z.clientY-ve.top)/ve.height-.5)*.04}l()});for(let Z of["pointerup","pointercancel"])i.addEventListener(Z,()=>{b=!1,l()});return i.addEventListener("pointerleave",()=>{ye=0,he=0,l()}),e.addEventListener("click",()=>{s=!s,o=0,be(),l()}),r.addEventListener("change",Z=>{s=!Z.matches,Z.matches&&(pe=12),ee=-1,be(),l()}),document.getElementById("demo-replay").addEventListener("click",()=>{pe=r.matches?12:0,q=0,J=0,o=0,ee=-1,r.matches||(s=!0),be(),l()}),v.rotation.set(.01,-.12,-.025),Ue(),be(),{request:l}}var Hd=Ct(()=>{En();pd();fd();md();oo();Dd();jl();Od()});oo();var b5={readingTime:"\u2248 15 seconds",readingTimeDetail:"for an initial pulse estimate",deviceLoading:"Loading the 3D animation\u2026",deviceUnavailable:"The 3D animation is unavailable on this device.",emitterLabel:"Emitter",detectorLabel:"Detector",fingerTissue:"Finger tissue",opticalDetailLabel:"Enlarged reflective PPG illustration. Emitter and detector are on the same side; light scatters in tissue and returns to the detector.",arteryKey:"Arteries",veinKey:"Veins",opticalKey:"Light",opticalTitle:"Reflective PPG",opticalDescription:"Emitter and detector sit together. Light scatters in tissue and returns to the detector.",anatomyNote:"Illustration, not an image of a patient\u2019s vessels.",sensorOne:"Sensor 1",sensorTwo:"Sensor 2",appDevice:"Device",appConnected:"Connected",appRest:"Adult at rest",appMeasurement:"Measurement window",appRespiratoryFeatures:"Respiratory features in PPG",appRespiratoryText:"Slow changes in baseline and pulse amplitude",appSpO2:"SpO\u2082 estimate",appHbA1c:"HbA1c estimate",appWaveforms:"Waveforms",appFullTrace:"Full trace \xB7 60 s",appAmplitude:"Relative amplitude (counts)",appElapsed:"Elapsed",appPulseWave:"Pulse waveform",itmoLabel:"ITMO University",navSoftware:"Software",calcProcessing:"Processing",softwareEyebrow:"Our own Perolab software",softwareMeta:"From recording to result",softwareTitle:"The signal on screen.<br><span>The whole process in view.</span>",softwareIntro:"We have developed our own software for Windows and Android. It displays optical channels, processes recordings and shows research estimates. Versions for iOS and macOS are in development.",platformsLabel:"Software platforms",developed:"Developed",interfacePreview:"Software interface demo",appAcquisition:"Acquisition",appSensor:"Sensor",appSensorValue:"Multi-wavelength PPG",appProtocol:"Protocol",appProtocolValue:"Breathing study \xB7 60 s",appDuration:"Recording duration",appDemo:"Start demo recording",appAccelerated:"An accelerated demonstration of a 60-second recording.",appRecording:"Last completed recording",appComplete:"Ready",appResearchValues:"Demonstration data. SpO\u2082 and HbA1c are research estimates.",appStep1:"Acquire the signal",appStep1Text:"Software receives the optical channels and builds a multi-wavelength recording.",appStep2:"Check the quality",appStep2Text:"Assess signal stability and identify usable portions of the recording.",appStep3:"Extract features",appStep3Text:"Analyse waveform shape, amplitude, spectrum and relationships between channels.",appStep4:"Display estimates",appStep4Text:"Pulse, breathing and experimental SpO\u2082 and HbA1c estimates appear in the interface.",connectionsTitle:"Connectivity",wiredConnection:"Wired connection",wirelessStatus:"Wireless connection",bluetoothConnection:"Wireless data transfer",wifiStatus:"Wireless connection",wifiConnection:"For a compatible hardware version",connectionNote:"USB-C, Wi-Fi and Bluetooth LE. Wireless transfer is enabled with the corresponding firmware on compatible hardware.",appRecordingStatus:"Recording the signal",appQualityStatus:"Checking signal quality",appFeatureStatus:"Extracting features",appEstimateStatus:"Preparing estimates",appTimeAxis:"Time, s",aiDataTitle:"What goes in",aiDataText:"Pulse shape, channel relationships, spectral features and recording quality.",aiCompareTitle:"How we choose the model",aiCompareText:"Compare XGBoost with LightGBM and a simple baseline using the same data.",aiValidationTitle:"How we test results",aiValidationText:"Test on unseen participants with reference HbA1c. Keep each person\u2019s recordings within one training or evaluation group.",aiBPPlan:"Blood pressure is planned as a separate model with its own evaluation. This feature is still in development.",aiDiagramLabel:"Candidate HbA1c architecture: multi-wavelength PPG, processing and features, an XGBoost decision-tree ensemble and an HbA1c estimate. A separate blood pressure model is planned.",aiArchitecture:"Candidate model architecture",aiFeatureTitle:"Processing and features",aiFeatureWave:"Wave shape",aiFeatureChannels:"Channels",aiFeatureSpectrum:"Spectrum",aiEnsemble:"Decision-tree ensemble",aiEnsembleText:"Trees learn sequentially and their predictions are combined.",aiSeparateBP:"Separate model \xB7 planned",skip:"Skip to content",navigation:"Main navigation",navApproach:"Technology",navSignals:"Research",navDoctors:"For clinicians",contact:"Get in touch",heroEyebrow:"Developed in Russia",heroTitle:"A new approach<br><span>to noninvasive<br>health monitoring.</span>",heroDescription:"Exploring what a pulse waveform can tell us about the human body. Through light, a compact device and signal analysis.",heroCta:"A conversation with clinicians",heroMore:"The technology",heroNote:"A research prototype. Open to new questions.",deviceLabel:"Animated black device with a relief ITMO logo and a circular opening. A volumetric mesh hand with illustrative vessels inserts its index finger. A cutaway shows reflective PPG during calculation.",lightTitle:"Optical signal. Data analysis.",lightDescription:"Anatomical illustration and reflective PPG",dragHint:"Drag to explore",pauseMotion:"Pause animation",playMotion:"Resume animation",heroBottom:"Multi-wavelength photoplethysmography",prototype:"PEROLAB prototype",navAI:"AI model",heroAI:"Our own AI model",heroAIDetail:"HbA1c and blood pressure \xB7 in development",aiEyebrow:"Developed by Perolab",inDevelopment:"In development",aiTitle:"Our own AI model.<br><span>Exploring more from PPG.</span>",aiIntro:"We are developing our own artificial intelligence model to estimate HbA1c and blood pressure from multi-wavelength optical signals.",aiContext:"For HbA1c, our lead candidate is XGBoost, a gradient-boosted tree model. It combines optical and temporal PPG features and captures nonlinear relationships between them.",aiInput:"Multi-wavelength PPG",aiCore:"Perolab model",aiCoreStatus:"Development and training",aiHbOutput:"Research estimate",aiBPOutput:"Blood pressure",aiNote:"Simplified architecture under development. Algorithm choice and accuracy still need to be established on our own data.",demoBadge:"Demo",monitorTitle:"From signal to estimate",calcOptics:"Channels",calcFeatures:"Features",monitorPulse:"Pulse",monitorBreathing:"Breathing",pulseUnit:"bpm",breathingUnit:"br/min",estimateTag:"Estimate",experimentalTag:"Experimental",bpTitle:"Blood pressure",planned:"Planned",demoProgress:"Calculation demonstration progress",monitorNote:`Illustrative interface.
Example values.`,replay:"Replay",phaseInsert:"Finger approaching",phaseRecord:"Recording optical signals",phaseAnalyse:"Analysing signal features",phaseResult:"Example results",phaseWithdraw:"Recording complete",phaseReady:"Ready for a new recording",bpDescription:"We plan to investigate blood pressure estimation from PPG characteristics. This feature has not been implemented yet.",hbaTab:"HbA1c",signalTagHb:"Experimental model",signalTitleHb:"HbA1c estimate",signalTextHb:"We study waveform shape, spectral characteristics and relationships between optical channels to develop our own AI model for HbA1c.",signalDetailHb:"Wave shape, spectrum and relationships between channels",hbaCaption:"Multi-wavelength signals: features for the HbA1c model",hbaExample:"Illustrative estimate",hbaNote:"Example values, not a real measurement. Reference validation is still required.",hbaAILink:"Our AI model is in development",approachEyebrow:"From light to signal",approachTitle:"A small device.<br><span>A big research question.</span>",approachIntro:"How much useful information can we extract from light interacting with tissue? We are building a tool to investigate that question.",processLabel:"How it works",process1Title:"Illuminate",process1Text:"Light illuminates the finger inside an enclosed chamber.",process2Title:"Record",process2Text:"Optical channels capture changes in the reflected light.",process3Title:"Analyse",process3Text:"Software extracts the pulse waveform and estimates its characteristics.",noninvasive:"No skin puncture",approachFooter:"We measure an optical signal. Then investigate what we can learn from it.",signalsEyebrow:"Behind the waveform",signalsMeta:"Signal \u2192 features \u2192 hypotheses",signalsTitle:"One waveform.<br><span>Several lines of enquiry.</span>",signalsIntro:"The pulse waveform changes with every heartbeat. Its slower variations may also carry information about breathing.",illustration:"Illustrative signal",signalTabs:"Choose a signal",pulseTab:"Pulse",breathingTab:"Breathing",pulseCaption:"Fast variations: cardiac rhythm",breathingCaption:"Slower variations: respiratory modulation",amplitude:"Relative amplitude",demoNote:"A schematic illustration, not a patient recording.",signalTagPulse:"PPG-derived estimate",signalTitlePulse:"Pulse rate",signalTextPulse:"The recurring pulse waveform helps estimate heart rate. The result depends on signal quality and recording conditions.",signalDetailLabel:"What we analyse",signalDetailPulse:"Intervals between pulse waves",signalTagBreathing:"PPG-derived estimate",signalTitleBreathing:"Breathing rate",signalTextBreathing:"Breathing can modulate the baseline and amplitude of the pulse waveform. We analyse these slower changes to estimate respiratory rate.",signalDetailBreathing:"Slow variations in baseline and pulse amplitude",researchLabel:"The next stage",researchTitle:"Clinical data and AI training",researchText:"Our next stage is clinical data collection and training AI models to estimate HbA1c and blood pressure.",researchStatus:"HbA1c and blood pressure",doctorsEyebrow:"A conversation comes first",doctorsMeta:"For clinicians and researchers",doctorsTitle:"Good questions<br>move <span>research forward.</span>",doctorsIntro:"Before taking the next step, we want to hear from clinicians. Where might this approach be useful, and which limitations should we address from the outset?",doctorsCta:"Share your perspective",question1Title:"Practical relevance",question1Text:"In which research or clinical settings could the optical signal be useful?",question2Title:"Trust in the data",question2Text:"What comparisons and measurement conditions are needed to assess the method?",question3Title:"The user experience",question3Text:"What matters for comfortable recording, understandable results and everyday use?",partnersEyebrow:"Open to collaboration",partnersTitle:"The next step<br>can be taken <span>together.</span>",partnersText:"We are looking for research partners, grant opportunities and support for further investigation. Our priority now is feedback from clinicians and testing our research hypotheses.",partnersCta:"Discuss collaboration",footerTagline:"Study the signal. Find the meaning.",backToTop:"Back to top",researchNote:"Research prototype. Not intended for diagnosis or medical decisions. SpO\u2082 and HbA1c estimates have not been validated against reference measurements.",close:"Close",feedbackEyebrow:"Your perspective matters",feedbackTitle:"Let\u2019s talk.",feedbackIntro:"Ask a question, suggest a use case or tell us what we should investigate.",nameLabel:"Your name (optional)",messageLabel:"Your question or feedback",emailNote:"Your email app will open a draft addressed to a.denisova@metalab.ifmo.ru. This site does not store your text.",openEmail:"Open email draft",copyText:"Copy text",copied:"Text copied. You can email it to a.denisova@metalab.ifmo.ru.",copyFailed:"Please select and copy your message manually.",draftOpened:"If your email app did not open, copy the text and email a.denisova@metalab.ifmo.ru.",feedbackSubject:"Perolab: clinical feedback",namePrefix:"Name: "},on={deviceUnavailable:"3D-\u0430\u043D\u0438\u043C\u0430\u0446\u0438\u044F \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u0430 \u043D\u0430 \u044D\u0442\u043E\u043C \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u0435.",appRecordingStatus:"\u0417\u0430\u043F\u0438\u0441\u044C \u0441\u0438\u0433\u043D\u0430\u043B\u0430",appQualityStatus:"\u041F\u0440\u043E\u0432\u0435\u0440\u043A\u0430 \u043A\u0430\u0447\u0435\u0441\u0442\u0432\u0430 \u0441\u0438\u0433\u043D\u0430\u043B\u0430",appFeatureStatus:"\u0412\u044B\u0434\u0435\u043B\u0435\u043D\u0438\u0435 \u043F\u0440\u0438\u0437\u043D\u0430\u043A\u043E\u0432",appEstimateStatus:"\u041F\u043E\u0434\u0433\u043E\u0442\u043E\u0432\u043A\u0430 \u043E\u0446\u0435\u043D\u043E\u043A",appTimeAxis:"\u0412\u0440\u0435\u043C\u044F, \u0441",playMotion:"\u0412\u043E\u0437\u043E\u0431\u043D\u043E\u0432\u0438\u0442\u044C \u0430\u043D\u0438\u043C\u0430\u0446\u0438\u044E",signalTagBreathing:"\u041E\u0446\u0435\u043D\u043A\u0430 \u043F\u043E PPG",signalTitleBreathing:"\u0427\u0430\u0441\u0442\u043E\u0442\u0430 \u0434\u044B\u0445\u0430\u043D\u0438\u044F",signalTextBreathing:"\u0414\u044B\u0445\u0430\u043D\u0438\u0435 \u043C\u043E\u0436\u0435\u0442 \u043C\u0435\u043D\u044F\u0442\u044C \u0431\u0430\u0437\u043E\u0432\u0443\u044E \u043B\u0438\u043D\u0438\u044E \u0438 \u0430\u043C\u043F\u043B\u0438\u0442\u0443\u0434\u0443 \u043F\u0443\u043B\u044C\u0441\u043E\u0432\u043E\u0439 \u0432\u043E\u043B\u043D\u044B. \u0410\u043D\u0430\u043B\u0438\u0437 \u044D\u0442\u0438\u0445 \u043C\u0435\u0434\u043B\u0435\u043D\u043D\u044B\u0445 \u0438\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u0439 \u043F\u043E\u0437\u0432\u043E\u043B\u044F\u0435\u0442 \u043E\u0446\u0435\u043D\u0438\u0442\u044C \u0447\u0430\u0441\u0442\u043E\u0442\u0443 \u0434\u044B\u0445\u0430\u043D\u0438\u044F.",signalDetailBreathing:"\u041C\u0435\u0434\u043B\u0435\u043D\u043D\u044B\u0435 \u0438\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u044F \u0431\u0430\u0437\u043E\u0432\u043E\u0439 \u043B\u0438\u043D\u0438\u0438 \u0438 \u0430\u043C\u043F\u043B\u0438\u0442\u0443\u0434\u044B",breathingCaption:"\u041C\u0435\u0434\u043B\u0435\u043D\u043D\u044B\u0435 \u043A\u043E\u043B\u0435\u0431\u0430\u043D\u0438\u044F: \u0434\u044B\u0445\u0430\u0442\u0435\u043B\u044C\u043D\u0430\u044F \u043C\u043E\u0434\u0443\u043B\u044F\u0446\u0438\u044F",copied:"\u0422\u0435\u043A\u0441\u0442 \u0441\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u043D. \u0415\u0433\u043E \u043C\u043E\u0436\u043D\u043E \u043E\u0442\u043F\u0440\u0430\u0432\u0438\u0442\u044C \u043D\u0430 a.denisova@metalab.ifmo.ru.",copyFailed:"\u0412\u044B\u0434\u0435\u043B\u0438\u0442\u0435 \u0438 \u0441\u043A\u043E\u043F\u0438\u0440\u0443\u0439\u0442\u0435 \u0442\u0435\u043A\u0441\u0442 \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u044F \u0432\u0440\u0443\u0447\u043D\u0443\u044E.",draftOpened:"\u0415\u0441\u043B\u0438 \u043F\u043E\u0447\u0442\u043E\u0432\u0430\u044F \u043F\u0440\u043E\u0433\u0440\u0430\u043C\u043C\u0430 \u043D\u0435 \u043E\u0442\u043A\u0440\u044B\u043B\u0430\u0441\u044C, \u0441\u043A\u043E\u043F\u0438\u0440\u0443\u0439\u0442\u0435 \u0442\u0435\u043A\u0441\u0442 \u0438 \u043E\u0442\u043F\u0440\u0430\u0432\u044C\u0442\u0435 \u0435\u0433\u043E \u043D\u0430 a.denisova@metalab.ifmo.ru.",feedbackSubject:"Perolab: \u043E\u0431\u0440\u0430\u0442\u043D\u0430\u044F \u0441\u0432\u044F\u0437\u044C \u043E\u0442 \u0432\u0440\u0430\u0447\u0430",namePrefix:"\u0418\u043C\u044F: "},zd;for(let i of document.querySelectorAll("[data-i18n]"))on[zd=i.dataset.i18n]??(on[zd]=i.textContent);var Yd;for(let i of document.querySelectorAll("[data-i18n-html]"))on[Yd=i.dataset.i18nHtml]??(on[Yd]=i.innerHTML);var $d;for(let i of document.querySelectorAll("[data-i18n-aria]"))on[$d=i.dataset.i18nAria]??(on[$d]=i.getAttribute("aria-label"));var Jd="ru",gn="pulse",As=!matchMedia("(prefers-reduced-motion: reduce)").matches,Ht=i=>(Jd==="en"?b5:on)[i]??on[i]??i,xs=document.querySelector("#motion-toggle");function kd(){xs.setAttribute("aria-label",Ht(xs.getAttribute("aria-pressed")==="true"?"pauseMotion":"playMotion")),document.documentElement.dataset.motion=xs.getAttribute("aria-pressed")}function Zd(){let i=gn==="pulse"?"Pulse":gn==="breathing"?"Breathing":"Hb";for(let[e,t]of[["signal-tag","signalTag"],["signal-title","signalTitle"],["signal-description","signalText"],["signal-detail","signalDetail"]])document.getElementById(e).textContent=Ht(t+i);document.getElementById("wave-caption").textContent=Ht(gn==="pulse"?"pulseCaption":gn==="breathing"?"breathingCaption":"hbaCaption"),document.getElementById("hba-model").hidden=gn!=="hba1c",document.getElementById("wave-panel").setAttribute("aria-labelledby","tab-"+gn),Ms()}function Kd(i){Jd=i,document.documentElement.lang=i,document.querySelectorAll("[data-i18n]").forEach(e=>e.textContent=Ht(e.dataset.i18n)),document.querySelectorAll("[data-i18n-html]").forEach(e=>e.innerHTML=Ht(e.dataset.i18nHtml)),document.querySelectorAll("[data-i18n-aria]").forEach(e=>e.setAttribute("aria-label",Ht(e.dataset.i18nAria))),document.querySelectorAll("[data-lang]").forEach(e=>e.setAttribute("aria-pressed",String(e.dataset.lang===i))),document.title=i==="ru"?"Perolab Multiwavelength-PPG \xB7 \u041D\u043E\u0432\u044B\u0439 \u043F\u043E\u0434\u0445\u043E\u0434 \u043A \u043D\u0435\u0438\u043D\u0432\u0430\u0437\u0438\u0432\u043D\u043E\u043C\u0443 \u043C\u043E\u043D\u0438\u0442\u043E\u0440\u0438\u043D\u0433\u0443 \u0437\u0434\u043E\u0440\u043E\u0432\u044C\u044F.":"Perolab Multiwavelength-PPG \xB7 A new approach to noninvasive health monitoring.",document.querySelector('meta[name="description"]').content=i==="ru"?"Perolab: \u0438\u0441\u0441\u043B\u0435\u0434\u043E\u0432\u0430\u0442\u0435\u043B\u044C\u0441\u043A\u0438\u0439 \u043F\u0440\u043E\u0442\u043E\u0442\u0438\u043F \u0434\u043B\u044F \u043C\u043D\u043E\u0433\u043E\u0432\u043E\u043B\u043D\u043E\u0432\u043E\u0439 \u0444\u043E\u0442\u043E\u043F\u043B\u0435\u0442\u0438\u0437\u043C\u043E\u0433\u0440\u0430\u0444\u0438\u0438. \u041E\u043F\u0442\u0438\u0447\u0435\u0441\u043A\u0438\u0439 \u0441\u0438\u0433\u043D\u0430\u043B, \u043F\u0443\u043B\u044C\u0441, \u0434\u044B\u0445\u0430\u043D\u0438\u0435 \u0438 \u0434\u0438\u0430\u043B\u043E\u0433 \u0441 \u0432\u0440\u0430\u0447\u0430\u043C\u0438.":"Perolab: a multi-wavelength PPG research prototype. Optical signals, pulse, breathing and a conversation with clinicians.",document.getElementById("form-status").textContent="",kd(),Zd(),eu(ih),rh()}document.querySelectorAll("[data-lang]").forEach(i=>i.addEventListener("click",()=>Kd(i.dataset.lang)));document.getElementById("year").textContent=String(new Date().getFullYear());var Jn=document.getElementById("signal-canvas"),Je=Jn.getContext("2d"),nh=0,to=!1,cn=0,bs=0;function Vd(i){let e=gn==="breathing"?22:7,t=i*e+nh,n=(t*1.16%1+1)%1,r=.9*Math.exp(-Math.pow(Math.log((n+.001)/.19)/.36,2)/2)+.15*Math.exp(-Math.pow((n-.46)/.075,2))-.055*Math.exp(-Math.pow((n-.36)/.035,2)),s=Math.sin(t*2*Math.PI*.2);return gn==="breathing"?s*.22+r*(.22+s*.08):r*.68+s*.05}function Ms(){if(!Je)return;let i=Jn.clientWidth,e=Jn.clientHeight,t=Math.min(devicePixelRatio,2);(Jn.width!==Math.round(i*t)||Jn.height!==Math.round(e*t))&&(Jn.width=Math.round(i*t),Jn.height=Math.round(e*t)),Je.setTransform(t,0,0,t,0,0),Je.clearRect(0,0,i,e),Je.strokeStyle="rgba(159,198,172,.08)",Je.lineWidth=1,Je.beginPath();for(let s=0;s<i;s+=i/10)Je.moveTo(s,0),Je.lineTo(s,e);for(let s=0;s<e;s+=e/4)Je.moveTo(0,s),Je.lineTo(i,s);if(Je.stroke(),gn==="hba1c"){["#ec9c96","#b7edcf","#9bbfe5"].forEach((s,a)=>{Je.beginPath();for(let o=0;o<=i;o+=1.5)Je.lineTo(o,e*(.25+a*.28)-Vd(o/i)*e*.26*(1-a*.11));Je.strokeStyle=s,Je.lineWidth=1.5,Je.stroke()});return}let n=[];for(let s=0;s<=i;s+=1.5)n.push([s,e*.66-Vd(s/i)*e*.78]);let r=Je.createLinearGradient(0,15,0,e);r.addColorStop(0,"rgba(183,237,207,.16)"),r.addColorStop(1,"rgba(183,237,207,0)"),Je.beginPath(),Je.moveTo(0,e);for(let[s,a]of n)Je.lineTo(s,a);Je.lineTo(i,e),Je.closePath(),Je.fillStyle=r,Je.fill(),Je.beginPath();for(let[s,a]of n)Je.lineTo(s,a);if(Je.strokeStyle="#b7edcf",Je.lineWidth=1.6,Je.shadowColor="#b7edcf55",Je.shadowBlur=9,Je.stroke(),Je.shadowBlur=0,gn==="breathing"){Je.beginPath();for(let s=0;s<=i;s+=2){let a=e*.66-(Math.sin((s/i*22+nh)*Math.PI*.4)*.3+.16)*e*.78;Je.lineTo(s,a)}Je.setLineDash([4,6]),Je.strokeStyle="#c7d6a45c",Je.lineWidth=1,Je.stroke(),Je.setLineDash([])}}function Qd(i){cn=0,!(!to||document.hidden)&&(bs&&As&&(nh+=Math.min((i-bs)/1e3,.05)*.25),bs=i,Ms(),As&&(cn=requestAnimationFrame(Qd)))}function ro(){!cn&&to&&!document.hidden?cn=requestAnimationFrame(Qd):Ms()}new ResizeObserver(Ms).observe(Jn);new IntersectionObserver(([i])=>{to=i.isIntersecting,bs=0,to?ro():cn&&(cancelAnimationFrame(cn),cn=0)}).observe(Jn);document.addEventListener("visibilitychange",()=>{bs=0,document.hidden?(cancelAnimationFrame(cn),cn=0):ro()});var Bi=[...document.querySelectorAll("[data-signal]")];function Gd(i,e=!1){gn=i.dataset.signal,Bi.forEach(t=>{t.setAttribute("aria-selected",String(t===i)),t.tabIndex=t===i?0:-1}),e&&i.focus(),Zd(),ro()}Bi.forEach((i,e)=>{i.addEventListener("click",()=>Gd(i)),i.addEventListener("keydown",t=>{let n;t.key==="ArrowRight"?n=(e+1)%Bi.length:t.key==="ArrowLeft"?n=(e-1+Bi.length)%Bi.length:t.key==="Home"?n=0:t.key==="End"&&(n=Bi.length-1),n!==void 0&&(t.preventDefault(),Gd(Bi[n],!0))})});var xi=document.getElementById("feedback-dialog"),A5=document.getElementById("feedback-form"),kn=document.getElementById("feedback-message"),Wd=document.getElementById("feedback-name"),no=document.getElementById("form-status"),qd;document.querySelectorAll("[data-open-feedback]").forEach(i=>i.addEventListener("click",()=>{qd=i,no.textContent="",xi.showModal()}));xi.querySelector(".dialog-close").addEventListener("click",()=>xi.close());xi.addEventListener("click",i=>{let e=xi.getBoundingClientRect();i.target===xi&&(i.clientX<e.left||i.clientX>e.right||i.clientY<e.top||i.clientY>e.bottom)&&xi.close()});xi.addEventListener("close",()=>qd?.focus());function jd(){return(Wd.value.trim()?Ht("namePrefix")+Wd.value.trim()+`

`:"")+kn.value.trim()}A5.addEventListener("submit",i=>{if(i.preventDefault(),!kn.value.trim()){kn.value="",kn.reportValidity();return}let e="mailto:a.denisova@metalab.ifmo.ru?subject="+encodeURIComponent(Ht("feedbackSubject"))+"&body="+encodeURIComponent(jd());window.location.href=e,no.textContent=Ht("draftOpened")});document.getElementById("copy-feedback").addEventListener("click",async()=>{if(!kn.value.trim()){kn.value="",kn.reportValidity();return}try{await navigator.clipboard.writeText(jd()),no.textContent=Ht("copied")}catch{kn.focus(),kn.select(),no.textContent=Ht("copyFailed")}});Object.assign(on,{signalTagHb:"\u042D\u043A\u0441\u043F\u0435\u0440\u0438\u043C\u0435\u043D\u0442\u0430\u043B\u044C\u043D\u0430\u044F \u043C\u043E\u0434\u0435\u043B\u044C",signalTitleHb:"\u041E\u0446\u0435\u043D\u043A\u0430 HbA1c",signalTextHb:"\u0418\u0441\u0441\u043B\u0435\u0434\u0443\u0435\u043C \u0444\u043E\u0440\u043C\u0443 \u0432\u043E\u043B\u043D, \u0441\u043F\u0435\u043A\u0442\u0440\u0430\u043B\u044C\u043D\u044B\u0435 \u0445\u0430\u0440\u0430\u043A\u0442\u0435\u0440\u0438\u0441\u0442\u0438\u043A\u0438 \u0438 \u0441\u043E\u043E\u0442\u043D\u043E\u0448\u0435\u043D\u0438\u044F \u043E\u043F\u0442\u0438\u0447\u0435\u0441\u043A\u0438\u0445 \u043A\u0430\u043D\u0430\u043B\u043E\u0432 \u0434\u043B\u044F \u0440\u0430\u0437\u0440\u0430\u0431\u043E\u0442\u043A\u0438 \u0441\u043E\u0431\u0441\u0442\u0432\u0435\u043D\u043D\u043E\u0439 AI-\u043C\u043E\u0434\u0435\u043B\u0438 HbA1c.",signalDetailHb:"\u0424\u043E\u0440\u043C\u0430 \u0432\u043E\u043B\u043D, \u0441\u043F\u0435\u043A\u0442\u0440 \u0438 \u0441\u043E\u043E\u0442\u043D\u043E\u0448\u0435\u043D\u0438\u044F \u043E\u043F\u0442\u0438\u0447\u0435\u0441\u043A\u0438\u0445 \u043A\u0430\u043D\u0430\u043B\u043E\u0432",hbaCaption:"\u041C\u043D\u043E\u0433\u043E\u0432\u043E\u043B\u043D\u043E\u0432\u043E\u0439 \u0441\u0438\u0433\u043D\u0430\u043B: \u043F\u0440\u0438\u0437\u043D\u0430\u043A\u0438 \u0434\u043B\u044F \u043C\u043E\u0434\u0435\u043B\u0438 HbA1c",monitorNote:`\u041F\u0440\u0438\u043C\u0435\u0440 \u0438\u043D\u0442\u0435\u0440\u0444\u0435\u0439\u0441\u0430.
\u0423\u0441\u043B\u043E\u0432\u043D\u044B\u0435 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u044F.`,phaseInsert:"\u041F\u0430\u043B\u0435\u0446 \u043F\u0440\u0438\u0431\u043B\u0438\u0436\u0430\u0435\u0442\u0441\u044F",phaseRecord:"\u0417\u0430\u043F\u0438\u0441\u044C \u043E\u043F\u0442\u0438\u0447\u0435\u0441\u043A\u043E\u0433\u043E \u0441\u0438\u0433\u043D\u0430\u043B\u0430",phaseAnalyse:"\u0410\u043D\u0430\u043B\u0438\u0437 \u043F\u0440\u0438\u0437\u043D\u0430\u043A\u043E\u0432 \u0441\u0438\u0433\u043D\u0430\u043B\u0430",phaseResult:"\u041F\u0440\u0438\u043C\u0435\u0440 \u0440\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442\u043E\u0432",phaseWithdraw:"\u0417\u0430\u043F\u0438\u0441\u044C \u0437\u0430\u0432\u0435\u0440\u0448\u0435\u043D\u0430",phaseReady:"\u0413\u043E\u0442\u043E\u0432 \u043A \u043D\u043E\u0432\u043E\u0439 \u0437\u0430\u043F\u0438\u0441\u0438"});var ih={phase:"insert",progress:0,hasResults:!1,contact:!1,elapsed:0},gi=document.getElementById("monitor-wave"),Nt=gi.getContext("2d"),M5=Object.fromEntries(Object.keys(Nr).map(i=>[i,document.getElementById("demo-"+i)]));function eu(i){ih=i;let e="phase"+i.phase[0].toUpperCase()+i.phase.slice(1);document.getElementById("monitor-phase").textContent=Ht(e);let t=document.querySelector(".software-overlay");t.dataset.phase=i.phase,document.querySelector(".optical-caption").dataset.active=String(["record","analyse"].includes(i.phase));for(let[s,a]of Object.entries(M5)){let o=i.hasResults?Nr[s]:"\xB7\xB7\xB7";a.textContent!==o&&(a.textContent=o)}let n=Math.round(i.progress*100),r=document.querySelector(".monitor-progress");r.style.setProperty("--progress",n+"%"),r.setAttribute("aria-valuenow",String(n)),document.getElementById("calc-optics").classList.toggle("active",i.progress>.01),document.getElementById("calc-acdc").classList.toggle("active",i.progress>.38),document.getElementById("calc-features").classList.toggle("active",i.progress>.72),tu(i)}function tu(i){if(!Nt)return;let e=gi.clientWidth,t=gi.clientHeight;if(!e||!t)return;let n=Math.min(devicePixelRatio,2);(gi.width!==Math.round(e*n)||gi.height!==Math.round(t*n))&&(gi.width=Math.round(e*n),gi.height=Math.round(t*n)),Nt.setTransform(n,0,0,n,0,0),Nt.clearRect(0,0,e,t),Nt.lineWidth=1,Nt.strokeStyle="#b7edcf12",Nt.beginPath();for(let r=0;r<e;r+=25)Nt.moveTo(r,0),Nt.lineTo(r,t);for(let r=0;r<t;r+=18)Nt.moveTo(0,r),Nt.lineTo(e,r);Nt.stroke(),["#ec9c96","#b7edcf","#9bbfe5"].forEach((r,s)=>{Nt.beginPath();for(let a=0;a<=e;a+=1.5){let o=a/e*4+i.elapsed*.32,c=(o*1.2+s*.025)%1,l=Math.exp(-Math.pow(Math.log((c+.001)/.19)/.36,2)/2),h=i.contact||i.hasResults?1:.07,d=22+s*22-l*17*h+Math.sin(o*1.3)*2*h;Nt.lineTo(a,d)}Nt.strokeStyle=r,Nt.lineWidth=1.2,Nt.stroke()})}new ResizeObserver(()=>tu(ih)).observe(gi);var _i=document.getElementById("software-wave"),Xd=_i.getContext("2d"),nu=document.getElementById("software-demo"),Rt=1,th=0,eo=0;function y5(){return Rt<.58?0:Rt<.74?1:Rt<.9?2:3}function rh(){let i=y5(),e=["appRecordingStatus","appQualityStatus","appFeatureStatus","appEstimateStatus"];document.getElementById("software-status").textContent=Ht(Rt===1?"appComplete":e[i]);let t=Math.min(60,Math.round(Rt*60));document.getElementById("software-timer").textContent=String(Math.floor(t/60)).padStart(2,"0")+":"+String(t%60).padStart(2,"0");for(let[n,r]of Object.entries(Nr))document.getElementById("software-"+n).textContent=Rt>=.94?r:"\xB7\xB7\xB7";document.querySelectorAll("[data-app-step]").forEach(n=>n.classList.toggle("active",Number(n.dataset.appStep)===i)),nu.disabled=Rt<1,document.getElementById("measurement-timer").textContent=document.getElementById("software-timer").textContent,document.querySelector(".app-capture-progress i").style.width=Rt*100+"%";for(let[n,r]of Object.entries(Nr))document.getElementById("measurement-"+n).textContent=Rt>=.94?r:"\xB7\xB7\xB7";sh(),ah()}function sh(){if(!Xd)return;let i=_i.clientWidth,e=_i.clientHeight;if(!i||!e)return;let t=Math.min(devicePixelRatio,2);(_i.width!==Math.round(i*t)||_i.height!==Math.round(e*t))&&(_i.width=Math.round(i*t),_i.height=Math.round(e*t));let n=Xd;n.setTransform(t,0,0,t,0,0),n.clearRect(0,0,i,e);let r=document.getElementById("software-sensor").value==="1"?3:6,s=42,a=i-12,o=10,c=e-30,l=(c-o)/r;n.strokeStyle="#b3d7c315",n.lineWidth=1,n.beginPath();for(let h=0;h<=12;h++){let d=s+(a-s)*h/12;n.moveTo(d,o),n.lineTo(d,c)}for(let h=0;h<=r;h++){let d=o+h*l;n.moveTo(s,d),n.lineTo(a,d)}n.stroke(),["#ef9a94","#9edbbb","#9ebee7","#ce9fdf","#ddd0a1","#a6a6de"].slice(0,r).forEach((h,d)=>{n.fillStyle=h,n.font="12px Arial",n.fillText(["Red","Green","Blue","F8","Clear","NIR"][d],0,o+l*(d+.5)+4),n.beginPath();let u=s+(a-s)*Math.min(1,Rt/.58);for(let p=s;p<=u;p+=1){let g=(p-s)/(a-s)*60,_=((g*1.2+d*.012)%1+1)%1,m=Math.exp(-Math.pow(Math.log((_+.001)/.19)/.36,2)/2)+.13*Math.exp(-Math.pow((_-.45)/.07,2)),f=Math.sin(g*Math.PI*.42+d*.1)*.11,v=o+l*(d+.7)-(m+f)*l*.49;n.lineTo(p,v)}n.strokeStyle=h,n.lineWidth=1.1,n.stroke()}),n.fillStyle="#819b8d",n.font="12px Arial";for(let h=0;h<=4;h++){let d=s+(a-s)*h/4;n.textAlign=h===4?"right":h===0?"left":"center",n.fillText(String(h*15),d,e-14)}n.textAlign="center",n.fillText(Ht("appTimeAxis"),(s+a)/2,e-1),n.textAlign="left"}function iu(i){th=0,As?eo&&(Rt=Math.min(1,Rt+Math.min((i-eo)/1e3,.08)/12)):Rt=1,eo=i,rh(),Rt<1&&(th=requestAnimationFrame(iu))}nu.addEventListener("click",()=>{Rt=As?0:1,eo=0,rh(),Rt<1&&(th=requestAnimationFrame(iu))});new ResizeObserver(sh).observe(_i);document.getElementById("software-sensor").addEventListener("change",sh);var so=document.getElementById("app-measurement"),io=document.getElementById("software-measurement");function ah(){if(so.hidden)return;let i=document.getElementById("measurement-wave"),e=i.getContext("2d"),t=i.clientWidth,n=i.clientHeight;if(!t||!n||!e)return;let r=Math.min(devicePixelRatio,2);i.width=Math.round(t*r),i.height=Math.round(n*r),e.setTransform(r,0,0,r,0,0),e.clearRect(0,0,t,n);let s=25,a=t-10,o=n-25;e.strokeStyle="#a0b9a51a",e.lineWidth=1;for(let c=0;c<=12;c++){let l=s+(a-s)*c/12;e.beginPath(),e.moveTo(l,10),e.lineTo(l,o),e.stroke()}for(let c=0;c<4;c++){let l=15+(o-15)*c/3;e.beginPath(),e.moveTo(s,l),e.lineTo(a,l),e.stroke()}e.beginPath();for(let c=s;c<=s+(a-s)*Math.min(1,Rt/.58);c++){let l=(c-s)/(a-s)*60,h=l*1.2%1,d=Math.exp(-Math.pow(Math.log((h+.001)/.19)/.36,2)/2),u=Math.sin(l*Math.PI*2*14/60);e.lineTo(c,o*.64-d*o*.35-u*o*.1)}e.strokeStyle="#96e8bd",e.lineWidth=1.3,e.stroke(),e.fillStyle="#b9ccd3",e.font="12px Segoe UI";for(let c=0;c<=6;c++)e.textAlign=c===6?"right":c===0?"left":"center",e.fillText(String(c*10),s+(a-s)*c/6,n-8)}io.addEventListener("click",()=>{so.hidden=!1,io.setAttribute("aria-expanded","true"),ah(),document.getElementById("app-measurement-close").focus({preventScroll:!0})});function ru(){so.hidden=!0,io.setAttribute("aria-expanded","false"),io.focus({preventScroll:!0})}document.getElementById("app-measurement-close").addEventListener("click",ru);so.addEventListener("keydown",i=>{i.key==="Escape"&&ru()});new ResizeObserver(ah).observe(document.getElementById("measurement-wave"));Kd("ru");Promise.resolve().then(()=>(Hd(),Bd)).then(({createDevice:i})=>i(document.getElementById("device-stage"),xs,e=>{As=e,kd(),!e&&cn?(cancelAnimationFrame(cn),cn=0,Ms()):ro()},eu)).catch(i=>{console.warn("3D rendering unavailable.",i);let e=document.querySelector("#device-stage");e.setAttribute("aria-busy","false");let t=e.querySelector(".device-loading");t.dataset.i18n="deviceUnavailable",t.textContent=Ht("deviceUnavailable"),xs.hidden=!0,document.querySelector(".device-controls").hidden=!0});
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
